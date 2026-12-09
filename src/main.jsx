
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

const gifts = [
  { name: "Маленький сюрприз", emoji: "🎁", rarity: "Обычный", color: "#b9a5e8" },
  { name: "Золотая коробка", emoji: "🎀", rarity: "Редкий", color: "#e8bd70" },
  { name: "Волшебный подарок", emoji: "💝", rarity: "Эпический", color: "#e99ac4" },
  { name: "Королевский сундук", emoji: "👑", rarity: "Легендарный", color: "#a99af0" },
  { name: "Розовая мечта", emoji: "🌸", rarity: "Редкий", color: "#eaa4c5" },
  { name: "Звёздный приз", emoji: "🌟", rarity: "Эпический", color: "#e8c47d" },
];

function App() {
  const [page, setPage] = useState("home");
  const [openedGift, setOpenedGift] = useState(null);
  const [opening, setOpening] = useState(false);
  const [coins, setCoins] = useState(250);
  const [spins, setSpins] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [message, setMessage] = useState("");

  const openGift = (gift) => {
    setOpenedGift(gift);
    setOpening(false);
  };

  const revealGift = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      setOpening(false);
      setMessage("Поздравляем! Подарок открыт ✨");
    }, 1100);
  };

  const spinWheel = () => {
    if (spins <= 0) {
      setMessage("Бесплатные вращения закончились");
      return;
    }
    setSpins(spins - 1);
    setRotation(rotation + 1440 + Math.random() * 720);
    setTimeout(() => {
      setCoins((value) => value + 50);
      setMessage("Ты выиграл 50 монет! ✨");
    }, 2500);
  };

  const nav = [
    ["home", "⌂", "Главная"],
    ["games", "🎮", "Игры"],
    ["gifts", "🎁", "Подарки"],
    ["bonus", "✨", "Бонусы"],
    ["profile", "◉", "Профиль"],
  ];

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        * { box-sizing: border-box; }
        body { margin: 0; background: #f5f0fa; font-family: 'Manrope', sans-serif; }
        button { font: inherit; cursor: pointer; border: 0; }
        .app {
          min-height: 100vh; max-width: 480px; margin: auto;
          background: linear-gradient(160deg,#fbf8ff 0%,#f4effb 55%,#fff7f4 100%);
          color: #393044; padding: 24px 18px 105px; position: relative; overflow: hidden;
        }
        .top { display:flex; justify-content:space-between; align-items:center; margin-bottom:26px; }
        .brand { font-size:24px; font-weight:800; letter-spacing:-1px; }
        .brand span { color:#a78ad5; }
        .balance { background:white; border:1px solid #eee5f7; padding:10px 14px; border-radius:18px; font-weight:800; box-shadow:0 5px 18px #6f4c9010; }
        .eyebrow { color:#a28ab9; font-size:11px; font-weight:800; letter-spacing:1.8px; text-transform:uppercase; }
        h1 { font-size:28px; line-height:1.2; letter-spacing:-1px; margin:8px 0 10px; }
        .sub { color:#93899e; font-size:13px; line-height:1.6; }
        .hero {
          background:linear-gradient(135deg,#e9def8,#f8e6f0);
          border-radius:28px; padding:23px; position:relative; overflow:hidden;
          box-shadow:0 12px 30px #8f70b51c; margin:20px 0;
        }
        .hero:after { content:""; position:absolute; width:190px;height:190px;border-radius:50%;background:#ffffff55;right:-75px;top:-65px; }
        .hero-art { font-size:76px; text-align:right; filter:drop-shadow(0 12px 10px #6e4d8525); margin-top:-8px; }
        .primary {
          background:linear-gradient(135deg,#a98bd6,#8d70c1); color:white;
          border-radius:16px; padding:14px 20px; font-weight:800;
          box-shadow:0 7px 15px #9878c544; margin-top:14px;
        }
        .section-head { display:flex; justify-content:space-between; align-items:center; margin:26px 0 14px; }
        .section-head h2 { font-size:19px; margin:0; letter-spacing:-.5px; }
        .muted { color:#a393b3; font-size:12px; }
        .stat-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:16px; }
        .stat { background:white; border:1px solid #f0e9f5; border-radius:20px; padding:16px; }
        .stat strong { display:block; font-size:22px; margin-top:5px; }
        .stat small { color:#a092ac; }
        .game-card {
          background:white; border:1px solid #eee6f4; border-radius:23px;
          padding:18px; display:flex; align-items:center; gap:15px; margin-bottom:12px;
          box-shadow:0 6px 18px #60437d0b;
        }
        .game-icon { width:66px;height:66px;border-radius:20px;display:grid;place-items:center;font-size:34px;background:linear-gradient(145deg,#f1e8fb,#fceaf2); }
        .game-card h3 { margin:0 0 5px;font-size:15px; }
        .game-card p { margin:0;color:#a194ad;font-size:12px; }
        .arrow { margin-left:auto;color:#a58acb;font-size:23px; }
        .gift-grid { display:grid;grid-template-columns:1fr 1fr;gap:13px; }
        .gift-card {
          border:1px solid #eee5f4; border-radius:23px; padding:16px 12px;
          background:linear-gradient(155deg,#fff,#fbf7ff); text-align:center;
          box-shadow:0 7px 20px #76558d0b; min-width:0;
        }
        .gift-art {
          height:112px; border-radius:18px; display:grid; place-items:center;
          background:radial-gradient(circle at 50% 40%,#fff 0%,#f4eafa 75%);
          font-size:58px; margin-bottom:12px; filter:drop-shadow(0 7px 6px #8c6a9b20);
        }
        .gift-card h3 { font-size:13px; margin:0 0 6px; }
        .rarity { font-size:10px;font-weight:800;letter-spacing:.5px; }
        .gift-card button { margin-top:12px;background:#f0e8f8;color:#8e72b3;border-radius:12px;padding:9px 12px;font-size:11px;font-weight:800;width:100%; }
        .wheel-wrap { background:white;border-radius:26px;padding:22px;text-align:center;box-shadow:0 8px 24px #73518d12;margin-top:20px; }
        .wheel {
          width:230px;height:230px;margin:20px auto;border-radius:50%;
          border:8px solid white; outline:5px solid #e9ddf5;
          background:conic-gradient(#d9c4f0 0 60deg,#f6d7e7 60deg 120deg,#f4e2b9 120deg 180deg,#c9d8ee 180deg 240deg,#e9c9d9 240deg 300deg,#d7c9ef 300deg 360deg);
          display:grid;place-items:center;transition:transform 2.5s cubic-bezier(.12,.72,.12,1);
          box-shadow:0 10px 25px #775a9225;
        }
        .wheel-center { width:70px;height:70px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:30px;box-shadow:0 4px 15px #72528a30; }
        .bonus-card { background:linear-gradient(135deg,#f8e6ef,#eee4fa);border-radius:24px;padding:22px;margin-top:20px; }
        .calendar { display:grid;grid-template-columns:repeat(7,1fr);gap:7px;margin-top:18px; }
        .day { background:#ffffffb8;border-radius:12px;padding:10px 0;text-align:center;font-size:11px;color:#9b8da8; }
        .day.active { background:#a88bd2;color:white;font-weight:800; }
        .profile-card { background:white;border:1px solid #eee5f4;border-radius:24px;padding:22px;text-align:center;margin-top:20px; }
        .avatar { width:82px;height:82px;border-radius:28px;background:linear-gradient(135deg,#e8d8f7,#f6dce9);display:grid;place-items:center;font-size:40px;margin:0 auto 12px; }
        .bottom {
          position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:480px;
          display:flex;justify-content:space-around;padding:12px 8px calc(12px + env(safe-area-inset-bottom));
          background:#ffffffed;backdrop-filter:blur(18px);border-top:1px solid #eee7f3;z-index:5;
        }
        .nav-btn { background:transparent;color:#aa9eb4;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10px;font-weight:700;min-width:55px; }
        .nav-btn span:first-child { font-size:21px; }
        .nav-btn.selected { color:#9475c0; }
        .modal-bg { position:fixed;inset:0;background:#30243b77;z-index:10;display:grid;place-items:center;padding:24px; }
        .modal { background:#fffaff;border-radius:28px;padding:26px;width:100%;max-width:340px;text-align:center;box-shadow:0 20px 60px #21152d44; }
        .modal-art { font-size:86px;margin:15px 0;filter:drop-shadow(0 10px 10px #a58ab544); }
        .modal-art.opening { animation:pop .55s ease-in-out infinite alternate; }
        @keyframes pop { from{transform:scale(1) rotate(-5deg)} to{transform:scale(1.16) rotate(5deg)} }
        .close { background:#f1eaf7;color:#9276b4;border-radius:13px;padding:12px 20px;font-weight:800;margin-top:12px;width:100%; }
        .notice { position:fixed;top:18px;left:50%;transform:translateX(-50%);background:#493a57;color:white;border-radius:15px;padding:12px 18px;font-size:12px;z-index:20;box-shadow:0 8px 24px #0002;white-space:nowrap; }
      `}</style>

      <div className="top">
        <div className="brand">LUCKY <span>ROOM</span></div>
        <div className="balance">🪙 {coins}</div>
      </div>

      {page === "home" && <>
        <div className="eyebrow">ТВОЁ МЕСТО УДАЧИ</div>
        <h1>Добро пожаловать<br/>в Lucky Room ✨</h1>
        <p className="sub">Испытай удачу, собирай подарки и получай приятные сюрпризы.</p>
        <div className="hero">
          <div className="eyebrow">СЕГОДНЯ ТВОЙ ДЕНЬ</div>
          <h1>Поймай свою<br/>удачу!</h1>
          <p className="sub">Тебя уже ждёт бесплатное вращение.</p>
          <button className="primary" onClick={() => setPage("games")}>Играть сейчас →</button>
          <div className="hero-art">🎁</div>
        </div>
        <div className="stat-row">
          <div className="stat"><small>Доступно вращений</small><strong>🎡 {spins}</strong></div>
          <div className="stat"><small>Твои монеты</small><strong>🪙 {coins}</strong></div>
        </div>
        <div className="section-head"><h2>Тебя ждёт</h2><span className="muted">Lucky Room</span></div>
        <div className="game-card" onClick={() => setPage("gifts")}>
          <div className="game-icon">🎀</div><div><h3>Коллекция подарков</h3><p>Открой свой сюрприз</p></div><span className="arrow">›</span>
        </div>
      </>}

      {page === "games" && <>
        <div className="eyebrow">РАЗВЛЕЧЕНИЯ</div>
        <h1>Игры 🎮</h1>
        <p className="sub">Выбирай игру и попробуй поймать удачу.</p>
        <div className="wheel-wrap">
          <div className="eyebrow">ГЛАВНАЯ ИГРА</div>
          <h2>Колесо удачи</h2>
          <div className="wheel" style={{transform:`rotate(${rotation}deg)`}}>
            <div className="wheel-center">⭐</div>
          </div>
          <p className="sub">Бесплатных вращений: {spins}</p>
          <button className="primary" onClick={spinWheel}>Крутить колесо</button>
        </div>
        <div className="game-card" style={{marginTop:14}}>
          <div className="game-icon">🎲</div><div><h3>Скоро появится</h3><p>Новые игры уже в разработке</p></div><span className="arrow">›</span>
        </div>
      </>}

      {page === "gifts" && <>
        <div className="eyebrow">ТВОЯ КОЛЛЕКЦИЯ</div>
        <h1>Подарки 🎁</h1>
        <p className="sub">Каждый подарок — маленький повод для радости. Выбирай и открывай сюрпризы.</p>
        <div className="section-head"><h2>Витрина подарков</h2><span className="muted">6 предметов</span></div>
        <div className="gift-grid">
          {gifts.map((gift, index) => (
            <div className="gift-card" key={gift.name}>
              <div className="gift-art">{gift.emoji}</div>
              <h3>{gift.name}</h3>
              <div className="rarity" style={{color:gift.color}}>{gift.rarity.toUpperCase()}</div>
              <button onClick={() => openGift(gift)}>Посмотреть подарок</button>
            </div>
          ))}
        </div>
      </>}

      {page === "bonus" && <>
        <div className="eyebrow">ПРИЯТНЫЕ СЮРПРИЗЫ</div>
        <h1>Бонусы ✨</h1>
        <p className="sub">Заходи каждый день, чтобы не пропустить награды.</p>
        <div className="bonus-card">
          <div style={{fontSize:48}}>🌷</div>
          <h2>Ежедневный бонус</h2>
          <p className="sub">Забирай награду за посещение Lucky Room.</p>
          <button className="primary" onClick={() => setMessage("Бонус скоро появится в игре ✨")}>Получить бонус</button>
          <div className="calendar">
            {["ПН","ВТ","СР","ЧТ","ПТ","СБ","ВС"].map((d,i)=><div className={"day "+(i===0?"active":"")} key={d}>{d}<br/>{i+1}</div>)}
          </div>
        </div>
      </>}

      {page === "profile" && <>
        <div className="eyebrow">ТВОЙ АККАУНТ</div>
        <h1>Профиль</h1>
        <div className="profile-card">
          <div className="avatar">🌸</div>
          <h2>Игрок Lucky Room</h2>
          <p className="sub">Рады видеть тебя здесь!</p>
          <div className="stat-row">
            <div className="stat"><small>Монеты</small><strong>🪙 {coins}</strong></div>
            <div className="stat"><small>Вращения</small><strong>🎡 {spins}</strong></div>
          </div>
        </div>
      </>}

      <div className="bottom">
        {nav.map(([id,icon,label])=>(
          <button key={id} className={"nav-btn "+(page===id?"selected":"")} onClick={()=>setPage(id)}>
            <span>{icon}</span><span>{label}</span>
          </button>
        ))}
      </div>

      {openedGift && <div className="modal-bg" onClick={()=>{setOpenedGift(null);setMessage("");}}>
        <div className="modal" onClick={e=>e.stopPropagation()}>
          <div className="eyebrow">ТВОЙ СЮРПРИЗ</div>
          <div className={"modal-art "+(opening?"opening":"")}>{openedGift.emoji}</div>
          <h2>{openedGift.name}</h2>
          <p className="sub">{openedGift.rarity} подарок</p>
          {message ? <p>{message}</p> : <p className="sub">Готов узнать, что внутри?</p>}
          {!message && <button className="primary" onClick={revealGift}>{opening?"Открываем...":"Открыть подарок"}</button>}
          <button className="close" onClick={()=>{setOpenedGift(null);setMessage("");}}>Закрыть</button>
        </div>
      </div>}

      {message && !openedGift && <div className="notice" onClick={()=>setMessage("")}>{message}</div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);


