"""Run with Python Playwright and Chromium. Pass an optional hosted atlas URL."""
import functools
import http.server
import pathlib
import shutil
import sys
import threading
from playwright.sync_api import sync_playwright

def check(page, url):
    page.goto(url)
    page.wait_for_selector('#grid a[aria-current]')
    page.evaluate("""() => {
      const check=(ok,msg)=>{if(!ok) throw Error(msg)}
      check(forms.length===100 && new Set(forms.map(f=>f.img)).size===100,'portraits')
      check(!forms.some(f=>[87,90,91,93].includes(f.id)),'retired numbers')
      document.body.classList.add("reading")
      for(const f of forms){
        show(f)
        check(!$('detail').innerText.match(/undefined|NaN/),f.name)
        check(f.places.length || game.rarity[f.s]==='Starter',f.name)
        check(document.querySelectorAll('tbody tr').length===16,f.name)
        for(const a of document.querySelectorAll('.line a')){
          check(forms.some(o=>o.s===f.s && '#'+o.id===a.hash),a.hash)
        }
        $('level').value=f.max
        stats()
        const values=Array.from(document.querySelectorAll('meter'),m=>m.value)
        check($('value').textContent.endsWith("Total "+values.reduce((a,b)=>a+b,0)),f.name)
        check(values.length===6 && values.every(v=>v>0),f.name)
        check($('detail').scrollWidth<=$('detail').clientWidth,f.name)
      }
      document.body.classList.remove("reading")
    }""")
    page.fill('#search', 'Thunder Fang')
    assert page.locator('#grid a:visible').count() == 7
    page.fill('#search', 'Stormane')
    assert page.locator('#grid a:visible').count() == 1
    page.fill('#search', 'Vesperyn')
    page.click('#grid a:visible')
    page.wait_for_selector('#detail img[alt="Vesperyn"]')
    assert 'Blackglass Reach' in page.inner_text('#detail')
    page.get_by_text('All 31', exact=True).click()
    page.locator('#level').press('End')
    assert 'Total 1206' in page.inner_text('#value')
    assert page.inner_text('#ivSum') == '186 / 186'
    page.get_by_text('All 16', exact=True).click()
    assert 'Total 1116' in page.inner_text('#value')
    page.get_by_text('Reset to 0', exact=True).click()
    assert 'Total 1020' in page.inner_text('#value')
    for i in range(6):
        slider = page.locator('#sim input').nth(i)
        slider.press('End')
        assert 'Total '+str(1020+31*(i+1)) in page.inner_text('#value')
    assert page.evaluate('localStorage.length') == 0

with sync_playwright() as p:
    root = pathlib.Path(__file__).resolve().parents[1]
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = sys.argv[1] if sys.argv[1:] else f'http://127.0.0.1:{server.server_port}/atlas.html'
        browser = p.chromium.launch(executable_path=shutil.which('chromium'))
        for width in (1280, 375):
            page = browser.new_page(viewport=dict(width=width, height=760))
            check(page, url)
            print(width, 'passed')
        browser.close()
        server.shutdown()
