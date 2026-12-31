"""Run against the game URL with Playwright and Chromium."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':375,'height':800}, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(sys.argv[1])
    run = page.evaluate
    run("localStorage.setItem('glimmer-v126','prior');enterCampaign(false)")
    page.wait_for_function('!onTitle&&!starting')
    run("""()=>{
      newGame(true,'boy');delete S.introPage;close();
      S.team=['Zippit','Magnip','Flickit','Orbloom','Chirrup','Mallowump'].map(s=>mon(s,60));
      S.team[0].slots=learnset("Zippit").slice(-4).map(m=>m.name)
      save()
    }""")
    page.reload()
    assert run("S.team.map(display).join()") == 'Voltail,Polarhorn,Stormane,Orbloom,Cantowl,Mallowump'
    assert run("localStorage.getItem('glimmer-v126')==='prior'")
    run('enterCampaign(false)')
    page.wait_for_function('!onTitle&&!starting')
    run("battle([mon('Mallowump',40)])")
    page.locator('#panel button').filter(has_text='Next').first.click()
    page.wait_for_function("panel.innerText.includes('Tail Circuit')")
    run("""()=>{
      for(const s of ["Hushop","Brocket","Hartwarden","Gryphalon"]){
        const user=mon(s,60);
        for(const m of learnset(s).filter(m=>m.type!=="normal")){
          const fx=prepareAttack(user,fight.foe,m);
          if(fx.kind!==(m.type==="wind"?"gust":"stone"))throw Error(m.name);
          for(const t of [.6,1.1]){fx.ms=fx.travel*t;paintAttack(fx)}
        }
      }
      for(const c of S.team){
        for(const lv of [1,60])for(const a of [0,4]){
          if(!model({...c,lv},a,true).inkBox.w)throw Error(c.s)
        }
        if(!sigils.some(m=>canLearnSigil(c.s,m)))throw Error(c.s)
        for(const m of learnset(c.s)){
          const fx=prepareAttack(c,fight.foe,m);
          for(const t of [.6,1.1]){fx.ms=fx.travel*t;paintAttack(fx)}
        }
      }
    }""")
    page.locator('#panel button').filter(has_text='Tail Circuit').first.click()
    page.wait_for_function("panel.innerText.includes('used Tail Circuit')")
    assert not errors, errors
    print('Expansion save, models, effects and battle passed')
