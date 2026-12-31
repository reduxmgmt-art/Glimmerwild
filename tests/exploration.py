"""Staged exploration chest checks. Pass the game URL."""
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
        run("enterCampaign(false)")
        page.wait_for_function('!onTitle&&!starting')
        run("""gymFirst=>{
          newGame(true,'boy');delete S.introPage;close();
          S.team=['Zippit','Flickit','Brocket','Bellkit'].map(s=>mon(s,5));
          const check=(v,k)=>{if(!v)throw Error(k+' '+panel.innerText)};
          const gold=S.glimmer,amount={ridge:50,briar:75,lake:100,vault:125,gym:100};
          const order=gymFirst?['gym','ridge']:['ridge','gym'];
          for(const map of [...order,'briar','lake','vault']){
            const m=fieldSigils[map]||gymSigils[map],{x,y}=m.guard?m:chestTile;
            const before=S.glimmer;
            Object.assign(S,{map,x:x-1,y,face:'e'});
            if(map==='vault')S.done.jasper=1;
            check(!ownsSigil(m)&&sigilChestAt(x,y),map+' missing');
            tryStep(1,0);check(S.x===x-1,map+' collision');
            if(!S.done[m.leader]){
              fieldAction();check(panel.innerText.includes(m.guard||'Locked'),map+' lock');close()
            }
            S.done[m.leader]=1;
            if(fieldSigils[map]){
              const original=save;
              try{save=()=>false;fieldAction();check(!ownsSigil(m)&&S.glimmer===before,'rollback');close()}
              finally{save=original}
            }
            fieldAction();check(ownsSigil(m)&&panel.innerText.includes(m.name),map+' claim');
            check(panel.innerText.includes(amount[map]+' Glimmer'),map+' receipt');
            close();claimSigil();check(!sigilChestAt(x,y)&&S.glimmer===before+amount[map],map+' repeat')
          }
          check(S.glimmer===gold+450,'bonus');
          for(const map of ['tide','chancel']){
            S.map=map;S.done[gymSigils[map].leader]=1;claimSigil();close()
          }
          S.map='ridge';S.x=26;S.y=14;save();openBag()
        }""", width == 375)
        buttons = page.locator('#panel button')
        def click(label):
            buttons.filter(has_text=label).first.click(timeout=4000)
        for move, target in [('Heavy Slam','Brocket'),('Echo Burst','Bellkit'),
                             ('Static Pulse','Zippit'),('Thunder Fang','Flickit')]:
            click(move)
            assert buttons.filter(has_text='Incompatible').first.is_disabled()
            click(target)
            click('Next')
            click('Back')
        wallet_before = run('S.glimmer')
        page.reload()
        assert run('S.glimmer') == wallet_before
        assert run("""sigils.every(ownsSigil)&&S.team.every(c=>learned(c).some(m=>m.key))""")
        run("enterCampaign(false)")
        page.wait_for_function('!onTitle&&!starting')
        attack = 'Static Pulse' if width == 375 else 'Thunder Fang'
        if width == 1280:
            run('S.team.unshift(S.team.splice(1,1)[0])')
        run("battle([mon('Ripplet',1)])")
        click('Next')
        run('''()=>{
          for(const m of sigils.slice(3)){
            const fx=prepareAttack(fight.me,fight.foe,m);
            if(fx.kind==='orb')throw Error(m.name);
            for(const t of [.6,1.1]){fx.ms=fx.travel*t;paintAttack(fx)}
          }
        }''')
        click(attack)
        page.wait_for_function("name=>panel.innerText.includes('used '+name)",arg=attack,timeout=8000)
        assert not errors, errors
        print(width, 'exploration passed')
        page.close()
