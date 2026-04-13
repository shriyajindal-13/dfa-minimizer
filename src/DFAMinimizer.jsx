import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   CSS (injected once)
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg:#f3f4f6; --bg1:#ffffff; --bg2:#f0f1f5; --bg3:#e3e4eb;
  --border:#d1d5db; --border2:#9ca3af;
  --text:#111827; --text2:#4b5563; --text3:#6b7280;
  --accent:#1f2933; --accent2:#111827;
  --green:#15803d; --red:#b91c1c; --amber:#d97706;
  --purple:#6d28d9; --cyan:#0f766e; --pink:#be185d;
  --glow:rgba(17,24,39,0.14); --glow2:rgba(15,23,42,0.12);
  --radius:10px; --radius2:6px;
  --mono:"JetBrains Mono",monospace;
  --sans:"Space Grotesk",sans-serif;
  --shadow:0 14px 40px rgba(15,23,42,0.16);
  --shadow2:0 1px 4px rgba(15,23,42,0.16);
}
html { scroll-behavior: smooth; }
.dfa-root {
  background: radial-gradient(circle at top,#f9fafb 0,#f3f4f6 40%,#e5e7eb 100%);
  color: var(--text); font-family: var(--sans); font-size:15px;
  min-height:100vh; line-height:1.6; overflow-x:hidden; position:relative;
}
.dfa-root::before {
  content:''; position:fixed; inset:0;
  background-image:linear-gradient(rgba(15,23,42,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,0.035) 1px,transparent 1px);
  background-size:40px 40px; pointer-events:none; z-index:0;
}
.dfa-app { position:relative; z-index:1; max-width:1400px; margin:0 auto; padding:0 24px 60px; }
header { padding:32px 0 28px; border-bottom:1px solid var(--border); margin-bottom:32px; display:flex; align-items:center; justify-content:space-between; }
.logo { display:flex; align-items:center; gap:14px; }
.logo-icon { width:42px; height:42px; background:linear-gradient(135deg,#111827,#1f2933); border-radius:var(--radius); display:flex; align-items:center; justify-content:center; font-size:20px; color:#f9fafb; box-shadow:0 0 18px var(--glow),0 0 34px var(--glow2); }
.logo-text h1 { font-size:22px; font-weight:700; letter-spacing:-0.5px; color:var(--accent2); }
.logo-text p { font-size:13px; color:var(--text3); font-family:var(--mono); letter-spacing:0.5px; }
.logo-text .student-info { margin-top:4px; font-size:0.9rem; color:#555; font-family:var(--sans); }
.header-badge { font-family:var(--mono); font-size:12px; color:var(--accent); border:1px solid rgba(17,24,39,0.18); padding:4px 12px; border-radius:20px; background:#f5f5f4; }
.main-grid { display:grid; grid-template-columns:380px 1fr; gap:24px; align-items:start; }
@media(max-width:900px){ .main-grid { grid-template-columns:1fr; } }
.panel { background:var(--bg1); border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; box-shadow:var(--shadow2); }
.panel-header { padding:14px 18px; border-bottom:1px solid var(--border); background:linear-gradient(135deg,#f9fafb,#f3f4f6); display:flex; align-items:center; justify-content:space-between; }
.panel-title { font-size:13px; font-weight:600; letter-spacing:1px; text-transform:uppercase; color:var(--text3); font-family:var(--mono); }
.panel-body { padding:18px; }
.form-group { margin-bottom:14px; }
.form-label { display:block; font-size:11px; font-weight:600; letter-spacing:0.3px; text-transform:uppercase; color:var(--text3); margin-bottom:6px; font-family:var(--mono); }
.form-input { width:100%; padding:9px 12px; background:#f9fafb; border:1px solid var(--border); border-radius:var(--radius2); color:var(--text); font-family:var(--mono); font-size:13px; transition:border-color 0.2s,box-shadow 0.2s,background 0.2s; outline:none; }
.form-input:focus { border-color:var(--accent); box-shadow:0 0 0 3px rgba(15,23,42,0.12); background:#fff; }
.form-input::placeholder { color:var(--text3); }
.form-row { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.trans-table-wrap { overflow-x:auto; }
.trans-input-table { width:100%; border-collapse:collapse; }
.trans-input-table th { font-size:10px; font-weight:600; letter-spacing:1px; text-transform:uppercase; color:var(--text3); font-family:var(--mono); padding:8px 10px; border-bottom:1px solid var(--border); text-align:left; background:var(--bg2); }
.trans-input-table td { padding:4px 6px; border-bottom:1px solid var(--border); }
.trans-input-table td:last-child { width:36px; }
.trans-cell { width:100%; padding:6px 8px; background:#f9fafb; border:1px solid var(--border); border-radius:4px; color:var(--text); font-family:var(--mono); font-size:12px; outline:none; transition:border-color 0.2s,background 0.2s; }
.trans-cell:focus { border-color:var(--accent); background:#fff; }
.del-btn { width:28px; height:28px; border:1px solid var(--border); background:transparent; border-radius:4px; color:var(--text3); cursor:pointer; font-size:16px; display:flex; align-items:center; justify-content:center; transition:all 0.2s; }
.del-btn:hover { border-color:var(--red); color:var(--red); background:rgba(185,28,28,0.06); }
.btn { display:inline-flex; align-items:center; gap:7px; padding:9px 16px; border-radius:var(--radius2); font-family:var(--sans); font-size:13px; font-weight:600; cursor:pointer; transition:all 0.2s; border:1px solid transparent; letter-spacing:0.2px; white-space:nowrap; }
.btn-primary { background:linear-gradient(135deg,var(--accent),var(--accent2)); color:#f9fafb; border-color:transparent; box-shadow:0 8px 22px rgba(15,23,42,0.35); }
.btn-primary:hover { box-shadow:0 12px 28px rgba(15,23,42,0.45); transform:translateY(-1px); }
.btn-secondary { background:#f3f4f6; color:var(--text2); border-color:var(--border); }
.btn-secondary:hover { border-color:var(--border2); color:var(--accent2); background:#e5e7eb; }
.btn-ghost { background:transparent; color:var(--text2); border-color:var(--border); }
.btn-ghost:hover { background:#f3f4f6; color:var(--accent2); }
.btn-sm { padding:6px 12px; font-size:12px; }
.btn:disabled { opacity:0.4; cursor:not-allowed; transform:none!important; box-shadow:none!important; }
.btn-row { display:flex; gap:8px; flex-wrap:wrap; }
.preset-row { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px; }
.preset-chip { font-size:11px; font-family:var(--mono); padding:4px 10px; border:1px solid var(--border); border-radius:20px; background:#f9fafb; color:var(--text2); cursor:pointer; transition:all 0.2s; letter-spacing:0.3px; }
.preset-chip:hover { border-color:var(--accent); color:var(--accent); background:#f5f5f4; }
.error-msg { font-size:12px; color:var(--red); font-family:var(--mono); margin-top:8px; padding:8px 12px; background:rgba(185,28,28,0.04); border-left:2px solid var(--red); border-radius:0 4px 4px 0; }
.tabs { display:flex; gap:2px; border-bottom:1px solid var(--border); background:var(--bg2); padding:0 8px; }
.tab-btn { padding:12px 18px; font-size:12px; font-weight:600; letter-spacing:0.5px; text-transform:uppercase; font-family:var(--mono); color:var(--text3); background:none; border:none; cursor:pointer; border-bottom:2px solid transparent; transition:all 0.2s; margin-bottom:-1px; }
.tab-btn:hover { color:var(--text2); }
.tab-btn.active { color:var(--accent); border-bottom-color:var(--accent); }
.tab-content { display:none; padding:20px; }
.tab-content.active { display:block; }
.canvas-wrap { position:relative; }
canvas { width:100%; display:block; border-radius:var(--radius2); background:#f9fafb; }
.step-nav { display:flex; align-items:center; gap:10px; padding:12px 16px; background:var(--bg2); border-bottom:1px solid var(--border); }
.step-counter { font-family:var(--mono); font-size:12px; color:var(--text2); flex:1; text-align:center; }
.step-progress { height:3px; background:var(--border); }
.step-progress-bar { height:100%; background:linear-gradient(90deg,var(--accent),#6b7280); transition:width 0.4s ease; }
.step-desc-box { padding:14px 16px; background:#f5f5f4; border-left:3px solid var(--accent); border-radius:0 var(--radius2) var(--radius2) 0; font-size:13px; line-height:1.7; margin-bottom:16px; }
.step-desc-box b { color:var(--accent); font-weight:600; }
.partition-wrap { margin-bottom:14px; }
.partition-label { font-size:10px; font-weight:600; letter-spacing:1px; text-transform:uppercase; color:var(--text3); font-family:var(--mono); margin-bottom:8px; }
.partition-groups { display:flex; flex-wrap:wrap; gap:8px; }
.pgroup { display:flex; align-items:center; gap:6px; padding:6px 12px; border-radius:6px; border:1px solid #e5e7eb; background:#f9fafb; font-family:var(--mono); font-size:12px; transition:all 0.3s; }
.pgroup-state { padding:2px 6px; border-radius:4px; font-size:11px; font-weight:600; }
.pair-table-wrap { overflow-x:auto; }
table.pair-table { border-collapse:collapse; font-family:var(--mono); font-size:12px; width:auto; min-width:100%; }
table.pair-table th, table.pair-table td { border:1px solid var(--border); padding:7px 12px; text-align:center; min-width:50px; transition:background 0.3s,color 0.3s; }
table.pair-table th { background:var(--bg2); color:var(--text2); font-weight:500; }
table.pair-table .cell-marked { background:rgba(185,28,28,0.08); color:var(--red); }
table.pair-table .cell-equiv { background:rgba(21,128,61,0.08); color:var(--green); }
table.pair-table .cell-new { background:rgba(217,119,6,0.08); color:var(--amber); animation:flashCell 0.6s ease; }
table.pair-table .cell-diag { background:#e5e7eb; color:var(--text3); }
table.pair-table .row-header { background:var(--bg2); color:var(--text2); font-weight:500; }
@keyframes flashCell { 0%{opacity:0;transform:scale(0.9)} 100%{opacity:1;transform:scale(1)} }
.result-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:16px; }
.stat-card { background:var(--bg2); border:1px solid var(--border); border-radius:var(--radius2); padding:12px; text-align:center; }
.stat-card .val { font-size:26px; font-weight:700; font-family:var(--mono); }
.stat-card .lbl { font-size:10px; color:var(--text3); letter-spacing:0.8px; text-transform:uppercase; margin-top:2px; }
.stat-card.green .val { color:var(--green); }
.stat-card.blue .val  { color:var(--accent); }
.stat-card.purple .val{ color:var(--purple); }
.mapping-table { width:100%; border-collapse:collapse; font-family:var(--mono); font-size:12px; }
.mapping-table th, .mapping-table td { border:1px solid var(--border); padding:8px 12px; text-align:left; }
.mapping-table th { background:var(--bg2); color:var(--text2); font-size:10px; text-transform:uppercase; letter-spacing:0.8px; }
.legend { display:flex; flex-wrap:wrap; gap:10px; padding:10px 16px; border-top:1px solid var(--border); }
.legend-item { display:flex; align-items:center; gap:6px; font-family:var(--mono); font-size:11px; color:var(--text2); }
.legend-dot { width:10px; height:10px; border-radius:50%; }
::-webkit-scrollbar { width:6px; height:6px; }
::-webkit-scrollbar-track { background:#e5e7eb; }
::-webkit-scrollbar-thumb { background:var(--border2); border-radius:3px; }
::-webkit-scrollbar-thumb:hover { background:var(--text3); }
.empty-state { text-align:center; padding:48px 24px; color:var(--text3); font-family:var(--mono); font-size:13px; }
.empty-state .icon { font-size:36px; margin-bottom:12px; opacity:0.4; }
.section-title { font-size:11px; font-weight:600; letter-spacing:1px; text-transform:uppercase; color:var(--text3); font-family:var(--mono); margin-bottom:10px; }
.steps-scroll { max-height:560px; overflow-y:auto; padding:16px; }
.divider { height:1px; background:var(--border); margin:14px 0; }
@keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
.anim-in { animation:fadeUp 0.35s ease forwards; }
`;

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const STATE_COLORS = [
  { fill:'#1e2f50', stroke:'#4f9cf9', text:'#93c5fd' },
  { fill:'#1a3028', stroke:'#22c55e', text:'#86efac' },
  { fill:'#2d1f4a', stroke:'#a78bfa', text:'#c4b5fd' },
  { fill:'#3d2415', stroke:'#f59e0b', text:'#fcd34d' },
  { fill:'#3d1515', stroke:'#ef4444', text:'#fca5a5' },
  { fill:'#0e2d33', stroke:'#06b6d4', text:'#67e8f9' },
  { fill:'#3d1a2a', stroke:'#ec4899', text:'#f9a8d4' },
  { fill:'#1e3020', stroke:'#16a34a', text:'#86efac' },
];

const GROUP_COLORS = ['#4f9cf9','#22c55e','#f59e0b','#a78bfa','#ec4899','#06b6d4','#ef4444','#f97316'];

const PRESETS = {
  evenZeros: { states:'q0, q1', alpha:'0, 1', start:'q0', accept:'q0', trans:[['q0','0','q1'],['q0','1','q0'],['q1','0','q0'],['q1','1','q1']] },
  endsAB:    { states:'q0, q1, q2', alpha:'a, b', start:'q0', accept:'q2', trans:[['q0','a','q1'],['q0','b','q0'],['q1','a','q1'],['q1','b','q2'],['q2','a','q1'],['q2','b','q0']] },
  redundant: { states:'q0, q1, q2, q3, q4', alpha:'a, b', start:'q0', accept:'q3, q4', trans:[['q0','a','q1'],['q0','b','q2'],['q1','a','q3'],['q1','b','q4'],['q2','a','q4'],['q2','b','q3'],['q3','a','q3'],['q3','b','q3'],['q4','a','q4'],['q4','b','q4']] },
  mod3:      { states:'q0, q1, q2, q3, q4, q5', alpha:'0, 1', start:'q0', accept:'q0, q3', trans:[['q0','0','q0'],['q0','1','q1'],['q1','0','q2'],['q1','1','q0'],['q2','0','q1'],['q2','1','q2'],['q3','0','q3'],['q3','1','q4'],['q4','0','q5'],['q4','1','q3'],['q5','0','q4'],['q5','1','q5']] },
  already:   { states:'q0, q1, q2', alpha:'a, b', start:'q0', accept:'q2', trans:[['q0','a','q1'],['q0','b','q0'],['q1','a','q2'],['q1','b','q0'],['q2','a','q2'],['q2','b','q0']] },
};

/* ─────────────────────────────────────────────
   MINIMIZATION ALGORITHM
───────────────────────────────────────────── */
function minimize(dfa) {
  const { states, alpha, start, accept, trans } = dfa;
  const n = states.length;
  const stepsArr = [];

  const marked = {};
  for (let i = 0; i < n; i++) { marked[i] = {}; for (let j = 0; j < i; j++) marked[i][j] = false; }

  function idx(s) { return states.indexOf(s); }
  function isMarked(a, b) {
    const [i, j] = [idx(a), idx(b)];
    if (i === j) return false;
    const [hi, lo] = i > j ? [i, j] : [j, i];
    return marked[hi][lo];
  }

  function buildPartition(m) {
    const parent = {};
    states.forEach(s => parent[s] = s);
    function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }
    function union(a, b) { parent[find(a)] = find(b); }
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (!m[i][j]) union(states[i], states[j]);
    const groups = {};
    states.forEach(s => { const r = find(s); if (!groups[r]) groups[r] = []; groups[r].push(s); });
    return Object.values(groups).sort((a, b) => a[0].localeCompare(b[0]));
  }

  function snapshot(desc, freshPairs) {
    const markedSnap = {};
    for (let i = 0; i < n; i++) { markedSnap[i] = {}; for (let j = 0; j < i; j++) markedSnap[i][j] = marked[i][j]; }
    stepsArr.push({ desc, markedSnap: JSON.parse(JSON.stringify(markedSnap)), partition: buildPartition(markedSnap), freshPairs: freshPairs || [], states, alpha });
  }

  // Step 1: Initial marking
  const initFresh = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const aAcc = accept.includes(states[i]), bAcc = accept.includes(states[j]);
      if (aAcc !== bAcc) { marked[i][j] = true; initFresh.push([i, j]); }
    }
  }
  snapshot(`<b>Initialization:</b> Mark all pairs where one state is accepting and the other is not. Accept states: {${accept.join(', ')}}. Non-accept: {${states.filter(s => !accept.includes(s)).join(', ')}}.`, initFresh);

  // Step 2: Iterative marking
  let changed = true, round = 0;
  while (changed) {
    changed = false; round++;
    const roundFresh = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < i; j++) {
        if (marked[i][j]) continue;
        const [a, b] = [states[i], states[j]];
        for (const sym of alpha) {
          const da = trans[`${a},${sym}`], db = trans[`${b},${sym}`];
          if (da === db) continue;
          if (isMarked(da, db)) { marked[i][j] = true; roundFresh.push([i, j]); changed = true; break; }
        }
      }
    }
    if (roundFresh.length > 0) {
      const details = roundFresh.map(([i, j]) => {
        const [a, b] = [states[i], states[j]];
        for (const sym of alpha) {
          const da = trans[`${a},${sym}`], db = trans[`${b},${sym}`];
          if (da !== db && isMarked(da, db)) return `(${a},${b}) via '${sym}': δ(${a},${sym})=${da} and δ(${b},${sym})=${db} are distinguishable`;
        }
        return `(${a},${b})`;
      });
      snapshot(`<b>Round ${round}:</b> Propagated distinguishability. Newly marked pairs: ${details.slice(0,4).map(d=>`<br>• ${d}`).join('')}${details.length>4?`<br>• …and ${details.length-4} more`:''}`, roundFresh);
    }
  }
  snapshot(`<b>Fixpoint reached.</b> No more pairs can be marked. Unmarked pairs are equivalent. The remaining equivalence classes form the minimized DFA states.`, []);

  // Build minimized DFA
  const partition = buildPartition(marked);
  function repOf(s) { for (const grp of partition) if (grp.includes(s)) return grp[0]; return s; }
  const newStates = partition.map(g => g[0]);
  const newStart = repOf(start);
  const newAccept = [...new Set(accept.map(s => repOf(s)))];
  const newTrans = {};
  for (const grp of partition) {
    const rep = grp[0];
    for (const sym of alpha) newTrans[`${rep},${sym}`] = repOf(trans[`${grp[0]},${sym}`]);
  }
  return { steps: stepsArr, minDFA: { states: newStates, alpha, start: newStart, accept: newAccept, trans: newTrans }, origDFA: dfa, partition };
}

/* ─────────────────────────────────────────────
   CANVAS DRAWING
───────────────────────────────────────────── */
function drawArrow(ctx, x1, y1, x2, y2, color) {
  const angle = Math.atan2(y2 - y1, x2 - x1), size = 8;
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - size * Math.cos(angle - 0.45), y2 - size * Math.sin(angle - 0.45));
  ctx.lineTo(x2 - size * Math.cos(angle + 0.45), y2 - size * Math.sin(angle + 0.45));
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function drawDFA(canvas, dfa) {
  if (!canvas || !dfa) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 700;
  const DPR = window.devicePixelRatio || 1;
  canvas.width = W * DPR;
  canvas.height = 300 * DPR;
  const H = 300;
  ctx.scale(DPR, DPR);
  ctx.clearRect(0, 0, W, H);

  const { states, alpha, start, accept, trans } = dfa;
  const n = states.length;
  const R = Math.min(28, Math.max(18, 180 / n));
  const cx = W / 2, cy = H / 2;
  const radius = Math.min(W, H) * 0.34 - R;

  const pos = {};
  if (n === 1) { pos[states[0]] = { x: W / 2, y: H / 2 }; }
  else { states.forEach((s, i) => { const angle = (2 * Math.PI * i / n) - Math.PI / 2; pos[s] = { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) }; }); }

  const colorMap = {};
  states.forEach((s, i) => colorMap[s] = STATE_COLORS[i % STATE_COLORS.length]);

  // Edge labels
  const labelsByEdge = {};
  for (const s of states) {
    for (const a of alpha) {
      const t = trans[`${s},${a}`]; if (!t) continue;
      const pkey = `${s}|${t}`;
      if (!labelsByEdge[pkey]) labelsByEdge[pkey] = [];
      labelsByEdge[pkey].push(a);
    }
  }

  // Draw edges
  const drawnEdges = new Set();
  ctx.save();
  for (const s of states) {
    for (const a of alpha) {
      const t = trans[`${s},${a}`]; if (!t) continue;
      const pkey = `${s}|${t}`;
      if (drawnEdges.has(pkey)) continue;
      drawnEdges.add(pkey);
      const sp = pos[s], tp = pos[t];
      const label = labelsByEdge[pkey].join(',');
      const revKey = `${t}|${s}`;
      const hasBoth = labelsByEdge[revKey] && s !== t;
      const col = colorMap[s].stroke;
      ctx.strokeStyle = col + 'cc'; ctx.fillStyle = col + 'cc'; ctx.lineWidth = 1.5;

      if (s === t) {
        const lx = sp.x, ly = sp.y - R;
        ctx.beginPath(); ctx.arc(lx, ly - R * 0.7, R * 0.7, 0.5, Math.PI * 2.5); ctx.stroke();
        drawArrow(ctx, lx - R * 0.45, ly - R * 0.25, lx + R * 0.1, ly - R * 0.1, col + 'cc');
        ctx.fillStyle = '#8a9bbf'; ctx.font = `${Math.max(10, R * 0.5)}px JetBrains Mono`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(label, lx, ly - R * 1.6);
      } else {
        const dx = tp.x - sp.x, dy = tp.y - sp.y, dist = Math.sqrt(dx*dx+dy*dy);
        const nx = dx/dist, ny = dy/dist;
        if (hasBoth) {
          const curveAmt = 28, mx = (sp.x+tp.x)/2, my = (sp.y+tp.y)/2;
          const cpx = mx - ny * curveAmt, cpy = my + nx * curveAmt;
          const sx2 = sp.x+nx*R, sy2 = sp.y+ny*R, ex2 = tp.x-nx*R, ey2 = tp.y-ny*R;
          ctx.beginPath(); ctx.moveTo(sx2, sy2); ctx.quadraticCurveTo(cpx, cpy, ex2, ey2); ctx.stroke();
          const tx2 = ex2 - cpx, ty2 = ey2 - cpy, tl = Math.sqrt(tx2*tx2+ty2*ty2);
          drawArrow(ctx, ex2-tx2/tl*8, ey2-ty2/tl*8, ex2, ey2, col+'cc');
          ctx.fillStyle='#8a9bbf'; ctx.font=`${Math.max(10,R*0.5)}px JetBrains Mono`;
          ctx.textAlign='center'; ctx.textBaseline='middle';
          ctx.fillText(label, cpx, cpy);
        } else {
          const sx2=sp.x+nx*R, sy2=sp.y+ny*R, ex2=tp.x-nx*R, ey2=tp.y-ny*R;
          ctx.beginPath(); ctx.moveTo(sx2,sy2); ctx.lineTo(ex2,ey2); ctx.stroke();
          drawArrow(ctx, ex2-nx*10, ey2-ny*10, ex2, ey2, col+'cc');
          const lx = (sx2+ex2)/2-ny*14, ly2=(sy2+ey2)/2+nx*14;
          ctx.fillStyle='#8a9bbf'; ctx.font=`${Math.max(10,R*0.5)}px JetBrains Mono`;
          ctx.textAlign='center'; ctx.textBaseline='middle';
          ctx.fillText(label, lx, ly2);
        }
      }
    }
  }

  // Start arrow
  const sp2 = pos[start];
  const startAngle = Math.atan2(sp2.y - cy, sp2.x - cx);
  const arrowLen = 36;
  const ax = sp2.x - Math.cos(startAngle) * (R + arrowLen);
  const ay = sp2.y - Math.sin(startAngle) * (R + arrowLen);
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(sp2.x - Math.cos(startAngle)*R, sp2.y - Math.sin(startAngle)*R); ctx.stroke();
  drawArrow(ctx, ax+Math.cos(startAngle)*8, ay+Math.sin(startAngle)*8, sp2.x-Math.cos(startAngle)*R, sp2.y-Math.sin(startAngle)*R, '#f59e0b');
  ctx.restore();

  // States
  states.forEach(s => {
    const {x, y} = pos[s];
    const col = colorMap[s];
    const isAcc = accept.includes(s);
    ctx.beginPath(); ctx.arc(x,y,R,0,Math.PI*2);
    ctx.fillStyle=col.fill; ctx.fill();
    ctx.strokeStyle=col.stroke; ctx.lineWidth=isAcc?2.5:1.5; ctx.stroke();
    if (isAcc) { ctx.beginPath(); ctx.arc(x,y,R-5,0,Math.PI*2); ctx.strokeStyle=col.stroke+'88'; ctx.lineWidth=1; ctx.stroke(); }
    ctx.fillStyle=col.text; ctx.font=`600 ${Math.max(10,R*0.6)}px Space Grotesk`;
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(s,x,y);
  });

  // Return legend data
  return states.map((s, i) => {
    const col = STATE_COLORS[i % STATE_COLORS.length];
    const tags = [s===start?'start':'', accept.includes(s)?'accept':''].filter(Boolean);
    return { s, color: col.stroke, label: s + (tags.length ? ` (${tags.join(', ')})` : '') };
  });
}

/* ─────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────── */
function DFACanvas({ dfa, canvasRef }) {
  const [legend, setLegend] = useState([]);

  useEffect(() => {
    if (!canvasRef.current || !dfa) return;
    const lg = drawDFA(canvasRef.current, dfa);
    if (lg) setLegend(lg);
  });

  return (
    <>
      <div className="canvas-wrap">
        <canvas ref={canvasRef} height="300" />
      </div>
      <div className="legend">
        {legend.map(item => (
          <div key={item.s} className="legend-item">
            <div className="legend-dot" style={{ background: item.color }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function PairTable({ step }) {
  if (!step) return null;
  const { states, markedSnap, freshPairs } = step;
  const freshSet = new Set(freshPairs.map(([i,j]) => `${i},${j}`));
  const n = states.length;
  return (
    <div className="pair-table-wrap">
      <table className="pair-table anim-in">
        <thead>
          <tr>
            <th></th>
            {states.slice(0, n-1).map(s => <th key={s}>{s}</th>)}
          </tr>
        </thead>
        <tbody>
          {states.slice(1).map((s, rowIdx) => {
            const i = rowIdx + 1;
            return (
              <tr key={s}>
                <td className="row-header">{s}</td>
                {states.slice(0, n-1).map((_, j) => {
                  if (j >= i) return <td key={j} className="cell-diag">—</td>;
                  const [hi, lo] = [Math.max(i,j), Math.min(i,j)];
                  const isMark = markedSnap[hi] && markedSnap[hi][lo];
                  const isFresh = freshSet.has(`${hi},${lo}`);
                  if (isFresh) return <td key={j} className="cell-new" title="Newly marked this step">✗</td>;
                  if (isMark)  return <td key={j} className="cell-marked" title="Distinguishable">✗</td>;
                  return <td key={j} className="cell-equiv" title="Equivalent so far">≡</td>;
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function StepView({ steps, currentStep, setCurrentStep, autoPlaying, toggleAuto }) {
  if (!steps.length) return <div className="empty-state"><div className="icon">⚙</div><p>Run the minimization first.</p></div>;
  const s = steps[currentStep];
  const total = steps.length;
  const pct = ((currentStep + 1) / total) * 100;

  return (
    <>
      <div className="step-nav">
        <button className="btn btn-ghost btn-sm" disabled={currentStep===0} onClick={() => setCurrentStep(c => c-1)}>← Prev</button>
        <span className="step-counter">Step {currentStep+1} / {total}</span>
        <button className="btn btn-ghost btn-sm" disabled={currentStep===total-1} onClick={() => setCurrentStep(c => c+1)}>Next →</button>
        <button className="btn btn-secondary btn-sm" onClick={toggleAuto}>{autoPlaying ? '⏸ Pause' : '⏵ Auto'}</button>
      </div>
      <div className="step-progress"><div className="step-progress-bar" style={{ width: `${pct}%` }} /></div>
      <div className="steps-scroll">
        <div className="step-desc-box" dangerouslySetInnerHTML={{ __html: s.desc }} style={{ marginTop: 0 }} />
        <div className="partition-wrap">
          <div className="partition-label">Current Equivalence Classes (Π)</div>
          <div className="partition-groups">
            {s.partition.map((grp, gi) => {
              const col = GROUP_COLORS[gi % GROUP_COLORS.length];
              return (
                <div key={gi} className="pgroup" style={{ borderColor: col+'44', background: col+'11' }}>
                  {grp.map(st => <span key={st} className="pgroup-state" style={{ background: col+'22', color: col }}>{st}</span>)}
                </div>
              );
            })}
          </div>
        </div>
        <div className="section-title">Distinguishability Table</div>
        <PairTable step={s} />
      </div>
    </>
  );
}

function ResultView({ result }) {
  const canvasRef = useRef(null);
  if (!result) return <div className="empty-state"><div className="icon">✦</div><p>Run the minimization first.</p></div>;
  const { minDFA, origDFA, partition } = result;
  const saved = origDFA.states.length - minDFA.states.length;

  return (
    <>
      <div style={{ padding: '20px' }}>
        <div className="result-stats">
          <div className="stat-card blue"><div className="val">{origDFA.states.length}</div><div className="lbl">Original states</div></div>
          <div className="stat-card green"><div className="val">{minDFA.states.length}</div><div className="lbl">Minimized states</div></div>
          <div className="stat-card purple"><div className="val">{saved}</div><div className="lbl">States removed</div></div>
        </div>
        <DFACanvas dfa={minDFA} canvasRef={canvasRef} />
        <div className="divider" />
        <div className="section-title">State Equivalence Classes</div>
        <table className="mapping-table">
          <thead><tr><th>New State</th><th>Original States</th><th>Role</th><th>Transitions</th></tr></thead>
          <tbody>
            {partition.map((grp, i) => {
              const rep = grp[0];
              const isStart = rep === minDFA.start;
              const isAccept = minDFA.accept.includes(rep);
              const transCells = minDFA.alpha.map(a => `δ(${rep},${a})=${minDFA.trans[`${rep},${a}`]||'—'}`).join(', ');
              const role = [
                isStart ? <span key="s" style={{color:'var(--amber)'}}>● Start</span> : null,
                isAccept ? <span key="a" style={{color:'var(--green)'}}>✔ Accept</span> : null
              ].filter(Boolean);
              return (
                <tr key={i}>
                  <td style={{fontFamily:'var(--mono)',color:'var(--accent)'}}>{rep}</td>
                  <td style={{fontFamily:'var(--mono)'}}>{'{'}{grp.join(', ')}{'}'}</td>
                  <td>{role.length ? role.reduce((a,b) => [a,' ',b]) : <span style={{color:'var(--text3)'}}>Normal</span>}</td>
                  <td style={{fontFamily:'var(--mono)',fontSize:'11px',color:'var(--text2)'}}>{transCells}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
export default function DFAMinimizer() {
  // Form state
  const [statesVal, setStatesVal] = useState('q0, q1, q2, q3, q4');
  const [alphaVal, setAlphaVal]   = useState('a, b');
  const [startVal, setStartVal]   = useState('q0');
  const [acceptVal, setAcceptVal] = useState('q3, q4');
  const [transRows, setTransRows] = useState([
    ['q0','a','q1'],['q0','b','q2'],['q1','a','q3'],['q1','b','q4'],
    ['q2','a','q4'],['q2','b','q3'],['q3','a','q3'],['q3','b','q3'],
    ['q4','a','q4'],['q4','b','q4']
  ]);
  const [error, setError] = useState('');

  // Output state
  const [result, setResult]     = useState(null);
  const [steps, setSteps]       = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [activeTab, setActiveTab]     = useState('original');

  const origCanvasRef = useRef(null);
  const autoTimerRef  = useRef(null);

  // Inject CSS once
  useEffect(() => {
    if (document.getElementById('dfa-style')) return;
    const el = document.createElement('style');
    el.id = 'dfa-style'; el.textContent = CSS;
    document.head.appendChild(el);
  }, []);

  // Auto-play
  useEffect(() => {
    if (autoPlaying) {
      autoTimerRef.current = setInterval(() => {
        setCurrentStep(c => {
          if (c < steps.length - 1) return c + 1;
          setAutoPlaying(false); return c;
        });
      }, 1800);
    } else {
      clearInterval(autoTimerRef.current);
    }
    return () => clearInterval(autoTimerRef.current);
  }, [autoPlaying, steps.length]);

  // Redraw original canvas on tab switch
  useEffect(() => {
    if (activeTab === 'original' && result && origCanvasRef.current) {
      setTimeout(() => drawDFA(origCanvasRef.current, result.origDFA), 30);
    }
  }, [activeTab, result]);

  // Redraw on resize
  useEffect(() => {
    const onResize = () => {
      if (!result) return;
      if (origCanvasRef.current) drawDFA(origCanvasRef.current, result.origDFA);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [result]);

  function loadPreset(name) {
    const p = PRESETS[name]; if (!p) return;
    setStatesVal(p.states); setAlphaVal(p.alpha); setStartVal(p.start); setAcceptVal(p.accept);
    setTransRows(p.trans.map(r => [...r]));
    setError('');
  }

  function addTransRow() { setTransRows(r => [...r, ['','','']]); }
  function delTransRow(i) { setTransRows(r => r.filter((_,idx) => idx !== i)); }
  function updateTransRow(i, col, val) {
    setTransRows(r => { const n = r.map(row => [...row]); n[i][col] = val; return n; });
  }

  function resetAll() {
    setStatesVal(''); setAlphaVal(''); setStartVal(''); setAcceptVal('');
    setTransRows([['','',''],['','',''],['','','']]);
    setError(''); setResult(null); setSteps([]); setCurrentStep(0);
    setAutoPlaying(false); setActiveTab('original');
  }

  function runMinimization() {
    setError('');
    const states = statesVal.split(',').map(s=>s.trim()).filter(Boolean);
    const alpha   = alphaVal.split(',').map(s=>s.trim()).filter(Boolean);
    const start   = startVal.trim();
    const accept  = acceptVal.split(',').map(s=>s.trim()).filter(Boolean);
    const trans   = {};
    transRows.forEach(([f,sym,t]) => { if(f&&sym&&t) trans[`${f},${sym}`]=t; });

    if (states.length < 2) return setError('Need at least 2 states.');
    if (alpha.length < 1)  return setError('Alphabet cannot be empty.');
    if (!start)            return setError('Start state is required.');
    if (!states.includes(start)) return setError(`Start state "${start}" not in states.`);
    for (const a of accept) if (!states.includes(a)) return setError(`Accept state "${a}" not in states.`);
    if (accept.length === 0) return setError('Need at least one accept state.');
    if (accept.length === states.length) return setError('All states are accepting — nothing to minimize meaningfully.');
    for (const s of states) {
      for (const a of alpha) {
        const key = `${s},${a}`;
        if (!trans[key]) return setError(`Missing transition δ(${s}, ${a}).`);
        if (!states.includes(trans[key])) return setError(`Transition δ(${s}, ${a}) → "${trans[key]}" is not a valid state.`);
      }
    }

    const dfa = { states, alpha, start, accept, trans };
    const res = minimize(dfa);
    setResult(res); setSteps(res.steps); setCurrentStep(0);
    setAutoPlaying(false);
    setActiveTab('original');
    setTimeout(() => { if (origCanvasRef.current) drawDFA(origCanvasRef.current, dfa); }, 30);
  }

  function toggleAuto() { setAutoPlaying(a => !a); }

  const [origLegend, setOrigLegend] = useState([]);
  useEffect(() => {
    if (activeTab === 'original' && result && origCanvasRef.current) {
      const lg = drawDFA(origCanvasRef.current, result.origDFA);
      if (lg) setOrigLegend(lg);
    }
  }, [activeTab, result]);

  return (
    <div className="dfa-root">
      <div className="dfa-app">
        {/* HEADER */}
        <header>
          <div className="logo">
            <div className="logo-icon">∑</div>
            <div className="logo-text">
              <h1>DFA Minimizer</h1>
              <p>TABLE-FILLING ALGORITHM</p>
              <p className="student-info">Name: SHRIYA JINDAL &nbsp;|&nbsp; Roll No: 2024UCA1889</p>
            </div>
          </div>
          <div className="header-badge">Myhill–Nerode</div>
        </header>

        {/* MAIN GRID */}
        <div className="main-grid">
          {/* LEFT: INPUT */}
          <div>
            <div className="panel">
              <div className="panel-header">
                <span className="panel-title">DFA Input</span>
                <button className="btn btn-ghost btn-sm" onClick={resetAll}>↺ Reset</button>
              </div>
              <div className="panel-body">
                <div className="section-title">Presets</div>
                <div className="preset-row">
                  {[['evenZeros','Even 0s'],['endsAB','Ends with ab'],['redundant','Redundant states'],['mod3','Mod-3 counter'],['already','Already minimal']].map(([k,l]) => (
                    <span key={k} className="preset-chip" onClick={() => loadPreset(k)}>{l}</span>
                  ))}
                </div>
                <div className="divider" />

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">States</label>
                    <input className="form-input" placeholder="q0, q1, q2, q3" value={statesVal} onChange={e => setStatesVal(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Alphabet</label>
                    <input className="form-input" placeholder="0, 1" value={alphaVal} onChange={e => setAlphaVal(e.target.value)} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Start State</label>
                    <input className="form-input" placeholder="q0" value={startVal} onChange={e => setStartVal(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Accept States</label>
                    <input className="form-input" placeholder="q3, q4" value={acceptVal} onChange={e => setAcceptVal(e.target.value)} />
                  </div>
                </div>
                <div className="divider" />

                <div className="section-title">Transition Function δ(state, symbol) → state</div>
                <div className="trans-table-wrap">
                  <table className="trans-input-table">
                    <thead><tr><th>From</th><th>Symbol</th><th>To</th><th></th></tr></thead>
                    <tbody>
                      {transRows.map((row, i) => (
                        <tr key={i}>
                          <td><input className="trans-cell" placeholder="q0" value={row[0]} onChange={e => updateTransRow(i,0,e.target.value)} /></td>
                          <td><input className="trans-cell" placeholder="a" value={row[1]} style={{maxWidth:'60px'}} onChange={e => updateTransRow(i,1,e.target.value)} /></td>
                          <td><input className="trans-cell" placeholder="q1" value={row[2]} onChange={e => updateTransRow(i,2,e.target.value)} /></td>
                          <td><button className="del-btn" onClick={() => delTransRow(i)} title="Delete">×</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{marginTop:'8px'}}>
                  <button className="btn btn-ghost btn-sm" onClick={addTransRow}>+ Add row</button>
                </div>

                {error && <div className="error-msg">{error}</div>}

                <div className="divider" />
                <div className="btn-row">
                  <button className="btn btn-primary" onClick={runMinimization}>▶ Run Minimization</button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: OUTPUT */}
          <div>
            <div className="panel">
              <div className="tabs">
                {['original','steps','result'].map(tab => (
                  <button key={tab} className={`tab-btn${activeTab===tab?' active':''}`} onClick={() => setActiveTab(tab)}>
                    {tab==='original'?'Original DFA':tab==='steps'?'Step-by-Step':'Minimized DFA'}
                  </button>
                ))}
              </div>

              {/* Tab: Original */}
              <div className={`tab-content${activeTab==='original'?' active':''}`}>
                {!result ? (
                  <div className="empty-state"><div className="icon">⬡</div><p>Configure your DFA and click<br/><b>Run Minimization</b> to begin.</p></div>
                ) : (
                  <>
                    <div className="canvas-wrap"><canvas ref={origCanvasRef} height="300" /></div>
                    <div className="legend">
                      {origLegend.map(item => (
                        <div key={item.s} className="legend-item">
                          <div className="legend-dot" style={{background:item.color}} />
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Tab: Steps */}
              <div className={`tab-content${activeTab==='steps'?' active':''}`} style={{padding:0}}>
                <StepView steps={steps} currentStep={currentStep} setCurrentStep={setCurrentStep} autoPlaying={autoPlaying} toggleAuto={toggleAuto} />
              </div>

              {/* Tab: Result */}
              <div className={`tab-content${activeTab==='result'?' active':''}`} style={{padding:0}}>
                <ResultView result={result} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
