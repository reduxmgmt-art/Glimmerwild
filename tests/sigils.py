"""Run against a local game server with Python Playwright and Chromium."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width in (375, 1280):
        page = browser.new_page(viewport={'width': width, 'height': 800}, reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(sys.argv[1])
        run = page.evaluate
        run("localStorage.setItem('glimmer-v122','prior');enterCampaign(false)")
        page.wait_for_function('!onTitle&&!starting')
        run("""()=>{
          newGame(true,'boy');delete S.introPage;close();
          S.team=['Embercub','Puddlet','Sproutling'].map(s=>mon(s,5));
          for(const [map,m] of Object.entries(gymSigils)){
            Object.assign(S,{map,x:8,y:3,face:'e'});
            const before=S.glimmer;
            tryStep(1,0);fieldAction();
            if(S.x!==8||!panel.innerText.includes('Locked'))throw Error(map+' lock');
            close();S.done[m.leader]=1;fieldAction();close();claimSigil();
            if(S.glimmer!==before+m.bonus||gymChestAt(9,3))throw Error(map+' reward');
          }
          openBag()
        }""")
        buttons = page.locator('#panel button')
        def click(label):
            buttons.filter(has_text=label).first.click(timeout=3000)
        for move, target in zip(['Steam Burst','Mist Gust','Seedstone'],['Embercub','Puddlet','Sproutling']):
            click(move)
            assert buttons.filter(has_text='Incompatible').first.is_disabled()
            click('Move details')
            assert '16' in page.locator('#panel').inner_text()
            click('Back')
            click(target)
            click('Next')
            assert buttons.filter(has_text=target).first.is_disabled()
            click('Back')
        run("S.team[1].slots=learnset('Puddlet').slice(0,3).map(m=>m.name).concat('Mist Gust');S.team[1].lv=30")
        click('Steam Burst')
        click(run('display(S.team[1])'))
        click('Mist Gust')
        click('Forget Mist Gust')
        click('Next')
        assert run("S.team[1].slots.length===4&&S.team[1].slots.includes('Steam Burst')")
        click('Back')
        click('Mist Gust')
        click(run('display(S.team[1])'))
        click('Steam Burst')
        click('Forget Steam Burst')
        click('Next')
        page.reload()
        assert run("""localStorage.getItem('glimmer-v122')==='prior'&&sigils.slice(0,3).every((m,i)=>
            ownsSigil(m)&&learned(S.team[i]).some(a=>a.name===m.name))""")
        assert run("effect('water','Pebblit')>1&&effect('water','Puddlet')<1")
        run('enterCampaign(false)')
        page.wait_for_function('!onTitle&&!starting')
        run("battle([mon('Pebblit',1)])")
        click("Next")
        page.wait_for_function("panel.innerText.includes('Steam Burst')", timeout=8000)
        assert '💧 Steam Burst' in page.locator('#panel').inner_text()
        assert 'Special' not in page.locator('#panel').inner_text()
        click('Steam Burst')
        page.wait_for_function("panel.innerText.includes('used Steam Burst')")
        assert not errors, errors
        print(width, 'passed')
        page.close()
