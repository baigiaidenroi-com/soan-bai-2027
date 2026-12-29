#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
S16 V9.0 — QUAN LY KHO OCR TS10 TP.HCM 2027 (3 NGAN + SHA-256 + KIEM DINH EVIDENCE)
- Ngan 1: RAW_OCR_TS10/01_CHO_XU_LY/   (Thay tha file .json / .txt / .md OCR vao day)
- Ngan 2: RAW_OCR_TS10/02_DA_NHAP_APP/ (File hop le da gop vao data/ts10/*.json)
- Ngan 3: RAW_OCR_TS10/03_LOI_CAN_XEM/ (File loi kem file .ERR.txt chi ro cau sai)
- So theo doi: data/ts10/MANIFEST_TS10.json (SHA-256 file, ma tran 9x3, q_hash chong trung)
"""
import hashlib
import json
import os
import re
import shutil
import sys
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = ROOT / "RAW_OCR_TS10"
INBOX_DIR = RAW_DIR / "01_CHO_XU_LY"
DONE_DIR = RAW_DIR / "02_DA_NHAP_APP"
ERR_DIR = RAW_DIR / "03_LOI_CAN_XEM"
DATA_DIR = ROOT / "data" / "ts10"
MANIFEST_PATH = DATA_DIR / "MANIFEST_TS10.json"
MATRIX_PATH = DATA_DIR / "matrix_hcm_2027.json"

TOPIC_FILES = {
    "01": ("01_phonetics.json", "Phát âm (Phonetics)"),
    "02": ("02_stress.json", "Trọng âm (Word Stress)"),
    "03": ("03_mcq_vocab_grammar.json", "Từ vựng & Ngữ pháp (MCQ)"),
    "04": ("04_signs_notices.json", "Biển báo & Thông báo (Signs)"),
    "05": ("05_reading_tf_mcq.json", "Đọc hiểu True/False & MCQ"),
    "06": ("06_guided_cloze.json", "Đọc điền từ (Guided Cloze)"),
    "07": ("07_word_formation.json", "Từ loại (Word Formation)"),
    "08": ("08_dictionary_entry.json", "Tra từ điển (Dictionary Entry)"),
    "09": ("09_sentence_transform.json", "Viết lại câu (Transformation)"),
}


def now_vn_str():
    vn = timezone(timedelta(hours=7))
    return datetime.now(vn).strftime("%Y-%m-%d %H:%M:%S")


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def norm_ws(s: str) -> str:
    return " ".join(str(s or "").strip().lower().split())


def make_qhash(topic: str, prompt: str, answer: str, options=None) -> str:
    opt_s = "|".join(norm_ws(x) for x in (options or []))
    raw = f"{topic}|{norm_ws(prompt)}|{opt_s}|{norm_ws(answer)}"
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:16]


def ensure_dirs():
    for d in (INBOX_DIR, DONE_DIR, ERR_DIR, DATA_DIR):
        d.mkdir(parents=True, exist_ok=True)


def load_manifest():
    if MANIFEST_PATH.is_file():
        try:
            return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {"version": "TS10_MANIFEST_V1", "updated_at": "", "total_questions": 0, "matrix_9x3": {}, "files_ledger": [], "q_hashes": []}


def load_topic_store():
    store = {}
    for tid, (fname, tname) in TOPIC_FILES.items():
        p = DATA_DIR / fname
        if p.is_file():
            data = json.loads(p.read_text(encoding="utf-8"))
            items = data.get("items") if isinstance(data, dict) else []
        else:
            items = []
        store[tid] = {"topic": tid, "name": tname, "items": list(items)}
    return store


def parse_txt_or_md_items(raw_text: str):
    """Ho tro ca file JSON thuan lan file .txt/.md chua mang JSON hoac block ```json ... ```."""
    txt = raw_text.strip()
    if not txt:
        raise ValueError("File rong, khong co noi dung.")
    m = re.search(r"```json\s*([\s\S]*?)```", txt, re.I)
    if m:
        txt = m.group(1).strip()
    parsed = json.loads(txt)
    if isinstance(parsed, dict) and isinstance(parsed.get("items"), list):
        return parsed["items"]
    if isinstance(parsed, list):
        return parsed
    raise ValueError("Dinh dang JSON phai la mang [...] hoac object {\"items\": [...]}.")


def validate_item(it, idx: int):
    errs = []
    if not isinstance(it, dict):
        return [f"Cau #{idx}: Khong phai doi tuong JSON hop le."]
    tid = str(it.get("topic", "")).strip().zfill(2)
    if tid not in TOPIC_FILES:
        errs.append(f"Cau #{idx}: topic='{it.get('topic')}' khong thuoc 01..09.")
    lv = it.get("level")
    if lv not in (1, 2, 3, "1", "2", "3"):
        errs.append(f"Cau #{idx}: level='{lv}' phai la 1, 2 hoac 3.")
    prompt = str(it.get("prompt", "")).strip()
    if len(prompt) < 6:
        errs.append(f"Cau #{idx}: Thieu prompt cau hoi.")
    ans = str(it.get("answer", "")).strip()
    if not ans:
        errs.append(f"Cau #{idx}: Thieu dap an 'answer'.")

    # Kiem dinh dac thu tung chuyen de
    if tid in ("01", "02"):
        opts = it.get("options") or []
        ipa = it.get("ipa") or []
        if not isinstance(opts, list) or len(opts) != 4:
            errs.append(f"Cau #{idx} (Topic {tid}): Bat buoc co du 4 dap an options.")
        if not isinstance(ipa, list) or len(ipa) != 4 or any(not str(x).strip() for x in ipa):
            errs.append(f"Cau #{idx} (Topic {tid}): Bat buoc co du IPA cho ca 4 dap an (len(ipa)==4).")
        if not str(it.get("formula", "")).strip():
            errs.append(f"Cau #{idx} (Topic {tid}): Bat buoc co cong thuc co dieu kien 'formula'.")
    elif tid in ("03", "04"):
        opts = it.get("options") or []
        if not isinstance(opts, list) or len(opts) < 2:
            errs.append(f"Cau #{idx} (Topic {tid}): Thieu danh sach options.")
    elif tid in ("05", "06", "08"):
        passage = str(it.get("passage", "")).strip()
        quote = str(it.get("evidence_quote", "")).strip()
        if len(passage) < 20:
            errs.append(f"Cau #{idx} (Topic {tid}): Thieu doan van/muc tu dien 'passage'.")
        if not quote:
            errs.append(f"Cau #{idx} (Topic {tid}): Bat buoc co 'evidence_quote' nguyen van trong bai.")
        elif norm_ws(quote) not in norm_ws(passage):
            errs.append(f"Cau #{idx} (Topic {tid}): evidence_quote KHONG khop nguyen van trong passage! Quote='{quote[:70]}'")
    elif tid in ("07", "09"):
        acc = it.get("accepted_answers")
        if acc is not None and (not isinstance(acc, list) or not acc):
            errs.append(f"Cau #{idx} (Topic {tid}): accepted_answers phai la mang khong rong.")
    return errs


def normalize_item(it, tid: str, seq_num: int, src_name: str):
    out = dict(it)
    out["topic"] = tid
    out["level"] = int(it["level"])
    if not str(out.get("id", "")).strip():
        out["id"] = f"TS{tid}_L{out['level']}_{seq_num:03d}"
    if tid in ("07", "09") and not out.get("accepted_answers"):
        out["accepted_answers"] = [str(out["answer"]).strip()]
    out["q_hash"] = make_qhash(tid, out.get("prompt", ""), out.get("answer", ""), out.get("options"))
    out["source_file"] = src_name
    return out


def rebuild_manifest(store, ledger):
    matrix_9x3 = {}
    all_hashes = []
    total_q = 0
    for tid, (fname, tname) in sorted(TOPIC_FILES.items()):
        items = store[tid]["items"]
        c1 = sum(1 for x in items if int(x.get("level", 1)) == 1)
        c2 = sum(1 for x in items if int(x.get("level", 1)) == 2)
        c3 = sum(1 for x in items if int(x.get("level", 1)) == 3)
        matrix_9x3[tid] = {
            "topic": tid, "file": fname, "name": tname,
            "lv1": c1, "lv2": c2, "lv3": c3, "total": len(items)
        }
        total_q += len(items)
        for x in items:
            qh = make_qhash(tid, x.get("prompt", ""), x.get("answer", ""), x.get("options"))
            x["q_hash"] = qh
            all_hashes.append(qh)
        (DATA_DIR / fname).write_text(json.dumps(store[tid], ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    manifest = {
        "version": "TS10_MANIFEST_V1",
        "updated_at": now_vn_str(),
        "total_questions": total_q,
        "matrix_9x3": matrix_9x3,
        "files_ledger": ledger[-120:],
        "q_hashes_count": len(set(all_hashes)),
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return manifest


def run_pipeline(rebuild_only=False):
    ensure_dirs()
    manifest = load_manifest()
    store = load_topic_store()
    ledger = list(manifest.get("files_ledger") or [])
    seen_file_sha = {r.get("sha256"): r for r in ledger if r.get("status") == "IMPORTED" and r.get("sha256")}
    existing_qhashes = set()
    for tid in store:
        for it in store[tid]["items"]:
            qh = it.get("q_hash") or make_qhash(tid, it.get("prompt", ""), it.get("answer", ""), it.get("options"))
            it["q_hash"] = qh
            existing_qhashes.add(qh)

    processed = 0
    added_total = 0
    dup_total = 0
    err_files = 0

    if not rebuild_only:
        candidates = sorted(
            p for p in INBOX_DIR.iterdir()
            if p.is_file() and not p.name.startswith("_") and p.suffix.lower() in (".json", ".txt", ".md")
        )
        for fpath in candidates:
            processed += 1
            fsha = sha256_file(fpath)
            if fsha in seen_file_sha:
                print(f"[BO QUA - DA NHAP TRUOC DO] {fpath.name} (SHA-256 trung khop)")
                dest_done = DONE_DIR / fpath.name
                shutil.move(str(fpath), str(dest_done))
                continue

            try:
                raw_items = parse_txt_or_md_items(fpath.read_text(encoding="utf-8"))
            except Exception as exc:
                err_files += 1
                dest_err = ERR_DIR / fpath.name
                shutil.move(str(fpath), str(dest_err))
                (ERR_DIR / (fpath.name + ".ERR.txt")).write_text(
                    f"LOI DOC FILE OCR: {fpath.name}\nThoi gian: {now_vn_str()}\nChi tiet: {exc}\n",
                    encoding="utf-8"
                )
                ledger.append({
                    "file": fpath.name, "sha256": fsha, "time": now_vn_str(),
                    "status": "ERROR", "added": 0, "duplicates": 0, "errors": 1, "note": str(exc)[:180]
                })
                print(f"[LOI CU PHAP] {fpath.name} -> chuyen sang 03_LOI_CAN_XEM/")
                continue

            all_errs = []
            valid_items = []
            for idx, it in enumerate(raw_items, 1):
                i_errs = validate_item(it, idx)
                if i_errs:
                    all_errs.extend(i_errs)
                else:
                    valid_items.append(it)

            if all_errs:
                err_files += 1
                dest_err = ERR_DIR / fpath.name
                shutil.move(str(fpath), str(dest_err))
                (ERR_DIR / (fpath.name + ".ERR.txt")).write_text(
                    f"BAO CAO LOI KIEM DINH TS10: {fpath.name}\nThoi gian: {now_vn_str()}\nTong loi: {len(all_errs)}\n\n"
                    + "\n".join(f"- {e}" for e in all_errs) + "\n",
                    encoding="utf-8"
                )
                ledger.append({
                    "file": fpath.name, "sha256": fsha, "time": now_vn_str(),
                    "status": "ERROR", "added": 0, "duplicates": 0, "errors": len(all_errs),
                    "note": all_errs[0][:180]
                })
                print(f"[LOI KIEM DINH] {fpath.name}: {len(all_errs)} loi -> 03_LOI_CAN_XEM/")
                continue

            f_added, f_dup = 0, 0
            for it in valid_items:
                tid = str(it["topic"]).strip().zfill(2)
                seq = len(store[tid]["items"]) + 1
                normed = normalize_item(it, tid, seq, fpath.name)
                if normed["q_hash"] in existing_qhashes:
                    f_dup += 1
                    continue
                store[tid]["items"].append(normed)
                existing_qhashes.add(normed["q_hash"])
                f_added += 1

            added_total += f_added
            dup_total += f_dup
            dest_done = DONE_DIR / fpath.name
            shutil.move(str(fpath), str(dest_done))
            ledger.append({
                "file": fpath.name, "sha256": fsha, "time": now_vn_str(),
                "status": "IMPORTED", "added": f_added, "duplicates": f_dup, "errors": 0,
                "note": f"Nap thanh cong +{f_added} cau (loc trung {f_dup})"
            })
            print(f"[THANH CONG] {fpath.name}: +{f_added} cau moi, loc trung {f_dup} -> 02_DA_NHAP_APP/")

    out_manifest = rebuild_manifest(store, ledger)
    print(
        f"\n=== TONG KET KHO TS10 ===\n"
        f"  File xu ly : {processed} | Loi: {err_files}\n"
        f"  Cau moi    : +{added_total} | Loc trung q_hash: {dup_total}\n"
        f"  Tong kho   : {out_manifest['total_questions']} cau ({out_manifest['q_hashes_count']} q_hash duy nhat)\n"
        f"  Manifest   : {MANIFEST_PATH}"
    )
    return err_files == 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    rb = "--rebuild-manifest" in sys.argv
    ok = run_pipeline(rebuild_only=rb)
    sys.exit(0 if ok else 0)
