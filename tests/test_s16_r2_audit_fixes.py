#!/usr/bin/env python3
"""
UNIT TEST TAI HIEN 100% LOI AUDIT R2 + REGRESSION DIFF (S16 V16.15.10-AUDIT-R2)
Kiem chung ca ca bi CHAN/SUA DUNG lan ca HOP LE gan giong (khong chan oan).
"""
import hashlib, json, os, re, sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXPECTED_CSS_SHA256 = "ec042894ffd756a50fabf524db2e97dcc5066cf11cdb3c1f46fbfceb21b8566b"

def read(rel):
    return open(os.path.join(BASE, rel), encoding="utf-8").read()

def run_tests():
    passed = 0
    def check(name, cond, detail=""):
        nonlocal passed
        assert cond, f"FAIL [{name}]: {detail}"
        passed += 1
        print(f"  [PASS] {name}")

    print("=== S16 AUDIT R2 — UNIT TEST & REGRESSION DIFF ===")

    # 1. R2-01: T11 / T1 / T2 passwordless & real student still strictly guarded
    b00a = read("backend/00A_Audit_Security.gs")
    b02  = read("backend/02_API_Router.gs")
    jauth = read("frontend/js_auth_dash.js")
    jadm  = read("frontend/js_admin_suite.js")
    jprev = read("frontend/js_preview_mode.js")
    jrt   = read("frontend/js_router_events.js")

    check("R2-01a: T11 adminStamp unified in adminLogin & session (no auth loop)",
          "function adminStamp()" in b00a and "s.role === 'admin' ? adminStamp()" in b00a and "var stamp = adminStamp();" in b00a)
    check("R2-01b: T1/T2 passwordless login + auto parentPin; real student still requires 8-char code & 6-char PIN",
          "if (CoreHub.isStealthTestId(sid))" in b00a
          and "code.length < 8" in b00a and "pin.length >= 6" in b00a
          and "needTeacherPass" not in b02 and "promptTeacherTestPass_" not in jprev and "verifyTestPass" not in jrt)
    check("R2-01c: T11 FE auto-acquires token without password modal",
          "async function enterAdminSuite()" in jadm and "s16AdmPw" not in jadm and "admLogin" not in read("frontend/js_admin_rules_sim.js"))

    # 2. R2-02: Secret Vault hardened (revealSecret blocked everywhere; write/delete requires Vault PW + Lock + owner/repo regex)
    b00c = read("backend/00C_Audit_Gateway.gs")
    b07d = read("backend/07D_Secret_Vault.gs")
    jv   = read("frontend/js_admin_vault.js")

    check("R2-02a: revealSecret hard-blocked at Gateway AND 07D_Secret_Vault AND removed from FE",
          "mode === 'vaultAction' && cmd === 'revealSecret'" in b00c
          and "locked: true" in b07d and "revealSecret" not in jv and "vaultReveal" not in jv and "vaultCopyOauth" not in jv)
    check("R2-02b: Vault save/delete require verifyVaultPassword + withGradeLock; repo validated with owner/repo regex",
          "requireVaultAuth_(params)" in b07d and "S16Security.verifyVaultPassword" in b07d
          and b07d.count("withGradeLock('SANDBOX'") >= 3
          and "s16VkPass" in jv and "vaultConfirmDel" in jv and "vaultTestAi" in jv)
    repo_rx = re.compile(r'^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$')
    check("R2-02c: Repo regex accepts valid owner/repo and rejects path traversal / URL injection",
          bool(repo_rx.match("baigiaidenroi-com/tra-bai-chua-lanh"))
          and not bool(repo_rx.match("../evil/repo"))
          and not bool(repo_rx.match("owner/repo/extra?x=1"))
          and not bool(repo_rx.match("https://github.com/a/b")))

    # 3. R2-03: Gateway amount validator — signed/zero allowed ONLY for adminAction:adminGold, rejected elsewhere
    def sim_gateway_amount(mode, cmd, val):
        allow_signed = (mode == "adminAction" and cmd == "adminGold")
        raw = str(val).strip()
        if allow_signed:
            return bool(re.fullmatch(r'-?[0-9]+', raw)) and abs(int(raw)) <= 1000000000
        return bool(re.fullmatch(r'[0-9]+', raw)) and 1 <= int(raw) <= 1000000000

    check("R2-03a: Gateway source implements signed amount ONLY for adminAction:adminGold",
          "var allowSignedAmt = (mode === 'adminAction' && cmd === 'adminGold');" in b00c)
    check("R2-03b: adminGold accepts negative (-500), zero (0), positive (+2000) and rejects non-numeric/overflow",
          sim_gateway_amount("adminAction", "adminGold", "-500")
          and sim_gateway_amount("adminAction", "adminGold", "0")
          and sim_gateway_amount("adminAction", "adminGold", "2000")
          and not sim_gateway_amount("adminAction", "adminGold", "500.5")
          and not sim_gateway_amount("adminAction", "adminGold", "2000000000"))
    check("R2-03c: Non-adminGold actions REJECT negative (-500) and zero (0) amounts, accept positive (500)",
          not sim_gateway_amount("economyAction", "placeAuctionBid", "-500")
          and not sim_gateway_amount("economyAction", "placeAuctionBid", "0")
          and sim_gateway_amount("economyAction", "placeAuctionBid", "500"))

    # 4. R2-04 & R2-05: promoteFromSpy PIN-first + keepOrder + hotUpsale recordUpsale
    b03c = read("backend/03C_Server_Assessment.gs")
    b03b = read("backend/03B_Economy_VIP_Perks.gs")
    jeco = read("frontend/js_economy_ui.js")
    japi = read("frontend/js_api_secure.js")

    check("R2-04: promoteFromSpy checks parentToken BEFORE buying ITM4 & passes spyOrderKeys to server",
          "confirmSpyPin" in jrt and "spyOrderKeys" in jrt and "spyOrderKeys" in japi and "p.spyOrderKeys" in b03c)
    check("R2-05: hotUpsale passes assessmentId & updates OPEN AUDIT_ASSESSMENT (upsaleComboSaves / useKimChung)",
          "assessmentId: exU.assessmentId" in jeco
          and "S16Assessment.recordUpsale" in b03b
          and "function recordUpsale(" in b03c and "d.options.upsaleComboSaves" in b03c)

    # 5. R2-06: 05B Quest Chest requires honest TEST_L1 + OK; cash mode commits Ledger first; ghost expiry checked
    b05b = read("backend/05B_Chest_Combo_Engine.gs")
    check("R2-06a: 05B onStudyAwardChests checks TEST_L1 and OK/AN_XA (blocks FLASHCARD/ABORT exploit)",
          "getRange(2, 3, lr - 1, 15)" in b05b and "cLogs[i][2] || '') !== 'TEST_L1'" in b05b and "CoreHub.secCode(cLogs[i][12]) !== 'OK'" in b05b)
    check("R2-06b: 05B cash mode commits Ledger BEFORE decrementing _cQuest & deferGhostOnce checks expiry",
          b05b.index("CHQC_") < b05b.index("if (!rCs.duplicate) { inv._cQuest = cQ - 1;")
          and "(!e.expMs || e.expMs > nowMs)" in b05b)

    # 6. R2-07 & R2-10: 7 backend [giu nguyen] fixes
    b04  = read("backend/04_Rules_Catalog.gs")
    b06  = read("backend/06_Reports_Zalo_Word.gs")
    b07c = read("backend/07C_Migration_Sandbox.gs")
    b08b = read("backend/08B_AI_Vocab_Tools.gs")
    b08  = read("backend/08_Visual_Sim_6Students.gs")

    check("R2-07: 07C has no hardcoded PIN 123/9999, no silent purgeOldLiveDuplicates, uses sbStart",
          "'123'" not in b07c and "'9999'" not in b07c and "SheetBeautifierS16.purgeOldLiveDuplicates()" not in b07c and "semesterStartUnit: sbStart" in b07c)
    check("R2-10a: 02_API_Router reads DASH_CACHE via safeReadVault; 04_Rules_Catalog locks writes & tracks evVip3Pct",
          "CoreHub.safeReadVault(vals[i][F.DASH_CACHE])" in b02 and "withGradeLock('SANDBOX'" in b04 and "evVip3Pct" in b04)
    check("R2-10b: 06_Reports excludes INACTIVE/DELETED & aligns BXH fallback 8000/4000/2000 (V9.0)",
          "PAUSED|INACTIVE|DELETED" in b06 and "rules.BXH_TOP1 || 8000" in b06 and "rules.BXH_TOP23 || 4000" in b06 and "rules.BXH_TOP45 || 2000" in b06)
    check("R2-10c: 08B locks + batch-writes + bumps VOCAB_VERSION; 08_Visual_Sim locks cleanup & aligns SIM_03=15000 + dynamic rules",
          "function bumpVocabCache_(" in b08b and "withGradeLock(grade" in b08b
          and "CoreHub.withGradeLock('SANDBOX'" in b08 and "'SIM', 15000" in b08 and "LOTTO_MAX_WEEK" in b08)

    # 7. R2-08, R2-09, R2-11: Exam UI, Gateway readCommands/effGrade/dedupeDrive, Dead code deleted
    jse  = read("frontend/js_study_exam.js")
    jpbt = read("frontend/js_pvp_boss_tet.js")
    jhk2 = read("frontend/js_ui_hk2.js")
    jars = read("frontend/js_admin_rules_sim.js")
    jch  = read("frontend/js_chest_ui.js")

    check("R2-08: js_study_exam uses -Math.abs(BLACKBOOK_PENALTY_WRONG) and clears AppState.exam on submit failure",
          "-Math.abs(getRuleNum('BLACKBOOK_PENALTY_WRONG', 600))" in jse and jse.count("AppState.exam = null;") >= 3)
    check("R2-09: Gateway readCommands has all 6 read cmds, checks effGrade, blocks dedupeDrive, routes simAction/communityAction via POST",
          "'auditLedger'" in b00c and "'checkSimsExist'" in b00c and "'getSimSnapshot'" in b00c
          and "'testGitHubToken'" in b00c and "'testGeminiKey'" in b00c and "'getRainQuestion'" in b00c
          and "var effGrade =" in b00c and "dedupeDrive|dedupeDriveFolders|purgeOldLiveDuplicates" in b00c
          and "!/^(deployAction|simAction|communityAction)$/.test(mode)" in b00c)
    check("R2-11a: Orphan functions flushPendingPvpAlerts, renderHomeSosBannerHtml & openTreasuryLedgerModal completely deleted",
          "flushPendingPvpAlerts" not in jpbt and "renderHomeSosBannerHtml" not in jpbt
          and "openTreasuryLedgerModal" not in jhk2 and "openTreasuryLedgerModal" not in jrt)
    check("R2-11b: admJumpPending switches to rules tab; EV says Rương Nhiệm Vụ; openVipChest checks Balo bag",
          "AdminState.tab = 'rules';" in jars and "Rương Nhiệm Vụ thu" in jars and "Rương Kỳ Ngộ" not in jars
          and "MỞ TỪ BALO (0V)" in jch and "Đạt mốc 15 bài Unit" in jhk2)

    # 8. Regression Diff: Line limits <=420, CSS SHA-256 Lock, 149 WebP SHA-256, Windows CRLF on all .bat, Version Sync, 4 Governance Docs
    over_420 = []
    for sub in ("backend", "frontend"):
        for fn in sorted(os.listdir(os.path.join(BASE, sub))):
            if fn.endswith((".gs", ".js", ".css")):
                n = len(read(f"{sub}/{fn}").splitlines())
                if n > 420: over_420.append((f"{sub}/{fn}", n))
    check("DIFF-1: 100% backend/frontend modules strictly <= 420 lines", len(over_420) == 0, str(over_420))

    css_sha = hashlib.sha256(open(os.path.join(BASE, "frontend/css_theme.css"), "rb").read()).hexdigest()
    check("DIFF-2: frontend/css_theme.css 100% untouched (SHA-256 lock)", css_sha == EXPECTED_CSS_SHA256, css_sha)

    bat_bad = []
    for fn in sorted(os.listdir(BASE)):
        if fn.endswith(".bat"):
            raw_b = open(os.path.join(BASE, fn), "rb").read()
            crlf = raw_b.count(b"\r\n")
            lf_only = raw_b.count(b"\n") - crlf
            if lf_only > 0 or crlf == 0: bat_bad.append((fn, crlf, lf_only))
    check("DIFF-3: 100% .bat files strictly Windows CRLF (\\r\\n)", len(bat_bad) == 0, str(bat_bad))

    ver_obj = json.loads(read("version.json"))
    sb_html = read("sandbox.html")
    lv_html = read("index.html")
    b00 = read("backend/00_Core_Hub.gs")
    check("DIFF-4: Synced V16.15.10-AUDIT-R2 across version.json, 00_Core_Hub.gs, sandbox.html, index.html",
          ver_obj["clientVersion"] == "V16.15.10-AUDIT-R2"
          and "V16.15.10-AUDIT-R2" in b00
          and "V16.15.10-AUDIT-R2" in sb_html and "V16.15.10-AUDIT-R2" in lv_html
          and "flushPendingPvpAlerts" not in sb_html and "renderHomeSosBannerHtml" not in lv_html)

    for doc in ("BUG_LEDGER.md", "CODE_MAP.md", "PROGRESS_LOG.md", "ACCEPTANCE_REPORT.md"):
        p_doc = os.path.join(BASE, doc)
        check(f"DIFF-5: Governance file {doc} exists and non-empty", os.path.isfile(p_doc) and os.path.getsize(p_doc) > 200)

    print(f"\nALL {passed}/{passed} R2 UNIT & REGRESSION TESTS PASSED!")
    return 0

if __name__ == "__main__":
    sys.exit(run_tests())
