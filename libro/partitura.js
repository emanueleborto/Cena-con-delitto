/* Cinque partiture originali. Tempi in pulsazioni, intervalli in semitoni. */
window.Partitura=(prefs)=>{
 const scores={
  Magica:[76,3,[-3,2,-5,0,-3,-5,2,0],[12,19,22,26,19,15, 17,14,10,7,14,19, 22,24,19,15,14,10, 7,14,15,19,12,null],[1,.21,.03,.10,.01]],
  Epica:[94,4,[0,-5,3,-2,0,5,-5,-2],[7,7,12,null,15,14,10,7, 5,7,10,14,12,null,10,7, 15,19,17,15,14,10,12,null, 7,10,14,12,10,7,5,2],[1,.41,.26,.12,.08]],
  Gregoriana:[58,4,[0,0,-2,-5,0,5,-2,0],[12,null,14,null,15,null,14,12, 10,null,7,null,10,12,14,null, 17,null,15,14,12,null,10,null, 7,10,12,null,12,null,null,null],[1,.12,.29,.07,.095]],
  Classica:[86,3,[3,0,5,-2,3,-5,0,-2],[19,15,12,14,15,17, 19,22,14,15,12,10, 12,17,20,19,17,15, 14,10,7,10,14,null],[1,.33,.15,.035,.01]],
  'Lo-fi':[68,4,[-5,0,3,-2,-5,5,3,0],[null,15,19,22,null,19,14,null, 12,null,10,7,10,null,14,15, null,19,17,15,null,12,10,7, 10,null,14,15,12,null,null,null],[1,.095,.06,.02,.005]]
 };
 let ctx,master,voice,place='',story='',overlay='';
 const live=()=>ctx?.state==='running';
 function stop(){
  if(!voice)return;
  const {bus,timer}=voice;voice=null;clearTimeout(timer);
  bus.gain.setTargetAtTime(0,ctx.currentTime,.065);setTimeout(()=>bus.disconnect(),420)
 }
 function sync(){
  const s=prefs(),id=overlay||(place==='storia'?story:'');
  if(!ctx)return;
  master.gain.setTargetAtTime(s.on&&!document.hidden?s.vol:0,ctx.currentTime,.025);
  if(!live()||document.hidden||!s.on||(!overlay&&!['home','storie','storia'].includes(place)))return stop();
  const theme=Object.prototype.hasOwnProperty.call(scores,s.theme)?s.theme:'Magica',key=theme+'/'+id;
  if(voice?.key===key)return;
  stop();
  const [bpm,meter,bass,melody,partials]=scores[theme],beat=60/bpm;
  const bus=ctx.createGain(),v=voice={key,bus};bus.gain.value=.62;bus.connect(master);
  const seed=Array.from(id).reduce((a,c)=>a+c.charCodeAt(0),0),root=50+seed%5;
  const wave=ctx.createPeriodicWave(new Float32Array(6),Float32Array.from([0,...partials]));
  function tone(t,m,duration,level,attack){
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.frequency.value=440*2**((root+m-69)/12);osc.setPeriodicWave(wave);
   gain.gain.setValueAtTime(0,t);
   gain.gain.linearRampToValueAtTime(level,t+attack);
   gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
   osc.connect(gain);gain.connect(bus);osc.start(t);osc.stop(t+duration+.01);
  }
  let step=seed%4*meter*2,time=ctx.currentTime+.06;
  function clock(){
   if(v!==voice)return;
   if(!live())return stop();
   if(time<ctx.currentTime-.1)time=ctx.currentTime+.02;
   while(time<ctx.currentTime+.35){
    const bar=Math.floor(step/(meter*2)),i=step%(meter*2),b=bass[bar%8],note=melody[step%melody.length];
    const chant=theme==='Gregoriana',swing=theme==='Lo-fi',t=time+(swing&&i%2?.084*beat:0);
    if(!i){
     tone(t,b-12,meter*beat*1.35,.115,.08);
     tone(t,b+7,meter*beat*1.12,.047,.18);
     if(swing)tone(t,b+10,beat*2.7,.055,.04);
    }
    if(theme==='Classica'||theme==='Magica')tone(t,b+[0,7,12,7,12,7][i],beat*1.65,.042,.022);
    if(theme==='Epica'&&i%2===0)tone(t,b+(i===4?7:0),beat*.84,.085,.043);
    if(note!==null)tone(t,note+(bar%8>=4&&i===0? -12:0),beat*(chant?3.5:swing?2.3:1.75),i===0?.135:.105,chant?.34:theme==='Epica'?.077:.021);
    step++;time+=beat/2;
   }
   v.timer=setTimeout(clock,112)
  }
  clock()
 }
 function start(){
  if(!prefs().on)return;
  if(!ctx){
   const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   ctx=new Audio();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
   ctx.onstatechange=sync;
  }
  if(!live())ctx.resume().then(sync).catch(()=>{});
  sync()
 }
 document.addEventListener('visibilitychange',()=>{
   if(!ctx)return;
   if(document.hidden){sync();ctx.suspend().catch(()=>{})}else if(prefs().on)start()
 });
 return {labels:Object.keys(scores),start,sync,live,page:(p,c)=>{place=p;story=c?.id||'';sync()},over:o=>{overlay=o?.a||'';sync()}};
};