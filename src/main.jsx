import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createRoot } from 'react-dom/client';
import './style.css';

const games = [
  {id:'slots',tag:'HOT',name:'Слоты 777',desc:'',art:'🎰',kind:'slots'},
  {id:'wheel',tag:'FREE',name:'Колесо фортуны',desc:'',art:'🎡',kind:'wheel'},
  {id:'crash',tag:'X100',name:'Краш-Ракета',desc:'',art:'🚀',kind:'rocket'},
  {id:'plinko',tag:'NEW',name:'Плинко',desc:'',art:'🔺',kind:'plinko'},
  {id:'roulette',tag:'',name:'Рулетка',desc:'',art:'🎯',kind:'roulette'},
  {id:'cases',tag:'',name:'Кейсы и призы',desc:'',art:'🎁',kind:'chest'}
];
const Icon=({type})=>{
 const p={home:<><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,games:<><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 10v4m-2-2h4m6-1h.01M18 13h.01"/></>,gift:<><path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15"/><path d="M12 6C7 6 5 2 8 2c3 0 4 4 4 4Zm0 0c5 0 7-4 4-4-3 0-4 4-4 4Z"/></>,users:<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,user:<><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.2-6 8-6s7.5 2 8 6"/></>,back:<path d="m15 18-6-6 6-6M9 12h11"/>,plus:<path d="M12 5v14M5 12h14"/>};
 return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{p[type]}</svg>;
};

function Slots3D({onStart,onFinish,onRefund,onError}){
 const symbols=['7','👑','💎','🔔','🍉','🍒'];
 const mountRef=useRef(null), spinRef=useRef(null), [busy,setBusy]=useState(false), [bet,setBet]=useState(50), [lastResult,setLastResult]=useState(null);
 useEffect(()=>{
  const host=mountRef.current;if(!host)return;
  let renderer,scene,camera,raf,observer,disposed=false;
  try{
   scene=new THREE.Scene();scene.background=new THREE.Color(0x1b0734);
   camera=new THREE.PerspectiveCamera(31,1,.1,100);camera.position.set(0,.18,10.4);camera.lookAt(0,.05,0);
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
   renderer.setSize(host.clientWidth,host.clientHeight);
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
   renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
   host.appendChild(renderer.domElement);
   scene.add(new THREE.HemisphereLight(0xe9d5ff,0x16091f,2.1));
   const key=new THREE.DirectionalLight(0xffe0a0,3.4);key.position.set(-4,6,7);key.castShadow=true;scene.add(key);
   const fill=new THREE.PointLight(0xb56aff,125,20);fill.position.set(4,1,4);scene.add(fill);
   const warm=new THREE.PointLight(0xffc45c,105,17);warm.position.set(-4,-2,3);scene.add(warm);
   const backGlow=new THREE.PointLight(0x7b22ff,85,16);backGlow.position.set(0,2,-2);scene.add(backGlow);
   const mat=(color,metalness=.25,roughness=.35,emissive=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity:.25});
   const cabinet=new THREE.Mesh(new THREE.BoxGeometry(7.15,4.65,.72),mat(0x45205f,.82,.24));cabinet.position.y=.02;cabinet.castShadow=true;cabinet.receiveShadow=true;scene.add(cabinet);
   const inset=new THREE.Mesh(new THREE.BoxGeometry(6.62,4.1,.16),mat(0x170d25,.35,.35));inset.position.set(0,.02,.43);scene.add(inset);
   const header=new THREE.Mesh(new THREE.BoxGeometry(6.45,.66,.18),mat(0x29143f,.65,.25));header.position.set(0,1.73,.57);scene.add(header);
   const gold=mat(0xffd47a,.9,.18,0x7a4510), pale=mat(0xffe6aa,.8,.22);
   // Jewel-vault details: crown, crystal clusters and treasure plinths.
   const crystal=(x,y,z,size,color)=>{
    const g=new THREE.Mesh(new THREE.OctahedronGeometry(size,1),new THREE.MeshPhysicalMaterial({color,metalness:.22,roughness:.12,transmission:.08,thickness:.5,emissive:color,emissiveIntensity:.16}));
    g.position.set(x,y,z);g.rotation.set(.25+x,.4+y,.15);g.castShadow=true;scene.add(g);return g;
   };
   const jewelMat=mat(0x54207b,.72,.18,0x3d0877);
   const crownBase=new THREE.Mesh(new THREE.CylinderGeometry(.72,.82,.22,8),gold);crownBase.position.set(0,2.42,.18);scene.add(crownBase);
   for(let n=0;n<7;n++){const a=n*Math.PI*2/7;const spike=new THREE.Mesh(new THREE.ConeGeometry(.17,.48,4),gold);spike.position.set(.62*Math.cos(a),2.68,.18+.62*Math.sin(a));spike.rotation.z=-.28*Math.cos(a);scene.add(spike);const ruby=new THREE.Mesh(new THREE.SphereGeometry(.095,20,20),mat(0xc12cff,.35,.15,0x9b18ff));ruby.position.set(.62*Math.cos(a),2.58,.24+.62*Math.sin(a));scene.add(ruby);}
   crystal(-3.18,-1.55,.45,.34,0x54baff);crystal(-2.85,-1.9,.55,.22,0xa34bff);crystal(3.12,-1.52,.45,.36,0x63c8ff);crystal(2.82,-1.92,.55,.2,0xc34cff);
   const chestGroup=new THREE.Group();chestGroup.position.set(-2.82,-1.75,.5);chestGroup.scale.set(.52,.52,.52);scene.add(chestGroup);
   const chestBody=new THREE.Mesh(new THREE.BoxGeometry(1.25,.62,.65),mat(0x6a2c31,.65,.28));chestBody.position.y=.1;chestGroup.add(chestBody);
   const chestLid=new THREE.Mesh(new THREE.BoxGeometry(1.28,.32,.7),mat(0x9b512b,.72,.24));chestLid.position.set(0,.52,0);chestLid.rotation.z=-.16;chestGroup.add(chestLid);
   const chestBand=new THREE.Mesh(new THREE.BoxGeometry(.16,.9,.73),gold);chestBand.position.set(0,.3,.02);chestGroup.add(chestBand);
   const lock=new THREE.Mesh(new THREE.BoxGeometry(.2,.23,.09),pale);lock.position.set(0,.18,.39);chestGroup.add(lock);
   for(let i=0;i<16;i++){const x=(Math.random()-.5)*6.2,y=(Math.random()-.5)*4.1;const star=new THREE.Mesh(new THREE.SphereGeometry(.018+Math.random()*.025,8,8),new THREE.MeshBasicMaterial({color:i%2?0xf8d48c:0xc98aff}));star.position.set(x,y,-1.2);scene.add(star);}

   const bar=(w,h,d,x,y,z,material=gold)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o;};
   bar(6.85,.09,.12,0,2.34,.48);bar(6.85,.09,.12,0,-2.29,.48);
   bar(.09,4.55,.12,-3.55,.02,.48);bar(.09,4.55,.12,3.55,.02,.48);
   const sign=new THREE.Mesh(new THREE.BoxGeometry(2.6,.42,.1),mat(0x5a2c7e,.55,.22,0x6d2fa0));sign.position.set(0,1.73,.7);scene.add(sign);
   // Crisp vector-style marquee lettering on a high-resolution canvas.
   const signCanvas=document.createElement('canvas');signCanvas.width=1024;signCanvas.height=180;
   const sx=signCanvas.getContext('2d');sx.fillStyle='#32134b';sx.fillRect(0,0,1024,180);
   sx.strokeStyle='#f8d98e';sx.lineWidth=9;sx.strokeRect(8,8,1008,164);
   sx.textAlign='center';sx.textBaseline='middle';sx.font='900 104px Arial';sx.fillStyle='#fff0bd';sx.shadowColor='#ffbf4d';sx.shadowBlur=24;sx.fillText('LUCKY 777',512,94);
   const signTex=new THREE.CanvasTexture(signCanvas);signTex.colorSpace=THREE.SRGBColorSpace;
   const signFace=new THREE.Mesh(new THREE.PlaneGeometry(2.42,.34),new THREE.MeshBasicMaterial({map:signTex}));signFace.position.set(0,1.73,.77);scene.add(signFace);
   // Real modeled reel symbols: no emoji textures or flat symbol cards.
   const symbolGold=mat(0xffcf69,.88,.2,0x7b3908), ruby=mat(0xd91e38,.42,.2,0x650016), rubyLight=mat(0xff5964,.3,.18,0x9d1528), diamondMat=new THREE.MeshPhysicalMaterial({color:0x55c9ff,metalness:.18,roughness:.08,transmission:.18,thickness:.8,clearcoat:1,clearcoatRoughness:.05,emissive:0x1269c9,emissiveIntensity:.32}), bellMat=mat(0xffcf42,.88,.16,0x9b5900), leafMat=mat(0x48bd55,.22,.32), rindMat=mat(0x168e50,.25,.28), fruitMat=mat(0xf33155,.18,.25);
   const makeSeven=()=>{
    const sh=new THREE.Shape();sh.moveTo(-.42,.48);sh.lineTo(.43,.48);sh.lineTo(.43,.32);sh.lineTo(-.04,-.48);sh.lineTo(-.27,-.48);sh.lineTo(.12,.25);sh.lineTo(-.42,.25);sh.closePath();
    const geo=new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.055,bevelThickness:.045});
    const mesh=new THREE.Mesh(geo,[ruby,rubyLight]);mesh.scale.set(1.28,1.28,1);mesh.rotation.z=-.08;mesh.castShadow=true;return mesh;
   };
   const makeCrown=()=>{
    const g=new THREE.Group();const base=new THREE.Mesh(new THREE.CylinderGeometry(.43,.48,.19,9),symbolGold);base.position.y=-.12;g.add(base);
    const band=new THREE.Mesh(new THREE.TorusGeometry(.4,.055,12,48),pale);band.rotation.x=Math.PI/2;band.position.y=-.02;g.add(band);
    for(let j=0;j<5;j++){const x=-.36+j*.18;const spike=new THREE.Mesh(new THREE.ConeGeometry(.105,.48,5),symbolGold);spike.position.set(x,.17+((j%2)*.07),0);spike.rotation.z=(j-2)*-.12;g.add(spike);}
    const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.14,1),diamondMat);gem.position.set(0,.04,.1);g.add(gem);return g;
   };
   const makeDiamond=()=>{const g=new THREE.Group();const top=new THREE.Mesh(new THREE.OctahedronGeometry(.47,1),diamondMat);top.scale.set(1.18,.9,.62);top.rotation.z=Math.PI/4;top.castShadow=true;g.add(top);const glint=new THREE.Mesh(new THREE.OctahedronGeometry(.13,0),new THREE.MeshBasicMaterial({color:0xffffff}));glint.position.set(-.12,.2,.27);g.add(glint);return g;};
   const makeBell=()=>{const g=new THREE.Group();const profile=[new THREE.Vector2(.08,.42),new THREE.Vector2(.17,.34),new THREE.Vector2(.24,.12),new THREE.Vector2(.38,-.12),new THREE.Vector2(.4,-.25),new THREE.Vector2(.34,-.31),new THREE.Vector2(.08,-.31)];const bell=new THREE.Mesh(new THREE.LatheGeometry(profile,48),bellMat);bell.castShadow=true;g.add(bell);const rim=new THREE.Mesh(new THREE.TorusGeometry(.36,.055,12,48),pale);rim.position.y=-.27;g.add(rim);const clapper=new THREE.Mesh(new THREE.SphereGeometry(.09,18,18),symbolGold);clapper.position.y=-.39;g.add(clapper);const knob=new THREE.Mesh(new THREE.SphereGeometry(.105,18,18),symbolGold);knob.position.y=.43;g.add(knob);return g;};
   const makeWatermelon=()=>{const g=new THREE.Group();const rind=new THREE.Mesh(new THREE.SphereGeometry(.43,32,24),rindMat);rind.scale.set(1.1,.78,.42);g.add(rind);const flesh=new THREE.Mesh(new THREE.SphereGeometry(.37,32,24),fruitMat);flesh.scale.set(1.08,.77,.43);flesh.position.z=.045;g.add(flesh);for(let i=0;i<5;i++){const seed=new THREE.Mesh(new THREE.SphereGeometry(.025,8,8),mat(0x35152b,.1,.4));seed.position.set((i-2)*.13,Math.sin(i*1.3)*.12,.23);g.add(seed);}return g;};
   const makeCherries=()=>{const g=new THREE.Group();for(let i=0;i<2;i++){const berry=new THREE.Mesh(new THREE.SphereGeometry(.24,28,24),ruby);berry.position.set(i===0?-.2:.2,-.12,0);berry.scale.y=.92;berry.castShadow=true;g.add(berry);const stem=new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(i===0?-.2:.2,.08,0),new THREE.Vector3(i===0?-.15:.15,.47,.02),new THREE.Vector3(0,.5,.03)),16,.025,8,false),leafMat);g.add(stem);}const leaf=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),leafMat);leaf.scale.set(1.5,.35,.5);leaf.position.set(.12,.38,0);leaf.rotation.z=-.3;g.add(leaf);return g;};
   const symbolBuilders=[makeSeven,makeCrown,makeDiamond,makeBell,makeWatermelon,makeCherries];
   const reels=[];
   for(let i=0;i<3;i++){
    const group=new THREE.Group();group.position.set((i-1)*1.78,.03,.83);scene.add(group);
    const core=new THREE.Mesh(new THREE.CylinderGeometry(.78,.78,1.55,96,1,true),mat(0x352044,.62,.28));core.rotation.z=Math.PI/2;group.add(core);
    for(let k=0;k<symbolBuilders.length;k++){
     const angle=k*Math.PI*2/symbolBuilders.length;
     const tile=new THREE.Mesh(new THREE.PlaneGeometry(1.28,.76),mat(0x35154f,.48,.3,0x180629));tile.position.set(0,.792*Math.sin(angle),.792*Math.cos(angle));tile.rotation.x=-angle;group.add(tile);
     const frame=new THREE.Mesh(new THREE.BoxGeometry(1.31,.79,.075),symbolGold);frame.position.set(0,.792*Math.sin(angle),.77*Math.cos(angle));frame.rotation.x=-angle;group.add(frame);
     const icon=new THREE.Group();icon.position.set(0,.792*Math.sin(angle),.88*Math.cos(angle));icon.rotation.x=-angle;icon.scale.setScalar(k===0?1.02:.82);icon.add(symbolBuilders[k]());group.add(icon);
    }
    for(const x of [-.8,.8]){
     const cap=new THREE.Mesh(new THREE.CylinderGeometry(.81,.81,.075,64),gold);cap.rotation.z=Math.PI/2;cap.position.x=x;group.add(cap);
     const rim=new THREE.Mesh(new THREE.TorusGeometry(.81,.055,16,96),pale);rim.rotation.y=Math.PI/2;rim.position.x=x;group.add(rim);
    }
    reels.push(group);
   }
   // Recessed viewing window, glass sheen, and the central payline.
   bar(5.62,.08,.12,0,1.0,1.23);bar(5.62,.08,.12,0,-.94,1.23);
   bar(.08,1.98,.12,-2.82,.03,1.23);bar(.08,1.98,.12,2.82,.03,1.23);
   const glass=new THREE.Mesh(new THREE.PlaneGeometry(5.52,1.93),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.055,side:THREE.DoubleSide}));glass.position.set(0,.03,1.29);scene.add(glass);
   const payline=new THREE.Mesh(new THREE.BoxGeometry(5.55,.025,.035),new THREE.MeshBasicMaterial({color:0xffe7a0,transparent:true,opacity:.9}));payline.position.set(0,.03,1.31);scene.add(payline);
   // Side control lights and lower payout panel.
   for(let i=0;i<7;i++){const led=new THREE.Mesh(new THREE.SphereGeometry(.055,16,16),new THREE.MeshStandardMaterial({color:i%2?0xd69aff:0xffd16e,emissive:i%2?0x8a37d0:0xb36a13,emissiveIntensity:1.6}));led.position.set(-3.32+i*1.11,-1.88,.58);scene.add(led);}
   const control=bar(3.8,.48,.16,0,-1.63,.66,mat(0x28153c,.6,.3));
   for(let i=0;i<3;i++){const button=new THREE.Mesh(new THREE.CylinderGeometry(.12,.15,.1,32),i===1?gold:mat(0x9a5ac2,.7,.25));button.position.set(-.85+i*.85,-1.62,.79);scene.add(button);}
   const resize=()=>{if(disposed||!renderer)return;const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();};
   observer=new ResizeObserver(resize);observer.observe(host);resize();
   const clock=new THREE.Clock();
   const render=()=>{if(disposed)return;raf=requestAnimationFrame(render);const t=clock.getElapsedTime();if(!spinRef.current?.spinning)reels.forEach((r,i)=>{r.rotation.x=Math.sin(t*.65+i*1.7)*.012;});renderer.render(scene,camera);};
   spinRef.current={reels,renderer,spinning:false};render();
  }catch(err){console.error('3D slots init failed',err);}
  return ()=>{disposed=true;cancelAnimationFrame(raf);observer?.disconnect();if(renderer){renderer.dispose();renderer.domElement.remove();}scene?.traverse(o=>{o.geometry?.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});};
 },[]);
 const calculatePayout=(indexes)=>{
  const [a,b,c]=indexes,counts={};
  indexes.forEach(index=>counts[index]=(counts[index]||0)+1);
  if(a===b&&b===c){
   const tripleMultipliers=[100,50,25,15,10,5];
   return {multiplier:tripleMultipliers[a],label:'ТРИ '+symbols[a]};
  }
  if(counts[0]===2)return {multiplier:2,label:'ПАРА СЕМЁРОК'};
  if(counts[2]===2)return {multiplier:1.5,label:'ПАРА БРИЛЛИАНТОВ'};
  if(counts[1]===2)return {multiplier:1.2,label:'ПАРА КОРОН'};
  return {multiplier:0,label:'БЕЗ ВЫИГРЫША'};
 };
 const hex=bytes=>Array.from(new Uint8Array(bytes)).map(v=>v.toString(16).padStart(2,'0')).join('');
 const verifyFairResult=async(serverSeed,clientSeed,nonce,expectedHash)=>{
  const enc=new TextEncoder();
  const hash=await crypto.subtle.digest('SHA-256',enc.encode(serverSeed));
  if(hex(hash)!==expectedHash)return false;
  const key=await crypto.subtle.importKey('raw',enc.encode(serverSeed),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const indexes=[];
  for(let reel=0;reel<3;reel++){
   let counter=0,value;
   do{
    const msg=enc.encode(clientSeed+':'+nonce+':'+reel+':'+counter);
    const digest=await crypto.subtle.sign('HMAC',key,msg);
    value=new DataView(digest).getUint32(0,false);counter++;
   }while(value>=4294967292);
   indexes.push(value%6);
  }
  return indexes;
 };
 const spin=async()=>{
  const game=spinRef.current;if(busy||!game)return;
  if(onStart?.(bet)===false)return;
  setBusy(true);game.spinning=true;
  try{
   let clientSeed=localStorage.getItem('lucky_slots_client_seed');
   if(!clientSeed){const bytes=crypto.getRandomValues(new Uint8Array(24));clientSeed=hex(bytes);localStorage.setItem('lucky_slots_client_seed',clientSeed);}
   const nonce=Number(localStorage.getItem('lucky_slots_nonce')||'0')+1;
   localStorage.setItem('lucky_slots_nonce',String(nonce));
   const post=async body=>{
    const response=await fetch('/api/slots/spin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const data=await response.json();if(!response.ok)throw new Error(data.error||'Ошибка проверки розыгрыша');return data;
   };
   const prepared=await post({action:'prepare',clientSeed,nonce});
   setLastResult({pending:true,commit:prepared.serverSeedHash,clientSeed,nonce});
   const proof=await post({action:'resolve',ticket:prepared.ticket});
   const verified=await verifyFairResult(proof.serverSeed,clientSeed,nonce,prepared.serverSeedHash);
   if(!Array.isArray(verified)||verified.some((v,i)=>v!==proof.indexes[i]))throw new Error('Проверка честности не пройдена');
   const indexes=proof.indexes,reels=game.reels,starts=reels.map(r=>r.rotation.x);
   const duration=4900,start=performance.now(),extraTurns=[7,9,11];
   const targets=indexes.map(index=>index*Math.PI*2/symbols.length);
   const deltas=targets.map((target,i)=>((target-starts[i])%(Math.PI*2)+Math.PI*2)%(Math.PI*2)+extraTurns[i]*Math.PI*2);
   await new Promise(resolve=>{
    const tick=now=>{
     const p=Math.min(1,(now-start)/duration);
     reels.forEach((r,i)=>{const delay=i*.17;const q=Math.max(0,Math.min(1,(p-delay)/(1-delay)));const eased=1-Math.pow(1-q,5);r.rotation.x=starts[i]+deltas[i]*eased;});
     if(p<1)requestAnimationFrame(tick);
     else{reels.forEach((r,i)=>{r.rotation.x=targets[i];});resolve();}
    };requestAnimationFrame(tick);
   });
   const result=calculatePayout(indexes),combo=indexes.map(index=>symbols[index]);
   const win=Math.floor(bet*result.multiplier);
   game.spinning=false;setBusy(false);
   setLastResult({combo,win,multiplier:result.multiplier,label:result.label,commit:prepared.serverSeedHash,serverSeed:proof.serverSeed,clientSeed,nonce,verified:true});
   onFinish?.(bet,win,result.multiplier,combo,{...result,proof});
  }catch(error){
   console.error('Slot spin failed',error);game.spinning=false;setBusy(false);onRefund?.(bet);
   setLastResult(null);onError?.(error.message||'Не удалось завершить розыгрыш');
  }
 };
 return <div className="slots3d-wrap">
  <div className="slots-promo-line"><span className="slots-live-dot"/> LUCKY ROOM ORIGINAL <b>MAX WIN ×100</b></div>
  <div className="slots-machine-heading"><div><span>ЗОЛОТАЯ КОЛЛЕКЦИЯ</span><strong>LUCKY <i>777</i></strong></div><div className="slots-jackpot"><small>ТОП ВЫПЛАТА</small><b>×100</b></div></div>
  <div className="slots3d-stage" ref={mountRef}/>
  <div className="slots3d-caption"><span/> ТРИ БАРАБАНА <span/> ОДНА ЛИНИЯ <span/></div>
  <div className="slots-paytable"><div className="slots-paytable-title">ТАБЛИЦА ВЫПЛАТ <small>3 одинаковых символа</small></div><div className="slots-paytable-grid"><div><b>7</b><span>×100</span></div><div><b>👑</b><span>×50</span></div><div><b>💎</b><span>×25</span></div><div><b>🔔</b><span>×15</span></div><div><b>🍉</b><span>×10</span></div><div><b>🍒</b><span>×5</span></div></div><p>Пара семёрок ×2 · пара бриллиантов ×1.5 · пара корон ×1.2</p></div>
  <div className="bet-panel"><div className="bet-heading"><b>ТВОЯ СТАВКА</b><span>Выбери размер вращения</span></div><div className="bet-options">{[10,25,50,100,250,500].map(v=><button key={v} className={bet===v?'bet-chip selected':'bet-chip'} disabled={busy} onClick={()=>setBet(v)}>{v} <i>⭐</i></button>)}</div><div className="bet-summary"><span>Ставка</span><b>{bet} ⭐</b></div></div>
  <button className="gold-button slots3d-button" disabled={busy} onClick={spin}><span className="slots-spin-icon">✦</span>{busy?'БАРАБАНЫ КРУТЯТСЯ...':`ВРАЩАТЬ · ${bet} ⭐`}<span className="slots-spin-icon">✦</span></button>
  {lastResult?.pending&&<div className="slots-proof"><b>ПРОВЕРКА РОЗЫГРЫША</b><small>Хеш до вращения: {lastResult.commit}</small><small>Client seed: {lastResult.clientSeed}</small><small>Nonce: {lastResult.nonce}</small><span>Результат фиксируется сервером…</span></div>}
  {lastResult?.verified&&<><div className="slots-result"><div className="slots-result-symbols">{lastResult.combo.map((symbol,index)=><span key={index}>{symbol}</span>)}</div><b>{lastResult.label}</b><small>{lastResult.win>0?'+':''}{lastResult.win} ⭐ · x{lastResult.multiplier}</small></div><div className="slots-proof"><b>ПРОВЕРКА РОЗЫГРЫША <i>✓ ПОДТВЕРЖДЕНО</i></b><small>Server seed: {lastResult.serverSeed}</small><small>SHA-256: {lastResult.commit}</small><small>Client seed: {lastResult.clientSeed}</small><small>Nonce: {lastResult.nonce}</small></div></>}<p className="slots3d-footnote">Демо-режим · виртуальные звёзды</p>
 </div>;
}
function App(){
 const [page,setPage]=useState('home'),[balance,setBalance]=useState(5420),[daily,setDaily]=useState(false),[notice,setNotice]=useState(''),[spinning,setSpinning]=useState(false),[prize,setPrize]=useState(''),[opened,setOpened]=useState(false),[task,setTask]=useState(false);
 const go=p=>{setPage(p);setNotice('');};
 const claim=()=>{if(daily)return;setDaily(true);setBalance(v=>v+150);setNotice('Ежедневный бонус +150 ⭐');};
 const spin=()=>{if(spinning)return;if(balance<100){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-100);setSpinning(true);setTimeout(()=>{const n=[100,150,250,500,1000][Math.floor(Math.random()*5)];setPrize(n+' ⭐');setBalance(v=>v+n);setSpinning(false);setNotice('Поздравляем! Вы выиграли '+n+' ⭐');},1800);};
 const Header=({back=false})=><header className="topbar">{back?<button className="back-btn" onClick={()=>go('home')}><Icon type="back"/></button>:<div className="brand"><span className="crown">♛</span><span><b>Lucky <i>Room</i></b><small>Telegram Mini App</small></span></div>}</header>;
 const Balance=()=><div className="top-info"><button className="balance" onClick={()=>setNotice('Баланс: '+balance+' ⭐')}><span className="tg">➤</span><b>{balance.toLocaleString('ru-RU')}</b><span className="gold-coin">●</span><span className="add"><Icon type="plus"/></span></button></div>;
 const Nav=()=><nav className="bottom-nav">{[['home','Главная','home'],['games','Игры','games'],['tasks','Задания','gift'],['referrals','Рефералы','users'],['profile','Профиль','user']].map(([id,label,ic])=><button key={id} className={page===id?'active':''} onClick={()=>go(id)}><Icon type={ic}/><small>{label}</small></button>)}</nav>;
 const Card=({g})=><button className={'game-card '+g.kind+(g.id==='slots'?' slots-card':'')} onClick={()=>go(g.id==='wheel'?'wheel':g.id==='cases'?'cases':g.id)}>{g.id==='slots'?<><img className="game-card-image" src="/images/slots-card.svg" alt=""/><span className="slots-tile-title">Слоты <b>777</b></span><span className="slots-tile-subtitle">MEGA SPIN</span></>:<>{g.tag&&<span className="tag">{g.tag}</span>}<span className="game-text"><b>{g.name}</b></span><span className="game-art">{g.art}</span><span className="arrow">›</span></>}</button>;
 return <div className="app-shell"><main className="app-inner">
 {page==='home'&&<><Header/><Balance/><section className="games-grid">{games.map(g=><Card key={g.id} g={g}/>)}</section>
 <button className={'daily-banner '+(daily?'claimed':'')} onClick={claim}><span className="daily-art">🎁</span><span className="daily-copy"><b>Ежедневный бонус</b><small>{daily?'Уже получен':'Забрать награду'}</small></span><strong>{daily?'✓':'Забрать'}</strong></button></>}
 {page==='wheel'&&<><Header back/><h1 className="page-title">Колесо фортуны</h1><div className={'wheel '+(spinning?'spinning':'')}><span>⭐</span><span>🎁</span><span>💎</span><span>🪙</span><span>🎉</span><span>🌟</span><b>➤</b></div><button className="gold-button spin-btn" disabled={spinning} onClick={spin}>{spinning?'КРУТИМ...':'КРУТИТЬ ЗА 100 ⭐'}</button>{prize&&<p className="win-message">Твой приз: {prize}</p>}</>}
 {page==='cases'&&<><Header back/><h1 className="page-title">Кейсы и призы</h1><div className="case-feature"><span>🎁</span><div><b>Премиум кейс</b><small>Подарки и кристаллы</small><button className="gold-button" onClick={()=>{if(balance<300){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-300);setOpened(true);setNotice('Кейс открыт!');}}>ОТКРЫТЬ · 300 ⭐</button></div></div>{opened&&<p className="win-message">Новый подарок в коллекции!</p>}</>}
 {page==='games'&&<><Header back/><h1 className="page-title">Игры</h1><section className="games-grid">{games.map(g=><Card key={g.id} g={g}/>)}</section></>}
 {page==='slots'&&<><Header back/><h1 className="page-title">Слоты 777</h1><p className="page-subtitle">Испытай удачу в 3D</p><Slots3D onStart={(bet)=>{if(balance<bet){setNotice('Недостаточно звёзд для этой ставки');return false;}setBalance(v=>v-bet);setNotice('');return true;}} onFinish={(bet,win,multiplier,combo,result)=>{setBalance(v=>v+win);setNotice(win?('Выпало '+combo.join(' ')+' · выигрыш '+win+' ⭐ · x'+multiplier):('Выпало '+combo.join(' ')+' · без выигрыша'));}} onRefund={(bet)=>setBalance(v=>v+bet)} onError={(message)=>setNotice(message)}/></>}
 {page==='tasks'&&<><Header back/><h1 className="page-title">Задания</h1><button className="task-card" onClick={()=>{if(!task){setTask(true);setBalance(v=>v+100);}setNotice(task?'Задание уже выполнено':'+100 ⭐ начислено');}}>Подпишись на новости <b>{task?'✓':'+100 ⭐'}</b></button></>}
 {page==='referrals'&&<><Header back/><h1 className="page-title">Рефералы</h1><div className="case-feature"><span>👥</span><div><b>Приглашай друзей</b><small>Получай бонусы</small><button className="gold-button" onClick={()=>setNotice('Ссылка-приглашение скоро появится')}>ПРИГЛАСИТЬ</button></div></div></>}
 {page==='profile'&&<><Header back/><div className="profile"><span>♛</span><h2>Профиль</h2><small>Lucky Room</small><b>⭐ {balance.toLocaleString('ru-RU')}</b></div><button className="task-card" onClick={()=>go('cases')}>Мои призы　›</button></>}
 {page!=='home'&&<div className="bottom-space"/>}<Nav/>{notice&&<button className="toast" onClick={()=>setNotice('')}>{notice}　×</button>}
 </main></div>;
}
createRoot(document.getElementById('root')).render(<App/>);