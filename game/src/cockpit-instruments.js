import { PAL } from './config.js';

function dial(ctx, x, y, radius, label, value, maximum, color) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#113f4a'; ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6fa9a4'; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 7; i += 1) {
    const angle = -2.4 + i * 0.8;
    ctx.strokeStyle = PAL.cream; ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * radius * .72, y + Math.sin(angle) * radius * .72);
    ctx.lineTo(x + Math.cos(angle) * radius * .9, y + Math.sin(angle) * radius * .9); ctx.stroke();
  }
  const needle = -2.4 + Math.max(0, Math.min(1, value / maximum)) * 4.8;
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(needle) * radius * .72, y + Math.sin(needle) * radius * .72); ctx.stroke();
  ctx.fillStyle = PAL.cream; ctx.font = '11px monospace'; ctx.fillText(label, x, y + radius + 14);
  ctx.font = 'bold 14px monospace'; ctx.fillText(Math.round(value), x, y + 5); ctx.restore();
}

export function drawCockpit(ctx, width, height, flight) {
  const panel = height * .72; ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(7,38,48,.96)'; ctx.fillRect(0, panel, width, height - panel);
  ctx.fillStyle = PAL.cream; ctx.font = '12px monospace'; ctx.fillText('ISLAND FERRY  •  TF-02', 20, panel + 22);
  const y = panel + 70;
  dial(ctx, 95, y, 43, 'AIRSPEED', flight.speed, 190, PAL.gold); dial(ctx, 205, y, 43, 'ALT', flight.z, 1200, PAL.coral);
  dial(ctx, 315, y, 43, 'V/S', flight.vs, 40, PAL.gold); dial(ctx, 425, y, 43, 'FUEL', flight.fuel, 100, flight.fuel < 20 ? PAL.red : PAL.gold);
  dial(ctx, 535, y, 43, 'RPM L', flight.throttle * 100, 100, PAL.coral); dial(ctx, 645, y, 43, 'RPM R', flight.throttle * 98, 100, PAL.coral);
  ctx.fillStyle = '#1a5660'; ctx.fillRect(width - 220, panel + 28, 190, 100); ctx.fillStyle = PAL.cream; ctx.font = '12px monospace'; ctx.fillText('ATTITUDE', width - 205, panel + 45);
  ctx.strokeStyle = '#78c7c0'; ctx.beginPath(); ctx.arc(width - 125, panel + 83, 35, 0, Math.PI * 2); ctx.stroke();
  ctx.save(); ctx.translate(width - 125, panel + 83); ctx.rotate(flight.bank * Math.PI / 180); ctx.strokeStyle = PAL.gold; ctx.beginPath(); ctx.moveTo(-25, flight.pitch); ctx.lineTo(25, flight.pitch); ctx.stroke(); ctx.restore();
  ctx.fillText('RADAR', width - 205, panel + 150); ctx.fillStyle = '#061f2a'; ctx.fillRect(width - 145, panel + 136, 110, 55);
  ctx.fillStyle = PAL.gold; ctx.fillRect(width - 91, panel + 159, 6, 6); ctx.fillStyle = PAL.coral; ctx.fillRect(width - 65, panel + 150, 5, 5);
  ctx.fillStyle = PAL.cream; ctx.font = '11px monospace'; ctx.fillText('N', width - 91, panel + 149); ctx.fillText('RING  •  STRIPS', width - 140, panel + 184);
}
