import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Sparkles, Gift, Users, Trophy, Star, Copy, Check, ShieldCheck,
  Ticket, Zap, CircleDollarSign, Rocket, Bomb, Package, ArrowUpRight,
  Home, Gamepad2, UserRound, History, ChevronRight, RotateCcw
} from 'lucide-react';
import './style.css';

const games = [
  { id: 'upgrader', name: 'Апгрейдер', subtitle: 'Улучши предмет', icon: '⚡', color: 'violet', desc: 'Попробуй превратить обычный предмет в более редкий.' },
  { id: 'plinko', name: 'Plinko', subtitle: 'Путь шарика', icon: '🟣', color: 'pink', desc: 'Запусти шарик и посмотри, в какой множитель он попадёт.' },
  { id: 'cases', name: 'Кейсы', subtitle: 'Открой сюрприз', icon: '🎁', color: 'gold', desc: 'Открывай демо-кейсы и собирай коллекцию предметов.' },
  { id: 'crash', name: 'Ракета', subtitle: 'Поймай момент', icon: '🚀', color: 'blue', desc: 'Наблюдай за ростом множителя и остановись до взлёта.' },
  { id: 'mines', name: 'Мины', subtitle: 'Найди кристаллы', icon: '💎', color: 'mint', desc: 'Выбирай безопасные клетки на демо-поле.' },
  { id: 'slots', name: 'Слоты', subtitle: 'Три символа', icon: '🎰', color: 'rose', desc: 'Крути барабаны и собирай совпадения.' },
];

const caseItems = [
  { name: 'Лунный брелок', icon: '🌙', rarity: 'Обычный', points: 35 },
  { name: 'Розовая звезда', icon: '🌟', rarity: 'Редкий', points: 65 },
  { name: 'Кристальный куб', icon: '💎', rarity: 'Эпический', points: 110 },
  { name: 'Корона удачи', icon: '👑', rarity: 'Легендарный', points: 180 },
];
const symbols = ['🍒', '🍋', '⭐', '💎', '7️⃣'];

function App() {
  const [page, setPage] = useState('home');
  const [game, setGame] = useState('plinko');
  const [balance, setBalance] = useState(500);
  const [history, setHistory] = useState([]);
  const [daily, setDaily] = useState(false);
  const [notice, setNotice] = useState('Добро пожаловать в Lucky Room!');
  const [busy, setBusy] = useState(false);
  const [lastPrize, setLastPrize] = useState(null);
  const [plinkoResult, setPlinkoResult] = useState(null);
  const [crashValue, setCrashValue] = useState(1);
  const [crashRunning, setCrashRunning] = useState(false);
  const [crashStopped, setCrashStopped] = useState(false);
  const [mines, setMines] = useState([]);
  const [mineRevealed, setMineRevealed] = useState([]);
  const [slotResult, setSlotResult] = useState(['❔', '❔', '❔']);
  const [upgradeResult, setUpgradeResult] = useState(null);
  const [caseResult, setCaseResult] = useState(null);
  const [inventory, setInventory] = useState([]);

  const selectedGame = games.find(g => g.id === game);
  const addHistory = (label, delta) => {
    setHistory(prev => [{ label, delta, time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) }, ...prev].slice(0, 12));
  };
  const spend = (amount) => {
    if (balance < amount) {
      setNotice('Недостаточно Demo Points. Забери ежедневный бонус или попробуй позже.');
      return false;
    }
    setBalance(v => v - amount);
    return true;
  };
  const reward = (amount, label) => {
    setBalance(v => v + amount);
    addHistory(label, amount);
    setNotice(`Получено +${amount} Demo Points`);
  };
  const claimDaily = () => {
    if (daily) return;
    setDaily(true);
    reward(150, 'Ежедневный бонус');
  };
  const openGame = (id) => {
    setGame(id);
    setPage('game');
    setNotice('');
    setLastPrize(null);
    setPlinkoResult(null);
    setUpgradeResult(null);
    setCaseResult(null);
    setMineRevealed([]);
    setMines([]);
    setCrashRunning(false);
    setCrashStopped(false);
    setCrashValue(1);
    setSlotResult(['❔', '❔', '❔']);
  };
  const playPlinko = () => {
    if (busy || !spend(20)) return;
    setBusy(true); setPlinkoResult(null);
    window.setTimeout(() => {
      const outcomes = [
        { label: 'x0', delta: -20 }, { label: 'x0.5', delta: -10 },
        { label: 'x1', delta: 0 }, { label: 'x1.5', delta: 10 },
        { label: 'x2', delta: 20 }, { label: 'x3', delta: 40 }
      ];
      const result = outcomes[Math.floor(Math.random() * outcomes.length)];
      if (result.delta > 0) setBalance(v => v + 20 + result.delta);
      else if (result.delta === 0) setBalance(v => v + 20);
      setPlinkoResult(result);
      addHistory(`Plinko ${result.label}`, result.delta);
      setNotice(result.delta > 0 ? `Удача! Результат ${result.label}` : result.delta === 0 ? 'Возврат ставки в демо-очках' : 'В этот раз шарик не попал в призовую ячейку');
      setBusy(false);
    }, 900);
  };
  const playUpgrade = () => {
    if (busy || !spend(30)) return;
    setBusy(true); setUpgradeResult(null);
    window.setTimeout(() => {
      const success = Math.random() < 0.55;
      const result = success ? 55 : 0;
      if (result) setBalance(v => v + result);
      setUpgradeResult(success ? 'УСПЕХ!' : 'НЕ ПОЛУЧИЛОСЬ');
      addHistory(`Апгрейдер: ${success ? 'успех' : 'неудача'}`, result - 30);
      setNotice(success ? 'Предмет улучшен: +55 Demo Points' : 'Попытка не удалась. Это только симуляция.');
      setBusy(false);
    }, 850);
  };
  const openCase = () => {
    if (busy || !spend(40)) return;
    setBusy(true); setCaseResult(null);
    window.setTimeout(() => {
      const item = caseItems[Math.floor(Math.random() * caseItems.length)];
      setCaseResult(item);
      setInventory(prev => [item, ...prev].slice(0, 8));
      setBalance(v => v + item.points);
      addHistory(`Кейс: ${item.name}`, item.points - 40);
      setNotice(`Выпало: ${item.name} · +${item.points} Demo Points`);
      setBusy(false);
    }, 850);
  };
  const startCrash = () => {
    if (crashRunning || crashStopped || !spend(25)) return;
    setCrashRunning(true); setCrashValue(1);
    let value = 1;
    const timer = window.setInterval(() => {
      value += 0.12 + Math.random() * 0.2;
      setCrashValue(Number(value.toFixed(2)));
      if (Math.random() < 0.045 || value > 4.5) {
        window.clearInterval(timer);
        setCrashRunning(false);
        setCrashStopped(true);
        setNotice('Ракета улетела! Демо-попытка завершена.');
        addHistory('Ракета: не успел забрать', -25);
      }
    }, 180);
  };
  const cashOutCrash = () => {
    if (!crashRunning) return;
    setCrashRunning(false); setCrashStopped(true);
    const win = Math.max(0, Math.floor(25 * crashValue) - 25);
    setBalance(v => v + 25 + win);
    addHistory(`Ракета: x${crashValue.toFixed(2)}`, win);
    setNotice(`Успешно остановлено на x${crashValue.toFixed(2)} · +${win} Demo Points`);
  };
  const setupMines = () => {
    if (!spend(20)) return;
    const arr = [];
    while (arr.length < 4) {
      const n = Math.floor(Math.random() * 16);
      if (!arr.includes(n)) arr.push(n);
    }
    setMines(arr); setMineRevealed([]); setNotice('Поле готово. Найди кристаллы!');
  };
  const revealMine = (n) => {
    if (!mines.length || mineRevealed.includes(n)) return;
    const next = [...mineRevealed, n]; setMineRevealed(next);
    if (mines.includes(n)) {
      addHistory('Мины: найдено минное поле', -20);
      setNotice('Бум! Раунд завершён. Можно начать заново.');
      setMines([]);
    } else {
      setNotice(`Безопасная клетка! Открыто: ${next.length}`);
      if (next.length === 12) {
        reward(90, 'Мины: найдено 12 кристаллов');
        setMines([]);
      }
    }
  };
  const playSlots = () => {
    if (busy || !spend(15)) return;
    setBusy(true);
    const result = Array.from({ length: 3 }, () => symbols[Math.floor(Math.random() * symbols.length)]);
    setSlotResult(result);
    window.setTimeout(() => {
      const win = result.every(x => x === result[0]) ? 100 : result[0] === result[1] || result[1] === result[2] || result[0] === result[2] ? 30 : 0;
      if (win) setBalance(v => v + 15 + win);
      addHistory(`Слоты: ${result.join(' ')}`, win - 15);
      setNotice(win ? `Совпадение! +${win} Demo Points` : 'Попробуй ещё раз!');
      setBusy(false);
    }, 650);
  };
  const copyLink = async () => {
    const link = 'https://t.me/LuckyRoomBot?start=demo';
    try { await navigator.clipboard.writeText(link); setNotice('Демо-ссылка скопирована!'); }
    catch { setNotice(link); }
  };

  const nav = [
    { id: 'home', label: 'Главная', icon: Home },
    { id: 'games', label: 'Игры', icon: Gamepad2 },
    { id: 'prizes', label: 'Призы', icon: Gift },
    { id: 'friends', label: 'Друзья', icon: Users },
    { id: 'profile', label: 'Профиль', icon: UserRound },
  ];

  const GamePanel = () => (
    <section className="game-layout">
      <div className="game-stage">
        {game === 'plinko' && <div className="plinko-board"><div className="plinko-ball">●</div>{Array.from({length: 7}, (_, r) => <div className="peg-row" key={r}>{Array.from({length: r + 3}, (_, c) => <i key={c} />)}</div>)}<div className="buckets"><span>x0</span><span>x0.5</span><span>x1</span><span>x1.5</span><span>x2</span><span>x3</span></div></div>}
        {game === 'upgrader' && <div className="upgrade-stage"><div className="item-orb">🎁</div><ArrowUpRight className="upgrade-arrow"/><div className="item-orb premium">💎</div>{upgradeResult && <strong className="result-stamp">{upgradeResult}</strong>}</div>}
        {game === 'cases' && <div className="case-stage"><div className="case-glow">🎁</div>{caseResult && <div className="case-won"><span>{caseResult.icon}</span><b>{caseResult.name}</b><small>{caseResult.rarity} · +{caseResult.points} Demo Points</small></div>}</div>}
        {game === 'crash' && <div className={`crash-stage ${crashRunning ? 'is-running' : ''}`}><div className="crash-orbit">✦</div><Rocket size={58}/><b>x{crashValue.toFixed(2)}</b><small>{crashRunning ? 'РАКЕТА В ПОЛЁТЕ' : crashStopped ? 'РАУНД ЗАВЕРШЁН' : 'ГОТОВ К ЗАПУСКУ'}</small></div>}
        {game === 'mines' && <div className="mine-grid">{Array.from({length: 16}, (_, n) => <button key={n} className={mineRevealed.includes(n) ? (mines.includes(n) ? 'mine-hit' : 'mine-safe') : ''} onClick={() => revealMine(n)}>{mineRevealed.includes(n) ? (mines.includes(n) ? '💣' : '💎') : '✦'}</button>)}</div>}
        {game === 'slots' && <div className="slots-stage">{slotResult.map((s, i) => <div key={i}>{s}</div>)}</div>}
      </div>
      <div className="game-controls">
        <span className="eyebrow">DEMO GAME · NO REAL VALUE</span>
        <h2>{selectedGame?.name}</h2>
        <p>{selectedGame?.desc}</p>
        {game === 'plinko' && <><div className="cost-line"><span>Стоимость попытки</span><b>20 DP</b></div><button className="primary" disabled={busy} onClick={playPlinko}>{busy ? 'ШАРИК ПАДАЕТ…' : 'ЗАПУСТИТЬ ШАРИК'}</button>{plinkoResult && <div className="result-card">Результат: <b>{plinkoResult.label}</b></div>}</>}
        {game === 'upgrader' && <><div className="cost-line"><span>Стоимость попытки</span><b>30 DP</b></div><div className="chance-note">Шанс успеха в демо: 55%</div><button className="primary" disabled={busy} onClick={playUpgrade}>{busy ? 'УЛУЧШАЕМ…' : 'ПОПРОБОВАТЬ УЛУЧШИТЬ'}</button></>}
        {game === 'cases' && <><div className="cost-line"><span>Стоимость кейса</span><b>40 DP</b></div><button className="primary" disabled={busy} onClick={openCase}>{busy ? 'ОТКРЫВАЕМ…' : 'ОТКРЫТЬ КЕЙС'}</button></>}
        {game === 'crash' && <><div className="cost-line"><span>Демо-вход</span><b>25 DP</b></div>{!crashRunning && !crashStopped && <button className="primary" onClick={startCrash}>ЗАПУСТИТЬ РАКЕТУ</button>}{crashRunning && <button className="primary" onClick={cashOutCrash}>ЗАБРАТЬ x{crashValue.toFixed(2)}</button>}{crashStopped && <button className="secondary" onClick={() => {setCrashStopped(false);setCrashValue(1);setNotice('Новый раунд готов.')}}><RotateCcw size={16}/> НОВЫЙ РАУНД</button>}</>}
        {game === 'mines' && <><div className="cost-line"><span>Стоимость поля</span><b>20 DP</b></div><button className="primary" onClick={setupMines}>НОВОЕ ПОЛЕ</button><div className="chance-note">На поле 4 мины и 12 безопасных клеток.</div></>}
        {game === 'slots' && <><div className="cost-line"><span>Стоимость вращения</span><b>15 DP</b></div><button className="primary" disabled={busy} onClick={playSlots}>{busy ? 'КРУТИМ…' : 'КРУТИТЬ БАРАБАНЫ'}</button><div className="chance-note">Пара одинаковых символов — 30 DP, три одинаковых — 100 DP.</div></>}
        {notice && <div className="notice">{notice}</div>}
        <div className="demo-disclaimer"><ShieldCheck size={15}/> Только бесплатная по смыслу симуляция на Demo Points. Очки не продаются, не выводятся и не обмениваются на реальные призы.</div>
      </div>
    </section>
  );

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={() => setPage('home')}><span className="brand-mark"><Sparkles size={20}/></span><span><b>LUCKY ROOM</b><small>YOUR DAILY DROP</small></span></button>
      <div className="balance-pill"><span>✦</span><div><small>DEMO BALANCE</small><b>{balance.toLocaleString('ru-RU')} <em>DP</em></b></div></div>
    </header>
    <nav className="main-nav">{nav.map(item => { const Icon = item.icon; return <button key={item.id} className={page === item.id || (page === 'game' && item.id === 'games') ? 'active' : ''} onClick={() => setPage(item.id)}><Icon size={17}/><span>{item.label}</span></button>; })}</nav>

    {page === 'home' && <>
      <section className="welcome-card"><div className="welcome-copy"><span className="eyebrow">✦ WELCOME TO YOUR ROOM</span><h1>Твоя удача.<br/><em>Твои правила.</em></h1><p>Играй в демо-режимах, открывай кейсы и собирай свою коллекцию.</p><button className="primary compact" onClick={() => setPage('games')}>ВЫБРАТЬ ИГРУ <ChevronRight size={16}/></button></div><div className="welcome-art"><div className="spark s1">✦</div><div className="gift-box">🎁</div><div className="spark s2">✧</div><div className="art-orbit"/></div></section>
      <section className="daily-card"><div className="daily-icon">☀️</div><div className="daily-text"><b>Ежедневный бонус</b><small>{daily ? 'Бонус уже получен. Возвращайся завтра!' : 'Забери 150 Demo Points для новых попыток.'}</small></div><button className="secondary compact" disabled={daily} onClick={claimDaily}>{daily ? 'ПОЛУЧЕНО' : 'ЗАБРАТЬ +150'}</button></section>
      <div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR MODE</span><h2>Популярные игры</h2></div><button className="text-button" onClick={() => setPage('games')}>Все игры <ChevronRight size={15}/></button></div>
      <div className="game-grid">{games.slice(0, 4).map(g => <button className={`game-tile ${g.color}`} key={g.id} onClick={() => openGame(g.id)}><span className="tile-icon">{g.icon}</span><b>{g.name}</b><small>{g.subtitle}</small><ChevronRight className="tile-arrow" size={16}/></button>)}</div>
      <section className="bottom-panels"><div className="info-panel"><span className="eyebrow">YOUR COLLECTION</span><h3>Собирай редкие находки</h3><p>Все выпавшие предметы появятся в твоём инвентаре.</p><button className="text-button" onClick={() => setPage('prizes')}>Открыть витрину <ChevronRight size={15}/></button></div><div className="info-panel bonus-panel"><span className="eyebrow">LUCKY ROOM</span><div className="bonus-art">💜</div><b>Комната удачи</b><small>Новые режимы уже внутри</small></div></section>
    </>}

    {page === 'games' && <section className="page-section"><span className="eyebrow">PICK YOUR CHALLENGE</span><h1>Игровой зал</h1><p className="page-lead">Шесть режимов Lucky Room. Выбирай, во что сыграть.</p><div className="game-grid all-games">{games.map(g => <button className={`game-tile ${g.color}`} key={g.id} onClick={() => openGame(g.id)}><span className="tile-icon">{g.icon}</span><b>{g.name}</b><small>{g.desc}</small><span className="play-label">ИГРАТЬ <ChevronRight size={14}/></span></button>)}</div></section>}

    {page === 'game' && <section className="page-section"><button className="back-button" onClick={() => setPage('games')}>← Все игры</button><div className="game-page-title"><span className="eyebrow">LUCKY ROOM ARCADE</span><h1>{selectedGame?.name}</h1></div><GamePanel/></section>}

    {page === 'prizes' && <section className="page-section"><span className="eyebrow">COLLECT YOUR FAVORITES</span><h1>Витрина призов</h1><p className="page-lead">Демо-предметы для коллекции. Они не имеют реальной стоимости.</p><div className="prize-grid">{caseItems.map(item => <article className="prize-card" key={item.name}><span>{item.rarity}</span><div>{item.icon}</div><b>{item.name}</b><small>Демо-награда · {item.points} DP</small></article>)}</div><div className="inventory-panel"><div className="section-heading"><h2>Мой инвентарь</h2><span>{inventory.length} предметов</span></div>{inventory.length ? <div className="inventory-grid">{inventory.map((item, i) => <div key={`${item.name}-${i}`}><span>{item.icon}</span><b>{item.name}</b></div>)}</div> : <p className="empty-state">Пока пусто. Открой кейс, чтобы получить первый предмет.</p>}</div></section>}

    {page === 'friends' && <section className="page-section centered-page"><span className="eyebrow">GROW THE ROOM</span><h1>Приглашай друзей</h1><p className="page-lead">В будущем здесь появится настоящая реферальная система. Пока это демонстрационный экран.</p><div className="invite-card"><div className="invite-emblem"><Users size={28}/></div><h2>Вместе веселее</h2><p>Поделись демо-ссылкой Lucky Room.</p><div className="copy-row"><span>t.me/LuckyRoomBot?start=demo</span><button onClick={copyLink}><Copy size={16}/></button></div><div className="notice">{notice || 'Реферальные начисления пока отключены.'}</div></div></section>}

    {page === 'profile' && <section className="page-section"><span className="eyebrow">YOUR ROOM</span><h1>Твой профиль</h1><div className="profile-card"><div className="profile-avatar">LR</div><div><b>Гость Lucky Room</b><small>Демо-профиль · Telegram пока не подключён</small></div></div><div className="profile-metrics"><div><small>Demo Points</small><b>{balance.toLocaleString('ru-RU')}</b></div><div><small>Игр сыграно</small><b>{history.length}</b></div><div><small>Предметов</small><b>{inventory.length}</b></div></div><div className="history-panel"><div className="section-heading"><h2><History size={18}/> История активности</h2><span>ПОСЛЕДНИЕ РЕЗУЛЬТАТЫ</span></div>{history.length ? history.map((h, i) => <div className="history-row" key={i}><div><b>{h.label}</b><small>{h.time}</small></div><strong className={h.delta >= 0 ? 'positive' : 'negative'}>{h.delta > 0 ? '+' : ''}{h.delta} DP</strong></div>) : <p className="empty-state">Здесь появятся результаты твоих игр.</p>}</div></section>}

    <footer><b>✦ LUCKY ROOM</b><span>DEMO BUILD · 2026</span><span>Demo Points не имеют денежной стоимости</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
