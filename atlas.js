// Read only the game's data and drawing sections. Never run game startup or access a save.
async function readGame(){
 const response=await fetch('index.html',{cache:'no-cache'})
 if(!response.ok)throw Error('Game file unavailable')
 const source=await response.text()
 function section(start,end){
  const i=source.indexOf(start),j=source.indexOf(end,i+1)
  if(i<0||j<i)throw Error('Check game section '+start)
  return source.slice(i,j)
 }
 const code=[
  section('const MAPS={','const cliffArt='),
  section('const SP={','function newWildSeed()'),
  section('const PROFILES={','const evTotal='),
  section('const potential=', 'function initTraits('),
  section('function healthAt','const spd='),
  section('const appraisalGrades=', 'function appraisal('),
  section('const TYPE2={','const available='),
  section('const gymSigils=', 'const ownsSigil='),
  section('const newHabitats=', 'function wildMix('),
  section('const portraits=new Map()', 'const wardrobe='),
  section('const heraldry={','const bodyMetrics='),
  'return {sigils,canLearnSigil,SP,families,typesOf,ABOUT,PROFILES,rarity,stats,ivLabels,learnset,model,MAPS,encounterPool}'
 ].join('\n')
 const S={done:{bell:true,leader:true},team:[],vault:[]}
 return {...Function('S',code)(S),build:source.match(/buildVersion=(\d+)/)[1]}
}

// First regional number for each family. Preserve retired numbers and append new lines.
const reserved={
 Sproutling:1,Embercub:4,Puddlet:7,Burrmole:10,Mosscub:13,Capling:16,
 Zapmoth:19,Gustling:22,Mossnut:25,Pebblit:27,Shalehog:30,Cindernewt:33,
 Oredillo:36,Cliffhawk:38,Wickbat:40,Dewfrog:42,Ripplet:45,Reedwing:47,
 Lilypup:50,Glowfly:53,Wispowl:55,Rivetick:57,Brinell:59,Quillfin:61,
 Cragmaw:63,Sootram:65,Voltwig:67,Tidecoil:70,Vesperyn:73,Saltip:74,
 Fenfawn:76,Kiteray:78,Scorling:80,Hushop:82,Brocket:85,Bellkit:88,
 Hartwarden:92,Gryphalon:94,
 Zippit:95,Magnip:97,Flickit:99,Orbloom:101,Chirrup:102,Mallowump:104
}
const order=Object.keys(reserved)
let game,forms,active
const $=id=>document.getElementById(id)
const number=n=>'#'+String(n).padStart(3,'0')
const compatible=s=>game.sigils.filter(m=>game.canLearnSigil(s,m))
const types=s=>game.typesOf(s).join(' / ')
function habitats(s){
 return Object.entries(game.MAPS).filter(([id,m])=>m.wild?.length&&game.encounterPool(id).includes(s))
 .map(([,m])=>m.name+' · Lv '+m.lv+'–'+m.high+(s==='Orbloom'?' · after Brenna':''))
}
function roster(){
 let next=105
 return [...new Set([...order,...Object.keys(game.SP)])].filter(s=>game.SP[s]).flatMap(s=>{
  let id=reserved[s]??next
  const line=[[1,s],...game.families[s][0]]
  next=Math.max(next,id+line.length)
  return line.map(([lv,name],i)=>({s,lv,name,id:id++,max:(line[i+1]?.[0]??101)-1,places:habitats(s)}))
 })
}
function portrait(f){
 const sprite=game.model(f,0,true),{x,y,w,h}=sprite.inkBox
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 c.getContext('2d').drawImage(sprite,-x,-y)
 return c.toDataURL()
}
function renderList(){
 const q=$('search').value.trim().toLowerCase()
 let shown=0
 for(const f of forms){
  const match=[number(f.id),f.name,f.s,game.rarity[f.s],...f.places,...game.learnset(f.s).concat(compatible(f.s)).map(m=>m.name)].join(' ').toLowerCase().includes(q)
  f.card.hidden=!match||!!$('type').value&&!game.typesOf(f.s).includes($('type').value)
  if(!f.card.hidden)shown++
 }
 $('count').textContent=shown+' of '+forms.length+' forms'
 $('empty').hidden=!!shown
}
const ivs=Array(6).fill(0)
const names=['HP','Attack','Defense','Sp. Atk','Sp. Def','Speed']
function stats(){
 const lv=Number($('level').value)
 const vals=Object.values(game.stats({s:active.s,lv,ivs}))
 const sum=list=>list.reduce((a,b)=>a+b,0)
 $('value').textContent='Lv '+lv+' · Total '+sum(vals)
 $('ivSum').textContent=sum(ivs)+' / 186'
 const max=Math.max(200,...vals)
 $('bars').innerHTML=vals.map((v,i)=>`<div>${names[i]}<meter min="0" max="${max}" value="${v}"></meter><b>${v}</b></div>`).join('')
}
function setupIVs(){
 const sliders=Array.from($('sim').querySelectorAll('input'))
 function update(i,v){
  ivs[i]=v
  sliders[i].value=v
  sliders[i].nextElementSibling.textContent=v
 }
 sliders.forEach((el,i)=>{
  update(i,ivs[i])
  el.oninput=()=>{update(i,el.valueAsNumber);stats()}
 })
 for(const button of $('sim').querySelectorAll('button')){
  button.onclick=()=>{ivs.forEach((_,i)=>update(i,Number(button.value)));stats()}
 }
}
function show(f){
 active?.card.removeAttribute('aria-current')
 active=f
 f.card.setAttribute('aria-current','true')
 const {s,lv,max}=f
 const line=forms.filter(a=>a.s===s)
 $('detail').innerHTML=`
 <button id="back">← All forms</button>
 <div class="hero"><img src="${f.img}" alt="${f.name}"><div><small>${number(f.id)} · ${game.rarity[s]}</small>
 <h2>${f.name}</h2><strong>${types(s)}</strong></div></div>
 <h3>Family lore · ${s}</h3>${game.ABOUT[s]}
 <h3>Design · ${game.PROFILES[s][0]}</h3>${game.PROFILES[s][2]} opening move · ${game.SP[s][3]}
 <h3>Evolution</h3><div class="line">${line.map((a,i)=>`<a href="#${a.id}" class="${a===f?'selected':''}">${a.name}<br><small>${i?'Lv '+a.lv:'Base form'}</small></a>`).join(' → ')}</div>
 <h3>Family habitats · ${game.rarity[s]}</h3>${f.places.join('<br>')||'Starter choice at Professor Wren’s lab'}
 ${s==='Vesperyn'?'<p>After Dawnstone restoration · one capture per save.</p>':''}
 <h3>Stats <span id="value"></span></h3>
 <input aria-label="Level" id="level" type="range" min="${lv}" max="${max}" value="${lv}">
 <div id="bars"></div><small>Lv ${lv}–${max} · No training bonuses</small>
 <div id="sim"><h3>IV simulator <span id="ivSum"></span></h3>
 <div class="presets"><button value="0">Reset to 0</button><button value="16">All 16</button><button value="31">All 31</button></div>
 ${names.map((n,i)=>`<label>${n}<input type="range" min="0" max="31" aria-label="${game.ivLabels[i]} IV"><output></output></label>`).join('')}
 <small>IVs carry across forms until reset or refresh. Saves stay untouched.</small></div>
 <h3>Compatible Move Sigils</h3>
 <p>${compatible(s).map(m=>`${m.name} · ${m.type} · ${m.category} · Power ${m.power} · +${m.bonus} Glimmer${m.place?` · ${m.place} · Defeat ${m.guard}`:""}`).join('<br>')||'None'}</p>
 <h3>Family moves · by level</h3>
 <table><thead><tr><th>Lv</th><th>Move</th><th>Type</th><th>Class</th><th>Power</th></tr></thead>
 <tbody>${game.learnset(s).map(m=>`<tr><td>${m.level}</td><td>${m.name}</td><td>${m.type}</td><td>${m.category}</td><td>${m.power}</td></tr>`).join('')}</tbody></table>`
 setupIVs()
 $('level').oninput=stats
 stats()
 $('back').onclick=()=>{document.body.classList.remove('reading');f.card.focus()}
 $('detail').scrollTop=0
}
function select(){
 const f=forms.find(a=>a.id===Number(location.hash.slice(1)))
 show(f||forms[0])
 document.body.classList.toggle('reading',!!f)
}
async function start(){
 game=await readGame()
 forms=roster()
 if(new Set(forms.map(f=>f.id)).size!==forms.length)throw Error('Check regional numbering')
 $('build').textContent='Build '+game.build+'  /  '+Object.keys(game.SP).length+' families'
 for(const t of new Set(forms.flatMap(f=>game.typesOf(f.s))))$('type').add(new Option(t,t))
 for(const f of forms){
  f.img=portrait(f)
  const a=f.card=document.createElement('a')
  a.href='#'+f.id
  a.innerHTML=`<small>${number(f.id)}</small><img src="${f.img}" alt=""><b>${f.name}</b><small>${types(f.s)}</small>`
  a.onclick=()=>{if(location.hash===a.hash)select()}
  $('grid').append(a)
 }
 $('search').oninput=$('type').onchange=renderList
 window.onhashchange=select
 renderList()
 select()
}
start().catch(e=>{$('count').textContent='Atlas unavailable · '+e.message;console.error(e)})
