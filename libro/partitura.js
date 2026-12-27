/* Partiture originali per il sintetizzatore Web Audio della serata */
window.Partitura=({AU,play,padVoice,drum,nGain,ramp,prefs,active})=>{
 const themes={
   Magica:["harp","glass",7.6,[[50,69,76,77,64],[46,65,72,76,69],[48,67,74,71,64],[45,64,69,72,71]]],
   Epica:["lute","strings",5.2,[[38,57,62,69,65],[41,60,65,69,72],[43,62,70,69,65],[45,64,69,71,73]]],
   Gregoriana:["choir","choir",8,[[50,57,60,62,64],[48,65,64,62,60],[43,58,60,62,65],[50,64,62,57,62]]],
   Classica:["piano","strings",6.4,[[48,67,64,71,76],[45,69,72,76,79],[41,69,65,67,72],[43,62,67,71,69]]],
   "Lo-fi":["rhodes","warm",5.6,[[43,65,69,70,62],[48,64,67,71,74],[41,64,69,72,67],[46,65,69,72,74]]]
 };
 let voice=null;
 function stop(){
   if(!voice)return;
   const {bus,timer}=voice;voice=null;clearTimeout(timer);ramp(bus.gain,0,.4);setTimeout(()=>bus.disconnect(),700);
 }
 function sync(){
  const s=prefs(),c=AU.ctx;
  if(!c||!s.music||!s.on||!active()||document.hidden||c.state!=="running")return stop();
  const key=Object.prototype.hasOwnProperty.call(themes,s.theme)?s.theme:"Magica";
  if(voice?.key===key){ramp(voice.bus.gain,s.musicV,.22);return}
  stop();
  const [inst,pad,tempo,seq]=themes[key],bus=nGain(0,AU.M);
  const state=voice={key,bus};ramp(bus.gain,s.musicV,.6);
  let measure=0;
  const hz=m=>440*2**((m-69)/12);
  function bar(){
    if(state!==voice||c.state!=="running")return stop();
    const [root,...notes]=seq[measure++%seq.length],t=c.currentTime+.05;
    padVoice(t,hz(root),tempo*.83,.067,bus,pad,-.12);
    notes.forEach((m,j)=>{
      const onset=t+tempo*([0,.31,.52,.76][j]+(key==="Lo-fi"&&j%2?.035:0));
      if(inst==="choir")padVoice(onset,hz(m),2.6,.12,bus,"choir",.1);
      else play(inst,onset,hz(m),.128-j*.012,bus,tempo*.41,.14);
    });
    if(key==="Epica"||key==="Lo-fi")for(const beat of [0,.5,.875])drum("kick",t+tempo*beat,.09,bus);
    state.timer=setTimeout(bar,tempo*1000);
  }
  bar();
 }
 return {stop,sync,labels:Object.keys(themes)};
};