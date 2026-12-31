n=>{
let seed=12453+1009*(n%3)
const log=[],seen={},bosses=[],spent=[],used={},fail=[],out={events:log,seen,bosses,spent,used,fail}
let targetName='',phase='route',opts=[],msg='',lost=false,active='',wild=false,turns=0
const levels=()=>S.team.map(c=>display(c)+' '+c.lv+' '+c.hp+'/'+maxHp(c))
const bag=()=>[S.glimmer,...potions.map(i=>S[i.key]),...orbTypes.map(i=>S[i.key])]
const record=id=>log.push([id,S.map,levels(),bag()])
const check=(v,m)=>{if(!v)throw Error(m+' '+msg)}
try{
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
newGame(true,'boy');delete S.introPage;close()
S.wildSeed=[seed,seed*7113]
const origChoose=choose
draw=()=>{};status=()=>{};walk=(f,cb)=>cb()
lanternGate=(s,t,cb)=>cb();drain=(c,h,t,cb)=>cb()
throwOrb=(t,c,cb)=>cb();growthPanel=(c,o,cb)=>cb();evolutionMoment=(c,cb)=>cb()
window.requestAnimationFrame=cb=>cb(performance.now()+2000)
recoverParty=()=>{lost=true;recovering={};restoreAfterLoss();recovering=null}
say=(lines,next)=>{msg=lines.join(' ');if(next)next();else if(fight?.settled){fight=null;save()}}
choose=(t,o)=>{msg=t;opts=o;if(o.length===1&&o[0][0]==='Next')o[0][1]()}
const pick=i=>{const cb=opts[i]?.[1];check(cb,'no option '+i);opts=[];cb()}
const offerOld=offer
offer=(c,m,next)=>{
 const list=learned(c)
 if(list.length<4)return offerOld(c,m,next)
 const score=x=>x.power*(x.accuracy/100)*(x.type==='normal'?.83:1)*(x.category==='Physical'?stats(c).attack:stats(c).specialAttack)
 const i=list.indexOf([...list].sort((a,b)=>score(a)-score(b))[0])
 if(score(m)>score(list[i]))c.slots[i]=m.name
 next()
}
viewing={index:n%3};confirmStarter();pick(0)
const starter=S.team[0].s
const use=k=>used[k]=(used[k]||0)+1
const leads=out.leads={},route=out.route={}
let rotating=false,cursor=0,line=[]
function rotate(){
 if(rotating&&n>=3){
  for(let j=0;j<3;j++){
   const s=line[cursor++%3]
   if(S.team.some(x=>x.s===s&&x.hp)){lead(s);return}
  }
 }
 const alive=S.team.filter(c=>c.hp)
 if(!alive.length)return
 const c=phase!=='training'?alive.find(t=>t.s===starter)||alive[0]:alive.sort((a,b)=>a.lv-b.lv||a.xp-b.xp)[0]
 lead(c.s)
}
function fightLoop(){
 let count=0
 while(fight){
  check(++count<160,'too many turns')
  const {me,foe}=fight
  check(msg.startsWith('What will'), 'battle prompt')
  if(wild&&targetName&&foe.s!==targetName){pick(6);continue}
  if(count===1&&S.team.length===3&&(phase==='training')){
   const best=S.team.filter(x=>x.hp>0).sort((a,b)=>b.lv-a.lv)[0]
   if(best.lv>=me.lv+2){fight.sendOut(best);use('switch');continue}
  }
  const moves=learned(me),rank=m=>baseDamage(me,foe,m)*m.accuracy/100
  const best=[...moves].sort((a,b)=>rank(b)-rank(a))[0]
  const orb=[...orbTypes].reverse().find(i=>S[i.key])
  if(wild&&orb&&['Dewfrog','Lilypup','Ripplet','Burrmole','Zapmoth','Chirrup'].includes(foe.s)&&!S.team.some(c=>c.s===foe.s)&&S.team.length<3&&
     (foe.hp<maxHp(foe)*.65||rank(best)*1.6>=foe.hp)){
    pick(4);pick(opts.findIndex(o=>o[3]?.key===orb.key));use(orb.key);pick(0);continue
  }
  const potion=potions.find(i=>S[i.key]&&i.hp>=maxHp(me)*.45)||potions.find(i=>S[i.key])
  if(me.hp<maxHp(me)*.34&&potion&&count<25&&!(rank(best)*.94>foe.hp&&spd(me)>=spd(foe))){
    pick(4);pick(opts.findIndex(o=>o[3]?.key===potion.key));pick(0);use(potion.key);pick(S.team.indexOf(me));continue
  }
  pick(moves.indexOf(best))
 }
}
const start=startWild
startWild=f=>{
 const k=S.map+' '+phase
 ;(seen[k]??=[]).push(f.s+' '+f.lv)
 rotate();useLead();wild=true;start(f);fightLoop();wild=false
}
function enter(map,x=1,y=11){
 Object.assign(S,{map,x,y,face:'e'});supplyOrbs(false)
}
function clinic(restock=false){
 if(MAPS[S.map].kind!=='clinic')enter(({crag:'cragCare',spire:'spireCare',vesper:'veilCare',haven:'havenCare'})[S.map],7,8)
 nurse()
 for(const item of [potions[S.potionTier-1],orbTypes[0]]){
  const amount=item.hp?(restock?10:6):4
  while(S[item.key]<amount&&S.glimmer>=shopPrices[item.key]){
   choose=origChoose;shopQuantity(item,0);const btn=menuButtons()[0];btn.click();close();choose=(t,o)=>{msg=t;opts=o;if(o.length===1&&o[0][0]==='Next')o[0][1]()}
   spent.push([S.map,item.n,shopPrices[item.key]])
   check(spent.length<80,'shop loop')
  }
 }
}
function treat(){
 const c=S.team.find(c=>c.hp>0)
 if(c&&c.hp<maxHp(c)*.5){
  const i=potions.find(i=>S[i.key])
  if(i){useItem(i);use(i.key);pick(S.team.indexOf(c))}
 }
}
function lead(s){
 const c=S.team.find(c=>c.s===s&&c.hp)
 if(c)applySlots([c,...S.team.filter(x=>x!==c)])
}
function useLead(){
 const c=S.team.find(c=>c.hp)
 if(rotating)out.post[c.s]=(out.post[c.s]||0)+1
 leads[c.s]=(leads[c.s]||0)+1
}
function duel(id){
 const who=({leader:'brenna',scout:'pim',miner:'dot',shade:'jasper'})[id]||id
 const npc=NPCS().find(x=>x.map===S.map&&x.look===who)
 check(npc,'missing '+id)
 if(S.team.some(t=>!t.hp||t.hp<maxHp(t)*.45)){
  const pos=[S.map,S.x,S.y]
  enter(S.done.cantor?'veilCare':S.done.shade?'havenCare':S.done.leader?'willowCare':'cragCare',7,8);nurse();enter(...pos)
 }
 rotate();useLead();const before=[id,levels(),bag()];if(id==='maris')out.marisTeam=S.team.map(c=>[c.s,c.lv,stats(c).speed,c.ivs,c.slots])
 lost=false;npc.talk()
 if(id==='shade')pick(0)
 fightLoop()
 if(lost)fail.push(before)
 else check(S.done[id],'no win '+id)
 if(['leader','shade','maris','veyra'].includes(id))bosses.push([...before,!lost,levels(),bag()])
}
const dirs=[[1,0],[-1,0],[0,1],[0,-1]]
function path(test){
 const rows=MAPS[S.map].m,blocked=new Set(NPCS().filter(t=>t.map===S.map).map(t=>[t.x,t.y].join()))
 const q=[[S.x,S.y,[]]];blocked.add([S.x,S.y].join())
 for(const [x,y,p] of q){
  if(test(x,y))return p
  for(const [i,j] of dirs){
   const u=x+i,v=y+j,t=rows[v]?.[u],k=[u,v].join()
   if(!t||'HWXMLCD'.includes(t)||blocked.has(k)||edgeBlocked(rows,x,y,i,j)||sigilChestAt(u,v))continue
   if(S.map==='ascent'&&cliffLoot.some(([a,b])=>a===u&&b===v))continue
   blocked.add(k);q.push([u,v,p.concat([[i,j]])])
  }
 }
}
const stepsByMap=out.grass={}
function go(p){
 const orig=[S.map,S.x,S.y]
 for(const [i,j] of p){
  const x=S.x+i,y=S.y+j
  if(phase==='route')(route[S.map]??=[]).push([x,y])
  if(MAPS[S.map].m[y][x]==='G'){
   const k=S.map+' '+phase
   ;(stepsByMap[k]??=[]).push([x,y,MAPS[S.map].m[S.y][S.x]!=='G',S.wildStep])
  }
  treat();lost=false;busy=false;tryStep(i,j)
  if(lost){fail.push(['wild',orig]);enter(...orig);return false}
  check(x===S.x&&y===S.y,'blocked '+[S.map,x,y])
 }
 return true
}
function hunt(count){
 phase='search'
 for(let i=0;i<count;i++){
  const p=path((x,y)=>MAPS[S.map].m[y][x]==='G'&&(x!==S.x||y!==S.y))
  if(!p)break
  go(p)
 }
 phase='route'
}
function chest(){
 const m=fieldSigils[S.map]||gymSigils[S.map]
 if(!m||!S.done[m.leader])return
 if(m.place)check(go(path((x,y)=>Math.abs(m.x-x)+Math.abs(m.y-y)===1)),'chest path')
 claimSigil();check(ownsSigil(m),'chest')
 for(const c of S.team)if(canLearnSigil(c.s,m))offer(c,sigils.find(x=>x.key===m.key),()=>{})
}
function area(map,x=1,y=11,exit=28){
 enter(map,x,y);lead(starter)
 for(let j=0;j<30;j++){
  const ids=NPCS().filter(t=>t.map===map&&!S.done[t.look==='pim'?'scout':t.look])
  if(!ids.length)break
  const targets=ids.map(t=>[t,path((a,b)=>Math.abs(t.x-a)+Math.abs(t.y-b)===1)]).filter(v=>v[1]).sort((a,b)=>a[1].length-b[1].length)
  check(targets.length,'unreachable '+map+ids.map(t=>t.look))
  const [t,p]=targets[0]
  if(!go(p))continue
  const pos=[S.map,S.x,S.y]
  if(map==='vault'&&t.look==='jasper')lead(starter)
  treat();duel(t.look==='pim'?'scout':t.look)
  if(lost){
   if(fail.filter(v=>v[0]===t.look).length%2===0){
    enter(map==='fen'||map==='strand'?'havenCare':'willowCare',7,8)
    clinic(true);record('restock '+t.look)
   }
   enter(...pos)
  }
 }
 check(!NPCS().some(t=>t.map===map&&!S.done[t.look==='pim'?'scout':t.look]),'trainer loop '+map)
 if(map!=='vault')chest()
 if(exit){const p=path((a,b)=>a===exit&&b===(map==='ascent'?8:11));if(p)go(p);else log.push(['exit missing',map])}
 record(map)
}
function boss(id,preferred){
 for(let j=0;j<6;j++){
  const pos=[S.map,S.x,S.y];lead(j?starter:preferred);treat();duel(id)
  if(!lost)return
  if(j%2===1){enter(id==='veyra'||id==='cantor'?'veilCare':id==='maris'?'havenCare':'cragCare',7,8);clinic(true)}
  enter(...pos)
 }
 throw Error('loss loop '+id)
}
function prep(map,lv,limit=300){
 phase='training'
 let i=0
 enter(map,map==='meadow'?28:1,11)
 while((S.team.length<3||S.team.some(t=>t.lv<lv))&&i<limit){
  if(S.team.some(t=>!t.hp||t.hp<maxHp(t)*.5)){
   const pos=[map,S.x,S.y];enter('willowCare',7,8);nurse();enter(...pos)
  }
  rotate()
  go(path((x,y)=>MAPS[map].m[y][x]==='G'&&(x!==S.x||y!==S.y)));i++
 }
 log.push(['prep',map,i,levels()])
 phase='route'
}
record('start')
area('meadow',28,11,0);hunt(38);area('route');prep('meadow',5);prep('route',7)
enter('crag');clinic();enter('gym',7,9);boss('miner');boss('leader','Burrmole');chest()
enter('lab');wren();area('ridge',1,11,0)
prep('ridge',10);line=S.team.map(x=>x.s);rotating=true
record('rotation start');out.post={}
enter('crag');clinic();area('briar',5,20);area('grotto');area('lake');area('vault')
lead('Flickit');boss('shade',starter);chest()
enter('haven');clinic();record('preMaris')
enter('tide',7,9);enterTide('tide');S.x=4;S.y=7;exploreTile();S.x=10;exploreTile();check(lamps()===7,'lights');boss('maris','Flickit');chest()
enter('sunquay',15,10);harborStep(14,10,true);pick(0);check(canSail(),'sail')
area('strand',15,18);area('fen');area('ascent',4,25,39)
enter('spire');clinic();area('reach');enter('vesper');clinic();enter('chancel',7,9)
boss('cantor');boss('veyra',starter);chest();record('finish');save()
}catch(e){out.error=e.stack;record(msg)}
return out}
