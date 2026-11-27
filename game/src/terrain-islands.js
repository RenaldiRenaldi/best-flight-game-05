import {PAL,STRIPS} from './config.js';
export function drawTerrain(ctx,w,h,t){ctx.fillStyle=PAL.sky;ctx.fillRect(0,0,w,h*.64);ctx.fillStyle=PAL.haze;ctx.fillRect(0,h*.45,w,h*.2);ctx.fillStyle=PAL.sea;ctx.fillRect(0,h*.58,w,h*.42);for(let i=0;i<7;i++){ctx.strokeStyle='rgba(190,235,220,.22)';ctx.beginPath();ctx.arc(80+i*210,h*.9,80+i*8,Math.PI,Math.PI*2);ctx.stroke()}ctx.fillStyle='#d66c54';ctx.beginPath();ctx.arc(w*.14,h*.2,34,0,7);ctx.fill();
 ctx.fillStyle=PAL.island;ctx.beginPath();ctx.moveTo(w*.06,h*.57);ctx.quadraticCurveTo(w*.2,h*.27,w*.38,h*.5);ctx.quadraticCurveTo(w*.5,h*.35,w*.65,h*.59);ctx.quadraticCurveTo(w*.82,h*.43,w*.96,h*.6);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill();
 ctx.fillStyle=PAL.island2;ctx.beginPath();ctx.moveTo(w*.33,h*.53);ctx.lineTo(w*.44,h*.13);ctx.lineTo(w*.53,h*.52);ctx.fill();ctx.fillStyle='#c8d5c0';ctx.beginPath();ctx.moveTo(w*.44,h*.13);ctx.lineTo(w*.47,h*.28);ctx.lineTo(w*.52,h*.27);ctx.closePath();ctx.fill();ctx.fillStyle='#a3b8a5';ctx.beginPath();ctx.arc(w*.47,h*.15,4,0,7);ctx.fill();ctx.strokeStyle='#6b8e82';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(w*.47,h*.14);ctx.quadraticCurveTo(w*.45,h*.05,w*.5,h*.01);ctx.stroke();
 // town
 for(let i=0;i<8;i++){const x=w*.58+i*22,y=h*.58-(i%3)*8;ctx.fillStyle=PAL.cream;ctx.fillRect(x,y,17,14);ctx.fillStyle=PAL.coral;ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(x+8,y-10);ctx.lineTo(x+19,y);ctx.fill()}ctx.strokeStyle=PAL.cream;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(w*.69,h*.62);ctx.lineTo(w*.84,h*.72);ctx.stroke();
 // lighthouse
 const lx=w*.16,ly=h*.55;ctx.fillStyle=PAL.cream;ctx.fillRect(lx,ly-52,14,52);ctx.fillStyle=PAL.coral;ctx.beginPath();ctx.moveTo(lx-4,ly-52);ctx.lineTo(lx+7,ly-63);ctx.lineTo(lx+18,ly-52);ctx.fill();ctx.fillStyle=PAL.gold;ctx.fillRect(lx+3,ly-47,8,7);
 // boats
 for(let i=0;i<4;i++){ctx.fillStyle=PAL.cream;ctx.beginPath();ctx.ellipse(w*.2+i*90,h*.78+(i%2)*24,18,6,0,0,7);ctx.fill();ctx.strokeStyle=PAL.coral;ctx.beginPath();ctx.moveTo(w*.2+i*90,h*.77+(i%2)*24);ctx.lineTo(w*.2+i*90,h*.73+(i%2)*24);ctx.stroke()}
 STRIPS.forEach((s,i)=>{ctx.save();ctx.translate(s.x/1000*w,s.y/700*h);ctx.rotate((s.heading-90)*Math.PI/180);ctx.fillStyle='#8dbb7a';ctx.fillRect(-55,-10,110,20);ctx.strokeStyle=PAL.cream;ctx.setLineDash([8,7]);ctx.beginPath();ctx.moveTo(-45,0);ctx.lineTo(45,0);ctx.stroke();ctx.restore()});
}
