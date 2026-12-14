import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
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
 const mountRef=useRef(null), spinRef=useRef(null), [busy,setBusy]=useState(false), [bet,setBet]=useState(50), [lastResult,setLastResult]=useState(null), [paytableOpen,setPaytableOpen]=useState(false), [stageError,setStageError]=useState('');
 useEffect(()=>{
  const host=mountRef.current;if(!host)return;
  setStageError('');
  let renderer,scene,camera,raf,observer,disposed=false;
  const resources=[];
  try{
   scene=new THREE.Scene();scene.background=new THREE.Color(0x10051f);scene.fog=new THREE.FogExp2(0x160824,.025);
   camera=new THREE.PerspectiveCamera(31,1,.1,100);camera.position.set(.22,.16,13.6);camera.lookAt(0,.04,0);
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(host.clientWidth,host.clientHeight);
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
   renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;host.appendChild(renderer.domElement);
   const roomEnvironment=new RoomEnvironment();const pmrem=new THREE.PMREMGenerator(renderer);const environmentMap=pmrem.fromScene(roomEnvironment,.04).texture;scene.environment=environmentMap;scene.environmentIntensity=.9;resources.push(environmentMap);pmrem.dispose();roomEnvironment.dispose();
   scene.add(new THREE.HemisphereLight(0xe9d8ff,0x18091f,2.1));
   const key=new THREE.DirectionalLight(0xffe3b1,4.2);key.position.set(-5,8,9);key.castShadow=true;key.shadow.mapSize.set(2048,2048);scene.add(key);
   const rimLight=new THREE.PointLight(0xb64cff,180,18);rimLight.position.set(4,2,2);scene.add(rimLight);
   const warmLight=new THREE.PointLight(0xffb84d,145,16);warmLight.position.set(-4,-2,4);scene.add(warmLight);
   const backLight=new THREE.PointLight(0x6724ff,190,15);backLight.position.set(0,3,-3);scene.add(backLight);
   const M=(color,metalness=.3,roughness=.3,emissive=0)=>new THREE.MeshPhysicalMaterial({color,metalness,roughness,emissive,emissiveIntensity:.22,clearcoat:metalness>.72?.62:.82,clearcoatRoughness:Math.max(.06,roughness*.58)});
   const gold=M(0xe7ae50,.94,.19,0x6b3509),brightGold=M(0xffdf91,.9,.16,0x9c641b),darkGold=M(0x80502a,.9,.25),purple=M(0x38134f,.72,.22,0x210536),deep=M(0x160b24,.5,.26),enamel=M(0x552078,.72,.2,0x26083f);
   const box=(parent,w,h,d,x,y,z,material,bevel=0)=>{const radius=Math.min(bevel,w*.44,h*.44,d*.44);const geo=bevel>0?new RoundedBoxGeometry(w,h,d,4,radius):new THREE.BoxGeometry(w,h,d);const mesh=new THREE.Mesh(geo,material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;};
   const sphere=(parent,r,x,y,z,material)=>{const mesh=new THREE.Mesh(new THREE.SphereGeometry(r,24,18),material);mesh.position.set(x,y,z);mesh.castShadow=true;parent.add(mesh);return mesh;};
   const tube=(parent,points,r,material)=>{const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,64,r,10,false),material);mesh.castShadow=true;parent.add(mesh);return mesh;};
   // Cabinet: layered lacquered body, sculpted frame, stepped base and crown.
   const cabinet=new THREE.Group();cabinet.rotation.y=-.075;cabinet.scale.set(.88,.93,1);scene.add(cabinet);
   const shellShape=new THREE.Shape();
   shellShape.moveTo(-3.35,-2.95);shellShape.lineTo(3.35,-2.95);shellShape.quadraticCurveTo(3.6,-2.95,3.6,-2.7);shellShape.lineTo(3.6,2.7);shellShape.quadraticCurveTo(3.6,2.95,3.35,2.95);shellShape.lineTo(-3.35,2.95);shellShape.quadraticCurveTo(-3.6,2.95,-3.6,2.7);shellShape.lineTo(-3.6,-2.7);shellShape.quadraticCurveTo(-3.6,-2.95,-3.35,-2.95);
   const shellGeometry=new THREE.ExtrudeGeometry(shellShape,{depth:.82,steps:1,bevelEnabled:true,bevelSegments:5,bevelSize:.075,bevelThickness:.07,curveSegments:12});
   shellGeometry.translate(0,0,-.41);
   const shell=new THREE.Mesh(shellGeometry,purple);shell.position.y=.05;shell.castShadow=true;shell.receiveShadow=true;cabinet.add(shell);
   box(cabinet,7.08,5.68,.16,0,.05,.48,enamel,.09);
   box(cabinet,6.72,5.25,.12,0,-.03,.59,deep,.055);
   box(cabinet,6.94,.34,1.02,0,-2.92,.02,darkGold,.09);
   box(cabinet,6.72,.2,1.06,0,-3.12,.02,gold,.065);
   box(cabinet,6.4,.13,.96,0,-3.28,.02,brightGold,.045);
   // Modern sculpted side armour: layered enamel, brushed-metal rails and inset light channels.
   for(const side of [-1,1]){
    box(cabinet,.5,5.04,.38,side*3.27,.02,.62,darkGold,.11);
    box(cabinet,.34,4.82,.22,side*3.27,.02,.84,enamel,.075);
    box(cabinet,.055,4.42,.065,side*3.27,.02,.975,brightGold,.022);
    box(cabinet,.026,4.18,.035,side*3.19,.02,.995,M(0xd58cff,.45,.16,0x9b35d4),.012);
    for(const y of [-2.08,-1.04,0,1.04,2.08]){
     const rivet=sphere(cabinet,.075,side*3.27,y,1.015,brightGold);rivet.scale.set(1,.82,.45);
     sphere(cabinet,.032,side*3.27,y,1.055,M(0x9f49d2,.4,.15,0x7a20ad));
    }
    tube(cabinet,[[side*3.0,2.25,.82],[side*3.08,2.4,.84],[side*3.16,2.25,.84]],.025,brightGold);
    tube(cabinet,[[side*3.0,-2.25,.82],[side*3.08,-2.4,.84],[side*3.16,-2.25,.84]],.025,brightGold);
   }
   // Crown canopy and layered crest.
   box(cabinet,5.9,.62,.55,0,2.76,.68,darkGold);
   box(cabinet,5.72,.48,.42,0,2.78,.94,enamel);
   box(cabinet,5.5,.11,.48,0,2.48,.92,brightGold);
   const arch=new THREE.Mesh(new THREE.TorusGeometry(1.48,.16,18,80,Math.PI),gold);arch.position.set(0,2.75,.9);arch.rotation.z=Math.PI;cabinet.add(arch);
   const archInner=new THREE.Mesh(new THREE.TorusGeometry(1.29,.055,12,80,Math.PI),brightGold);archInner.position.set(0,2.75,1.02);archInner.rotation.z=Math.PI;cabinet.add(archInner);
   const crest=new THREE.Group();crest.position.set(0,3.16,.95);cabinet.add(crest);
   const crownBase=new THREE.Mesh(new THREE.CylinderGeometry(.7,.82,.2,10),brightGold);crownBase.position.y=-.08;crest.add(crownBase);
   for(let i=0;i<7;i++){const angle=i*Math.PI*2/7;const spike=new THREE.Mesh(new THREE.ConeGeometry(.16,.55,5),gold);spike.position.set(Math.cos(angle)*.58,.2,Math.sin(angle)*.24);spike.rotation.z=-Math.cos(angle)*.25;crest.add(spike);sphere(crest,.085,Math.cos(angle)*.58,.18,Math.sin(angle)*.24, M(0xd94aff,.35,.14,0x9b20ff));}
   const crestGem=new THREE.Mesh(new THREE.OctahedronGeometry(.25,1),new THREE.MeshPhysicalMaterial({color:0x72d9ff,metalness:.2,roughness:.08,clearcoat:1,emissive:0x1685d8,emissiveIntensity:.3}));crestGem.position.set(0,.12,.22);crest.add(crestGem);
   // Marquee with glowing glass and engraved lettering.
   box(cabinet,3.65,.48,.22,0,2.15,1.02,darkGold);
   box(cabinet,3.48,.36,.13,0,2.15,1.16,M(0x321347,.5,.2,0x8b35bc));
   const signCanvas=document.createElement('canvas');signCanvas.width=1024;signCanvas.height=180;const sx=signCanvas.getContext('2d');
   sx.fillStyle='#321047';sx.fillRect(0,0,1024,180);sx.strokeStyle='#f8d98e';sx.lineWidth=10;sx.strokeRect(8,8,1008,164);sx.textAlign='center';sx.textBaseline='middle';sx.font='900 106px Georgia';sx.fillStyle='#fff0bd';sx.shadowColor='#ffbf4d';sx.shadowBlur=26;sx.fillText('LUCKY 777',512,94);
   const signTex=new THREE.CanvasTexture(signCanvas);signTex.colorSpace=THREE.SRGBColorSpace;const signFace=new THREE.Mesh(new THREE.PlaneGeometry(3.28,.31),new THREE.MeshBasicMaterial({map:signTex}));signFace.position.set(0,2.15,1.24);cabinet.add(signFace);
   const marqueeBulbs=[];for(let i=0;i<19;i++){const x=-2.55+i*.284;const bulb=sphere(cabinet,.047,x,2.48,1.04,M(0xffd16b,.25,.12,0xffa51c));bulb.material.emissiveIntensity=.8;marqueeBulbs.push(bulb);}
   // Window bezel, bevelled gold edges, glass and lower control deck.
   const bezelShape=new THREE.Shape();
   bezelShape.moveTo(-2.70,-1.575);bezelShape.lineTo(2.70,-1.575);bezelShape.quadraticCurveTo(2.91,-1.575,2.91,-1.365);bezelShape.lineTo(2.91,1.365);bezelShape.quadraticCurveTo(2.91,1.575,2.70,1.575);bezelShape.lineTo(-2.70,1.575);bezelShape.quadraticCurveTo(-2.91,1.575,-2.91,1.365);bezelShape.lineTo(-2.91,-1.365);bezelShape.quadraticCurveTo(-2.91,-1.575,-2.70,-1.575);
   const bezelHole=new THREE.Path();
   bezelHole.moveTo(-2.58,-1.385);bezelHole.quadraticCurveTo(-2.73,-1.385,-2.73,-1.235);bezelHole.lineTo(-2.73,1.235);bezelHole.quadraticCurveTo(-2.73,1.385,-2.58,1.385);bezelHole.lineTo(2.58,1.385);bezelHole.quadraticCurveTo(2.73,1.385,2.73,1.235);bezelHole.lineTo(2.73,-1.235);bezelHole.quadraticCurveTo(2.73,-1.385,2.58,-1.385);bezelHole.lineTo(-2.58,-1.385);
   bezelShape.holes.push(bezelHole);
   const bezelGeometry=new THREE.ExtrudeGeometry(bezelShape,{depth:.24,steps:1,bevelEnabled:true,bevelSegments:4,bevelSize:.035,bevelThickness:.025,curveSegments:12});
   const bezel=new THREE.Mesh(bezelGeometry,brightGold);bezel.position.set(0,.05,.98);bezel.castShadow=true;bezel.receiveShadow=true;cabinet.add(bezel);
   box(cabinet,5.40,2.74,.15,0,.05,1.12,deep);
   box(cabinet,5.27,2.61,.08,0,.05,1.22,M(0x21102d,.35,.2));
   for(const y of [1.34,-1.24])box(cabinet,5.35,.045,.08,0,y,1.31,gold);
   for(const x of [-2.66,2.66])box(cabinet,.045,2.55,.08,x,.05,1.31,gold);
   const glass=new THREE.Mesh(new THREE.PlaneGeometry(5.45,2.58),new THREE.MeshPhysicalMaterial({color:0xd8c7ff,transparent:true,opacity:.105,roughness:.12,metalness:.08,clearcoat:1,side:THREE.DoubleSide,depthWrite:false}));glass.position.set(0,.05,2.47);cabinet.add(glass);
   const glare=new THREE.Mesh(new THREE.PlaneGeometry(1.15,2.5),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.065,side:THREE.DoubleSide,depthWrite:false}));glare.position.set(-1.9,.05,2.49);glare.rotation.z=.16;cabinet.add(glare);
   // Symbol sculpture builders: polished, bevelled 3D objects, not emoji.
   const ruby=M(0xd62948,.42,.18,0x69091c),rubyLight=M(0xff7181,.35,.16,0x9d1830),leaf=M(0x48b95a,.22,.3),fruit=M(0xf33b57,.18,.24),rind=M(0x188a50,.25,.26),bellMat=M(0xffc849,.9,.15,0x965100);
   const diamondMat=new THREE.MeshPhysicalMaterial({color:0x62d6ff,metalness:.18,roughness:.055,transmission:.12,thickness:.8,clearcoat:1,clearcoatRoughness:.04,emissive:0x1269c9,emissiveIntensity:.34});
   const builders=[
    ()=>{const g=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(-.42,.5);sh.lineTo(.48,.5);sh.lineTo(.48,.29);sh.lineTo(-.03,-.5);sh.lineTo(-.3,-.5);sh.lineTo(.15,.26);sh.lineTo(-.42,.26);sh.closePath();const geo=new THREE.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:true,bevelSegments:5,steps:1,bevelSize:.07,bevelThickness:.055});const m=new THREE.Mesh(geo,[ruby,rubyLight]);m.scale.set(1.25,1.25,1);m.rotation.z=-.08;m.castShadow=true;g.add(m);const edge=new THREE.Mesh(new THREE.TorusGeometry(.48,.025,8,48),brightGold);edge.position.z=-.1;g.add(edge);return g;},
    ()=>{const g=new THREE.Group();const base=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,.18,10),gold);base.position.y=-.18;g.add(base);const band=new THREE.Mesh(new THREE.TorusGeometry(.43,.05,12,48),brightGold);band.rotation.x=Math.PI/2;band.position.y=-.08;g.add(band);for(let j=0;j<5;j++){const x=-.36+j*.18;const p=new THREE.Mesh(new THREE.ConeGeometry(.11,.48,5),gold);p.position.set(x,.17+(j%2)*.08,0);g.add(p);}const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.16,1),diamondMat);gem.position.set(0,.02,.13);g.add(gem);return g;},
    ()=>{const g=new THREE.Group();const d=new THREE.Mesh(new THREE.OctahedronGeometry(.47,1),diamondMat);d.scale.set(1.18,.92,.72);d.rotation.z=Math.PI/4;g.add(d);const glint=new THREE.Mesh(new THREE.OctahedronGeometry(.13,0),new THREE.MeshBasicMaterial({color:0xffffff}));glint.position.set(-.16,.23,.32);g.add(glint);return g;},
    ()=>{const g=new THREE.Group();const profile=[new THREE.Vector2(.07,.42),new THREE.Vector2(.17,.34),new THREE.Vector2(.25,.12),new THREE.Vector2(.39,-.12),new THREE.Vector2(.4,-.25),new THREE.Vector2(.34,-.31),new THREE.Vector2(.07,-.31)];g.add(new THREE.Mesh(new THREE.LatheGeometry(profile,48),bellMat));const rim=new THREE.Mesh(new THREE.TorusGeometry(.36,.05,12,48),brightGold);rim.position.y=-.27;g.add(rim);sphere(g,.1,0,.43,0,gold);return g;},
    ()=>{const g=new THREE.Group();const a=new THREE.Mesh(new THREE.SphereGeometry(.44,32,24),rind);a.scale.set(1.08,.78,.45);g.add(a);const b=new THREE.Mesh(new THREE.SphereGeometry(.37,32,24),fruit);b.scale.set(1.08,.78,.46);b.position.z=.045;g.add(b);for(let i=0;i<5;i++)sphere(g,.025,(i-2)*.13,Math.sin(i*1.3)*.12,.24,M(0x32132b,.1,.4));return g;},
    ()=>{const g=new THREE.Group();for(let i=0;i<2;i++){const x=i? .2:-.2;const berry=sphere(g,.24,x,-.12,0,ruby);berry.scale.y=.92;const curve=new THREE.QuadraticBezierCurve3(new THREE.Vector3(x,.08,0),new THREE.Vector3(x*.7,.47,.02),new THREE.Vector3(0,.5,.03));g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,16,.025,8,false),gold));}const l=sphere(g,.17,.12,.38,0,leaf);l.scale.set(1.5,.35,.5);l.rotation.z=-.3;return g;}
   ];
   const reels=[];
   const reelTileMaterials=[M(0x4a243e,.42,.2,0x240819),M(0x38264f,.42,.2,0x160c28),M(0x153b58,.48,.18,0x06233d),M(0x59401d,.58,.19,0x2b1604),M(0x24482f,.36,.22,0x0d2917),M(0x542337,.4,.2,0x2a0715)];
   for(let i=0;i<3;i++){
    const reel=new THREE.Group();reel.position.set((i-1)*1.78,.04,1.03);reel.rotation.x=[1,3,5][i]*Math.PI/4;cabinet.add(reel);
    const drum=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,1.52,72,1,true),M(0x271332,.72,.22));drum.rotation.z=Math.PI/2;reel.add(drum);
    const barrelBand=new THREE.Mesh(new THREE.TorusGeometry(1.19,.026,12,80),gold);barrelBand.rotation.y=Math.PI/2;reel.add(barrelBand);
    // Eight indexed positions per drum expose the center symbol and one row above/below.
    for(let n=0;n<8;n++){
     const angle=n*Math.PI/4;const symbolIndex=n%6;const y=1.32*Math.sin(angle),z=1.32*Math.cos(angle);
     const tile=new THREE.Mesh(new RoundedBoxGeometry(1.02,.91,.09,4,.045),reelTileMaterials[symbolIndex]);tile.position.set(0,y,z);tile.rotation.x=-angle;tile.castShadow=true;tile.receiveShadow=true;reel.add(tile);
     const rim=new THREE.Mesh(new THREE.BoxGeometry(1.08,.045,.06),gold);rim.position.set(0,y-.47,z+.012);rim.rotation.x=-angle;reel.add(rim);
     const icon=new THREE.Group();icon.position.set(0,y,z+.135);icon.rotation.x=-angle;icon.scale.setScalar(symbolIndex===0? .82:.68);icon.add(builders[symbolIndex]());reel.add(icon);
    }
    for(const x of [-.82,.82]){const cap=new THREE.Mesh(new THREE.CylinderGeometry(.94,.94,.09,64),gold);cap.rotation.z=Math.PI/2;cap.position.x=x;reel.add(cap);const ring=new THREE.Mesh(new THREE.TorusGeometry(.92,.055,14,80),brightGold);ring.rotation.y=Math.PI/2;ring.position.x=x;reel.add(ring);}
    reels.push(reel);
   }
   // Real gaps between the three independent drums, finished with metal dividers.
   for(const x of [-2.67,-.89,.89,2.67]){
    const divider=box(cabinet,.065,2.55,.095,x,.05,2.34,brightGold);
    divider.material=brightGold;
    const pin=sphere(cabinet,.075,x,1.29,2.36,brightGold);pin.scale.set(1,.72,.55);
    sphere(cabinet,.075,x,-1.19,2.36,brightGold).scale.set(1,.72,.55);
   }
   // Side jewel clusters, coin-like rivets, carved base and lever.
   const crystal=(x,y,z,size,color)=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(size,1),new THREE.MeshPhysicalMaterial({color,metalness:.2,roughness:.07,transmission:.12,thickness:.5,clearcoat:1,emissive:color,emissiveIntensity:.18}));m.position.set(x,y,z);m.rotation.set(.3+x,.5+y,.2);m.castShadow=true;cabinet.add(m);return m;};
   crystal(-3.05,-2.25,1.0,.31,0x58caff);crystal(-2.82,-2.45,1.02,.2,0xb44aff);crystal(3.05,-2.25,1,.31,0x58caff);crystal(2.82,-2.45,1.02,.2,0xb44aff);
   // Jewel-studded payout fascia and control console.
   box(cabinet,5.7,.52,.42,0,-1.91,.95,darkGold);box(cabinet,5.48,.36,.34,0,-1.91,1.16,enamel);
   for(let i=0;i<11;i++){const x=-2.35+i*.47;sphere(cabinet,.045,x,-1.91,1.36,i%2?brightGold:M(0xc45cff,.35,.15,0x8b22cf));}
   box(cabinet,3.5,.47,.5,0,-2.53,.8,purple);box(cabinet,3.35,.1,.53,0,-2.79,.83,gold);
   for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.16,.2,.13,32),i===1?brightGold:M(0x9b50cf,.75,.2));b.position.set((i-1)*.82,-2.47,1.12);cabinet.add(b);sphere(cabinet,.08,(i-1)*.82,-2.38,1.12,brightGold);}
   // A small side lever with a ruby grip.
   const lever=new THREE.Group();lever.position.set(3.12,-1.05,.9);cabinet.add(lever);const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,.92,20),brightGold);shaft.rotation.z=-.3;shaft.position.y=.32;lever.add(shaft);sphere(lever,.2,.18,.78,.0,ruby);
   // Ambient treasure-room dressing behind the machine.
   const floor=new THREE.Mesh(new THREE.CircleGeometry(8,96),M(0x241033,.5,.38));floor.rotation.x=-Math.PI/2;floor.position.set(0,-3.62,-1.4);scene.add(floor);
   const plinth=new THREE.Mesh(new THREE.CylinderGeometry(3.35,3.58,.22,96),M(0x2a123e,.82,.2));plinth.position.set(0,-3.43,-.48);plinth.castShadow=true;plinth.receiveShadow=true;scene.add(plinth);
   const plinthRim=new THREE.Mesh(new THREE.TorusGeometry(3.39,.075,14,96),brightGold);plinthRim.rotation.x=Math.PI/2;plinthRim.position.set(0,-3.31,-.48);scene.add(plinthRim);
   for(const side of [-1,1]){
    const column=new THREE.Group();column.position.set(side*4.15,.05,-2.65);scene.add(column);
    const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.14,.22,6.65,20),M(0x3c2051,.78,.24));shaft.castShadow=true;column.add(shaft);
    for(const y of [-2.75,-1.8,1.8,2.75]){const band=new THREE.Mesh(new THREE.TorusGeometry(.23,.055,12,48),brightGold);band.rotation.x=Math.PI/2;band.position.y=y;column.add(band);}
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(.34,.25,.34,12),gold);cap.position.y=3.35;column.add(cap);
    const crownGem=new THREE.Mesh(new THREE.OctahedronGeometry(.22,1),diamondMat);crownGem.position.set(0,3.62,.02);column.add(crownGem);
   }
   const particles=[];
   for(let i=0;i<24;i++){const x=(Math.random()-.5)*10,y=(Math.random()-.5)*7;const particle=sphere(scene,.018+Math.random()*.028,x,y,-1.8,M(i%2?0xd58cff:0xffd889,.2,.2,i%2?0x9c36cf:0x9e6b20));particle.userData.phase=Math.random()*6.28;particles.push(particle);}
   // Camera-ready framing and soft animation.
   const resize=()=>{if(disposed||!renderer)return;const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();};
   observer=new ResizeObserver(resize);observer.observe(host);resize();
   const idleAngles=reels.map(r=>r.rotation.x);const clock=new THREE.Clock();const render=()=>{if(disposed)return;raf=requestAnimationFrame(render);const t=clock.getElapsedTime();if(!spinRef.current?.spinning){const base=spinRef.current?.idleAngles||idleAngles;reels.forEach((r,i)=>{r.rotation.x=base[i]+Math.sin(t*.48+i*1.4)*.0025;});}particles.forEach((p,i)=>{p.position.y+=Math.sin(t*.8+p.userData.phase)*.00055;p.rotation.y=t*.16+i*.08;});marqueeBulbs.forEach((b,i)=>{b.material.emissiveIntensity=.55+.35*(.5+.5*Math.sin(t*2.6+i*.58));});crest.rotation.z=Math.sin(t*.55)*.012;crestGem.rotation.y=t*.5;lever.rotation.z=spinRef.current?.spinning?-.07+Math.sin(t*9)*.025:Math.sin(t*.7)*.012;renderer.render(scene,camera);};spinRef.current={reels,renderer,idleAngles,spinning:false};render();
  }catch(err){console.error('3D slots init failed',err);setStageError('Не удалось загрузить 3D-автомат. Обнови экран и попробуй снова.');}
  return ()=>{disposed=true;cancelAnimationFrame(raf);observer?.disconnect();if(renderer){renderer.dispose();renderer.domElement.remove();}scene?.traverse(o=>{o.geometry?.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});resources.forEach(resource=>resource.dispose?.());};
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
  const game=spinRef.current;
  if(busy)return;
  if(!game||!Array.isArray(game.reels)||game.reels.length!==3){onError?.(stageError||'3D-автомат ещё загружается.');return;}
  if(onStart?.(bet)===false)return;
  setBusy(true);setLastResult(null);game.spinning=true;
  const reels=game.reels;
  let motionActive=true,motionFrame=0;
  const motionStarts=reels.map(r=>r.rotation.x);
  const motionOrigin=performance.now();
  const ramp=.42,acceleration=44;
  const spinMotion=now=>{
   if(!motionActive)return;
   const seconds=(now-motionOrigin)/1000;
   const angle=seconds<=ramp ? 0.5*acceleration*seconds*seconds : 0.5*acceleration*ramp*ramp+(seconds-ramp)*acceleration*ramp;
   reels.forEach((r,i)=>{r.rotation.x=motionStarts[i]+angle*(1+i*.075);});
   motionFrame=requestAnimationFrame(spinMotion);
  };
  motionFrame=requestAnimationFrame(spinMotion);
  const ensureVisibleSpin=async()=>{
   const remaining=1350-(performance.now()-motionOrigin);
   if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining));
  };
  const settleReels=(destinations,duration,stagger=true)=>{
   motionActive=false;cancelAnimationFrame(motionFrame);
   const starts=reels.map(r=>r.rotation.x),started=performance.now();
   return new Promise(resolve=>{
    const tick=now=>{
     const p=Math.min(1,(now-started)/duration);
     reels.forEach((r,i)=>{
      const delay=stagger?i*.13:0;
      const q=Math.max(0,Math.min(1,(p-delay)/(1-delay)));
      const eased=1-Math.pow(1-q,5);
      r.rotation.x=starts[i]+(destinations[i]-starts[i])*eased;
     });
     if(p<1)requestAnimationFrame(tick);
     else{reels.forEach((r,i)=>{r.rotation.x=destinations[i];});resolve();}
    };
    requestAnimationFrame(tick);
   });
  };
  try{
   let clientSeed=localStorage.getItem('lucky_slots_client_seed');
   if(!clientSeed){const bytes=crypto.getRandomValues(new Uint8Array(24));clientSeed=hex(bytes);localStorage.setItem('lucky_slots_client_seed',clientSeed);}
   const nonce=Number(localStorage.getItem('lucky_slots_nonce')||'0')+1;
   localStorage.setItem('lucky_slots_nonce',String(nonce));
   const post=async body=>{
    const response=await fetch('/api/slots/spin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const data=await response.json().catch(()=>({error:'Сервер вернул некорректный ответ'}));
    if(!response.ok)throw new Error(data.error||'Ошибка проверки розыгрыша');
    return data;
   };
   const prepared=await post({action:'prepare',clientSeed,nonce});
   setLastResult({pending:true,commit:prepared.serverSeedHash,clientSeed,nonce});
   const proof=await post({action:'resolve',ticket:prepared.ticket});
   const verified=await verifyFairResult(proof.serverSeed,clientSeed,nonce,prepared.serverSeedHash);
   if(!Array.isArray(verified)||verified.length!==3||!Array.isArray(proof.indexes)||verified.some((v,i)=>v!==proof.indexes[i]))throw new Error('Проверка честности не пройдена');
   await ensureVisibleSpin();
   const indexes=proof.indexes;
   const turn= Math.PI*2;
   const targets=indexes.map((index,i)=>{
    const current=reels[i].rotation.x;
    const desired=index*turn/8;
    const forward=((desired-(current%turn))+turn)%turn;
    return current+forward+(2.5+i*1.05)*turn;
   });
   await settleReels(targets,2150,true);
   game.idleAngles=reels.map(r=>r.rotation.x);
   const result=calculatePayout(indexes),combo=indexes.map(index=>symbols[index]);
   const win=Math.floor(bet*result.multiplier);
   game.spinning=false;setBusy(false);
   setLastResult({combo,win,multiplier:result.multiplier,label:result.label,commit:prepared.serverSeedHash,serverSeed:proof.serverSeed,clientSeed,nonce,verified:true});
   onFinish?.(bet,win,result.multiplier,combo,{...result,proof});
  }catch(error){
   console.error('Slot spin failed',error);
   await ensureVisibleSpin();
   const stopped=reels.map(r=>Math.round(r.rotation.x/(Math.PI/4))*(Math.PI/4));
   await settleReels(stopped,560,false);
   game.idleAngles=reels.map(r=>r.rotation.x);
   game.spinning=false;setBusy(false);onRefund?.(bet);
   setLastResult(null);onError?.(error.message||'Не удалось завершить розыгрыш');
  }
 };
 return <div className="slots3d-wrap">
  <div className="slots3d-stage" ref={mountRef}/>
  {stageError&&<div className="slots-stage-error">{stageError}</div>}

  <div className="bet-panel"><div className="bet-heading"><b>ТВОЯ СТАВКА</b><span>Выбери размер вращения</span></div><div className="bet-options">{[10,25,50,100,250,500].map(v=><button key={v} className={bet===v?'bet-chip selected':'bet-chip'} disabled={busy} onClick={()=>setBet(v)}>{v} <i>⭐</i></button>)}</div><div className="bet-summary"><span>Ставка</span><b>{bet} ⭐</b></div></div>
  <button className="gold-button slots3d-button" disabled={busy} onClick={spin}><span className="slots-spin-icon">✦</span>{busy?'БАРАБАНЫ КРУТЯТСЯ...':`ВРАЩАТЬ · ${bet} ⭐`}<span className="slots-spin-icon">✦</span></button>
  <button className={'slots-paytable-toggle '+(paytableOpen?'open':'')} onClick={()=>setPaytableOpen(v=>!v)} aria-expanded={paytableOpen}>
   <span><b>Таблица выплат</b><small>Символы и множители</small></span><i>{paytableOpen?'−':'＋'}</i>
  </button>
  {paytableOpen&&<div className="slots-paytable slots-paytable-expanded">
   <div className="slots-paytable-title">ВЫПЛАТЫ ЗА ТРИ ОДИНАКОВЫХ СИМВОЛА</div>
   <div className="slots-paytable-grid"><div><b>7 7 7</b><span>×100</span></div><div><b>👑 👑 👑</b><span>×50</span></div><div><b>💎 💎 💎</b><span>×25</span></div><div><b>🔔 🔔 🔔</b><span>×15</span></div><div><b>🍉 🍉 🍉</b><span>×10</span></div><div><b>🍒 🍒 🍒</b><span>×5</span></div></div>
   <p>Пара семёрок ×2 · пара бриллиантов ×1.5 · пара корон ×1.2</p>
   <p>Выигрыш начисляется в виртуальных ⭐ сразу после подтверждения результата.</p>
  </div>}
  {lastResult?.pending&&<div className="slots-proof"><b>ПРОВЕРКА РОЗЫГРЫША</b><small>Хеш до вращения: {lastResult.commit}</small><small>Client seed: {lastResult.clientSeed}</small><small>Nonce: {lastResult.nonce}</small><span>Результат фиксируется сервером…</span></div>}
  {lastResult?.verified&&<><div className={'slots-result '+(lastResult.win>0?'slots-result-win':'slots-result-loss')}><div className="slots-result-kicker">{lastResult.win>0?'ПРИЗ ЗАЧИСЛЕН':'РЕЗУЛЬТАТ РОЗЫГРЫША'}</div><div className="slots-result-symbols">{lastResult.combo.map((symbol,index)=><span key={index}>{symbol}</span>)}</div><b>{lastResult.label}</b><small>{lastResult.win>0?'+':''}{lastResult.win} ⭐ · x{lastResult.multiplier}</small></div><div className="slots-proof"><b>ПРОВЕРКА РОЗЫГРЫША <i>✓ ПОДТВЕРЖДЕНО</i></b><small>Server seed: {lastResult.serverSeed}</small><small>SHA-256: {lastResult.commit}</small><small>Client seed: {lastResult.clientSeed}</small><small>Nonce: {lastResult.nonce}</small></div></>}<p className="slots3d-footnote">Демо-режим · виртуальные звёзды</p>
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
 {page==='slots'&&<><Header back/><Slots3D onStart={(bet)=>{if(balance<bet){setNotice('Недостаточно звёзд для этой ставки');return false;}setBalance(v=>v-bet);setNotice('');return true;}} onFinish={(bet,win,multiplier,combo,result)=>{setBalance(v=>v+win);setNotice(win?('Выпало '+combo.join(' ')+' · выигрыш '+win+' ⭐ · x'+multiplier):('Выпало '+combo.join(' ')+' · без выигрыша'));}} onRefund={(bet)=>setBalance(v=>v+bet)} onError={(message)=>setNotice(message)}/></>}
 {page==='tasks'&&<><Header back/><h1 className="page-title">Задания</h1><button className="task-card" onClick={()=>{if(!task){setTask(true);setBalance(v=>v+100);}setNotice(task?'Задание уже выполнено':'+100 ⭐ начислено');}}>Подпишись на новости <b>{task?'✓':'+100 ⭐'}</b></button></>}
 {page==='referrals'&&<><Header back/><h1 className="page-title">Рефералы</h1><div className="case-feature"><span>👥</span><div><b>Приглашай друзей</b><small>Получай бонусы</small><button className="gold-button" onClick={()=>setNotice('Ссылка-приглашение скоро появится')}>ПРИГЛАСИТЬ</button></div></div></>}
 {page==='profile'&&<><Header back/><div className="profile"><span>♛</span><h2>Профиль</h2><small>Lucky Room</small><b>⭐ {balance.toLocaleString('ru-RU')}</b></div><button className="task-card" onClick={()=>go('cases')}>Мои призы　›</button></>}
 {page!=='home'&&<div className="bottom-space"/>}<Nav/>{notice&&<button className="toast" onClick={()=>setNotice('')}>{notice}　×</button>}
 </main></div>;
}
createRoot(document.getElementById('root')).render(<App/>);