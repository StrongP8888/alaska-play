import{O as e,i as t,j as n,m as r,o as i,s as a}from"./index-Bpl6LCxI.js";function o(t,n=2400){let o=new a,s=new i(new Float32Array(n*18),3).setUsage(r),c=new i(new Float32Array(n*18),3).setUsage(r);o.setAttribute(`position`,s),o.setAttribute(`stamp`,c);let l=t.shader(`
 in vec3 position,stamp;
 uniform mat4 viewMatrix,projectionMatrix;
 out vec3 detail;
 void main(){detail=stamp;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
 `,`
 in vec3 detail;
 out vec4 color;
 void main(){
   float x=detail.x,y=detail.y;
   float groove=abs(fract(4.*x)-.5);
   float tread=.6+.4*smoothstep(.06,.14,groove)*smoothstep(.07,.15,abs(fract(y*15.+abs(x-.5))-.5));
   float lip=smoothstep(.39,.48,abs(x-.5));
   color=vec4(mix(vec3(.037,.055,.078),vec3(.72,.81,.91)*ambient,lip),tread*detail.z);
 }`,{side:2,depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1.1,polygonOffsetUnits:-2});l.forceSinglePass=!0;let u=new e(o,l);u.frustumCulled=!1,u.userData.dynamic=!0,u.userData.noMirror=!0,t.scene.add(u);let d=0,f=[];function p(e,t,r,i,a,o){let l=f[e];if(o<.005){f[e]=void 0;return}if(!l){f[e]={x:t,y:r,z:i};return}let u=Math.hypot(t-l.x,i-l.z);if(!(u<.11)){if(u<3){let e=(l.z-i)*a*.5/u,f=(t-l.x)*a*.5/u,p=d*6;for(let n of[0,1,2,1,3,2]){let a=n%2,d=n>>1,m=2*a-1;s.setXYZ(p,(d?t:l.x)+m*e,(d?r:l.y)+.009,(d?i:l.z)+m*f),c.setXYZ(p++,a,d*u,o)}s.needsUpdate=c.needsUpdate=!0,d=(d+1)%n}l.x=t,l.y=r,l.z=i}}function m(){f.length=0,d=0,s.array.fill(0),s.needsUpdate=!0}return{stamp:p,reset:m}}function s(e,o=1400){let s=t(1734),c=new a,l=new i(new Float32Array(o*3),3).setUsage(r),u=new i(new Float32Array(o*4).fill(-99),4).setUsage(r);c.setAttribute(`position`,l),c.setAttribute(`speed`,u);let d=e.shader(`
  in vec3 position;
  in vec4 speed;
  uniform mat4 viewMatrix,projectionMatrix;
  uniform vec2 stepUV;
  out float a,lit;
  void main(){
    float t=clamp(time-speed.w,0.,1.1);
    vec3 p=position+speed.xyz*t;p.y-=4.91*t*t;
    vec4 h=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*h;
    lit=visibleAt(lightPos(p));
    gl_PointSize=clamp((.019+.058*t)*(.23+.62*hash(position.xz))/stepUV.y/max(.2,-h.z),1.,23.);
    a=.52*(1.-smoothstep(.12,.66,t));
  }`,`
  in float a,lit;out vec4 color;
  void main(){color=vec4(ambient*vec3(.72,.79,.96)+.21*direct*lit,a*(1.-smoothstep(.14,.5,length(gl_PointCoord-.5))));}`,{transparent:!0,depthWrite:!1}),f=new n(c,d);f.frustumCulled=!1,f.userData.dynamic=!0,f.userData.noMirror=!0,e.scene.add(f);let p=0;return(t,n,r,i,a,c,d)=>{for(let f=0;f<Math.floor(d+s());f++)l.setXYZ(p,t+.16*(s()-.5),n+.028,r+.16*(s()-.5)),u.setXYZW(p,i*(.32+s()*.86)+2.3*(s()-.5),a*(.23+s()),c*(.32+s()*.86)+2.3*(s()-.5),e.u.time.value),p=(p+1)%o;l.needsUpdate=u.needsUpdate=!0}}export{o as n,s as t};