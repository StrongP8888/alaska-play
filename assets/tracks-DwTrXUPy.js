import{B as e,I as t,_ as n,c as r,i,s as a}from"./index-8wNtVJsI.js";function o(e,i=2400){let o=new r,s=new a(new Float32Array(i*18),3).setUsage(n),c=new a(new Float32Array(i*18),3).setUsage(n);o.setAttribute(`position`,s),o.setAttribute(`stamp`,c);let l=e.shader(`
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
 }`,{side:2,depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1.1,polygonOffsetUnits:-2});l.forceSinglePass=!0;let u=new t(o,l);u.frustumCulled=!1,u.userData.dynamic=!0,u.userData.noMirror=!0,e.scene.add(u);let d=0,f=[];function p(e,t,n,r,a,o){let l=f[e];if(o<.005){f[e]=void 0;return}if(!l){f[e]={x:t,y:n,z:r};return}let u=Math.hypot(t-l.x,r-l.z);if(!(u<.11)){if(u<3){let e=(l.z-r)*a*.5/u,f=(t-l.x)*a*.5/u,p=d*6;for(let i of[0,1,2,1,3,2]){let a=i%2,d=i>>1,m=2*a-1;s.setXYZ(p,(d?t:l.x)+m*e,(d?n:l.y)+.009,(d?r:l.z)+m*f),c.setXYZ(p++,a,d*u,o)}s.needsUpdate=c.needsUpdate=!0,d=(d+1)%i}l.x=t,l.y=n,l.z=r}}function m(){f.length=0,d=0,s.array.fill(0),s.needsUpdate=!0}return{stamp:p,reset:m}}function s(t,o=1400){let s=i(1734),c=new r,l=new a(new Float32Array(o*3),3).setUsage(n),u=new a(new Float32Array(o*4).fill(-99),4).setUsage(n);c.setAttribute(`position`,l),c.setAttribute(`speed`,u);let d=t.shader(`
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
  void main(){color=vec4(ambient*vec3(.72,.79,.96)+.21*direct*lit,a*(1.-smoothstep(.14,.5,length(gl_PointCoord-.5))));}`,{transparent:!0,depthWrite:!1}),f=new e(c,d);f.frustumCulled=!1,f.userData.dynamic=!0,f.userData.noMirror=!0,t.scene.add(f);let p=0;return(e,n,r,i,a,c,d)=>{for(let f=0;f<Math.floor(d+s());f++)l.setXYZ(p,e+.16*(s()-.5),n+.028,r+.16*(s()-.5)),u.setXYZW(p,i*(.32+s()*.86)+2.3*(s()-.5),a*(.23+s()),c*(.32+s()*.86)+2.3*(s()-.5),t.u.time.value),p=(p+1)%o;l.needsUpdate=u.needsUpdate=!0}}export{o as n,s as t};