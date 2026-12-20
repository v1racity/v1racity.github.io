"""Рендер логотипа LIQUIDMUSIC в PNG через Chrome (Playwright).

Запуск из корня репозитория:  python3 tools/render-logo.py
Результат: LIQUIDMUSIC-logo.png (прозрачный фон), LIQUIDMUSIC-icon.png (иконка 1024x1024).
"""
import pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
mark = (root / "logo-mark.svg").read_text()
import base64
font = "data:font/ttf;base64," + base64.b64encode((root / "fonts" / "Oswald.ttf").read_bytes()).decode()

css = f"""
@font-face{{font-family:Oswald;src:url({font});font-weight:200 700}}
*{{margin:0;box-sizing:border-box}}
html,body{{background:transparent}}
.lock{{display:inline-flex;align-items:center;gap:44px;padding:70px 90px}}
.lock svg{{height:300px;width:auto;display:block;filter:drop-shadow(0 18px 30px rgba(212,22,47,.35))}}
.word{{font:700 230px/1 Oswald,sans-serif;letter-spacing:.075em;display:flex;flex-direction:column;gap:6px}}
.word .a,.word .b{{display:block;background:linear-gradient(180deg,#ffffff 0%,#dfe2ec 38%,#8a90a3 54%,#f1f2f7 74%,#9aa0b3 100%);-webkit-background-clip:text;background-clip:text;color:transparent}}
.word .a{{font-weight:300;font-size:128px;letter-spacing:.42em}}
.word .b{{font-weight:700;margin-top:-4px}}
.icon{{width:1024px;height:1024px;display:grid;place-items:center;border-radius:230px;background:radial-gradient(120% 90% at 30% 15%,#2a2d3a 0%,#0b0c12 55%,#1a0509 100%);position:relative;overflow:hidden}}
.icon::before{{content:"";position:absolute;inset:0;background:radial-gradient(60% 45% at 50% 105%,rgba(212,22,47,.55),transparent 70%)}}
.icon svg{{height:640px;width:auto;position:relative;filter:drop-shadow(0 24px 40px rgba(212,22,47,.45))}}
"""

lockup = f"<style>{css}</style><div class='lock'>{mark}<div class='word'><span class='a'>LIQUID</span><span class='b'>MUSIC</span></div></div>"
icon = f"<style>{css}</style><div class='icon'>{mark}</div>"

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(device_scale_factor=2)
    for html, sel, out in [(lockup, ".lock", "LIQUIDMUSIC-logo.png"), (icon, ".icon", "LIQUIDMUSIC-icon.png")]:
        pg.set_content(html)
        pg.evaluate("document.fonts.load('700 100px Oswald').then(()=>document.fonts.load('300 100px Oswald')).then(()=>document.fonts.ready)")
        pg.wait_for_timeout(300)
        pg.locator(sel).screenshot(path=str(root / out), omit_background=True)
        print("ok", out)
    b.close()
