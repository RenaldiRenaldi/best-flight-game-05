import { makeFlight, updateFlight } from './flight-model.js';
import { missionState, grade } from './missions.js';
import { stormState } from './weather-storm.js';
import { render } from './render.js';
import { bindControls } from './controls.js';
import { shotMode } from './shots.js';

const canvas = document.querySelector('#game'); const ctx = canvas.getContext('2d'); const mode = shotMode(); const landingShot = mode === 'landing';
const state = { mode, view: mode === 'action' ? 'chase' : 'cockpit', flight: makeFlight(), mission: missionState('mail', mode), storm: stormState(landingShot ? 48 : 0), t: 0, paused: false, reset() { this.flight = makeFlight(); this.t = 0; } };
if (landingShot) Object.assign(state.flight, { z: 110, speed: 96, gear: true, x: 430, y: 510 });
if (mode === 'end') Object.assign(state.flight, { z: 0, speed: 0, throttle: 0, gear: true, fuel: 64, hull: 96, heading: 90, vs: 0 });
const input = bindControls(state);

function resize() { canvas.width = Math.floor(innerWidth * devicePixelRatio); canvas.height = Math.floor(innerHeight * devicePixelRatio); ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); ctx.textAlign = 'left'; }
addEventListener('resize', resize); resize();

function drawEndPanel(width, height) {
  ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(4,28,36,.92)'; ctx.fillRect(width * .12, height * .14, width * .76, height * .62);
  ctx.fillStyle = '#fff0c7'; ctx.font = 'bold 36px monospace'; ctx.fillText('AIRLIFT COMPLETE', width * .18, height * .25); ctx.fillStyle = '#ffd36a'; ctx.font = 'bold 28px monospace'; ctx.fillText('GRADE  ' + grade(state.mission.score), width * .18, height * .32);
  ctx.font = '16px monospace'; ctx.fillStyle = '#fff0c7'; ctx.fillText(`TIME ${state.mission.time}s     FUEL LEFT ${Math.round(state.flight.fuel)}%     HULL ${Math.round(state.flight.hull)}%     DROPS 3     LANDINGS 2`, width * .18, height * .4);
  ctx.fillText('MAIL RUN  COMPLETE', width * .18, height * .5); ctx.fillStyle = '#8ed6a4'; ctx.fillText('MEDEVAC  NEXT', width * .18, height * .55); ctx.fillStyle = '#7a9aa0'; ctx.fillText('SUPPLY DROP  LOCKED', width * .18, height * .6); ctx.fillStyle = '#ffd36a'; ctx.fillText('NORTH FIELD  •  HARBOUR STRIP  •  LIGHTHOUSE MEADOW', width * .18, height * .68);
}

let last = performance.now();
function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; if (!state.paused && mode !== 'end' && !landingShot) { state.t += dt; updateFlight(state.flight, input(), dt); state.mission.time = Math.max(0, Math.round((landingShot ? 28 : 12) + state.t)); state.storm = stormState(landingShot ? 48 : state.t); } render(ctx, innerWidth, innerHeight, state); if (mode === 'end') drawEndPanel(innerWidth, innerHeight); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
