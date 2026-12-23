// ===== MECH MODELS =====
const $=q=>document.querySelector(q),T=window.THREE;
if(!T){$('#panel').innerHTML='<h2>The 3D engine did not load</h2><p>Check your connection, then reload this page.</p>';throw new Error('three missing')}
const LC=c=>new T.Color(c).convertSRGBToLinear();
const mats={},M=(c,o={})=>{const k=c+JSON.stringify(o);if(mats[k])return mats[k];const m=new T.MeshStandardMaterial({roughness:.5,metalness:.1,...o,color:LC(c)});if(o.emissive)m.emissive=LC(o.emissive);return mats[k]=m};
const IRON=()=>M('#43403f',{metalness:.25}),STEEL=()=>M('#aeb2b3',{metalness:.25,roughness:.38}),DARK=()=>M('#241f1f'),GLOW=c=>M(c,{emissive:c,emissiveIntensity:.9});
const geo={},G=(k,f)=>geo[k]||(geo[k]=f());
const add=(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
function bx(w,h,d,b=.06){return G(['b',w,h,d,b].join(),()=>{const s=new T.Shape(),x=w/2-b,y=h/2-b;s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2});g.translate(0,0,-(d-2*b)/2);return g})}
const cy=(a,b,h,n=20)=>G(['c',a,b,h,n].join(),()=>new T.CylinderGeometry(a,b,h,n)),sph=(r)=>G('s'+r,()=>new T.SphereGeometry(r,24,16)),con=(r,h,n=12)=>G(['k',r,h,n].join(),()=>new T.ConeGeometry(r,h,n)),tor=(r,t)=>G(['t',r,t].join(),()=>new T.TorusGeometry(r,t,8,24));
const PI=Math.PI;
function buildLegs(id,c,c2){const g=new T.Group(),P=M(c),A=M(c2),I=IRON(),S=STEEL();let y=1.5,anim;
 if(id==='strider'||id==='titan'){const k=id==='titan'?1.75:1;y=id==='titan'?1.75:1.55;add(g,bx(.9*(.7+k*.3),.34,.6),I,0,y-.12,0);
  const L=[1,-1].map(s=>{const h=new T.Group();h.position.set(s*(id==='titan'?.72:.5),y-.15,0);g.add(h);add(h,sph(.2*k),S);add(h,bx(.24*k,.72,.3*k),P,0,-.36,.1,.35);const n=new T.Group();n.position.set(0,-.68,-.06);h.add(n);add(n,cy(.13*k,.13*k,.3*k),S,0,0,0,0,0,PI/2);add(n,bx(.2*k,.7,.22*k),I,0,-.3,.08,-.3);
   add(n,bx(.42*k,.18,.72*(id==='titan'?1.25:1)),P,0,-.7,.24);add(n,bx(.44*k,.1,.2),A,0,-.7,.24+.33*(id==='titan'?1.25:1));if(id==='titan')add(h,bx(.52,.5,.2),A,0,-.4,.34,.3);return{h,n}});
  anim=(t,v)=>{L.forEach(({h,n},i)=>{const q=Math.sin(t*(id==='titan'?6:9)+i*PI);h.rotation.x=q*.55*v;n.rotation.x=Math.max(0,-q)*.7*v});return Math.abs(Math.sin(t*(id==='titan'?6:9)))*.09*v}}
 else if(id==='treads'){y=1.05;add(g,bx(1.1,.4,1.3),I,0,.72,0);const W=[];for(const s of[1,-1]){add(g,bx(.5,.7,2.1,.2),DARK(),s*.82,.42,0);add(g,bx(.56,.16,1.7),P,s*.82,.84,0);for(let i=0;i<4;i++)W.push(add(g,cy(.24,.24,.56,8),i%3?S:A,s*.82,.36,-.72+i*.48,0,0,PI/2));for(let i=0;i<9;i++)add(g,bx(.54,.05,.08,.02),I,s*.82,.79,-.85+i*.21)}
  anim=(t,v)=>{W.forEach(w=>w.rotation.x=t*7*v);return Math.sin(t*31)*.012*v}}
 else if(id==='spider'){y=1.3;add(g,cy(.6,.72,.36,8),I,0,1.12,0);const L=[];for(let i=0;i<4;i++){const h=new T.Group(),a=PI/4+i*PI/2;h.position.set(Math.sin(a)*.5,1.12,Math.cos(a)*.5);h.rotation.y=a;g.add(h);const q=new T.Group();h.add(q);add(q,sph(.18),S);add(q,bx(.2,.2,.95),P,0,.2,.45,-.42);add(q,sph(.15),A,0,.4,.88);add(q,cy(.13,.05,1.5,8),I,0,-.32,1.12,-.33);L.push(q)}
  anim=(t,v)=>{L.forEach((q,i)=>{const s=Math.sin(t*13+(i%2)*PI);q.rotation.x=-Math.max(0,s)*.3*v;q.rotation.y=Math.cos(t*13+(i%2)*PI)*.3*v});return Math.sin(t*13)*.03*v}}
 else{y=1.05;add(g,cy(.8,1.15,.34),DARK(),0,.5,0);add(g,cy(.95,.85,.24),P,0,.78,0);add(g,tor(.98,.07),GLOW('#8fd8ff'),0,.36,0,PI/2);for(const s of[1,-1]){add(g,cy(.26,.2,.5,12),A,s*.7,.85,-.7,-.4);add(g,cy(.2,.2,.05,12),GLOW('#8fd8ff'),s*.7,.62,-.82,-.4)}
  anim=t=>Math.sin(t*3.2)*.09+.1}
 return{g,y,anim}}
function eyes(p,y,z,r,w,c='#fff7dc'){const E=[];for(const s of[1,-1]){add(p,cy(r*1.35,r*1.35,.12),DARK(),s*w,y,z,PI/2);E.push(add(p,sph(r),GLOW(c),s*w,y,z+.03));E[E.length-1].scale.z=.5}return E}
function buildBody(id,c,c2){const g=new T.Group(),P=M(c),A=M(c2),I=IRON(),S=STEEL();let w=.95,top=1.3,back=-.75,E;
 if(id==='pod'){add(g,sph(.82),P,0,.72,0);add(g,tor(.83,.06),A,0,.62,0,PI/2);add(g,cy(.5,.5,.1),I,0,1.48,0);E=eyes(g,.86,.72,.17,.27);add(g,bx(.5,.09,.1,.03),DARK(),0,.42,.76,.3);w=.86;top=1.53}
 else if(id==='crate'){add(g,bx(1.75,1.35,1.35,.09),P,0,.72,0);add(g,bx(1.82,.2,1.42),A,0,.28,0);for(const s of[1,-1])for(const y of[.55,1.2])add(g,sph(.06),S,s*.74,y,.68);add(g,bx(1.2,.42,.1),DARK(),0,.93,.66);E=eyes(g,.93,.7,.14,.3);for(let i=0;i<4;i++)add(g,bx(.12,.14,.06,.02),S,-.27+i*.18,.55,.69);w=1.0;top=1.42}
 else if(id==='barrel'){add(g,cy(.8,.8,1.5),P,0,.78,0);for(const y of[.2,.78,1.36])add(g,tor(.81,.06),A,0,y,0,PI/2);add(g,cy(.45,.8,.24),I,0,1.62,0);add(g,cy(.13,.16,.55),I,.36,1.95,-.25);add(g,cy(.2,.15,.12),A,.36,2.22,-.25);E=eyes(g,1.05,.76,.15,.26);add(g,cy(.17,.17,.08),S,0,.5,.79,PI/2);w=.88;top=1.74;back=-.8}
 else if(id==='wedge'){const s=G('wedge',()=>{const q=new T.Shape();q.moveTo(-.8,.05);q.lineTo(1.15,.22);q.lineTo(1.2,.42);q.lineTo(.1,1.25);q.lineTo(-.85,1.1);q.closePath();const e=new T.ExtrudeGeometry(q,{depth:1.4,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});e.translate(0,0,-.7);e.rotateY(-PI/2);return e});add(g,s,P);add(g,bx(.3,.06,1.45),A,0,.98,.6,.65);for(const q of[1,-1])add(g,bx(.08,.75,.7),A,q*.62,1.4,-.55,-.45);E=eyes(g,.78,1.0,.15,.42,'#ffe9a8');E.forEach(e=>e.scale.y=.6);w=.95;top=1.28;back=-.9}
 else{add(g,bx(2.05,1.5,1.6,.1),P,0,.8,0);add(g,bx(2.2,.26,1.75),A,0,.2,0);add(g,bx(2.2,.22,1.75),I,0,1.58,0);for(const x of[-.88,0,.88])for(const z of[-.66,.66])if(x||z>0)add(g,bx(.4,.36,.36),P,x,1.84,z);add(g,bx(1.1,.32,.12),DARK(),0,1.12,.8);E=eyes(g,1.12,.84,.13,.28,'#ffd0b0');for(let i=0;i<5;i++)add(g,bx(.07,.5,.07,.02),S,-.34+i*.17,.62,.84);w=1.15;top=1.72;back=-.9}
 return{g,w,top,back,E}}
function buildWpn(id,c,c2,s){const g=new T.Group(),P=M(c),A=M(c2),I=IRON(),S=STEEL(),D=DARK();let kind='gun',spin=null,tip=1.4;
 add(g,sph(.27),I);add(g,sph(.3),P,s*.06,.08,0).scale.set(1,.8,1);
 if(id!=='hammer'&&id!=='flip')add(g,bx(.26,.26,.6),P,s*.12,-.08,.3);
 const x=s*.14;
 if(id==='fist'){kind='punch';add(g,cy(.1,.1,.5,10),S,x,-.08,.75,PI/2);for(let i=0;i<4;i++)add(g,tor(.13,.03),I,x,-.08,.6+i*.1);add(g,bx(.52,.48,.5,.14),A,x,-.08,1.18);add(g,bx(.16,.2,.3,.06),A,x-s*.28,-.02,1.12)}
 if(id==='pea'){add(g,cy(.09,.09,.95,12),S,x,-.05,.95,PI/2);add(g,cy(.13,.11,.16,12),A,x,-.05,1.42,PI/2);add(g,sph(.2),A,x,.16,.55)}
 if(id==='saw'){kind='spin';add(g,bx(.16,.16,.7),I,x,-.08,.75);spin=new T.Group();spin.position.set(x,-.08,1.2);g.add(spin);add(spin,cy(.52,.52,.06,24),S,0,0,0,0,0,PI/2);for(let i=0;i<12;i++){const a=i/12*PI*2;add(spin,con(.09,.2,4),S,0,Math.cos(a)*.55,Math.sin(a)*.55,a+.5)}add(spin,cy(.17,.17,.14,12),A,0,0,0,0,0,PI/2);add(g,bx(.2,.18,.8),A,x,.42,1.02,-.15);tip=1.6}
 if(id==='flip'){kind='flip';add(g,bx(.3,.22,1.0),I,x,-.42,.5);add(g,bx(.85,.1,.75),A,x,-.55,1.2,.16);add(g,bx(.85,.05,.25,.02),S,x,-.62,1.62,.2);for(const q of[-.3,.3])add(g,bx(.1,.16,.8),P,x+q,-.46,1.05,.1)}
 if(id==='cannon'){add(g,bx(.42,.42,.7),A,x,-.05,.62);for(let i=0;i<3;i++){const a=i/3*PI*2;add(g,cy(.075,.075,1.0,10),I,x+Math.cos(a)*.13,-.05+Math.sin(a)*.13,1.3,PI/2)}add(g,cy(.24,.24,.1,14),S,x,-.05,1.55,PI/2);add(g,cy(.24,.24,.3,14),P,x+s*.3,-.12,.55,0,0,PI/2);tip=1.9}
 if(id==='shield'){kind='none';add(g,bx(1.15,1.75,.14,.06),P,x-s*.1,-.1,1.0);add(g,bx(.85,1.4,.1),A,x-s*.1,-.1,1.08);add(g,sph(.2),S,x-s*.1,-.1,1.12);for(const q of[-.42,.42])for(const y of[-.8,.6])add(g,sph(.06),S,x-s*.1+q,y,1.1)}
 if(id==='hammer'){kind='smash';add(g,bx(.2,.2,1.35),I,x,.02,.7);add(g,bx(.55,1.0,.52,.1),S,x,.02,1.5);for(const y of[-.42,.46])add(g,bx(.62,.14,.6),A,x,y,1.5)}
 if(id==='flame'){kind='flame';add(g,cy(.2,.2,.75,14),A,x+s*.28,.1,.1,PI/2);add(g,cy(.2,.2,.75,14),A,x+s*.28,.1,.1,PI/2);add(g,cy(.1,.1,.9,12),I,x,-.08,.95,PI/2);add(g,cy(.24,.12,.3,14),S,x,-.08,1.45,PI/2);add(g,sph(.09),GLOW('#ffb03a'),x,-.08,1.62);tip=1.7}
 if(id==='tesla'){add(g,cy(.11,.18,.9,12),I,x,-.05,.9,PI/2);for(let i=0;i<4;i++)add(g,tor(.24-i*.025,.045),M('#c9762f',{metalness:.5}),x,-.05,.65+i*.17);add(g,sph(.24),GLOW('#9adfff'),x,-.05,1.45)}
 if(id==='rocket'){add(g,bx(.75,.7,.85,.08),P,x+s*.1,.25,.45);add(g,bx(.79,.12,.9),A,x+s*.1,.63,.45);for(const q of[-.18,.18])for(const y of[-.16,.16]){add(g,cy(.13,.13,.06,14),D,x+s*.1+q,.22+y,.88,PI/2);add(g,con(.1,.2),GLOW('#ff6a3c'),x+s*.1+q,.22+y,.92,PI/2)}tip=1}
 if(id==='rail'){for(const q of[-.11,.11])add(g,bx(.09,.26,2.0,.03),S,x+q,-.05,1.3);for(let i=0;i<4;i++)add(g,bx(.36,.38,.12),i%2?A:I,x,-.05,.6+i*.42);add(g,bx(.06,.08,1.8,.02),GLOW('#c0f0ff'),x,-.05,1.3);tip=2.3}
 return{g,kind,spin,tip,x}}
function buildMech(sp){const o=new T.Group(),c=sp.col,c2=sp.col2||sp.c2,I=IRON(),S=STEEL(),A=M(c2);const L=buildLegs(sp.legs,c,c2),B=buildBody(sp.body,c,c2);o.add(L.g);const up=new T.Group();up.position.y=L.y;o.add(up);up.add(B.g);
 const arms={};for(const[k,s]of[['wl',1],['wr',-1]]){const w=buildWpn(sp[k],c,c2,s);w.g.position.set(s*(B.w+.16),sp.body==='wedge'?.6:.85,.05);up.add(w.g);arms[k]=w}
 // engine on the back
 const e=new T.Group();e.position.set(0,.75,B.back);up.add(e);const r=sp.re;
 if(r==='coal'){add(e,bx(.6,.55,.35),I);add(e,cy(.1,.12,.7,10),I,.15,.5,-.05)}
 if(r==='diesel'){add(e,bx(.85,.6,.4),I);for(const q of[-.28,.28])add(e,cy(.08,.08,.95,10),S,q,.5,-.1)}
 if(r==='turbo'){add(e,cy(.42,.36,.5),S,0,.1,-.12,PI/2);add(e,cy(.3,.3,.52),GLOW('#ff9a3c'),0,.1,-.14,PI/2);add(e,tor(.42,.06),A,0,.1,-.38)}
 if(r==='star'){add(e,bx(.75,.75,.3),I);add(e,sph(.34),GLOW('#c9f7ff'),0,.05,-.18);add(e,tor(.42,.05),S,0,.05,-.18)}
 // armour
 if(sp.arm!=='none'){const mt=sp.arm==='mirror'?M('#dfeaf0',{metalness:.9,roughness:.12,emissive:'#6f8791',emissiveIntensity:.35}):sp.arm==='cera'?M('#2f8f73'):sp.arm==='spike'?I:S;
  for(const s of[1,-1]){const p=new T.Group();p.position.set(s*(B.w+.14),sp.body==='wedge'?.92:1.2,.02);p.rotation.z=-s*.28;up.add(p);add(p,bx(.6,.14,.78),mt);
   if(sp.arm==='spike')for(const z of[-.24,.24])add(p,con(.1,.38,8),S,s*.08,.22,z);
   if(sp.arm==='cera')for(let i=0;i<3;i++)add(p,con(.24,.3,4),mt,s*.1,.12,-.25+i*.25,.5);
   if(sp.arm==='steel')for(const z of[-.26,.26])add(p,sph(.05),I,0,.08,z)}
  add(up,bx(B.w*1.15,.3,.14),mt,0,.12,sp.body==='wedge'?1.12:.74,sp.body==='wedge'?0:.2)}
 // gadget on top
 const t=new T.Group();t.position.set(-.3,B.top,-.2);up.add(t);let sc=null;
 if(sp.gad==='antenna'){add(t,cy(.03,.05,1.3,8),I,0,.65,0);add(t,sph(.11),GLOW('#ff4a3a'),0,1.32,0);add(t,cy(.3,.06,.16),S,.45,.3,.1,.8)}
 if(sp.gad==='jets')for(const s of[1,-1]){add(up,cy(.16,.22,.7,12),A,s*.45,B.top-.35,B.back-.25,.5);add(up,cy(.14,.14,.06,12),GLOW('#ffb03a'),s*.45,B.top-.67,B.back-.43,.5)}
 if(sp.gad==='medic'){sc=new T.Group();sc.position.set(.3,.35,.1);t.add(sc);add(sc,bx(.42,.34,.42),M('#fff'));add(sc,bx(.1,.24,.46,.02),GLOW('#e8402c'));add(sc,bx(.24,.1,.46,.02),GLOW('#e8402c'));add(sc,cy(.32,.32,.03),S,0,.26,0)}
 if(sp.gad==='magnet'){const h=G('mag',()=>new T.TorusGeometry(.28,.1,10,16,PI));add(t,h,M('#d8281a'),.3,.45,0,0,0,PI);for(const s of[-.28,.28])add(t,cy(.1,.1,.16,10),S,.3+s,.52,0)}
 o.userData={L,B,arms,up,sc,k:{wl:0,wr:0},w:0,bl:2};return o}
function animMech(o,t,v,dt){const u=o.userData;u.w+=dt*(.35+v);const bob=u.L.anim(u.w,v);u.up.position.y=u.L.y+(bob||0)+Math.sin(t*2)*.015;
 u.bl-=dt;const b=u.bl<.12?.1:1;if(u.bl<0)u.bl=1.5+Math.random()*4;u.B.E.forEach(e=>e.scale.x=b===1?1:.99);u.B.E.forEach(e=>{e.userData.y??=e.scale.y;e.scale.y=e.userData.y*b});
 if(u.sc)u.sc.position.y=.35+Math.sin(t*4)*.08;
 for(const k in u.arms){const a=u.arms[k];u.k[k]=Math.max(0,u.k[k]-dt*(a.kind==='smash'?2:a.kind==='flip'?3:6));const q=u.k[k];
  if(a.kind==='punch')a.g.position.z=.05+q*.75;else if(a.kind==='smash')a.g.rotation.x=q>0?(q>.75?-1.9*(1-(q-.75)*4)-1*0:-1.9+(.75-q)*4.2>.35?.35*Math.min(1,q*3):-1.9+(.75-q)*4.2):-.75;else if(a.kind==='flip')a.g.rotation.x=-1.25*Math.sin(q*PI);else if(a.kind==='gun')a.g.position.z=.05-q*.22;
  if(a.kind==='smash'&&q<=0)a.g.rotation.x=-.75;
  if(a.spin)a.spin.rotation.x+=dt*(q>0?34:7)}}
// ===== SCENES =====
const cv=$('#cv'),R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:false});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;
const lights=(s,k,r)=>{s.add(new T.HemisphereLight('#fff4e4','#8a5a4c',.8));const d=new T.DirectionalLight('#fff0d8',k);d.position.set(6,13,7);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.far=40;d.shadow.bias=-.0012;d.shadow.normalBias=.03;s.add(d);const f=new T.DirectionalLight('#9cc4ff',.5);f.position.set(-7,5,-6);s.add(f);return d};
const shop=new T.Scene();shop.background=new T.Color('#c5311d');lights(shop,1.25,4.5);
{const f=add(shop,cy(2.15,2.3,.3,48),M('#f0e2c8',{metalness:0,roughness:.8}),0,-.15,0);f.castShadow=false;const r=add(shop,tor(2.16,.06),M('#8f1f12'),0,0,0,PI/2);r.castShadow=false;{const p=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({color:'#4a0a04',opacity:.45}));p.rotation.x=-PI/2;p.position.y=-.3;p.receiveShadow=true;shop.add(p)}
 for(let i=0;i<8;i++){const a=PI*.62+i/7*PI*.76*1;const h=1.2+((i*37)%5)*.5;add(shop,bx(1.4,h,.9),M('#a82817',{metalness:0,roughness:1}),Math.sin(a)*8.4,h/2-.3,Math.cos(a)*8.4,0,a)}}
const scam=new T.PerspectiveCamera(34,1,.1,60);let shopMech=null;
function setShop(spec){if(shopMech)shop.remove(shopMech);shopMech=buildMech(spec);shop.add(shopMech);const q=new T.Box3().setFromObject(shopMech).getSize(new T.Vector3());scam.userData.h=q.y;scam.userData.w=Math.max(q.x,q.z*.9)}
// portraits
const pcache={};
function portrait(spec,res=1){const k=JSON.stringify([res,spec.col,spec.col2||spec.c2,...SLOTS.map(([s])=>spec[s])]);if(pcache[k])return pcache[k];
 const w=220*res,h=234*res,rt=new T.WebGLRenderTarget(w,h);rt.texture.encoding=T.sRGBEncoding;const sc=new T.Scene();lights(sc,1.4,4);const m=buildMech(spec);m.rotation.y=-.5;sc.add(m);const c=new T.PerspectiveCamera(30,w/h,.1,50);c.position.set(0,2.6,8.4);c.lookAt(0,1.62,0);
 R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(sc,c);const px=new Uint8Array(w*h*4);R.readRenderTargetPixels(rt,0,0,w,h,px);R.setRenderTarget(null);rt.dispose();
 const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d'),im=x.createImageData(w,h);for(let y=0;y<h;y++)im.data.set(px.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);x.putImageData(im,0,0);return pcache[k]=q.toDataURL()}
// ===== ARENA =====
const arena=new T.Scene();arena.background=new T.Color('#3a1a15');arena.fog=new T.Fog(LC('#3a1a15'),30,62);const sun=lights(arena,1.35,16);
const acam=new T.PerspectiveCamera(42,1,.1,120);let aset=null;
const crowdN=420,crowd=new T.InstancedMesh(new T.BoxGeometry(.7,1,.6),new T.MeshStandardMaterial({roughness:.9}),crowdN);{const c=new T.Color(),cs=['#e4573a','#f3e3c8','#2f62cf','#f0b43a','#7a3a2c','#d9d2c8','#3f8a58'];for(let i=0;i<crowdN;i++)crowd.setColorAt(i,c.set(cs[Math.floor(Math.random()*7)]).convertSRGBToLinear())}arena.add(crowd);
const O=new T.Object3D();
function crowdStep(t,h){let i=0;for(let r=0;r<3;r++)for(let s=0;s<4;s++)for(let n=0;n<35;n++,i++){const p=(n-17)*.95+(r%2)*.4,d=15.6+r*1.5,a=s*PI/2;O.position.set(Math.cos(a)*p+Math.sin(a)*d,1.5+r*1.1+Math.max(0,Math.sin(t*7+i*2.4))*(.05+h*.009),-Math.sin(a)*p+Math.cos(a)*d);O.rotation.y=a;O.updateMatrix();crowd.setMatrixAt(i,O.matrix)}crowd.instanceMatrix.needsUpdate=true}
function floorTex(ar){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle=ar.floor;x.fillRect(0,0,1024,1024);const n=8,s=128;for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=`rgba(${(i*5+j*3)%4<2?'255,240,220':'40,20,15'},${.03+((i*7+j*11)%5)*.012})`;x.fillRect(i*s,j*s,s,s);x.strokeStyle=ar.line;x.lineWidth=5;x.strokeRect(i*s,j*s,s,s);x.fillStyle=ar.line;for(const[a,b]of[[14,14],[114,14],[14,114],[114,114]]){x.beginPath();x.arc(i*s+a,j*s+b,4,0,7);x.fill()}}
 for(let i=0;i<60;i++){x.strokeStyle=`rgba(35,21,18,${.06+Math.random()*.12})`;x.lineWidth=2+Math.random()*9;x.beginPath();const a=Math.random()*1024,b=Math.random()*1024;x.arc(a,b,40+Math.random()*150,Math.random()*6,Math.random()*6+1);x.stroke()}
 const P=v=>512+v*1024/25;x.lineWidth=16;x.strokeStyle='#c5311d';x.strokeRect(P(-11.8),P(-11.8),23.6*1024/25,23.6*1024/25);
 const ring=(X,Z,r)=>{for(let i=0;i<20;i++){x.fillStyle=i%2?'#231512':'#f3b12b';x.beginPath();const a=i/20*7*.8976,b=(i+1)/20*7*.8976;x.arc(P(X),P(Z),r*41,a,b);x.arc(P(X),P(Z),r*41-17,b,a,true);x.fill()}};
 ar.saws.concat(ar.flames).forEach(p=>ring(p[0],p[1],2.1));if(ar.pit)ring(0,0,PITR+.45);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
function setArena(ar){if(aset){arena.remove(aset.g);aset.tex.dispose()}const g=new T.Group(),tex=floorTex(ar);const f=add(g,new T.PlaneGeometry(25,25),new T.MeshStandardMaterial({map:tex,roughness:.75,metalness:.15}),0,0,0,-PI/2);f.castShadow=false;
 add(g,bx(60,1,60),M('#5e271d',{metalness:0,roughness:1}),0,-1.6,0);
 for(let s=0;s<4;s++){const w=new T.Group();w.rotation.y=s*PI/2;g.add(w);add(w,bx(25.6,1,.6),M('#c5311d'),0,.4,12.8).castShadow=false;add(w,bx(25.6,.14,.7),M('#f7ecd9'),0,.95,12.8);for(let r=0;r<3;r++)add(w,bx(36+r*3,1.1,1.5),M(r%2?'#6d2c20':'#7d3325',{metalness:0,roughness:1}),0,.2+r*1.1,15.6+r*1.5)}
 const saws=ar.saws.map(p=>{const q=new T.Group();q.position.set(p[0],-1.2,p[1]);g.add(q);const a=[];for(const o of[-.6,.6]){const d=new T.Group();d.position.x=o;q.add(d);add(d,cy(1,1,.07,28),STEEL(),0,0,0,0,0,PI/2);for(let i=0;i<14;i++){const an=i/14*PI*2;add(d,con(.14,.3,4),STEEL(),0,Math.cos(an)*1.06,Math.sin(an)*1.06,an)}a.push(d)}add(g,bx(2.4,.03,.34,.01),DARK(),p[0],.005,p[1],0,PI/2);return{q,a}});
 const fl=ar.flames.map(p=>{add(g,cy(.75,.75,.06),DARK(),p[0],.02,p[1]);for(let i=-2;i<3;i++)add(g,bx(1.3-Math.abs(i)*.18,.05,.08,.01),IRON(),p[0],.06,p[1]+i*.25);return p});
 let pit=null;if(ar.pit){pit=new T.Mesh(new T.CircleGeometry(PITR,40),new T.MeshBasicMaterial({color:'#0d0504'}));pit.rotation.x=-PI/2;pit.position.y=.015;pit.scale.setScalar(.001);g.add(pit)}
 arena.add(g);aset={g,tex,saws,fl,pit}}
// particles
const PN=420,pm=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),PN),ps=[];pm.frustumCulled=false;{const c=new T.Color('#fff');for(let i=0;i<PN;i++){ps.push({l:0});pm.setColorAt(i,c)}}arena.add(pm);let pi=0;const PC=new T.Color();
function puff(x,y,z,n,c,o={}){for(let i=0;i<n;i++){const p=ps[pi];const s=o.s||4;Object.assign(p,{x,y,z,vx:(Math.random()-.5)*s+(o.vx||0),vy:Math.random()*s*.8+(o.vy||0),vz:(Math.random()-.5)*s+(o.vz||0),l:(o.l||.5)*(.6+Math.random()*.7),g:o.g??9,r:(o.r||.12)*(.6+Math.random()*.8),gr:o.gr||0});p.L=p.l;pm.setColorAt(pi,PC.set(Array.isArray(c)?c[i%c.length]:c).convertSRGBToLinear());pi=(pi+1)%PN}pm.instanceColor.needsUpdate=true}
function partStep(dt){for(let i=0;i<PN;i++){const p=ps[i];if(p.l>0){p.l-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.05&&p.g>0){p.y=.05;p.vy*=-.4}const q=Math.max(0,p.l/p.L),s=Math.max(.0001,p.r*(p.gr?(1+p.gr*(1-q))*Math.min(1,q*2):q));O.position.set(p.x,p.y,p.z);O.rotation.set(p.l*9,p.l*7,0);O.scale.setScalar(s)}else O.scale.setScalar(.0001);O.updateMatrix();pm.setMatrixAt(i,O.matrix)}O.scale.setScalar(1);O.rotation.set(0,0,0);pm.instanceMatrix.needsUpdate=true}
// ===== SOUND =====
let AC=null,mute=false,nb;const snd={};
function audio(){if(AC||mute)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){}}
function tone(f,d,ty='square',v=.1,to){if(!AC||mute)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
function noise(d,v=.2,f=2000,ty='lowpass'){if(!AC||mute)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb;b.type=ty;b.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(AC.destination);s.start(t,Math.random()*.4);s.stop(t+d)}
const lim={};const sfx=(k,gap,f)=>{const n=performance.now();if((lim[k]||0)+gap>n)return;lim[k]=n;f()};
