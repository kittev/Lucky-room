import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const Icon = ({name, size=20}) => {
  const paths = {
    home:<><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,
    case:<><path d="M3 8h18v12H3zM3 8l2-4h14l2 4M8 8V4m8 4V4M3 13h18M10 13v2h4v-2"/></>,
    shop:<><path d="M4 9h16l-1 11H5L4 9Z"/><path d="m3 9 2-5h14l2 5M9 20v-6h6v6M8 9V4m8 5V4"/></>,
    user:<><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.2-6 8-6s7.5 2 8 6"/></>,
    back:<><path d="m15 18-6-6 6-6M9 12h11"/></>,
    plus:<><path d="M12 5v14M5 12h14"/></>,
    gift:<><path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15"/><path d="M12 6C7 6 5 2 8 2c3 0 4 4 4 4Zm0 0c5 0 7-4 4-4-3 0-4 4-4 4Z"/></>,
    star:<><path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z"/></>,
    trophy:<><path d="M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4M12 14v5m-5 2h10"/></>,
    settings:<><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.9Z"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

function GiftArt({tone='pink', small=false}) {
 const colors = tone==='blue' ? ['#b7eaff','#368de8','#1552b7'] : tone==='gold' ? ['#fff0a8','#f4b33e','#b96a18'] : tone==='purple' ? ['#e8c4ff','#9b55ee','#51249b'] : ['#ffc8e7','#ec65b4','#9235a7'];
 const id = `gift-${tone}`;
 return <svg className={`gift-art ${tone} ${small?'small':''}`} viewBox="0 0 160 150" aria-hidden="true">
 <defs>
  <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={colors[0]}/><stop offset=".48" stopColor={colors[1]}/><stop offset="1" stopColor={colors[2]}/></linearGradient>
  <linearGradient id={`${id}-ribbon`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff3bd"/><stop offset=".45" stopColor="#f6c45c"/><stop offset="1" stopColor="#bd7625"/></linearGradient>
  <linearGradient id={`${id}-lid`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".7"/><stop offset="1" stopColor={colors[1]}/></linearGradient>
  <filter id={`${id}-shadow`}><feGaussianBlur stdDeviation="5"/></filter>
 </defs>
 <ellipse cx="80" cy="132" rx="48" ry="8" fill="#05020f" opacity=".5" filter={`url(#${id}-shadow)`}/>
 <path d="M29 54 80 39l51 15v64l-51 16-51-16Z" fill={`url(#${id}-body)`} stroke="#d8eaff" strokeOpacity=".7" strokeWidth="2"/>
 <path d="m29 54 51 16 51-16-51-17Z" fill={`url(#${id}-lid)`}/>
 <path d="M73 55h14v76H73z" fill={`url(#${id}-ribbon)`} opacity=".95"/>
 <path d="M29 54 80 70v64l-51-16Z" fill="#fff" opacity=".1"/>
 <path d="M80 42c-39-43-57-8-25 4 12 5 20 1 25-4Zm0 0c39-43 57-8 25 4-12 5-20 1-25-4Z" fill="none" stroke={`url(#${id}-ribbon)`} strokeWidth="10" strokeLinecap="round"/>
 <path d="M80 43v27" stroke="#fff0bc" strokeWidth="8" strokeLinecap="round"/>
 <path d="M29 54 80 70l51-16" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2"/>
 <circle cx="80" cy="91" r="13" fill="#168bd2" stroke="#bdeaff" strokeWidth="2"/>
 <path d="m73 91 14-8-5 16-3-5-6-3Z" fill="#fff"/>
 </svg>;
}
function CrystalArt({small=false}) {
 return <svg className={`crystal-art ${small?'small':''}`} viewBox="0 0 150 140" aria-hidden="true">
 <defs><linearGradient id="crystal-a" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e5fbff"/><stop offset=".34" stopColor="#75d9ff"/><stop offset=".72" stopColor="#2788e9"/><stop offset="1" stopColor="#1552b7"/></linearGradient><linearGradient id="crystal-b" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#bff5ff"/><stop offset=".5" stopColor="#4db4f5"/><stop offset="1" stopColor="#2462c9"/></linearGradient><filter id="crystal-glow"><feGaussianBlur stdDeviation="5"/></filter></defs>
 <ellipse cx="77" cy="119" rx="48" ry="9" fill="#168eff" opacity=".22" filter="url(#crystal-glow)"/>
 <path d="M76 9 111 48 99 105 72 130 43 99 40 47Z" fill="url(#crystal-a)" stroke="#c8f5ff" strokeWidth="2"/>
 <path d="m76 9 4 48-40-10Z" fill="#e7fcff" opacity=".7"/><path d="m76 9 35 39-31 9Z" fill="#a8ecff" opacity=".85"/>
 <path d="m80 57 31-9-12 57-27 25Z" fill="#1266c8" opacity=".65"/><path d="m40 47 40 10-8 73-29-31Z" fill="#54caff" opacity=".5"/>
 <path d="m76 9-3 42" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8"/>
 <path d="m20 88 17-20 20 23-8 28-25-5Z" fill="url(#crystal-b)" stroke="#b8efff" strokeWidth="2"/>
 <path d="m20 88 17-20 2 26-15 20Z" fill="#e1fbff" opacity=".55"/>
 <path d="m112 88 17-17 12 22-17 25-16-7Z" fill="url(#crystal-b)" stroke="#b8efff" strokeWidth="2"/>
 </svg>;
}
function StarArt({small=false}) {
 return <svg className={`telegram-star ${small?'small':''}`} viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="tg-star" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff5ad"/><stop offset=".45" stopColor="#ffd34e"/><stop offset="1" stopColor="#e88b19"/></linearGradient></defs><path d="M20 2.5 24.7 14l12.5.9-9.5 8.2 3 12.1L20 28.7 9.3 35.2l3-12.1-9.5-8.2 12.5-.9Z" fill="url(#tg-star)" stroke="#fff0a0" strokeWidth="1.4"/><path d="m20 6 3.1 9.2 9.7.6-7.3 6.2 2.3 9.1-7.8-4.7Z" fill="#fff7c7" opacity=".35"/></svg>;
}
function ChestArt({tone='purple'}) {
 const gold=tone==='gold';
 return <svg viewBox="0 0 150 125" className={`chest-art ${tone}`} aria-hidden="true"><defs><linearGradient id={`case-body-${tone}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={gold?'#9277a9':'#7d76ad'}/><stop offset=".45" stopColor="#302b55"/><stop offset="1" stopColor="#17152f"/></linearGradient><linearGradient id={`case-gold-${tone}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0b2"/><stop offset=".5" stopColor="#e9ad48"/><stop offset="1" stopColor="#9d5b20"/></linearGradient></defs><ellipse cx="75" cy="115" rx="53" ry="7" fill="#05020f" opacity=".42"/><path d="M19 48h112v54q0 8-8 8H27q-8 0-8-8Z" fill={`url(#case-body-${tone})`} stroke="#a99bc9" strokeWidth="2.5"/><path d="m14 48 13-28h96l13 28Z" fill="#484267" stroke="#b8a9d2" strokeWidth="2.5"/><path d="M29 43 39 27h72l10 16" fill="none" stroke="#d7c9e7" strokeOpacity=".65" strokeWidth="3"/><path d="M19 51h112v10H19z" fill={`url(#case-gold-${tone})`}/><path d="M68 49h14v54H68z" fill={`url(#case-gold-${tone})`}/><rect x="61" y="66" width="28" height="25" rx="6" fill="#292342" stroke={`url(#case-gold-${tone})`} strokeWidth="3"/><path d="m75 71 3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z" fill="#f6d78a"/><path d="M28 71v22m94-22v22" stroke="#b7a9cc" strokeWidth="2" opacity=".45"/></svg>;
}
const navItems=[['home','Главная','home'],['cases','Кейсы','case'],['market','Маркет','shop'],['profile','Профиль','user']];
const stock=[{id:1,tone:'pink',price:500,name:'Розовый подарок',rarity:'Редкий'},{id:2,tone:'blue',price:750,name:'Голубой подарок',rarity:'Эпический'},{id:3,tone:'gold',price:1000,name:'Золотой подарок',rarity:'Легендарный'},{id:4,tone:'purple',price:1500,name:'Кристальный подарок',rarity:'Эпический'}];
function App(){
 const [page,setPage]=useState('home'),[balance,setBalance]=useState(1250),[daily,setDaily]=useState(false),[spin,setSpin]=useState(false),[won,setWon]=useState(null),[filter,setFilter]=useState('Все'),[inventory,setInventory]=useState([]),[notice,setNotice]=useState(''),[settings,setSettings]=useState(false);
 const navTo=p=>{setPage(p);setNotice('');};
 const claim=()=>{if(daily)return;setDaily(true);setBalance(v=>v+150);setNotice('Ежедневный бонус +150 Demo Points');};
 const spinWheel=()=>{if(spin)return;if(balance<100){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-100);setSpin(true);setWon(null);window.setTimeout(()=>{const prize=stock[Math.floor(Math.random()*stock.length)];setWon(prize);setInventory(v=>[prize,...v]);setSpin(false);setNotice(`Поздравляем! ${prize.name}`);},1800);};
 const buy=item=>{if(balance<item.price){setNotice('Недостаточно звёзд');return;}setBalance(v=>v-item.price);setInventory(v=>[item,...v]);setNotice(`Добавлено в инвентарь: ${item.name}`);};
 const pageTitle={market:'Маркет',cases:'Кейсы',inventory:'Инвентарь',profile:'Профиль'};
 const Header=({back=false})=><header className="topbar">{back?<button className="back" onClick={()=>navTo('home')}><Icon name="back"/></button>:<div className="brand"><span className="brand-crown">♛</span><b>Lucky <i>Room</i></b></div>}<button className="balance" onClick={()=>setNotice('Баланс: демонстрационные звёзды')}><StarArt small/>{balance.toLocaleString('ru-RU')}<span className="add"><Icon name="plus" size={16}/></span></button></header>;
 const Bottom=()=><nav className="bottom-nav">{navItems.map(([id,label,icon])=><button key={id} className={page===id?'active':''} onClick={()=>navTo(id)}><Icon name={icon} size={22}/><small>{label}</small></button>)}</nav>;
 const Price=({value})=><span className="price"><StarArt small/> {value}</span>;
 return <div className="app"><div className="ambient a1"/><div className="ambient a2"/><div className="app-inner">
 {page==='home'&&<><Header/><section className="hero"><div className="hero-copy"><h1>Крути рулетку<br/>и получай<br/><em>классные призы!</em></h1><button className="primary small-btn" onClick={()=>navTo('wheel')}>Играть <b>→</b></button></div><div className="hero-gift"><GiftArt tone="purple"/></div><span className="spark s1">✦</span><span className="spark s2">✧</span></section><button className={`daily ${daily?'claimed':''}`} onClick={claim}><span className="calendar">▦</span><span><b>Ежедневный бонус</b><small>{daily?'Ты уже забрал подарок!':'Забери свой подарок!'}</small></span><span className="daily-gift"><GiftArt small/></span></button><h2 className="section-title">Режимы</h2><div className="mode-grid"><button className="mode-card" onClick={()=>navTo('wheel')}><div className="mini-wheel">{Array.from({length:6},(_,i)=><i key={i}/>) }<b>♛</b></div><strong>Рулетка</strong><small>Испытай удачу</small></button><button className="mode-card" onClick={()=>navTo('cases')}><ChestArt/><strong>Кейсы</strong><small>Открой и получи</small></button></div></>}
 {page==='wheel'&&<><Header back/><div className="wheel-page"><div className={`wheel ${spin?'turning':''}`}><div className="wheel-pointer">▼</div><div className="wheel-center">♛</div>{[<StarArt key="s"/>,<GiftArt key="g1" small/>,<CrystalArt key="c" small/>,<GiftArt key="g2" small/>,<StarArt key="s2"/>,<GiftArt key="g3" small/>].map((x,i)=><span className={`wheel-prize p${i}`} key={i}>{x}</span>)}</div><button className="primary spin-btn" disabled={spin} onClick={spinWheel}>{spin?'Крутим...':'Крутить ✨'}</button><div className="cost">Цена: 100 ⭐</div>{won&&<div className="won"><GiftArt tone={won.tone}/><b>Тебе выпало: {won.name}</b></div>}<div className="possible"><span>Возможные призы:</span><div className="possible-items"><GiftArt small/><CrystalArt small/><StarArt small/><GiftArt tone="blue" small/></div></div></div></>}
 {page==='market'&&<><Header back/><h1 className="page-heading">Маркет</h1><section className="market-banner"><div><b>Пополняй<br/>коллекцию</b><small>уникальных подарков!</small></div><GiftArt tone="purple"/></section><div className="filters">{['Все','Редкие','Эпические','Легендарные'].map(x=><button className={filter===x?'selected':''} key={x} onClick={()=>setFilter(x)}>{x}</button>)}</div><div className="product-grid">{stock.filter(x=>filter==='Все'||x.rarity===filter).map(item=><button className="product" key={item.id} onClick={()=>buy(item)}><GiftArt tone={item.tone}/><Price value={item.price}/></button>)}</div></>}
 {page==='cases'&&<><Header back/><h1 className="page-heading">Кейсы</h1><section className="featured-case"><ChestArt/><div><b>Премиум кейс</b><small>Лучшие призы!</small><button className="case-price" onClick={()=>buy({id:9,tone:'purple',name:'Премиум кейс',price:300})}>⭐ 300</button></div></section><div className="case-grid">{[{name:'Обычный кейс',price:100,tone:'blue'},{name:'Редкий кейс',price:200,tone:'gold'}].map(x=><button className="case-tile" key={x.name} onClick={()=>buy({...x,id:x.name})}><ChestArt tone={x.tone}/><b>{x.name}</b><Price value={x.price}/></button>)}</div></>}
 {page==='inventory'&&<><Header back/><h1 className="page-heading">Инвентарь</h1><div className="filters"><button className="selected">Подарки</button><button>Билеты</button><button>Бонусы</button></div>{inventory.length?<div className="product-grid">{inventory.map((x,i)=><div className="product" key={`${x.id}-${i}`}><GiftArt tone={x.tone}/></div>)}</div>:<div className="empty-inventory"><span>🎁</span><b>Пока пусто</b><small>Выиграй подарок в рулетке или найди его в кейсе.</small></div>}<div className="collection-note"><span>✦</span> Собирай коллекцию,<br/>получай бонусы!　›</div></>}
 {page==='profile'&&<><Header back/><div className="profile-head"><div className="avatar">♛</div><h2>LuckyUser</h2><small>@luckyuser</small></div><div className="stats"><div><b>⭐ {balance.toLocaleString('ru-RU')}</b><small>Баланс</small></div><div><b>🎁 {inventory.length}</b><small>Подарков</small></div><div><b>🏆 7</b><small>Достижений</small></div></div><button className="primary stats-btn" onClick={()=>navTo('inventory')}>★ Моя статистика　↗</button><div className="profile-options"><button onClick={()=>setSettings(v=>!v)}>♟　Уведомления <span className="toggle">●</span></button>{settings&&<small className="setting-note">Настройки уведомлений демо-версии</small>}<button onClick={()=>setNotice('Поддержка скоро появится')}>ⓘ　Поддержка <b>›</b></button></div></>}
 {page!=='home'&&page!=='wheel'&&<div className="bottom-spacer"/>}{page==='home'&&<div className="bottom-spacer"/>}<Bottom/>
 {notice&&<button className="toast" onClick={()=>setNotice('')}>{notice}　×</button>}
 </div></div>;
}

createRoot(document.getElementById('root')).render(<App/>);
