export function stormState(shot){const remain=shot==='landing'?45:shot==='cover'?150:shot==='action'?105:0;return{remain}}
export function drawStorm(ctx,w,state){ctx.fillStyle='#233b50';ctx.fillRect(480,78,320,20);ctx.fillStyle='#59d89c';ctx.fillRect(480,78,state.remain?320:0,20)}
