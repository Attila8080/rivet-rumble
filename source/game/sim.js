// ===== DATA + FIGHT SIMULATION (no drawing in here) =====
const START=200; // resale-style value used for free starter parts
const PARTS={
legs:[
 {id:'strider',n:'Strider legs',cost:0,wt:0,cap:62,spd:4.3,hp:100,grip:1,d:'Two springy legs. Good at nothing, bad at nothing.'},
 {id:'treads',n:'Bulldog treads',cost:450,wt:0,cap:84,spd:3.4,hp:165,grip:.5,d:'Hard to shove about and carries a decent load.'},
 {id:'spider',n:'Spider walker',cost:900,wt:0,cap:76,spd:4.8,hp:150,grip:.55,d:'Four legs that circle quickly round an enemy.'},
 {id:'hover',n:'Hover skirt',cost:1300,wt:0,cap:60,spd:6.2,hp:95,grip:1.45,hover:1,d:'Fastest of all. Floats over saws and the pit, but slides when hit.'},
 {id:'titan',n:'Titan stompers',cost:2300,wt:0,cap:122,spd:2.9,hp:270,grip:.25,d:'Slow and colossal. Carries anything.'}],
body:[
 {id:'pod',n:'Pod',cost:0,wt:12,hp:330,en:60,d:'A cheerful tin ball with an engine in it.'},
 {id:'crate',n:'Iron crate',cost:400,wt:20,hp:450,en:65,d:'Square, solid, hard to knock out.'},
 {id:'barrel',n:'Boiler',cost:750,wt:18,hp:430,en:105,d:'A big energy tank, so weapons keep firing for longer.'},
 {id:'wedge',n:'Arrowhead',cost:1200,wt:16,hp:480,en:85,d:'Light for its strength. Sharp looks too.'},
 {id:'fort',n:'Fortress',cost:2400,wt:34,hp:760,en:100,d:'A walking castle. Needs strong legs.'}],
wpn:[
 {id:'fist',n:'Boxing fist',cost:0,wt:8,kind:'melee',rng:3.6,dmg:29,cd:1,en:6,hp:110,knock:5,d:'A spring-loaded punch.'},
 {id:'pea',n:'Pea shooter',cost:0,wt:6,kind:'gun',rng:12,dmg:6,cd:.45,en:1.6,hp:80,vel:24,d:'Small, light, reaches across the arena.'},
 {id:'saw',n:'Buzz saw',cost:350,wt:12,kind:'melee',rng:3.5,dmg:12.5,cd:.25,en:2.4,hp:170,fast:1,d:'Constant grinding damage up close.'},
 {id:'flip',n:'Flipper',cost:450,wt:12,kind:'melee',rng:3.6,dmg:52,cd:1.8,en:10,hp:170,knock:18,stun:.3,d:'Launches the enemy into walls, saws and the pit.'},
 {id:'cannon',n:'Autocannon',cost:650,wt:16,kind:'gun',rng:14,dmg:12,cd:.38,en:3.1,hp:110,vel:28,d:'Steady fire at medium and long range.'},
 {id:'shield',n:'Tower shield',cost:500,wt:14,kind:'shield',rng:0,dmg:0,cd:9,en:0,hp:380,d:'No attack. Soaks up half of every hit from the front.'},
 {id:'hammer',n:'War hammer',cost:900,wt:20,kind:'melee',rng:3.8,dmg:76,cd:1.9,en:14,hp:160,knock:6,stun:.45,d:'Slow, huge, and it stuns.'},
 {id:'flame',n:'Flamethrower',cost:1000,wt:14,kind:'flame',rng:6,dmg:6.2,cd:.14,en:1.7,hp:105,pierce:.8,d:'Short range. Heat goes straight through armour.'},
 {id:'tesla',n:'Zap coil',cost:1400,wt:16,kind:'arc',rng:7.5,dmg:28,cd:.85,en:8,hp:110,drain:11,pierce:.3,d:'Never misses, and drains the enemy battery.'},
 {id:'rocket',n:'Rocket rack',cost:1700,wt:22,kind:'rocket',rng:18,dmg:24,n4:4,cd:3.2,en:17,hp:120,vel:12,d:'Four homing rockets at a time.'},
 {id:'harp',n:'Harpoon',cost:800,wt:14,kind:'harp',rng:13,dmg:52,cd:2,en:9,hp:125,d:'Spears the enemy and yanks them in. Lovely near a pit.'},
 {id:'mine',n:'Mine layer',cost:1100,wt:15,kind:'mine',rng:15,dmg:84,cd:2.1,en:10,hp:120,d:'Lobs mines into the enemy’s path. They can flip a mech right over.'},
 {id:'drill',n:'Core drill',cost:1250,wt:15,kind:'melee',rng:3.7,dmg:12.5,cd:.22,en:3,hp:150,fast:1,pierce:.75,d:'Chews straight through armour.'},
 {id:'claw',n:'Crusher claw',cost:1500,wt:18,kind:'melee',rng:3.7,dmg:27,cd:.6,en:6.5,hp:210,grab:1,d:'Grips the enemy so they can’t get away. Loves legs.'},
 {id:'spin',n:'Flywheel',cost:1900,wt:21,kind:'melee',rng:3.7,dmg:54,cd:1.05,en:12,hp:190,knock:9,flip:.16,d:'A spinning slab of steel. Big hits, bits everywhere.'},
 {id:'plasma',n:'Plasma cannon',cost:2100,wt:20,kind:'plasma',rng:16,dmg:62,cd:2.1,en:17,hp:120,vel:11,pierce:.35,d:'Throws a slow, glowing ball with a very big bang.'},
 {id:'rail',n:'Rail lance',cost:2600,wt:24,kind:'rail',rng:28,dmg:116,cd:3.6,en:24,hp:125,pierce:.6,knock:6,d:'One enormous shot from anywhere in the arena.'}],
arm:[
 {id:'none',n:'Bare metal',cost:0,wt:0,red:0,d:'No armour. Light and quick.'},
 {id:'steel',n:'Steel plate',cost:350,wt:9,red:.15,d:'Blocks 15% of all damage.'},
 {id:'spike',n:'Spike suit',cost:800,wt:12,red:.13,spike:.3,d:'Blocks 13%, and anyone who hits it up close gets hurt back.'},
 {id:'mirror',n:'Mirror shell',cost:1300,wt:12,red:.1,far:.36,d:'Blocks 36% of shots and rockets, 10% up close.'},
 {id:'cera',n:'Dragon scale',cost:2200,wt:17,red:.3,d:'Blocks 30% of everything.'}],
re:[
 {id:'coal',n:'Coal burner',cost:0,wt:8,reg:10,d:'Chugs along. Starter weapons only, really.'},
 {id:'diesel',n:'Diesel twin',cost:400,wt:11,reg:15,d:'Enough for two proper weapons.'},
 {id:'turbo',n:'Turbine',cost:1100,wt:12,reg:21,d:'Feeds hungry weapons without much weight.'},
 {id:'star',n:'Star core',cost:2500,wt:14,reg:30,d:'More energy than you can spend. Nearly.'}],
brain:[
 {id:'toaster',n:'Toaster chip',cost:0,wt:0,acc:.55,move:.45,wary:.55,dodge:.05,d:'Means well. Sometimes walks into saws.'},
 {id:'brawl',n:'Brawler chip',cost:400,wt:0,acc:.68,move:.7,wary:.75,dodge:.12,close:1.12,d:'Quicker on its feet and hits 12% harder up close.'},
 {id:'sharp',n:'Marksman chip',cost:700,wt:0,acc:.93,move:.7,wary:.85,dodge:.14,d:'Rarely misses. Leads moving targets.'},
 {id:'fox',n:'Fox chip',cost:1500,wt:0,acc:.85,move:1,wary:1,dodge:.3,d:'Dodges big shots and stays well clear of traps.'}],
gad:[
 {id:'nogad',n:'Empty socket',cost:0,wt:0,d:'Nothing fitted.'},
 {id:'antenna',n:'Long antenna',cost:300,wt:2,cmd:2,d:'Two extra orders in every fight.'},
 {id:'jets',n:'Dash jets',cost:600,wt:5,d:'A quick burst of speed every seven seconds.'},
 {id:'medic',n:'Repair bot',cost:1100,wt:6,d:'Slowly mends the body during the fight.'},
 {id:'magnet',n:'Mega magnet',cost:900,wt:7,d:'Every eight seconds, drags the enemy towards you.'}]};
const SLOTS=[['legs','Legs','legs'],['body','Body','body'],['wl','Left arm','wpn'],['wr','Right arm','wpn'],['arm','Armour','arm'],['re','Engine','re'],['brain','Brain','brain'],['gad','Gadget','gad']];
const PMAP={};for(const k in PARTS)for(const p of PARTS[k]){p.k=k;PMAP[p.id]=p}
const part=(spec,slot)=>PMAP[spec[slot]];
const lvOf=(spec,slot)=>(spec.lv&&spec.lv[slot])||1;
const mul=(spec,slot)=>1+.15*(lvOf(spec,slot)-1);
function weight(spec){return SLOTS.reduce((s,[k])=>s+part(spec,k).wt,0)}
function capOf(spec){return Math.round(part(spec,'legs').cap*(1+.1*(lvOf(spec,'legs')-1)))}
function dpsOf(spec,slot){const w=part(spec,slot);return w.kind==='shield'?0:w.dmg*(w.n4||1)/w.cd*mul(spec,slot)}
function drawOf(spec){return ['wl','wr'].reduce((s,k)=>s+part(spec,k).en/part(spec,k).cd,0)}
function statsOf(spec){const l=part(spec,'legs'),b=part(spec,'body'),load=weight(spec)/capOf(spec);
 return{load,wt:weight(spec),cap:capOf(spec),spd:l.spd*(1.18-.36*Math.min(load,1))*(1+.06*(lvOf(spec,'legs')-1)),hull:b.hp*1.95*(spec.hm||1)*mul(spec,'body'),legs:l.hp*1.3*mul(spec,'legs'),
 red:Math.min(.5,part(spec,'arm').red*mul(spec,'arm')),far:Math.min(.55,(part(spec,'arm').far||0)*mul(spec,'arm')),reg:part(spec,'re').reg*mul(spec,'re'),en:b.en*mul(spec,'body'),dps:dpsOf(spec,'wl')+dpsOf(spec,'wr'),draw:drawOf(spec)}}
const CMDS=[['charge','Charge','Ram them'],['brace','Brace','Block hits'],['over','Overdrive','Fire faster'],['patch','Patch up','Quick repair'],['aim','Break arms','Aim for weapons'],['trap','Set off traps','And house robot']];
// one signature move per weapon, earned by dealing and taking damage
const BIG={fist:['Haymaker','slam'],saw:['Buzzkill','slam'],flip:['Moonshot','slam'],hammer:['Meteor Slam','slam'],shield:['Belly Flop','slam'],pea:['Pea Soup','storm'],cannon:['Lead Storm','storm'],flame:['Inferno','storm'],rocket:['Firework Night','barrage'],tesla:['Thunderbolt','beam'],rail:['Sunbeam','beam'],harp:['Reel Deal','slam'],mine:['Minefield','field'],drill:['Core Breaker','slam'],claw:['Suplex','slam'],spin:['Tornado','slam'],plasma:['Supernova','nova']};
const DROPS={fix:['Repair crate','#54d66a'],zap:['Power crate','#58b8ff'],star:['Big move crate','#ffc83a']},ZONE=3.9;
const ARENAS={
 yard:{n:'The Scrapyard',h:12.5,saws:[[-7,-6],[7,6]],flames:[],pit:0,floor:'#8d8577',line:'#6f675b',drums:[[-8,6],[8,-6],[0,-9.5],[0,9.5]]},
 dock:{n:'Dockside Hall',h:14,saws:[[8.5,-7.5],[-8.5,7.5]],flames:[[-8.5,-6]],pit:1,floor:'#74868c',line:'#56666d',house:[10.6,10.6],drums:[[2,-11],[-11,1]]},
 forge:{n:'The Forge',h:14.5,saws:[[-8.5,8],[8.5,-8]],flames:[[8.5,8],[-8.5,-8],[0,0]],pit:0,floor:'#7d655c',line:'#5a463e',house:[0,11.6],drums:[[-11.5,0],[11.5,0],[0,-11]]},
 dome:{n:'World Dome',h:17,saws:[[-10.5,0],[10.5,0],[-10,11]],flames:[[0,-10.5],[0,10.5],[10,-11]],pit:1,floor:'#a39a8a',line:'#80776a',house:[13.2,13.2],drums:[[-13,-13],[-6,-7],[7,6],[13,-5]]},
 moon:{n:'Moonbase Crater',h:18,saws:[[-9,-9],[9,9]],flames:[[9,-9],[-9,9]],pit:1,floor:'#b9bcc6',line:'#8f93a1',house:[0,14.6],drums:[[-14,0],[14,0],[-5,-13],[5,-13]],float:1.35}};
const PITR=2.5;
const wrap=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

class Fight{
 constructor(a,b,arena,o={}){this.ar=ARENAS[arena];this.H=this.ar.h-1;this.mines=[];this.drums=this.ar.drums.map(d=>({x:d[0],z:d[1],on:1}));this.t=0;this.max=90;this.ev=[];this.shots=[];this.over=null;this.hype=10;this.pit=0;this.trapT=0;this.o=o;
  this.haz=[...this.ar.saws.map((p,i)=>({k:'saw',x:p[0],z:p[1],o:i*3})),...this.ar.flames.map((p,i)=>({k:'flame',x:p[0],z:p[1],o:4.5+i*3}))].map(h=>({...h,on:0,warn:0,tick:0}));
  this.house=this.ar.house?{x:this.ar.house[0],z:this.ar.house[1],a:Math.PI,cd:0,hunt:null,mv:0}:null;this.crate=null;this.drops=[18+Math.random()*4,42+Math.random()*5,66];
  this.m=[this.mk(a,0,o.condA),this.mk(b,1)];}
 mk(spec,i,cond){const st=statsOf(spec),mx={hull:st.hull,legs:st.legs,wl:part(spec,'wl').hp*1.4*mul(spec,'wl'),wr:part(spec,'wr').hp*1.4*mul(spec,'wr')},hp={...mx};
  if(cond)for(const k in hp)hp[k]=mx[k]*clamp(cond[k]??1,k==='hull'?.05:0,1);
  const s=i?1:-1;
  return{i,spec,st,mx,hp,x:s*this.H*.58,z:s*this.H*.27,vx:0,vz:0,kx:0,kz:0,a:Math.atan2(-s*.58,-s*.27),en:st.en,brain:part(spec,'brain'),gad:part(spec,'gad').id,hover:!!part(spec,'legs').hover,
   w:['wl','wr'].map(k=>({k,d:part(spec,k),m:mul(spec,k),cd:.5+Math.random()*.6})),str:Math.random()<.5?1:-1,strT:2,stun:0,over:0,brace:0,charge:0,aim:0,burn:0,bk:0,
   cmds:3+(part(spec,'gad').cmd||0)+(spec.xc||0),used:0,cc:0,think:3+Math.random()*3,gadT:4,ramT:0,dealt:0,hazHit:0,broke:0,fall:0,dead:false,sup:0,bigs:0,flip:0,flipCd:0,leap:null,storm:0,beam:null,perf:0,grab:0}}
 e(t,o){this.ev.push({t,...o})}
 foe(m){return this.m[1-m.i]}
 alive(m,k){return m.hp[k]>0}
 cmd(i,c){const m=this.m[i];if(this.over||m.cmds<1||m.cc>0||m.dead||m.fall||m.flip>0&&c!=='patch'&&c!=='trap')return false;m.cmds--;m.used++;m.cc=4;this.hype+=4;
  if(c==='charge')m.charge=1.7;if(c==='brace'){m.brace=4.5;m.perf=1}if(c==='over')m.over=6;if(c==='aim')m.aim=9;
  if(c==='patch'){m.hp.hull=Math.min(m.mx.hull,m.hp.hull+m.mx.hull*.17);m.burn=0;for(const k of['wl','wr','legs'])if(m.hp[k]>0||k==='legs')m.hp[k]=Math.min(m.mx[k],m.hp[k]+m.mx[k]*.4)}
  if(c==='trap'){this.trapT=6;if(this.house)this.house.hunt=1-i}
  this.e('cmd',{i,c});return true}
 bigOf(m){const A=m.w.filter(w=>m.hp[w.k]>0);if(!A.length)return{n:'Belly Flop',k:'slam',w:null};const w=A.sort((a,b)=>dpsOf(m.spec,b.k)-dpsOf(m.spec,a.k))[0];return{n:BIG[w.d.id][0],k:BIG[w.d.id][1],w}}
 big(i){const m=this.m[i],f=this.foe(m);if(this.over||m.sup<100||m.dead||m.fall||m.flip>0||m.leap||m.beam)return false;const b=this.bigOf(m),p=95+(b.w?dpsOf(m.spec,b.w.k):20)*1.7;m.sup=0;m.bigs++;m.stun=0;this.hype+=15;
  if(b.k==='slam')m.leap={t:0,x:m.x,z:m.z,p};if(b.k==='storm')m.storm=2.3;if(b.k==='beam')m.beam={t:0,tick:0,p,k:b.w.k,id:b.w.d.id};
  if(b.k==='field')for(let q=0;q<9;q++){const A=q/9*Math.PI*2,R=q%3?3.6:1.9;this.mines.push({by:i,x:clamp(f.x+Math.sin(A)*R,-this.H,this.H),z:clamp(f.z+Math.cos(A)*R,-this.H,this.H),d:p*.42,arm:.7,life:14,fx:m.x,fz:m.z})}
  if(b.k==='nova')this.shots.push({by:i,x:m.x+Math.sin(m.a)*2,z:m.z+Math.cos(m.a)*2,vx:Math.sin(m.a)*8,vz:Math.cos(m.a)*8,d:p*1.15,life:4,home:2.6,pl:2,k:b.w.k});
  if(b.k==='barrage')for(let q=0;q<11;q++){const A=m.a+(q-5)*.32;this.shots.push({by:i,x:m.x+Math.sin(A)*1.4,z:m.z+Math.cos(A)*1.4,vx:Math.sin(A)*(5+q%4*1.7),vz:Math.cos(A)*(5+q%4*1.7),d:p*1.25/11,life:2.6,home:3.4,k:b.w.k})}
  this.e('big',{i,n:b.n,k:b.k,id:b.w&&b.w.d.id,w:b.w&&b.w.k});return true}
 blow(q){if(!q.on)return;q.on=0;this.hype+=8;this.e('blow',{x:q.x,z:q.z});for(const m of this.m){const d=Math.hypot(m.x-q.x,m.z-q.z);if(d<4.2&&!m.fall){m.hazHit++;m.burn=2;this.hurt(m,null,52*(1-d/7),{knock:14,from:q,flip:.45,pierce:.2})}}}
 topple(m,src){if(m.flipCd>0||m.brace>0||m.leap||m.dead)return;m.flip=2.2+(m.hp.legs>0?0:.7);m.flipCd=9;m.charge=0;m.storm=0;m.beam=null;this.hype+=10;this.e('flip',{i:m.i})}
 hurt(m,src,dmg,o={}){if(m.dead||this.over||m.leap)return;const f=this.foe(m);
  if(src&&m.brace>3.7&&m.perf&&dmg>20&&!o.back){m.perf=0;m.cmds++;m.used--;m.sup=Math.min(100,m.sup+15);src.stun=Math.max(src.stun,1);this.hype+=12;this.e('perfect',{i:m.i});return}
  if(m.flip>0)dmg*=1.2;
  if(src&&m.brace>0)dmg*=.35;
  if(src){const sh=m.w.find(w=>w.d.kind==='shield'&&m.hp[w.k]>0);
   if(sh&&Math.abs(wrap(Math.atan2(src.x-m.x,src.z-m.z)-m.a))<1.1){const s=dmg*.5;dmg-=s;this.dmgPart(m,sh.k,s*.8,src);this.e('block',{i:m.i})}}
  const st=m.st,red=o.far&&st.far?st.far:st.red;dmg*=1-red*(1-(o.pierce||0));
  if(o.melee&&src){const sp=part(m.spec,'arm').spike;if(sp&&!o.back)this.hurt(src,m,dmg*sp,{back:1})}
  let k=o.part;if(!k){const r=Math.random(),A=['wl','wr'].filter(q=>m.hp[q]>0);
   if(src&&src.aim>0&&r<.75&&A.length&&!o.grab){k=A.sort((p,q)=>dpsOf(m.spec,q)-dpsOf(m.spec,p))[0]}
   else k=o.grab&&m.hp.legs>0&&r<.45?'legs':r<.54?'hull':r<.84&&A.length?A[Math.floor(Math.random()*A.length)]:m.hp.legs>0&&r>.8?'legs':'hull'}
  this.dmgPart(m,k,dmg,src,o);
  if(o.flip&&Math.random()<o.flip*(.55+.45*part(m.spec,'legs').grip))this.topple(m,src);
  const S=src||o.from;if(o.knock&&S&&m.brace<=0){const g=part(m.spec,'legs').grip*o.knock*(m.hp.legs>0?1:1.2)*(this.ar.float||1),dx=m.x-S.x,dz=m.z-S.z,l=Math.hypot(dx,dz)||1;m.kx+=dx/l*g;m.kz+=dz/l*g;m.flew=src?1.2:0}
  if(o.stun)m.stun=Math.max(m.stun,o.stun)}
 dmgPart(m,k,d,src,o={}){const h=m.hp[k];let real=Math.min(h,d);m.hp[k]-=real;
  if(k!=='hull'){if(h>0&&m.hp[k]<=0){this.hype+=8;if(src)src.broke++;this.e(k==='legs'?'legs':'arm',{i:m.i,k})}const ov=(d-real)*.6;if(ov>0){real+=Math.min(m.hp.hull,ov);m.hp.hull-=ov}}
  const fr=real/m.mx.hull,sg=(q,v)=>q.sup=Math.min(100,q.sup+v*(q.bigs?.6:1));if(src)sg(src,fr*105);sg(m,fr*70);
  if(src)src.dealt+=real;else this.foe(m).dealt+=real*.5;
  this.hype+=real*.017;this.e('hit',{i:m.i,k,d:real,big:real>30,soft:!!o.soft,haz:!src});
  if(m.hp.hull<=0&&!m.dead){m.hp.hull=0;m.dead=true;this.end(1-m.i,'ko')}}
 end(w,why){if(this.over)return;this.over={w,why,t:this.t};this.hype=Math.min(100,this.hype);this.e('end',{w,why})}
 want(m){const W=m.w.filter(w=>m.hp[w.k]>0&&w.d.kind!=='shield');if(!W.length)return 2.3;
  const pf=w=>w.d.kind==='melee'?w.d.rng-.95:w.d.rng*(w.d.kind==='flame'||w.d.kind==='arc'?.7:.62);
  const p=m.spec.plan||'auto';if(p==='close')return Math.min(...W.map(pf));if(p==='far')return Math.max(...W.map(pf));
  return pf(W.sort((a,b)=>b.d.dmg*(b.d.n4||1)/b.d.cd-a.d.dmg*(a.d.n4||1)/a.d.cd)[0])}
 step(dt){if(this.over){this.shots.length=0;for(const m of this.m)if(m.fall)m.fall+=dt;return}
  this.t+=dt;this.hype=clamp(this.hype-dt*.8,0,100);if(this.trapT>0)this.trapT-=dt;
  if(this.ar.pit){const was=this.pit;if(this.t>32||this.trapT>0||this.pit>=1)this.pit=Math.min(1,this.pit+dt/1.4);if(!was&&this.pit)this.e('pit',{})}
  for(const h of this.haz){const c=(this.t+h.o)%10;const on=this.trapT>0||c>7;h.warn=c>5.8&&!on;if(on&&!h.on)this.e('haz',{k:h.k});h.on=on;h.tick-=dt;
   if(on&&h.tick<=0)for(const m of this.m)if(!m.hover||h.k==='flame')if(Math.hypot(m.x-h.x,m.z-h.z)<2.1){h.tick=.4;m.hazHit++;this.hurt(m,null,h.k==='saw'?19:13,{part:h.k==='saw'&&m.hp.legs>0&&Math.random()<.6?'legs':'hull',pierce:h.k==='flame'?.8:.2});if(h.k==='flame')m.burn=1.5}}
  if(this.drops.length&&this.t>this.drops[0]){this.drops.shift();let x,z,n=0;do{x=(Math.random()-.5)*1.4*this.H;z=(Math.random()-.5)*1.4*this.H}while(n++<40&&(Math.hypot(x,z)<4||this.haz.some(h=>Math.hypot(h.x-x,h.z-z)<3)||this.house&&Math.hypot(this.ar.house[0]-x,this.ar.house[1]-z)<ZONE+1));this.crate={x,z,y:13,life:16,k:pick(['fix','zap','star'])};this.e('drop',{k:this.crate.k})}
  const C=this.crate;if(C){if(C.y>0)C.y=Math.max(0,C.y-dt*7);else{C.life-=dt;for(const m of this.m)if(!m.flip&&!m.fall&&this.crate&&Math.hypot(m.x-C.x,m.z-C.z)<1.8){this.crate=null;this.hype+=5;if(C.k==='fix'){m.hp.hull=Math.min(m.mx.hull,m.hp.hull+m.mx.hull*.12);for(const k of['wl','wr','legs'])if(m.hp[k]>0)m.hp[k]=Math.min(m.mx[k],m.hp[k]+m.mx[k]*.3)}if(C.k==='zap'){m.en=m.st.en;m.over=Math.max(m.over,4)}if(C.k==='star')m.sup=Math.min(100,m.sup+40);this.e('got',{i:m.i,k:C.k})}if(C.life<=0)this.crate=null}}
  const H=this.house;if(H){H.cd-=dt;const[hx,hz]=this.ar.house;let tg=null,bd=99;if(H.hunt!==null){if(this.trapT>0)tg=this.m[H.hunt];else H.hunt=null}
   if(!tg)for(const m of this.m){const d=Math.hypot(m.x-hx,m.z-hz);if(d<ZONE&&d<bd&&!m.leap){bd=d;tg=m}}
   const gx=tg?tg.x:hx,gz=tg?tg.z:hz,d=Math.hypot(gx-H.x,gz-H.z);H.mv=0;if(d>(tg?2.3:.3)){const v=(H.hunt!==null?4.6:3)*dt;H.x+=(gx-H.x)/d*v;H.z+=(gz-H.z)/d*v;H.mv=1;if(this.ar.pit&&this.pit>0){const q=Math.hypot(H.x,H.z);if(q<PITR+1.3){H.x*=(PITR+1.3)/q;H.z*=(PITR+1.3)/q}}}
   H.a=wrap(H.a+clamp(wrap((tg?Math.atan2(gx-H.x,gz-H.z):Math.atan2(-hx,-hz))-H.a),-4*dt,4*dt));
   for(const m of this.m){const q=Math.hypot(m.x-H.x,m.z-H.z)||.1;if(m.leap||m.fall)continue;if(m===tg&&q<2.9&&H.cd<=0){H.cd=2.1;m.hazHit++;this.e('house',{i:m.i});this.hurt(m,null,36,{knock:13,from:H,flip:.3});if(this.over)return}if(q<2.3){m.x+=(m.x-H.x)/q*(2.3-q);m.z+=(m.z-H.z)/q*(2.3-q)}}}
  for(const q of this.drums)if(q.on)for(const m of this.m){const d=Math.hypot(m.x-q.x,m.z-q.z);if(d<1.9&&!m.leap){if(Math.hypot(m.kx,m.kz)>4.5||m.charge>0)this.blow(q);else{m.x+=(m.x-q.x)/(d||1)*(1.9-d);m.z+=(m.z-q.z)/(d||1)*(1.9-d)}}}
  if(this.over)return;
  for(const n of this.mines){n.arm-=dt;n.life-=dt;const f=this.m[1-n.by];if(n.arm<=0&&n.life>0&&!f.leap&&!f.fall&&Math.hypot(f.x-n.x,f.z-n.z)<2){n.life=0;this.e('boom',{x:n.x,z:n.z,r:1,pl:1});this.hurt(f,this.m[n.by],n.d,{knock:8,flip:.24,pierce:.1});if(this.over)return}}
  this.mines=this.mines.filter(n=>n.life>0);
  for(const m of this.m)this.mech(m,dt);if(this.over)return;
  const[a,b]=this.m,dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01;
  if(d<2.5&&!a.leap&&!b.leap){const p=(2.5-d)/2,ga=part(a.spec,'legs').grip,gb=part(b.spec,'legs').grip,ra=ga/(ga+gb)*2;a.x-=dx/d*p*ra;a.z-=dz/d*p*ra;b.x+=dx/d*p*(2-ra);b.z+=dz/d*p*(2-ra)}
  for(const m of this.m){const f=this.foe(m);if(m.charge>0&&d<2.9){m.charge=0;this.hurt(f,m,26+m.st.wt*.45,{melee:1,knock:15,stun:.6,flip:.4});this.e('ram',{i:m.i})}
   for(const ax of['x','z'])if(Math.abs(m[ax])>this.H){m[ax]=Math.sign(m[ax])*this.H;const k='k'+ax;if(Math.abs(m[k])>7){this.hurt(m,null,Math.abs(m[k])*1.5,{});this.e('wall',{i:m.i});}m[k]*=-.3}
   if(this.pit>=1&&!m.hover&&!m.leap&&!m.fall&&Math.hypot(m.x,m.z)<PITR-.35){m.fall=.01;m.dead=true;this.end(1-m.i,'pit')}}
  for(const s of this.shots){s.life-=dt;const f=this.m[1-s.by];if(s.home){const A=Math.atan2(f.x-s.x,f.z-s.z),c=Math.atan2(s.vx,s.vz),n=c+clamp(wrap(A-c),-s.home*dt,s.home*dt),v=Math.min(s.pl?11:20,Math.hypot(s.vx,s.vz)+14*dt);s.vx=Math.sin(n)*v;s.vz=Math.cos(n)*v}
   s.x+=s.vx*dt;s.z+=s.vz*dt;if(!f.leap&&Math.hypot(s.x-f.x,s.z-f.z)<(s.pl?1.6:1.25)){s.life=0;this.hurt(f,this.m[s.by],s.d,{far:1,soft:!s.home&&!s.pl,knock:s.pl?6*s.pl:s.home?1.5:0,pierce:s.pl?.35:0,flip:s.pl>1?1.2:0});this.e('boom',{x:s.x,z:s.z,r:!!s.home,pl:s.pl})}
   for(const q of this.drums)if(q.on&&Math.hypot(s.x-q.x,s.z-q.z)<1){s.life=0;this.blow(q)}
   if(this.over)break;if(Math.abs(s.x)>this.H+1||Math.abs(s.z)>this.H+1)s.life=0}
  this.shots=this.shots.filter(s=>s.life>0);
  if(this.t>=this.max&&!this.over){const sc=m=>m.hp.hull/m.mx.hull*60+m.dealt/(a.dealt+b.dealt+1)*40;this.end(sc(a)>=sc(b)?0:1,'judges')}}
 mech(m,dt){const f=this.foe(m),st=m.st,B=m.brain;for(const k of['stun','over','brace','charge','aim','cc','ramT','flipCd','storm','grab'])if(m[k]>0)m[k]-=dt;
  if(m.burn>0){m.burn-=dt;m.bk-=dt;if(m.bk<=0){m.bk=.5;this.hurt(m,null,3.5,{part:'hull',pierce:1,soft:1})}}if(this.over)return;
  if(m.leap){const L=m.leap;L.t+=dt/.85;const k=clamp(L.t,0,1),A=Math.atan2(L.x-f.x,L.z-f.z),q=k*k*(3-2*k);m.x=clamp(L.x+(f.x+Math.sin(A)*2.2-L.x)*q,-this.H,this.H);m.z=clamp(L.z+(f.z+Math.cos(A)*2.2-L.z)*q,-this.H,this.H);m.vx=m.vz=m.kx=m.kz=0;m.a=Math.atan2(f.x-m.x,f.z-m.z);
   if(L.t>=1){m.leap=null;this.e('slam',{i:m.i});this.hurt(f,m,L.p,{melee:1,knock:12,flip:1.8,pierce:.35,back:1})}return}
  if(m.flip>0){m.flip-=dt;m.x+=m.kx*dt;m.z+=m.kz*dt;const kd=Math.exp(-dt*2.4);m.kx*=kd;m.kz*=kd;m.vx=m.vz=0;m.en=Math.min(st.en,m.en+st.reg*dt);if(m.flip<=0){m.flip=0;this.e('up',{i:m.i})}return}
  if(m.beam){const B2=m.beam;B2.t+=dt;m.a=wrap(m.a+clamp(wrap(Math.atan2(f.x-m.x,f.z-m.z)-m.a),-5*dt,5*dt));m.vx*=.9;m.vz*=.9;if(B2.t>.7){B2.tick-=dt;if(B2.tick<=0){B2.tick=.1;this.e('beam',{i:m.i,k:B2.k,id:B2.id});this.hurt(f,m,B2.p/11,{far:1,pierce:.5,knock:1.2,part:Math.random()<.65?'hull':undefined})}}if(B2.t>1.8)m.beam=null;return}
  m.en=Math.min(st.en,m.en+st.reg*dt*(m.over>0?1.5:1));
  const dx=f.x-m.x,dz=f.z-m.z,d=Math.hypot(dx,dz)||.01,ux=dx/d,uz=dz/d;
  m.gadT-=dt;let dash=0;
  if(m.gad==='medic')m.hp.hull=Math.min(m.mx.hull,m.hp.hull+4.2*mul(m.spec,'gad')*dt);
  if(m.gadT<=0&&m.stun<=0){if(m.gad==='jets'){m.gadT=7/mul(m.spec,'gad');m.dash=.7;this.e('jets',{i:m.i})}else if(m.gad==='magnet'&&d>4){m.gadT=8/mul(m.spec,'gad');if(f.brace<=0){f.kx-=ux*13;f.kz-=uz*13}this.e('magnet',{i:m.i})}}
  if(m.dash>0){m.dash-=dt;dash=1}
  // steering
  let gx=0,gz=0;const want=this.want(m);m.strT-=dt;if(m.strT<=0){m.strT=1.5+Math.random()*2.5;if(Math.random()<.6)m.str*=-1}
  if(m.charge>0){gx=ux*2.7;gz=uz*2.7}
  else{const r=clamp((d-want)/1.4,-1,1),s=m.str*(.35+.4*B.move)*(want<3&&d<4?.55:1);gx=ux*r-uz*s;gz=uz*r+ux*s;
   if(r<0&&want>4){gx-=m.x/this.H*.9*Math.abs(m.x/this.H);gz-=m.z/this.H*.9*Math.abs(m.z/this.H)}
   const lim=this.H-1.8;if(Math.abs(m.x)>lim)gx-=Math.sign(m.x)*.7;if(Math.abs(m.z)>lim)gz-=Math.sign(m.z)*.7}
  const cr=this.crate;if(cr&&cr.y<3&&m.charge<=0){const q=Math.hypot(cr.x-m.x,cr.z-m.z),fq=Math.hypot(cr.x-f.x,cr.z-f.z);if(q<fq+2||m.hp.hull<m.mx.hull*.45){const w=.7+B.move;gx+=(cr.x-m.x)/q*w;gz+=(cr.z-m.z)/q*w}}
  const av=(x,z,R,w)=>{const ax=m.x-x,az=m.z-z,l=Math.hypot(ax,az)||.1;if(l<R){const q=(R-l)/R*w;gx+=ax/l*q-az/l*q*.5*m.str;gz+=az/l*q+ax/l*q*.5*m.str}};
  if(!m.hover&&this.ar.pit&&(this.pit>0||this.t>27))av(0,0,4.6,m.charge>0?2*B.wary:7*B.wary);
  if(m.charge<=0)for(const h of this.haz)if(h.on||h.warn)av(h.x,h.z,3.3,3*B.wary*B.wary);
  if(m.charge<=0){for(const q of this.drums)if(q.on)av(q.x,q.z,3,2*B.wary);for(const n of this.mines)if(n.by!==m.i)av(n.x,n.z,2.7,1.5*B.wary*B.wary)}
  if(this.house){const[hx,hz]=this.ar.house,H=this.house;if(m.charge<=0)av(hx,hz,ZONE+1.6,3.2*B.wary);if(H.hunt===m.i)av(H.x,H.z,5,3*B.wary)}
  const gl=Math.hypot(gx,gz),cap=m.charge>0?2.7:1;if(gl>cap){gx*=cap/gl;gz*=cap/gl}
  let sp=st.spd*1.1*(m.hp.legs>0?1:.42)*(m.brace>0?.35:1)*(m.grab>0?.25:1)*(dash?2.2:1);if(m.stun>0)sp=0;
  const ac=1-Math.exp(-dt*(m.stun>0?10:6));m.vx+=(gx*sp-m.vx)*ac;m.vz+=(gz*sp-m.vz)*ac;
  m.x+=(m.vx+m.kx)*dt;m.z+=(m.vz+m.kz)*dt;const kd=Math.exp(-dt*3.2);m.kx*=kd;m.kz*=kd;
  if(m.stun<=0){const ta=Math.atan2(dx,dz);m.a=wrap(m.a+clamp(wrap(ta-m.a),-4.5*dt,4.5*dt))}
  const off=Math.abs(wrap(Math.atan2(dx,dz)-m.a));
  // weapons
  const sto=m.storm>0,rate=sto?4.2:m.over>0?1.9:1,ec=sto?0:m.over>0?.55:1,gun=['wl','wr'].some(k=>m.hp[k]>0&&part(m.spec,k).kind!=='shield');
  if(!gun&&d<2.9&&m.ramT<=0&&m.stun<=0){m.ramT=1.1;this.hurt(f,m,17,{melee:1,knock:4});this.e('swing',{i:m.i,k:'body'})}
  for(const w of m.w){w.cd-=dt*rate;if(w.cd>0||m.hp[w.k]<=0||m.stun>0||w.d.kind==='shield')continue;const D=w.d;if(d>D.rng*(sto&&D.kind==='flame'?1.7:1)||off>.5||m.en<D.en*ec)continue;
   m.en-=D.en*ec;w.cd=D.cd*(.92+Math.random()*.16);let dm=D.dmg*w.m*(.88+Math.random()*.24);const aim=m.a+(Math.random()-.5)*(1-B.acc)*.62*(sto?.35:1);
   if(D.kind==='melee'){const hit=Math.random()<.72+.28*B.acc;this.e('swing',{i:m.i,k:w.k,id:D.id,hit});if(hit)this.hurt(f,m,dm*(B.close||1),{melee:1,knock:D.knock,stun:D.stun,soft:D.fast,flip:D.id==='flip'?.33:D.flip,pierce:D.pierce,grab:D.grab});if(hit&&D.grab&&f.brace<=0)f.grab=.7}
   else if(D.kind==='gun'){const tl=d/D.vel*B.acc,A=Math.atan2(dx+f.vx*tl,dz+f.vz*tl)+aim-m.a;this.shots.push({by:m.i,x:m.x+Math.sin(m.a)*1.6,z:m.z+Math.cos(m.a)*1.6,vx:Math.sin(A)*D.vel,vz:Math.cos(A)*D.vel,d:dm,life:1.2,k:w.k});this.e('shot',{i:m.i,k:w.k,id:D.id})}
   else if(D.kind==='plasma'){const tl=d/D.vel*B.acc,A=Math.atan2(dx+f.vx*tl,dz+f.vz*tl)+aim-m.a;this.shots.push({by:m.i,x:m.x+Math.sin(m.a)*1.8,z:m.z+Math.cos(m.a)*1.8,vx:Math.sin(A)*D.vel,vz:Math.cos(A)*D.vel,d:dm,life:1.9,pl:1,k:w.k});this.e('shot',{i:m.i,k:w.k,id:D.id})}
   else if(D.kind==='harp'){const hit=Math.random()<.55+.42*B.acc-f.brain.dodge*.5;this.e('harp',{i:m.i,k:w.k,hit});if(hit){this.hurt(f,m,dm,{far:1,pierce:.2});if(f.brace<=0&&!f.leap){const v=Math.min(17,d*2)*(.5+.5*part(f.spec,'legs').grip);f.kx-=ux*v;f.kz-=uz*v;f.stun=Math.max(f.stun,.35)}}}
   else if(D.kind==='mine'){if(this.mines.filter(n=>n.by===m.i).length<6){const L=clamp(d*.75,2.5,9),A=m.a+(Math.random()-.5)*.8;this.mines.push({by:m.i,x:clamp(m.x+Math.sin(A)*L+f.vx*.5,-this.H,this.H),z:clamp(m.z+Math.cos(A)*L+f.vz*.5,-this.H,this.H),d:dm,arm:.8,life:16,fx:m.x,fz:m.z});this.e('shot',{i:m.i,k:w.k,id:D.id})}else m.en+=D.en*ec}
   else if(D.kind==='rocket'){for(let q=0;q<4;q++){const A=m.a+(q-1.5)*.5;this.shots.push({by:m.i,x:m.x+Math.sin(A)*1.5,z:m.z+Math.cos(A)*1.5,vx:Math.sin(A)*D.vel*(.7+q*.1),vz:Math.cos(A)*D.vel*(.7+q*.1),d:dm,life:1.9,home:1.6+B.acc*1.5,k:w.k})}this.e('shot',{i:m.i,k:w.k,id:D.id})}
   else if(D.kind==='flame'){this.e('flame',{i:m.i,k:w.k});this.hurt(f,m,dm,{far:1,pierce:D.pierce,soft:1});if(Math.random()<.12)f.burn=1.5}
   else if(D.kind==='arc'){f.en=Math.max(0,f.en-D.drain*w.m);this.e('arc',{i:m.i,k:w.k});this.hurt(f,m,dm,{far:1,pierce:D.pierce})}
   else if(D.kind==='rail'){const miss=Math.random()<f.brain.dodge+(1-B.acc)*.45;this.e('rail',{i:m.i,k:w.k,miss});if(!miss)this.hurt(f,m,dm,{far:1,pierce:D.pierce,knock:D.knock})}
   if(this.over)return}
  // rival team giving its own orders
  if((m.i===1&&!this.o.human2)||this.o.auto){m.think-=dt;if(m.think<=0){m.think=1;if(m.sup>=100&&Math.random()<.45&&!f.leap&&f.brace<=0)this.big(m.i);if(m.cmds>0&&m.cc<=0){const h=m.hp.hull/m.mx.hull,near=d<want+1.5;let c=null;
    if(h<.42)c='patch';else if(this.pit>=1&&Math.hypot(f.x,f.z)<4&&!f.hover)c='charge';else if(want<3.5&&d>6)c='charge';else if(near&&m.en>st.en*.4&&Math.random()<.35)c='over';else if(f.over>0&&near)c='brace';else if(Math.random()<.06)c='aim';else if(this.haz.some(q=>Math.hypot(f.x-q.x,f.z-q.z)<2)&&Math.random()<.6)c='trap';
    if(c&&this.t>5&&Math.random()<.45)this.cmd(m.i,c)}}}}
}
// ===== LEAGUE =====
const sp=(name,col,c2,legs,body,wl,wr,arm,re,brain,gad,L=1,plan='auto')=>({name,col,c2,legs,body,wl,wr,arm,re,brain,gad,plan,lv:Object.fromEntries(SLOTS.map(([k])=>[k,L]))});
const DIVS=[
{n:'Scrapyard League',purse:260,ar:'yard',r:[
 {id:'a1',by:'Two paint tins and a dream',q:'I found most of this in a skip!',s:Object.assign(sp('Tin Lizzie','#e8b04a','#6b4a2b','strider','pod','pea','pea','none','coal','toaster','nogad'),{hm:0.62})},
 {id:'a2',by:'Used to be a washing machine',q:'It still does a cold rinse.',s:Object.assign(sp('Spin Cycle','#dfe7ea','#3a78b8','strider','pod','saw','pea','none','coal','toaster','nogad'),{hm:0.72})},
 {id:'a3',by:'Farm machinery gone wrong',q:'Mind your toes, it reverses.',s:Object.assign(sp('Muck Spreader','#5d8c3a','#d9c23c','treads','pod','fist','fist','none','coal','toaster','nogad'),{hm:0.8})},
 {id:'a4',champ:1,by:'Yard champion, three years running',q:'Nobody leaves my yard in one piece.',s:Object.assign(sp('Big Doreen','#8a3fa0','#f0c43a','treads','crate','saw','fist','steel','diesel','brawl','nogad'),{hm:0.85})}]},
{n:'Dockside League',purse:480,ar:'dock',r:[
 {id:'b1',by:'Smells faintly of fish',q:'Snip snip, landlubber.',s:Object.assign(sp('Captain Claw','#d4553a','#f3e3c8','spider','crate','claw','pea','steel','diesel','brawl','nogad'),{hm:0.9})},
 {id:'b2',by:'Built from one hundred alarm clocks',q:'Wakey wakey!',s:sp('Rude Awakening','#f2f0e6','#d23f6e','strider','barrel','cannon','pea','steel','diesel','sharp','antenna')},
 {id:'b3',by:'Will not stop humming',q:'You will be asleep by the second verse.',s:sp('Lullaby','#6aa7c9','#2d3e63','treads','crate','shield','hammer','none','diesel','brawl','nogad')},
 {id:'b4',champ:1,by:'Dockside champion',q:'The pit is very deep. I have checked.',s:sp('The Undertow','#1f6f78','#f07c4a','treads','barrel','harp','flip','steel','turbo','fox','magnet')}]},
{n:'Forge League',purse:900,ar:'forge',r:[
 {id:'c1',by:'Banned from two bakeries',q:'How do you like your toast?',s:sp('Burnt Offering','#f07a1c','#3a2a26','spider','wedge','flame','saw','spike','turbo','brawl','jets',1)},
 {id:'c2',by:'Hums at exactly fifty hertz',q:'This may tingle.',s:sp('Aunt Static','#3d56c9','#e9e36a','hover','barrel','tesla','pea','none','turbo','sharp','nogad',1)},
 {id:'c3',by:'A garden shed that got angry',q:'Pull!',s:sp('Shed of Doom','#7a5a3c','#c9d8b8','titan','crate','rocket','mine','steel','turbo','brawl','nogad',1)},
 {id:'c4',champ:1,by:'Forge champion',q:'I was hammered into shape. Your turn.',s:sp('Old Ironsides','#4a4f57','#e0452c','titan','fort','hammer','flame','steel','turbo','brawl','medic',1)}]},
{n:'World Dome',purse:1700,ar:'dome',r:[
 {id:'d1',by:'Polishes itself between rounds',q:'Take a good look at yourself.',s:sp('Vanity','#e9eef0','#e26aa0','hover','pod','cannon','pea','mirror','star','fox','jets',2)},
 {id:'d2',by:'Never been seen to move first',q:'...',s:sp('The Librarian','#2f5d46','#e6d7b0','spider','wedge','rail','pea','mirror','star','sharp','antenna',2,'far')},
 {id:'d3',by:'Eats other robots for charge',q:'Is that an engine I can smell?',s:sp('Gobblewock','#7fb83a','#5a2a7a','spider','wedge','claw','drill','spike','star','brawl','magnet',2,'close')},
 {id:'d4',champ:1,by:'World champion. Undefeated.',q:'Do your best. It will not take long.',s:sp('Her Majesty','#c79a2e','#7a1230','titan','fort','spin','rocket','cera','star','fox','medic',2)}]},
{n:'Moon League',purse:2600,ar:'moon',r:[
 {id:'e1',by:'Won a ticket in a cereal packet',q:'One small step, one very big thump.',s:sp('Major Tumble','#f1e9da','#e2701f','hover','barrel','plasma','pea','steel','star','sharp','jets',3)},
 {id:'e2',by:'Dug its own way here',q:'I have a hole with your name on it.',s:sp('Moonmole','#8a6b4f','#efb02f','treads','wedge','drill','mine','spike','star','brawl','magnet',3)},
 {id:'e3',by:'Two robots in a trench coat',q:'We are definitely one robot.',s:sp('Mister Normal','#3b3a40','#d23c28','titan','crate','harp','spin','mirror','star','fox','antenna',3)},
 {id:'e4',champ:1,by:'Has never once been switched off',q:'Your bolts will look nice in my crown.',s:sp('Emperor Zero','#4b2a7a','#58d6c8','titan','fort','plasma','spin','cera','star','fox','medic',3)}]}];
const PATS=['plain','stripes','checks','spots','camo','hazard'];
{const P={a2:'checks',a4:'spots',b1:'stripes',b2:'checks',b4:'camo',c1:'hazard',c3:'stripes',d1:'spots',d3:'camo',d4:'checks',e1:'hazard',e2:'hazard',e4:'stripes'};for(const d of DIVS)for(const q of d.r)q.s.pat=P[q.id]||'plain'}
function valueOf(spec){return SLOTS.reduce((s,[k])=>{const p=part(spec,k),l=lvOf(spec,k);return s+p.cost*(1+(l>1?.6:0)+(l>2?1:0))},0)}
const NA=['Rusty','Captain','Mega','Sir','Doctor','Turbo','Wobbly','Grumpy','Professor','Tiny'],NB=['Crumpet','Bolts','Thunderpants','Sprocket','Clank','Biscuit','Noggin','Rumble','Gasket','Pickle'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function randomRival(budget){let best=null;const cols=['#d4553a','#3d56c9','#5d8c3a','#e8b04a','#8a3fa0','#dfe7ea','#1f6f78','#f07a1c'];
 for(let i=0;i<260;i++){const s=sp(pick(NA)+' '+pick(NB),pick(cols),pick(cols),...['legs','body','wpn','wpn','arm','re','brain','gad'].map(k=>pick(PARTS[k]).id),budget>9000?2:1);s.pat=pick(PATS);
  if(weight(s)>capOf(s)||dpsOf(s,'wl')+dpsOf(s,'wr')<20||drawOf(s)>part(s,'re').reg*1.7+4)continue;const v=valueOf(s);if(v>budget*1.05+150)continue;if(!best||v>valueOf(best))best=s}
 return best||DIVS[0].r[0].s}
