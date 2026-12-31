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
 section('const SP={','function newWildSeed()'),
 section('const PROFILES={','const evTotal='),
 section('function healthAt','function stats('),
 section('const TYPE2={','const available='),
 section('const captureRates={','function shakeThreshold'),
 section('const newHabitats=', 'function wildMix('),
 '({SP,families,rarity,finalStats,stage,display,speciesStats,learnset,captureRates,EFF,effect,MAPS,encounterPool,encounterWeights})'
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
