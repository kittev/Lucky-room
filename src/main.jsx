import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const games = [
  {id:'slots',tag:'HOT 🔥',name:'Слоты 777',desc:'Джекпот до x10,000!',art:'🎰',kind:'slots'},
  {id:'wheel',tag:'FREE 🎁',name:'Колесо фортуны',desc:'Фриспин каждые 24ч',art:'🎡',kind:'wheel'},
  {id:'crash',tag:'X100 🚀',name:'Краш-Ракета',desc:'Успей забрать до взрыва!',art:'🚀',kind:'rocket'},
  {id:'plinko',tag:'NEW ✨',name:'Плинко',desc:'Шары и множители',art:'🔺',kind:'plinko'},
  {id:'roulette',tag:'',name:'Рулетка',desc:'Ставки на числа и цвет',art:'🎯',kind:'roulette'},
  {id:'cases',tag:'',name:'Кейсы и Призы',desc:'Открывай и выигрывай',art:'🎁',kind:'chest'}
];
const Icon=({type})=>{
 const p={home:<><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,games:<><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 10v4m-2-2h4m6-1h.01M18 13h.01"/></>,gift:<><path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15"/><path d="M12 6C7 6 5 2 8 2c3 0 4 4 4 4Zm0 0c5 0 7-4 4-4-3 0-4 4-4 4Z"/></>,users:<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,user:<><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.2-6 8-6s7.5 2 8 6"/></>,back:<path d="m15 18-6-6 6-6M9 12h11"/>,plus:<path d="M12 5v14M5 12h14"/>};
 return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{p[type]}</svg>;
};
function App(){
 const [page,setPage]=useState('home'),[balance,setBalance]=useState(5420),[daily,setDaily]=useState(false),[notice,setNotice]=useState(''),[spinning,setSpinning]=useState(false),[prize,setPrize]=useState(''),[opened,setOpened]=useState(false),[task,setTask]=useState(false);
 const go=p=>{setPage(p);setNotice('');};
 const claim=()=>{if(daily)return;setDaily(true);setBalance(v=>v+150);setNotice('Ежедневный бонус +150 ⭐');};
 const spin=()=>{if(spinning)return;if(balance<100){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-100);setSpinning(true);setTimeout(()=>{const n=[100,150,250,500,1000][Math.floor(Math.random()*5)];setPrize(n+' ⭐');setBalance(v=>v+n);setSpinning(false);setNotice('Поздравляем! Вы выиграли '+n+' ⭐');},1800);};
 const Header=({back=false})=><header className="topbar">{back?<button className="back-btn" onClick={()=>go('home')}><Icon type="back"/></button>:<div className="brand"><span className="crown">♛</span><span><b>Lucky <i>Room</i></b><small>Telegram Mini App</small></span></div>}<div className="header-actions"><span className="online"><i/>12,480 онлайн</span><button className="dots" onClick={()=>setNotice('Lucky Room · демо-версия')}>•••</button><button className="close" onClick={()=>setNotice('Демо-версия Lucky Room')}>×</button></div></header>;
 const Balance=()=><div className="top-info"><div className="vip"><div><b>⭐ VIP 2</b><span>•　1,420 / 2,500 XP</span></div><div className="xp"><i/></div></div><button className="balance" onClick={()=>setNotice('Демо-баланс: '+balance+' ⭐')}><span className="tg">➤</span><b>{balance.toLocaleString('ru-RU')}</b><span className="gold-coin">●</span><span className="add"><Icon type="plus"/></span></button></div>;
 const Nav=()=><nav className="bottom-nav">{[['home','Главная','home'],['games','Игры','games'],['tasks','Задания','gift'],['referrals','Рефералы','users'],['profile','Профиль','user']].map(([id,label,ic])=><button key={id} className={page===id?'active':''} onClick={()=>go(id)}><Icon type={ic}/><small>{label}</small></button>)}</nav>;
 const Card=({g})=><button className={'game-card '+g.kind} onClick={()=>go(g.id==='wheel'?'wheel':g.id==='cases'?'cases':g.id)}>{g.tag&&<span className="tag">{g.tag}</span>}<span className="game-text"><b>{g.name}</b><small>{g.desc}</small></span><span className="game-art">{g.art}</span><span className="arrow">›</span></button>;
 return <div className="app-shell"><main className="app-inner">
 {page==='home'&&<><Header/><Balance/><div className="ticker"><b>🔥 LIVE:</b> @Player_77 выиграл 1,250 🟡 в Слотах!　·　@crypto_boss сорвал x4.8 в Ракете!</div>
 <section className="jackpot"><div className="jackpot-copy"><b>СУПЕР ДЖЕКПОТ 💰</b><strong>1,250,000 <i>●</i></strong><small>Крути слоты и сорви главный куш!</small><button onClick={()=>go('slots')}>КРУТИТЬ СЛОТЫ　›</button></div><div className="jackpot-art">🎰<span>✦</span><i>🪙</i></div></section>
 <section className="games-grid">{games.map(g=><Card key={g.id} g={g}/>)}</section>
 <button className={'daily-banner '+(daily?'claimed':'')} onClick={claim}><span className="daily-art">🎁</span><span className="daily-copy"><b>Ежедневный бонус</b><small>{daily?'Ты уже забрал свой бонус!':'Забирай до 10,000 🟡 каждый день!'}</small></span><strong>{daily?'Забрано ✓':'Забрать'}</strong></button></>}
 {page==='wheel'&&<><Header back/><h1 className="page-title">Колесо фортуны</h1><p className="page-subtitle">Испытай удачу и забери приз!</p><div className={'wheel '+(spinning?'spinning':'')}><span>⭐</span><span>🎁</span><span>💎</span><span>🪙</span><span>🎉</span><span>🌟</span><b>➤</b></div><button className="gold-button spin-btn" disabled={spinning} onClick={spin}>{spinning?'КРУТИМ...':'КРУТИТЬ ЗА 100 ⭐'}</button>{prize&&<p className="win-message">🎉 Твой приз: {prize}</p>}</>}
 {page==='cases'&&<><Header back/><h1 className="page-title">Кейсы и призы</h1><p className="page-subtitle">Открывай кейсы и собирай подарки</p><div className="case-feature"><span>🎁</span><div><b>Премиум кейс</b><small>Подарки, кристаллы и сюрпризы</small><button className="gold-button" onClick={()=>{if(balance<300){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-300);setOpened(true);setNotice('Кейс открыт!');}}>ОТКРЫТЬ · 300 ⭐</button></div></div>{opened&&<p className="win-message">🎁 Новый подарок в коллекции!</p>}</>}
 {page==='games'&&<><Header back/><h1 className="page-title">Все игры</h1><section className="games-grid">{games.map(g=><Card key={g.id} g={g}/>)}</section></>}
 {page==='slots'&&<><Header back/><h1 className="page-title">Слоты 777</h1><div className="slot-machine">7️⃣　7️⃣　7️⃣</div><button className="gold-button" onClick={()=>{if(balance<50)setNotice('Недостаточно звёзд');else{setBalance(v=>v-50);setNotice('Запуск слотов · демо');}}}>КРУТИТЬ · 50 ⭐</button></>}
 {page==='tasks'&&<><Header back/><h1 className="page-title">Задания</h1><button className="task-card" onClick={()=>{if(!task){setTask(true);setBalance(v=>v+100);}setNotice(task?'Задание уже выполнено':'+100 ⭐ начислено');}}>📣　Подпишись на новости <b>{task?'✓':'+100 ⭐'}</b></button></>}
 {page==='referrals'&&<><Header back/><h1 className="page-title">Рефералы</h1><div className="case-feature"><span>👥</span><div><b>Приглашай друзей</b><small>Получай бонусы за приглашения</small><button className="gold-button" onClick={()=>setNotice('Ссылка-приглашение скоро появится')}>ПРИГЛАСИТЬ</button></div></div></>}
 {page==='profile'&&<><Header back/><div className="profile"><span>♛</span><h2>Lucky Player</h2><small>Участник Lucky Room</small><b>⭐ {balance.toLocaleString('ru-RU')}</b></div><button className="task-card" onClick={()=>go('cases')}>🎁　Мои призы　›</button><button className="task-card" onClick={()=>setNotice('Настройки скоро появятся')}>⚙️　Настройки　›</button></>}
 {page!=='home'&&<div className="bottom-space"/>}<Nav/>{notice&&<button className="toast" onClick={()=>setNotice('')}>{notice}　×</button>}
 </main></div>;
}
createRoot(document.getElementById('root')).render(<App/>);