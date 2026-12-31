// Run with Node when expanding the roster. Evaluate the shipped data without starting a game.
const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function section(first,next){
 const i=source.indexOf(first),j=source.indexOf(next,i+1);
 assert(i>=0&&j>i,first);
 return source.slice(i,j)
}
const S={done:{},team:[],vault:[]};
const game=require('node:vm').runInNewContext([
 section('const MAPS={','const cliffArt='),
 section('const edgeSides=', 'function townDetail('),
 section('const trailTrainers=', 'const homes='),
 section('const SP={','function newWildSeed()'),
 section('const PROFILES={','const evTotal='),
 section('const potential=', 'function initTraits('),
 section('function healthAt','const spd='),
 section('const TYPE2={','const available='),
 section('const gymSigils=', 'const ownsSigil='),
 section('function enemyChoice(', 'function foePick('),
 section('const captureRates={','function shakeThreshold'),
 section('const newHabitats=', 'const markerPool='),
 section('const appraisalGrades=', 'const cardTitles='),
 '({enemyChoice,edgeBlocked,trailTrainers,fieldSigils,wildMix,sigils,canLearnSigil,stats,potential,baseDamage,rollDamage,appraisal,wildAt,wildIVs,perfectFloor,SP,families,rarity,finalStats,stage,display,speciesStats,learnset,captureRates,EFF,effect,MAPS,encounterPool,encounterWeights})'
].join('\n'),{S});
const species=Object.keys(game.SP),forms=new Set(),wild=new Set();
const ranges={Common:[680,760],Uncommon:[730,810],Rare:[790,870],Starter:[830,880],"Pseudo-legendary":[900,960],Legendary:[970,1050]};
function checkFamily(s){
 const moves=game.learnset(s),stages=game.families[s][0];
 assert.equal(new Set(moves.map(m=>m.name)).size,16,s);
 assert(moves.every((m,i)=>m.level>=1&&m.level<=100&&(!i||m.level>=moves[i-1].level)),s);
 assert.equal(game.captureRates[s].length,stages.length+1,s);
 for(const name of [s,...stages.map(row=>row[1])]){
  assert(!forms.has(name),name);
  forms.add(name)
 }
 let prev;
 for(let lv=1;lv<=100;lv++){
  const stats=Object.values(game.speciesStats({s,lv}));
  if(prev){
   const gains=stats.map((n,i)=>n-prev[i]);
   assert(Math.min(...gains)>=0&&gains.filter(n=>n>0).length>=(lv<=30?6:5),s+' level '+lv)
  }
  prev=stats
 }
 assert.deepEqual(prev,Array.from(game.finalStats[s]),s);
 const total=prev.reduce((a,b)=>a+b),[low,high]=ranges[game.rarity[s]];
 assert(total>=low&&total<=high,s+" "+total);
 for(const [i,[lv,name]] of stages.entries()){
  assert.equal(game.stage({s,lv:lv-1}),i,s);
  assert.equal(game.display({s,lv}),name,s)
 }
}
for(const s of species)checkFamily(s);
// Saltip specializes on evolution while Tidecoil keeps its offensive advantage.
assert.deepEqual(Array.from(game.finalStats.Saltip),[201,119,199,85,99,82]);
for(const lv of [28,35,50,100]){
 const creature=s=>({s,lv,ivs:Array(6).fill(16)});
 const shell=creature('Saltip'),tide=creature('Tidecoil');
 const attacker=creature('Hushop');
 function endurance(c,category){
  const move={type:'normal',category,power:40};
  return game.stats(c).hp/game.baseDamage(attacker,c,move);
 }
 assert(endurance(shell,'Physical')>endurance(tide,'Physical'),lv);
 assert(endurance(shell,'Special')<endurance(tide,'Special'),lv);
 assert(game.stats(shell).attack<game.stats(tide).attack,lv);
}
// Gleamwing gets its payoff on evolution, retaining the original Common total.
assert.equal(game.display({s:'Glowfly',lv:13}),'Gleamwing');
assert.equal(game.learnset('Glowfly').find(m=>m.name==='Beacon flash').level,13);
for(const [lv,attack,speed] of [[12,37,31],[13,43,39],[100,132,129]]){
 const stats=game.speciesStats({s:'Glowfly',lv});
 assert.deepEqual([stats.specialAttack,stats.speed],[attack,speed]);
}
for(const [,map,,,,,,,,,team] of game.trailTrainers){
 const area=game.MAPS[map];
 if(area.wild?.length)for(const [s,lv] of team)
  assert(lv>=area.lv&&lv<=area.high,map+' '+s);
}
const options=[10,40].map(d=>({m:{name:String(d),accuracy:100},d}));
function effectiveChoices(id){
 let strong=0;
 for(let i=0;i<1000;i++)
  if(game.enemyChoice(options,id,null,(i+.5)/1000).name==='40')strong++;
 return strong;
}
const choices=[null,'luma','maris'].map(effectiveChoices);
assert(choices[0]<choices[1]&&choices[1]<choices[2]&&choices[2]<1000);
console.log('Strong moves per 1000 decisions (wild, trainer, boss)',choices);

// Pebblit retains its original opening stats. The gem appears at evolution.
assert.deepEqual(Object.values(game.speciesStats({s:'Pebblit',lv:8})),[73,26,33,20,25,17]);
assert.equal(game.speciesStats({s:'Pebblit',lv:14}).specialAttack,27);
assert.equal(game.speciesStats({s:'Pebblit',lv:15}).specialAttack,35);
assert.deepEqual(Array.from(game.finalStats.Pebblit),[209,112,119,112,102,78]);
assert.deepEqual(Array.from(game.finalStats.Oredillo),[214,145,131,69,159,90]);
const prism=game.learnset('Pebblit').find(m=>m.level===27);
assert.deepEqual([prism.name,prism.type,prism.category,prism.power,prism.accuracy],
 ['Prism burst','rock','Special',46,100]);
assert.equal(game.learnset('Pebblit').at(-1).category,'Special');

// Quillfin keeps special coverage alongside its physical Water attacks.
assert.deepEqual(Array.from(game.finalStats.Quillfin),[195,155,130,90,85,115]);
const quillMoves=game.learnset('Quillfin');
for(const [lv,name,type,category,power,accuracy] of [
 [27,'Surge ram','water','Physical',40,100],
 [44,'Twister','wind','Special',52,100],
 [49,'Torrent crash','water','Physical',55,95],
 [51,'Deep current','water','Special',58,90],
 [67,'Razor tide','water','Physical',70,75]
]){
 const m=quillMoves.find(move=>move.level===lv);
 assert.deepEqual([m.name,m.type,m.category,m.power,m.accuracy],[name,type,category,power,accuracy]);
}
const normalLines={Hushop:'12,Velhare,29,Jackalune',Brocket:'28,Brockler',Bellkit:'32,Carachime',Hartwarden:'',Gryphalon:''};
for(const [s,line] of Object.entries(normalLines)){
 assert.equal(game.SP[s][0],'normal');
 assert.equal(game.families[s][0].flat().join(','),line,s)
}
for(const t of Object.keys(game.EFF))assert.equal(game.EFF[t][t],.6,t);
assert.equal(game.effect('normal','Embercub'),1);
assert.equal(game.effect('fire','Scorling'),.36);
const legendary='Vesperyn';
assert(!game.encounterPool('reach').includes(legendary));
S.done.bell=true;
assert.equal(species.length,44);assert.equal(forms.size,100);
assert(!game.encounterPool('ridge').includes('Orbloom'));
S.done.leader=true;
for(const [id,map] of Object.entries(game.MAPS)){
 if(!map.wild?.length)continue;
 const pool=game.encounterPool(id),names=new Set(pool);
 assert(names.size>=5&&names.size<=8,id);
 for(const s of names){
  assert.equal(pool.filter(x=>x===s).length,game.encounterWeights[game.rarity[s]],s);
  if(s===legendary)assert.equal(id,'reach');
  wild.add(s)
 }
}
for(const s of species)assert.equal(wild.has(s),game.rarity[s]!=='Starter',s);
S.done.vesperynCaught=true;
assert(!game.encounterPool('reach').includes(legendary));
console.log(species.length+' families, '+forms.size+' forms, '+wild.size+' wild families verified')

// Every hidden floor permits all six stats to reach 31.
for(const [roll,count] of [[0,0],[.93999,0],[.94,1],[.99,2],[.999,3]]){
 const draw=i=>i===4?roll:0;
 assert.equal(game.wildIVs('Pebblit',0,draw).filter(v=>v===31).length,count);
 assert(game.wildIVs('Pebblit',0x3fffffff,draw).every(v=>v===31));
}
assert.equal(game.perfectFloor('Vesperyn',0),3);
S.done.leader=false;
S.map='ridge';
for(const seed of [[3852278294,1581165193],[3876959742,1121971068],[3921940241,1809449142],[2898745152,2880998027]]){
 S.wildSeed=seed;
 const found=game.wildAt(9,2,false,0);
 assert.equal(game.rarity[found.s],'Common');
 assert.deepEqual([...found.ivs],[31,31,31,31,31,31]);
 assert.deepEqual(game.wildAt(9,2,false,0),found)
}
for(const [min,max,grade] of [[0,74,'D'],[75,109,'C'],[110,139,'B'],[140,164,'A'],[165,179,'S'],[180,185,'S+'],[186,186,'★']]){
 for(let total=min;total<=max;total++){
  const ivs=Array.from({length:6},(_,i)=>Math.max(0,Math.min(31,total-i*31)));
  assert.equal(game.appraisal(ivs).split(' ')[0],grade)
 }
}
assert.match(game.appraisal([31,31,31,10,24,25]),/152\/186[\s\S]+Perfect stats: 3 /);
assert.match(game.appraisal(Array(6).fill(30)),/Perfect stats: 0 /);
console.log('Hidden floors, six-perfect Commons, replay and all 187 appraisal totals verified');

for(let iv=0;iv<=31;iv++){
 for(let ev=0;ev<=252;ev+=4){
  let last=0;
  for(let lv=1;lv<=100;lv++){
   const c={lv,ivs:[iv],evs:[ev]},bonus=game.potential(c,0);
   const old=Math.floor((iv+ev/4)*lv/100);
   assert(bonus>=last&&bonus>=old&&bonus<=old+4);
   if(!iv||lv===100)assert.equal(bonus,old);
   last=bonus
  }
 }
}
const subject=(s,iv,lv=9)=>({s,lv,ivs:Array(6).fill(iv)});
assert.deepEqual([0,10,20,31].map(iv=>game.stats(subject('Embercub',iv)).specialAttack),[37,39,41,43]);
assert.deepEqual([subject('Puddlet',31),subject('Zapmoth',16)].map(c=>game.stats(c).speed),[33,32]);
function openingHits(s,target){
 const move=game.learnset(s)[0];
 return [16,31].map(iv=>{
  const damage=game.rollDamage(game.baseDamage(subject(s,iv),target,move),.5);
  return Math.ceil(game.stats(target).hp/damage)
 })
}
assert.deepEqual(openingHits('Embercub',subject('Cragmaw',16)),[11,10]);
assert.deepEqual(openingHits('Puddlet',subject('Pebblit',16,8)),[4,3]);
console.log('IV scaling, level cap, Speed and opening move checks passed')

for(const [s,map] of Object.entries({Zippit:'briar',Magnip:'grotto',Flickit:'vault',Orbloom:'ridge',Chirrup:'route',Mallowump:'meadow'})){
 S.done.leader=true;
 assert(game.encounterPool(map).includes(s),s);
 assert.equal(game.SP[s][0],['Mallowump','Chirrup'].includes(s)?'normal':'zap');
 const moves=game.learnset(s);
 assert.equal(moves.filter(m=>m.type==='wind').length,s==='Chirrup'?2:0);
 assert(moves.every(m=>m.type==='normal'||m.type===game.SP[s][0]||s==='Chirrup'&&m.type==='wind'))
}

// Compare untrained, equal-level attacks when each coverage move unlocks.
const coverage={
 Hushop:['13 Slipstream Kick'],Brocket:['14 Slate Flick','37 Cairn Crash'],
 Bellkit:[],Hartwarden:['24 Tunnel Break'],Gryphalon:['36 Quill Squall'],
 Chirrup:['10 Echo Gust','39 Resonant Gale'],Mallowump:[]
};
for(const [s,expected] of Object.entries(coverage)){
 const moves=game.learnset(s).filter(m=>m.type!=='normal');
 assert.deepEqual(Array.from(moves,m=>m.level+' '+m.name),expected,s);
 if(s==='Chirrup')continue;
 for(const m of moves){
  const wind=m.type==='wind',target=subject(wind?'Mosscub':'Cindernewt',16,m.level);
  const damage=(who,move)=>game.baseDamage(subject(who,16,m.level),target,move);
  const best=(who,type)=>Math.max(...game.learnset(who)
   .filter(x=>x.level<=m.level&&x.type===type).map(x=>damage(who,x)));
  assert(damage(s,m)>best(s,'normal'),m.name);
  assert(damage(s,m)<best(wind?'Gustling':'Pebblit',m.type),m.name)
 }
}

const compatible=m=>species.filter(s=>game.canLearnSigil(s,m));
assert.equal(new Set(game.sigils.map(m=>m.key)).size,7);
assert.deepEqual(Array.from(game.sigils,m=>compatible(m).length),[16,18,18,10,10,9,3]);
assert.equal(new Set(game.sigils.flatMap(compatible)).size,44);
for(const s of species)for(const m of game.sigils){
 assert(!game.learnset(s).some(a=>a.name===m.name),s+' '+m.name)
}
// Same-level Ripplet, 16 IVs and no training. Compare before random rolls.
function electricTrial(name,lv,s){
 const move=game.sigils.find(m=>m.name===name);
 assert(game.canLearnSigil(s,move));
 const damage=m=>game.baseDamage(subject(s,16,lv),subject('Ripplet',16,lv),m);
 const natural=game.learnset(s).filter(m=>m.type==='zap'&&m.level<=lv);
 const best=Math.max(...natural.map(damage)),hit=damage(move);
 console.log(name,s,lv,hit.toFixed(1),'vs natural',best.toFixed(1));
 return hit/best
}
for(const s of ['Zapmoth','Glowfly'])assert(electricTrial('Static Pulse',11,s)>1);
for(const s of ['Zippit','Orbloom'])assert(electricTrial('Static Pulse',11,s)<1);
for(const s of ['Flickit','Voltwig']){
 const ratio=electricTrial('Thunder Fang',21,s);
 assert(ratio>1&&ratio<1.05)
}
assert(electricTrial('Thunder Fang',21,'Zippit')<1);

// After trainers step aside, each exit remains reachable without wild rolls.
function safePassage(map,start){
 const rows=game.MAPS[map].m,chest=game.fieldSigils[map];
 const blocked=new Set(game.trailTrainers.filter(t=>t[1]===map).map(t=>t.slice(4,6).join()));
 if(chest)blocked.add([chest.x,chest.y].join());
 const queue=[start];
 for(const [x,y] of queue){
  if(x===29&&y===11)return true;
  for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){
   const next=[x+dx,y+dy],tile=rows[y+dy]?.[x+dx];
   if(!tile||'GHWXMLCD'.includes(tile)||blocked.has(next.join()))continue;
   if(game.edgeBlocked(rows,x,y,dx,dy))continue;
   blocked.add(next.join());queue.push(next)
  }
 }
 return false
}
for(const [map,start] of [['briar',[5,20]],['grotto',[1,11]],['vault',[1,11]]]){
 assert(safePassage(map,start),map);
}

// Replay the same trainer-route segments used in the v1.25 discovery review.
function searchTrail(map,target,step,segments){
 S.map=map;
 const tiles=segments.flatMap(line=>line.map(([x,y],i)=>{
  assert.equal(game.MAPS[map].m[y][x],'G',map);
  return [x,y,i===0,step++]
 }));
 let seen=0;
 for(let i=1;i<=20000;i++){
  S.wildSeed=[game.wildMix(i),game.wildMix(i+20000)];
  if(tiles.some(args=>game.wildAt(...args)?.s===target))seen++
 }
 console.log(target,seen,'of 20000 passes')
}
if(process.argv.includes("--discovery")){
searchTrail('briar','Zippit',80,[[[5,15]],[[12,14],[13,14],[13,13]],[[15,13]]]);
searchTrail('grotto','Magnip',85,[
 [[7,11],[8,11],[9,11],[10,11],[10,12],[10,13],[11,13]],
 [[13,13],[14,13],[15,13],[16,13],[17,13],[18,13],[19,13]]
]);
searchTrail('vault','Flickit',101,[
 [[6,11],[7,11],[8,11],[9,11],[9,12]],
 [[11,13],[12,13],[12,14],[13,14],[14,14],[15,14]],
 [[20,13],[21,13],[21,12]]
]);
}
