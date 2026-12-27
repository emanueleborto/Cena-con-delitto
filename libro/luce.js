window.Officina=(()=>{
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 color;
layout(location=2) in float kind;
layout(location=3) in vec2 uv;
uniform vec3 eye,aim,offset,scale;
uniform float angle,aspect,mode,tick,shift;
out vec3 P,C;
out vec2 tex;
flat out float K;
void main(){
 vec3 q=pos*scale;
 if(mode==4.){q.yz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q.yz;}else if(mode==1.){
   float a=angle; float x=q.x;
   float bend=sin(a)*.69;
   float b=a+bend*.5;
   float delta=bend*x/3.3;
   float len=x*(1.-delta*delta/24.);
   float rot=b-delta*.5;
   q.xy=vec2(cos(rot),sin(rot))*len;
   q.y+=sin(a)*.025*sin(tick*2.+q.z*2.)*x;
 }else if(mode==2.){
   q.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q.xy;
 }else if(mode==3.){
   q.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q.xz;
 }
 P=q+offset;C=color;tex=uv;K=kind;
 vec3 f=normalize(aim-eye),right=normalize(cross(f,vec3(0,1,0))),up=cross(right,f);
 vec3 d=P-eye;
 float depth=dot(f,d);
 gl_Position=vec4(2.85*dot(right,d)/aspect,2.85*dot(up,d)+shift*depth,depth*1.001-.064,depth);
}`;
const fragment=`#version 300 es
precision highp float;
in vec3 P,C;
in vec2 tex;
flat in float K;
uniform sampler2D cover;
uniform vec3 eye;
uniform float tick,open,lit,world,fog,arcane,engraving;
out vec4 outColor;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
// Grana ancorata alla superficie e attenuata in lontananza.
float fibra(vec2 p){
 vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(a),hash(a+vec2(1,0)),u.x),
            mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),u.x),u.y)-.5;
}
void main(){
 vec3 N=normalize(cross(dFdx(P),dFdy(P))), V=normalize(eye-P);
 if(dot(V,N)<0.)N=-N;
 vec3 L=normalize(vec3(-2.2,3.8,1.4)),H=normalize(V+L);
 vec3 base=C;
 float rough=.78,metal=0.,shine=0.;
 if(K==2.){
   vec3 al=texture(cover,tex).rgb;
   float line=smoothstep(.18,.70,al.g);
   base=al*vec3(1.,.96,.97);
   vec2 pelle=tex*vec2(162.,228.);
   float grain=fibra(pelle)*(1.-smoothstep(.65,2.1,length(fwidth(pelle))));
   base*=1.+grain*.18+fibra(pelle*.13)*.077;
   metal=line*.73;rough=.57-.23*line;
   vec2 slope=vec2(dFdx(al.r),dFdy(al.r));
   N=normalize(N+vec3(-slope.x,0.,slope.y)*.41);
   float sweep=tex.x+.32*tex.y-.65-.71*sin(tick*.52+V.x*.7);
   float foil=exp(-abs(sweep)*21.);
   rough-=grain*.095;
   shine=foil*line*.64+line*(.11+.17*exp(-abs(tex.x+.4*tex.y-.64-.32*sin(tick*.58))*10.))+line*lit*(.35+1.25*exp(-abs(tex.y+tex.x*.25-lit*1.3)*8.));
 }
 if(K==3.){metal=.82;rough=.34;}
 if(K==4.){
   float layer=P.y*510.+.8*sin(5.*P.x+3.*P.z);
   base*=.91+.083*cos(layer)*(1.-smoothstep(.8,3.,fwidth(layer)));
   base+=vec3(.07,.035,.01)*smoothstep(.86,1.,cos(layer*.22));
 }
 if(K==5.){
  base=mix(base,vec3(.112,.112,.23),arcane);float g=abs(P.x);
  base*=.79+.21*smoothstep(.0,.44,g);
  base*=1.-.40*world*exp(-dot(P.xz,P.xz)*.34);
  if(tex.x>.92||tex.y<.03||tex.y>.97)base*=.94;

  vec2 paper=tex*vec2(125.,195.);
  base*=1.+.046*fibra(paper*.16)+.055*fibra(paper)*(1.-smoothstep(.6,2.,length(fwidth(paper))));
  base+=vec3(1.,.57,.18)*lit*exp(-g*1.72)*.66;
  float ring=length(P.xz);
  base+=arcane*vec3(.41,.21,.56)*exp(-abs(ring-1.6-.42*sin(tick*1.52))*5.);
  if(engraving>.001){
   vec2 xy=(tex-.5)*vec2(.711,1.);
   float radius=length(xy),phi=atan(xy.y,xy.x+.00001);
   float star=abs(radius-.09-.062*pow(abs(cos(phi*4.)),6.));
   float ink=min(star,min(abs(radius-.189),abs(radius-.202)));
   float motif=(1.-smoothstep(.001,.0035,ink))+.66*step(.91,cos(phi*48.))*(1.-smoothstep(.006,.009,abs(radius-.216)));
   base=mix(base,vec3(.46,.22,.115),engraving*motif*.79);
  }
  float edge=min(tex.x-.044,min(.955-tex.x,.463-abs(tex.y-.5)));
  float band=1.-smoothstep(.0012,.0038,min(abs(edge),abs(edge-.013)));
  vec2 corner=vec2(abs(tex.x-.5)*.711,abs(tex.y-.5))-vec2(.309,.439);
  float kite=1.-smoothstep(.012,.016,abs(corner.x)+abs(corner.y));
  base=mix(base,mix(vec3(.57,.30,.15),vec3(.96,.75,.39),arcane),.72*max(band,kite));
 }
 if(K==6.||K==7.){
   base=mix(base,vec3(.18,.16,.29),.23);
 }
 float nd=max(dot(N,L),0.),nv=max(dot(N,V),.01),nh=max(dot(N,H),0.);
 float a=rough*rough,k=(rough+1.)*(rough+1.)/8.;
 float denom=nh*nh*(a*a-1.)+1.;
 float D=a*a/(3.14159*denom*denom);
 float G=nv/(nv*(1.-k)+k)*nd/(nd*(1.-k)+k);
 vec3 F0=mix(vec3(.035),base,metal);
 vec3 F=F0+(1.-F0)*pow(1.-max(0.,dot(H,V)),5.);
 vec3 rgb=base*(vec3(.42,.46,.54)+nd*vec3(.66,.57,.45))+
    min(vec3(.6),F*G*D/max(.05,4.*nv))*vec3(1.,.87,.6);
 rgb+=pow(1.-nv,3.)*.085*vec3(.65,.8,1.);
 rgb+=shine*vec3(.66,.45,.16);
 if(K==8.&&C.r>.7)rgb=C*(1.+.075*sin(tick*2.+P.x*16.));
 if(K==9.)rgb=C*(1.+arcane*.18);
 if(K==11.){float r=length(tex-.5)*2.;if(r>=1.)discard;rgb=mix(C,vec3(.86,.74,.57),smoothstep(.0,1.,r));}
 if(K==10.)rgb=texture(cover,tex).rgb;
 if(K==6.||K==7.||K==0.){
   float stone=fibra((P.xy+P.zy*vec2(.81,.17))*18.);
   rgb*=1.+stone*.12;
   rgb+=vec3(.12,.059,.03)*world*exp(-abs(P.y-.18)*4.)*max(N.y,0.);
   float h=dot(rgb,vec3(.25,.55,.2));
   vec3 tint=mix(vec3(.063,.099,.19),vec3(.92,.56,.37),smoothstep(.06,.68,h));
   rgb=mix(rgb,tint,.34);
   rgb+=vec3(.13,.095,.07)*smoothstep(.76,.97,1.-nv);
 }
 rgb+=.035*(hash(gl_FragCoord.xy)-.5);
 if(K==5.&&P.x>0.)rgb*=1.-.42*(1.-smoothstep(0.,2.8,P.x))*lit;
 float haze=fog*smoothstep(1.7,6.,length(eye-P));
 outColor=vec4(mix(rgb,vec3(.18,.22,.33),haze),1.);
}`;
function create(canvas,quality){
 const gl=canvas.getContext("webgl2",{alpha:true,antialias:quality>0,powerPreference:"low-power",preserveDrawingBuffer:false});
 if(!gl)return null;
 const program=gl.createProgram();
 function attach(type,src){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 attach(gl.VERTEX_SHADER,vertex);attach(gl.FRAGMENT_SHADER,fragment);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 const cache={},buffers={},textures={};
 const uniform=k=>cache[k]??(cache[k]=gl.getUniformLocation(program,k));
 const f=(k,x)=>gl.uniform1f(uniform(k),x),v=(k,x)=>gl.uniform3fv(uniform(k),x);
 for(const [key,data] of Object.entries(Legatoria.build())){
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);buffers[key]={buf,n:data.length/9};
 }
 function texture(name,image){
  const t=textures[name]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.generateMipmap(gl.TEXTURE_2D);
 }
 function begin(cam,o){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.bindTexture(gl.TEXTURE_2D,textures.cover);
  v("eye",cam.eye);v("aim",cam.aim);f("shift",cam.shift);f("aspect",canvas.width/canvas.height);
  for(const key in o)f(key,o[key]);
 }
 function draw(key,offset=[0,0,0],scale=[1,1,1],angle=0,mode=0){
  if(Math.abs(scale[1])<.001||Math.abs(scale[0])<.001)return;
  const {buf,n}=buffers[key];
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  [3,3,1,2].forEach((size,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,36,[0,12,24,28][i])});
  f("angle",angle);f("mode",mode);v("scale",scale);v("offset",offset);gl.drawArrays(gl.TRIANGLES,0,n);
 }
 return {begin,draw,texture,bind:key=>gl.bindTexture(gl.TEXTURE_2D,textures[key]),dispose(){
  Object.values(buffers).forEach(b=>gl.deleteBuffer(b.buf));Object.values(textures).forEach(t=>gl.deleteTexture(t));gl.deleteProgram(program);
 }};
}
return {create};
})();