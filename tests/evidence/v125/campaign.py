from playwright.sync_api import sync_playwright
from pathlib import Path
import json,sys
root=Path(__file__).parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for n in range(6):
  a=b.new_page(reduced_motion='reduce')
  a.route('http://localhost/game',lambda r:r.fulfill(path=root/'Glimmerwild.html',content_type='text/html'))
  a.goto('http://localhost/game')
  a.evaluate("enterCampaign(false)")
  a.wait_for_function('!onTitle&&!starting')
  data=a.evaluate((root/'campaign.js').read_text(),n)
  (root/f'run{n}.json').write_text(json.dumps(data,indent=1))
  print(n,data.get('error'),data['events'][-4:],flush=True)
  if not data.get('error'):
   a.reload()
   print('reload',a.evaluate('[S.done.veyra,S.glimmer,S.team.map(display)]'))
  a.close()
