/* Interactive model viewer. All meshes, lighting and controls work offline. */
(()=>{
'use strict';
const presets={
 impeller:[-.42,-1.02,5.6],holder:[.24,-.59,8.55],rotor:[-.77,-1.93,7.77],housing:[.368,-.51,7.98],assembly:[.48,-.73,7.55],ev:[.31,.70,7.25],
 data:[.43,-.48,6.45]
};
const materials={
 red:[205,14,10,.25],blue:[13,36,226,.24],green:[56,208,18,.14],sky:[99,174,201,.5],ochre:[195,119,22,.41],
 rose:[189,43,113,.3],aqua:[43,152,137,.28],brass:[228,203,113,.29],clay:[153,79,46,.34],
 lemon:[242,229,23,.25],lilac:[173,180,243,.24],grey:[158,179,201,.28],
 silver:[204,214,221,1],steel:[116,133,150,1],gold:[238,174,78,1],graphite:[53,64,72,.6],
 lagoon:[28,104,109,.47],marigold:[230,167,54,.53],saddle:[71,47,34,.26],tyre:[21,26,29,.12],lamp:[220,231,210,.75],amber:[221,137,27,.5],teal:[75,158,169,.66],rubber:[29,35,38,.22],ink:[27,57,74,.26]
};
const decode=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const cache={},maps={};
function models(name){
 return cache[name]??=window.MESHES[name].map(([mat,shift,type,v,k])=>{
   const verts=Float32Array.from(decode(v,Int16Array),(x,i)=>x/(i%6<3?5000:2000));
   return {mat,shift,type,verts,indices:decode(k,Uint16Array)};
 });
}
function stageOf(p){
 if(['rails','cross','brace','weld'].includes(p.type))return 0;
 if(p.type==='lug')return 1;
 if(['fixings','axles','wheels','deck','pack'].includes(p.type))return 2;
 return 3;
}
function evParts(parts,build){return parts.filter(p=>stageOf(p)<=Math.ceil(build-1e-5))}
const size=256;
function lightMap(material){
 if(maps[material])return maps[material];
 const [r,g,b,gloss]=materials[material],rgba=new Uint8ClampedArray(size*size*4);
 const strip=(a,c,s)=>Math.exp(-((a-c)*(a-c))/(s*s));
 for(let i=0;i<size*size;i++){
  let x=(i%size)/127.5-1,y=(i>>8)/127.5-1,z=Math.sqrt(Math.max(0,1-x*x-y*y));
  let diffuse=.58+.22*y-.10*x+.18*z;
  let reflection=.2*Math.sin(6*y+5*x-1.1)+.48*strip(y+.3*x,.29,.24)-.28*strip(y+.23*x,-.2,.11)+.28*strip(y-.12*x,-.64,.16);
  let spec=gloss*(.53*strip(y+.3*x,.48,.074)+.46*strip(x-.38*y,-.69,.095)+.45*strip(x+.18*y,.73,.055)+.26*strip(y+.29*x,-.7,.05));
  const rim=Math.pow(1-z,3);
  const warm=gloss*strip(y+.3*x,.46,.13);
  const power=diffuse+reflection*gloss;
  rgba[i*4]=r*power+spec*200+rim*90+warm*26;
  rgba[i*4+1]=g*power+spec*210+rim*102+warm*16;
  rgba[i*4+2]=b*power+spec*218+rim*138+gloss*15*Math.max(0,x-y);
  rgba[i*4+3]=255;
 }
 return maps[material]=new Uint32Array(rgba.buffer);
}
function pose(state,part,w,h){
 let {rx,ry,explode,kind,zoom}=state;
 if(kind==='holder')ry-=.68*explode;
 const [,,width]=presets[kind],fit=kind==='ev'?1+.49*explode:kind==='holder'?1+.22*explode:kind==='assembly'?1+.45*explode:kind==='impeller'&&state.large?1.10:1;
 let sc=Math.min(w,h*(kind==='ev'?1.38:kind==='assembly'?1.45:kind==='impeller'?1.04:1.3))/(width*fit)*zoom;
 let shift=part.shift*explode*(kind==='holder'?1.48:1);
 let dx=['assembly','impeller'].includes(kind)?shift:0,dy=(part.type==='pack'||part.type==='drive')?shift:0,dz=part.type==='wheel'||kind==='holder'?shift:0;
 let grow=part.type==='bar'?Math.max(.008,state.grow*(state.series?.[part.mat]??1)):1;
 if(kind==='ev'){
  const g=part.type,side=part.shift;
  let moves={
    rails:[0,0,side*.56],cross:[.06*(side-2.5),0,0],brace:[0,-.12,0],weld:[.06*(side-2.5),.15,0],lug:[0,.23,side*.70],fixings:[0,.54,side*.70],
    axles:[0,-.7,0],wheels:[side===0?-.75:0,-.37,side*.86],deck:[0,.6,0],pack:[0,1.25,0],
    fenders:[side===0?-.75:0,.74,side*.86],nose:[-.83,.43,0],seats:[.42,1.1,0],cab:[0,1.17,0],roof:[0,1.92,0]
  };
  const move=moves[g]||[0,0,0],step=stageOf(part),build=state.build??3;
  const entering=step?clamp(step-build,0,1):0;
  dx=move[0]*explode+(g==='nose'?-0.44:0)*entering;
  dy=(move[1]-.50)*explode+entering*(g==='wheels'?-1.12:1.22);
  dz=move[2]*explode+(g==='wheels'?side*.24:0)*entering;
 }
 if(part.type==='bar')dy=grow-1;
 const a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rx),d=Math.sin(rx);
 // Local X is the impeller shaft. Turn the rotor before applying the view angles.
 const u=Math.cos(state.rotor||0),v=Math.sin(state.rotor||0);
 return {sc,dx,dy,dz,grow,rot:[a,d*b,-c*b, v*b,u*c-v*d*a,u*d+v*c*a, u*b,-v*c-u*d*a,-v*d+u*c*a]};
}
// An orthographic, depth-buffered renderer for browsers with and without WebGL.
function makeCPU(canvas){
 let ctx=canvas.getContext('2d'),frame,pixels,depth,bufs=new WeakMap();
 return (state,parts)=>{
  const w=canvas.width,h=canvas.height;
  if(!frame||frame.width!==w||frame.height!==h){frame=ctx.createImageData(w,h);pixels=new Uint32Array(frame.data.buffer);depth=new Float32Array(w*h)}
  pixels.fill(0);depth.fill(-1e8);
  for(const p of parts){
   const {verts:v,indices:k}=p,{rot:r,sc,dx,dy,dz,grow}=pose(state,p,w,h);
   let out=bufs.get(p);if(!out){out=new Float32Array(v.length);bufs.set(p,out)}
   for(let i=0;i<v.length;i+=6){
    let x=v[i]+dx,y=v[i+1]*grow+dy,z=v[i+2]+dz;
    out[i]=w*.5+sc*(x*r[0]+y*r[3]+z*r[6]);out[i+1]=h*.5-sc*(x*r[1]+y*r[4]+z*r[7]);out[i+2]=x*r[2]+y*r[5]+z*r[8];
    x=v[i+3];y=v[i+4];z=v[i+5];const sign=x*r[2]+y*r[5]+z*r[8]<0?-1:1;
    out[i+3]=127.5*(1+sign*(x*r[0]+y*r[3]+z*r[6]));out[i+4]=127.5*(1+sign*(x*r[1]+y*r[4]+z*r[7]));
   }
   const colors=lightMap(state.wire?'ink':p.mat);
   for(let j=0;j<k.length;j+=3){
    let A=6*k[j],B=6*k[j+1],C=6*k[j+2];
    let x=out[A],y=out[A+1],bx=out[B],by=out[B+1],cx=out[C],cy=out[C+1],det=(by-cy)*(x-cx)+(cx-bx)*(y-cy);
    if(Math.abs(det)<.001)continue;
    let x0=Math.max(0,Math.ceil(Math.min(x,bx,cx))),x1=Math.min(w-1,Math.floor(Math.max(x,bx,cx)));
    let y0=Math.max(0,Math.ceil(Math.min(y,by,cy))),y1=Math.min(h-1,Math.floor(Math.max(y,by,cy)));
    for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){
      let u=((by-cy)*(xx-cx)+(cx-bx)*(yy-cy))/det;if(u<0||u>1)continue;
      let v=((cy-y)*(xx-cx)+(x-cx)*(yy-cy))/det,t=1-u-v;if(v<0||t<0)continue;
      const z=out[A+2]*u+out[B+2]*v+out[C+2]*t,pos=yy*w+xx;
      if(depth[pos]>z)continue;depth[pos]=z;
      const nx=clamp((out[A+3]*u+out[B+3]*v+out[C+3]*t)|0,0,255),ny=clamp((out[A+4]*u+out[B+4]*v+out[C+4]*t)|0,0,255);
      pixels[pos]=state.wire&&Math.min(u,v,t)<.036?0xffc6ad70:colors[ny*256+nx];
    }
   }
  }
  ctx.putImageData(frame,0,0);
 }
}
function gpu(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true});if(!gl)return null;
 const prog=gl.createProgram(),cache=new WeakMap(),tex={};
 function shader(type,code){const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(prog,sh)}
 shader(gl.VERTEX_SHADER,'#version 300 es\nlayout(location=0) in vec3 pos;layout(location=1) in vec3 nor;uniform mat3 orbit;uniform vec3 shift;uniform vec2 fit;uniform float grow;out vec3 normal;void main(){normal=orbit*nor;vec3 p=orbit*(pos*vec3(1.,grow,1.)+shift);gl_Position=vec4(p.xy*fit,-p.z*.095,1.);}');
 shader(gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;in vec3 normal;uniform sampler2D studio;uniform bool line;out vec4 color;void main(){vec3 n=normalize(normal);if(n.z<0.)n=-n;color=line?vec4(.78,.87,.93,1.):texture(studio,n.xy*.5+.5);}');
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
 const u={};for(let s of ['orbit','shift','fit','grow','line'])u[s]=gl.getUniformLocation(prog,s);
 const buffer=(type,data)=>{let b=gl.createBuffer();gl.bindBuffer(type,b);gl.bufferData(type,data,gl.STATIC_DRAW);return b};
 function material(mat){
  if(!tex[mat]){
   tex[mat]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex[mat]);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(lightMap(mat).buffer));
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  }else gl.bindTexture(gl.TEXTURE_2D,tex[mat]);
 }
 return (state,parts)=>{
   let w=canvas.width,h=canvas.height;gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
   for(const p of parts){
    let b=cache.get(p);if(!b){
     b={v:buffer(gl.ARRAY_BUFFER,p.verts),i:buffer(gl.ELEMENT_ARRAY_BUFFER,p.indices)};cache.set(p,b);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,b.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);
    for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,12*i)}
    let {rot,sc,dx,dy,dz,grow}=pose(state,p,w,h);
    gl.uniformMatrix3fv(u.orbit,false,rot);gl.uniform3f(u.shift,dx,dy,dz);gl.uniform2f(u.fit,2*sc/w,2*sc/h);gl.uniform1f(u.grow,grow);
    gl.uniform1i(u.line,0);material(state.wire?'ink':p.mat);
    const ty=p.indices instanceof Uint32Array?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;
    if(state.wire){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1)}
    gl.drawElements(gl.TRIANGLES,p.indices.length,ty,0);
    if(state.wire){
     gl.disable(gl.POLYGON_OFFSET_FILL);gl.uniform1i(u.line,1);
     if(!b.lines){let a=p.indices,L=new a.constructor(a.length*2);for(let i=0;i<a.length;i+=3)L.set([a[i],a[i+1],a[i+1],a[i+2],a[i+2],a[i]],2*i);b.lines=buffer(gl.ELEMENT_ARRAY_BUFFER,L)}
     gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.lines);gl.drawElements(gl.LINES,2*p.indices.length,ty,0);
    }
   }
 }
}
window.Engineering={presets,makeCPU,models,gpu,clamp,evParts};
})();
