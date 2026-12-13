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

function Slots3D({onStart,onFinish}){
 const mountRef=useRef(null), spinRef=useRef(null), [busy,setBusy]=useState(false);
 useEffect(()=>{
  const host=mountRef.current;if(!host)return;
  let renderer,scene,camera,raf,resizeObserver;
  try{
   scene=new THREE.Scene();
   scene.background=new THREE.Color(0x1d1030);
   camera=new THREE.PerspectiveCamera(34,1,.1,100);
   camera.position.set(0,1.25,8.8);
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
   renderer.setSize(host.clientWidth,host.clientHeight);
   renderer.shadowMap.enabled=true;
   renderer.shadowMap.type=THREE.PCFSoftShadowMap;
   renderer.outputColorSpace=THREE.SRGBColorSpace;
   host.appendChild(renderer.domElement);
   scene.add(new THREE.AmbientLight(0xffffff,1.25));
   const key=new THREE.PointLight(0xffd38a,65,18);key.position.set(-3,5,5);scene.add(key);
   const violet=new THREE.PointLight(0xa85cff,38,15);violet.position.set(3,-1,3);scene.add(violet);
   const frame=new THREE.Mesh(new THREE.BoxGeometry(6.4,4.2,.65),new THREE.MeshStandardMaterial({color:0x542a79,metalness:.72,roughness:.25}));
   frame.position.y=.15;scene.add(frame);
   const inner=new THREE.Mesh(new THREE.BoxGeometry(5.55,3.35,.18),new THREE.MeshStandardMaterial({color:0x160d24,metalness:.25,roughness:.4}));
   inner.position.set(0,.15,.39);scene.add(inner);
   const symbols=['7️⃣','🍒','💎','⭐','🔔','🍀'];
   function reelTexture(offset){
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=768;
    const ctx=canvas.getContext('2d');
    const grad=ctx.createLinearGradient(0,0,512,0);grad.addColorStop(0,'#f5d88a');grad.addColorStop(.18,'#fff4ce');grad.addColorStop(.5,'#d9a94d');grad.addColorStop(.82,'#fff0c0');grad.addColorStop(1,'#a96a25');
    ctx.fillStyle=grad;ctx.fillRect(0,0,512,768);
    for(let i=0;i<6;i++){
     const y=i*128;ctx.fillStyle=i%2?'#2b1742':'#38204f';ctx.fillRect(12,y+5,488,118);
     ctx.font='bold 82px Apple Color Emoji, Segoe UI Emoji, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(symbols[(i+offset)%symbols.length],256,y+64);
     ctx.strokeStyle='#f7d889';ctx.lineWidth=5;ctx.strokeRect(13,y+6,486,116);
    }
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.RepeatWrapping;return tex;
   }
   const reels=[];
   for(let i=0;i<3;i++){
    const group=new THREE.Group();group.position.set((i-1)*1.72,.15,.72);scene.add(group);
    const body=new THREE.Mesh(new THREE.CylinderGeometry(.78,.78,2.82,64,1,true),new THREE.MeshStandardMaterial({map:reelTexture(i),metalness:.22,roughness:.3,side:THREE.DoubleSide}));
    body.rotation.z=Math.PI/2;group.add(body);
    const capMat=new THREE.MeshStandardMaterial({color:0xf2c76d,metalness:.85,roughness:.2});
    for(const x of [-.88,.88]){const cap=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.08,48),capMat);cap.rotation.z=Math.PI/2;cap.position.x=x;group.add(cap);}
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.8,.045,12,64),new THREE.MeshStandardMaterial({color:0xffdf91,metalness:.8,roughness:.2,emissive:0x6d3c12,emissiveIntensity:.2}));
    ring.position.x=-.9;ring.rotation.y=Math.PI/2;group.add(ring);
    reels.push(group);
   }
   const topTrim=new THREE.Mesh(new THREE.BoxGeometry(6.15,.12,.16),new THREE.MeshStandardMaterial({color:0xffd77d,metalness:.85,roughness:.22}));topTrim.position.set(0,2.28,.72);scene.add(topTrim);
   const bottomTrim=topTrim.clone();bottomTrim.position.y=-1.98;scene.add(bottomTrim);
   const resize=()=>{if(!host||!renderer)return;const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();};
   resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);
   const clock=new THREE.Clock();
   const render=()=>{raf=requestAnimationFrame(render);const t=clock.getElapsedTime();if(!spinRef.current)reels.forEach((r,i)=>{r.rotation.x=Math.sin(t*.45+i)*.025;});renderer.render(scene,camera);};
   render();
   spinRef.current={reels,renderer};
  }catch(err){console.error('3D slots init failed',err);}
  return ()=>{cancelAnimationFrame(raf);resizeObserver?.disconnect();if(renderer){renderer.dispose();renderer.domElement.remove();}scene?.traverse(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose();});};
 },[]);
 const spin=()=>{
  if(busy||!spinRef.current)return;
  if(onStart?.()===false)return;
  setBusy(true);
  const reels=spinRef.current.reels;
  const starts=reels.map(r=>r.rotation.x);
  const turns=[Math.PI*14,Math.PI*17,Math.PI*20];
  const duration=4300,start=performance.now();
  const tick=now=>{
   const p=Math.min(1,(now-start)/duration);
   reels.forEach((r,i)=>{
    const delay=i*.13;
    const q=Math.max(0,Math.min(1,(p-delay)/(1-delay)));
    const eased=1-Math.pow(1-q,4);
    r.rotation.x=starts[i]+turns[i]*eased;
   });
   if(p<1)requestAnimationFrame(tick);
   else{setBusy(false);onFinish?.();}
  };
  requestAnimationFrame(tick);
 };
 return <div className="slots3d-wrap"><div className="slots3d-stage" ref={mountRef}/><div className="slots3d-glow"/><p className="slots3d-caption">ТРИ БАРАБАНА · ОДИН ШАНС</p><button className="gold-button slots3d-button" disabled={busy} onClick={spin}>{busy?'БАРАБАНЫ КРУТЯТСЯ...':'КРУТИТЬ · 50 ⭐'}</button></div>;
}

function App(){
 const [page,setPage]=useState('home'),[balance,setBalance]=useState(5420),[daily,setDaily]=useState(false),[notice,setNotice]=useState(''),[spinning,setSpinning]=useState(false),[prize,setPrize]=useState(''),[opened,setOpened]=useState(false),[task,setTask]=useState(false);
 const go=p=>{setPage(p);setNotice('');};
 const claim=()=>{if(daily)return;setDaily(true);setBalance(v=>v+150);setNotice('Ежедневный бонус +150 ⭐');};
 const spin=()=>{if(spinning)return;if(balance<100){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-100);setSpinning(true);setTimeout(()=>{const n=[100,150,250,500,1000][Math.floor(Math.random()*5)];setPrize(n+' ⭐');setBalance(v=>v+n);setSpinning(false);setNotice('Поздравляем! Вы выиграли '+n+' ⭐');},1800);};
 const Header=({back=false})=><header className="topbar">{back?<button className="back-btn" onClick={()=>go('home')}><Icon type="back"/></button>:<div className="brand"><span className="crown">♛</span><span><b>Lucky <i>Room</i></b><small>Telegram Mini App</small></span></div>}</header>;
 const Balance=()=><div className="top-info"><button className="balance" onClick={()=>setNotice('Баланс: '+balance+' ⭐')}><span className="tg">➤</span><b>{balance.toLocaleString('ru-RU')}</b><span className="gold-coin">●</span><span className="add"><Icon type="plus"/></span></button></div>;
 const Nav=()=><nav className="bottom-nav">{[['home','Главная','home'],['games','Игры','games'],['tasks','Задания','gift'],['referrals','Рефералы','users'],['profile','Профиль','user']].map(([id,label,ic])=><button key={id} className={page===id?'active':''} onClick={()=>go(id)}><Icon type={ic}/><small>{label}</small></button>)}</nav>;
 const Card=({g})=><button className={'game-card '+g.kind+(g.id==='slots'?' slots-card':'')} onClick={()=>go(g.id==='wheel'?'wheel':g.id==='cases'?'cases':g.id)}>{g.id==='slots'?<img className="game-card-image" src="/images/slots-card.jpg" alt="Слоты — испытай удачу"/>:<>{g.tag&&<span className="tag">{g.tag}</span>}<span className="game-text"><b>{g.name}</b></span><span className="game-art">{g.art}</span><span className="arrow">›</span></>}</button>;
 return <div className="app-shell"><main className="app-inner">
 {page==='home'&&<><Header/><Balance/><section className="games-grid">{games.map(g=><Card key={g.id} g={g}/>)}</section>
 <button className={'daily-banner '+(daily?'claimed':'')} onClick={claim}><span className="daily-art">🎁</span><span className="daily-copy"><b>Ежедневный бонус</b><small>{daily?'Уже получен':'Забрать награду'}</small></span><strong>{daily?'✓':'Забрать'}</strong></button></>}
 {page==='wheel'&&<><Header back/><h1 className="page-title">Колесо фортуны</h1><div className={'wheel '+(spinning?'spinning':'')}><span>⭐</span><span>🎁</span><span>💎</span><span>🪙</span><span>🎉</span><span>🌟</span><b>➤</b></div><button className="gold-button spin-btn" disabled={spinning} onClick={spin}>{spinning?'КРУТИМ...':'КРУТИТЬ ЗА 100 ⭐'}</button>{prize&&<p className="win-message">Твой приз: {prize}</p>}</>}
 {page==='cases'&&<><Header back/><h1 className="page-title">Кейсы и призы</h1><div className="case-feature"><span>🎁</span><div><b>Премиум кейс</b><small>Подарки и кристаллы</small><button className="gold-button" onClick={()=>{if(balance<300){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-300);setOpened(true);setNotice('Кейс открыт!');}}>ОТКРЫТЬ · 300 ⭐</button></div></div>{opened&&<p className="win-message">Новый подарок в коллекции!</p>}</>}
 {page==='games'&&<><Header back/><h1 className="page-title">Игры</h1><section className="games-grid">{games.map(g=><Card key={g.id} g={g}/>)}</section></>}
 {page==='slots'&&<><Header back/><h1 className="page-title">Слоты 777</h1><p className="page-subtitle">Испытай удачу в 3D</p><Slots3D onStart={()=>{if(balance<50){setNotice('Недостаточно звёзд');return false;}setBalance(v=>v-50);setNotice('');return true;}} onFinish={()=>{const n=[0,25,50,100,250][Math.floor(Math.random()*5)];setBalance(v=>v+n);setNotice(n?('Выигрыш: '+n+' ⭐'):'Попробуй ещё раз!');}}/></>}
 {page==='tasks'&&<><Header back/><h1 className="page-title">Задания</h1><button className="task-card" onClick={()=>{if(!task){setTask(true);setBalance(v=>v+100);}setNotice(task?'Задание уже выполнено':'+100 ⭐ начислено');}}>Подпишись на новости <b>{task?'✓':'+100 ⭐'}</b></button></>}
 {page==='referrals'&&<><Header back/><h1 className="page-title">Рефералы</h1><div className="case-feature"><span>👥</span><div><b>Приглашай друзей</b><small>Получай бонусы</small><button className="gold-button" onClick={()=>setNotice('Ссылка-приглашение скоро появится')}>ПРИГЛАСИТЬ</button></div></div></>}
 {page==='profile'&&<><Header back/><div className="profile"><span>♛</span><h2>Профиль</h2><small>Lucky Room</small><b>⭐ {balance.toLocaleString('ru-RU')}</b></div><button className="task-card" onClick={()=>go('cases')}>Мои призы　›</button></>}
 {page!=='home'&&<div className="bottom-space"/>}<Nav/>{notice&&<button className="toast" onClick={()=>setNotice('')}>{notice}　×</button>}
 </main></div>;
}
createRoot(document.getElementById('root')).render(<App/>);