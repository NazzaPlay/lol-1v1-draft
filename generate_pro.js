const fs = require('fs');
const orig = fs.readFileSync('Patagonia_Esports_LoL_1v1_Draft_2.html', 'utf8');

// Extract ICONS_64 and ICONS_128 blocks
const i64Start = orig.indexOf('const ICONS_64=');
const i128Start = orig.indexOf('const ICONS_128=');

const i64Block = orig.slice(i64Start, i128Start);
const i128Block = orig.slice(i128Start, orig.indexOf('const champions ='));

const fullHtml = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#08121e">
<meta name="color-scheme" content="dark">
<meta name="description" content="Patagonia Esports · LoL 1v1 Draft Pro. Herramienta avanzada para series Bo3 y Bo5 en tablets.">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="manifest.json">
<title>Patagonia Esports | LoL 1v1 Draft Pro</title>
<style>
:root{--bg:#08121e;--panel:#101f30;--panel2:#162a3e;--gold:#c8a45b;--cyan:#69c7d5;--text:#f2f4f7;--muted:#9eafc0;--red:#d96b6b;--green:#72c69b;--tap:48px}
*{box-sizing:border-box;-webkit-tap-highlight-color:rgba(200,164,91,.25)}
html{scroll-behavior:smooth}
body{margin:0;background:radial-gradient(ellipse at top,#172e43 0,#08121e 58%);color:var(--text);font-family:Inter,Segoe UI,Roboto,system-ui,sans-serif;min-height:100vh;line-height:1.4;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overscroll-behavior-y:none}
header{padding:calc(20px + env(safe-area-inset-top)) 18px 16px;text-align:center;border-bottom:1px solid #314457;background:#091522f5;position:sticky;top:0;z-index:20;backdrop-filter:saturate(140%) blur(10px)}
.kicker{color:var(--gold);font-size:clamp(10px,2.6vw,12px);letter-spacing:3px;font-weight:800}
h1{margin:6px 0 3px;font-size:clamp(20px,5vw,34px);letter-spacing:1px;font-weight:800}
.sub{color:var(--muted);font-size:clamp(11px,2.8vw,13px)}
main{max-width:1280px;margin:0 auto;padding:calc(16px + env(safe-area-inset-bottom)) 14px calc(32px + env(safe-area-inset-bottom))}
.toolbar,.panel{background:#101f30f5;border:1px solid #2b4054;border-radius:14px;padding:16px;margin-bottom:14px;box-shadow:0 12px 30px #0004}
.row{display:flex;gap:12px;flex-wrap:wrap;align-items:end}
.field{display:flex;flex-direction:column;gap:6px;flex:1;min-width:150px}
label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;font-weight:700}
input,select{width:100%;background:#071522;color:var(--text);border:1px solid #3b5268;border-radius:9px;padding:12px;font-size:16px;font-family:inherit;min-height:var(--tap)}
select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23c8a45b'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center;background-size:20px;padding-right:36px}
button{border:0;border-radius:9px;padding:12px 16px;font-weight:800;cursor:pointer;background:var(--gold);color:#101722;font-size:14px;min-height:var(--tap);font-family:inherit;touch-action:manipulation;transition:transform .05s, background .2s}
button:active{transform:scale(.97)}
button.secondary{background:#24394d;color:var(--text);border:1px solid #405970}
button.danger{background:#6d2c37;color:#fff}
button:disabled{opacity:.35;cursor:not-allowed}
h2{font-size:18px;margin:0 0 10px;font-weight:700}
h3{font-size:13px;color:var(--gold);letter-spacing:1px;text-transform:uppercase;margin:0 0 9px}
.status{color:var(--muted);font-size:13px;margin-top:8px;line-height:1.45}
.tabs{display:flex;gap:8px;flex-wrap:wrap}
.tabs button{flex:1;min-width:130px;font-size:clamp(11px,2.6vw,13px);padding:12px 8px;min-height:var(--tap)}
.tabs button.active{background:var(--gold);color:#101722}
.tabs button:not(.active){background:#20364b;color:#d8e2eb}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:9px;max-height:min(60vh,540px);overflow:auto;padding:4px;-webkit-overflow-scrolling:touch}
.champ{position:relative;background:#0a1724;border:1px solid #30465b;border-radius:10px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px;color:var(--text);min-width:0;min-height:var(--tap);font-family:inherit}
.champ img,.champ .ph{width:64px;height:64px;object-fit:cover;border:1px solid #64798c;border-radius:6px;background:#1b2b3b}
.champ span{font-size:11.5px;text-align:center;line-height:1.15;overflow-wrap:anywhere;max-width:100%}
.champ:hover{border-color:var(--gold)}
.champ:active{transform:scale(.97)}
.champ.selected{border:2px solid var(--green);background:#163a35}
.champ.banned{opacity:.28;filter:grayscale(1);pointer-events:none}
.champ:disabled{cursor:not-allowed}
.champ .ph{display:flex;align-items:center;justify-content:center;text-align:center;font-size:12px;font-weight:800;color:var(--gold);background:linear-gradient(135deg,#1a2c3f,#0a1724);border:1px solid var(--gold);line-height:1.05;padding:3px;letter-spacing:.5px}
.columns{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.slot{background:#0a1724;border:1px dashed #53697d;border-radius:10px;padding:12px;min-height:110px}
.slot strong{display:block;margin-bottom:8px;font-size:14px}
.result{font-size:clamp(20px,4vw,32px);color:var(--gold);font-weight:900;text-align:center;padding:14px}
.pill{display:inline-block;border:1px solid #496075;border-radius:99px;padding:4px 10px;font-size:11px;color:var(--muted);margin-right:6px;margin-bottom:4px;background:#0d1a26}
.hidden{display:none!important}
.footer{text-align:center;color:#71869a;font-size:11.5px;margin-top:18px;padding:0 8px;line-height:1.5}
.pick{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pick img,.pick .ph{width:58px;height:58px;border-radius:8px;border:1px solid var(--gold);object-fit:cover;background:#1b2b3b;flex:0 0 auto}
.pick .ph{display:flex;align-items:center;justify-content:center;text-align:center;font-size:11px;font-weight:800;color:var(--gold);background:linear-gradient(135deg,#1a2c3f,#0a1724);line-height:1.05;padding:3px}
.pick .pname{font-weight:800;font-size:14px;color:var(--text);line-height:1.2}
.pick .pmuted{font-size:10px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-top:2px}
.pick .pban{font-size:10px;color:var(--red);letter-spacing:1px;text-transform:uppercase;margin-top:2px}
.empty{color:var(--muted);font-size:12.5px;font-style:italic}
.winner{display:flex;flex-direction:column;align-items:center;gap:12px;padding:6px 0}
.winner img,.winner .ph{width:120px;height:120px;border-radius:14px;border:2px solid var(--gold);object-fit:cover;background:#1b2b3b;box-shadow:0 8px 24px #0008}
.winner .ph{display:flex;align-items:center;justify-content:center;text-align:center;font-size:20px;font-weight:800;color:var(--gold);background:linear-gradient(135deg,#1a2c3f,#0a1724);line-height:1.05;padding:8px}
.winner .wlabel{font-size:12px;letter-spacing:3px;color:var(--muted);text-transform:uppercase}
.winner .wname{font-size:clamp(22px,5vw,32px);color:var(--gold);font-weight:900;text-align:center;line-height:1.1}
.scoreboard{display:flex;justify-content:space-between;align-items:center;background:#0d1a26;border:1px solid #32495e;border-radius:12px;padding:12px 18px;margin-bottom:14px;flex-wrap:wrap;gap:10px}
.score-team{font-weight:800;font-size:15px;display:flex;align-items:center;gap:10px}
.score-num{background:var(--gold);color:#101722;font-size:18px;font-weight:900;padding:2px 12px;border-radius:6px;min-width:36px;text-align:center}
.score-controls{display:flex;gap:8px;align-items:center}
.score-btn{background:#20364b;color:var(--gold);border:1px solid #405970;padding:6px 12px;font-size:12px;min-height:36px}
#toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%) translateY(20px);background:#101f30;border:1px solid var(--gold);border-radius:10px;padding:12px 18px;color:var(--text);font-weight:700;font-size:13px;box-shadow:0 10px 30px #000c;opacity:0;transition:opacity .2s,transform .2s;z-index:50;max-width:90vw;text-align:center}
#toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
#toast.err{border-color:var(--red)}
@media (min-width:600px){.grid{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}.champ img,.champ .ph{width:68px;height:68px}}
@media (max-width:599px){.columns{grid-template-columns:1fr}.row .field{min-width:100%}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}button:active,.champ:active{transform:none}}
</style>
</head>
<body>
<header>
  <div class="kicker">PATAGONIA ESPORTS · TORNEO OFICIAL</div>
  <h1>LEAGUE OF LEGENDS · 1v1 DRAFT PRO</h1>
  <div class="sub">Sistema optimizado para Series Bo3 y Bo5 en Tablet</div>
</header>
<main>
  <section class="toolbar">
    <div class="row">
      <div class="field"><label for="p1">Jugador 1</label><input id="p1" value="Jugador 1" maxlength="24" autocomplete="off" enterkeyhint="done"></div>
      <div class="field"><label for="p2">Jugador 2</label><input id="p2" value="Jugador 2" maxlength="24" autocomplete="off" enterkeyhint="done"></div>
      <div class="field"><label for="seriesType">Formato de Serie</label><select id="seriesType" onchange="onSeriesTypeChange()"><option value="bo3">Al Mejor de 3 (Bo3)</option><option value="bo5">Al Mejor de 5 (Bo5)</option></select></div>
      <div class="field"><label for="game">Partida actual</label><select id="game" onchange="onGameChange()"></select></div>
    </div>
    <div class="scoreboard" id="scoreboard">
      <div class="score-team"><span id="sbP1">Jugador 1</span> <span class="score-num" id="score1">0</span></div>
      <div style="display:flex;gap:8px;align-items:center">
        <span style="color:var(--muted);font-size:12px;font-weight:700">GANADOR PARTIDA:</span>
        <button class="score-btn" type="button" onclick="setGameWinner(1)">Gana J1</button>
        <button class="score-btn" type="button" onclick="setGameWinner(2)">Gana J2</button>
        <button class="score-btn secondary" type="button" onclick="setGameWinner(0)">Borrar</button>
      </div>
      <div class="score-team"><span class="score-num" id="score2">0</span> <span id="sbP2">Jugador 2</span></div>
    </div>
    <div class="status">El estado de cada partida y serie se guarda automáticamente. Funciona 100% offline.</div>
  </section>

  <section class="toolbar" id="modeToolbar">
    <h2>Elegí el formato de draft para esta partida</h2>
    <div class="tabs">
      <button id="freeTab" type="button" onclick="setMode('free')">PICK LIBRE · 173 CAMPEONES</button>
      <button id="poolTab" type="button" onclick="setMode('pool')">POOL DE 10 · 2 BANEOS + SORTEO</button>
      <button id="deciderTab" type="button" class="hidden" onclick="setMode('decider')">⚡ DECIDER BO5 (POOL 10 · 2 BANS · SORTEO DE 8)</button>
    </div>
  </section>

  <section class="panel" id="freePanel">
    <div class="row" style="justify-content:space-between;align-items:center">
      <div><h2>Selección libre de campeones</h2><span class="pill">173 campeones</span><span class="pill">1 pick por jugador</span></div>
      <button class="secondary" type="button" onclick="resetCurrent()">Reiniciar partida actual</button>
    </div>
    <div class="row" style="margin:12px 0"><div class="field"><label for="searchFree">Buscar campeón</label><input id="searchFree" placeholder="Escribí el nombre..." oninput="onSearch()" maxlength="40" autocomplete="off" enterkeyhint="search"></div></div>
    <div class="columns" style="margin-bottom:12px">
      <div class="slot"><strong id="p1name">Jugador 1</strong><div id="pick1"></div></div>
      <div class="slot"><strong id="p2name">Jugador 2</strong><div id="pick2"></div></div>
    </div>
    <div class="grid" id="freeGrid"></div>
  </section>

  <section class="panel hidden" id="poolPanel">
    <div class="row" style="justify-content:space-between;align-items:center">
      <div><h2>Pool de 10 campeones con 2 baneos</h2><span class="pill">10 campeones seleccionados</span><span class="pill">2 bans + sorteo aleatorio</span></div>
      <button class="secondary" type="button" onclick="resetCurrent()">Reiniciar partida actual</button>
    </div>
    <div class="columns" style="margin:12px 0">
      <div class="slot">
        <strong id="banp1name">Jugador 1 · BAN</strong>
        <div id="ban1" style="margin-bottom:10px"></div>
        <button id="ban1btn" type="button" onclick="chooseBan(1)">Confirmar Ban J1</button>
      </div>
      <div class="slot">
        <strong id="banp2name">Jugador 2 · BAN</strong>
        <div id="ban2" style="margin-bottom:10px"></div>
        <button id="ban2btn" type="button" onclick="chooseBan(2)">Confirmar Ban J2</button>
      </div>
    </div>
    <div class="status" id="banStatus">Primero el Jugador 1 selecciona su ban; después el Jugador 2.</div>
    <div class="grid" id="poolGrid"></div>
    <div style="text-align:center;margin-top:16px">
      <button id="drawBtn" type="button" onclick="drawWinner()" disabled>⚡ REALIZAR SORTEO ALEATORIO (ENTRE 8)</button>
      <div id="drawResult"></div>
      <button class="secondary" type="button" style="margin-top:10px" onclick="resetCurrent()">Reiniciar este draft</button>
    </div>
  </section>

  <section class="panel hidden" id="deciderPanel">
    <div class="row" style="justify-content:space-between;align-items:center">
      <div><h2>⚡ Decider Bo5 · Partida 5 (Definitiva)</h2><span class="pill">Pool especial de 10</span><span class="pill">2 bans (1 c/u) + Sorteo de 8</span></div>
      <button class="secondary" type="button" onclick="resetCurrent()">Reiniciar Decider</button>
    </div>
    <div class="status" style="margin:10px 0; color:var(--gold)">
      Regla especial Bo5: Cada jugador banea 1 campeón del pool de 10. Los 8 campeones restantes participan en el sorteo definitivo para definir el campeón del Decider.
    </div>
    <div class="columns" style="margin:12px 0">
      <div class="slot">
        <strong id="deciderBanp1">Jugador 1 · BAN DECIDER</strong>
        <div id="deciderBan1" style="margin-bottom:10px"></div>
        <button id="deciderBan1btn" type="button" onclick="chooseDeciderBan(1)">Confirmar Ban J1</button>
      </div>
      <div class="slot">
        <strong id="deciderBanp2">Jugador 2 · BAN DECIDER</strong>
        <div id="deciderBan2" style="margin-bottom:10px"></div>
        <button id="deciderBan2btn" type="button" onclick="chooseDeciderBan(2)">Confirmar Ban J2</button>
      </div>
    </div>
    <div class="status" id="deciderStatus">Turno de baneo del Jugador 1.</div>
    <div class="grid" id="deciderGrid"></div>
    <div style="text-align:center;margin-top:16px">
      <button id="deciderDrawBtn" type="button" onclick="drawDeciderWinner()" disabled>⚡ REALIZAR SORTEO DECIDER (ENTRE 8)</button>
      <div id="deciderDrawResult"></div>
    </div>
  </section>

  <div class="footer">Miniaturas embebidas (Data Dragon v16.23.1 · Riot Games). Optimizado para tablets y uso offline. Patagonia Esports.</div>
</main>
<div id="toast" role="status" aria-live="polite"></div>

<script>
"use strict";
${i64Block}
${i128Block}

const champions = Object.keys(ICONS_64);
const championSet = new Set(champions);
const poolNames = ["Akali","Yasuo","Yone","Irelia","Riven","Fiora","Lee Sin","Sylas","Jayce","Lucian"];
const poolSet = new Set(poolNames);
const validPool = poolNames.filter(n => championSet.has(n));

const icon = n => ICONS_64[n] || "";
const iconBig = n => ICONS_128[n] || "";

const STORAGE_KEY = "patagonia_lol_1v1_draft_v3";

function fresh(){
  return {
    picks: [null, null],
    bans: [],
    banTurn: 0,
    winner: null,
    gameWinner: null,
    deciderBans: [],
    deciderBanTurn: 0,
    deciderWinner: null
  };
}

function defaultPersist(){
  return {
    version: 3,
    seriesType: "bo3",
    mode: "free",
    p1: "Jugador 1",
    p2: "Jugador 2",
    games: {
      "1": fresh(), "2": fresh(), "3": fresh(), "4": fresh(), "5": fresh()
    }
  };
}

function loadPersist(){
  let p;
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return defaultPersist();
    p = JSON.parse(raw);
  }catch(e){
    console.warn("Estado guardado corrupto, reiniciando:", e);
    return defaultPersist();
  }
  const d = defaultPersist();
  if(!p || typeof p !== "object" || p.version !== 3) return d;
  const clean = s => (typeof s === "string" ? s.slice(0,24) : d.p1);
  const p1 = clean(p.p1); const p2 = clean(p.p2);
  const seriesType = (p.seriesType === "bo5") ? "bo5" : "bo3";
  const mode = (p.mode === "pool" || p.mode === "decider") ? p.mode : "free";
  const games = {};
  for(const g of ["1","2","3","4","5"]){
    const src = (p.games && p.games[g]) ? p.games[g] : fresh();
    games[g] = sanitizeState(src);
  }
  return {version:3, seriesType, mode, p1, p2, games};
}

function sanitizeState(st){
  const d = fresh();
  if(!st || typeof st !== "object") return d;
  let picks = Array.isArray(st.picks) ? st.picks.slice(0,2) : [];
  while(picks.length < 2) picks.push(null);
  picks = picks.map(x => (typeof x === "string" && championSet.has(x)) ? x : null);
  
  let bans = Array.isArray(st.bans) ? st.bans.slice(0,2) : [];
  bans = bans.filter(x => typeof x === "string" && poolSet.has(x));
  bans = Array.from(new Set(bans)).slice(0,2);
  let banTurn = Number(st.banTurn);
  if(!Number.isFinite(banTurn) || banTurn < 0) banTurn = 0;
  if(banTurn > 2) banTurn = 2;
  if(bans.length === 0 && banTurn > 0) banTurn = 0;
  if(bans.length === 1 && banTurn !== 1) banTurn = 1;
  if(bans.length >= 2 && banTurn < 2) banTurn = 2;
  
  let winner = (typeof st.winner === "string" && poolSet.has(st.winner)) ? st.winner : null;
  if(winner && bans.length < 2){ winner = null; }
  
  let gameWinner = Number(st.gameWinner);
  if(![0,1,2].includes(gameWinner)) gameWinner = 0;

  let deciderBans = Array.isArray(st.deciderBans) ? st.deciderBans.slice(0,2) : [];
  deciderBans = deciderBans.filter(x => typeof x === "string" && poolSet.has(x));
  deciderBans = Array.from(new Set(deciderBans)).slice(0,2);
  let deciderBanTurn = Number(st.deciderBanTurn);
  if(!Number.isFinite(deciderBanTurn) || deciderBanTurn < 0) deciderBanTurn = 0;
  if(deciderBanTurn > 2) deciderBanTurn = 2;
  if(deciderBans.length === 0 && deciderBanTurn > 0) deciderBanTurn = 0;
  if(deciderBans.length === 1 && deciderBanTurn !== 1) deciderBanTurn = 1;
  if(deciderBans.length >= 2 && deciderBanTurn < 2) deciderBanTurn = 2;

  let deciderWinner = (typeof st.deciderWinner === "string" && poolSet.has(st.deciderWinner)) ? st.deciderWinner : null;

  return {picks, bans, banTurn, winner, gameWinner, deciderBans, deciderBanTurn, deciderWinner};
}

let persist = loadPersist();
let stateByGame = persist.games;
let seriesType = persist.seriesType;
let mode = persist.mode;
let selectedFree = null, selectedBan = null, selectedDeciderBan = null;

function savePersist(){
  try{
    persist.seriesType = seriesType;
    persist.mode = mode;
    persist.p1 = document.getElementById("p1").value;
    persist.p2 = document.getElementById("p2").value;
    persist.games = stateByGame;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persist));
  }catch(e){
    console.warn("No se pudo guardar el estado:", e);
  }
}

function $(id){return document.getElementById(id);}
function s(){return stateByGame[$("game").value];}
function names(){
  const a = ($("p1").value||"").trim() || "Jugador 1";
  const b = ($("p2").value||"").trim() || "Jugador 2";
  return [a, b];
}

function vibrate(){
  if(typeof navigator !== "undefined" && typeof navigator.vibrate === "function"){
    try{ navigator.vibrate(25); }catch(e){}
  }
}

let toastTimer = null;
function toast(msg, isErr){
  const t = $("toast");
  t.textContent = msg;
  t.classList.toggle("err", !!isErr);
  t.classList.add("show");
  if(toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 2800);
}

function secureRandom(max){
  if(max <= 0) return 0;
  const c = (window.crypto || window.msCrypto);
  if(c && typeof c.getRandomValues === "function"){
    try{
      const buf = new Uint32Array(1);
      c.getRandomValues(buf);
      return buf[0] % max;
    }catch(e){}
  }
  return Math.floor(Math.random()*max);
}

function updateGameSelector(){
  const gSel = $("game");
  const cur = gSel.value || "1";
  gSel.innerHTML = "";
  const maxG = (seriesType === "bo5") ? 5 : 3;
  for(let i=1; i<=maxG; i++){
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = (seriesType === "bo5" && i === 5) ? "Partida 5 (⚡ DECIDER BO5)" : ("Partida " + i);
    gSel.appendChild(opt);
  }
  if(Number(cur) <= maxG){
    gSel.value = cur;
  }else{
    gSel.value = "1";
  }
}

function updateSeriesTypeUI(){
  $("seriesType").value = seriesType;
  updateGameSelector();
  
  const curGame = $("game").value;
  const isDecider = (seriesType === "bo5" && curGame === "5");
  
  $("deciderTab").classList.toggle("hidden", !(seriesType === "bo5" && curGame === "5"));
  
  if(isDecider){
    if(mode !== "decider") mode = "decider";
  }else{
    if(mode === "decider") mode = "free";
  }
  
  $("freeTab").classList.toggle("active", mode==="free");
  $("poolTab").classList.toggle("active", mode==="pool");
  $("deciderTab").classList.toggle("active", mode==="decider");

  $("freePanel").classList.toggle("hidden", mode!=="free");
  $("poolPanel").classList.toggle("hidden", mode!=="pool");
  $("deciderPanel").classList.toggle("hidden", mode!=="decider");

  updateScoreboardDisplay();
}

function setSeriesType(st){
  seriesType = (st === "bo5") ? "bo5" : "bo3";
  selectedFree = null;
  selectedBan = null;
  selectedDeciderBan = null;
  vibrate();
  updateSeriesTypeUI();
  renderAll();
  savePersist();
}

function onSeriesTypeChange(){
  setSeriesType($("seriesType").value);
}

function setMode(m){
  const curGame = $("game").value;
  const isDecider = (seriesType === "bo5" && curGame === "5");
  if(isDecider && m !== "decider") m = "decider";
  if(!isDecider && m === "decider") m = "free";

  mode = m;
  selectedFree = null;
  selectedBan = null;
  selectedDeciderBan = null;
  vibrate();
  
  $("freeTab").classList.toggle("active", mode==="free");
  $("poolTab").classList.toggle("active", mode==="pool");
  $("deciderTab").classList.toggle("active", mode==="decider");

  $("freePanel").classList.toggle("hidden", mode!=="free");
  $("poolPanel").classList.toggle("hidden", mode!=="pool");
  $("deciderPanel").classList.toggle("hidden", mode!=="decider");

  renderAll();
  savePersist();
}

function setGameWinner(winnerNum){
  const st = s();
  st.gameWinner = winnerNum;
  vibrate();
  updateScoreboardDisplay();
  renderAll();
  savePersist();
  toast(winnerNum === 0 ? "Ganador de partida borrado." : ("¡Se marcó ganador a " + names()[winnerNum-1] + "!"));
}

function updateScoreboardDisplay(){
  const nm = names();
  $("sbP1").textContent = nm[0];
  $("sbP2").textContent = nm[1];

  let w1 = 0, w2 = 0;
  const maxG = (seriesType === "bo5") ? 5 : 3;
  for(let i=1; i<=maxG; i++){
    const gw = stateByGame[String(i)] ? stateByGame[String(i)].gameWinner : 0;
    if(gw === 1) w1++;
    if(gw === 2) w2++;
  }
  $("score1").textContent = w1;
  $("score2").textContent = w2;
}

function imgEl(name, big){
  const src = big ? iconBig(name) : icon(name);
  if(!src){
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = name;
    return ph;
  }
  const img = document.createElement("img");
  img.loading = "lazy";
  img.decoding = "async";
  img.width = big ? 128 : 60;
  img.height = big ? 128 : 60;
  img.alt = name;
  img.src = src;
  img.addEventListener("error", ()=>{
    if(!img.parentNode) return;
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = name;
    img.parentNode.replaceChild(ph, img);
  });
  return img;
}

function pickDisplay(name, tag, tagClass){
  const wrap = document.createElement("div");
  wrap.className = "pick";
  wrap.appendChild(imgEl(name, false));
  const info = document.createElement("div");
  const nm = document.createElement("div");
  nm.className = "pname";
  nm.textContent = name;
  info.appendChild(nm);
  if(tag){
    const tg = document.createElement("div");
    tg.className = tagClass || "pmuted";
    tg.textContent = tag;
    info.appendChild(tg);
  }
  wrap.appendChild(info);
  return wrap;
}

function emptyMsg(txt){
  const d = document.createElement("div");
  d.className = "empty";
  d.textContent = txt;
  return d;
}

function card(n, cls, onclick){
  const b = document.createElement("button");
  b.type = "button";
  b.className = "champ " + (cls || "");
  b.appendChild(imgEl(n, false));
  const span = document.createElement("span");
  span.textContent = n;
  b.appendChild(span);
  if(onclick) b.addEventListener("click", () => { vibrate(); onclick(); });
  return b;
}

function renderFree(){
  const grid = $("freeGrid");
  grid.innerHTML = "";
  const q = currentSearch;
  const st = s();
  const list = champions.filter(n => n.toLocaleLowerCase("es").includes(q));
  const allPicked = st.picks.every(Boolean);
  if(list.length === 0){
    const m = document.createElement("div");
    m.className = "status";
    m.style.gridColumn = "1/-1";
    m.textContent = "No hay campeones que coincidan con la búsqueda.";
    grid.appendChild(m);
  }else{
    list.forEach(n => {
      const used = st.picks.includes(n);
      const b = card(n, used ? "banned" : "", () => {
        selectedFree = n;
        if(allPicked){
          toast("Los dos jugadores ya eligieron. Reiniciá la partida para volver a seleccionar.", true);
          return;
        }
        const who = st.picks[0] === null ? 0 : (st.picks[1] === null ? 1 : -1);
        if(who < 0){
          toast("Los dos jugadores ya eligieron.", true);
          return;
        }
        st.picks[who] = n;
        selectedFree = null;
        renderAll();
        savePersist();
      });
      b.disabled = used || allPicked;
      grid.appendChild(b);
    });
  }
  const nm = names();
  $("p1name").textContent = nm[0];
  $("p2name").textContent = nm[1];
  const p1 = $("pick1"); p1.innerHTML = ""; p1.appendChild(st.picks[0] ? pickDisplay(st.picks[0]) : emptyMsg("Todavía no eligió"));
  const p2 = $("pick2"); p2.innerHTML = ""; p2.appendChild(st.picks[1] ? pickDisplay(st.picks[1]) : emptyMsg("Todavía no eligió"));
}

function renderPool(){
  const st = s(), nm = names(), grid = $("poolGrid");
  grid.innerHTML = "";
  validPool.forEach(n => {
    const banned = st.bans.includes(n);
    const b = card(n, banned ? "banned" : "", () => {
      if(st.bans.length >= 2 || st.winner !== null){
        toast("Los 2 bans ya están confirmados. Podés reiniciar esta partida si querés cambiarlos.", true);
        return;
      }
      selectedBan = n;
      renderPool();
    });
    if(selectedBan === n) b.classList.add("selected");
    b.disabled = banned || st.bans.length >= 2 || st.winner !== null;
    grid.appendChild(b);
  });
  $("banp1name").textContent = nm[0] + " · BAN";
  $("banp2name").textContent = nm[1] + " · BAN";
  const b1 = $("ban1"); b1.innerHTML = ""; b1.appendChild(st.bans[0] ? pickDisplay(st.bans[0], "BANEADO", "pban") : emptyMsg("Elegí un campeón"));
  const b2 = $("ban2"); b2.innerHTML = ""; b2.appendChild(st.bans[1] ? pickDisplay(st.bans[1], "BANEADO", "pban") : emptyMsg("Elegí un campeón"));
  $("ban1btn").disabled = st.banTurn !== 0 || !selectedBan || st.bans.length !== 0;
  $("ban2btn").disabled = st.banTurn !== 1 || !selectedBan || st.bans.length !== 1;
  
  if(st.bans.length >= 2){
    $("banStatus").textContent = "¡Baneos completados! Realizá el sorteo o reiniciá para cambiar los bans.";
  } else {
    $("banStatus").textContent = st.banTurn === 0 ? (nm[0] + ": seleccioná y confirmá tu ban.") :
                                  (nm[1] + ": seleccioná y confirmá tu ban.");
  }

  $("drawBtn").disabled = st.bans.length !== 2 || st.winner !== null;
  const dr = $("drawResult"); dr.innerHTML = "";
  if(st.winner){
    const w = document.createElement("div"); w.className = "winner";
    w.appendChild(imgEl(st.winner, true));
    const lbl = document.createElement("div"); lbl.className = "wlabel"; lbl.textContent = "CAMPEÓN SORTEADO"; w.appendChild(lbl);
    const nm2 = document.createElement("div"); nm2.className = "wname"; nm2.textContent = st.winner; w.appendChild(nm2);
    dr.appendChild(w);
  }else{
    const r = document.createElement("div"); r.className = "result";
    r.textContent = st.bans.length === 2 ? "¡Listos para sortear el campeón!" : "Esperando los dos baneos del pool…";
    dr.appendChild(r);
  }
}

function renderDecider(){
  const st = s(), nm = names(), grid = $("deciderGrid");
  grid.innerHTML = "";
  validPool.forEach(n => {
    const banned = st.deciderBans.includes(n);
    const b = card(n, banned ? "banned" : "", () => {
      if(st.deciderBans.length >= 2 || st.deciderWinner !== null){
        toast("Los bans del Decider ya están confirmados.", true);
        return;
      }
      selectedDeciderBan = n;
      renderDecider();
    });
    if(selectedDeciderBan === n) b.classList.add("selected");
    b.disabled = banned || st.deciderBans.length >= 2 || st.deciderWinner !== null;
    grid.appendChild(b);
  });
  $("deciderBanp1").textContent = nm[0] + " · BAN DECIDER";
  $("deciderBanp2").textContent = nm[1] + " · BAN DECIDER";
  const db1 = $("deciderBan1"); db1.innerHTML = ""; db1.appendChild(st.deciderBans[0] ? pickDisplay(st.deciderBans[0], "BANEADO", "pban") : emptyMsg("Elegí un ban"));
  const db2 = $("deciderBan2"); db2.innerHTML = ""; db2.appendChild(st.deciderBans[1] ? pickDisplay(st.deciderBans[1], "BANEADO", "pban") : emptyMsg("Elegí un ban"));
  $("deciderBan1btn").disabled = st.deciderBanTurn !== 0 || !selectedDeciderBan || st.deciderBans.length !== 0;
  $("deciderBan2btn").disabled = st.deciderBanTurn !== 1 || !selectedDeciderBan || st.deciderBans.length !== 1;
  $("deciderStatus").textContent = st.deciderBanTurn === 0 ? (nm[0] + ": seleccioná y confirmá el ban del Decider.") :
                                  st.deciderBanTurn === 1 ? (nm[1] + ": seleccioná y confirmá el ban del Decider.") :
                                  "¡2 bans del Decider definidos! Sorteo entre los 8 campeones restantes.";
  $("deciderDrawBtn").disabled = st.deciderBans.length !== 2 || st.deciderWinner !== null;
  const dr = $("deciderDrawResult"); dr.innerHTML = "";
  if(st.deciderWinner){
    const w = document.createElement("div"); w.className = "winner";
    w.appendChild(imgEl(st.deciderWinner, true));
    const lbl = document.createElement("div"); lbl.className = "wlabel"; lbl.textContent = "CAMPEÓN DECIDER SORTEADO"; w.appendChild(lbl);
    const nm2 = document.createElement("div"); nm2.className = "wname"; nm2.textContent = st.deciderWinner; w.appendChild(nm2);
    dr.appendChild(w);
  }else{
    const r = document.createElement("div"); r.className = "result";
    r.textContent = st.deciderBans.length === 2 ? "¡Listos para el sorteo del Decider!" : "Esperando los 2 bans del Decider…";
    dr.appendChild(r);
  }
}

function chooseBan(player){
  const st = s();
  if(!selectedBan){ toast("Primero seleccioná un campeón para banear.", true); return; }
  if(player === 1 && st.banTurn === 0 && st.bans.length === 0){
    st.bans.push(selectedBan); st.banTurn = 1;
  }else if(player === 2 && st.banTurn === 1 && st.bans.length === 1){
    st.bans.push(selectedBan); st.banTurn = 2;
  }else{
    toast("No es el turno de este jugador para banear.", true);
    return;
  }
  selectedBan = null;
  renderAll();
  savePersist();
}

function chooseDeciderBan(player){
  const st = s();
  if(!selectedDeciderBan){ toast("Primero seleccioná un campeón para banear.", true); return; }
  if(player === 1 && st.deciderBanTurn === 0 && st.deciderBans.length === 0){
    st.deciderBans.push(selectedDeciderBan); st.deciderBanTurn = 1;
  }else if(player === 2 && st.deciderBanTurn === 1 && st.deciderBans.length === 1){
    st.deciderBans.push(selectedDeciderBan); st.deciderBanTurn = 2;
  }else{
    toast("No es el turno de este jugador para banear en el Decider.", true);
    return;
  }
  selectedDeciderBan = null;
  renderAll();
  savePersist();
}

function drawWinner(){
  const st = s();
  if(st.bans.length !== 2 || st.winner){ return; }
  const available = validPool.filter(n => !st.bans.includes(n));
  if(available.length === 0){
    toast("No quedan campeones para sortear.", true);
    return;
  }
  st.winner = available[secureRandom(available.length)];
  renderPool();
  savePersist();
}

function drawDeciderWinner(){
  const st = s();
  if(st.deciderBans.length !== 2 || st.deciderWinner){ return; }
  const available = validPool.filter(n => !st.deciderBans.includes(n));
  if(available.length === 0){
    toast("No quedan campeones para el sorteo del Decider.", true);
    return;
  }
  st.deciderWinner = available[secureRandom(available.length)];
  renderDecider();
  savePersist();
}

function resetCurrent(){
  const g = $("game").value;
  stateByGame[g] = fresh();
  selectedFree = null;
  selectedBan = null;
  selectedDeciderBan = null;
  $("searchFree").value = "";
  currentSearch = "";
  updateSeriesTypeUI();
  renderAll();
  savePersist();
  toast("Partida " + g + " reiniciada por completo.");
}

function renderAll(){
  renderFree();
  renderPool();
  renderDecider();
}

let currentSearch = "";
let searchTimer = null;
function onSearch(){
  if(searchTimer) clearTimeout(searchTimer);
  searchTimer = setTimeout(()=>{
    currentSearch = ($("searchFree").value||"").toLocaleLowerCase("es");
    renderFree();
  }, 120);
}

function onGameChange(){
  selectedFree = null;
  selectedBan = null;
  selectedDeciderBan = null;
  const curGame = $("game").value;
  const isDecider = (seriesType === "bo5" && curGame === "5");
  if(isDecider){
    setMode("decider");
  }else{
    if(mode === "decider") setMode("free");
  }
  updateSeriesTypeUI();
  renderAll();
}

$("p1").addEventListener("input", () => { persist.p1 = $("p1").value; savePersist(); updateScoreboardDisplay(); renderAll(); });
$("p2").addEventListener("input", () => { persist.p2 = $("p2").value; savePersist(); updateScoreboardDisplay(); renderAll(); });

// Inicialización
$("p1").value = persist.p1;
$("p2").value = persist.p2;
updateSeriesTypeUI();
setMode(mode);
renderAll();
</script>
</body>
</html>
`;

fs.writeFileSync('index.html', fullHtml);
console.log('Successfully updated index.html with bug fixes.');
