// ===== SAVE =====
const WEB=!!window.RR_WEB,standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=n=>'£'+Math.round(n).toLocaleString('en-GB');
const COLS=['#d23c28','#2f62cf','#efb02f','#3f8a58','#8a3fa0','#f1e9da','#e2701f','#3b3a40'];
const bay=(n,c,d)=>({name:n,col:c,col2:d,pat:'plain',legs:'strider',body:'pod',wl:'fist',wr:'pea',arm:'none',re:'coal',brain:'toaster',gad:'nogad',plan:'auto',cond:{hull:1,wl:1,wr:1,legs:1}});
const fresh=()=>({v:1,t:0,cash:700,own:{},bays:[bay('Sir Clanks',COLS[1],COLS[2]),bay('Bolt Bucket',COLS[2],COLS[7]),bay('Nutcracker',COLS[3],COLS[5])],cur:0,beat:{},w:0,l:0,mute:false,n:0});
const KEY='rivet-rumble-1';let S,store=null,storeReady=false,dirty=false,played=false,saving=false;
const good=s=>s&&s.v===1&&Array.isArray(s.bays)&&s.bays.length===3&&s.bays.every(cleanBay)&&typeof s.cash==='number'&&s.own&&s.beat;
function cleanBay(b){return b&&SLOTS.every(([k,,t])=>PMAP[b[k]]&&PMAP[b[k]].k===t)&&/^#[0-9a-f]{6}$/i.test(b.col)&&/^#[0-9a-f]{6}$/i.test(b.col2)}
try{const x=JSON.parse(localStorage.getItem(KEY));if(good(x))S=x}catch(e){}
if(!S){const h=window.claude?.hot?.data;S=h&&good(h.S)?h.S:fresh()}
mute=!!S.mute;
function save(){played=true;S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}dirty=true;push()}
async function push(){if(!storeReady||saving||!dirty)return;saving=true;dirty=false;try{await store.set(JSON.parse(JSON.stringify(S)))}catch(e){}saving=false;if(dirty)setTimeout(push,1500)}
window.claude?.hot?.snapshot?.(()=>({S}));
(async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;store=db.doc('data/users/'+id+'/save');const sn=await store.get();if(sn.metadata?.fromCache)return;const r=sn.exists?JSON.parse(JSON.stringify(sn.data())):null;
 const adopt=()=>{S=r;mute=!!S.mute;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}storeReady=true;render()};
 if(good(r)&&r.t>S.t&&!played)return adopt();
 if(good(r)&&r.t!==S.t&&r.n>S.n&&!F){return dlg(`<h2>Saved career found</h2><p>You have a career from another device with ${r.n} fights and ${money(r.cash)}. Which one do you want?</p><div class="row"><button class="go f" id="d1">Load that one</button><button class="f" id="d2">Keep this one</button></div>`,{d1:()=>{undlg();adopt()},d2:()=>{undlg();storeReady=true;dirty=true;push()}})}
 storeReady=true;if(S.t){dirty=true;push()}}catch(e){}})();
// a career code carries everything across to another device or to the web app version
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))),dec=t=>JSON.parse(decodeURIComponent(escape(atob(t))));
const careerCode=()=>'RRC1.'+enc({...S,mute:false});
function readCareer(t){try{const m=/RRC1\.([A-Za-z0-9+/=]+)/.exec(t.replace(/\s+/g,'')),o=dec(m[1]);if(!good(o))return null;const n=(v,a,b)=>clamp(Number.isFinite(+v)?+v:a,a,b),f=fresh();
 f.cash=Math.round(n(o.cash,0,1e9));f.cur=Math.round(n(o.cur,0,2));for(const k of['w','l','n'])f[k]=Math.round(n(o[k],0,1e6));
 for(const id in PMAP)if(o.own[id])f.own[id]=Math.round(n(o.own[id],1,3));for(const d of DIVS)for(const q of d.r)if(o.beat[q.id])f.beat[q.id]=1;
 f.bays=o.bays.map((b,i)=>{const x={...f.bays[i],name:String(b.name).slice(0,16)||'No name',col:b.col,col2:b.col2,pat:PATS.includes(b.pat)?b.pat:'plain',plan:['auto','close','far'].includes(b.plan)?b.plan:'auto',cond:{}};SLOTS.forEach(([k])=>{x[k]=owned2(f,b[k])?b[k]:f.bays[i][k]});for(const k of['hull','wl','wr','legs'])x.cond[k]=n(b.cond?.[k]??1,k==='hull'?.05:0,1);return x});return f}catch(e){return null}}
const owned2=(f,id)=>PMAP[id].cost===0||f.own[id]>0;
const cur=()=>S.bays[S.cur];
const spec=b=>({...b,lv:Object.fromEntries(SLOTS.map(([k])=>[k,S.own[b[k]]||1]))});
const owned=p=>p.cost===0||S.own[p.id]>0,lvl=p=>S.own[p.id]||1;
const upCost=p=>{const b=p.cost||260;return Math.round(b*(lvl(p)===1?.6:1)/10)*10};
function repairCost(b){const c=b.cond,f=(k,s)=>(1-c[k])*(32+PMAP[b[s]].cost*.07);return Math.ceil((f('hull','body')*1.3+f('wl','wl')+f('wr','wr')+f('legs','legs'))/5)*5}
const worn=b=>Object.values(b.cond).some(v=>v<.995);
// ===== WORKSHOP UI =====
let tab='build',open=null,prev=null,F=null;
const mk=l=>l>1?' Mk '+l:'';
const rngWord=r=>r<4?'touching':r<8?'short':r<15?'medium':'long';
function facts(p,l){const m=1+.15*(l-1),f=x=>Math.round(x*m);let a=[];
 if(p.k==='wpn')a=p.kind==='shield'?['Toughness '+f(p.hp)]:['Damage '+(p.dmg*(p.n4||1)/p.cd*m).toFixed(0)+' a second','Range '+rngWord(p.rng),'Uses '+(p.en/p.cd).toFixed(0)+' energy'];
 if(p.k==='legs')a=['Carries '+Math.round(p.cap*(1+.1*(l-1))),'Speed '+p.spd.toFixed(1),'Toughness '+f(p.hp)];
 if(p.k==='body')a=['Toughness '+f(p.hp),'Battery '+f(p.en)];if(p.k==='re')a=['Makes '+f(p.reg)+' energy'];
 if(p.k==='brain')a=['Aim '+Math.round(p.acc*100)+'%','Dodge '+Math.round(p.dodge*100)+'%'];if(p.k==='arm'&&p.red)a=['Blocks '+f(p.red*100)+'%'];
 if(p.wt)a.push('Weight '+p.wt);return a.join(' · ')}
function render(){$('#cash').textContent=money(S.cash);$('#mute').textContent=mute?'Sound off':'Sound on';document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 const b=cur(),show=prev?{...b,[open]:prev}:b;setShop(show);resize();$('.nm').textContent=b.name;$('.bay').innerHTML=S.bays.map((x,i)=>`<button data-bay="${i}" class="${i===S.cur?'on':''}" aria-label="Mech ${i+1}">${i+1}</button>`).join('');
 $('#panel').innerHTML=tab==='build'?(open?partList(show):buildTab(b)):tab==='league'?leagueTab():versusTab()}
function statRow(b){const s=statsOf(spec(b)),over=s.load>1;return`<div class="stats"><div><b>${Math.round(s.dps)}</b>damage</div><div><b>${Math.round(s.hull/(1-s.red)/10)}</b>toughness</div><div class="${over?'bad':''}"><b>${s.wt}/${s.cap}</b>weight</div><div class="${s.draw>s.reg*1.35?'bad':''}"><b>${Math.round(s.draw)}/${Math.round(s.reg)}</b>energy use</div></div>${over?'<p class="note bad"><b>Too heavy for these legs.</b> Fit lighter parts or stronger legs before you fight.</p>':s.draw>s.reg*1.35?'<p class="note">The engine can’t keep up, so weapons will sometimes wait for energy.</p>':''}`}
function buildTab(b){const w=worn(b),rc=repairCost(b);return statRow(b)+(w?`<div class="row" style="margin-top:0"><button class="hot f" data-a="repair" ${S.cash<rc?'disabled':''}>Full repair ${money(rc)}</button><button class="f" data-a="patch">Free patch-up to 60%</button></div>`:'')+
 `<div class="slots">${SLOTS.map(([k,n])=>{const p=PMAP[b[k]],c=b.cond[k==='body'?'hull':k];return`<button class="slot" data-slot="${k}"><small>${n}</small>${p.n}${mk(lvl(p))}${c!==undefined?`<span class="hp"><i class="${c<.5?'l':''}" style="width:${c*100}%"></i></span>`:''}</button>`}).join('')}</div>
 <h3>Battle plan</h3><div class="row" style="margin-top:0">${[['auto','Let it decide'],['close','Get in close'],['far','Keep back']].map(([k,n])=>`<button class="f ${b.plan===k?'go':''}" data-plan="${k}" style="padding:9px 6px">${n}</button>`).join('')}</div>
 <h3>Name and paint</h3><input id="mechname" maxlength="16" aria-label="Mech name" value="${esc(b.name)}"><div class="sws">${COLS.map(c=>`<button class="sw ${b.col===c?'on':''}" data-col="${c}" style="background:${c}" aria-label="Main paint ${c}"></button>`).join('')}</div><div class="sws">${COLS.map(c=>`<button class="sw ${b.col2===c?'on':''}" data-col2="${c}" style="background:${c}" aria-label="Trim paint ${c}"></button>`).join('')}</div><div class="row" style="margin-top:0">${PATS.map(p=>`<button class="${(b.pat||'plain')===p?'go':''}" data-pat="${p}" style="flex:1 0 30%">${p[0].toUpperCase()+p.slice(1)}</button>`).join('')}</div><p class="note">Top row is the main paint, bottom row is the trim. Parts you buy can be used on all three of your mechs.</p>
 <h3>Your career</h3><p class="note">A career code moves your money, parts and wins to another device.</p><div class="row" style="margin-top:0"><button class="f" data-a="cout">Copy career code</button><button class="f" data-a="cin">Load a career code</button></div><div id="install"></div><button data-a="reset">Start a new career</button>`}
function partList(show){const[k,n,t]=SLOTS.find(s=>s[0]===open),b=cur();return`<div class="row" style="margin:0 0 10px"><button data-a="back">Back</button><h2 class="f" style="margin:0">${n}</h2></div>${statRow(show)}`+PARTS[t].map(p=>{const fit=b[k]===p.id,own=owned(p),l=lvl(p),on=(prev||b[k])===p.id;
 return`<div class="opt ${on?'on':''} ${fit?'fit':''}" data-prev="${p.id}"><b>${p.n}${own?mk(l):''}</b><span>${fit?'Fitted':own?'Owned':money(p.cost)}</span><p>${p.d}</p><span class="fx">${facts(p,l)}</span>${on?`<div class="row" style="grid-column:1/-1;margin:4px 0 0">${!own?`<button class="go f" data-buy="${p.id}" ${S.cash<p.cost?'disabled':''}>${S.cash<p.cost?'Need '+money(p.cost-S.cash)+' more':'Buy and fit '+money(p.cost)}</button>`:!fit?`<button class="go f" data-fit="${p.id}">Fit this</button>`:''}${own&&!['nogad','none','antenna','jets'].includes(p.id)&&p.k!=='brain'?l<3?`<button class="f" data-up="${p.id}" ${S.cash<upCost(p)?'disabled':''}>Upgrade to Mk ${l+1} ${money(upCost(p))}</button>`:'<span class="done">Fully upgraded</span>':''}</div>`:''}</div>`}).join('')}
const divDone=d=>DIVS[d].r.every(r=>S.beat[r.id]),divOpen=d=>d===0||divDone(d-1);
const myValue=()=>valueOf(spec(cur()));
let scrap=null;
function leagueTab(){let h='';const top=DIVS.findIndex((d,i)=>!divDone(i)),ord=[...DIVS.keys()].sort((a,b)=>(a===top?-1:0)-(b===top?-1:0)||b-a);
 if(top<0)h+='<h2>Champion of the world, and the Moon!</h2><p class="note">Every rival is beaten. Scrap fights keep getting harder as your mech grows.</p>';
 scrap=scrap||randomRival(Math.max(150,myValue()*.75));const sf=scrapPurse();
 const sc=`<h3>Scrap fight</h3><p class="note">A random opponent about your size. Good for topping up the bank.</p><div class="riv"><img src="${portrait(scrap)}" alt=""><div><b>${esc(scrap.name)}</b><small>Win ${money(sf)}, lose ${money(sf*.4)}</small></div><button class="go" data-riv="scrap">Fight</button></div>`;
 ord.forEach((d,i)=>{const D=DIVS[d];if(!divOpen(d)){h+=d===top+1||top<0?`<h3>${D.n}</h3><p class="note">Win the ${DIVS[d-1].n} to get in. Prize money from ${money(D.purse)}.</p>`:'';return}
  const three=D.r.slice(0,3).every(r=>S.beat[r.id]);h+=`<h2 style="${i?'margin-top:18px':''}">${D.n}</h2>`+D.r.map(r=>{const bt=S.beat[r.id],lock=r.champ&&!three,p=D.purse*(r.champ?2:1)*(bt?.5:1);return`<div class="riv ${r.champ?'champ':''}"><img src="${portrait(r.s)}" alt=""><div><b>${r.s.name}</b><small>${r.by}</small><small class="${bt?'done':''}">${bt?'Beaten. Rematch ':'Win '}${money(p)}</small></div><button class="${bt?'':'go'}" data-riv="${r.id}" ${lock?'disabled':''}>${lock?'Locked':bt?'Rematch':'Fight'}</button></div>`}).join('')+(three?'':'<p class="note">Beat the first three to face the champion.</p>');if(d===top)h+=sc});
 return h+(top<0?sc:'')+'<button data-a="help" style="margin-top:12px">How fights work</button>'}
const scrapPurse=()=>Math.round((130+valueOf(scrap)*.085)/10)*10;
let foeCode=null,vs=1;
function codeOf(b){const s=spec(b);return'RR1.'+enc([s.name,s.col,s.col2,s.plan,SLOTS.map(([k])=>s[k]),SLOTS.map(([k])=>s.lv[k]),s.pat||'plain'])}
// accepts a bare code, or a whole message or link with a code inside
function readCode(t){try{let x=String(t);try{x=decodeURIComponent(x)}catch(e){}const a=dec(/RR1\.([A-Za-z0-9+/=]+)/.exec(x)[1]);const s={name:String(a[0]).slice(0,16)||'Mystery mech',col:a[1],col2:a[2],pat:PATS.includes(a[6])?a[6]:'plain',plan:['auto','close','far'].includes(a[3])?a[3]:'auto',lv:{}};SLOTS.forEach(([k],i)=>{s[k]=a[4][i];s.lv[k]=clamp(Math.round(+a[5][i])||1,1,3)});return cleanBay(s)&&weight(s)<=capOf(s)?s:null}catch(e){return null}}
function versusTab(){const b=cur(),opp=foeCode||(vs===S.cur?null:spec(S.bays[vs]));return`<h2>Versus <claude-share></claude-share></h2><p class="note">Friendly fights cost nothing, pay nothing, and both mechs start fully repaired.</p>
 <h3>${esc(b.name)} against</h3><div class="row" style="margin-top:0">${S.bays.map((x,i)=>i===S.cur?'':`<button class="f ${!foeCode&&vs===i?'go':''}" data-vs="${i}">${esc(x.name)}</button>`).join('')}</div>
 ${foeCode?`<div class="riv"><img src="${portrait(foeCode)}" alt=""><div><b>${esc(foeCode.name)}</b><small>From a mech code</small></div><button data-a="dropcode">Remove</button></div>`:''}
 <div class="row"><button class="go f" data-a="vs2" ${opp?'':'disabled'}>Two players, one screen</button><button class="f" data-a="vs1" ${opp?'':'disabled'}>Against the computer</button></div>
 <p class="note">In two player mode, lay the phone flat between you. Each player has their own order buttons.</p>
 <h3>Fight a friend’s mech</h3><p class="note">${WEB?'Send them your mech as a link. If they send you one, open it, or paste it here.':'Copy your code and send it to them. Paste theirs here to fight it.'}</p><div class="row"><button class="f" data-a="copy">${WEB?'Send '+esc(b.name)+' to a friend':'Copy code for '+esc(b.name)}</button></div><input id="mechcode" placeholder="${WEB?'Paste a mech link or code':'Paste a mech code'}" aria-label="Mech code" autocomplete="off"><p class="note" id="codemsg"></p><div class="row"><button class="f" data-a="usecode">Use this code</button></div>`}
function dlg(h,on={}){$('#dlg>div').innerHTML=h;$('#dlg').classList.add('on');for(const k in on)$('#'+k).onclick=on[k]}
function showCode(t,c,note){dlg(`<h2>${t}</h2><p class="note">${esc(note)}</p><input id="codeout" readonly aria-label="${t}"><p class="note" id="cmsg"></p><div class="row"><button class="f" id="d1">Close</button><button class="go f" id="d2">Copy</button></div>`,{d1:undlg,d2:()=>{const i=$('#codeout'),f=()=>{i.focus();i.select();$('#cmsg').textContent='Select the code above and copy it.'};try{navigator.clipboard.writeText(c).then(()=>$('#cmsg').textContent='Copied.',f)}catch(_){f()}}});$('#codeout').value=c}
const undlg=()=>$('#dlg').classList.remove('on');
$('#panel').addEventListener('input',e=>{if(e.target.id==='mechname'){cur().name=e.target.value.trim()||'No name';$('.nm').textContent=cur().name;save()}});
document.addEventListener('pointerdown',()=>{audio();if(AC&&AC.state==='suspended')AC.resume()});
const clink=()=>{tone(620,.07,'triangle',.12,900);noise(.05,.08,4000,'highpass')};
$('#tabs').onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;open=prev=null;render();$('#panel').scrollTop=0}};
$('#mute').onclick=()=>{mute=!mute;S.mute=mute;audio();save();render()};
$('.bay').onclick=e=>{const i=e.target.dataset.bay;if(i===undefined)return;const o=S.cur;S.cur=+i;if(vs===S.cur)vs=o;prev=null;save();render()};
$('#panel').onclick=e=>{const q=k=>e.target.closest(`[data-${k}]`)?.dataset[k],b=cur();let v;const keep=$('#panel').scrollTop,re=()=>{save();render();$('#panel').scrollTop=keep};
 if(v=q('slot')){open=v;prev=null;render();$('#panel').scrollTop=0;return}
 if(v=q('buy')){const p=PMAP[v];if(S.cash>=p.cost&&!owned(p)){S.cash-=p.cost;S.own[v]=1;b[open]=v;prev=null;tone(880,.1,'triangle',.15);clink();re()}return}
 if(v=q('fit')){b[open]=v;prev=null;clink();return re()}
 if(v=q('up')){const p=PMAP[v],c=upCost(p);if(S.cash>=c&&lvl(p)<3){S.cash-=c;S.own[v]=lvl(p)+1;clink();tone(500,.25,'triangle',.12,1000);re()}return}
 if(v=q('prev')){prev=v===b[open]?null:v;render();$('#panel').scrollTop=keep;return}
 if(v=q('pat')){b.pat=v;return re()}
 if(v=q('plan')){b.plan=v;return re()}if(v=q('col')){b.col=v;return re()}if(v=e.target.closest('[data-col2]')?.dataset.col2){b.col2=v;return re()}
 if(v=q('vs')){vs=+v;foeCode=null;render();return}
 if(v=q('riv'))return tale(v);
 v=q('a');if(v==='back'){open=prev=null;render();$('#panel').scrollTop=0}
 if(v==='repair'){const c=repairCost(b);if(S.cash>=c){S.cash-=c;for(const k in b.cond)b.cond[k]=1;clink();re()}}
 if(v==='patch'){for(const k in b.cond)b.cond[k]=Math.max(.6,b.cond[k]);clink();re()}
 if(v==='reset')dlg('<h2>Start again?</h2><p>This wipes your money, parts and wins.</p><div class="row"><button class="f" id="d1">Keep playing</button><button class="hot f" id="d2">Wipe it</button></div>',{d1:undlg,d2:()=>{undlg();S=fresh();scrap=null;save();render()}});
 if(v==='help')dlg(`<h2 style="font-size:24px">How fights work</h2><p><b>Your mech fights by itself.</b> You get three orders, five with a Long antenna.</p><p><b>Big move:</b> dealing and taking damage fills the gold bar. When it’s full, tap the button. Each weapon has its own big move.</p><p><b>Perfect block:</b> tap Brace just before a heavy hit lands. It does nothing to you, stuns them, and you get the order back.</p><p><b>On your back:</b> flippers, rams, mines and blasts can tip a mech over. It can’t move or shoot until it rights itself. Heavy legs and Brace help.</p><p><b>Supply crates:</b> green repairs, blue powers up, gold fills your big move.</p><p><b>The Caretaker</b> guards the red corner and hits anyone who strays in. “Set off traps” sends it after your enemy.</p><p><b>Red drums</b> explode when shot, or when a mech is knocked into them.</p><button class="go" id="d1">Got it</button>`,{d1:undlg});
 if(v==='dropcode'){foeCode=null;render()}
 if(v==='cout')showCode('Career code',careerCode(),'On the other device, open the Workshop, scroll down and tap “Load a career code”.');
 if(v==='cin')dlg('<h2>Load a career</h2><p>This replaces the career on this device.</p><input id="careercode" placeholder="Paste a career code" aria-label="Career code" autocomplete="off"><p class="note" id="cmsg"></p><div class="row"><button class="f" id="d1">Cancel</button><button class="go f" id="d2">Load it</button></div>',{d1:undlg,d2:()=>{const c=readCareer($('#careercode').value);if(!c){$('#cmsg').textContent='That code doesn’t work. Check that you copied all of it.';return}c.mute=S.mute;S=c;scrap=null;foeCode=null;vs=S.cur?0:1;undlg();save();render()}});
 if(v==='copy'&&WEB){const link=location.href.split('#')[0]+'#mech='+encodeURIComponent(codeOf(b)),m=$('#codemsg'),tx='Can you beat '+b.name+' in Rivet Rumble?';if(navigator.share)navigator.share({title:'Rivet Rumble',text:tx,url:link}).catch(()=>{});else showCode('Mech link',link,'Send this link to a friend. It opens the game with '+b.name+' ready to fight.')}
 else if(v==='copy'){const c=codeOf(b),i=$('#mechcode'),m=$('#codemsg');const f=()=>{i.value=c;i.select();m.textContent='Select the code above and copy it.'};try{navigator.clipboard.writeText(c).then(()=>m.textContent='Copied. Send it to a friend.',f)}catch(_){f()}}
 if(v==='usecode'){const s=readCode($('#mechcode').value);if(s){foeCode=s;render()}else $('#codemsg').textContent='That code doesn’t work. Check that you copied all of it, and that the mech isn’t over its weight limit.'}
 if(v==='vs1'||v==='vs2'){const me=spec(b),o=foeCode||spec(S.bays[vs]);for(const s of[me,o])if(weight(s)>capOf(s))return dlg(`<h2>Too heavy</h2><p>${esc(s.name)} is over its weight limit. Fix it in the workshop first.</p><button class="go" id="d1">OK</button>`,{d1:undlg});
  startFight({me,foe:o,ar:pick(Object.keys(ARENAS)),friendly:true,human2:v==='vs2'})}};
const GOALS=[{id:'quick',t:'Win in under 35 seconds',ok:f=>f.over.t<35},{id:'clean',t:'Win with over half your body strength left',ok:f=>f.m[0].hp.hull/f.m[0].mx.hull>.5},{id:'arms',t:'Win after knocking off an enemy part',ok:f=>f.m[0].broke>0},{id:'few',t:'Win using no more than one order',ok:f=>f.m[0].used<2},{id:'crowd',t:'Win with the crowd over 60%',ok:f=>f.hype>=60},{id:'big',t:'Win after using a big move',ok:f=>f.m[0].bigs>0},{id:'flip',t:'Win after flipping the enemy over',ok:f=>f.m[1].flips>0}];
function tale(id){const me=spec(cur());let r,D,p,ar;if(id==='scrap'){r={s:scrap,q:'Let’s have a scrap!',id:null};p=scrapPurse();ar=pick(['yard','dock','forge'])}else{D=DIVS.find(d=>d.r.some(x=>x.id===id));r=D.r.find(x=>x.id===id);p=D.purse*(r.champ?2:1)*(S.beat[id]?.5:1);ar=D.ar}
 const a=statsOf(me),b=statsOf(r.s),g=GOALS[(S.n+(r.id?+r.id[1]:0))%GOALS.length],heavy=a.load>1,bar=(n,x,y)=>`<div><i class="a" style="width:${x/Math.max(x,y)*100}%"></i></div><span>${n}</span><div><i class="b" style="width:${y/Math.max(x,y)*100}%"></i></div>`;
 dlg(`<h2 style="font-size:24px">${ARENAS[ar].n}</h2><div class="tale"><div><img src="${portrait(me)}" alt=""><b>${esc(me.name)}</b></div><div><img src="${portrait(r.s)}" alt="" style="transform:scaleX(-1)"><b>${esc(r.s.name)}</b></div></div><p style="margin:0 0 12px;text-align:center">“${r.q}”</p>
 <div class="cmp">${bar('Damage',a.dps,b.dps)}${bar('Toughness',a.hull*Math.max(.05,cur().cond.hull)/(1-a.red),b.hull/(1-b.red))}${bar('Speed',a.spd,b.spd)}</div>
 <div class="led"><div><span>Prize for winning</span><b>${money(p)}</b></div><div><span>${g.t}</span><b>+${money(p*.4)}</b></div></div>
 ${heavy?'<p class="bad"><b>Your mech is too heavy for its legs.</b> Fix that in the workshop first.</p>':worn(cur())?`<p class="bad">Your mech is still damaged. A full repair costs ${money(repairCost(cur()))}.</p>`:''}
 <div class="row" style="margin-bottom:0"><button class="f" id="d1">Not yet</button><button class="hot f" id="d2" ${heavy?'disabled':''}>Fight!</button></div>`,{d1:undlg,d2:()=>{undlg();startFight({me,foe:r.s,ar,purse:p,goal:g,rid:r.id,by:r.by||'Fresh from the scrapheap'})}})}
// ===== FIGHT SCREEN =====
const LINES={start:['Here we go!','Seconds out!','Release the mechs!'],big:['Ooh, that hurt!','What a wallop!','Right in the rivets!','That rattled some bolts!'],flip:['It’s on its back!','Over it goes!','Legs in the air!'],perfect:['Perfect block!'],arm:['There goes a weapon!','It’s come clean off!','Someone fetch that arm!'],legs:['The legs have gone! It can barely crawl!','Broken legs! It’s limping!'],pit:['The pit is open. Mind the gap!'],wall:['Straight into the wall!'],ram:['Full speed ram!']};
let fast=1,sayT=0;const say=(t,p=0)=>{if(p||sayT<=0){$('#say').textContent=t;sayT=p?2.4:1.6}};
const cmdHtml=i=>`<div class="cmds ${i?'p2':''}" data-p="${i}"><div class="h"><span class="who">${esc(F.sim.m[i].spec.name)}: orders</span><span class="pips"></span><button class="bigb" data-big="1"><i></i><span>Big move</span></button></div>${CMDS.map(c=>`<button data-c="${c[0]}">${c[1]}<small>${c[2]}</small></button>`).join('')}</div>`;
// each mech in a fight gets its own copy of its paint, so it can blacken and flash
const SOOT=LC('#1d1512');
function soil(g){const m=new Map();g.traverse(o=>{if(!o.isMesh)return;let c=m.get(o.material);if(!c){c=o.material.clone();c.envMapIntensity=.62;c.userData={b:c.color.clone(),e:c.emissive.clone(),lit:c.emissive.r+c.emissive.g+c.emissive.b>0};m.set(o.material,c)}o.material=c});return[...m.values()]}
function crateMesh(){const g=new T.Group(),b=new T.Group();g.add(b);add(b,bx(1.1,1,1.1,.08),M('#e9dcc0'),0,.5,0);const st=new T.MeshStandardMaterial({color:'#000',emissive:'#fff',emissiveIntensity:1});add(b,bx(1.16,.2,1.16,.03),st,0,.5,0);add(b,bx(.2,1.06,1.16,.03),st,0,.5,0);const c=new T.Group();g.add(c);const dome=add(c,new T.SphereGeometry(1.5,16,8,0,PI*2,0,PI/2.3),new T.MeshStandardMaterial({color:'#f7ecd9',side:T.DoubleSide,roughness:.9}),0,2.2,0);dome.scale.y=.75;for(let i=0;i<4;i++){const a=i*PI/2+.78;add(c,cy(.02,.02,2,4),IRON(),Math.sin(a)*.7,1.9,Math.cos(a)*.7,Math.cos(a)*.5,0,-Math.sin(a)*.5)}const lm=new T.MeshBasicMaterial({transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});const l=new T.Mesh(new T.CylinderGeometry(.75,.75,12,20,1,true),lm);l.position.y=6;g.add(l);g.userData={c,st,lm,l};return g}
const mineMesh=()=>{const g=new T.Group();add(g,cy(.42,.52,.24,16),IRON(),0,.12,0);for(let i=0;i<6;i++){const a=i/6*PI*2;add(g,con(.07,.2,5),STEEL(),Math.sin(a)*.42,.24,Math.cos(a)*.42)}g.userData.l=add(g,sph(.13),GLOW('#ff4a3a'),0,.26,0);return g};
function startFight(o){audio();const sim=new Fight(o.me,o.foe,o.ar,{condA:o.friendly?null:cur().cond,human2:o.human2});setArena(sim.ar);F={o,sim,acc:0,slow:1,vis:[],deb:[],shake:0,end:0,intro:o.human2?2.2:5,slowT:0,zoom:0,fl:[0,0],flash:[0,0],loss:[0,0],soil:[],hit:0,mm:new Map(),az:.6,gone:false,beams:[],sm:new Map()};
 sim.m.forEach((m,i)=>{const g=buildMech(m.spec);arena.add(g);F.vis.push(g);F.soil.push(soil(g));g.userData.ht=g.userData.L.y+g.userData.B.top;F.loss[i]=m.hp.hull/m.mx.hull<.34?2:m.hp.hull/m.mx.hull<.67?1:0;for(const k of['wl','wr'])if(m.hp[k]<=0)g.userData.arms[k].g.visible=false});
 document.body.classList.add('fight');$('#p1').innerHTML=cmdHtml(0);$('#p2').innerHTML=o.human2?cmdHtml(1):'';fast=1;$('#fast').textContent='Speed 1x';$('#fast').style.display=o.human2?'none':'';F.crate=crateMesh();F.crate.visible=false;arena.add(F.crate);resize();camStep(1,true);hud();tone(520,.5,'square',.08);setTimeout(()=>tone(780,.7,'square',.08),350)}
$('#hud').addEventListener('click',e=>{if(F&&F.intro>.6&&!F.sim.t){F.intro=.6;return}const B=e.target.closest('[data-big]');if(B&&F&&F.intro<=0&&!F.sim.over){F.sim.big(+B.closest('.cmds').dataset.p);hud();return}const b=e.target.closest('[data-c]');if(b&&F&&F.intro<=0&&!F.sim.over){F.sim.cmd(+b.closest('.cmds').dataset.p,b.dataset.c);hud()}});
$('#fast').onclick=()=>{fast=fast===1?2:1;$('#fast').textContent='Speed '+fast+'x'};
$('#quit').onclick=()=>{if(!F||F.sim.over)return;const f=F;f.pause=true;dlg('<h2>Throw in the towel?</h2><p>'+(f.o.friendly?'This ends the fight.':'You get no money if you give up.')+'</p><div class="row"><button class="go f" id="d1">Fight on</button><button class="hot f" id="d2">Give up</button></div>',{d1:()=>{undlg();f.pause=false},d2:()=>{undlg();f.pause=false;f.quit=true;f.sim.end(1,'quit')}})};
let htxt=['',''];
function hud(){const s=F.sim;s.m.forEach((m,i)=>{const el=document.querySelectorAll('.pl')[i],st=k=>{const f=m.hp[k]/m.mx[k];return f<=0?'x':f<.5?'m':''};
  const bits=[['wl','Left'],['wr','Right'],['legs','Legs']].map(([k,n])=>`<span class="${st(k)}">${n}</span>`).join('');
  if(!el.firstChild)el.innerHTML='<b></b><div class="bar"><i></i></div><div class="bar e"><i></i></div><div class="bar e s"><i></i></div><div class="bits"></div>';const c=el.children;c[0].textContent=m.spec.name;c[1].firstChild.style.width=m.hp.hull/m.mx.hull*100+'%';c[2].firstChild.style.width=m.en/m.st.en*100+'%';c[3].firstChild.style.width=m.sup+'%';if(htxt[i]!==bits){htxt[i]=bits;c[4].innerHTML=bits}else if(!c[4].innerHTML)c[4].innerHTML=bits;
  const box=$(i?'#p2 .cmds':'#p1 .cmds');if(box){const tot=m.cmds+m.used,p=box.querySelector('.pips');const w=Array.from({length:tot},(_,q)=>`<i class="${q<m.cmds?'':'u'}"></i>`).join('');if(p.innerHTML!==w)p.innerHTML=w;const bb=box.querySelector('.bigb'),rd=m.sup>=100&&!s.over;bb.disabled=!rd||m.flip>0;bb.classList.toggle('rdy',rd);bb.firstChild.style.width=m.sup+'%';const bt=rd?s.bigOf(m).n+'!':'Big move';if(bb.lastChild.textContent!==bt)bb.lastChild.textContent=bt;box.querySelectorAll('[data-c]').forEach(b=>b.disabled=m.cmds<1||m.flip>0&&b.dataset.c!=='patch'&&b.dataset.c!=='trap'||m.cc>0||!!s.over||(b.dataset.c==='trap'&&s.trapT>0))}});
 $('#clk').innerHTML=Math.max(0,Math.ceil(s.max-s.t))+`<small>Crowd ${Math.round(s.hype)}%</small>`}
const V=new T.Vector3();
function pop(x,y,z,t,c,sz=20){V.set(x,y,z).project(acam);const s=document.createElement('span');s.textContent=t;s.style.color=c;s.style.fontSize=sz+'px';$('#pops').append(s);const X=(V.x+1)/2*innerWidth-14,Y=(1-V.y)/2*innerHeight;s.animate([{transform:`translate(${X}px,${Y}px) scale(1.3)`,opacity:1},{transform:`translate(${X+(Math.random()-.5)*50}px,${Y-60}px)`,opacity:0}],{duration:850,easing:'ease-out'}).onfinish=()=>s.remove()}
const armPos=(i,k)=>{const g=F.vis[i],a=g.userData.arms[k];return a.g.localToWorld(new T.Vector3(a.x,-.05,a.tip))};
function beam(a,b,c,w,l,zig){const n=zig?6:1,g=new T.Group(),mt=new T.MeshBasicMaterial({color:LC(c),transparent:true});let p=a.clone();for(let i=1;i<=n;i++){const q=a.clone().lerp(b,i/n);if(zig&&i<n)q.add(new T.Vector3((Math.random()-.5)*.9,(Math.random()-.5)*.9,(Math.random()-.5)*.9));const m=new T.Mesh(cy(1,1,1,6),mt);m.scale.set(w,p.distanceTo(q),w);m.position.copy(p).lerp(q,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.clone().sub(p).normalize());g.add(m);p=q}arena.add(g);F.beams.push({g,mt,l,L:l})}
const dmgAcc=[{d:0,t:0},{d:0,t:0}];
function events(){for(const e of F.sim.ev){const m=F.sim.m[e.i],g=F.vis[e.i];
 if(e.t==='swing'){if(e.k!=='body')g.userData.k[e.k]=1;if(e.id==='hammer')sfx('h',100,()=>tone(140,.2,'sawtooth',.06,60));if(e.id==='saw')sfx('saw',120,()=>noise(.13,.07,3800,'bandpass'))}
 if(e.t==='hit'){const a=dmgAcc[e.i];a.d+=e.d;F.flash[e.i]=Math.min(1,F.flash[e.i]+e.d*.02);if(e.big){F.hit=Math.min(1,e.d/90);F.slowT=Math.max(F.slowT,.05);scorch(m.x,m.z,1.5);flashAt(m.x,2.4,m.z,'#ffc070',1.6)}if(e.big){F.shake=Math.max(F.shake,.35);noise(.25,.35,900);tone(110,.2,'square',.12,45);puff(m.x,1.9,m.z,20,['#ffd77a','#fff','#ff9a3c'],{s:9});puff(m.x,1.9,m.z,2,['#5a504b'],{l:.6,r:.2});if(Math.random()<.4)say(pick(LINES.big))}else{sfx('hit',70,()=>noise(.07,.12,1600));puff(m.x+(Math.random()-.5),1.5+Math.random(),m.z+(Math.random()-.5),2,['#ffd77a','#ff9a3c'],{s:6,r:.09})}}
 if(e.t==='block')puff(m.x+Math.sin(m.a)*1.4,1.6,m.z+Math.cos(m.a)*1.4,2,'#cfe6ff',{s:5,r:.08});
 if(e.t==='shot'){g.userData.k[e.k]=1;const p=armPos(e.i,e.k);puff(p.x,p.y,p.z,e.id==='rocket'?10:2,['#fff2b8','#ffb03a'],{s:3,l:.18,g:0,r:.18});if(e.id==='rocket')noise(.5,.25,1200);else sfx('gun',45,()=>{noise(.06,e.id==='pea'?.06:.14,2600,'bandpass');tone(e.id==='pea'?420:200,.06,'square',.04,80)})}
 if(e.t==='flame'){const p=armPos(e.i,e.k);puff(p.x,p.y,p.z,4,['#ff7a1c','#ffb03a','#ffe27a','#e2401c'],{s:1.6,vx:Math.sin(m.a)*11,vz:Math.cos(m.a)*11,vy:-.6,l:.4,g:-1,r:.28,gr:1.4});sfx('fl',140,()=>noise(.2,.1,700))}
 if(e.t==='arc'){const f=F.sim.foe(m);g.userData.k[e.k]=1;beam(armPos(e.i,e.k),new T.Vector3(f.x,1.8,f.z),'#aee6ff',.05,.18,1);tone(900,.15,'sawtooth',.06,200)}
 if(e.t==='rail'){const f=F.sim.foe(m),a=armPos(e.i,e.k),b=new T.Vector3(f.x,1.8,f.z);if(e.miss){b.sub(a).multiplyScalar(1.8).add(a);b.x+=2;b.y+=1;say('Missed! That was close.')}g.userData.k[e.k]=1;beam(a,b,'#e2fbff',.13,.35);noise(.4,.4,3000);tone(1400,.35,'sawtooth',.1,90);F.shake=.4;flashAt(a.x,a.y,a.z,'#bfe8ff',3);if(!e.miss){ring(f.x,f.z,2.6,'#bfe8ff',.35,1.8);puff(f.x,1.8,f.z,16,['#e2fbff','#9adfff'],{s:8})}}
 if(e.t==='boom'){if(e.pl){blast(e.x,1,e.z,e.pl>1?2.4:1.25,e.r?undefined:['#c76bff','#ffffff','#7a3cff']);ring(e.x,e.z,e.pl>1?7:3.4,e.r?'#ffd08a':'#d9a0ff');F.shake=Math.max(F.shake,.35*e.pl);noise(.4,.4,500)}else if(e.r){blast(e.x,1.5,e.z,.75);noise(.25,.22,600)}else puff(e.x,1.5,e.z,3,['#ffb03a','#fff2b8'],{s:4})}
 if(e.t==='blow'){blast(e.x,1,e.z,2.1);ring(e.x,e.z,6);F.shake=.8;F.hit=.8;noise(.8,.55,420);tone(70,.6,'sawtooth',.18,28);say('Boom! There goes a drum!',1);for(let i=0;i<3;i++)chunk(M('#c8301c'),e.x,1,e.z,.5)}
 if(e.t==='harp'){const f=F.sim.foe(m),a=armPos(e.i,e.k);g.userData.k[e.k]=1;const b=new T.Vector3(f.x,1.7,f.z);if(!e.hit)b.sub(a).multiplyScalar(1.2).add(a).add(new T.Vector3(1.5,-.8,1));beam(a,b,'#d8dde0',.045,e.hit?.55:.25);noise(.12,.2,1800);tone(260,.2,'square',.06,120);if(e.hit)say('Hooked! Get over here!')}
 if(e.t==='flip'){F.slowT=Math.max(F.slowT,.9);F.shake=.6;say(pick(LINES.flip),1);m.flips=(m.flips||0)+1;ring(m.x,m.z,3.5,'#e8d8c0');puff(m.x,.3,m.z,8,['#5a504b'],{s:5,l:.7});tone(200,.5,'triangle',.15,520)}
 if(e.t==='up'){say(m.spec.name+' is back on its feet!');puff(m.x,.3,m.z,5,['#5a504b'],{s:4});noise(.2,.2,500)}
 if(e.t==='perfect'){F.slowT=Math.max(F.slowT,.7);say('Perfect block!',1);pop(m.x,4.6,m.z,'Perfect!','#9fd4ff',30);ring(m.x,m.z,4,'#9fd4ff');puff(m.x+Math.sin(m.a)*1.4,1.8,m.z+Math.cos(m.a)*1.4,24,['#cfe6ff','#fff'],{s:9});tone(880,.3,'triangle',.2,1760)}
 if(e.t==='big'){F.slowT=Math.max(F.slowT,e.k==='slam'?1.1:.8);F.who=e.i;card(e.n+'!',m.spec.name,1.5);pop(m.x,5,m.z,e.n+'!','#ffd24a',30);ring(m.x,m.z,4.5,'#ffd24a');puff(m.x,1.5,m.z,26,['#ffd24a','#fff2b8'],{s:4,vy:3,g:-1,l:.7,r:.2});flashAt(m.x,3,m.z,'#ffd24a',4);tone(180,.8,'sawtooth',.12,900);noise(.6,.2,2400,'bandpass');if(e.k==='barrage'||e.k==='nova')noise(.7,.4,900)}
 if(e.t==='slam'){const f=F.sim.foe(m);for(const k in g.userData.k)g.userData.k[k]=1;blast(f.x,.6,f.z,2,['#ffd24a','#fff2b8','#ff8a1c']);ring(f.x,f.z,8,'#fff2b8',.7);F.shake=1.1;F.hit=1;F.slowT=Math.max(F.slowT,.5);noise(.7,.6,380);tone(80,.7,'sawtooth',.2,26)}
 if(e.t==='beam'){const f=F.sim.foe(m),t=e.id==='tesla',a=armPos(e.i,e.k),b=new T.Vector3(f.x,1.8,f.z);beam(a,b,t?'#aee6ff':'#fff0c0',t?.12:.3,.14,t);if(t)beam(a,b,'#e8f8ff',.06,.12,1);puff(f.x,1.8,f.z,7,['#fff','#ffd24a','#9adfff'],{s:9});flashAt(f.x,2,f.z,t?'#9adfff':'#ffd24a',3);F.shake=Math.max(F.shake,.35);sfx('bm',80,()=>tone(t?700:330,.12,'sawtooth',.07,t?180:260))}
 if(e.t==='house'){F.shake=.7;say(pick(['The Caretaker wades in!','Never wander into the red corner!','Swept aside by the Caretaker!']),1);puff(m.x,1.4,m.z,22,['#fff','#ffd77a'],{s:9});noise(.4,.5,600)}
 if(e.t==='drop')say('Here comes a '+DROPS[e.k][0].toLowerCase()+'!',1);
 if(e.t==='got'){const c=DROPS[e.k][1];pop(m.x,4.4,m.z,{fix:'Repaired!',zap:'Powered up!',star:'Big move boost!'}[e.k],c,24);ring(m.x,m.z,3.5,c);puff(m.x,1,m.z,24,[c,'#fff'],{s:3,vy:3,g:-1,l:.7,r:.16});flashAt(m.x,2.5,m.z,c,3);[523,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.15,'triangle',.12),i*80))}
 if(e.t==='arm'){const a=g.userData.arms[e.k].g,w=a.getWorldPosition(new T.Vector3()),q=a.getWorldQuaternion(new T.Quaternion());a.parent.remove(a);a.position.copy(w);a.quaternion.copy(q);arena.add(a);F.deb.push({o:a,vx:(Math.random()-.5)*8,vy:8,vz:(Math.random()-.5)*8,r:(Math.random()-.5)*12});puff(w.x,w.y,w.z,22,['#ffd77a','#ff7a1c','#555'],{s:9});say(pick(LINES.arm),1);F.shake=.6;F.slowT=Math.max(F.slowT,.6);blast(w.x,w.y,w.z,.8);noise(.4,.4,800);tone(300,.4,'square',.1,60)}
 if(e.t==='legs'){say(pick(LINES.legs),1);puff(m.x,.6,m.z,18,['#ffd77a','#666'],{s:7})}
 if(e.t==='cmd'){const n=CMDS.find(c=>c[0]===e.c)[1];pop(m.x,4.6,m.z,n+'!',e.i?'#ffb9a8':'#ffe08a',26);say(`${m.spec.name}: ${n}!`,1);tone(660,.1,'square',.08);tone(990,.18,'square',.06);if(e.c==='patch')puff(m.x,1.5,m.z,18,['#8be08f','#fff'],{s:4,g:-3,l:.8})}
 if(e.t==='ram'){say(pick(LINES.ram),1);F.shake=.7;noise(.4,.5,500);puff(m.x+Math.sin(m.a)*1.3,1.5,m.z+Math.cos(m.a)*1.3,20,['#fff','#ffd77a'],{s:10})}
 if(e.t==='wall'){say(pick(LINES.wall));noise(.3,.35,400)}
 if(e.t==='pit'){say(LINES.pit[0],1);tone(200,1,'sawtooth',.1,60)}
 if(e.t==='jets')puff(m.x-Math.sin(m.a),1.6,m.z-Math.cos(m.a),12,['#ffb03a','#fff2b8'],{s:3,g:0});
 if(e.t==='magnet'){const f=F.sim.foe(m);beam(new T.Vector3(m.x,3.3,m.z),new T.Vector3(f.x,2,f.z),'#ff6a5a',.07,.4,1);tone(160,.4,'sine',.2,320)}
 if(e.t==='haz')sfx('haz',300,()=>noise(.5,.08,e.k==='saw'?3400:600,'bandpass'));
 if(e.t==='end')finish(e)}F.sim.ev.length=0}
// a loose panel that flies off and lies on the floor
function chunk(mt,x,y,z,s=.5){const o=new T.Mesh(bx(.8,.1,.6,.03),mt);o.scale.setScalar(s*(.7+Math.random()*.9));o.castShadow=true;o.position.set(x,y,z);arena.add(o);F.deb.push({o,vx:(Math.random()-.5)*12,vy:5+Math.random()*7,vz:(Math.random()-.5)*12,r:(Math.random()-.5)*20})}
let cardT=0;function card(t,s,d){const c=$('#card');c.innerHTML='<b></b><span></span>';c.firstChild.textContent=t;c.lastChild.textContent=s;c.className='on';cardT=d}
function finish(e){const l=F.sim.m[1-e.w],n=F.sim.m[e.w].spec.name;F.end=.01;
 if(e.why==='ko'){F.slowT=1.6;F.shake=1.3;F.hit=1;blast(l.x,1.6,l.z,3);ring(l.x,l.z,11,'#ffd08a',.9);setTimeout(()=>{if(F&&F.sim.over){blast(l.x+.8,2.2,l.z-.5,1.6);F.shake=.7;noise(.5,.4,500)}},380);for(let i=0;i<7;i++)chunk(paint(l.spec.col,l.spec.col2||l.spec.c2,l.spec.pat),l.x,2,l.z,.7);noise(1.2,.6,500);tone(90,1,'sawtooth',.2,25);say('Knockout! '+n+' wins!',1);const u=F.vis[l.i].userData;for(const k of['wl','wr'])if(l.hp[k]>0&&u.arms[k].g.parent===u.up){const a=u.arms[k].g,w=a.getWorldPosition(new T.Vector3());u.up.remove(a);a.position.copy(w);arena.add(a);F.deb.push({o:a,vx:(Math.random()-.5)*12,vy:10,vz:(Math.random()-.5)*12,r:8})}u.B.E.forEach(x=>x.material=DARK())}
 if(e.why==='pit'){say('Down the pit! '+n+' wins!',1);tone(600,1,'sine',.2,60)}
 if(e.why==='judges')say('Time! The judges pick '+n+'!',1);if(e.why==='quit')say(l.spec.name+' gives up.',1);sayT=9;
 setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.25,'square',.07),i*130))},900)}
function result(){const f=F.sim,o=F.o,won=f.over.w===0,m=f.m[0],b=cur();F.shown=true;const why={ko:'by knockout',pit:'down the pit',judges:'on the judges’ vote',quit:'by giving up'}[f.over.why];
 if(o.friendly)return dlg(`<h2>${esc(f.m[f.over.w].spec.name)} wins</h2><p>Won ${why} after ${Math.round(f.over.t)} seconds.</p><div class="row"><button class="f" id="d1">Back to workshop</button><button class="go f" id="d2">Fight again</button></div>`,{d1:()=>leave('versus'),d2:()=>{leave('versus');startFight(o)}});
 const L=[];if(won){L.push(['Prize money',o.purse]);if(o.goal.ok(f))L.push(['Sponsor bonus: '+o.goal.t.toLowerCase(),Math.round(o.purse*.4)]);L.push([`Crowd money (${Math.round(f.hype)}% excited)`,Math.round(o.purse*f.hype/100*.35)])}else if(!F.quit)L.push(['Turning up money',Math.round(o.purse*.4)]);
 const tot=L.reduce((s,x)=>s+x[1],0);S.cash+=tot;S.n++;won?S.w++:S.l++;for(const k in b.cond)b.cond[k]=clamp(m.hp[k]/m.mx[k],0,1);b.cond.hull=Math.max(.05,b.cond.hull);
 let extra='';if(won&&o.rid&&!S.beat[o.rid]){S.beat[o.rid]=1;const d=DIVS.findIndex(d=>d.r.some(r=>r.id===o.rid));if(DIVS[d].r.find(r=>r.id===o.rid).champ)extra=d===DIVS.length-1?'<p><b>You rule the Moon! There is nobody left to beat.</b></p>':`<p><b>${d===3?'You are the champion of the world!':'You won the '+DIVS[d].n+'!'}</b> The ${DIVS[d+1].n} is now open.</p>`}
 scrap=null;save();const rc=repairCost(b);
 dlg(`<h2>${won?'You win!':'You lost'}</h2><p style="margin:4px 0">${esc(f.m[f.over.w].spec.name)} won ${why} after ${Math.round(f.over.t)} seconds.</p>${extra}<div class="led">${L.map(x=>`<div><span>${x[0]}</span><b>${money(x[1])}</b></div>`).join('')}<div class="t"><span>Earned</span><span>${money(tot)}</span></div><div><span>Repair bill, if you want it</span><b class="bad">${money(rc)}</b></div><div><span>In the bank</span><b>${money(S.cash)}</b></div></div>
 <div class="row" style="margin-bottom:0"><button class="f" id="d1">Workshop</button>${S.cash>=rc?`<button class="go f" id="d2">Repair for ${money(rc)}</button>`:'<button class="go f" id="d2">Free patch-up</button>'}</div>`,{d1:()=>leave('build'),d2:()=>{if(S.cash>=rc){S.cash-=rc;for(const k in b.cond)b.cond[k]=1}else for(const k in b.cond)b.cond[k]=Math.max(.6,b.cond[k]);save();leave('league')}})}
function leave(t){undlg();$('#pops').replaceChildren();F.vis.forEach(g=>arena.remove(g));F.deb.forEach(d=>arena.remove(d.o));F.beams.forEach(b=>arena.remove(b.g));F.sm.forEach(x=>arena.remove(x));F.mm.forEach(x=>arena.remove(x));arena.remove(F.crate);F.soil.flat().forEach(m=>m.dispose());F=null;clearFx();$('#card').className='';document.body.classList.remove('fight');tab=t;open=prev=null;resize();render();$('#panel').scrollTop=0}
function camStep(dt,snap){const s=F.sim,[a,b]=s.m,tall=acam.aspect<.9;F.shake=Math.max(0,F.shake-dt*1.8);const sh=F.shake*F.shake*.5,j=()=>(Math.random()-.5)*sh;
 // opening walk-round: one close look at each mech
 if(F.intro>.9&&!F.o.human2){const k=F.intro>2.95?0:1,m=s.m[k],q=k?(2.95-F.intro)/2.05:(5-F.intro)/2.05,an=m.a+(k?-1:1)*(.75-q*.5),d=tall?9.5:7.5;if(F.cardK!==k){F.cardK=k;card(m.spec.name,k?F.o.by||'The challenger':'Your mech',2);tone(k?330:440,.35,'square',.07)}acam.position.set(m.x+Math.sin(an)*d,1.6+q*1.6,m.z+Math.cos(an)*d);acam.lookAt(m.x,tall?1.3:1.9,m.z);F.cut=1;return}
 // winner's close-up
 if(s.over&&F.end>1.9){const m=s.m[s.over.w],an=m.a+.5+Math.sin(F.end*.5)*.5,d=tall?10:8.5,k=F.cut2?Math.min(1,dt*3):1;F.cut2=1;V.set(m.x+Math.sin(an)*d,2.6,m.z+Math.cos(an)*d);acam.position.lerp(V,k);acam.lookAt(m.x,tall?1:1.9,m.z);return}
 if(F.cut){F.cut=0;snap=true;card('Fight!','',.9)}
 let cx=(a.x+b.x)/2,cz=(a.z+b.z)/2;const dx=b.x-a.x,dz=b.z-a.z,sep=Math.hypot(dx,dz),asp=acam.aspect;const base=Math.atan2(dx,dz)+PI/2,off=tall?.75:.25;let best=null;for(const q of[base+off,base-off,base+PI+off,base+PI-off]){const d=wrap(q-F.az);if(best===null||Math.abs(d)<Math.abs(best))best=d}
 F.az+=best*(snap?1:Math.min(1,dt*.7));F.zoom+=((F.slowT>.12?1:0)-F.zoom)*Math.min(1,dt*(F.slowT>.12?7:2.5));const rr=wrap(F.az-Math.atan2(dx,dz)),wide=Math.abs(Math.sin(rr))*sep/2+(tall?2.7:4.2),hf=Math.tan(acam.fov*PI/360)*asp,D=(clamp(wide/hf,10,tall?33:24)+Math.abs(Math.cos(rr))*sep*.3)*(1-.2*F.zoom),el=(tall?.62:.46)-.14*F.zoom;
 const k=snap?1:Math.min(1,dt*(F.slowT>.12?9:3));F.D=snap?D:F.D+(D-F.D)*k;F.cx=snap?cx:F.cx+(cx-F.cx)*k;F.cz=snap?cz:F.cz+(cz-F.cz)*k;
 acam.position.set(F.cx+Math.sin(F.az)*Math.cos(el)*F.D+j(),1+Math.sin(el)*F.D+j(),F.cz+Math.cos(F.az)*Math.cos(el)*F.D+j());acam.lookAt(F.cx,F.o.human2&&tall?1.9:tall?.4:1.3,F.cz);acam.rotation.z+=j()*.05}
const gB=new T.SphereGeometry(.17,8,6),gR=new T.ConeGeometry(.16,.6,8);gR.rotateX(PI/2);const mP=new T.MeshBasicMaterial({color:LC('#e6b8ff')}),mB=new T.MeshBasicMaterial({color:LC('#fff0a8')}),mR=new T.MeshStandardMaterial({color:LC('#e8402c')});
let hudT=0;
function fightFrame(dt,t){const s=F.sim;if(F.intro>0)F.intro-=dt;else if(!F.pause){F.slowT=Math.max(0,F.slowT-dt);F.slow=F.slowT>0?.28:1;F.acc+=dt*fast*F.slow;let n=0;while(F.acc>1/60&&n++<8){F.acc-=1/60;s.step(1/60);events()}if(n>8)F.acc=0}
 if(F.end){F.end+=dt;if(F.end>4.4&&!F.shown)result()}
 if(cardT>0&&(cardT-=dt)<=0)$('#card').className='';F.hit=Math.max(0,F.hit-dt*3);
 sayT-=dt;if(sayT<=0&&sayT>-1)$('#say').textContent='';
 s.m.forEach((m,i)=>{const g=F.vis[i],v=clamp(Math.hypot(m.vx,m.vz)/3,0,1)*(s.over||F.intro>0?0:1);g.position.set(m.x,0,m.z);g.rotation.y=m.a;m.flew=Math.max(0,(m.flew||0)-dt*2);if(m.fall)g.position.y=-Math.min(9,m.fall*m.fall*9);else{const kk=Math.hypot(m.kx,m.kz);g.position.y=Math.min(1.1,Math.max(0,kk-6)*.11)}
  const fd=dt*fast*F.slow;F.fl[i]+=((m.flip>0?1:0)-F.fl[i])*Math.min(1,fd*(m.flip>0?7:9));const fl=F.fl[i];g.rotation.z=PI*fl;if(fl>.01)g.position.y+=g.userData.ht*(1-Math.cos(PI*fl))/2+Math.sin(PI*fl)*1.5;if(m.leap){const q=clamp(m.leap.t,0,1);g.position.y=Math.sin(PI*q)*6.5;g.rotation.y+=q*q*PI*4;puff(m.x,g.position.y+.6,m.z,2,['#ffd24a','#fff2b8'],{s:1,g:-1,r:.24,l:.35})}
  animMech(g,t+i*3,m.flip>0?1:v,F.pause?0:fd);const u=g.userData.up;
  const hf=m.hp.hull/m.mx.hull,fz=F.flash[i]=Math.max(0,F.flash[i]-dt*6),so=clamp((1-hf)*.72,0,.62)*(m.dead?1.25:1);for(const q of F.soil[i]){q.color.copy(q.userData.b).lerp(SOOT,so);q.emissive.copy(q.userData.e);if(!q.userData.lit){q.emissive.setRGB(fz*.55+(m.over>0?.12:0),fz*.42+(m.over>0?.05:0),fz*.3)}}
  const st=hf<.34?2:hf<.67?1:0;if(st>F.loss[i]){F.loss[i]=st;for(let q=0;q<3+st*2;q++)chunk(paint(m.spec.col,m.spec.col2||m.spec.c2,m.spec.pat),m.x,2.2,m.z,.45);puff(m.x,2,m.z,20,['#ffd77a','#ff7a1c'],{s:8});say('Bits are falling off '+m.spec.name+'!')}
  if(hf<.67&&!m.dead&&Math.random()<(hf<.34?.35:.08)){const q=Math.random()*6.28;puff(m.x+Math.sin(q)*.8,1.4+Math.random()*1.4,m.z+Math.cos(q)*.8,4,['#fff2b8','#9adfff'],{s:4,l:.3})}
  if(hf<.34&&Math.random()<.35)puff(m.x+(Math.random()-.5),2.2,m.z+(Math.random()-.5),1,['#ff7a1c','#ffb03a'],{s:.8,vy:2,g:-1,r:.2,l:.4});
  for(const k of['wl','wr'])if(m.hp[k]<=0&&Math.random()<.07){const w=g.userData.arms[k].g.parent===u?null:u.localToWorld(new T.Vector3((k==='wl'?1:-1)*(g.userData.B.w+.1),.85,0));if(w)puff(w.x,w.y,w.z,5,['#9adfff','#fff'],{s:4,l:.25})}
  if(v>.75&&Math.random()<.12)puff(m.x-Math.sin(m.a),.15,m.z-Math.cos(m.a),1,['#5a504b'],{s:1,r:.1,l:.4});{const fw=(m.vx*Math.sin(m.a)+m.vz*Math.cos(m.a))*.03,tx=m.dead&&!m.fall?.5:m.charge>0?.3:m.stun>0?-.18:clamp(fw,-.12,.16)-fz*.14;u.rotation.x+=(tx-u.rotation.x)*Math.min(1,dt*9)}u.rotation.z=m.stun>0?Math.sin(t*30)*.07:m.hp.legs<=0?.13:0;
  if(s.over&&s.over.w===i){g.position.y=Math.abs(Math.sin(t*7))*.35}
  if(m.dead&&!m.fall||m.hp.hull/m.mx.hull<.3)if(Math.random()<.3)puff(m.x,2.4,m.z,1,['#4a4240','#332c2a'],{s:1,vy:2,g:-1,l:1.1,r:.26});
  if(m.over>0&&Math.random()<.5)puff(m.x,1.5,m.z,1,'#ffb03a',{s:4,g:-3});if(m.brace>0&&Math.random()<.4)puff(m.x+Math.sin(m.a)*1.5,1.2,m.z+Math.cos(m.a)*1.5,1,'#bfe0ff',{s:2,g:0,r:.2});if(m.burn>0)puff(m.x+(Math.random()-.5),1.5,m.z+(Math.random()-.5),1,['#ff7a1c','#ffb03a'],{s:1,vy:2,g:-1,r:.22});
  const a=dmgAcc[i];a.t-=dt;if(a.t<=0&&a.d>=4){pop(m.x,3.4,m.z,Math.round(a.d),i?'#fff':'#ffb9a8',clamp(16+a.d*.22,17,40));a.d=0;a.t=.32}});
 s.haz.forEach(()=>0);aset.saws.forEach((q,i)=>{const h=s.haz.filter(x=>x.k==='saw')[i],y=h.on?.15:h.warn?-.85:-1.35;q.q.position.y+=(y-q.q.position.y)*Math.min(1,dt*9);q.a.forEach(d=>d.rotation.x+=dt*18)});
 s.haz.filter(h=>h.k==='flame').forEach(h=>{if(h.on&&!s.over)puff(h.x,.2,h.z,3,['#ff7a1c','#ffb03a','#e2401c'],{s:1.6,vy:6,g:-1,l:.45,r:.35,gr:1});else if(h.warn&&Math.random()<.3)puff(h.x,.2,h.z,1,'#ffb03a',{s:1,vy:2,g:0,l:.3})});
 if(aset.pit)aset.pit.scale.setScalar(Math.max(.001,s.pit));
 const pu=.6+Math.sin(t*3)*.25+s.hype*.012+F.shake;aset.strips.forEach(q=>q.material.emissiveIntensity=pu);aset.beams.forEach((q,i)=>{const k=t*.45+i*1.7;q.bm.lookAt(Math.sin(k)*7,0,Math.cos(k*1.3)*7);q.bm.rotateX(-PI/2)});
 s.drums.forEach((d,i)=>aset.drums[i].visible=!!d.on);
 if(aset.house){const H=s.house,h=aset.house,u=h.userData;h.position.set(H.x,H.mv?Math.sin(t*30)*.02:0,H.z);h.rotation.y=H.a;u.b.rotation.x+=dt*(H.cd>1.6||H.hunt!==null?22:5);u.l.rotation.y+=dt*(H.hunt!==null?16:4);if(H.hunt!==null&&Math.random()<.3)glow(H.x,3.1,H.z,'#ff8a1c',1.5,.12)}
 const C=s.crate,cm=F.crate;cm.visible=!!C;if(C){const u=cm.userData,q=LC(DROPS[C.k][1]);cm.position.set(C.x,C.y,C.z);u.st.emissive.copy(q);u.lm.color.copy(q);u.l.position.y=6-C.y;u.c.visible=C.y>0;cm.rotation.y=C.y>0?Math.sin(t*2)*.4:cm.rotation.y;u.st.emissiveIntensity=C.life<4&&Math.sin(t*14)<0?.2:1.1}
 const sync=(map,list,mkr,pos)=>{const live=new Set(list);map.forEach((o,k)=>{if(!live.has(k)){arena.remove(o);map.delete(k)}});for(const k of list){let o=map.get(k);if(!o){o=mkr(k);map.set(k,o);arena.add(o)}pos(o,k)}};
 sync(F.sm,s.shots,k=>{const o=new T.Mesh(k.pl?gB:k.home?gR:gB,k.pl?mP:k.home?mR:mB);if(k.pl)o.scale.setScalar(k.pl>1?5:2.6);else if(!k.home)o.scale.set(.6,.6,2.4);return o},(o,k)=>{o.position.set(k.x,1.7+(k.home&&!k.pl?Math.sin(k.life*2)*.6:0),k.z);o.rotation.y=Math.atan2(k.vx,k.vz);if(k.pl){puff(k.x,1.7,k.z,2,['#c76bff','#7a3cff'],{s:1.4,g:0,l:.35,r:.22*k.pl});flashAt(k.x,1.9,k.z,'#c76bff',1.8)}else if(k.home){if(Math.random()<.7)puff(k.x,o.position.y,k.z,1,'#b8aaa2',{s:.6,l:.35,r:.1});puff(k.x,o.position.y,k.z,1,'#ffb03a',{s:.3,g:0,l:.12,r:.13})}});
 sync(F.mm,s.mines,mineMesh,(o,k)=>{const q=clamp(1-(k.arm+.1)/.9,0,1),z=k.arm<=0?1:q;o.position.set(k.fx+(k.x-k.fx)*z,Math.sin(PI*z)*2.6,k.fz+(k.z-k.fz)*z);o.userData.l.visible=k.arm>0||Math.sin(t*12)>0});
 for(const d of F.deb){if(d.st)continue;d.vy-=20*dt;d.o.position.x+=d.vx*dt;d.o.position.y+=d.vy*dt;d.o.position.z+=d.vz*dt;d.o.rotation.x+=d.r*dt;if(d.o.position.y<.3){d.o.position.y=.3;if(d.vy<-4)puff(d.o.position.x,.2,d.o.position.z,5,['#ffd77a'],{s:4,l:.3});d.vy*=-.4;d.vx*=.6;d.vz*=.6;d.r*=.5;if(Math.abs(d.vy)<1)d.st=1}}
 F.beams=F.beams.filter(b=>{b.l-=dt;b.mt.opacity=Math.max(0,b.l/b.L);if(b.l<=0){arena.remove(b.g);b.mt.dispose();return false}return true});
 partStep(dt);crowdStep(t,s.over?100:s.hype);camStep(dt);hudT-=dt;if(hudT<=0){hudT=.1;hud()}}
var W=0,H=0,spin=-.45,drag=null;
let qual=1,slowN=0;
function resize(){const dpr=Math.min(2,devicePixelRatio||1)*(F?qual:1);R.setPixelRatio(dpr);W=innerWidth;H=innerHeight;R.setSize(W,H);acam.aspect=W/H;acam.updateProjectionMatrix();const ph=Math.round(H*dpr);if(F)sizePost(Math.round(W*dpr),ph);GL.m.material.uniforms.sc.value=SM.m.material.uniforms.sc.value=ph/(2*Math.tan(acam.fov*PI/360));scam.aspect=W/H;const r=$('#stage').getBoundingClientRect();if(r.width){// centre the turntable inside the stage area
  const vh=2*Math.tan(17*PI/180),need=(scam.userData.h||4)*1.12+.95,need2=Math.max(4.6,(scam.userData.w||4)*1.12),D=Math.max(need/(vh*r.height/H),need2/(vh*r.height/H*(r.width/r.height)));scam.userData.D=D;scam.setViewOffset(W,H,W/2-(r.left+r.width/2),H/2-(r.top+r.height/2),W,H)}scam.updateProjectionMatrix()}
addEventListener('resize',resize);
$('#app').addEventListener('pointerdown',e=>{if(e.target===cv||e.target.id==='app'||e.target.id==='stage')drag=e.clientX});cv.addEventListener('pointerdown',e=>drag=e.clientX);cv.style.touchAction='none';addEventListener('pointermove',e=>{if(drag!==null){spin+=(e.clientX-drag)*.012;drag=e.clientX}});addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);
let last=0,gt=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function frame(dt){gt+=dt;if(F){fightFrame(dt,gt);if(F&&!window.__rr.nodraw)drawArena(F.hit)}
 if(!F){if(drag===null&&!calm)spin+=dt*.35;if(shopMech){shopMech.rotation.y=spin;animMech(shopMech,gt,0,dt)}const D=scam.userData.D||12;scam.position.set(0,1.75+D*.2,D*.98);scam.lookAt(0,(scam.userData.h||4)/2-.12,0);R.render(shop,scam)}}
function loop(n){const raw=(n-last)/1000||0,dt=Math.min(.05,raw);last=n;
 // if the phone can't keep up, draw the arena at a lower resolution
 if(F&&raw<.3){slowN=Math.max(0,slowN+(raw>.026?1:-.5));if(slowN>40&&qual>.7){qual-=.17;slowN=0;resize()}}if(!window.__rr.stop)frame(dt);requestAnimationFrame(loop)}
window.__rr={stop:false,info:R.info,frame,get S(){return S},get F(){return F},startFight,drawArena,spec,cur,render,portrait,careerCode,readCareer,codeOf,readCode};
// ===== WEB APP EXTRAS =====
if(WEB){const fromLink=()=>{const m=/^#mech=(.+)/.exec(location.hash);if(!m||F)return;history.replaceState(null,'',location.pathname);const s=readCode(m[1]);if(s){foeCode=s;tab='versus';open=prev=null;render()}else dlg('<h2>Broken link</h2><p>That mech link doesn’t work. Ask your friend to send it again.</p><button class="go" id="d1">OK</button>',{d1:undlg})};
 setTimeout(fromLink);addEventListener('hashchange',fromLink);navigator.storage?.persist?.().catch(()=>{});
 let ask=null;const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;inst()});
 const inst=()=>{const el=$('#install');if(!el||standalone||el.firstChild)return;if(ask){el.innerHTML='<h3>Install the game</h3><div class="row" style="margin-top:0"><button class="go f">Add to this device</button></div>';el.querySelector('button').onclick=()=>{ask.prompt();ask=null;el.textContent=''}}else if(ios)el.innerHTML='<h3>Put it on your Home Screen</h3><p class="note">In Safari, tap Share, then Add to Home Screen. It then opens full screen and works offline. The Home Screen game keeps its own save, so copy your career code first if you have already started.</p>'};
 new MutationObserver(inst).observe($('#panel'),{childList:true});setTimeout(inst);
 if('serviceWorker'in navigator&&location.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){let had=!!navigator.serviceWorker.controller,going=false;
  navigator.serviceWorker.register('sw.js').then(r=>{const offer=()=>{if(!r.waiting||!had)return;const b=$('#upd');b.hidden=false;b.onclick=()=>r.waiting?.postMessage('go')};offer();r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')offer()})});document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!going){going=true;location.reload()}had=true})}}
render();resize();document.fonts?.ready.then(resize);requestAnimationFrame(loop);
}
</script>
</body>
</html>
