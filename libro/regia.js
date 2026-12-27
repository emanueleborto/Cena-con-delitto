window.Regia=(()=>{
 const pi=Math.PI, clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
 function ease(a,b,p){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
 function camera(p,aspect,t,frame){
  const narrow=aspect<.85, fit=Math.max(1,.96/aspect);
  const closed=Math.max(14.1,9.20/aspect),spread=Math.max(11.9,15.25/aspect);
  // Il prologo segue la larghezza dell’arco, poi la camera inquadra il volume aperto.
  const portrait=4.78*2.85/(2*.665*frame);
  const idle=1-ease(0,.085,p),yaw=.115*Math.sin(t*.32)*idle;
  // Ogni nodo definisce posizione, punto di mira e decentramento verticale.
  const path=[
   [0,1.65-portrait*(.137+yaw*.22),portrait*.91+Math.sin(t*.77)*.045,portrait*.38,1.65,.18,0,0],
   [.052,-.68,closed*1.08,closed*.37,1.64,.18,0,.03],
   [.079,-.44,closed*1.16,closed*.34,1.44,.22,0,.015],
   [.122,spread*.13,spread*1.37,spread*.38,.44,.2,0,.055],
   [.151,-.1,spread*1.37,spread*.22,0,.2,0,-.015],
   [.21,spread*(narrow?.12:.23),spread*.73,spread*.87,0,.57,0,.06],
   [.278,-spread*(narrow?.092:.27),spread*.49,spread*.91,0,.94,0,.035],
   [.32,0,2.48,7.2*fit,0,1.1,.2,0],
   [.356,0,1.09,2.65,0,1.02,0,.04],
   [.381,0,.84,.83,0,.61,-1.3,0],
   [.402,0,.58,.01,0,.49,-1.31,0],
   [.429,0,.50,-.565,0,.49,-1.31,0],
   [.455,0,.98,.44,0,1.23,-1.8,0],
   [.478,-.22,1.54,3.42*fit,0,1.23,-.8,.04],
   [.509,.82,2.62,6.95*fit,0,1.25,-.55,.012],
   [.542,1.7*fit,3.18,7.24*fit,0,1,-.28,.06],
   [.58,spread*-.18,spread*.41,spread*.92,0,1.2,0,.04],
   [.61,spread*.16,spread*.49,spread*.91,0,.82,0,.06],
   [.69,0,spread*.32,spread*.79,0,1.03,0,.06],
   [.755,0,spread*.59,spread*.71,0,.82,0,.075],
   [.828,-spread*(narrow?.08:.18),spread*.66,spread*.65,0,.5,0,.075],
   [.901,spread*.115,spread*.6,spread*.8,0,.7,0,.07],
   [1,0,spread*.75,spread*.58,0,.54,0,.145]
  ];
  let j=0;while(j<path.length-2&&p>path[j+1][0])j++;
  const b=path[j],c=path[j+1],a=path[j-1]||b,d=path[j+2]||c;
  const u=clamp((p-b[0])/(c[0]-b[0])),v=u*u,w=v*u;
  const sample=k=>{
   const tangent=(l,m,r)=>{const x=m[k]-l[k],y=r[k]-m[k];return x*y<=0?0:2*x*y/(x+y)};
   return mix(b[k],c[k],3*v-2*w)+(w-2*v+u)*tangent(a,b,c)+(w-v)*tangent(b,c,d)
  };
  return {eye:[sample(1),sample(2),sample(3)],aim:[sample(4),sample(5),sample(6)],shift:sample(7)};
 }
 // Proietta il centro delle tavole sulla stessa prospettiva del vertex shader.
 function project(cam,aspect,pos,w,h){
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const unit=a=>{const n=Math.hypot(...a);return a.map(x=>x/n)};
  const relative=a=>a.map((x,i)=>x-cam.eye[i]);
  const f=unit(relative(cam.aim)),r=unit([-f[2],0,f[0]]);
  const up=[-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]];
  const v=relative(pos),s=1.425/dot(v,f);
  return [50+100*s*dot(r,v)/aspect,50-50*cam.shift-100*s*dot(up,v),100*s*w/aspect,100*s*h];
 }
 function render(g,p,t,aspect,x=0,y=0){
  const e=(a,b)=>ease(a,b,p),open=e(.052,.126),book=e(.127,.185),world=e(.181,.28)*(1-e(.59,.66)),inside=e(.295,.386)*(1-e(.485,.61));
  const draw=g.draw,cam=camera(p,aspect,t,g.frame);
  const targets=[];
  const sway=(1-inside)*(.42+.58*e(.08,.16));
  cam.eye[0]+=x*sway*.72;cam.eye[1]+=y*sway*.48;
  g.begin(cam,{tick:t,engraving:e(.065,.115)*(1-e(.174,.216))+e(.86,.917)*(1-e(.94,.972)),lit:e(.007,.077)*(1-e(.082,.13)),world,fog:inside*.48,arcane:e(.746,.794)*(1-e(.857,.888))});
  draw("back");draw("spine",[0,-.045*open,0],[1-.83*open,1-.6*open,1]);draw("block",[0,0,0],[1,1-book*.49,1]);
  draw("front",[0,.45-.566*open,0],[1,1,1],open*pi,2);
  if(book>0)draw("block",[0,.002,0],[-1,book*.51,1]);
  const top=.165;
  draw("leaf",[0,.32-.155*book,0],[1,1,1],0,1);
  for(let i=0;i<6;i++){
   let f=e(.101+i*.008,.145+i*.008);
   draw("leaf",[0,mix(.32-.155*book,.003+top*book,f)+.003+(5-i)*.0008,0],[1,1,1],f*pi,1);
  }
  function rise(key,a,b,end=.59,off=.65){
    const y=e(a,b)*(1-e(end,off));if(y>.001)draw(key,[0,.177,0],[1,y,1]);
  }
  if(p>.17&&p<.68){
   rise("ridge",.176,.224,.602,.658);
   const moon=e(.21,.27)*(1-e(.594,.624));
   draw("moon",[.87+e(.46,.51)*.65-e(.51,.58)*.65,1.34+moon*1.35-.46*e(.42,.49)*(1-e(.518,.56)),-2.14],[.58*moon,.58*moon,1]);
   rise("manor",.195,.25,.429,.444);
   const h=e(.195,.25)*(1-e(.429,.444));
   for(const side of [-1,1])draw("door",[-side*.162,.177+.021*h,-.621],[side,h,1],side*e(.382,.415)*1.46,3);
   rise("gate",.228,.269,.405,.425);
   rise("ground",.19,.211,.594,.646);
   for(let j=0;j<3;j++)rise("woods"+j,.192+j*.019,.24+j*.018,.58+j*.009,.63+j*.009);
  }
  if(p>.409&&p<.65){
    rise("temple",.444,.466,.517,.538);
    rise("spire",.538,.578,.593,.646);
    const moons=e(.532,.574)*(1-e(.593,.63));
    for(let d of [-1,1])draw("moon",[d*1.92,1.89+d*.2,-1.86],[moons*.28,moons*.28,1]);
  }
  if(p>.646&&p<.77){
    g.bind("people");
    for(let i=0;i<3;i++){
     const a=e(.646+i*.009,.672+i*.009)*(1-e(.725+i*.006,.747+i*.006)),lift=g.highlight[i];
     if(a>.86)targets.push([i,...project(cam,aspect,[(i-1)*1.61,.178+1.09*a,(i===1?-.38:.18)+lift*.42],1.27*a,1.96*a)]);
     draw("portrait"+i,[(i-1)*1.61,.178,(i===1?-.38:.18)+lift*.42],[(1.06+lift*.08)*a,(1.06+lift*.08)*a,1],(a-1)*1.48,4);
    }
    const seal=e(.674,.703)*(1-e(.731,.76));
    draw("seal",[0,.178,1.34],[seal,seal,seal]);
  }
  if(p>.756&&p<.935){
    const show=e(.756,.808)*(1-e(.849,.881));
    for(let d of [-1,1]){
     draw("glyphs",[d*1.59,.18+show*.02,0],[show,1,show],d*(p*9+t*.042),3);
    }
    for(let i=0;i<18;i++){
     let a=i*pi/9+p*20+t*.132;
     draw("rune",[1.96*Math.sin(a)*show,.18+show*(1.16+.66*Math.cos(2*a)),1.44*Math.cos(a)*show],[show,show,show],.31*Math.sin(a),3);
    }
    draw("moon",[0,.18+show*1.26,0],[.29*show,.29*show,1]);
  }
  // Una pagina si volta dopo il rientro dei glifi.
  if(p>.881&&p<.948)draw("leaf",[0,.183,0],[1,1,1],pi*e(.881,.948),1);
  const gleam=e(.085,.15)*(1-e(.18,.235))+e(.74,.805)*(1-e(.84,.9));
  if(gleam>0&&g.effects)for(let i=0;i<32;i++){
   const a=i*2.39996+p*4+t*.12,r=.45+(i%9)*.26;
   const s=gleam*(.48+.38*Math.sin(i*12.3+t*1.63));
   draw("dust",[r*Math.cos(a),.25+gleam*(.28+(i%8)*.21),r*.7*Math.sin(a)],[s,s,1]);
  }
  if(p>.934){
   g.bind("end");
   for(let i=0;i<3;i++){
    const a=e(.947+i*.009,.981+i*.009);
    if(a>.86)targets.push([3+i,...project(cam,aspect,[(i-1)*1.89,.178+.58*a,.54-.21*a],1.6*a,1.1*a)]);
    draw("edition"+i,[(i-1)*1.89,.18,.54],[a,a,1],-.44+(a-1)*1.13,4);
   }
  }
  return targets;
 }
 return {render,ease};
})();