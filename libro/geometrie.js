/* Coordinate del volume: asse X lungo le pagine, Y verso l'alto, Z verso il lettore. */
window.Legatoria=(()=>{
 const pi=Math.PI;
 function build(){
 let meshes={},a,seed=483;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const start=name=>{a=meshes[name]=[]};
 const colors={};
 function vertex(p,c,t,u,v){
   const rgb=colors[c]||(colors[c]=[c>>16,(c>>8)&255,c&255].map(n=>n/255));
   a.push(...p,...rgb,t,u,v);
 }
 function quad(A,B,C,D,c,t=0,u=0,v=0,w=1,h=1){
   vertex(A,c,t,u,v);vertex(B,c,t,w,v);vertex(C,c,t,w,h);
   vertex(A,c,t,u,v);vertex(C,c,t,w,h);vertex(D,c,t,u,h);
 }
 function box(x,y,z,w,h,d,c,t=0){
  let l=x-w/2,r=x+w/2,f=z+d/2,b=z-d/2,H=y+h;
  let A=[l,y,b],B=[r,y,b],C=[r,y,f],D=[l,y,f],E=[l,H,b],F=[r,H,b],G=[r,H,f],J=[l,H,f];
  for(let q of [[E,F,G,J],[D,C,B,A],[A,E,J,D],[B,F,G,C],[E,F,B,A],[J,G,C,D]])quad(...q,c,t);
 }
 function cone(x,y,z,r,R,h,n,c,t=0){
  const pt=(j,Y,r)=>[x+r*Math.cos((2*j+1)*pi/n),Y,z+r*Math.sin((2*j+1)*pi/n)];
  for(let j=0;j<n;j++){
   let l=pt(j,y+h,R),v=pt(j+1,y+h,R);
   quad(pt(j,y,r),pt(j+1,y,r),v,l,c,t);
   if(R)quad(l,v,[x,y+h,z],l,c,t);
  }
 }
 function flat(x,z,y,w,d,c,t=0){quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],c,t)}
 const gold=0xc6a267,ink=0x202136,skin=0x391222,paper=0xeed8ac;
 function board(top){
   box(1.7,-.115,0,3.4,.112,4.78,skin,1);
   if(top)flat(1.7,0,0,3.398,4.779,0xffffff,2);
   flat(1.7,0,-.116,3.3,4.65,0x542a37,1);

 }
 start("back");board(false);
 start("front");board(true);
 start("spine");
 for(let i=0;i<18;i++){
  const arc=(n,z)=>[-.20*Math.sin(n*pi/18),.203+.314*Math.cos(n*pi/18),z];
  quad(arc(i,-2.38),arc(i,2.38),arc(i+1,2.38),arc(i+1,-2.38),skin,1);
  for(const z of [-2.08,-1.34,0,1.34,2.08]){
   const band=(n,k,r)=>{const a=n*pi/18;return [-(.20+r)*Math.sin(a),.203+(.314+r)*Math.cos(a),z+k]};
   const edge=[-.088,-.068,-.04,.04,.068,.088],relief=[0,.022,.034,.034,.022,0];
   for(let j=0;j<5;j++){
    const at=(n,k)=>band(n,edge[k],relief[k]);
    quad(at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j),j%2?gold:0x591e30,j%2?3:1);
   }
  }
 }
 start("block");
 box(1.65,0,0,3.245,.32,4.56,paper,4);
 for(let j=0;j<20;j++)box(1.656,j*.016,0,3.25+rand()*.023,.011,4.56+rand()*.036,j%3?0xe0b976:0xa37239,4);
 start("leaf");
 for(let j=0;j<48;j++){
   const p=(n,z)=>[.018+n*3.27/48,0,z];
   quad(p(j,-2.28),p(j+1,-2.28),p(j+1,2.28),p(j,2.28),paper,5,j/48,0,(j+1)/48,1);
 }
 start("ground");
 for(let k=0;k<27;k++){
  const z=2.14-k*.155;
  flat(0,z,.006,.47+rand()*.07,.144,0xb68765);
  for(let dir of [-1,1])flat(.277*dir,z,.009,.021,.153,gold,3);
 }
 const stone=0x995244,roof=0x26374a,sand=0xcf9c69,light=0xffc777;
 function shade(x,z,w,d){
   flat(x,z,.005,w,d,0x56372e,11)
 }
 function tower(x,z,r,h,c){
  shade(x,z,r*3.4,r*3.4);
  cone(x,0,z,r,r,h,8,c,6);cone(x,h-.12,z,r*1.12,r*1.12,.13,8,sand);
  cone(x,h,z,r*1.32,.014,r*2.7,8,roof,7);
  cone(x,h+r*2.7,z,.029,.007,.19,8,gold,3);
  for(let k=0;k<8;k++){
   let a=k*pi/4;
   for(let row=0;row<2;row++){
    const p=(u,v)=>[x+r*.935*Math.sin(a)+u*Math.cos(a),h-.37-row*.39+v,z+r*.935*Math.cos(a)-u*Math.sin(a)];
    quad(p(-.041,0),p(.041,0),p(.041,.183),p(-.041,.183),rand()<.72?light:ink,8)
   }
  }
 }
 function hall(x,z,w,h,c){
 shade(x,z,w+.45,1.22);
   box(x,0,z,w,h,.58,c,6);
   box(x,h-.09,z,w+.07,.11,.67,sand);
   for(let j=0;j<h-.26;j+=.44)box(x,h-j-.075,z,w+.05,.032,.635,0xaa794d);
   for(let dir of [-1,1]){
    box(x+dir*(w/2-.022),0,z+.301,.068,h,.065,sand);
    box(x+dir*(w/2-.022),0,z+.301,.11,.099,.098,stone);
   }
   for(let sign of [-1,1]){
    let f=z+sign*.36;
    quad([x-w*.54,h,f],[x+w*.54,h,f],[x+w*.43,h+.43,z],[x-w*.43,h+.43,z],roof,7);
    let u=x+sign*w*.54;
    quad([u,h,z-.36],[u,h,z+.36],[x+sign*w*.43,h+.43,z],[u,h,z-.36],stone,6);
   }
   for(let j=0;j<Math.floor(w/.26);j++)for(let row=0;row<Math.floor(h/.44);row++){
    let X=x-w/2+.18+j*.26,Y=h-.38-row*.43;
    box(X,Y,z+.291,.122,.234,.026,ink);box(X,Y+.02,z+.306,.083,.194,.014,rand()<.76?light:0x39464a,8);
    box(X,Y+.1,z+.317,.1,.016,.01,roof);box(X,Y+.12,z+.317,.01,.095,.01,roof);box(X,Y+.235,z+.30,.16,.022,.07,sand);box(X,Y-.019,z+.3,.17,.025,.085,sand);
   }
 }
 start("manor");
 hall(0,-1.37,2.42,1.39,stone);hall(0,-1.04,.98,1.82,sand);
 for(let d of [-1,1]){tower(1.15*d,-1.1,.29,1.75,stone);tower(d*.78,-1.67,.205,2.03,sand)}
 box(0,.01,-.715,.4,.66,.09,ink);box(0,.02,-.663,.31,.57,.03,light,8);
 for(let d of [-1,1]){box(d*.207,0,-.662,.046,.68,.106,sand);box(d*.285,.37,-.69,.06,.12,.08,light,8)}
 box(0,.66,-.665,.54,.055,.18,sand);
 for(let k=0;k<3;k++)box(0,k*.045,-.45-k*.085,.61-k*.06,.047,.18,sand);
 // Battenti incernierati agli stipiti.
 start("door");
 box(.081,0,0,.162,.584,.024,skin);
 for(let x of [.018,.144])box(x,.028,.014,.009,.53,.008,gold,3);
 for(let y of [.028,.26,.56])box(.081,y,.014,.132,.009,.008,gold,3);
 box(.128,.253,.023,.022,.03,.018,gold,3);
 start("gate");
 for(let d of [-1,1]){
   tower(d*.9,.94,.255,1.02,stone);box(.6*d,0,.94,.28,1.06,.36,sand,6);
   for(let i=0;i<12;i++){
    const p=(j,r,z)=>[d*r*Math.cos(j*pi/24),.71+r*Math.sin(j*pi/24),z];
    quad(p(i,.46,1.13),p(i,.685,1.13),p(i+1,.685,1.13),p(i+1,.46,1.13),i%2?sand:stone);
    quad(p(i,.46,1.13),p(i,.46,.74),p(i+1,.46,.74),p(i+1,.46,1.13),stone);
    quad(p(i,.685,1.13),p(i,.685,.74),p(i+1,.685,.74),p(i+1,.685,1.13),sand);
   }
 }
 for(let z of [-.24,.43,1.52])for(let d of [-1,1]){
   cone(.4*d,0,z,.027,.02,.4,6,ink);cone(.4*d,.4,z,.062,.047,.115,6,light,8);cone(.4*d,.515,z,.09,0,.09,6,roof);
 }
 for(let layer=0;layer<3;layer++){
  start("woods"+layer);
  for(let d of [-1,1])for(let j=0;j<12;j++){
    const x=d*(1.22+rand()*1.7),z=-1.87+layer*1.25+rand()*1.18,h=.46+rand()*.88;
    shade(x,z,.58,.47);cone(x,0,z,.04,.027,h*.67,5,0x513334);
    for(let k=0;k<3;k++)cone(x,h*(.12+k*.2),z,h*(.245-k*.038),0,h*.54,7,[0x1e433f,0x32655b,0x173841][(layer+j)%3]);
  }
 }
 start("ridge");
 for(let i=0;i<10;i++)cone(-2.66+i*.59,0,-1.86,.41,0,.55+rand()*1.43,6,0x465577);
 start("temple");
 const marble=0xe7d2ab,trim=0xa77840;
 for(let j=0;j<4;j++)box(0,j*.06,-1.03,4.1-j*.16,.061,1.72-j*.14,marble);
 for(let d of [-1,1])for(let j=0;j<4;j++){
  const x=d*(.37+j*.42);
  for(let z of [-.54,-1.5]){
   box(x,.24,z,.27,.11,.27,trim);cone(x,.35,z,.116,.094,1.17,12,marble);
   cone(x,1.45,z,.1,.152,.091,10,trim);box(x,1.54,z,.278,.081,.278,marble)
  }
 }
 box(0,1.62,-1.02,3.8,.165,1.45,marble);
 for(let j=0;j<27;j++)box((j-13)*.133,1.648,-.29,.052,.11,.034,trim);
 quad([-1.93,1.79,-.29],[1.93,1.79,-.29],[0,2.38,-.29],[0,2.38,-.29],sand);
 for(let d of [-1,1])quad([0,2.39,-.27],[1.97*d,1.79,-.27],[1.97*d,1.79,-1.8],[0,2.39,-1.8],stone);
 for(let d of [-1,1])for(let j=0;j<5;j++){
   let x=d*(.88+j*.35),z=.08+j*.28;
   cone(x,0,z,.138,.096,.52,8,marble);cone(x,.52,z,.12,.19,.085,8,trim);
   cone(x,.6,z,.11,.01,.23,7,light,8);
 }
 box(0,1.779,-.27,3.87,.034,.044,trim,3);
 for(let j=0;j<36;j++){
  const p=(n,r)=>[r*Math.cos(n*pi/18),2.015+r*Math.sin(n*pi/18),-.259];
  quad(p(j,.136),p(j,.158),p(j+1,.158),p(j+1,.136),light,9);
  if(j%3===0)quad(p(j,.171),p(j+.42,.171),p(j+.25,.205),p(j+.22,.205),gold,3)
 }
 start("spire");
 for(let j=0;j<9;j++){
  let a=j*2*pi/9,x=Math.cos(a)*1.48,z=Math.sin(a)*.95-.4;
  tower(x,z,.177+.066*rand(),.97+rand()*.63,0x766082)
 }
 tower(0,-.55,.353,2.16,0x97798c);
 for(let j=0;j<3;j++){
   start("portrait"+j);
   const r=.64;
   box(0,0,0,1.38,2.077,.059,0x3c1f2c);box(0,.026,.032,1.33,2.02,.024,gold,3);
   quad([-r,2.02,.054],[r,2.02,.054],[r,.05,.054],[-r,.05,.054],0xffffff,10,[.014,.343,.683][j],.012,[.307,.65,.99][j],.987);
   start("edition"+j);
   box(0,0,0,1.68,1.23,.09,skin);box(0,.026,.05,1.638,1.17,.022,gold,3);
   quad([-.79,1.17,.066],[.79,1.17,.066],[.79,.069,.066],[-.79,.069,.066],0xffffff,10,j/3+.004,.012,(j+1)/3-.004,.985)
 }
 start("glyphs");
 for(let i=0;i<5;i++){
  const r=[.42,.51,1.06,1.16,1.49][i];
  for(let j=0;j<96;j++){
   let a=pi*j/48,b=pi*(j+1)/48;
   const pt=(t,w)=>[w*Math.cos(t),0,w*Math.sin(t)];
   quad(pt(a,r),pt(a,r+.014),pt(b,r+.014),pt(b,r),0xffcf82,9)
  }
 }
 for(let j=0;j<12;j++){
  const pt=(k,r)=>[r*Math.cos(k*pi/6),.007,r*Math.sin(k*pi/6)];
  quad(pt(j,1.05),pt(j,1.073),pt(j+4,1.073),pt(j+4,1.05),gold,9);
 }
 start("rune");
 const rune=(x,y,u,v)=>quad([x,y,0],[x+.023,y,0],[u+.023,v,0],[u,v,0],0xffda96,9);
 rune(0,0,0,.32);rune(-.1,.19,0,.32);rune(0,.32,.1,.19);rune(-.1,.19,0,.08);rune(0,.08,.1,.19);
 start("dust");
 quad([0,.058,0],[.012,0,0],[0,-.058,0],[-.012,0,0],0xffdea6,9);
 quad([0,.009,0],[.038,0,0],[0,-.009,0],[-.038,0,0],0xffdea6,9);
 start("seal");cone(0,0,0,.31,.25,.125,22,0x9b2b35);
 start("moon");for(let j=0;j<48;j++){
 const p=k=>[Math.cos(k*pi/24),Math.sin(k*pi/24),0];
 quad([0,0,0],p(j),p(j+1),[0,0,0],0xffdca2,9)
 }
 return meshes;
 }
 return {build};
})();