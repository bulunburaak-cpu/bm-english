import json, sys, os
from playwright.sync_api import sync_playwright

ROOT = sys.argv[1]
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
url = 'file://' + os.path.join(ROOT, 'index.html')
errors = []
issues = []

def overflow(page, where):
    w = page.evaluate('[document.documentElement.scrollWidth, window.innerWidth]')
    if w[0] > w[1] + 1:
        issues.append(f'Yatay taşma: {where} ({w[0]} > {w[1]})')

with sync_playwright() as p:
    b = p.chromium.launch()
    for theme in ['light', 'dark']:
        ctx = b.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=2, color_scheme=theme)
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text else None)
        page.goto(url)
        ids = page.evaluate('[...window.C.TRIP, ...window.C.CAREER, ...(window.C.MGR||[])]')
        done = {i: True for i in ids}
        page.evaluate(f"localStorage.setItem('bm-eng-v1', JSON.stringify({{hearts:42,done:{json.dumps(done)},srs:{{}},err:[]}}))")
        page.reload()
        page.screenshot(path=f'{OUT}/{theme}-01-home.png')
        overflow(page, 'ana sayfa')
        if theme == 'dark':
            ctx.close(); continue
        lv = page.evaluate('Object.keys(window.C.LV)')
        only = os.environ.get('ONLY')
        if only: lv = [x for x in lv if x in only.split(',')]
        for n, lid in enumerate(lv):
            page.click(f'[data-a=open][data-v={lid}]')
            nwords = page.evaluate(f'window.C.LV["{lid}"].words.length')
            for i in range(nwords):
                if n == 0 and i == 0: page.screenshot(path=f'{OUT}/02-word.png')
                overflow(page, f'{lid} kelime {i}')
                page.click('[data-a=wn]')
            for i in range(nwords):
                page.click('[data-a=qa] >> nth=0')
                page.click('[data-a=qn]')
            nturns = page.evaluate(f'window.C.LV["{lid}"].scene.length')
            for t in range(nturns):
                k = 0
                while page.locator('[data-a=sn]').count() == 0:
                    btns = page.locator('[data-a=sa]:not([disabled])')
                    # önce yanlış seçenekleri dene ki geri bildirim test edilsin
                    texts = btns.all_inner_texts()
                    turn = page.evaluate(f'window.C.LV["{lid}"].scene[{t}]')
                    wrong = [o['t'] for o in turn['opts'] if not o.get('ok')]
                    target = next((x for x in texts if x in wrong), texts[0])
                    page.click(f'[data-a=sa]:not([disabled]) >> text="{target}"')
                    if n == 0 and t == 0 and k == 0: page.screenshot(path=f'{OUT}/03-wrong-feedback.png')
                    overflow(page, f'{lid} tur {t}')
                    k += 1
                    if k > 6: issues.append(f'{lid} tur {t}: doğru cevaba ulaşılamadı'); break
                if lid == 'job' and t == 1: page.screenshot(path=f'{OUT}/04-correct.png')
                if lid == 'cafe' and t == nturns-1: page.screenshot(path=f'{OUT}/10-partner-turn.png')
                page.click('[data-a=sn]')
            ks = 0
            while page.locator('[data-a=sk]').count() > 0:
                if page.locator('[data-a=rv]').count() > 0: page.click('[data-a=rv]')
                if lid == 'cafe' and ks == 1: page.screenshot(path=f'{OUT}/09-role-card.png')
                overflow(page, f'{lid} rol kartı {ks}')
                page.click('[data-a=sk]'); ks += 1
                if ks > 12: issues.append(f'{lid}: rol kartları bitmiyor'); break
            page.click('[data-a=fin]')
            page.click('[data-a=home]')
        gr = page.evaluate('Object.keys(window.C.GR)')
        if only: gr = [x for x in gr if x in only.split(',')]
        for gid in gr:
            page.click(f'[data-a=gram][data-v={gid}]')
            if gid == 'g6': page.screenshot(path=f'{OUT}/05-grammar-lesson.png', full_page=True)
            overflow(page, f'{gid} ders')
            page.click('[data-a=gs]')
            nq = page.evaluate(f'window.C.GR["{gid}"].q.length')
            for i in range(nq):
                q = page.evaluate(f'window.C.GR["{gid}"].q[{i}]')
                wrong = [o['t'] for o in q['opts'] if not o.get('ok')]
                page.click(f'[data-a=ga] >> text="{wrong[0]}"')
                if gid == 'g1' and i == 0: page.screenshot(path=f'{OUT}/06-grammar-wrong.png')
                overflow(page, f'{gid} soru {i}')
                page.click('[data-a=gn]')
            page.click('[data-a=home]')
        page.click('[data-a=errs]')
        page.screenshot(path=f'{OUT}/07-errors.png', full_page=True)
        overflow(page, 'hatalarımız')
        nerr = page.evaluate("JSON.parse(localStorage.getItem('bm-eng-v1')).err.length")
        print('kaydedilen hata:', nerr)
        page.click('[data-a=home]')
        page.click('[data-a=rev]')
        page.screenshot(path=f'{OUT}/08-review.png')
        ctx.close()
    b.close()

print('JS hataları:', errors or 'yok')
print('Sorunlar:', issues or 'yok')
