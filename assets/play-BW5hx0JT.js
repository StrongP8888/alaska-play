import{B as e,D as t,F as n,L as r,M as i,O as a,R as o,S as s,T as c,V as l,_ as u,a as d,d as f,f as p,g as m,h,i as g,j as _,l as v,n as y,o as b,s as ee,t as x,u as S,x as C,y as w}from"./index-Bpl6LCxI.js";import{t as T}from"./props-B8jSI_G9.js";import{n as E,t as te}from"./breath-BjttUUOp.js";import{t as ne}from"./floor-Bvpli49H.js";var{abs:D,max:O,min:k,sin:A,cos:j,exp:M,hypot:N,PI:P}=Math,F=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function re(e,t,n){let r=F((n-e)/(t-e));return r*r*(3-2*r)}var I=1/120,L=9.81,ie=-.48,R=-.55,z=-.8,ae=.101,oe=.61,se=.035,ce=10.4,le=new l(.37,.08,-13.39),B=new l(0,.16,-14),ue=new l(-.115,.01,-13.75),de=B.clone().sub(le).normalize(),fe=B.distanceTo(le),pe=16,me=22,he=e=>Array.from({length:e+1},()=>new l);function ge(){let e=he(pe),t=he(me),n=he(me),r=e[pe],i=ue.clone(),a=new l(1.7,-4.05,-15.1),o=new l,s=new l(-1,0,0),c=new l,u=new l,d=new l,f=new l,p=new l,m=new l,h=new l,g=new l,_=new l,v=new l,y=new l,b=new l,ee=new l,x=new l,S=new l,C=new l,w=0,T=0,E=0,te=0,ne=0,B=0,ge=0,_e=0,ve=0,V=0,H=0,ye=0,U=0,W=.324,G=0,K=0,be=0,xe=!0,q={stage:`walk`,progress:0,tension:0,depth:0,payout:W,elapsed:0,stageTime:0,rod:e,line:t,lure:i,fish:a,velocity:o,forward:s,roll:0,step:Q,reset:Se};function J(e){q.stage=e,q.stageTime=0,q.progress=0,T=0}function Se(e=!1){let t=q.stage===`broken`||q.stage===`lost`||q.stage===`caught`;w=E=te=ne=B=ge=_e=ve=V=H=ye=U=G=0,W=.324,xe=!0,q.elapsed=q.roll=q.tension=q.depth=0,q.payout=W,c.set(0,0,0),u.set(0,0,0),d.set(0,0,0),f.set(0,0,0),o.set(0,0,0),s.set(-1,0,0),a.set(1.7,-4.05,-15.1),i.copy(ue),J(t&&!e?`bait`:`walk`),Ce(),p.copy(r),Te()}function Ce(){p.copy(r),v.copy(f).addScaledVector(de,-f.dot(de)).multiplyScalar(.018),v.sub(u).multiplyScalar(841).addScaledVector(d,-44.08),d.addScaledVector(v,I),u.addScaledVector(d,I).clampLength(0,.245);let t=0;q.stage===`fight`&&(t=.088*A(k(P,q.stageTime*10))),q.stage===`caught`&&(t=.09*A(k(P,q.stageTime*8))),e[0].copy(le);for(let n=1;n<=pe;n++){let r=(n-.5)/pe;_.copy(de).addScaledVector(u,1.5*r*(2-r)/fe),_.y+=t/fe,e[n].copy(e[n-1]).addScaledVector(_.normalize(),fe/pe)}}function Y(e){if(m.copy(r),e.y<z){m.lerp(e,(z-r.y)/(e.y-r.y));let t=N(m.x,m.z+14);t>ae?(m.x*=ae/t,m.z=-14+(m.z+14)*ae/t):m.copy(r)}return K=r.distanceTo(m),be=m.distanceTo(e),h.subVectors(m,e).normalize(),K+be}function we(e,t,n){let i=Y(e)-W,a=b.subVectors(K>1e-5?m:e,r).normalize(),o=g.subVectors(r,p).dot(a)/I,s=-t.dot(h)-o+B,c=(n?54:31)/(.59+.087*W);G=i<=0?0:F(c*i+(n?2.1:.59)*s,0,24),f.copy(a).multiplyScalar(G),q.tension+=(G/ce-q.tension)*(1-M(-.15833333333333333))}function X(e,t){let n=N(e.x,e.z+14);n>t&&(e.x*=t/n,e.z=-14+(e.z+14)*t/n)}function Te(){let e=q.stage===`broken`?S:i,a=Y(e),o=O(W,a)/me,s=F((a-W+.044)/.078);t[0].copy(r),t[me].copy(e);for(let i=1;i<me;i++){let o=t[i],c=n[i],l=i/me*a;if(l<K?g.lerpVectors(r,m,l/K):g.lerpVectors(m,e,(l-K)/O(1e-6,be)),xe){o.copy(g),c.copy(g);continue}let u=o.y<R,d=b.subVectors(o,c).multiplyScalar(u?.898:.982);c.copy(o),o.add(d),o.y-=I*I*(u?1.45:L),u&&(o.x+=I*I*.13*A(q.elapsed*1.7+o.y*2.8)),o.lerp(g,s*.19)}xe=!1;for(let e=0;e<7;e++){for(let n=0;n<me;n++){let r=e%2?21-n:n,i=t[r],a=t[r+1];b.subVectors(a,i);let s=b.length();s<=o||(b.multiplyScalar((s-o)/s*(r===0||r===21?1:.5)),r!==0&&i.add(b),r!==21&&a.sub(b))}for(let e=1;e<me;e++){let n=t[e];n.y>=z&&n.y<=ie&&X(n,.175),q.stage===`caught`&&n.y<ie&&(n.y=-.479)}}}function Ee(){we(i,c,!1);let e=re(0,.048,R-i.y);v.copy(h).multiplyScalar(G),v.y-=se*L*(1-.23*e),v.addScaledVector(c,-(.014+e*(.058+.035*c.length()))),i.y>z&&(v.x-=i.x*1.3+c.x*.34,v.z-=(i.z+14)*1.3+c.z*.34),c.addScaledVector(v,I/se),i.addScaledVector(c,I),i.y<ie&&i.y>z&&X(i,.158),i.y<-7.84&&(i.y=-7.84,c.y=O(0,c.y))}function De(){let e=q.elapsed,t=q.stage===`wait`;if(t){let e=q.stageTime,t=(1.55*(1-re(0,2.9,e))+.21+.145*A(e*5.3))*(1-re(3.92,4.9,e));y.set(j(e*.94),.14+.11*A(3*e),A(e*.94)).multiplyScalar(t).add(i)}else y.set(1.84*j(.32*e),-4.47+.47*j(.6*e),-14+1.24*A(.32*e));let n=t?6.6:2.1;v.subVectors(y,a).multiplyScalar(n*n).addScaledVector(o,-1.83*n).clampLength(0,4.1),o.addScaledVector(v,I).clampLength(0,1.64),a.addScaledVector(o,I),t?y.subVectors(i,a):y.copy(o),y.lengthSq()>2e-4&&s.lerp(y.normalize(),1-M(-.07083333333333333)).normalize(),t&&q.stageTime>4.7&&a.distanceTo(i)<.044&&(i.copy(a),J(`bite`))}function Oe(){a.y>-.9600000000000001?(o.x*=.93,o.z*=.93,o.y-=I*(a.y>R?L:4.4),a.addScaledVector(o,I),X(a,.117)):(v.set(1.32,-.38,.44).sub(o).multiplyScalar(3.2),o.addScaledVector(v,I),a.addScaledVector(o,I),a.y<-7.73&&(a.y=-7.73,o.y=O(0,o.y))),s.lerp(y.copy(o).normalize(),1-M(-.05)).normalize()}function ke(){let e=i.y<R;c.y-=I*L*(e?.77:1),c.multiplyScalar(M(-.008333333333333333*(e?4.1:.34))),i.addScaledVector(c,I),i.y<ie&&i.y>z&&X(i,.158),i.y<-7.94&&(i.y=-7.94,c.set(0,0,0));let t=O(0,Y(S)-W);C.addScaledVector(h,I*t*460),C.y-=I*(S.y<R?1.5:L),C.multiplyScalar(M(-.03916666666666667)),S.addScaledVector(C,I),S.y<ie&&S.y>z&&X(S,.16999999999999998),q.tension*=M(-.14166666666666666)}function Ae(e,t){let n=q.stage===`bite`,r=re(-.29,.025,R-a.y);B+=((n?0:t?-.38:e?.392:0)-B)*(1-M(-.1)),W=F(W-B*I,.094,7.9),we(a,o,!0);let c=F(o.dot(h)*2.9+B*.79);ne+=(c-ne)*(1-M(-.02333333333333333)),ge+=I*(2.08+.52*ne+.43*A(.71*q.elapsed));let u=re(.38,.96,A(ge)+.32*A(3.3*ge))*(1-_e);_e=F(_e+I*(u*.062-.008),0,.78);let d=1.56+.7*A(ge*.76)+1.42*ne+u*3.56,p=re(.02,.76,z-a.y);v.copy(h).multiplyScalar(G-r*d),U+=I*(9+u*11+ne*4.5),v.x+=p*(4.55*j(.58*ge)+3.6*A(U)),v.z+=p*(3.67*A(ge*.67)+2.66*j(U*.86)),v.y-=oe*L*(1-.986*r),v.addScaledVector(o,-(.31+r*(13.5+9.6*o.length()))),o.addScaledVector(v,I/oe),a.addScaledVector(o,I);let m=N(a.x,a.z+14);a.y>z&&m>.117&&(a.y<-.788&&m>.13?(a.y=z,o.y=k(0,o.y)):(X(a,.117),b.set(a.x,0,a.z+14).normalize(),o.addScaledVector(b,-O(0,o.dot(b))))),a.y<-7.84&&(a.y=-7.84,o.y=O(0,o.y)),i.copy(a),y.set(.77*j(ge*.9)+.12*A(U),.26+.34*q.tension,.82*A(ge*.9)).normalize(),y.multiplyScalar(p),y.y+=1-p,s.lerp(y.normalize(),1-M(-.008333333333333333*(9+26*(1-p)))).normalize(),n?e&&q.stageTime>.1?(J(`fight`),B=0):q.stageTime>1.87&&je(!1):(te=O(0,te+I*(q.tension>1?1+8*(q.tension-1):-1.85)),E=O(0,E+I*(q.tension<.365?1:-.54)),te>.14?je(!0):E>2.14?je(!1):a.y>-.066&&m<.124&&(J(`caught`),ee.copy(a).addScaledVector(s,-.17),x.copy(o).addScaledVector(new l(.468,.945,.348),1/oe),V=P*.5,H=-4.72,ve=.62,ye=-1,B=0,f.set(0,0,0)))}function je(e){J(e?`broken`:`lost`),e&&(S.copy(i),C.copy(o),W=O(.06,W-.11)),c.copy(o),B=0,te=E=0,f.set(0,0,0)}function Z(){x.y-=L*I,ee.addScaledVector(x,I),V+=H*I;let e=-.434+.134*D(A(V));if(ee.y<e&&(ee.y=e,x.y<0&&(x.y=-.39*x.y,x.x*=.46,x.z*=.46,H=H*.38-6*V,x.y<.1&&(x.y=0)),q.stageTime-ye>.71&&q.stageTime<5.3&&D(x.y)<.22)){ye=q.stageTime;let e=M(-.34*q.stageTime);x.y+=1.34*e,x.x+=.23*e*A(U),x.z+=.16*e*j(U),H+=4.14*e*j(U),ve+=.29*A(U)}q.stageTime>.35&&(H+=(-62*V-8.5*H)*I),U+=I*10.6,q.roll=(P*.49+.19*A(U)*M(-q.stageTime*.4))*re(0,.45,q.stageTime),s.set(j(V)*j(ve),A(V),j(V)*A(ve)).normalize(),a.copy(ee).addScaledVector(s,.17),o.copy(x),i.copy(a),W=r.distanceTo(i)+.062,q.tension*=M(-.08333333333333333)}function Me(e,t,n){if(q.elapsed+=I,q.stageTime+=I,q.stage===`walk`&&t&&J(`drill`),Ce(),q.stage===`drill`||q.stage===`clear`||q.stage===`bait`||q.stage===`lower`){e&&(T+=I);let t={drill:6,clear:2,bait:2,lower:4}[q.stage];if(q.progress=F(T/t),q.stage===`lower`){let e=.324+4.79*q.progress;B=(W-e)/I,W=e,Ee()}T>=t-1e-7&&(J({drill:`clear`,clear:`bait`,bait:`lower`,lower:`wait`}[q.stage]),B=0),De()}else q.stage===`wait`?(Ee(),De()):q.stage===`bite`||q.stage===`fight`?Ae(e,n):q.stage===`caught`?Z():q.stage===`lost`?(Ee(),Oe()):q.stage===`broken`?(ke(),Oe()):De();Te(),q.depth=O(0,R-i.y),q.payout=W}function Q(e,t,n,r){for(w+=F(e,0,.25);w>=.008333333233333334;)Me(t,n,r),w-=I}return Se(),q}function _e(e){let t=e.stage===`fight`,n=e.stageTime,r=.575+.134*Math.sin(n*3.65)+.079*Math.sin(n*1.48),i=t&&e.depth>.24&&e.tension>.741;return{hold:(t?e.tension<(e.depth<.19?.77:r):[`drill`,`clear`,`bait`,`lower`].includes(e.stage)||e.stage===`bite`&&e.stageTime>.37)&&!i,release:i}}function ve(e){let n=new u;n.userData.dynamic=!0,n.position.set(0,-.48,-14),e.scene.add(n);let r=g(322),i=new p(.182,.18,1,92,1,!0),o=new a(i,e.shader(`
 in vec3 position;
 uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
 out vec3 P;
 void main(){vec4 q=modelMatrix*vec4(position,1.);P=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`
 in vec3 P;
 uniform sampler2DArray pigment;
 out vec4 color;
 void main(){
   vec2 d=P.xz+vec2(0.,14.);
   vec2 uv=vec2(atan(d.y,d.x)*.31831,P.y*2.);
   vec3 cl=texture(pigment,vec3(uv,3.)).rgb;
   float grain=fbm(vec2(33.*uv.x,25.*P.y));
   float line=pow(.5+.5*sin(544.*P.y+uv.x*12.56637+grain*4.),3.);
   float layer=smoothstep(.5,.86,noise(vec2(4.*uv.x,P.y*86.+grain)));
   float air=smoothstep(.78,.91,noise(uv*vec2(93.,29.)));
   float wet=1.-smoothstep(-.556,-.544,P.y);
   vec3 c=mix(vec3(.019,.077,.126),vec3(.38,.66,.78),smoothstep(-.81,-.45,P.y));
   c*=.41+.14*line+.51*cl+.39*grain+.23*layer-.19*wet;
   c+=vec3(.35,.47,.48)*air*(.83-.44*wet);
   color=vec4(c*ambient,1.);
 }`,{side:2}));n.add(o);let s=T(e,new S(.183,80).rotateX(-Math.PI/2),`snow`,0xa4c7d1);n.add(s);let c=new a(new S(.182,80).rotateX(-Math.PI/2),e.shader(`
 in vec3 position;uniform mat4 projectionMatrix,viewMatrix,modelMatrix;out vec3 P;
 void main(){vec4 p=modelMatrix*vec4(position,1.);P=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,`
 in vec3 P;out vec4 color;
 void main(){
   vec2 d=P.xz+vec2(0.,14.);
   float r=length(d),rim=smoothstep(.172,.181,r);
   vec2 radial=d/max(.001,r);
   vec2 small=vec2(noise(44.*d+time*.57),noise(57.*d.yx-time*.41))-.5;
   float waves=.063*cos(r*159.-time*5.+small.x*2.)+.041*sin(r*247.+time*4.);
   vec2 slope=small*.162+radial*(waves-.29*rim);
   vec3 V=normalize(eye-P);
   vec3 N=normalize(vec3(slope.x,1.,slope.y));
   vec3 R=reflect(-V,N);
   // The rim masks most of the grazing-angle sky and reflects the cut ice.
   float sky=1.-smoothstep(.15,.193,length(d+R.xz*.07/max(R.y,.025)));
   float f=.021+.979*pow(1.-sat(abs(dot(V,N))),5.);
   vec3 env=mix(vec3(.095,.24,.34),mist(R),sky)*ambient;
   float glint=pow(sat(dot(sun,R)),114.)*sky;
   float opacity=.19+.22*rim+.36*f;
   vec3 deep=vec3(.019,.119,.18)*ambient;
   color=vec4(deep+(env*(f+.076+.11*rim)+direct*glint*.33)/opacity,opacity);
 }`,{transparent:!0,depthWrite:!1,side:2}));c.position.y=-.07,c.renderOrder=3,n.add(c);let d=new w(1),f=new C(d,e.shader(`
 in vec3 position;in mat4 instanceMatrix;
 uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
 out vec3 P;flat out float clearIce;
 void main(){
   vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);
   P=q.xyz;clearIce=hash(vec2(float(gl_InstanceID),.41));
   gl_Position=projectionMatrix*viewMatrix*q;
 }`,`
 in vec3 P;flat in float clearIce;out vec4 color;
 void main(){
   vec3 N=normalize(cross(dFdx(P),dFdy(P)));
   vec3 V=normalize(eye-P),R=reflect(-V,N);
   vec3 c=mix(vec3(.29,.55,.64),vec3(.88,.96,1.),clearIce);
   float glitter=pow(sat(dot(R,sun)),60.)*visibleAt(lightPos(P));
   float edge=pow(1.-sat(dot(V,N)),3.);
   float contact=smoothstep(-.481,-.472,P.y);
   color=vec4(c*ambient*(.24+.31*sat(N.y)+.32*contact+.21*edge)
              +direct*(.1*sat(dot(N,sun))+.56*glitter),1.);
 }`),132);f.frustumCulled=!1,n.add(f);let m=new l,_=Array.from({length:132},(e,n)=>{let i=r()*6.283,a=.184+.105*r()**3,o=.005+r()**2*.019,s=new t().makeRotationFromEuler(new h(r()*3,r()*3,r()*3));s.premultiply(new t().makeScale(o*1.28,o*(.19+.47*r()),o*.73)),s.premultiply(new t().makeRotationY(4*i));let c=0;for(let e=0;e<d.attributes.position.count;e++)c=Math.max(c,-m.fromBufferAttribute(d.attributes.position,e).applyMatrix4(s).y);return{m:s,a:i,rad:a,i:n,size:o,y:c*.86}}),v=-1;return t=>{let r=t.stage===`walk`?0:t.stage===`drill`?t.progress:1;if(n.visible=r>0,e.u.cutDepth.value=r,!n.visible)return;o.position.y=-.165*r,o.scale.y=.33*r+.002,s.position.y=-.328*r,s.visible=r<.999,c.visible=r>=.999;let i=t.stage===`clear`?t.progress:t.stage===`drill`?0:1;if(v!==r+i){v=r+i,f.count=0;for(let{m:e,a:t,rad:n,i:a,size:o,y:s}of _){let c=r*1.2-a/138;if(c<=0)break;let l=Math.min(1,Math.max(0,c*7)),u=i*(a%3==0?.016:.21+o*3),d=n*l+u;e.setPosition(d*Math.sin(t)-u*.24,s+Math.sin(l*Math.PI)*(.032+o*5)+(a%3?.057*Math.sin(i*Math.PI):0),d*Math.cos(t)),f.setMatrixAt(f.count++,e)}f.instanceMatrix.needsUpdate=!0}}}var V=l,H=new V(0,1,0),ye=new V(1,0,0),{PI:U,cos:W,sin:G}=Math,K=2*U,be=e=>Math.min(1,Math.max(0,e)),xe=e=>{let t=be(e);return t*t*(3-2*t)},q=0x9a9e9f,J=0xcdd4d5,Se=0xbb874b,Ce=2500907,Y=2172209,we=2254173,X=2769744,Te=0xc05221,Ee=0x9d3122,De=0xe1f1fc,Oe=e=>new V(...e),ke=e=>{let n=e.clone().normalize();n.lengthSq()<.01&&n.copy(H);let r=ye.clone().addScaledVector(n,-n.x);return r.lengthSq()<.001&&r.set(0,0,1).addScaledVector(n,-n.z),r.normalize(),new i().setFromRotationMatrix(new t().makeBasis(r,n,r.clone().cross(n)))};function Ae(a){let c=new t,l=[];function u(e,t,n){e.getAttribute(`normal`)||e.computeVertexNormals(),l.push({g:e.applyMatrix4(c),c:new f(n),id:x.indexOf(t)})}function m(e,n,r){let i=c;c=i.clone().multiply(new t().makeRotationFromEuler(new h(...n,`YXZ`)).setPosition(...e)),r(),c=i}function g(e,t,n,r){u(new d(...t).translate(...e),n,r)}function _(e,t,r,i,a=10){u(new n(1,a,Math.ceil(a*.65)).scale(...t).translate(...e),r,i)}function y(e,t,n,r,i,a=n,o=12){let s=Oe(t).sub(Oe(e)),c=s.length();c<1e-7||u(new p(a,n,c,o).applyQuaternion(ke(s)).translate(...Oe(e).lerp(Oe(t),.5).toArray()),r,i)}function S(e,t,n,a,o,s=[U/2,0,0],c=24){u(new r(t,n,5,c).applyQuaternion(new i().setFromEuler(new h(...s))).translate(...e),a,o)}function C(e,t,n,r,i=14,a=6){u(new o(new v(e.map(Oe)),i,t,a),n,r)}function w(t,n,r,i,a=24){u(new s(t.map(t=>new e(...t)),a).translate(...n),r,i)}function E(){let e=l.reduce((e,{g:t})=>e+t.getAttribute(`position`).count,0),t=new Float32Array(3*e),n=new Float32Array(3*e),r=new Float32Array(4*e),i=[],o=0;for(let{g:e,c:a,id:s}of l){let c=e.getAttribute(`position`),l=e.getAttribute(`normal`);t.set(c.array,o*3),n.set(l.array,o*3);for(let e=0;e<c.count;e++)a.toArray(r,(e+o)*4),r[(e+o)*4+3]=s;for(let t=0;t<(e.index?.count??c.count);t++)i.push(o+(e.index?.getX(t)??t));o+=c.count}let s=new ee;s.setAttribute(`position`,new b(t,3)),s.setAttribute(`normal`,new b(n,3)),s.setIndex(i);let c=T(a,s,`iron`,q);return c.geometry.setAttribute(`dye`,new b(r,4)),l.length=0,c}return{add:u,box:g,orb:_,rod:y,loop:S,tube:C,form:w,local:m,finish:E}}function je(e){let{add:t,box:n,orb:r,rod:o,loop:s,tube:c,form:l,local:d,finish:f}=Ae(e),h=82,g=()=>(h=Math.imul(h,1664525)+0x3c6ef35f>>>0)/4294967296,_=new V(0,-.48,-14),v=new u;v.userData.dynamic=!0,e.scene.add(v),d([.724,0,-.348],[0,.46,0],()=>{l([[.001,.003],[.124,.003],[.13,.014],[.155,.306],[.153,.312],[.148,.306],[.124,.019],[.002,.017]],[0,0,0],`iron`,q,32);for(let e of[.018,.077,.257,.307])s([0,e,0],.129+e*.086,.004,`iron`,J);for(let e of[-1,1])n([.151*e,.255,0],[.011,.068,.043],`iron`,X),o([e*.147,.261,0],[e*.17,.261,0],.012,`iron`,J);c([[-.165,.261,0],[-.16,.327,.025],[-.122,.394,.048],[0,.436,.065],[.122,.394,.048],[.16,.327,.025],[.165,.261,0]],.003,`iron`,J,24),o([-.056,.429,.063],[.056,.429,.063],.012,`woodX`,8606520);for(let e=0;e<15;e++){let n=e*2.4,r=.129*g();t(new w(.024+g()*.017,0).translate(W(n)*r,.056+.051*g(),G(n)*r),`snow`,De)}o([-.27,.001,0],[-.27,.255,0],.046,`paint`,we,.046,24);for(let e of[.015,.217,.238])s([-.27,e,0],.046,.003,`iron`,q);o([-.27,.245,0],[-.27,.302,0],.048,`iron`,q,.04,24),o([-.27,.298,0],[-.27,.317,0],.04,`paint`,Y,.037,20)}),d([-.693,0,.019],[0,.389,0],()=>{n([0,.089,0],[.448,.172,.26],`paint`,we);for(let e of[-.173,.173])n([e,.012,0],[.051,.024,.281],`coal`,Y);for(let e of[-1,1])n([e*.217,.185,0],[.026,.056,.287],`paint`,3765100),n([0,.185,.132*e],[.45,.056,.018],`paint`,3765100),n([e*.135,.144,.144],[.04,.072,.021],`iron`,q),n([e*.135,.166,.159],[.03,.035,.008],`brass`,Se),o([e*.135,.149,.153],[e*.135,.149,.166],.004,`iron`,Ce);n([0,.173,0],[.408,.014,.247],`paint`,5721148);for(let e=-1;e<=1;e++)n([e*.103,.191,0],[.005,.038,.248],`paint`,0x9d917a);n([0,.19,.033],[.414,.031,.005],`paint`,9930866);for(let e=0;e<13;e++){let t=-.194+e*.032,i=-.064+g()*.022;o([t,.184,i-.046],[t+.013,.184,i+.054],.003,`woodZ`,0xd3b47b),r([t+.008,.191,i+.011],[.011,.01,.032],`paint`,[Te,0xf0c328,0xa73026][e%3],8),n([t+.007,.2,i+.008],[.018,.004,.007],`paint`,0xeee5d3)}for(let e=0;e<4;e++){let t=-.153+e*.102;o([t,.181,.075],[t,.206,.075],.037,`iron`,q,.037,16),o([t,.206,.075],[t,.211,.075],.038,`paint`,e%2?Ee:Se,.038,16)}d([0,.195,-.132],[-.246,0,0],()=>{n([0,.135,0],[.449,.268,.05],`paint`,we),n([0,.135,.026],[.404,.229,.009],`paint`,2508609);for(let e of[-1,1])n([e*.136,.225,.033],[.021,.051,.01],`brass`,Se);for(let e=0;e<6;e++)n([0,.05+e*.027,.035],[.361,.004,.007],`paint`,we);c([[-.067,.27,0],[-.066,.307,0],[0,.314,0],[.066,.307,0],[.067,.27,0]],.011,`coal`,Y)}),o([-.226,.199,-.129],[.226,.199,-.129],.008,`iron`,q)});let y=f();y.position.copy(_),e.scene.add(y);function b(e,n,r,i){let a=[],o=[];for(let t=0;t<=166;t++){let r=t/166,i=r*K*3.21,s=.022+.456*r;for(let t of[e,n])a.push(t*W(i),s+.012*t/.165,t*G(i));if(t<166){let e=t*2;o.push(e,e+2,e+1,e+1,e+2,e+3)}}let s=new ee().setAttribute(`position`,new m(a,3));s.setIndex(o),t(s,r,i)}b(.016,.153,`paint`,Te),b(.153,.165,`iron`,q),o([0,.001,0],[0,.543,0],.018,`paint`,0xa63f1e,.018,20),o([0,.487,0],[0,.551,0],.024,`iron`,q),o([0,-.021,0],[0,.031,0],.002,`iron`,Ce,.022);for(let e of[-1,1]){n([.085*e,.018,.011*e],[.15,.018,.041],`iron`,Ce),n([.087*e,.008,.032*e],[.154,.008,.022],`iron`,J);for(let t of[.068,.127])o([t*e,.018,.018*e],[t*e,.032,.018*e],.008,`iron`,q,.007,6)}c([[0,.537,0],[.025,.562,0],[.155,.565,0],[.204,.591,0],[.204,.748,0],[.177,.771,0],[.042,.776,0],[0,.804,0],[0,.887,0]],.012,`iron`,J,40,10);for(let[e,t]of[[.204,.664],[0,.84]]){o([e,t-.066,0],[e,t+.066,0],.021,`coal`,Ce,.021,18);for(let n=0;n<13;n++)s([e,t-.055+n*.009,0],.021,.0017,`coal`,Y,[U/2,0,0],12);for(let n of[-1,1])s([e,t+.064*n,0],.021,.004,`paint`,Te)}for(let e=0;e<24;e++){let e=g(),t=e*K*3.21,n=.048+.095*g();r([n*W(t),.022+.456*e+.012*n/.165,n*G(t)],[.007,.002,.003],`iron`,q,5)}let x=f();s([0,0,0],.122,.004,`iron`,J);for(let e=-7;e<=7;e++){let t=e*.015,n=Math.sqrt(.122**2-t*t);for(let e=0;e<2;e++){let r=n=>[e?t:n,-.046*(1-(t*t+n*n)/.122**2),e?n:t];c([r(-n),r(-n*.5),r(0),r(n*.5),r(n)],98e-5,`iron`,q,8,3)}}c([[.113,0,0],[.158,.021,0],[.214,.172,0],[.246,.302,0]],.009,`iron`,J),o([.214,.169,0],[.258,.368,0],.019,`woodY`,9788727),o([.214,.169,0],[.223,.204,0],.02,`brass`,Se);let S=f();o([0,-.191,0],[0,.118,0],.019,`woodY`,0xa57b4e,.015,20);for(let e of[-.173,-.071,.079,.108])s([0,e,0],.018,.003,`iron`,q);for(let e=0;e<12;e++)s([0,-.169+e*.008,0],.0188,.0012,`woodY`,7951159,[U/2,0,0],14);o([0,-.192,0],[0,-.172,0],.021,`coal`,Y),o([0,.094,0],[0,.071,-.064],.009,`iron`,q,.013),r([0,.054,-.087],[.037,.047,.035],`paint`,3428953),o([0,.083,-.087],[0,.138,-.087],.032,`iron`,Ce,.037,18),o([0,.139,-.087],[0,.184,-.087],.031,`rope`,9149045,.027,24);for(let e=0;e<8;e++)s([0,.142+e*.005,-.087],.031-e*46e-5,.0012,`rope`,0xaec6ad,[U/2,0,0],18);for(let e of[.136,.183])s([0,e,-.087],.033,.004,`brass`,Se);c([[-.032,.105,-.087],[-.047,.173,-.086],[-.018,.193,-.051],[.032,.187,-.061],[.04,.107,-.087]],.003,`iron`,J),o([-.057,.053,-.087],[.038,.053,-.087],.016,`iron`,q);let C=f();o([-.06,0,0],[-.092,.072,0],.007,`iron`,J),o([-.092,.072,0],[-.169,.072,0],.012,`coal`,Y,.014,15),s([-.167,.072,0],.014,.003,`brass`,Se,[0,U/2,0]);let T=f(),te=.75,ne=e=>.0068-.0054*e;for(let e=0;e<40;e++){let t=e/40,n=(e+1)/40;o([0,t*te,0],[0,n*te,0],ne(t),`paint`,e>36?Te:X,ne(n),8)}let D=[0,.18,-.06];for(let e of[.287,.457,.641,.8,.917,.994]){let t=e*te,n=.017-.012*e,r=[0,t,-n*1.63];s(r,n,.0011,`iron`,q,[U/2,0,0],11),o([0,t-.021,0],[0,t,-n*.81],.0012,`iron`,q),o([0,t-.031,0],[0,t-.016,0],ne(e)+.001,`paint`,Te),o(D,r,84e-5,`rope`,0xc1ccc1,84e-5,4),D=r}let O=f();function k(e,t){e.frustumCulled=!1;let n=e.geometry,r=n.getAttribute(`position`),a=n.getAttribute(`normal`),o=r.clone(),s=a.clone(),c=new i,l=new V,u=new V,d=[];return n=>{if(n.length<2){e.visible=!1;return}let i=n.length-1;for(let e=0;e<=i;e++)d[e]=ke(l.subVectors(n[Math.min(i,e+1)],n[Math.max(0,e-1)]));for(let e=0;e<r.count;e++){let f=be(o.getY(e)/t)*i,p=Math.min(Math.floor(f),i-1),m=f-p;c.slerpQuaternions(d[p],d[p+1],m),u.lerpVectors(n[p],n[p+1],m),l.set(o.getX(e),0,o.getZ(e)).applyQuaternion(c).add(u),r.setXYZ(e,l.x,l.y,l.z),l.fromBufferAttribute(s,e).applyQuaternion(c),a.setXYZ(e,l.x,l.y,l.z)}r.needsUpdate=a.needsUpdate=!0}}let A=k(O,te);t(new p(.00117,.00117,1,5,128,!0).translate(0,.5,0),`rope`,0xa1b6aa);let j=f(),M=k(j,1);s([0,0,0],.004,.0011,`iron`,q,[0,0,0],12),c([[0,0,0],[0,-.032,0],[.004,-.045,0],[.016,-.042,0],[.017,-.031,0]],.0015,`iron`,J),r([0,-.009,0],[.0067,.008,.0067],`paint`,Te);let N=f();c([[.017,-.033,0],[.014,-.026,.007],[.003,-.03,.004],[.005,-.041,-.001],[.029,-.046,.003],[.032,-.059,.011]],.005,`paint`,0xcc714d,15);let P=f();function F(e){let n=E(t,e,`fishing`,e>0?18:13),r=f(),i=r.geometry;E(t,e,`fishing`,22);let a=f().geometry,o=new V,s=new V,u=[[.059,0,Y],[.07,.014,Y],[.07,.032,Y],[.067,.038,X],[.074,.049,X],[.074,.066,Y],[.069,.074,Y],[.071,.094,Y],[.071,.109,X],[.078,.123,X],[.081,.144,X],[.074,.168,X],[.079,.182,X],[.083,.219,X],[.088,.244,X],[.086,.268,X],[.079,.284,2570045],[.082,.293,0xd08129],[.084,.312,2570045],[.082,.319,X],[.09,.342,X],[.091,.361,X],[.087,.386,X],[.09,.436,X],[.094,.465,X],[.099,.513,X],[.094,.541,X],[.091,.557,X],[.101,.587,X],[.104,.61,X],[.099,.654,X],[.095,.673,X],[.101,.691,X],[.108,.737,X],[.107,.77,X],[.099,.799,X],[.104,.82,X],[.11,.855,X],[.116,1,X]];for(let e=0,t=1;t<u.length;t++)t<u.length-1&&u[t][2]===u[e][2]||(l(u.slice(e,t+1).map(([e,t])=>[e,t]),[0,0,0],`cloth`,u[e][2],32),e=t);for(let e of[U/4,U*1.25]){let t=u.slice(8).map(([t,n])=>[t*W(e),n,t*G(e)]);c(t,.0021,`cloth`,1649714,t.length*2,6)}let d=f(),p=d.geometry.getAttribute(`position`);for(let t=0;t<p.count;t++){let n=p.getX(t),r=p.getY(t),i=p.getZ(t),a=Math.atan2(i,n),o=xe((r-.036)/.116),s=1+.03*W(6*a-e*r*4)+o*(.044*G(35*r+3*a)+.037*W(5*a-r*18)),c=.029*G(2*a+12*r)+e*.019*W(a+6*r);p.setXYZ(t,n*s,r+c*o*G(U*r),i*s)}return d.geometry.computeVertexNormals(),v.add(r,d),(t,c,l=!1)=>{r.visible=d.visible=!!t,t&&(r.geometry=l?a:i,r.position.copy(t),c?r.quaternion.copy(c):r.quaternion.identity(),o.copy(n).applyQuaternion(r.quaternion).add(t),s.set(e*.437,.092,-13.16).sub(o),d.position.copy(o),d.scale.set(.803,s.length(),.803),d.quaternion.copy(ke(s)))}}let re=F(-1),I=F(1);v.add(x,S,C,O,T,j,N,P),y.userData.dynamic=!1,e.focus.copy(_);let L=e.shader(`in vec3 position; uniform mat4 projectionMatrix,viewMatrix,modelMatrix; void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,`out vec4 c;void main(){c=vec4(1.);}`,{side:2,colorWrite:!1}),ie=v.children.map(t=>{let n=new a(t.geometry,L);return n.frustumCulled=n.matrixAutoUpdate=!1,e.cast.add(n),{child:t,caster:n}}),R=0,z=0,ae=(e,t)=>Oe(t).applyQuaternion(e.quaternion).add(e.position);return e=>{let{stage:t,stageTime:n,elapsed:r,progress:a}=e,o=be(a);v.visible=t!==`caught`||n<.43;let s=t===`drill`,c=t===`clear`,l=!s&&!c&&t!==`walk`;if(x.visible=s,S.visible=c,C.visible=O.visible=T.visible=l&&e.rod.length>1,j.visible=l&&e.line.length>1,N.visible=j.visible&&t!==`broken`,P.visible=N.visible&&t!==`lost`&&t!==`caught`,re(),I(),s)x.position.copy(_),x.position.y+=.006-o*.32,x.rotation.y=-o*K*7.3,re(ae(x,[0,.84,0]),new i().setFromAxisAngle(H,-.67),!0),I(ae(x,[.204,.664,0]),new i().setFromAxisAngle(H,.61-.33*W(x.rotation.y)),!0);else if(c){let e=o*3,t=e-Math.floor(e),n=Math.sin(U*t)**4;S.position.copy(_).add(new V(.243*n,-.055+.221*n,.049*G(K*t))),S.rotation.set(.13*W(K*t),.19*G(K*t),-.28*n),I(ae(S,[.24186,.295,0]),S.quaternion.clone().multiply(ke(new V(.044,.199,0))))}if(C.visible){C.position.copy(e.rod[0]),C.quaternion.copy(ke(new V().subVectors(e.rod[1],e.rod[0]))),A(e.rod),I(ae(C,[0,-.025,0]),C.quaternion.clone().multiply(new i().setFromAxisAngle(H,.84)));let n=e.line.reduce((t,n,r)=>t+(r?n.distanceTo(e.line[r-1]):0),0);if(z>0&&Math.abs(n-z)<.2&&(R+=(z-n)/.19),z=n,T.position.copy(ae(C,[0,.053,-.087])),T.quaternion.copy(C.quaternion).multiply(new i().setFromAxisAngle(ye,K*R)),t===`lower`||t===`fight`||t===`bite`){let e=C.quaternion.clone().multiply(new i().setFromAxisAngle(new V(0,0,1),-U/2)).multiply(new i().setFromAxisAngle(H,.54));re(ae(T,[-.147,.072,0]),e)}}if(j.visible&&M(e.line),N.visible&&(N.position.copy(e.lure),N.rotation.y=.18*G(2*r),P.position.copy(N.position),P.quaternion.copy(N.quaternion),t===`bait`)){let t=xe(o/.82),r=new V(-.438,-.155,-13.911);P.position.lerpVectors(r,e.lure,t),re(P.position.clone().add(new V(-.026,-.047,.003+.107*xe((o-.86)/.14))),new i().setFromAxisAngle(new V(0,0,1),-.47+.06*W(5*n)))}for(let{child:e,caster:t}of ie)t.visible=e.visible&&v.visible,t.visible&&(t.geometry=e.geometry,e.updateMatrix(),t.matrix.copy(e.matrix),t.matrixWorldNeedsUpdate=!0)}}var Z=l,{PI:Me,sin:Q,cos:$,hypot:Ne,abs:Pe,pow:Fe,exp:Ie,min:Le,max:Re,floor:ze}=Math,Be=2*Me,Ve=(e,t,n)=>e+(t-e)*n,He=(e,t=0,n=1)=>Le(n,Re(t,e)),Ue=(e,t,n)=>{let r=He((n-e)/(t-e));return r*r*(3-2*r)},We=class{xyz=[];data=[];index=[];pt(e,t,n,r,i,a){this.xyz.push(e,t,n),this.data.push(r,i,a)}grid(e,t,n,r=!1){let i=this.xyz.length/3,a=t+ +!r;for(let r=0;r<=e;r++)for(let o=0;o<a;o++){if(n(r/e,o/t),!r||o>=t)continue;let s=i+(r-1)*a+o,c=i+(r-1)*a+(o+1)%a;this.index.push(s,s+a,c+a,s,c+a,c)}}geometry(){let e=new ee;return e.setAttribute(`position`,new m(this.xyz,3)),e.setAttribute(`detail`,new m(this.data,3)),e.setIndex(this.index),e.computeVertexNormals(),e}};function Ge(){let e=new We,t=[[0,1,-2,2],[4,4,-6,7],[10,8,-11,12],[21,15,-16,18],[34,22,-22,23],[53,30,-28,29],[69,33,-35,33],[94,40,-42,40],[122,45,-47,47],[153,46,-48,50],[185,42,-45,45],[216,34,-37,36],[244,25,-26,24],[266,18,-16,15],[283,15,-12,10],[298,14,-11,8],[310,10,-8,5],[317,3,-2,1]];e.grid((t.length-1)*3,36,(n,r)=>{let i=n*(t.length-1),a=Le(t.length-2,ze(i)),o=i-a,[s,c,l,u]=t[a].map((e,n)=>{let r=t[a+1][n],i=t[Re(0,a-1)][n],s=t[Le(t.length-1,a+2)][n];return e+.5*o*(r-i+o*(2*i-5*e+4*r-s+o*(3*(e-r)+s-i)))}),d=$(r*Be),f=Q(r*Be),p=Ie(-Fe((s-59)/6,2))*(1-d*d)*1.9;e.pt(-.001*s,.001*Ve(l,c,.5+.5*d),.001*f*(u+p)*(1+d*.045),0,s*.001,d)},!0);function n(t,n,r,i,a,o,s){e.grid(10,18,(c,l)=>{let u=Me*(.001+.998*c),d=l*Be;e.pt(t+i*$(u),n+a*Q(u)*$(d),r+o*Q(u)*Q(d),s,c,l)},!0)}n(-.013,-.0055,0,.014,.0048,.0114,5);for(let t of[-1,1]){n(-.033,.009,t*.0217,.009,.0088,.0038,1),n(-.032,.009,t*.0239,.0073,.0074,.003,2),n(-.031,.009,t*.0253,.0052,.0051,.0024,3),n(-.029,.0115,t*.0274,.0012,.0012,56e-5,4),n(-.014,.004,t*.013,.0017,.001,.0012,1);for(let n of[!1,!0])e.grid(7,26,(r,i)=>{let a=Q(i*Me),o=(n?170:68)+(n?17:14)*i+(n?44:51)*r*(1.1-.53*i),s=(n?-31:-13)-r*(n?37:34)*(1-.69*i)+3*a,c=t*((n?28:27)+r*(n?19:31)*(1-.27*i)+2*Q(i*Me*11)*r);e.pt(-o*.001,s*.001,c*.001,6,r,i)})}for(let[t,n,r,i,a,o]of[[118,57,39,44,13,7],[247,20,21,12,10,8],[219,34,-29,-29,12,6]])e.grid(6,34,(s,c)=>{let l=o===8?Q(c*Me):(.99-.59*c)*Ue(0,.11,c)*(1-.39*Q(Me*c)),u=t+n*c+s*(a+13*c)+.69*Q(c*38)*s;e.pt(-u*.001,(r+i*s*l-(o===7?3:0)*c)*.001,.001*s*Q(c*49),o,s,c)});return e.grid(9,40,(t,n)=>{let r=2*n-1,i=Pe(r),a=Ve(295+7*i,334+28*Fe(i,1.43)-3*Fe(i,18),t),o=r*Ve(10.5,43+3*(1-i),t)+2;e.pt(-a*.001,o*.001,.0015*Q(n*58)*t,9,t,n)}),e.geometry()}var Ke=`
uniform float aperture,clockLake,mirrorPass;
const vec3 hole=vec3(0.,-.55,-14.);
float skylight(vec3 w){
 float h=max(0.,hole.y-w.y);
 vec2 q=w.xz-hole.xz;
 float radius=.154+.19*h;
 float diffuse=exp(-dot(q,q)/(radius*radius));
 vec3 incoming=refract(-sun,vec3(0,1,0),.75);
 vec2 sunray=q-incoming.xz*(h/max(.35,-incoming.y));
 float sunwidth=.128+.047*h;
 float shaft=exp(-dot(sunray,sunray)/(sunwidth*sunwidth));
 return aperture*(diffuse*.88+shaft*.41)*exp(-h*.26);
}
vec3 skyFill(vec3 p){
 float depth=max(0.,-.55-p.y);
 float crack=fbm(p.xz*.79+sin(clockLake*.18+p.z)*.033);
 float cloud=1.-smoothstep(.028,.105,abs(crack-.52));
 vec3 col=vec3(.36,.60,.72)*exp(-vec3(.33,.18,.13)*depth)*(.7+.29*cloud);
 return (col+vec3(.95,1.26,1.39)*skylight(p))*ambient;
}
`,qe=`
in vec3 position,normal,detail;
in mat4 instanceMatrix;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec3 spine[13];
uniform float clockLake,jaw,landed;
out vec3 w,n,rest,d;
flat out int member;
void main(){
 vec3 p=position,N=normal;
 member=gl_InstanceID;
 float r=clamp(-p.x/.36,0.,1.);
 if(detail.x==5.)p.y-=jaw*.004*(1.-min(1.,-p.x/.031));
 if(detail.x==6.)p.z+=sign(p.z)*.0032*sin(8.*clockLake+detail.z)*detail.y;
 if(member==0){
   int k=min(11,int(r*12.));
   vec3 f=mix(spine[k],spine[k+1],r*12.-float(k));
   float c=cos(f.z),s=sin(f.z);
   p.xz=f.xy+vec2(s,c)*p.z;
   N.xz=mat2(c,-s,s,c)*N.xz;
 }else{
   float phase=8.9*clockLake+float(member)*3.23;
   p.z+=.033*r*r*sin(phase-5.*r);
 }
 vec4 world=instanceMatrix*vec4(p,1.);
 n=mat3(instanceMatrix)*N;
 // The flexible fin rays bend on contact before the body touches the ice.
 if(landed>.5&&member==0&&detail.x>=6.){
   float gap=world.y+.4795;
   float bend=.5*(sqrt(gap*gap+.000009)-gap);
   world.y+=bend;
   n=mix(n,vec3(0.,sign(n.y),0.),.76*smoothstep(.0,.006,bend));
 }
 w=world.xyz;rest=position;d=detail;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,Je=Ke+`
in vec3 w,n,rest,d;
flat in int member;
uniform sampler3D probes;
out vec4 color;
float spot(vec2 q){
 vec2 cell=floor(q);
 vec2 center=vec2(hash(cell),hash(cell+1.43))*.52+.24;
 float size=.103+.081*hash(cell+2.61);
 return (1.-smoothstep(size-.021,size+.047,length(fract(q)-center)))*step(.23,hash(cell+6.6));
}
void main(){
 if(mirrorPass>.5&&w.y<-.48)discard;
 vec3 N=normalize(n),V=normalize(eye-w);
 if(dot(N,V)<0.)N=-N;
 vec3 base;
 float rough=.35,glint=.045;
 int id=int(d.x+.5);
 float depth=max(0.,-.55-w.y);
 float up=sat(dot(N,vec3(0,1,0)));
 if(id==0){
   float x=d.y,h=d.z;
   vec2 q=vec2(x,rest.y);
   float hue=fbm(q*vec2(41.,68.));
   vec3 olive=mix(vec3(.022,.058,.056),vec3(.113,.179,.126),hue);
   vec3 flank=mix(vec3(.24,.31,.29),vec3(.54,.55,.42),hue);
   base=mix(flank,olive,smoothstep(-.12,.86,h));
   base=mix(base,vec3(.61,.154,.046),smoothstep(.10,.72,-h)*smoothstep(.038,.098,x));
   base=mix(base,vec3(.78,.64,.44),smoothstep(.68,.97,-h));
   float lateral=abs(rest.y-.002-.002*sin(x*41.));
   float silver=exp(-sq(2.82*(h+.026)))*smoothstep(.047,.1,x);
   float shift=.5+.5*cos(13.*dot(V,N)+3.*hue);
   base+=silver*mix(vec3(.067,.13,.185),vec3(.18,.17,.08),shift);
   float freckle=spot((q+vec2(.003,.04))*vec2(46.,58.))*smoothstep(.055,.076,x)*smoothstep(.06,.17,1.-abs(h));
   base=mix(base,vec3(.97,.46,.24)+.13*vec3(hue),freckle*.94);
   vec2 sc=q*vec2(328.,402.);
   // Measure the pixel footprint before the half-row offset. The offset
   // creates a discontinuous derivative and would suppress alternate rows.
   vec2 footprint=fwidth(sc);
   float scales=(1.-smoothstep(.26,.88,max(footprint.x,footprint.y)))*smoothstep(.045,.076,x);
   sc.x+=.5*mod(floor(sc.y),2.);
   vec2 shell=fract(sc)-.5;
   float rim=1.-smoothstep(.0,.10,abs(length(shell*vec2(.83,1.))-.46));
   float flash=hash(floor(sc));
   base*=1.+scales*(.3*flash-.29*rim);
   // The two rest-coordinate gradients give the scale tilt in the fish's
   // deformed frame, including when the catch rolls onto its side.
   vec3 a=cross(dFdy(w),N),b=cross(N,dFdx(w));
   float det=dot(a,dFdx(w));
   vec2 slope=vec2(shell.x,.6*shell.y);
   vec3 grad=a*dot(slope,dFdx(q))+b*dot(slope,dFdy(q));
   N=normalize(N+scales*grad*(.17+.15*flash)*sign(det)/max(1.e-10,abs(det)));
   base*=.61+.39*smoothstep(.00024,.0012,lateral);
   base+=vec3(.12,.16,.18)*silver*exp(-sq((lateral-.0015)*810.));
   float gill=abs(x-.063+21.*sq(rest.y+.002)+.19*rest.y);
   base*=.29+.71*smoothstep(.0004,.00175,gill);
   base+=vec3(.22,.15,.055)*exp(-sq((gill-.003)*390.));
   float mouth=abs(rest.y+.002+x*.14-sq(x)*2.7);
   base*=1.-.94*(1.-smoothstep(.00036,.0015,mouth))*(1.-smoothstep(.023,.035,x));
   rough=.238-.052*silver;glint=.151+.123*silver+.23*flash*scales;
 }else if(id==1||id==3){base=vec3(.004,.007,.008);rough=.08;glint=.27;}
 else if(id==2){base=vec3(.71,.36,.062)*(.52+.58*noise(rest.xy*1447.));rough=.17;}
 else if(id==4){base=vec3(1.35,1.43,1.61);rough=.08;}
 else if(id==5){base=vec3(.57,.37,.21);}
 else{
   float ray=d.z*(id==9?20.:id==7?15.:11.);
   float line=pow(abs(cos(ray*3.14159)),6.);
   line=mix(line,.31,smoothstep(.15,.57,fwidth(ray)));
   base=id==6?vec3(.68,.122,.048):vec3(.19,.117,.067);
   base*=.79+.39*line+.18*noise(d.yz*55.);
   base*=1.-.69*(1.-smoothstep(.083,.17,d.z));
   if(id==6)base=mix(base,vec3(.94,.88,.75),1.-smoothstep(.055,.094,d.z));
   base=mix(base,vec3(.62,.55,.417),.32*smoothstep(.87,.994,d.y));
   rough=.38;
 }
 vec3 L=normalize(vec3(-.28,1.,.32));
 // Sample the air column above the ice, then absorb by water depth.
 vec3 surface=w+N*.095;
 surface.y=max(surface.y,-.27);
 vec3 irradiance=texture(probes,clamp(cabinProbeUV(surface),0.,1.)).rgb;
 vec3 transmitted=irradiance*vec3(.77,.99,1.1)*exp(-vec3(.33,.18,.13)*max(0.,-.55-w.y));
 vec3 light=skyFill(w)*.62+(.38*transmitted+vec3(.36,.48,.53)*skylight(w))*ambient;
 if(w.y>-.56){
   light=irradiance*ambient
         +direct*visibleAt(lightPos(w+N*.01))*sat(dot(N,sun));
   L=sun;
 }
 vec3 reflection=reflect(-V,N);
 float sheen=pow(sat(reflection.y),3.);
 float p=pow(sat(dot(N,normalize(V+L))),1.6/sq(rough));
 float fres=pow(1.-sat(dot(N,V)),3.);
 vec3 lit=base*light*(.41+.86*up)+light*(sheen*.095+glint*p*4.+.15*fres);
 lit+=vec3(.09,.17,.19)*sheen*ambient;
 if(id==0)lit+=vec3(.19,.29,.36)*smoothstep(-.32,.23,reflection.y)*(.26+.84*fres)*ambient;
 if(member>0)lit*=vec3(.34,.52,.6);
 color=vec4(lit,1.);
}`;function Ye(){let e=new We,t=785361,n=(e=0,n=1)=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0,Ve(e,n,t/4294967296));function r(e,t){let n=Re(Pe(e)/20,Pe(t+22.5)/17.5);return-8.17+.19*Q(e*1.71+t*.4)*$(t*1.65)+.12*$(t*2.1-e*.86)+.039*$(8*e+1.6*t)+.044*Q(5*t-e*.68)+7.3*Ue(.72,1,n)}e.grid(145,129,(t,n)=>{let i=-20+40*t,a=-5-35*n;e.pt(i,r(i,a),a,0,i,a)});for(let t=0;t<1320;t++){let i=t<820,a=i?n(-5,5):n(-14,14),o=i?n(-20,-10):n(-34,-11),s=n(.026,.08)+Fe(n(),5)*.31,c=n(0,Be),l=$(c),u=Q(c),d=r(a,o)-s*.083,f=n(.44,.99),p=n(.39,.88),m=n();e.grid(4,7,(t,r)=>{let i=.007+t*(Me-.014),c=r*Be,h=s*n(.82,1.13),g=$(i)*h,_=f*Q(c)*Q(i)*h;e.pt(a+l*g-u*_,d+p*Q(i)*$(c)*h,o+u*g+l*_,1,m,Pe($(c)))},!0)}function i(t,r,a,o){let s=r.clone().sub(t).normalize(),c=new Z(0,1,.055).cross(s).normalize(),l=s.clone().cross(c),u=n(.3,1.1);if(e.grid(6,o?5:12,(n,i)=>{let o=t.clone().lerp(r,n),s=i*Be,u=a*(1-.78*n)*(.88+.12*Q(5*s+n));o.addScaledVector(c,u*$(s)).addScaledVector(l,u*Q(s)),o.y+=Q(n*Me)*a*.87,e.pt(o.x,o.y,o.z,2,n,i)},!0),!(o>=2))for(let e=0;e<(o?3:9);e++){let e=n(.15,.97),l=t.clone().lerp(r,e);l.y+=Q(e*Me)*a*.87;let d=l.clone().addScaledVector(c,n(-1,1)*a*7).addScaledVector(s,a*n(.7,4.9));d.y+=a*n(2,8)*u,i(l,d,a*n(.16,.32),o+1)}}i(new Z(-4.71,-7.96,-17.4),new Z(2.15,-7.75,-15.1),.196,0),i(new Z(3.2,-7.88,-11.75),new Z(5.49,-7.42,-20.6),.149,0),i(new Z(-5.1,-7.96,-11.5),new Z(-3.81,-6.92,-13.9),.096,0);for(let t=0;t<111;t++){let t=n(-8,8),i=n(-23,-10),a=n(.19,.91);for(let o=0;o<17;o++){let o=t+n(-.29,.29),s=i+n(-.29,.29),c=r(o,s)-.106,l=n(0,Be),u=n(.01,.029),d=a*n(.57,1.33),f=n(.11,.5);e.grid(6,1,(t,n)=>{let r=u*(2*n-1)*(1-.94*Fe(t,3)),i=t*t*f+.025*Q(t*10)*t;e.pt(o+r*$(l+t)+i*Q(l),c+t*d,s+r*Q(l+t)-i*$(l),3,t,a)})}}return e.geometry()}var Xe=`
in vec3 position,normal,detail;
out vec3 w,n,d;
uniform float clockLake;
uniform mat4 viewMatrix,projectionMatrix;
void main(){
 w=position;n=normal;d=detail;
 if(detail.x>2.5)w.x+=.092*detail.y*detail.y*sin(clockLake*.89+position.x*.89+position.z);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,Ze=Ke+`
in vec3 w,n,d;
out vec4 color;
void main(){
 if(mirrorPass>.5)discard;
 vec3 N=normalize(n);
 if(!gl_FrontFacing)N=-N;
 vec3 gravel=mix(vec3(.104,.088,.055),vec3(.31,.277,.181),fbm(w.xz*3.1));
 float grain=noise(w.xz*167.);
 vec3 albedo=gravel*(.53+.82*grain);
 if(d.x>.5&&d.x<1.5)albedo=mix(vec3(.052,.055,.049),vec3(.33,.29,.23),d.y)*(.62+.61*grain);
 if(d.x>1.5&&d.x<2.5){
   float rings=noise(d.yz*vec2(7.,116.));
   albedo=vec3(.115,.064,.035)*(.35+1.35*rings+.41*grain);
 }
 if(d.x>2.5)albedo=mix(vec3(.019,.032,.017),vec3(.191,.194,.051)*d.z,d.y);
 float ao=d.x>2.5?.25+.75*d.y:.55+.45*N.y;
 vec3 c=albedo*skyFill(w)*ao;
 c+=vec3(.002,.012,.015)*ambient;
 color=vec4(c,1.);
}`,Qe=`
in vec3 position;
uniform mat4 viewMatrix,projectionMatrix;
out vec3 boundary;
void main(){boundary=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,$e=Ke+`
in vec3 boundary;
out vec4 color;
void main(){
 if(mirrorPass>.5||aperture<.001)discard;
 vec3 ray=normalize(boundary-eye);
 vec3 axis=vec3(0,-1,0);
 float nearD=max(0.,distance(boundary,eye));
 float h=hole.y-eye.y;
 bool within=h>0.&&h<7.5&&distance(eye.xz,hole.xz)<.22+.325*h;
 if(gl_FrontFacing==within)discard;
 vec2 q=eye.xz-hole.xz;
 float m=.325;
 float a=dot(ray.xz,ray.xz)-sq(m*ray.y);
 float b=dot(ray.xz,q)+m*ray.y*(.22+m*h);
 float c=dot(q,q)-sq(.22+m*h);
 float disc=b*b-a*c;
 if(disc<=0.)discard;
 float start=within?0.:nearD;
 float end=within?nearD:start+7.5;
 float r0=(-b-sqrt(disc))/a,r1=(-b+sqrt(disc))/a;
 if(a>.00001)end=min(end,max(r0,r1));
 if(ray.y>.001)end=min(end,h/ray.y);
 if(ray.y<-.001)end=min(end,(h-7.5)/ray.y);
 if(end<=start)discard;
 float dist=(end-start)/21.;
 float offset=hash(gl_FragCoord.xy);
 float sum=0.;
 for(int i=0;i<21;i++){
   vec3 p=eye+ray*(start+(float(i)+offset)*dist);
   float depth=hole.y-p.y;
   vec2 coord=(p.xz-hole.xz)/(.175+.196*depth);
   float light=exp(-dot(coord,coord)*1.2-depth*.36);
   float striae=noise(coord*7.+vec2(.015*clockLake,0.));
   sum+=light*(.36+striae*.91)*dist;
 }
 float phase=.55+pow(sat(ray.y),5.)*1.4;
 color=vec4(vec3(.085,.16,.22)*ambient*phase*sum*aperture,1.);
}`,et=`
in vec3 position;
uniform mat4 viewMatrix,projectionMatrix;
uniform float clockLake;
out vec3 w;
out float radius;
void main(){
 w=position;
 w.x+=.26*sin(position.y*3.+clockLake*.205);
 w.z+=.11*cos(clockLake*.34+position.x);
 w.y=-.84-mod(-w.y+.026*clockLake,6.93);
 vec4 v=viewMatrix*vec4(w,1.);
 radius=hash(position.xz)*.8+.19;
 gl_Position=projectionMatrix*v;
 gl_PointSize=clamp(5.*radius/max(.021,-v.z),.78,6.6);
}`,tt=Ke+`
in vec3 w;
in float radius;
out vec4 color;
void main(){
 if(mirrorPass>.5)discard;
 vec2 d=gl_PointCoord*2.-1.;
 float a=max(0.,1.-dot(d,d));
 color=vec4(ambient*vec3(.35,.63,.78),radius*a*a*(.21+skylight(w)*.62));
}`;function nt(e){let n=Array.from({length:13},(e,t)=>new Z(-t*.03,0,0)),r=new u;r.userData.dynamic=!0;let i={...e.u,spine:{value:n},jaw:{value:0},clockLake:{value:0},aperture:{value:0},landed:{value:0}},o=(t,n,r={})=>e.shader(t,n,{side:2,uniforms:i,...r}),s=new C(Ge(),o(qe,Je),5);s.frustumCulled=!1;let c=new C(s.geometry,o(qe,`out vec4 c; void main(){c=vec4(1.);}`,{colorWrite:!1}),1);c.instanceMatrix=s.instanceMatrix,c.frustumCulled=!1,e.cast.add(c);let l=new a(Ye(),o(Xe,Ze)),d=new p(.22,2.6575,7.5,48).translate(0,-4.3,-14),f=new a(d,o(Qe,$e,{transparent:!0,depthWrite:!1,blending:2,forceSinglePass:!0}));f.renderOrder=3;let m=new ee,h=new Float32Array(12900),g=46159,v=()=>(g=Math.imul(1664525,g)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<h.length;e+=3)h[e]=(v()-.5)*8.9,h[e+1]=-6.92*v(),h[e+2]=-14+(v()-.5)*9.6;m.setAttribute(`position`,new b(h,3));let y=new _(m,o(et,tt,{transparent:!0,depthWrite:!1}));y.renderOrder=4,y.frustumCulled=!1,r.add(s,l,f,y),e.scene.add(r);let x=new Z,S=new Z,w=new Z(0,0,1),T=new Z(0,1,0),E=new t,te=new t,ne=new Z,D=new Z,O=new Z,k=new Z,A=new Float64Array(12),j=new Float64Array(12),M=new Float64Array(12),N=[.022,.031,.039,.047,.05,.046,.038,.026,.016,.009,.003,.002],P=-1,F=0;return t=>{let r=P<0||t.elapsed<P?0:He(t.elapsed-P,0,.084);(P<0||t.elapsed<P)&&(A.fill(0),j.fill(0),F=0,k.copy(t.velocity)),P=t.elapsed;let a=t.stage!==`walk`&&t.stage!==`drill`,o=t.stage===`caught`;i.landed.value=+o;let u=t.stage===`bite`||t.stage===`fight`,d=He(t.velocity.length()*.64+(u?.26:0)+Le(.31,t.tension*.36),0,1);i.aperture.value=+!!a,i.clockLake.value=t.elapsed,f.visible=a,l.visible=y.visible=a||e.camera.position.y<-.61,s.count=o?1:5,c.visible=o||t.fish.y>-.48,x.copy(t.forward),x.lengthSq()<1e-5&&x.set(1,0,0),x.normalize(),Pe(x.y)<.984?w.crossVectors(x,T).normalize():w.addScaledVector(x,-w.dot(x)).normalize(),S.crossVectors(w,x).normalize();let p=o?t.roll??1.49+.12*Q(17*t.stageTime)*Ie(-1.5*t.stageTime):(u?.42:.061)*Q(F*.53);E.makeBasis(x,S,w).multiply(te.makeRotationX(p)).setPosition(t.fish),s.setMatrixAt(0,E);let m=r>0&&!o?He((t.velocity.dot(w)-k.dot(w))/r,-12,12):0;k.copy(t.velocity);let h=Re(1,Math.ceil(r*180)),g=r/h;for(let e=0;e<h;e++){F+=g*Be*(1.17+3.9*d+(o?1.43:0));let e=o?.48*Ie(-.64*t.stageTime)+.014:.18+.42*d;for(let n=0;n<12;n++){let r=n/11,i=o?.315*Ue(.22,.86,t.stageTime)*Ue(.38,.69,r):0,a=e*Fe(r,1.42)*Q(F-r*5.09)-.018*m*r+i,s=A[Re(0,n-1)]+A[Le(11,n+1)]-2*A[n],c=(a-A[n])*1600+s*690-j[n]*37;j[n]+=c*g,M[n]=He(A[n]+j[n]*g,-.92,.92)}A.set(M)}n[0].set(0,0,0);for(let e=0;e<12;e++){let r=n[e],i=E.elements[1],a=E.elements[9];if(o&&a<-.6){let n=t.fish.y+r.x*i+r.y*a+.479-N[e],o=Math.asin(He(n/(.03*Ne(i,a)),-1,1))-Math.atan2(i,-a);A[e]>o&&(A[e]=Re(-.92,o),j[e]=Le(0,j[e]))}let s=A[e];n[e+1].set(r.x-.03*$(s),r.y+.03*Q(s),s)}i.jaw.value=.36+.26*Q(F*1.02)+(u?.47:0);for(let e=1;e<s.count;e++){let n=e*2.25+t.elapsed*(.102+.019*e),r=2.3+.37*e,i=-r*Q(n),a=r*.68*$(n);O.set(i,.11*$(n*1.35),a).normalize(),D.set(r*$(n),-2.21-.63*e+.27*Q(1.35*n),-14.8+r*.68*Q(n)),S.crossVectors(O,T).normalize(),x.crossVectors(S,O),s.setMatrixAt(e,E.makeBasis(O,x,S).scale(ne.setScalar(.57+.11*e)).setPosition(D))}s.instanceMatrix.needsUpdate=!0}}var rt={walk:[`走上冰湖`,`W 向前走到冰釣點　·　滑鼠拖曳環視`],drill:[`鑽開冰層`,`按住空白鍵旋轉冰鑽`],clear:[`撈起碎冰`,`按住空白鍵清理洞口`],bait:[`掛上魚餌`,`按住空白鍵把餌扣上鉤`],lower:[`放下釣線`,`按住空白鍵放線　·　V 水下視角`],wait:[`等待試餌`,`先鬆開空白鍵　·　V 切換水下視角`],bite:[`魚咬餌了`,`立刻按空白鍵提竿！`],fight:[`控制張力`,`按住空白鍵收線　·　鬆開緩拉　·　S 放線　·　V 水下`],caught:[`成功起魚`,`R 再釣一尾　·　Esc 選單`],broken:[`釣線斷了`,`張力過高，R 重新掛餌`],lost:[`魚脫鉤了`,`下一次及時提竿並保持張力　·　R 重試`]},it=[`手持`,`斜俯特寫`],at=[`手持`,`水下`,`斜俯特寫`],ot=new Set([`lower`,`wait`,`bite`,`fight`]),st=new Set([`caught`,`lost`,`broken`]);function ct(e){let t=te(e),n=new l,r=ge(),i=je(e),a=ve(e),o=nt(e),{camera:s,u}=e,d=0,f=-9.86,p=0,m=0,h=!1,g=``,_=0,v=0,b=0,ee=``,x=new l,S=new l,C=new l,w=new l,T=new l,E=it,D=`手持`,O=`手持`,k=!1,A=!1;s.fov=65,s.updateProjectionMatrix();function j(e){let t=r.stageTime;return r.stage===`wait`||r.stage===`bite`||r.stage===`lower`&&r.progress>.49||r.stage===`fight`&&r.depth>1.25&&t%14<8.5?`水下`:e&&(r.stage===`drill`&&r.progress>.37||r.stage===`bait`||r.stage===`lower`&&r.progress<=.49||r.stage===`fight`&&r.depth>1.25&&t%14>11.2||r.stage===`caught`&&t>3.6)?`斜俯特寫`:`手持`}function M(e,l){k=l.tour&&!l.auto;let te=l.key(`Space`,`KeyE`,`Mouse`,`Pad0`,`Pad7`),M=E.findIndex((e,t)=>l.pressed(`TourView`+t)),N=l.pressed(`KeyV`,`Pad2`);M>=0?O=E[M]:N&&(O=E[(E.indexOf(D)+1)%E.length]),st.has(r.stage)&&!l.auto&&(k&&r.stageTime>=(r.stage===`caught`?7.2:2.5)||l.pressed(`KeyR`,`Pad3`))&&r.reset();let P=String(r.stage);if(P===`walk`){if(k){let t=Math.hypot(d,f+13.22),n=Math.min(t,e*1.42);t>0&&(d-=n*d/t,f-=n*(f+13.22)/t);let r=1-Math.exp(-e*5);p=c.lerp(p,Math.atan2(d,f+14),r),m=c.lerp(m,y(.385-1.62/Math.hypot(d,f+14),-.72,.1),r),_+=n/1.42}else{let t=(e,t)=>Number(l.key(e))-Number(l.key(t));p=y(p-l.x*.002-l.axis(2)*e,-1.82,1.82),m=y(m-l.y*.002-l.axis(3)*e,-.8,.66);let n=l.auto?1:t(`KeyW`,`KeyS`)-l.axis(1)+t(`ArrowUp`,`ArrowDown`),r=t(`KeyD`,`KeyA`)+l.axis(0)+t(`ArrowRight`,`ArrowLeft`);d=y(d+e*1.42*(r*Math.cos(p)-n*Math.sin(p)),-2.6,2.6),f=y(f-e*1.42*(n*Math.cos(p)+r*Math.sin(p)),-13.22,-9.2),_+=e*Math.hypot(n,r)}_>v&&(v=_+.49,l.sound.iceCrack(.55))}else b=y(b+e*1.88);let F=k?Math.hypot(d,f+13.22)<.13:Math.abs(d)<.62&&f<-12.97,re=k?Math.max(1,Math.ceil(e*30)):1,I=!1;for(let t=0;t<re;t++){let t=l.auto||k?_e(r):{hold:te,release:l.key(`KeyS`,`Pad6`)||l.wheel>0};I=t.hold,r.step(e/re,I,F,t.release)}let L=String(r.stage);P===`walk`&&L!==`walk`&&(A=k,C.set(d-2*Math.sin(p),1.14-.77+2*m,f-2*Math.cos(p))),E=ot.has(L)?at:it,l.auto&&ee?O=j(!1):k&&l.director&&M<0&&!N&&(O=j(!0));let ie=E.includes(O)?O:`手持`;if(ie!==D&&L!==`walk`&&(p=m=0),D=ie,h=D===`水下`,g!==L&&(L===`bite`&&(l.sound.tone(827,340,.49,.6),l.sound.tone(130,360,.35,.3)),(L===`caught`||L===`broken`)&&l.sound.tone(620,51,.32,.56,`triangle`),g=L),l.sound.mix(r.elapsed,0,I?L===`drill`?.29+.14*Math.sin(r.elapsed*9):L===`fight`?.11:L===`clear`?.22:0:0,h),I&&L===`fight`&&Math.floor(r.elapsed*9)!==Math.floor((r.elapsed-e)*9)&&l.sound.tone(580,280,.066,.11,`triangle`),L!==`walk`){P===`walk`&&(p=m=0);let t=l.key(`View`);p=y(p-l.axis(2)*e-(t?.0026*l.x:0),-.83,.83),m=y(m-l.axis(3)*e-(t?.0026*l.y:0),-.52,.65),t||l.axis(2)||l.axis(3)||(p*=Math.exp(-e*3),m*=Math.exp(-e*3))}let R=1-(1-b)**3,z=(1-u.clean.value)*.017*Math.sin(11*_),ae=Math.max(-.48,ne(d,f))+1.62+z;s.position.set((1-R)*d,c.lerp(ae,.58,R),c.lerp(f,-13.22,R));let oe=L===`caught`?y((r.stageTime-.43)*1.7):0;if(S.set(d-Math.sin(p)*2,ae-.77+m*2,f-2*Math.cos(p)),x.set(oe*r.fish.x*.84,-.36,-14+oe*.22),L===`drill`&&(x.y+=.21),A&&L===`drill`&&R<1&&S.copy(C),S.lerp(x,R),h){let e=r.lure,t=y(1.11+Math.cos(r.elapsed*.42)*.26,.82,1.39);s.position.set(e.x+.38,Math.min(-1.29,e.y-.19),e.z+t),S.set(e.x,e.y+.135,e.z)}let se=D===`斜俯特寫`,ce=65;if(se&&(L===`walk`?(s.position.set(d-.32*Math.cos(p),ae+.81,f+.32*Math.sin(p)),S.set(d-2*Math.sin(p),ae-1.34+m*1.2,f-2*Math.cos(p))):L===`drill`?(s.position.set(.114,.75,-13.62),S.set(0,.015-.21*r.progress,-14),ce=52):(s.position.set(-.236,.637,-13.563),S.set(0,L===`bait`?-.068:-.266,L===`bait`?-13.854:-14),ce=L===`bait`?43:45)),L===`caught`){let e=y((r.stageTime-.43)*.72),t=e*e*(3-2*e);se?(x.copy(r.fish).addScaledVector(r.forward,-.17),s.position.lerp(n.set(x.x-.37,.016,x.z+.249),t),S.lerp(x,t)):(s.position.lerp(n.set(.29,-.026,-13.11),t),S.lerp(x.set(.365,-.47,-13.67),t))}if(s.fov!==ce&&(s.fov=ce,s.updateProjectionMatrix()),u.under.value=+h,s.lookAt(S),u.clean.value||(s.rotateX(Math.sin(r.elapsed*2.8)*.0026),s.rotateZ(Math.sin(r.elapsed*1.7)*.0031)),L!==`walk`){let e=se&&(L!==`caught`||r.stageTime<.43);s.rotateY((e?y(p,-.19,.19):p)*R),s.rotateX((e?y(m,-.095,.22):m)*R)}if(!h&&L!==`walk`&&(L!==`caught`||r.stageTime<.71)){let e=Math.tan(c.degToRad(s.fov*.5));w.set(0,1,-e).applyQuaternion(s.quaternion),T.set(0,.092,-13.16).sub(s.position);let t=w.dot(T)+.437*Math.abs(w.x)+.108*Math.hypot(1,e),n=L===`caught`?1-c.smoothstep(r.stageTime,.43,.71):1;t>0&&s.translateY(t*n)}D===`手持`&&Math.sin(r.elapsed*1.74)>.69&&(s.getWorldDirection(n),n.multiplyScalar(.38).add(s.position),n.y-=.18,t(n,.17,-.55,13*e)),a(r),i(r),o(r);let le=rt[L],B=[`drill`,`clear`,`bait`,`lower`].includes(L);return{views:E,viewIndex:E.indexOf(D),title:le[0],hint:le[1],detail:L===`walk`?Math.hypot(d,f+13.22).toFixed(1)+` m　`+(Math.abs(d)>.6?d>0?`往左靠`:`往右靠`:`向前走`):B?Math.round(100*r.progress)+` %`:L===`fight`?`張力 `+Math.round(r.tension*100)+`%　`+r.depth.toFixed(1)+` m`:L===`caught`?`北極紅點鮭`:r.depth.toFixed(1)+` m`,objects:r.rod.length+r.line.length+1,meter:B?r.progress:L===`fight`?r.tension:void 0,alert:r.tension>.78}}return{update:M,start:e=>{ee=e,r.reset(!0),d=0,f=-13.22,b=1,h=!1,g=``,_=v=p=m=0,E=it,O=D=`手持`,k=A=!1},state:()=>({stage:r.stage,progress:r.progress,depth:r.depth,elapsed:r.elapsed,tension:r.tension,dive:h,viewIndex:E.indexOf(D),view:D,tour:k,x:d,z:f})}}export{ct as fishing};