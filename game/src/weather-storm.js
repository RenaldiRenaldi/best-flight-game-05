export function stormState(t){const close=Math.max(0,Math.min(1,(t-35)/45));return{close,time:Math.max(0,75-t),wind:12+close*18}}
export function drawStorm(ctx,w,h,state){if(state.close<=0)return;ctx.fillStyle=`rgba(62,77,91,${.16+state.close*.3})`;ctx.fillRect(0,0,w*state.close,h*.22);ctx.fillStyle='#e05d5b';ctx.fillRect(0,0,w*(1-state.close),7)}
