"""Optional browser smoke test for an already running local preview server.

Use Python with Playwright and installed Chromium, or CHROME_PATH for an
existing compatible Chromium binary. This is not a production dependency.
Run from the repository root, with the server port as the first argument.
The default preview base path is /moto-specs; set MOTO_TEST_BASE_PATH="" for root.
"""
from urllib.request import urlopen
from urllib.error import HTTPError
from time import perf_counter, sleep
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, sys, os
bikes=json.loads(Path("src/data/bikes.verified.json").read_text())
base='http://127.0.0.1:'+sys.argv[1]+os.getenv('MOTO_TEST_BASE_PATH','/moto-specs')+'/'
for i in range(50):
    try:
        urlopen(base, timeout=2).close()
        break
    except OSError:
        sleep(.25)
else:
    raise RuntimeError('server startup timeout')
def route(bikes):
    return base+'compare/'+'-vs-'.join(sorted(b['slug'] for b in bikes))+'/'
for n in [0,2,3,4]:
    t=perf_counter()
    with urlopen(route(bikes[:n]) if n else base) as r:
        html=r.read()
        print('HTML',n, r.status, len(html), round((perf_counter()-t)*1000), r.headers.get('Cache-Control'), 'noindex' in html.decode('utf8'),flush=True)
        assert r.status == 200 and 'noindex' in html.decode('utf8')
for slug in ['unknown-vs-unknown2', bikes[0]['slug']+'-vs-'+bikes[0]['slug']]:
    try:
        with urlopen(base+'compare/'+slug+'/') as r: code=r.status
    except HTTPError as e: code=e.code
    print('INVALID',code,flush=True)
    assert code == 404
with urlopen(base+'sitemap.xml') as r:
    xml=r.read().decode()
    print('SITEMAP',r.status,xml[:500],flush=True)
    assert xml.count('<loc>')==0
with sync_playwright() as pl:
    browser=pl.chromium.launch(**({'executable_path': os.environ['CHROME_PATH']} if os.getenv('CHROME_PATH') else {}))
    for width in [320,1280]:
        page=browser.new_page(viewport={'width':width,'height':900}, is_mobile=width==320, has_touch=width==320)
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(base)
        page.get_by_role('heading',name='Compare motorcycles').wait_for()
        page.get_by_role('button',name='Use These Bikes').click()
        page.wait_for_url('**/compare/**')
        assert page.locator('.cards article').count()==2
        shared=page.url
        page.reload()
        page.get_by_role('button',name='Clear All').wait_for()
        assert page.locator('.cards article').count()==2
        assert page.url==shared
        for n in [3,4]:
            page.goto(route(bikes[:n]))
            page.get_by_role('button',name='Clear All').wait_for()
            assert page.locator('.cards article').count()==n
            page.wait_for_function('Array.from(document.querySelectorAll(".cards img")).every(img=>img.complete && img.naturalWidth>0)')
            dims=page.evaluate('({width:document.documentElement.clientWidth, scroll:document.documentElement.scrollWidth})')
            assert dims['scroll'] <= dims['width']+1, dims
            page.reload()
            page.get_by_role('button',name='Clear All').wait_for()
            assert page.locator('.cards article').count()==n
        page.get_by_role('button',name='Metric',exact=True).click()
        assert page.get_by_role('button',name='Metric',exact=True).get_attribute('aria-pressed')=='true'
        page.locator('.cards article button').first.click()
        page.wait_for_timeout(300)
        assert page.locator('.cards article').count()==3
        assert page.get_by_role('searchbox',name='Search motorcycles').is_visible()
        page.get_by_role('button',name='Clear All').click()
        page.wait_for_url(base)
        page.get_by_role('searchbox').fill('xzzzzzz')
        page.get_by_text('No matches. Try a make, model or year.').wait_for()
        page.get_by_role('searchbox').fill('KLR 650')
        page.locator('.choices button').first.click()
        assert page.locator('.cards article').count()==1
        print('BROWSER',width,'passed; no page overflow; browser errors:', errors,flush=True)
        assert not errors
        page.close()
    browser.close()
