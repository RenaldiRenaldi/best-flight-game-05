export function missionState(shot){return{active:shot==='landing'?'night':shot==='action'?'storm':'coast',ring:shot==='cover'?4:shot==='action'?6:12,drones:shot==='end'?3:0,time:shot==='landing'?235:shot==='end'?268:shot==='cover'?52:78,score:shot==='end'?4600:shot==='landing'?3920:shot==='action'?1680:1120}}
export function grade(score){return score>4200?'S':score>3000?'A':score>1800?'B':'C'}
