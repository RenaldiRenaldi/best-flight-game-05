export function missionState(id,shot){const active=shot==='landing'?'medevac':shot==='action'?'mail':id;return{active,ring:shot==='action'?4:shot==='cover'?1:8,drops:shot==='end'?3:0,time:shot==='end'?42:shot==='landing'?28:12,score:shot==='end'?948:shot==='action'?524:180,complete:shot==='end'}}
export function grade(s){return s>900?'S':s>700?'A':s>500?'B':'C'}
