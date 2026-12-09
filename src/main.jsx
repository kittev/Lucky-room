
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
export default function App() {
  const [page, setPage] = useState("home");
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [coins, setCoins] = useState(1250);
  const [spins, setSpins] = useState(1);
  const [bonus, setBonus] = useState(false);
  const [reward, setReward] = useState(null);

  const prizes = [
    { name: "100 монет", icon: "🪙", amount: 100 },
    { name: "50 монет", icon: "✨", amount: 50 },
    { name: "250 монет", icon: "💎", amount: 250 },
    { name: "20 монет", icon: "🌟", amount: 20 },
    { name: "500 монет", icon: "👑", amount: 500 },
    { name: "75 монет", icon: "🎁", amount: 75 },
  ];

  function spinWheel() {
    if (spinning || spins <= 0) return;

    setSpinning(true);
    setReward(null);
    setSpins(s => s - 1);

    const index = Math.floor(Math.random() * prizes.length);
    const extra = 360 * 5 + (360 - index * 60);

    setRotation(r => r + extra);

    setTimeout(() => {
      setCoins(c => c + prizes[index].amount);
      setReward(prizes[index]);
      setSpinning(false);
    }, 5200);
  }

  function getBonus() {
    if (bonus) return;
    setBonus(true);
    setCoins(c => c + 100);
  }

  const nav = [
    ["home", "⌂", "Главная"],
    ["games", "✧", "Игры"],
    ["gifts", "🎁", "Подарки"],
    ["profile", "◉", "Профиль"],
  ];

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }

        body {
          margin: 0;
          background: #171326;
          font-family: 'Nunito', sans-serif;
        }

        button { font-family: inherit; cursor: pointer; }

        .app {
          min-height: 100vh;
          max-width: 520px;
          margin: auto;
          color: #fff;
          background:
            radial-gradient(ellipse at 50% 10%, #49366d 0%, transparent 50%),
            linear-gradient(160deg,#241b3c,#171326 65%);
          padding: 24px 20px 105px;
          overflow: hidden;
          position: relative;
        }

        .top {
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:28px;
        }

        .logo {
          font-size:25px;
          font-weight:900;
          letter-spacing:-1px;
        }

        .logo span { color:#d6a9ff; }

        .balance {
          display:flex;
          align-items:center;
          gap:7px;
          padding:9px 14px;
          background:#ffffff12;
          border:1px solid #ffffff20;
          border-radius:30px;
          font-weight:900;
          box-shadow:0 5px 20px #0002;
        }

        .balance small { color:#d8b7ff; font-size:15px; }

        .welcome {
          text-align:center;
          margin:22px 0 24px;
        }

        .welcome .eyebrow {
          color:#c5a8ed;
          font-size:12px;
          font-weight:900;
          letter-spacing:3px;
          text-transform:uppercase;
        }

        .welcome h1 {
          font-size:30px;
          margin:8px 0 5px;
          font-weight:900;
          letter-spacing:-1px;
        }

        .welcome p {
          color:#b8adc9;
          font-size:14px;
          margin:0;
        }

        .wheel-card {
          background:linear-gradient(145deg,#3b2c58,#29203f);
          border:1px solid #ffffff20;
          border-radius:28px;
          padding:22px 15px 24px;
          text-align:center;
          box-shadow:0 18px 50px #08051070;
          position:relative;
        }

        .wheel-heading {
          font-size:18px;
          font-weight:900;
          margin-bottom:4px;
        }

        .wheel-sub {
          color:#c2b3d8;
          font-size:12px;
          margin-bottom:20px;
        }

        .wheel-wrap {
          width:min(78vw,290px);
          height:min(78vw,290px);
          margin:0 auto 20px;
          position:relative;
          display:grid;
          place-items:center;
        }

        .pointer {
          position:absolute;
          top:-7px;
          z-index:5;
          width:0;
          height:0;
          border-left:14px solid transparent;
          border-right:14px solid transparent;
          border-top:30px solid #ffe6a2;
          filter:drop-shadow(0 3px 5px #0007);
        }

        .wheel {
          width:100%;
          height:100%;
          border-radius:50%;
          border:8px solid #f4d5a0;
          background:conic-gradient(
            #9d74cf 0deg 60deg,
            #f0b6d1 60deg 120deg,
            #7557aa 120deg 180deg,
            #f6d19b 180deg 240deg,
            #9873cb 240deg 300deg,
            #e6a9c9 300deg 360deg
          );
          box-shadow:
            0 0 0 5px #70558e,
            0 12px 25px #09061290,
            inset 0 0 20px #ffffff55;
          position:relative;
          transition:transform 5.2s cubic-bezier(.12,.72,.12,1);
        }

        .wheel::after {
          content:'';
          position:absolute;
          inset:10px;
          border-radius:50%;
          border:2px dashed #fff9;
        }

        .wheel-label {
          position:absolute;
          left:50%;
          top:50%;
          width:75px;
          margin-left:-37.5px;
          margin-top:-13px;
          text-align:center;
          font-size:12px;
          font-weight:900;
          color:#fff;
          text-shadow:0 2px 4px #34204c;
        }

        .wheel-label:nth-child(1) { transform:translateY(-91px); }
        .wheel-label:nth-child(2) { transform:rotate(60deg) translateY(-91px) rotate(-60deg); }
        .wheel-label:nth-child(3) { transform:rotate(120deg) translateY(-91px) rotate(-120deg); }
        .wheel-label:nth-child(4) { transform:rotate(180deg) translateY(-91px) rotate(-180deg); }
        .wheel-label:nth-child(5) { transform:rotate(240deg) translateY(-91px) rotate(-240deg); }
        .wheel-label:nth-child(6) { transform:rotate(300deg) translateY(-91px) rotate(-300deg); }

        .wheel-center {
          position:absolute;
          width:66px;
          height:66px;
          background:linear-gradient(145deg,#fff0c9,#dba8ff);
          border:5px solid #fff;
          border-radius:50%;
          z-index:3;
          display:grid;
          place-items:center;
          font-size:27px;
          box-shadow:0 5px 18px #2a174b88;
        }

        .spin-button {
          width:100%;
          border:0;
          padding:16px;
          border-radius:18px;
          color:#352345;
          font-size:17px;
          font-weight:900;
          background:linear-gradient(100deg,#e9c3ff,#f8d4ad);
          box-shadow:0 6px 0 #a77dc3,0 12px 25px #09061255;
          transition:transform .15s,filter .15s;
        }

        .spin-button:active {
          transform:translateY(4px);
          box-shadow:0 2px 0 #a77dc3;
        }

        .spin-button:disabled {
          opacity:.55;
          cursor:not-allowed;
        }

        .spin-info {
          margin-top:13px;
          color:#c8b9db;
          font-size:12px;
        }

        .reward {
          margin-top:15px;
          padding:13px;
          border-radius:16px;
          background:#ffffff13;
          animation:appear .5s ease;
          color:#ffe1a8;
          font-weight:900;
        }

        .section-title {
          font-size:19px;
          font-weight:900;
          margin:28px 0 14px;
        }

        .bonus-card {
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:17px;
          border-radius:21px;
          background:linear-gradient(120deg,#57416f,#392b53);
          border:1px solid #ffffff20;
          box-shadow:0 10px 25px #0002;
        }

        .bonus-left {
          display:flex;
          align-items:center;
          gap:12px;
        }

        .bonus-icon {
          width:49px;
          height:49px;
          border-radius:15px;
          display:grid;
          place-items:center;
          background:#ffffff19;
          font-size:25px;
        }

        .bonus-card strong { display:block; font-size:14px; }
        .bonus-card small { color:#c8b9dc; font-size:12px; }

        .claim {
          border:0;
          border-radius:13px;
          padding:11px 14px;
          background:#e9c3ff;
          color:#352345;
          font-weight:900;
        }

        .claim:disabled { opacity:.5; }

        .mode-grid {
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:12px;
        }

        .mode {
          min-height:115px;
          text-align:left;
          padding:16px;
          border:1px solid #ffffff18;
          border-radius:20px;
          color:#fff;
          background:linear-gradient(145deg,#49365f,#302442);
          transition:transform .2s,background .2s;
        }

        .mode:active { transform:scale(.96); }
        .mode .emoji { font-size:29px; display:block; margin-bottom:10px; }
        .mode strong { font-size:14px; }
        .mode small { display:block; color:#c8b9dc; margin-top:4px; }

        .bottom-nav {
          position:fixed;
          z-index:10;
          bottom:0;
          left:50%;
          transform:translateX(-50%);
          width:100%;
          max-width:520px;
          display:flex;
          justify-content:space-around;
          padding:13px 8px calc(13px + env(safe-area-inset-bottom));
          background:#211a32ed;
          border-top:1px solid #ffffff18;
          backdrop-filter:blur(18px);
        }

        .nav-item {
          background:none;
          border:0;
          color:#9387a9;
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:4px;
          font-size:11px;
          font-weight:800;
          min-width:65px;
        }

        .nav-item span { font-size:22px; }
        .nav-item.active { color:#e2bcff; }

        .subpage {
          animation:appear .35s ease;
        }

        .back {
          background:#ffffff13;
          color:white;
          border:1px solid #ffffff20;
          border-radius:13px;
          padding:10px 16px;
          margin-bottom:20px;
          font-weight:800;
        }

        .gift-grid {
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:13px;
        }

        .gift {
          text-align:center;
          background:#ffffff10;
          border:1px solid #ffffff18;
          border-radius:20px;
          padding:20px 10px;
        }

        .gift .emoji { font-size:43px; }
        .gift strong { display:block; margin:9px 0 4px; }
        .gift small { color:#c6b6da; }

        .profile-card {
          background:linear-gradient(145deg,#59436f,#302442);
          border-radius:24px;
          padding:25px;
          text-align:center;
        }

        .avatar { font-size:60px; margin-bottom:10px; }

        @keyframes appear {
          from { opacity:0; transform:translateY(12px); }
          to { opacity:1; transform:translateY(0); }
        }

        @keyframes float {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-5px); }
        }

        .bonus-icon { animation:float 3s ease-in-out infinite; }

        @media(max-width:360px) {
          .app { padding-left:14px; padding-right:14px; }
          .welcome h1 { font-size:26px; }
          .wheel-wrap { width:75vw; height:75vw; }
        }
      `}</style>

      <header className="top">
        <div className="logo">LUCKY<span>ROOM</span> ✦</div>
        <div className="balance">
          <small>✦</small> {coins.toLocaleString("ru-RU")}
        </div>
      </header>

      {page === "home" && (
        <main className="subpage">
          <div className="welcome">
            <div className="eyebrow">YOUR LUCKY PLACE</div>
            <h1>Поймай свою удачу ✨</h1>
            <p>Маленький шанс на большой сюрприз</p>
          </div>

          <section className="wheel-card">
            <div className="wheel-heading">Колесо удачи</div>
            <div className="wheel-sub">Крути и забирай свои призы</div>

            <div className="wheel-wrap">
              <div className="pointer"></div>
              <div
                className="wheel"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                {prizes.map((p, i) => (
                  <div className="wheel-label" key={i}>
                    {p.icon}<br />{p.amount}
                  </div>
                ))}
              </div>
              <div className="wheel-center">✦</div>
            </div>

            <button
              className="spin-button"
              onClick={spinWheel}
              disabled={spinning || spins <= 0}
            >
              {spinning ? "✨ КРУТИМСЯ..." : "КРУТИТЬ КОЛЕСО"}
            </button>

            <div className="spin-info">
              Бесплатных вращений сегодня: {spins}
            </div>

            {reward && (
              <div className="reward">
                🎉 Поздравляем! Ты выиграл {reward.name}!
              </div>
            )}
          </section>

          <div className="section-title">Твой ежедневный бонус</div>

          <div className="bonus-card">
            <div className="bonus-left">
              <div className="bonus-icon">🎁</div>
              <div>
                <strong>Подарок дня</strong>
                <small>+100 монет каждый день</small>
              </div>
            </div>
            <button
              className="claim"
              onClick={getBonus}
              disabled={bonus}
            >
              {bonus ? "Получено ✓" : "Забрать"}
            </button>
          </div>

          <div className="section-title">Исследуй Lucky Room</div>

          <div className="mode-grid">
            <button className="mode" onClick={() => setPage("games")}>
              <span className="emoji">🎡</span>
              <strong>Игры</strong>
              <small>Твои любимые режимы</small>
            </button>
            <button className="mode" onClick={() => setPage("gifts")}>
              <span className="emoji">🎀</span>
              <strong>Подарки</strong>
              <small>Коллекция сюрпризов</small>
            </button>
          </div>
        </main>
      )}

      {page === "games" && (
        <main className="subpage">
          <button className="back" onClick={() => setPage("home")}>← Назад</button>
          <h1>Игровая комната ✨</h1>
          <p style={{color:"#c2b3d8"}}>Выбирай своё приключение</p>
          <div className="mode-grid">
            <button className="mode" onClick={() => setPage("home")}>
              <span className="emoji">🎡</span>
              <strong>Колесо удачи</strong>
              <small>Испытай свою удачу</small>
            </button>
            <button className="mode" onClick={() => setPage("gifts")}>
              <span className="emoji">🎁</span>
              <strong>Подарочная</strong>
              <small>Смотри коллекцию</small>
            </button>
            <button className="mode" onClick={() => setPage("bonus")}>
              <span className="emoji">🌟</span>
              <strong>Бонусы</strong>
              <small>Забирай награды</small>
            </button>
            <button className="mode" onClick={() => setPage("profile")}>
              <span className="emoji">👑</span>
              <strong>Мой профиль</strong>
              <small>Твоя статистика</small>
            </button>
          </div>
        </main>
      )}

      {page === "gifts" && (
        <main className="subpage">
          <button className="back" onClick={() => setPage("home")}>← Назад</button>
          <h1>Подарки 🎁</h1>
          <p style={{color:"#c2b3d8"}}>Твоя будущая коллекция</p>
          <div className="gift-grid">
            {[
              ["🌹","Роза","Особенный подарок"],
              ["💝","Сердце","Тёплые эмоции"],
              ["🧸","Мишка","Милый сюрприз"],
              ["💎","Алмаз","Редкая награда"],
              ["⭐","Звезда","Особенная ценность"],
              ["🎀","Сюрприз","Неизвестная награда"]
            ].map((g,i) => (
              <div className="gift" key={i}>
                <div className="emoji">{g[0]}</div>
                <strong>{g[1]}</strong>
                <small>{g[2]}</small>
              </div>
            ))}
          </div>
        </main>
      )}

      {page === "bonus" && (
        <main className="subpage">
          <button className="back" onClick={() => setPage("games")}>← Назад</button>
          <h1>Бонусы 🌟</h1>
          <div className="bonus-card" style={{marginTop:25}}>
            <div className="bonus-left">
              <div className="bonus-icon">🎁</div>
              <div>
                <strong>Ежедневная награда</strong>
                <small>100 монет</small>
              </div>
            </div>
            <button className="claim" onClick={getBonus} disabled={bonus}>
              {bonus ? "Получено ✓" : "Забрать"}
            </button>
          </div>
        </main>
      )}

      {page === "profile" && (
        <main className="subpage">
          <button className="back" onClick={() => setPage("home")}>← Назад</button>
          <div className="profile-card">
            <div className="avatar">👑</div>
            <h2>Игрок Lucky Room</h2>
            <p style={{color:"#cbb9df"}}>Добро пожаловать в свою комнату!</p>
            <div style={{fontSize:23,fontWeight:900,marginTop:20}}>
              ✦ {coins.toLocaleString("ru-RU")}
            </div>
            <small style={{color:"#cbb9df"}}>Твой баланс</small>
          </div>
        </main>
      )}

      <nav className="bottom-nav">
        {nav.map(([id,icon,label]) => (
          <button
            key={id}
            className={`nav-item ${page === id ? "active" : ""}`}
            onClick={() => setPage(id)}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
