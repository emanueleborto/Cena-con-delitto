window.Regia=(()=>{
 const pi=Math.PI, clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
 function ease(a,b,p){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
 function camera(p,aspect,t){
  const narrow=aspect<.85, fit=Math.max(1,.96/aspect);
  const closed=Math.max(14.1,9.20/aspect),spread=Math.max(11.9,15.25/aspect);
  const idle=1-ease(0,.085,p),yaw=.18*Math.sin(t*.32)*idle;
  // Ogni nodo definisce posizione, punto di mira e decentramento verticale.
  const path=[
   [0,1.66-closed*((narrow?.115:.24)+yaw*.23),closed*.868+Math.sin(t*.77)*.062,closed*.42,1.66,.15,0,-.086],
   [.072,-1.23,closed*(narrow?1.13:.92),closed*.23,narrow?1.8:1.55,.22,-.13,-.02],
   [.122,0,spread*.98,spread*.19,.28,.2,0,0],
   [.151,-.1,spread*.965,spread*.19,0,.2,0,.045],
   [.21,spread*(narrow?.12:.23),spread*.65,spread*.73,0,.46,0,.06],
   [.278,-spread*(narrow?.092:.27),spread*.42,spread*.82,0,.94,0,.035],
   [.32,0,2.38,6.5*fit,0,1.1,.2,0],
   [.363,0,1.04,2.74,0,1.05,0,.04],
   [.399,0,.91,.65,0,.70,-1.3,0],
   [.426,0,.77,.27,0,.62,-1.31,0],
   [.48,.17,1.29,1.8*fit,0,1.06,-.8,0],
   [.54,-1.4*fit,2.15,4.35*fit,0,1,-.28,.03],
   [.61,spread*.16,spread*.49,spread*.91,0,.82,0,.06],
   [.69,0,spread*.27,spread*.815,0,1.03,0,.06],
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
 function render(g,p,t,aspect,x=0,y=0){
  const e=(a,b)=>ease(a,b,p),open=e(.06,.155),book=e(.116,.19),world=e(.181,.28)*(1-e(.59,.66)),inside=e(.295,.386)*(1-e(.485,.61));
  const draw=g.draw,cam=camera(p,aspect,t);
  const sway=1-.92*inside;
  cam.eye[0]+=x*sway*.72;cam.eye[1]+=y*sway*.48;
  g.begin(cam,{tick:t,lit:e(.007,.077)*(1-e(.082,.13)),world,fog:inside*.48,arcane:e(.746,.794)*(1-e(.875,.94))});
  draw("back");draw("spine",[0,-.045*open,0],[1-.83*open,1-.6*open,1]);draw("block",[0,0,0],[1,1-book*.49,1]);
  draw("front",[0,.45-.45*open,0],[1,1,1],open*pi,2);
  if(book>0)draw("block",[0,.002,0],[-ease(.118,.15,p),book*.51,1]);
  const top=.165;
  draw("leaf",[0,.32-.155*book,0],[1,1,1],0,1);
  for(let i=0;i<6;i++){
   let f=e(.091+i*.012,.13+i*.012);
   draw("leaf",[0,mix(.32-.155*book,.003+top*book,f)+.003+(5-i)*.0008,0],[1,1,1],f*pi,1);
  }
  function rise(key,a,b,end=.59,off=.65){
    const y=e(a,b)*(1-e(end,off));if(y>.001)draw(key,[0,.177,0],[1,y,1]);
  }
  if(p>.17&&p<.68){
   rise("ridge",.176,.224,.602,.658);
   const moon=e(.21,.283)*(1-e(.565,.62));
   draw("moon",[.87,1.34+moon*1.35,-2.14],[.58*moon,.58*moon,1]);
   rise("manor",.195,.25,.411,.445);
   rise("gate",.244,.29,.432,.474);
   rise("ground",.19,.211,.594,.646);
   for(let j=0;j<3;j++)rise("woods"+j,.192+j*.019,.24+j*.018,.58+j*.009,.63+j*.009);
  }
  if(p>.409&&p<.65){
    rise("temple",.446,.478,.512,.558);
    rise("spire",.53,.578,.593,.646);
    const moons=e(.532,.574)*(1-e(.593,.63));
    for(let d of [-1,1])draw("moon",[d*1.92,1.89+d*.2,-1.86],[moons*.28,moons*.28,1]);
  }
  if(p>.646&&p<.77){
    g.bind("people");
    for(let i=0;i<3;i++){
     const a=e(.646+i*.012,.678+i*.012)*(1-e(.719+i*.009,.747+i*.009));
     draw("portrait"+i,[(i-1)*1.61,.178,i===1?-.38:.18],[1.06*a,1.06*a,1],(a-1)*1.48,4);
    }
    const seal=e(.674,.703)*(1-e(.731,.76));
    draw("seal",[0,.178,1.34],[seal,seal,seal]);
  }
  if(p>.756&&p<.935){
    const show=e(.756,.808)*(1-e(.855,.935));
    for(let d of [-1,1]){
     draw("glyphs",[d*1.59,.18+show*.02,0],[show,1,show],d*(p*9+t*.042),3);
    }
    for(let i=0;i<18;i++){
     let a=i*pi/9+p*20+t*.132;
     draw("rune",[1.96*Math.sin(a)*show,.18+show*(1.16+.66*Math.cos(2*a)),1.44*Math.cos(a)*show],[show,show,show],.31*Math.sin(a),3);
    }
    draw("moon",[0,.18+show*1.26,0],[.29*show,.29*show,1]);
  }
  if(p>.934){
   g.bind("end");
   for(let i=0;i<3;i++){
    const a=e(.934+i*.012,.969+i*.012);
    draw("edition"+i,[(i-1)*1.89,.18,.54],[a,a,1],-.95+(a-1)*.59,4);
   }
  }
 }
 return {render,ease};
})();