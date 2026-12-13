const fs = require('fs');

const originalHtml = fs.readFileSync('Patagonia_Esports_LoL_1v1_Draft_2.html', 'utf8');

// Extract ICONS_64 and ICONS_128 definitions from originalHtml
const s64Idx = originalHtml.indexOf('const ICONS_64=');
const s128Idx = originalHtml.indexOf('const ICONS_128=');
const scriptTagIdx = originalHtml.indexOf('<script>');

// Let's extract everything from const ICONS_64 up to the end of script
const scriptContent = originalHtml.slice(s64Idx, originalHtml.lastIndexOf('</script>'));

const newHtml = `<!doctype html>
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
.scoreboard{display:flex;justify-content:center;align-items:center;gap:16px;background:#0d1a26;border:1px solid #32495e;border-radius:12px;padding:10px 18px;margin-bottom:14px}
.score-team{font-weight:800;font-size:15px;display:flex;align-items:center;gap:8px}
.score-num{background:var(--gold);color:#101722;font-size:18px;font-weight:900;padding:2px 10px;border-radius:6px;min-width:32px;text-align:center}
.score-vs{color:var(--muted);font-size:13px;font-weight:700}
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
      <div class="score-vs">VS</div>
      <div class="score-team"><span class="score-num" id="score2">0</span> <span id="sbP2">Jugador 2</span></div>
    </div>
    <div class="status">El estado de cada partida se guarda automáticamente en el navegador. Funciona 100% offline.</div>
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
${scriptContent}
</script>
</body>
</html>
`;

// Now let us patch the JavaScript content inside newHtml or adjust functions to support Bo3/Bo5 and seriesType.
// Let us write a robust replacement or patch in build.js for the JS functions.
fs.writeFileSync('index.html', newHtml);
console.log('Successfully generated index.html');
