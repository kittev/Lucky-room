import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Sparkles,Gift,Users,Trophy,Star,Copy,Check,ShieldCheck,Ticket} from 'lucide-react';
import './style.css';

const prizes=[
 {name:'Telegram Gift',desc:'Коллекционный подарок',emoji:'🎁',kind:'подарок'},
 {name:'50 Luck Points',desc:'Внутренние очки',emoji:'💎',kind:'очки'},
 {name:'Rare Gift',desc:'Редкий цифровой подарок',emoji:'🧸',kind:'подарок'},
 {name:'25 Luck Points',desc:'Внутренние очки',emoji:'✨',kind:'очки'},
 {name:'Mystery Box',desc:'Сюрпризная награда',emoji:'📦',kind:'подарок'},
 {name:'10 Luck Points',desc:'Внутренние очки',emoji:'🌟',kind:'очки'}
];
function App(){
 const [tab,setTab]=useState('spin'),[turns,setTurns]=useState(1),[points,setPoints]=useState(120),[angle,setAngle]=useState(0),[busy,setBusy]=useState(false),[history,setHistory]=useState([]),[msg,setMsg]=useState(''),[daily,setDaily]=useState(false),[copied,setCopied]=useState(false);
 const link='https://t.me/LuckyRoomBot?start=ref_demo';
 function spin(){if(!turns||busy)return;setBusy(true);setMsg('');setAngle(a=>a+1800+Math.random()*1000);setTimeout(()=>{const p=prizes[Math.floor(Math.random()*prizes.length)];setTurns(n=>n-1);if(p.kind==='очки')setPoints(n=>n+Number(p.name.split(' ')[0]));setHistory(h=>[{...p,time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})},...h].slice(0,6));setBusy(false);setMsg('В демо выпало: '+p.name);},2500)}
 function dailyBonus(){if(daily)return;setDaily(true);setTurns(n=>n+1);setMsg('Добавлен бесплатный прокрут!')}
 async function copy(){try{await navigator.clipboard.writeText(link);setCopied(true);setTimeout(()=>setCopied(false),1500)}catch{setMsg('Ссылка: '+link)}}
 return <div className="shell">
  <header><div className="brand"><span className="logo"><Sparkles/></span><div><b>LUCKY ROOM</b><small>YOUR DAILY DROP</small></div></div><div className="user"><span>LR</span> Гость</div></header>
  <section className="hero"><div><div className="eyebrow">✦ DAILY LUCK CLUB</div><h1>Твой шанс.<br/><em>Твой Lucky Room.</em></h1><p>Крути каждый день, приглашай друзей и собирай цифровые коллекции.</p><div className="stats"><div><b>{turns}</b><small>доступно прокрутов</small></div><div><b>{points}</b><small>luck points</small></div></div></div><div className="hero-gift">🎁<i>✦</i><i>✧</i></div></section>
  <nav>{[['spin','Рулетка',Sparkles],['prizes','Призы',Gift],['friends','Друзья',Users],['profile','Профиль',Trophy]].map(([id,label,Icon])=><button className={tab===id?'active':''} onClick={()=>setTab(id)}><Icon size={16}/>{label}</button>)}</nav>
  {tab==='spin'&&<><div className="section-title"><div><div className="eyebrow">THE DAILY SPIN</div><h2>Рулетка удачи</h2></div><span className="tag">БЕСПЛАТНЫЙ ПРОКРУТ</span></div>
   <section className="game"><div className="wheel-area"><div className="pointer"></div><div className="wheel" style={{transform:`rotate(${angle}deg)`}}>{prizes.map((p,i)=><div className="sector" style={{'--i':i}}><span>{p.emoji}</span><small>{p.name}</small></div>)}<div className="hub">LUCKY<b>SPIN</b></div></div></div>
    <div className="game-copy"><span className="free">✦ FREE TO PLAY</span><h3>Один день —<br/>один шанс!</h3><p>Получай бесплатный прокрут ежедневно. Платные попытки за Stars пока не активны.</p><button className="primary" disabled={!turns||busy} onClick={spin}>{busy?'КРУТИМ…':turns?'КРУТИТЬ РУЛЕТКУ':'ПРОКРУТ ИСПОЛЬЗОВАН'}</button><button className="secondary" disabled={daily} onClick={dailyBonus}><Ticket size={16}/>{daily?'Ежедневный бонус получен':'Забрать бонусный прокрут'}</button>
     <div className="stars-box"><div className="stars-icon"><Star fill="currentColor"/></div><div><b>Прокруты за Stars</b><small>Модуль предусмотрен · платежи отключены</small></div><span className="soon">СКОРО</span></div>
     {msg&&<div className="message">{msg}</div>}<div className="disclaimer"><ShieldCheck size={14}/> Демоверсия: очки не имеют денежной стоимости, призы пока не выдаются.</div>
    </div></section>
   <section className="lower"><div className="panel"><div className="panel-head">Последние результаты <small>ИСТОРИЯ</small></div>{history.length?history.map(x=><div className="history"><span>{x.emoji}</span><b>{x.name}</b><small>{x.time}</small></div>):<p className="muted">Здесь появятся результаты твоих прокрутов.</p>}</div><div className="panel"><div className="panel-head">Задание дня <small>+1 SPIN</small></div><div className="sun">☀️</div><b>Возвращайся завтра</b><p className="muted">Ежедневный бонус поможет поддерживать серию.</p><div className="progress"><i style={{width:daily?'100%':'45%'}}/></div></div></section>
  </>}
  {tab==='prizes'&&<section className="content"><div className="eyebrow">COLLECT YOUR FAVORITES</div><h2>Витрина призов</h2><p className="muted">Концепция будущих наград. Выдача подарков и NFT будет добавлена только после юридической проверки и проверки правил платформы.</p><div className="prize-grid">{[['🎁','Telegram Gifts','Цифровые подарки Telegram','LIMITED'],['💎','Collectible NFT','Коллекционные цифровые предметы','RARE'],['✨','Luck Points','Внутренние очки приложения','COMMON'],['📦','Mystery Box','Сюрпризная категория','SPECIAL']].map(x=><article><small>{x[3]}</small><div>{x[0]}</div><b>{x[1]}</b><p>{x[2]}</p><label>ПЛАНИРУЕТСЯ</label></article>)}</div></section>}
  {tab==='friends'&&<section className="content"><div className="eyebrow">GROW THE ROOM</div><h2>Приглашай друзей</h2><p className="muted">Поделись ссылкой и зови друзей. В демо реферальные начисления не активны.</p><div className="invite"><div className="invite-icon"><Users/></div><h3>Вместе веселее</h3><p>Приглашай друзей в Lucky Room и открывай новые активности.</p><div className="copy"><span>{link}</span><button onClick={copy}>{copied?<Check/>:<Copy/>}</button></div><div className="stats centered"><div><b>0</b><small>приглашено в демо</small></div><div><b>0</b><small>бонусов начислено</small></div></div></div></section>}
  {tab==='profile'&&<section className="content"><div className="eyebrow">YOUR ROOM</div><h2>Твой профиль</h2><div className="profile"><div className="avatar">LR</div><div><b>Гость Lucky Room</b><p className="muted">Telegram-профиль подключим на следующем этапе</p></div></div><div className="profile-stats"><div><small>Luck Points</small><b>{points}</b></div><div><small>Прокруты</small><b>{history.length}</b></div><div><small>Приглашения</small><b>0</b></div></div><div className="legal"><ShieldCheck/>Это демонстрационный интерфейс. Баланс и результаты хранятся в браузере и не являются реальными активами.</div></section>}
  <footer><b>✦ LUCKY ROOM</b><span>Demo build · 2026</span></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
