import { PAL } from './config.js';
import { drawTerrain } from './terrain-islands.js';
import { drawCockpit } from './cockpit-instruments.js';
import { drawHud } from './hud.js';
import { drawStorm } from './weather-storm.js';

function drawPlane(ctx, width, height, view, flight, landing) {
  const cx = width * .5; const cy = landing ? height * .43 : view === 'cockpit' ? height * .34 : height * .42; const scale = landing ? 1.35 : view === 'cockpit' ? 1.35 : 1.65;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(scale, scale); ctx.rotate(flight.bank * Math.PI / 180);
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.moveTo(-42, 50); ctx.lineTo(-16, -37); ctx.lineTo(16, -37); ctx.lineTo(42, 50); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.coral; ctx.fillRect(-48, 12, 96, 9); ctx.fillStyle = '#1b4b53'; ctx.fillRect(-12, -24, 24, 27); ctx.fillStyle = PAL.coral; ctx.fillRect(-43, 45, 14, 7); ctx.fillRect(29, 45, 14, 7);
  for (const x of [-27, 27]) { ctx.strokeStyle = PAL.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, -30, 17, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, -47); ctx.lineTo(x, -13); ctx.stroke(); }
  if (landing) { ctx.strokeStyle = '#263c3d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, 37); ctx.lineTo(-35, 57); ctx.moveTo(26, 37); ctx.lineTo(35, 57); ctx.stroke(); }
  ctx.restore();
}

function drawRing(ctx, width, height, chase) {
  ctx.save(); ctx.shadowColor = PAL.gold; ctx.shadowBlur = 22; ctx.strokeStyle = PAL.gold; ctx.lineWidth = chase ? 11 : 8; ctx.beginPath(); ctx.arc(width * (chase ? .53 : .5), height * .3, chase ? 96 : 80, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  ctx.textAlign = 'center'; ctx.fillStyle = PAL.cream; ctx.font = 'bold 15px monospace'; ctx.fillText('NEXT RING  680 FT', width * (chase ? .53 : .5), height * .3 - (chase ? 114 : 95));
}

function drawLandingApproach(ctx, width, height) {
  ctx.fillStyle = '#8dbb7a'; ctx.beginPath(); ctx.moveTo(width * .38, height * .72); ctx.lineTo(width * .62, height * .72); ctx.lineTo(width * .56, height * .43); ctx.lineTo(width * .44, height * .43); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.cream; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(width * .38, height * .72); ctx.lineTo(width * .44, height * .43); ctx.moveTo(width * .62, height * .72); ctx.lineTo(width * .56, height * .43); ctx.stroke();
  ctx.fillStyle = PAL.cream; ctx.fillRect(width * .45, height * .47, width * .1, 8); ctx.fillStyle = PAL.coral; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'center'; ctx.fillText('RUNWAY 09', width * .5, height * .52);
}

export function render(ctx, width, height, state) {
  const landing = state.mode === 'landing'; drawTerrain(ctx, width, height, state.t);
  if (landing) drawLandingApproach(ctx, width, height); else drawRing(ctx, width, height, state.view === 'chase');
  drawPlane(ctx, width, height, state.view, state.flight, landing); drawStorm(ctx, width, height, state.storm); drawHud(ctx, width, height, state.flight, state.mission, state.storm, state.view, landing);
  if (state.view === 'cockpit') drawCockpit(ctx, width, height, state.flight);
}
