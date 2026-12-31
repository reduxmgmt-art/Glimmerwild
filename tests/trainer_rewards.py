"""Stage evolution and knockout rewards in isolated Chromium storage."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page(reduced_motion='reduce')
    page.goto(sys.argv[1])
    run = page.evaluate
    run("localStorage.setItem('glimmer-v127','prior');enterCampaign(false)")
    page.wait_for_function('!onTitle&&!starting')
    run("""()=>{
      newGame(true,'boy');delete S.introPage;close();
      S.team=[mon('Glowfly',12,Array(6).fill(16))];
      gain(S.team[0],84,()=>{close();window.saved=save()},true)
    }""")
    for _ in range(6):
        if run('!!window.saved'):
            break
        page.locator('#panel button').first.click(timeout=4000)
    assert run('window.saved')
    page.reload()
    assert run('display(S.team[0])') == 'Gleamwing'
    assert run('learned(S.team[0]).some(m=>m.name==="Beacon flash")')
    assert run('localStorage.getItem("glimmer-v127")') == 'prior'
    run('enterCampaign(false)')
    page.wait_for_function('!onTitle&&!starting')
    run("""()=>{
      // Skip presentation while retaining battle, damage, participation and gain.
      Math.random=()=>.5;
      let strike;
      lanternGate=(side,msg,next)=>next();
      drain=(d,from,msg,next)=>next();
      say=(lines,next)=>{if(next)next()};
      choose=(msg,opts)=>{if(opts.length===1&&opts[0][0]==='Next')opts[0][1]();else if(opts.length)strike=opts[0][1]};
      window.requestAnimationFrame=cb=>cb(performance.now()+2000);
      recoverParty=()=>{recovering={};restoreAfterLoss();recovering=null};
      const member=()=>mon('Embercub',50,Array(6).fill(16));
      const foe=lv=>Object.assign(mon('Glowfly',lv),{hp:1});
      function check(...expected){
        const got=S.team.map(c=>c.xp);
        if(String(got)!==String(expected))throw Error(got+' vs '+expected)
      }
      S.team=[member()];battle([foe(20)]);strike();check(100);
      S.team=[member()];battle([foe(20)],'luma');strike();check(120);
      S.team=[member()];battle([foe(20)],'leader');strike();check(120);
      S.team=Array.from({length:5},member);
      battle([foe(19)],'opal');
      for(const c of S.team.slice(1,4))fight.sendOut(c);
      strike();check(29,28,28,29,0);
      S.team=[member(),member()];
      battle([foe(20)],'sedge');
      S.team[1].hp=1;fight.sendOut(S.team[1]);
      if(S.team[1].hp!==0)throw Error('Expected a faint');
      strike();check(120,0);
      S.team=[member()];
      battle([foe(20),mon('Glowfly',100)],'ori');
      strike();check(120);
      S.team[0].hp=1;strike();check(120);
      if(fight||S.team[0].hp!==maxHp(S.team[0]))throw Error('Recovery failed');
      battle([foe(20)],'ori');strike();check(240);
    }""")
    print('Evolution, reload, wild, trainer, boss, shared EXP, faint and retry passed')
    browser.close()
