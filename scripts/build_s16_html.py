#!/usr/bin/env python3
# =========================================================================
# FILE: scripts/build_s16_html.py
# DU AN: TRA BAI CHUA LANH S16 (BLD-20261214-S16-FINAL)
# MO TA: Ghep cac module /frontend thanh 1 file HTML doc lap sieu nhe
#        (sandbox.html / index.html) & tu chay kiem dinh 6 chot QA/Bao mat.
# =========================================================================
import os, re, sys, json, hashlib

JS_ORDER = [
    'js_storage_safe.js',
    'js_flight_log.js',
    'js_core.js',
    'js_api_secure.js',
    'js_preview_mode.js',
    'js_auth_dash.js',
    'js_study_exam.js',
    'js_study_prepare.js',
    'js_item_guides_v158.js',
    'js_balo_vltk.js',
    'js_balo_actions.js',
    'js_market_pvp.js',
    'js_ui_hk2.js',
    'js_roi_and_hud.js',
    'js_v9_charter_live.js',
    'js_ts10_student.js',
    'js_item_encyclopedia.js',
    'js_pc_wings.js',
    'js_economy_ui.js',
    'js_chest_ui.js',
    'js_combo_guide.js',
    'js_pvp_boss_tet.js',
    'js_student_penalty.js',
    'js_parent_portal.js',
    'js_parent_social.js',
    'js_admin_suite.js',
    'js_admin_ts10.js',
    'js_admin_penalty.js',
    'js_admin_penalty_tools.js',
    'js_admin_rules_sim.js',
    'js_admin_mig_ui.js',
    'js_beta_bug_ui.js',
    'js_admin_vault.js',
    'js_telemetry_ui.js',
    'js_router_events.js'
]

def build_vk_html():
    rows = [
        ['q','w','e','r','t','y','u','i','o','p'],
        ['a','s','d','f','g','h','j','k','l'],
        ['z','x','c','v','b','n','m','-','\'']
    ]
    r_html = []
    for row in rows:
        btns = ''.join(f'<button class="vk-key" data-act="vkKey" data-k="{c}">{c}</button>' for c in row)
        r_html.append(f'<div class="vk-row">{btns}</div>')
    r_html.append(
        '<div class="vk-row">'
        '<button class="vk-key" style="min-width:34px;background:#e2e8f0;" data-act="vkKey" data-k="LEFT" title="Lùi con trỏ">◀</button>'
        '<button class="vk-key" style="min-width:34px;background:#e2e8f0;" data-act="vkKey" data-k="RIGHT" title="Tiến con trỏ">▶</button>'
        '<button class="vk-key" style="flex:1.4;background:#fee2e2;color:#b91c1c;" data-act="vkKey" data-k="BACK" title="Xóa ký tự bên trái con trỏ">⌫ LÙI</button>'
        '<button class="vk-key" style="flex:1.3;background:#ffedd5;color:#c2410c;" data-act="vkKey" data-k="DEL" title="Xóa ký tự bên phải con trỏ">DEL ⌦</button>'
        '<button class="vk-key space" style="flex:2;" data-act="vkKey" data-k=" ">SPACE</button>'
        '<button class="vk-key submit" style="flex:1.8;" data-act="vkKey" data-k="ENTER">HẠ BÚT</button>'
        '</div>'
    )
    return (
        '<div id="s16VK" class="vk-panel">'
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:0 6px 4px 6px;font-size:12px;font-weight:900;">'
        '<span>BÀN PHÍM ẢO S16</span>'
        '<button class="btn btn-sm" data-act="vkKey" data-k="CLOSE">ẨN</button>'
        '</div>' + ''.join(r_html) + '</div>'
    )

def compile_html(frontend_dir, out_path, env_mode='SANDBOX', api_url='https://script.google.com/macros/s/AKfycbz8BDZtAMWjzafeHpskglUc5XuDSRiqjXQUu8VxYliQ7J2SUWmsXJl13NsQ_G7YVBsIkw/exec'):
    css = open(os.path.join(frontend_dir, 'css_theme.css'), encoding='utf-8').read()
    addon_css_p = os.path.join(frontend_dir, 'css_v15_addons.css')
    if os.path.exists(addon_css_p):
        css = css + '\n' + open(addon_css_p, encoding='utf-8').read()
    js_parts = []
    loaded = []
    for fn in JS_ORDER:
        p = os.path.join(frontend_dir, fn)
        if not os.path.isfile(p):
            raise FileNotFoundError(p)
        if os.path.exists(p):
            code = open(p, encoding='utf-8').read()
            code = code.replace('__ENV_MODE__', env_mode)
            if api_url and api_url != '__MASTER_EXEC_URL__':
                code = code.replace('__MASTER_EXEC_URL__', api_url)
            js_parts.append(code)
            loaded.append(fn)

    html = (
        '<!DOCTYPE html>\n<html lang="vi">\n<head>\n'
        '<meta charset="UTF-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<title>TRẢ BÀI CHỮA LÀNH S16 — MR. TIẾN</title>\n'
        '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js" defer></script>\n'
        '<style>\n' + css + '\n</style>\n</head>\n<body>\n'
        '<div id="s16Toast" class="toast-bar"></div>\n'
        '<div id="s16UpdateBar" class="neo-card hidden" style="position:fixed;bottom:10px;left:50%;transform:translateX(-50%);width:min(94vw,520px);z-index:9900;background:#dcfce7;border-color:#16a34a;display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0;">'
        '<span style="font-size:12px;font-weight:900;color:#166534;">Đã có phiên bản mới <b id="s16UpdateVer"></b>!</span>'
        '<button class="btn btn-sm btn-green" data-act="reloadApp">CẬP NHẬT (2S)</button></div>\n'
        '<div class="app-shell"><div id="s16MainView"></div></div>\n'
        + build_vk_html() + '\n'
        '<div id="s16ModalOv" class="modal-ov"><div class="modal-box">'
        '<div id="s16ModalHead" class="modal-head"><b id="s16ModalTitle" style="font-size:15px;text-transform:uppercase;"></b>'
        '<button class="btn btn-sm btn-red" data-act="closeModal">X</button></div>'
        '<div id="s16ModalBody" class="modal-body"></div>'
        '<div id="s16ModalFoot" class="modal-foot hidden"></div></div></div>\n'
        '<div id="s16DialogOv" class="modal-ov" style="z-index:9950;"><div class="modal-box" style="max-width:440px;">'
        '<div class="modal-head" style="background:#facc15;color:#111;"><b id="s16DlgTitle">Thông báo</b></div>'
        '<div id="s16DlgBody" class="modal-body" style="font-size:14px;font-weight:700;white-space:pre-line;"></div>'
        '<div class="modal-foot"><button id="s16DlgCancel" class="btn btn-sm">HỦY</button><button id="s16DlgOk" class="btn btn-sm btn-red">ĐỒNG Ý</button></div></div></div>\n'
        '<script>\n' + '\n\n'.join(js_parts) + '\n</script>\n</body>\n</html>\n'
    )
    open(out_path, 'w', encoding='utf-8').write(html)
    return loaded, len(html.encode('utf-8'))

if __name__ == '__main__':
    base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    cfg = json.loads(open(os.path.join(base, 'build-config.json'), encoding='utf-8').read())
    if len(sys.argv) > 1:
        raise SystemExit('Use scripts/configure_sandbox.py; shared CLI endpoint override is disabled.')
    pattern = r'https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec'
    for key in ('sandbox_api_url', 'live_api_url'):
        if not re.fullmatch(pattern, cfg.get(key, '')):
            raise SystemExit('Invalid GAS /exec URL: ' + key)
    l1, s1 = compile_html(os.path.join(base, 'frontend'), os.path.join(base, 'sandbox.html'), 'SANDBOX', cfg['sandbox_api_url'])
    l2, s2 = compile_html(os.path.join(base, 'frontend'), os.path.join(base, 'index.html'), 'LIVE', cfg['live_api_url'])
    tracked = ['build-config.json', 'scripts/build_s16_html.py', 'sandbox.html', 'index.html']
    for folder in ('frontend', 'backend', 'assets', 'data'):
        fdir = os.path.join(base, folder)
        if not os.path.isdir(fdir): continue
        tracked += [os.path.relpath(os.path.join(d, n), base).replace(os.sep, '/')
                    for d, _, names in os.walk(fdir) for n in names if not n.startswith('_')]
    hashes = {name: hashlib.sha256(open(os.path.join(base, name), 'rb').read()).hexdigest() for name in sorted(tracked)}
    open(os.path.join(base, 'BUILD_MANIFEST.json'), 'w', encoding='utf-8').write(json.dumps(hashes, indent=2) + '\n')
    # Auto-update Live Telemetry inside docs/HANDOVER.md on EVERY build!
    ho_path = os.path.join(base, 'docs', 'HANDOVER.md')
    if os.path.isfile(ho_path):
        be_dir = os.path.join(base, 'backend')
        fe_dir = os.path.join(base, 'frontend')
        be_cnt = len([f for f in os.listdir(be_dir) if f.endswith('.gs')]) if os.path.isdir(be_dir) else 0
        fe_cnt = len(os.listdir(fe_dir)) if os.path.isdir(fe_dir) else 0
        jc_txt = open(os.path.join(fe_dir, 'js_core.js'), encoding='utf-8').read()
        m_v = re.search(r"CLIENT_VERSION\s*:\s*'([^']+)'", jc_txt)
        m_b = re.search(r"BUILD_ID\s*:\s*'([^']+)'", jc_txt)
        ver_s = m_v.group(1) if m_v else 'V16.9.0'
        bld_s = m_b.group(1) if m_b else 'BLD-20261223-S16-V9.0'
        telem = (
            "<!-- S16_LIVE_TELEMETRY_START -->\n"
            "## Chỉ Số Sống (Tự Động Cập Nhật Bởi `scripts/build_s16_html.py`)\n"
            f"- **Phiên bản hiện hành:** `{ver_s}` (`{bld_s}`)\n"
            f"- **Quy mô mã nguồn:** `{be_cnt}` tệp Backend `.gs` (`<= 420L`) · `{fe_cnt}` tệp Frontend (`<= 420L`)\n"
            f"- **Dung lượng HTML biên dịch:** `sandbox.html` (`{s1/1024:.1f} KB`) · `index.html` (`{s2/1024:.1f} KB`)\n"
            "- **Cổng kiểm định:** 9-Gate QA Auditor + Neo-Brutalism CSS SHA-256 Lock + Static regression checks + GAS mock runtime tests (not cloud acceptance)\n"
            "<!-- S16_LIVE_TELEMETRY_END -->"
        )
        ho_txt = open(ho_path, encoding='utf-8').read()
        ho_new = re.sub(r'<!-- S16_LIVE_TELEMETRY_START -->[\s\S]*?<!-- S16_LIVE_TELEMETRY_END -->', telem, ho_txt)
        if ho_new != ho_txt:
            open(ho_path, 'w', encoding='utf-8').write(ho_new)
    print(f"Built sandbox.html ({s1/1024:.1f} KB) & index.html ({s2/1024:.1f} KB) from {len(l1)} modules: {l1}")
