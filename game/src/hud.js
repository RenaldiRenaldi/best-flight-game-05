import { PAL } from './config.js';

export function drawHud(ctx, width, height, flight, mission, storm, view, landing = false) {
  ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(5,34,42,.78)'; ctx.fillRect(18, 16, 390, 92);
  ctx.fillStyle = PAL.cream; ctx.font = 'bold 17px monospace'; ctx.fillText('ISLAND FERRY  /  ' + mission.active.toUpperCase(), 30, 40);
  ctx.font = '14px monospace'; ctx.fillText(`ALT ${Math.round(flight.z)} FT   SPD ${Math.round(flight.speed)} KT   HDG ${Math.round(flight.heading)}°`, 30, 63);
  ctx.fillText(`FUEL ${Math.round(flight.fuel)}%   HULL ${Math.round(flight.hull)}%   RING ${mission.ring}/8   TIME ${mission.time}s`, 30, 86);
  if (storm.close > 0) { ctx.fillStyle = '#d94b4b'; ctx.fillRect(0, 0, width * (1 - storm.close), 7); ctx.fillStyle = PAL.cream; ctx.font = 'bold 15px monospace'; ctx.fillText(`STORM FRONT  ${Math.ceil(storm.time)}s`, width - 292, 30); }
  const coaching = landing ? `ON GLIDESLOPE  •  GEAR DOWN  •  ${Math.round(flight.speed)} KT` : view === 'cockpit' ? 'SMOOTH FLYING  •  NEXT RING 680 FT' : `ON TARGET  •  RING ${mission.ring}/8  •  142 KT`;
  ctx.textAlign = 'center'; ctx.font = 'bold 15px monospace'; ctx.fillStyle = PAL.cream; ctx.fillText(coaching, width / 2, height * .66); ctx.textAlign = 'left';
  if (view === 'chase') {
    ctx.fillStyle = 'rgba(7,39,48,.85)'; ctx.fillRect(22, height - 92, 110, 60); ctx.strokeStyle = PAL.gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(77, height - 62, 23, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = PAL.cream; ctx.font = '12px monospace'; ctx.fillText('STEER', 57, height - 31); ctx.fillStyle = 'rgba(7,39,48,.85)'; ctx.fillRect(width - 60, height - 180, 28, 130); ctx.fillStyle = PAL.gold; ctx.fillRect(width - 53, height - 115, 14, 55); ctx.fillStyle = PAL.cream; ctx.font = '11px monospace'; ctx.fillText('THR', width - 58, height - 190);
    ['DROP', 'PAUSE', 'VIEW'].forEach((label, index) => { ctx.fillStyle = PAL.coral; ctx.fillRect(width - 130, height - 70 - index * 34, 105, 25); ctx.fillStyle = PAL.cream; ctx.fillText(label, width - 108, height - 52 - index * 34); });
  }
}
