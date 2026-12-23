function step(mode,bit,key,state){
 let {battery,last}=state
 let ok
 if(mode==='A')ok=key===bit
 if(mode==='B0')ok=true
 if(mode==='B')ok=key!==last||key===bit
 if(mode==='B2')ok=last===-1||key===(last^bit)
 if(mode==='C'||mode==='C2'||mode==='C3'){
 ok=key?battery>0:!bit
 battery=key?Math.max(0,battery-1):Math.min(mode==='C'?3:5,battery+1)
 }
 return {battery,last:key,ok}
}
function start(mode){return {battery:mode==='C3'?5:3,last:-1,ok:true}}
const decks=Array.from({length:1024},(_,i)=>i.toString(2).padStart(10,'0')).filter(s=>s.split('1').length===6)

module.exports = {step, start, decks};
