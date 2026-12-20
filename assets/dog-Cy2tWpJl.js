import{$ as e,F as t,I as n,J as r,N as i,V as a,X as o,b as s,c,et as l,f as u,p as d,q as f,s as p,tt as m,u as h,v as g,w as _,y as v}from"./index-8wNtVJsI.js";var{cos:y,sin:b,exp:x,pow:S,sqrt:C,abs:w,min:T,max:E,PI:D}=Math,O=e=>Math.min(1,Math.max(0,e)),k=e=>{let t=O(e);return t*t*(3-2*t)},A=e=>x(-e*e),j=e=>new l(...e);function M(e){let t=4927,n=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,r=`head`,i=-1;function s(t,n,a=0){if(typeof n==`function`){let e=t.getAttribute(`position`),r=new Float32Array(e.count);for(let t=0;t<e.count;t++)r[t]=O(n([e.getX(t),e.getY(t),e.getZ(t)]));t.setAttribute(`coat`,new p(r,1))}let o=t.getAttribute(`position`);if(a===4.1||a===6.4||a===2.21){let e=new Float32Array(o.count);for(let t=0;t<o.count;t++){let n=o.getX(t),r=o.getY(t),i=w(o.getZ(t)),s=A((i-40)/18)*A((r-17)/12),c=k((n-61)/49),l=k((n-25)/20)*A((r+45)/13),u=4.6+4.3*(A((n+16)/56)*k((i-53)/23))-4.67*s-3.4*c-4.4*l,d=2.3+5.8*A((r-93)/29)*k((w(i-50)-5)/12),f=a===2.21?.38+2.22*k((L(n).edge-r)/6):0;e[t]=.001*E(.35,a===6.4?d:a===2.21?f:u)}t.setAttribute(`furLength`,new p(e,1))}t.scale(1.052,1.105,1.128),r===`jaw`&&t.translate(-22,49,0),t.scale(.001,.001,.001),a===0?e(r,t,i,n,0):e(r,t,typeof n==`number`?n:.5,void 0,a*.001)}function u(e,t,n,r,i=0,a=!1,o=!1,l){let u=[],d=[],f=o?e:e+1;for(let r=0;r<=t;r++)for(let i=0;i<f;i++){if(u.push(...n(i/e,r/t)),r===t||i===e)continue;let o=i+r*f,s=r*f+(i+1)%f,c=o+f,l=s+f;a?d.push(o,c,s,s,c,l):d.push(o,s,c,s,l,c)}let p=new c().setAttribute(`position`,new v(u,3));p.setIndex(d),p.computeVertexNormals(),l&&p.setAttribute(`gaze`,new v(l,3)),s(p,r,i)}function m(e,t,n,r,i=0,a=!1,o=!1){let s=[];u(e,t,(e,t)=>{let[r,i]=n(e,t);return s.push(...i),r},r,i,a,o,s)}function g(e,t,n,r=0,i=10,a=6){s(new f(1,i,a).scale(...t).translate(...e),n,r)}function _(e,t,n,r=8,i=5,a=0){s(new o(new h(e.map(j)),r,t,i),n,a)}let M=[[-100,4,2,.9],[-94,34,-36,37],[-77,62,-63,63],[-51,78,-81,77],[-26,83,-87,81],[-5,80,-83,80],[12,74,-74,76],[26,63,-62,70],[38,49,-52,63],[47,37,-48,56],[54,24,-48,49],[63,15,-49,43],[76,11,-52,39],[95,7,-56,35.5],[114,3,-59,33.5],[128,0,-57.5,30],[136,-8,-52,22.6],[141,-18,-44.6,12],[142.6,-25.3,-36.2,5.9],[143,-30.48,-30.52,.018]];function N(e){let t=0;for(;t<M.length-2&&M[t+1][0]<e;)t++;let n=M[t],r=M[t+1],i=M[E(0,t-1)],a=M[T(t+2,M.length-1)],o=O((e-n[0])/(r[0]-n[0])),s=o*(1-o);function c(e){let t=(r[e]-i[e])/(r[0]-i[0]),c=(a[e]-n[e])/(a[0]-n[0]);return n[e]+(r[e]-n[e])*k(o)+(r[0]-n[0])*s*((1-o)*t-o*c)}return[c(1),c(2),c(3)]}function P(e,t){let[n,r,i]=N(e),a=(2*t-n-r)/(n-r),o=1+.138*A((e-113)/26)*A((t+31)/17),s=1+.064*A((e+4)/35)*A((t+21)/26)+.047*A((e-39)/16)*A((t-32)/11)-.047*A((e-45)/16)*A((t-17)/9);return i*C(E(0,1-a*a))*o*s}function F([e,t,n]){let r=w(n),i=.9*b(e*2.7+n*2.3)+1.9*y(t*.92-n*.4)+1.8*b(e*.33+n*.45),a=k((t+26+i-68*k((e+36)/78))/13),o=k((23-r+i*.34)/11)*k((t-7)/23)*k((68-e)/32),s=A(n/(2.1+5.2*A((t-45)/21)))*k((e-11)/27),c=A((r-37)/15)*A((t-39+.019*(r-37)**2)/8.7),l=A((r-41)/24)*A((t-17-(r-40)*.16)/11.3),u=A((r-30-w(t-16)*.33)/5.5)*A((t-14)/9),d=k((e-4)/21)*k((71-e)/24)*E(l,u*.7),f=k((r-38)/27)*A((t-18)/13)*k((68-e)/33),p=.51*A((t-21)/15)*A((e-54)/27)*A(r/10);return E(.54*k((e-135)/5)*A(r/.89)*A((t+34)/13),.015,E(a*.96,o*.86,d*1.54,f*.98,p)*(1-.92*s)*(1-.92*c)+.022*i)}function I(e){return-45.3+5.42*A((e-54)/21)-6.64*A((e-114)/25)+2.42*A((e-142)/10)}function ee(e,t,n){let r=t<.5?-100+243*t:143-121.5*S(2-2*t,1.43),[i,a]=N(r),o=E(0,I(r)-a)*k((r-33)/15),s=a+o,c=Math.acos(2*O(o/(i-a))-1),l=n?c+2*e*(D-c):(2*e-1)*c,u=(i+a+(i-a)*y(l))*.5,d=P(r,u)*(l<0||l>D?-1:1),f=u;if(n){let t=k(o/4),n=b(D*e);f=u+t*(.79*(s-u)-(2.26-.79*n)*(1-x(-17*n))),d*=1+t*.046*(1-x(-18*n))*x(-4*n)}return[r-3.3*A(d/5)*k((r-123)/18)*A((u+37)/13),f,d]}u(48,60,(e,t)=>ee(e,t,!1),F,4.1),i=-4,u(18,30,(e,t)=>ee(e,.5+.5*t,!0),2496799),i=-1;function te(e,t){let n=-8,r=112;for(let i=0;i<15;i++){let i=(n+r)/2;P(i,e)>w(t)?n=i:r=i}return(n+r)/2}let ne=[-1,1];for(let e of ne){function t(t,n){let r=t*2*D,i=n<.93?23+14*k(n/.32)-30*S(n,1.87):10.8*C(E(.001,1-((n-.93)/.07)**2)),a=31*S(1-n*.998,.53),o=y(r),s=(o>0?S(o,2.9):0)*25.6*A((n-.518)/.295),c=4.5*A((o-.52)/.22)*A((n-.6)/.32),l=3.1*A((b(r)+.29)/.24)*A((n-.56)/.119)*E(0,o);return[-24+13*n-5*b(n*D)+a*o-s+c+l+b(r)*(-6+5*n),15+127*n+e*1.85*n,e*(40+15*n+i*b(r)+e*2*n*n)]}u(28,20,t,([e,t,n])=>{let r=-24+13*(t-15)/127-5*b(D*(t-15)/127),i=k((w(w(n)-50)-13.1)/10.6),a=A((w(n)-48)/12)*A((t-85)/19);return .13+.82*E(k((r+4-e)/14),k((t-119)/18),i,1-k((t-55)/33),.81*a)},6.4,e>0,!0);for(let r=0;r<23;r++){let r=(n()<.5?-1:1)*(.085+n()*.096),[i,o,c]=t(r,.391+n()*.427),u=3+n()*6.5,f=new l(i-.6,o,c),p=new l(i+.5+n()*1.45,o+u,c-r*e*29),m=p.clone().sub(f),h=new a().setFromUnitVectors(new l(0,1,0),m.clone().normalize());s(new d(.026,.46,m.length(),3,1,!0).applyQuaternion(h).translate(...f.lerp(p,.5).toArray()),n()*.28+.09,.58)}for(let t=0;t<17;t++){let t=-38+n()*68,r=-48+n()*54,i=e*P(t,r),o=new l(t,r,i*.96),c=new l(t-11-n()*9,r-5-n()*10,i+e*(2+6*n())),u=c.clone().sub(o),f=new a().setFromUnitVectors(new l(0,1,0),u.clone().normalize());s(new d(.17,3.7,u.length(),5,1,!0).applyQuaternion(f).translate(...o.lerp(c,.5).toArray()),F,4.9)}let r=(t,n,r)=>[t/1.052,n/1.105,e*r/1.128],o=(e,t)=>1.052*te(e/1.105,t/1.128),c=45.12,f=13.24,p=19.42,h=e=>E(0,1-e*e),v=e=>p+1.89*e-1.49*S(h(e),1.13),x=(e,t)=>p+1.89*e+(t>0?(5.98-.81*e)*S(h(e),.773):-(5.14+.41*e)*S(h(e),.844));function T(e,t){let n=(t-39.04)**2+(e-16.57)**2;return 39.38+C(E(0,19.67**2-n))+.42*A(n/126)}function O(e,t){let n=(t-c)/f,r=o(e,t),i=k((E(e-x(n,1),x(n,-1)-e,w(t-c)-f+1.41)-.24)/1.29);return(1-i)*E(r+.82,T(e,t))+i*(r-1.63)}i=-2;let j=T(p,45.379999999999995);m(40,12,(t,n)=>{let i=1e-4+.9999*n,a=c+14.73*i*y(t*2*D),o=p+10.25*i*b(t*2*D),s=O(o,a),l=s-j,u=a-c-.26,d=e*(.947*u-.321*l),m=.989*(o-p-.14)-.137*l-.046*u;return[r(s,o,a),[d,m,x((a-c)/f,1)-o]]},7902627,0,e<0,!0);for(let t of ne){let n=t>0?1.56:1.08;function a(e,r,i){let a=c+f*e,s=i?v(e):x(e,t),l=.36+.64*C(h(e)),u=n*l,d=s+t*u,p=x(e,t)+t*(2.78+(t>0?5.5:4.51)*h(e)),m,g;if(r<=1){let e=b(D*r*.5);m=s+t*u*(1-y(r*D*.5)),g=E(o(m,a)+.85,T(m,a))+.61+e*.84}else{let n=r-1;m=d+(p-d)*n;let i=o(m,a),s=E(i+.85,T(m,a))+1.45,c=s+(i-1.55-s)*k(n)+.48*b(n*2*D),l=k((t*(m-x(e,t))-1.51)/3.18),u=T(m,a)+1.37;g=E(c,u+(i-1.55-u)*l,O(m,a)+1.19*(1-n*n))}return[g,m,a]}function s(n,i,o,s,c=0){m(24,o,(e,t)=>{let o=e*2-1,s=n+(i-n)*t,[c,l,u]=a(o,s,!1),d=a(o,s,!0);return[r(c,l,u),[d[0]-c,d[1]-l,0]]},s,c,t*e>0)}i=-6,s(0,.43,2,t>0?2104353:5587011),i=-1,s(.43,1,2,1709336),s(1,2,5,([e,t,n])=>.87-.42*k((w(t-17.5-(w(n)-40)*.17)-5.8)/8)+.07*y(1.2*n+.8*e),1.03);for(let n of ne)u(9,2,(e,t)=>{let[i,s,c]=a(n,e*2,!1),l=c+n*t*1.44,u=o(s,l);return r(i+t*(u-1.27-i),s,l)},2169117,0,t*e*n<0)}i=-6;let M=x(-1,1);g(r(O(M,31.879999999999995)+.88,M-.36,32.099999999999994),[1.09,.74,1.46],5584183,0,8,4),i=-1;let N=[];for(let t=0;t<7;t++){let n=31+6*b(t*D/6)+t*.71,r=e*(24+t*4.1);N.push([te(n,r)-2.48,n,r])}_(N,3.85,.101,12,6,2.9);for(let t=0;t<3;t++){let n=N[t+2];_([n,[n[0]+13,n[1]+5+t,n[2]+e*4],[n[0]+24,n[1]+4+t*1.2,n[2]+e*11]],.23,0x9c9586,5,3)}}let re=(e,t)=>{let n=(e+11.8)/14.6,r=E(0,1-n*n-(t/(22.5*(1+.164*n)))**2),i=A((w(t)-11.7)/5.1)*A((e+11-.19*(w(t)-11.7))/4.8),a=A((w(t)-16)/5.2)*A((e+9)/6.6);return 138+14*C(r)-i*6.2+a*1.9-.83*A(t/1.32)};i=-3,u(40,20,(e,t)=>{let n=e*D*2,r=(t-.5)*D*.997,i=22.5*y(r)*b(n)*(1+.164*b(r)),a=-11.8+14.6*b(r);return[y(n)>0?re(a,i):138+14*y(r)*y(n),a,i]},2696488,0,!0,!0);for(let e of ne){i=-3;let t=(t,n)=>{let r=e*(11.7+5.82*n*y(t)),i=-11.14+4.21*n*b(t)+.167*(w(r)-11.7);return[re(i,r)+.81,i,r]};u(18,5,(e,n)=>t(e*D*2,.018+.982*n),526346,0,e<0,!0);let r=[];for(let e=0;e<11;e++)r.push(t(D*(-.174+.132*e),1.088));_(r,.96,3749175,12),_([t(.05,1),[146,-10,e*18],[141,-13,e*21.9],[136,-14,e*22]],.717,1512215),i=-1;for(let t=0;t<3;t++)for(let r=0;r<4;r++){let i=87+r*10+t*3+n()*2,a=-18-6.47*t-r*.65+n()*2,o=e*(P(i,a)+1.15);if(g([i,a,o],[.74,.51,.46],0x9a8c7c,0,6,3),r%2==t%2||t===1){let s=(23+n()*29)*(t===2?.84:1),c=6+t*2.25+n()*7;_([[i,a,o],[i-4,a+1.7,o+e*.45*s],[i-17,a-c*.35,o+e*.78*s],[i-36,a-c,o+e*s]],.18,r%2?9666156:0xc3b7a2,6,3)}}}function L(e){let t=O((e-14)/121),n=C(E(1e-4,1-S(t,13)));return{half:(41.4-23.8*t+1.22*A((t-.89)/.14))*n*(.69+.31*k((e-37)/24)-.087*A((e-58)/7.8)),edge:I(e)-5.54-5.64*k((e-118)/17)-8.2*A((e-22)/16),height:(23.4+3.3*A((e-54)/27)-6.95*t)*n}}function ie(e,t,n){let r=135-121*S(1-t,1.38),{half:i,edge:a,height:o}=L(r),s=D*(e-.5),c=E(0,y(s));return n?[r,a+(1.77*(1-x(-13*c))+3.48*c)*(.16+.84*k((r-34)/24))*T(1,o/8),i*b(s)*(1+.023*(1-x(-12*c)))]:[r,a-o*c,i*b(s)*(1-.053*c)]}i=-7;for(let e of ne)m(12,5,(t,n)=>{let r=41+40*t+6.8*b(n*D)*t,i=N(r)[1],a=i+(I(r)-i)*k((r-33)/15)+.57,{half:o,edge:s}=L(r),c=P(r,a)-.56-3.5*(1-k(t/.23)),l=(.56+2.43*t-2.38*A((t-.32)/.18))*b(D*n);return[[r,a+(s-1.33-a)*n,e*(c+(o-.66-c)*n-l)],[n,0,0]]},2955808,0,e>0);i=-4,u(16,16,(e,t)=>{let n=42+87*t,r=(e-.5)*2,i=(29.1-9.7*t)*C(E(.003,1-t**9));return[n,I(n)-1.08-2.91*r*r+.56*y(n*.59),i*r]},5383214,0,!0);function ae(e,t,n,r,i,a){u(r>2.7?9:6,r>2.7?6:3,(o,s)=>{let c=2*D*o,l=r*S(E(.001,1-s),.65)*(1+.16*b(D*s));return[e+l*y(c)+a*s*s,t+i*s,n+l*.82*b(c)-Math.sign(n)*.89*s]},0xe1d5bc,0,i>0,!0)}i=-1;for(let e of ne){ae(108.8,-50.65,e*17.65,3.38,-10.94,-2.91);for(let t of[78,87.4,95.7])ae(t,I(t)-.92,e*(21.2-(t-78)*.16),2.11,-5.54,-1.56);for(let t of[3,8.4,13.5])ae(126-t*.19,-51.43,e*t,2.28,-5.53,-.54)}r=`jaw`,u(18,30,(e,t)=>ie(e,t,!1),([e,t,n])=>{let{edge:r}=L(e);return .025+.45*k((t-r+5.4)/6.1)*k((w(n)-11)/10)},2.21,!0),i=-4,u(18,30,(e,t)=>ie(e,t,!0),2825249),g([75,-50.55,0],[47,7.6,23.6],5712177,0,14,7),i=-1;for(let e of ne){ae(117.8,-57.4,e*15.33,2.51,8.65,-1.21);for(let t of[83,91,100])ae(t,I(t)-4.7,e*(18.6-(t-83)*.19),1.91,5.54,-.84)}i=-5;function oe(e,t){let n=e*2*D,r=E(0,(t-.772)/.228),i=C(E(1e-4,1-r*r)),a=(13.51+2.25*b(D*t)+1.78*A((t-.83)/.17))*b(n)*i,o=(6.35-2.72*t)*i*y(n),s=1.67*(a/16)**2*k((t-.45)/.45),c=1.34*A(a/2.9)*E(0,y(n))*(1-k((t-.8)/.18));return[44+89*t,-45.85-4.72*t-4.78*t**5+o-c+s,a]}u(26,21,oe,0xbf6370,0,!1,!0),u(4,13,(e,t)=>{let n=oe((e-.5)*.012,.21+.672*t);return n[1]+=.16*b(D*e)*b(D*t),n},9979990)}var{PI:N,sin:P,cos:F,acos:I,atan2:ee,hypot:te,sqrt:ne,min:re,max:L,exp:ie,floor:ae,abs:oe}=Math,se=N*2,ce=new l(0,0,1),le=new l(1,0,0),ue=(e,t,n)=>e+(t-e)*n,R=(e,t=0,n=1)=>L(t,re(n,e)),de=e=>e-ae(e);function z(e,t,n){let r=R((n-e)/(t-e));return r*r*(3-2*r)}function fe(e,t,n,r){return z(t,t+r,e)*(1-z(n-r,n,e))}var pe={front:[.169,.181,.088],hind:[.205,.196,.113]},me=[`fl`,`fr`,`hl`,`hr`];function he(){let e=new s,t={};function n(e,n,r,i,a){let o=t[e]=new s;return o.name=e,o.position.set(r,i,a),n.add(o),o}let r=n(`body`,e,0,0,0),i=n(`neck`,r,.223,.448,0),o=n(`head`,i,.184,.199,0),c=n(`jaw`,o,.022,-.049,0),u=r,d=Array.from({length:8},(e,t)=>u=n(`tail`+t,u,t?0:-.286,t?-.054:.47,0)),f=me.map(e=>{let t=e[0]===`f`,i=e[1]===`l`?-1:1,[a,o,s]=t?pe.front:pe.hind,c=t?.225:-.222,u=t?.455:.46,d=n(e+`0`,r,c,u,.082*i),f=n(e+`1`,d,0,-a,0),p=n(e+`2`,f,0,-o,0);return{name:e,fore:t,side:i,x:c,y:u,a,b:o,c:s,upper:d,middle:f,lower:p,paw:n(e+`3`,p,0,-s,0),hip:new l,end:new l,fold:0,angle:0,slope:0,bank:0,corX:0,corZ:0,contact:{grounded:!1,strike:!1,x:0,y:0,z:0}}}),p=Object.fromEntries(f.map(e=>[e.name,e.contact])),h=new m(0,0,0,0),_=f.map(e=>n(e.name+`Muscle`,r,e.fore?.185:-.211,e.fore?.481:.464,e.side*.074)),v=new l(0,.43,0),y=new a,b=new a,x=new a,S=new a,C=new g,w=new l,T=new l,E=0,D=0,O=-1/0,k=0,A=0,j=0;function M(t,n,a,s,l,u,p={}){let m=e.scale.x,g=e.rotation.y,M=F(g),ae=P(g),pe=e.position.x,me=e.position.z,he=(e,t)=>pe+m*(M*e+ae*t),ge=(e,t)=>me+m*(M*t-ae*e),B=(e,t)=>l(he(e,t),ge(e,t)),_e=de(s*.61803399+.167*P((s-1)*2.83)),V=_e*se,ve=O===-1/0||a<O-1e-4,H=1+.027*P(V*3.1);ve&&(E=de(s*.75487767),D=n),t=R(t,0,.125),D+=(L(0,n)-D)*(1-ie(-t*6.8));let U=z(.025,.55,D),W=z(1.43,2.55,D),G=z(3.7,5.65,D),ye=H*U*ue(ue(1.14+.528*D,1.77+.246*D,W),2.39+.11*re(10,D),G);E=de(E+t*ye);let be=ye>.001?D*U/(ye*m):0,xe=re(ue(ue(.621,.372,W),.215,G),(.378+.026*W+.05*G)/L(be,.001)),Se={hr:0,hl:.5-.362*G,fr:.25+.25*W+.138*G,fl:.75+.25*W-.5*G},Ce=te(pe-k,me-A),we=!ve&&Ce>1e-9&&Ce<L(.7,n*t+.19),K=R(a-O,0,t);k=pe,A=me,O=a;let q=de((a+5*de((s-1)*.61803399))/16)*16,Te=1-U,J=R(p.sniff??Te*fe(q,5.5,8.9,.83)),Y=R(p.shake??Te*fe(q,11.8,12.89,.26)),Ee=R(p.look??Te*fe(q,2.1,4.63,.66)*(_e<.5?1:-1),-1,1),De=R(p.pant??.15+.36*U+.2*W+.25*G),Oe=4.7+De*8.3;j=ve?(a*Oe+V)%se:(j+K*Oe)%se;let ke=P(j),X=oe(Ee)*z(.025,.11,J)*(1-z(.35,.6,J)),Z=P(16.4*a+V)+.33*P(27.6*a+V),Q=E*se,Ae=B(.228,0),$=B(-.228,0),je=B(0,0),Me=R(ee(Ae-$,.456*m),-.39,.39),Ne=R(ee(B(0,-.15)-B(0,.15),.3*m),-.29,.29);e.position.y=(Ae+$+2*je)*.25;let Pe=a*32+V+.31*P(6.7*a+V),Fe=P(Pe-1.15),Ie=G*.097*F(Q-1.07),Le=P(Q)*U*(.016-.009*W),Re=Te*P(1.72*a+V);r.rotation.set(Ne+Le+.115*Y*Fe+.009*Re,.013*P(Q+.8)*U+.032*Y*Fe,Me+Ie-.067*J+.008*U*P(Q*2),`YXZ`),r.position.copy(v).applyQuaternion(r.quaternion).negate().add(v);let ze=R(u)*(.013+.006*U),Be=-F((E-.5*xe-.065*G)*2*se);r.position.y+=ke*.0025-ze-.023*J+U*(-.026-.008*W-.011*G+(.007+.008*W+.015*G)*Be),r.position.z+=.007*U*P(Q+.15)+.005*Re-.019*Ee*X;let Ve=0;for(let t=0;t<4;t++){let n=f[t],{name:i,fore:a,side:o,x:s,y:c,a:u,b:d,c:p,contact:g}=n,v=de(E-Se[i]),y=R((v-xe)/(1-xe)),b=1-U+U*(1-z(0,.15,y)+z(.86,1,y)),S=U<.04||v<xe,T=S?0:P(N*y)*U,O=U*(P(N*R(v/xe))**1.35+.29*T*F(N*y));h.setComponent(t,O);let k=be*z(0,.23,U)*(.5*xe-v+y*y*(3-2*y));if(y>0){let e=a?-1:1,t=L(0,e*k-(.133-.032*W+.025*G));k-=e*t*z(0,.47,T);let n=L(0,-e*k-.26);k+=e*n*.86*z(0,.45,T)}let A=s+(a?-.024+.021*U:-.061+.031*U)+k,j=o*(.082-.024*W+.016*T+.023*G*Number(!a)),I=he(A,j),ie=ge(A,j);if(we&&S&&g.grounded){let e=g.x-I,t=g.z-ie,r=te(e,t),i=re(1,.083*m/L(1e-6,r))*z(0,.18,D);n.corX=e*i,n.corZ=t*i}else(S||ve||!we)&&(n.corX=n.corZ=0);let oe=S?1:1-z(0,.45,y);I+=n.corX*oe,ie+=n.corZ*oe,A=((I-pe)*M-(ie-me)*ae)/m,j=((I-pe)*ae+(ie-me)*M)/m,g.strike=!ve&&S&&!g.grounded&&U>.4,g.grounded=S,g.x=I,g.z=ie,g.y=l(I,ie)-ze*m*b,n.angle=T*(a?-.69:-.46)*(1.12-1.46*y),n.slope=R(ee(B(A+.052,j)-B(A-.052,j),.104*m),-.46,.46),n.bank=R(ee(B(A,j-.032)-B(A,j+.032),.064*m),-.4,.4),x.setFromEuler(C.set(n.bank,0,n.slope+n.angle,`YXZ`)),w.set(0,.041,0).applyQuaternion(x);let se=(g.y-e.position.y)/m+T*(.049+.036*W+.087*G)*(a?1:.87);n.end.set(A,se,j).add(w),n.upper.position.set(s+R(k,-.24,.24)*(a?.202:.117),c+.009*T,.082*o);let ce=_[t],le=R(k/.21,-1,1)*U,ue=G*F(Q+.89),fe=o*U*P(Q-.4);ce.position.set((a?.185:-.211)+(n.upper.position.x-s)*(a?.65:.69),(a?.481:.464)+.008*T+.005*O+(a?-.002:.011)*ue,o*(.074+.0048*O+.0019*ke)+.003*fe),ce.rotation.set(.022*fe,-o*(a?.048:.025)*le,(a?.32:.124)*le+(a?-.031:.092)*ue,`YXZ`),ce.scale.set(1-.024*O,1+.029*O+.012*ke,1+.091*O+.023*ke),n.hip.copy(n.upper.position).applyQuaternion(r.quaternion).add(r.position);let _e=n.end.x-n.hip.x,V=n.end.z-n.hip.z,H=u+d+p-.002,ye=ne(L(.001,H*H-_e*_e-V*V));Ve=L(Ve,n.hip.y-n.end.y-ye),n.fold=(a?.225:.185)+T*(a?-1.115:1.03)}Ve=re(.112,Ve),r.position.y-=Ve,b.copy(r.quaternion).invert();for(let e of f){let{hip:t,end:n,upper:r,middle:i,lower:a,paw:o,fore:s,a:c,b:l,c:u}=e,d=n.x-t.x,f=t.y-Ve-n.y,p=n.z-t.z,m=te(f,p),h=L(.001,te(d,m)),g=ee(d,m),_=I(R((h*h+u*u-(c+l-.001)**2)/(2*h*u),-1,1)),v=g+R(e.fold-g*.68,-_,_),w=d-u*P(v),T=m-u*F(v),E=L(1e-4,te(w,T)),D=ee(w,T)+(s?-1:1)*I(R((c*c+E*E-l*l)/(2*c*E),-1,1)),O=ee(w-c*P(D),T-c*F(D));y.setFromAxisAngle(le,-ee(p,f)),r.quaternion.copy(b).multiply(y).multiply(S.setFromAxisAngle(ce,D)),i.rotation.z=O-D,a.rotation.z=v-O,x.setFromEuler(C.set(e.bank,0,e.slope+e.angle,`YXZ`)),o.quaternion.copy(y).multiply(S.setFromAxisAngle(ce,v)).invert().multiply(x)}let He=U*(.026+.057*G)*ue(P(2*Q-.3),P(Q-.3),G),Ue=J?R((B(.39,0)-e.position.y)/m-.39*Math.tan(Me),-.025,.06):0,We=(-1.86+.084*R(u)+3.1*Ue)*J-.143*U-.087*G+He;if(i.rotation.set(.19*Y*P(Pe-.53),(.53+.12*X)*Ee+.093*J*P(a*7+V),We+.012*X*Z,`YXZ`),o.rotation.set(.062*P(2.32*a+V)+.34*Y*P(Pe),.87*Ee+.042*P(a*1.6+V)+Y*.19*P(Pe+.4),1.04*J+.088*U+.044*G-.65*He-.042*G*F(Q-1.07)+.022*ke+(.029*J+.018*X)*Z,`YXZ`),J>.7){T.set(.16,-.013,0).applyQuaternion(o.quaternion).add(o.position).applyQuaternion(i.quaternion).add(i.position).applyQuaternion(r.quaternion).add(r.position);let t=T.y+(e.position.y-B(T.x,T.z))/m;i.rotation.z+=R((.035-t)*4.25,0,.33)}c.rotation.z=-(.033+(.16+.066*ke)*De)*(1-.94*J)*(1-.68*X);for(let e=0;e<d.length;e++){let t=e/7,n=(.092+.032*X)*P(a*5.3+V-2*t)+.063*U*P(Q-t*2.1)+.115*Y*P(Pe-1.92-3*t),r=ue(e===0?-2.19:-.364,e===0?-1.42:-.104,U*.87+J*.6);d[e].rotation.set(n*(e?.45:.92),n*(e?.19:.58),r+.022*P(2.8*a+V-2*t)+.029*U*P(Q-t*2.25))}}return M(0,0,0,0,()=>0,0),O=-1/0,{root:e,joints:t,update:M,contacts:p,muscleLoad:h}}var{max:ge,min:B,abs:_e,exp:V}=Math,ve=e=>ge(0,B(1,e));function H(e,t,n){let r=ve((n-e)/(t-e));return r*r*(3-2*r)}var U=e=>V(-e*e),W=[`fl`,`fr`,`hl`,`hr`],G=he();G.root.updateMatrixWorld(!0);var ye=e=>G.joints[e].matrixWorld;function be(e,t){return ye(e).clone().invert().multiply(ye(t))}function xe(e){let n=e.map(e=>ye(e).clone().invert()),r=e.map(()=>new t);function i(t){for(let i=0;i<e.length;i++)r[i].multiplyMatrices(t[i],n[i])}return{bones:r,update:i}}function Se(e){let t=t=>be(e+`0`,e+t),n=e=>new l(0,-1,0).transformDirection(t(e));return{planes:[1,2,3].map(e=>{let r=n(e-1).add(n(e)).normalize(),i=r.dot(new l().setFromMatrixPosition(t(e)));return e=>r.dot(e)-i}),lower:t(2).invert()}}var Ce=W.map(Se);function we(e,t){let{position:n,normal:r,hair:i}=e.attributes,a=n.count,o=new Float32Array(a*4),s=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*4),d=new l,f=new l,m=new l,h=Object.fromEntries(t.map((e,t)=>[e,t])),g=h.body;for(let l=0;l<a;l++){let a=t[i.getX(l)];if(a===`head`||a===`jaw`)continue;let p=l*4;d.fromBufferAttribute(n,l),f.fromBufferAttribute(r,l);let{x:_,y:v,z:y}=d,b=0,x=0,S=0,C=0;if(a===`body`){let t=y<0?`l`:`r`,n=_>.035,r=(n?`f`:`h`)+t,i=H(.008,.092,_e(y)),a=U((_+.58*(v-.448)-.198)/.091)*U((v-.454)/.135),o=U((_+.216)/.103)*U((v-.432)/.125),s=H(-.349,-.272,_);b=h[r+`Muscle`],x=s*((n?.63*a:.59*o)*(.33+.67*i));let c=.22*U((_+.055)/.117)*(.52+.48*H(.345,.515,v));n?(S=h[`h`+t+`Muscle`],C=c):(S=h[`f`+t+`Muscle`],C=.14*U((_-.018)/.1),x+=c);let u=t===`l`?`r`:`l`;if(i<.5){let e=.5*(1-H(0,.5,i));S=h[(n?`f`:`h`)+u+`Muscle`],C=x*e,x-=C}if((e.attributes.paint?e.attributes.paint.getW(l)<0:!e.attributes.coat)&&_>.127&&v>.333){let e=H(.127,.21,_)*H(.333,.455,v),t=.13+.87*H(-.117,.112,.675*(_-.223)+.738*(v-.448));x*=1-.64*e,S=h.neck,C=.61*e*t}}else if(a===`neck`)b=g,x=.87*(1-H(-.117,.112,.675*_+.738*v)),S=h.head,C=.46*H(.112,.257,.675*_+.738*v);else if(a.startsWith(`tail`)){let e=Number(a.slice(4));v>-.027?(b=e?h[`tail`+(e-1)]:g,x=(e?1:.53)*H(-.023,.023,v)):e<7&&(b=h[`tail`+(e+1)],x=H(-.023,.023,-v-.054))}else{let e=a.slice(0,2),t=W.indexOf(e);if(t<0)continue;let n=t>=2,r=a[2];if(r===`0`){let{planes:r}=Ce[t],i=r[0](d),a=r[1](d);if(i<-(n?.066:.049)){let r=-v,a=1-H(-.041,.103,r);b=h[e+`Muscle`],x=.64*a,S=g,C=.31*a;let o=U((r-(n?.096:.08))/(n?.054:.046))*H(.003,.039,r)*(1-H(-.097,-.046,i));u[p]=f.x*o*(n?.006:.0042),u[p+1]=(.086-r)*.042*o,u[p+2]=f.z*o*(n?.0068:.0053),u[p+3]=t+1}else a<-.046?(b=h[e+`1`],x=H(n?-.066:-.049,n?.066:.049,i)):a<.046?(b=h[e+`1`],S=h[e+`2`],C=H(-.046,.046,a),x=1-C):(b=h[e+`2`],S=h[e+`3`],m.copy(d).applyMatrix4(Ce[t].lower),C=.83*H(-.036,.017,-m.y-(n?.113:.088)),x=1-C)}else if(r===`3`){let n=H(.012,.045,_);u[p]=.0017*n,u[p+1]=-.0017*n*H(-.04,-.012,v),u[p+2]=.097*y*n,u[p+3]=t+1,b=h[e+`2`],x=.28*(1-H(-.022,.013,_))*H(-.033,-.004,v)}}x<1e-5&&(b=S,x=C,C=0),x<1e-5||(o[p]=b,o[p+1]=x,o[p+2]=S,o[p+3]=C,d.applyMatrix4(ye(a)).toArray(s,l*3),f.transformDirection(ye(a)).toArray(c,l*3))}e.setAttribute(`skinPoint`,new p(s,3)),e.setAttribute(`skinAxis`,new p(c,3)),e.setAttribute(`skinLink`,new p(o,4)),e.setAttribute(`skinFlex`,new p(u,4))}var{sin:K,cos:q,PI:Te,abs:J,max:Y,min:Ee,exp:De}=Math,Oe=Te*2,ke=e=>Y(0,Ee(1,e)),X=(e,t,n)=>{let r=ke((n-e)/(t-e));return r*r*(3-2*r)},Z=e=>De(-e*e),Q=(e,t,n)=>e+(t-e)*n;function Ae(e,t){let n=Ee(e.length-2,Math.floor(Y(0,t))),r=t-n,i=e[Y(0,n-1)],a=e[n],o=e[n+1],s=e[Ee(e.length-1,n+2)];return a.map((e,t)=>{let n=.45*(o[t]-i[t]),c=.45*(s[t]-a[t]),l=o[t]-e;return e+r*(n+r*(3*l-2*n-c+r*(-2*l+n+c)))})}var $=class{xyz=[];pigment=[];triangles=[];point(e,t){return this.xyz.push(e.x,e.y,e.z),this.pigment.push(ke(t))-1}strip(e,t,n,r){this.triangles.push(e,t,n,e,n,r)}sweep(e,t,n,r=!0){let i=this.pigment.length;for(let r=0;r<t.length;r++){let i=this.pigment.length;for(let i=0;i<e;i++)this.point(...n(t[r],Oe*i/e));if(r)for(let t=0;t<e;t++){let n=i+t,r=i+(t+1)%e;this.strip(n-e,r-e,r,n)}}if(r)for(let n of[i,i+e*(t.length-1)]){let t=new l;for(let r=0;r<e;r++)t.add(new l().fromArray(this.xyz,(n+r)*3));let r=this.point(t.multiplyScalar(1/e),this.pigment[n]);for(let t=0;t<e;t++){let a=n+t,o=n+(t+1)%e;n===i?this.triangles.push(r,o,a):this.triangles.push(r,a,o)}}}emit(e,t,n,r){if(!this.xyz.length)return;let i=new c;i.setAttribute(`position`,new p(Float32Array.from(this.xyz),3)),r===void 0&&i.setAttribute(`coat`,new p(Float32Array.from(this.pigment),1)),i.setIndex(this.triangles),i.computeVertexNormals(),e(t,i,r===void 0?0:-1,r,n)}};function je(e,t=1){return Array.from({length:(e.length-1)*t+1},(e,n)=>n/t)}var Me=[[-.333,.434,-.333,.422,.008],[-.323,.476,-.32,.376,.056],[-.298,.508,-.298,.336,.09],[-.261,.532,-.259,.324,.111],[-.218,.544,-.221,.327,.115],[-.171,.547,-.178,.343,.106],[-.11,.546,-.119,.351,.091],[-.048,.54,-.049,.336,.095],[.018,.539,.014,.31,.105],[.075,.546,.072,.291,.111],[.119,.554,.123,.281,.11],[.154,.559,.168,.277,.105],[.187,.56,.207,.279,.096],[.217,.555,.247,.29,.088],[.246,.541,.28,.309,.081],[.275,.518,.303,.338,.072],[.299,.486,.315,.366,.057],[.316,.452,.321,.395,.035],[.323,.427,.324,.418,.006]],Ne=[[.124,.47,.216,.342,.036],[.119,.516,.271,.327,.084],[.152,.546,.3,.357,.103],[.18,.571,.323,.402,.113],[.207,.599,.341,.45,.115],[.235,.631,.362,.492,.11],[.266,.659,.385,.524,.1],[.303,.685,.405,.547,.094],[.334,.693,.422,.57,.083],[.362,.692,.427,.6,.064],[.39,.679,.418,.629,.034],[.406,.658,.411,.647,.008]],Pe=new l(.223,.448,0);function Fe(e,t,n){let r=.011*K(42*e+19*n+24*t)+.006*q(108*e-43*n+93*t)+.004*K(208*e+61*t-20*n),i=.343+.038*Z((e+.093)/.098)+.085*X(.103,.33,e)-.041*Z((e+.236)/.075),a=.46+.51*X(.332,.526,t)+.049*K(e*14+3*n),o=.46*Z((e+.4*t-.366)/.041)*Z((t-.419)/.088);return X(-.053,.047,t-i+r)*a*(1-o)*(1-.64*Z((e-.282)/.069)*Z((t-.404)/.068))}function Ie(e,t,n){let[r,i,a,o,s]=Ae(e?Ne:Me,t),c=q(n),u=K(n),d=.5-.5*c,f=Q(r,a,d),p=Q(i,o,d),m=s*(1+(e?.054:.089)*c);if(e){let e=Z((t-4.7)/3)*(.0041*q(9*n+.51*t)+.0021*K(15*n-.4*t));m+=e,f-=.005*K(11*n+t*.58)*Z((t-5)/3),p-=.011*Z((t-3.4)/1.7)*d**3}else{let e=f+.58*(p-.448)-.198;m+=.024*Z(e/.048)*Z((p-.469)/.076),m-=.004*Z((e+.059)/.021)*Z((p-.465)/.058),m+=.01*Z((f-.054)/.072)*Z((p-.415)/.057),m+=.017*Z((f+.22)/.078)*Z((p-.421)/.092),m-=.009*Z((f+.086)/.044)*Z((p-.403)/.038),m-=.01*Z((f-.204)/.062)*Z((p-.296)/.057),m+=.0017*q(134*f-28*p)*Z((f+.014)/.115)*Z((p-.408)/.068),p+=.004*Z((J(u)-.43)/.25)*Z((f+.2)/.08)*Y(0,c),p-=.005*Z((J(u)-.4)/.28)*Z((f-.16)/.115)*Y(0,-c)}let h=u*m,g=.012*K(41*f+18*h+24*p)+.005*q(117*f-43*h+93*p)+.004*K(223*f+61*p-20*h),_=0;e?(_=X(-.34,.22,c-.005+.14*K(2.6*t+.6*u)+g*7-.15*Z((t-4)/1.8))*(.55+.38*X(-.03,.89,c)),_*=1-.44*Z((t-5.9)/.77)*Z((c-.35)/.45)):_=Fe(f,p,h);let v=new l(f,p,h);return e&&v.sub(Pe),[v,ke(_+g*1.44)]}var Le=[[[-.079,-.037,.008,.007,-.021],[-.062,-.029,.044,.027,-.014],[-.037,-.015,.06,.042,-.008],[.001,-.002,.068,.048,-.005],[.028,.002,.068,.046,-.008],[.069,-.003,.063,.043,-.005],[.104,-.008,.052,.037,-.003],[.135,-.007,.041,.032,0],[.162,-.004,.032,.027,0],[.181,-.005,.023,.019,0],[.199,-.003,.005,.005,0]],[[-.034,.001,.005,.005,0],[-.022,-.002,.024,.021,0],[.003,-.002,.033,.026,0],[.027,.001,.032,.024,0],[.059,.006,.026,.021,0],[.101,.005,.021,.018,0],[.139,.002,.017,.015,0],[.159,-.002,.018,.016,0],[.179,-.003,.022,.018,0],[.195,0,.015,.013,0],[.204,0,.004,.004,0]],[[-.021,-.001,.005,.005,0],[-.011,-.003,.019,.016,0],[.004,-.004,.023,.018,0],[.025,-.002,.019,.017,0],[.049,.002,.017,.015,0],[.073,.004,.021,.018,0],[.091,.004,.023,.019,0],[.109,.005,.005,.005,0]]],Re=[[[-.055,.007,.007,.006,-.036],[-.04,.006,.036,.022,-.035],[-.024,.005,.052,.035,-.031],[.006,.002,.066,.044,-.022],[.039,-.01,.082,.051,-.012],[.082,-.018,.085,.055,-.008],[.122,-.017,.074,.05,-.006],[.163,-.011,.06,.04,-.005],[.195,-.004,.045,.034,-.003],[.22,-.002,.029,.024,-.001],[.241,-.004,.006,.006,0]],[[-.037,.003,.007,.006,0],[-.026,.002,.026,.024,0],[.001,.001,.041,.031,0],[.033,.003,.048,.034,0],[.07,.002,.044,.032,0],[.113,-.002,.034,.024,0],[.146,-.004,.026,.018,0],[.177,-.006,.022,.017,0],[.196,-.004,.021,.018,0],[.212,-.002,.014,.014,0],[.221,0,.005,.004,0]],[[-.027,-.012,.005,.005,0],[-.017,-.009,.016,.014,0],[0,-.004,.021,.018,0],[.027,-.001,.019,.016,0],[.063,.001,.015,.014,0],[.096,.003,.017,.015,0],[.114,.003,.022,.018,0],[.129,.004,.006,.005,0]]];function ze(e,t,n){let r=(t?`h`:`f`)+(n>0?`r`:`l`),i=t?Re:Le,a=new $,o=t?[.205,.196,.113]:[.169,.181,.088],s=o.map((e,t)=>be(r+`0`,r+t)),c=s.map(e=>new l(0,-1,0).transformDirection(e)),u=s.map(e=>new l().setFromMatrixPosition(e)),d=[0,o[0],o[0]+o[1]],f=[];for(let e=0;e<3;e++){let n=i[e];for(let t of je(n,2)){let r=Ae(n,t);e>0&&r[0]<.008||e<2&&r[0]>o[e]-.008||f.push({k:e,t,row:r})}if(e<2){let r=e===0?t?.044:.033:.022,i=e===0?t?.034:.027:.019;f.push({k:e,t:n.length-2,row:[o[e],e===0?-.002:-.004,r,i,0]})}}a.sweep(16,f.map((e,t)=>t),(e,r)=>{let{k:i,t:a,row:o}=f[e],[p,m,h,g,_]=o,v=q(r),y=K(r)*n,b=Z((p-.092)/.063),x=v+(t?.29:-.21)+.31*(p-.086)/.094,S=i===0?b*y*(.103-.14*Z(x/.22)+.038*q(3*r)):0,C=i===1?Z((p-.113)/.062)*(.048*q(3*r)-.085*Z((v+.49)/.24)):0,w=m+v*h*(1+S*.5+C),T=_*n+K(r)*g*(1+S+C),E=.009*q(74*p+3*r)+.007*K(r*4-.31*a*n),D=0;if(i===0){let e=t?.4:-.475,r=Fe((t?-.222:.225)+w*q(e)+p*K(e),(t?.46:.455)+w*K(e)-p*q(e),T+.082*n),i=t?.142-.021*v:.126-.033*v;D=Q(r,(.28+.17*y-.085*v)*(1-X(i-.072,i+.039,p+E)),X(.044,.148,p))*(.77+.23*X(-.82,.2,y))}else i===1&&(D=t?.095*Z((p-.055)/.052)*Y(0,-v):.018);let O=d[i]+p,k=new l(w,-p,T).applyMatrix4(s[i]);for(let e=1;e<=2;e++){let n=O-d[e],r=e===1?t?.075:.048:.046;if(J(n)>=r)continue;let i=.5+.5*n/r,a=c[e-1].clone().lerp(c[e],i).normalize();k.copy(u[e]).addScaledVector(c[e-1],-r*(1-i)*(1-i)).addScaledVector(c[e],r*i*i),k.x-=a.y*w,k.y+=a.x*w,k.z+=T}return[k,D]});let m=a.pigment.length;a.emit((n,r,i,a,o)=>{let s=new Float32Array(m);for(let e=0;e<s.length;e++){let n=f[e<m-2?Math.floor(e/16):e===m-2?0:f.length-1],r=d[n.k]+n.row[0];s[e]=Q(t?.016:.012,.006,X(.095,.279,r))}r.setAttribute(`furLength`,new p(s,1)),e(n,r,i,a,o)},r+`0`,t?.016:.012),Be(e,r,t,n)}function Be(e,t,n,r){let i=new $,a=new $,o=new $,s=n?.941:1,c=n?.982:1,u=(e,t,n,r,i)=>{e.sweep(n,je(t),(e,n)=>{let[a,o,u,d]=t[e];return[new l(a*s,o+u*q(n),c*(r+d*K(n))),i]})};u(i,[[-.028,-.023,.009,.012],[-.024,-.015,.019,.022],[-.014,-.008,.03,.028],[.002,-.007,.031,.032],[.014,-.009,.029,.034],[.026,-.014,.023,.036],[.037,-.018,.019,.031],[.046,-.022,.01,.021]],14,0,.009),u(a,[[-.019,-.037,.001,.004],[-.013,-.037,.004,.013],[.001,-.038,.003,.016],[.012,-.038,.003,.012],[.016,-.037,.001,.006]],10,0,0);for(let e of[-1.5,-.5,.5,1.5]){let t=J(e)>1,n=e*.0186,r=t?.054:.065,s=t?.0112:.0125,c=t?0:.004;u(i,[[.006,-.022,.008,.006],[.019,-.015,.021,s*.91],[r-.022,-.017,.021+c,s],[r-.012,-.019,.019+c*.5,s],[r-.004,-.024,.014,s*.91],[r,-.027,.007,.006]],10,n,t?.066:.039),u(a,[[r-.032,-.037,.001,.003],[r-.021,-.037,.004,.006],[r-.013,-.038,.003,.005],[r-.009,-.037,.001,.003]],7,n,0),u(o,[[r-.008,-.022,.004,.004],[r-.001,-.023,.0042,.0035],[r+.004,-.026,.003,.0028],[r+.008,-.033,7e-4,8e-4]],6,n,0)}if(i.emit(e,t+`3`,.005),a.emit(e,t+`3`,0,5784378),o.emit(e,t+`3`,0,8877415),!n){let n=new $;u(n,[[-.003,-.031,.003,.003],[.006,-.037,.005,.004],[.01,-.042,.003,.003],[.009,-.049,7e-4,9e-4]],6,-.013*r,0),n.emit(e,t+`2`,0,6113592)}}function Ve(e){let t=e=>.033+.013*Z((e-.54)/.305)-.024*X(.76,1.048,e);for(let n=0;n<8;n++){let r=new $;r.sweep(14,[-.024,-.017,-.01,.006,.033,.051,.064,.072,.076],(e,r)=>{let i=Y(0,(n+e/.054)/8),a=X(-.025,-.006,e)*(1-X(.061,.077,e)),o=Y(.001,t(i)*(.12+.88*a)),s=q(r),c=1+.067*q(r*5+i*9)+.048*K(r*3-i*14),u=1-X(-.46,.25,s+.16*K(i*9)),d=i+.037*q(r*3+i*7)+.025*K(r*4+i*3),f=(.14+.77*u)*(1-X(.64,.9,d)),p=ke((i-.75)/.3)**2,m=.01*p,h=.015*p+.003*K(12*i);return[new l(o*s*c-m,-e+.004*p,o*K(r)*c+h),f]}),r.emit(e,`tail`+n,n===7?.021:.025)}}var He=e=>[[.152,.576,0,0,1,0],[.18,.565,.077*e,.1,.7,e],[.238,.526,.129*e,.5,.35,e],[.303,.486,.123*e,.7,.2,e],[.333,.432,.094*e,1,0,e],[.336,.37,.048*e,1,0,e],[.299,.312,0,1,-1,0]];function Ue(e){let t=new $,n=new $,r=new $,i=new $;function a(e,i,a=0,o=.005){let s=je(e,3),c=t=>new l(...Ae(e,t).slice(0,3));for(let u=0;u<s.length;u++){let d=s[u],f=c(d),p=Ae(e,d),m=c(Ee(e.length-1,d+.01)).sub(c(Y(0,d-.01))).normalize(),h=new l(p[3],p[4],p[5]).normalize(),g=m.clone().cross(h).normalize(),_=g.clone().cross(m);f.addScaledVector(_,a);let v=o+(o>.01?.006*Z((f.y-.41)/.061):0);for(let[e,a,o,s,c]of[[n,-1,-.86,-v,.002],[t,-.86,.52,.002,.002],[r,.52,.68,.002,.002],[t,.68,.86,.002,.002],[n,.86,1,.002,-v],[n,1,-1,-v,-v]]){let r=f.clone().addScaledVector(g,a*i).addScaledVector(_,s),l=f.clone().addScaledVector(g,o*i).addScaledVector(_,c),d=e.point(r,0);if(e.point(l,0),u){let r=e===n?6:e===t?4:2;e.strip(d-r,d+1-r,d+1,d)}}}}for(let e of[-1,1])a(He(e),.018,0,.012),a([[.213,.267,0,0,-1,0],[.131,.277,.046*e,0,-1,.52*e],[.085,.319,.087*e,0,-.7,e],[.035,.378,.116*e,0,-.15,e],[-.074,.425,.098*e,0,.11,e],[-.161,.445,.125*e,0,.24,e],[-.221,.466,.138*e,0,.34,e],[-.298,.455,.109*e,-1,.16,e],[-.345,.448,0,-1,0,0]],.012),a([[.162,.568,.039*e,0,1,e*.33],[.095,.558,.037*e,0,1,e*.27],[.012,.551,0,0,1,0],[-.089,.546,-.042*e,0,1,-.44*e],[-.169,.526,-.087*e,0,.87,-e],[-.221,.467,-.141*e,0,.47,-e]],.011,e>0?.004:0);a([[.299,.312,0,1,-1,0],[.272,.289,0,1,-1,0],[.213,.267,0,0,-1,0]],.022),i.sweep(6,Array.from({length:17},(e,t)=>t*Oe/16),(e,t)=>{let n=.016+.0028*q(t);return[new l(-.359+n*q(e),.448+.0028*K(t),n*K(e)),0]},!1),n.emit(e,`body`,0,2237225),t.emit(e,`body`,0,0xb6361d),r.emit(e,`body`,0,0xeac27a),i.emit(e,`body`,0,0x9d9384)}function We(e,t){let n=new $,r=new $;n.sweep(34,je(Me,3),(e,t)=>Ie(!1,e,t)),r.sweep(30,je(Ne,3),(e,t)=>Ie(!0,e,t));let i=He(1),a=je(i,6).map(e=>new l(...Ae(i,e).slice(0,3))),o=(t,n,r,i,o=.016)=>{let s=n.attributes.position,c=new l,u=new Float32Array(s.count);for(let e=0;e<s.count;e++){c.fromBufferAttribute(s,e),t===`neck`&&c.add(Pe),c.z=J(c.z);let n=1/0;if(c.x>.085)for(let e of a)n=Ee(n,e.distanceToSquared(c));u[e]=o*(.52+.48*X(.02,.041,Math.sqrt(n)))}n.setAttribute(`furLength`,new p(u,1)),e(t,n,r,i,o)};n.emit(t?o:e,`body`,.016),r.emit(t?o:e,`neck`,.023);for(let t of[-1,1])ze(e,!1,t),ze(e,!0,t);Ve(e),t&&Ue(e)}function Ge(e){let{position:t,normal:n,paint:r,hair:i}=e.attributes,a=e.index,o=e=>new l().fromBufferAttribute(t,e),s=[],u=[],d=[],f=[],m=[],h=17723,g=()=>(h=Math.imul(h,1664525)+0x3c6ef35f>>>0)/4294967296,_=new l,y=new l,b=new l,x=new l;for(let e=0;e<a.count;e+=3){let t=a.getX(e),c=a.getX(e+1),l=a.getX(e+2),p=i.getX(t);if(i.getY(t)<.002||r.getW(t)<0||p===3)continue;let h=o(t),v=o(c),S=o(l),C=_.subVectors(v,h).cross(y.subVectors(S,h)).length()*.5,w=Math.floor(C*(p===2?135e3:p===1?50600:p===0?18500:10600)+g());for(let e=0;e<w;e++){let e=Math.sqrt(g()),a=1-e,o=e*g(),_=e-o,C=h.clone().multiplyScalar(a).addScaledVector(v,o).addScaledVector(S,_),w=(i.getY(t)*a+i.getY(c)*o+i.getY(l)*_)*(.84+.42*g());if(w<.0024)continue;let T=r.getW(t)*a+r.getW(c)*o+r.getW(l)*_;x.set(0,0,0);for(let e of[t,c,l])x.addScaledVector(y.fromBufferAttribute(n,e),e===t?a:e===c?o:_);x.normalize(),y.set(p>=4?-.12:-.76,p===2&&C.y>.067?.84:p===2?-.28:-.73,(p===2?C.z*3:0)+.12*(g()-.5)),b.crossVectors(x,y).normalize().multiplyScalar((.17+g()*.24)*(p===2?73e-5:.001));let E=.12+.23*g(),D=.76+.37*g(),O=y.set(g()-.5,g()-.5,g()-.5).multiplyScalar(.23),k=u.length/3;s.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4);for(let e=0;e<5;e++){let t=e===4?1:e>=2?.57:0,n=(e%2?-1:1)*(1-t*t),r=C.clone().addScaledVector(b,n),i=x.clone().addScaledVector(O,.11+.89*t).normalize();u.push(r.x,r.y,r.z),d.push(i.x,i.y,i.z),f.push(1,1,1,T),m.push(p,w,E+(D-E)*t)}}}let S=new c;return S.setAttribute(`position`,new v(u,3)),S.setAttribute(`normal`,new v(d,3)),S.setAttribute(`paint`,new v(f,4)),S.setAttribute(`hair`,new v(m,3)),S.setIndex(s),S.userData.strands=u.length/15,S.setAttribute(`gaze`,new p(new Float32Array(u.length),3)),S}var Ke=`// Bind-space linear blend skinning. The original local transform supplies
// the residual weight; static details, eyes and rigid teeth take the fast path.
in vec4 skinLink;
in vec3 skinPoint,skinAxis;
in vec4 skinFlex;
uniform mat4 skinBones[32];
uniform vec4 muscleLoad;

void deformBody(mat4 rigid,inout vec3 world,inout vec3 normalOut){
 if(skinLink.y>0.){
   mat4 m=skinLink.y*skinBones[int(skinLink.x)];
   if(skinLink.w>0.)m+=skinLink.w*skinBones[int(skinLink.z)];
   float keep=max(0.,1.-skinLink.y-skinLink.w);
   world=world*keep+(m*vec4(skinPoint,1.)).xyz;
   normalOut=normalize(normalOut*(keep*length(rigid[0].xyz))+mat3(m)*skinAxis);
 }
 if(skinFlex.w>0.){
   float force=muscleLoad[int(skinFlex.w)-1];
   world+=mat3(rigid)*skinFlex.xyz*force;
 }
}
`,qe=`in vec3 position;
in vec3 normal;
in vec4 paint;
in vec3 hair,gaze;
out vec3 optical;
uniform float pant;
uniform vec2 earMotion;
/*SKIN*/
uniform mat4 projectionMatrix,viewMatrix;
uniform mat4 joints[32];
uniform float layers,run,blink;
out vec3 p,n,local,axis;
out vec4 pigmentation;
out float level,fur;
flat out float fibre,zone;
out vec3 tangent;
void main(){
 mat4 bone=joints[int(hair.x+.5)];
 zone=hair.x;
 fibre=step(.1,hair.z);
 vec3 root=position;
 optical=gaze;
 if(paint.w> -6.5&&paint.w!= -2.)root+=.001*gaze*blink;
 if(paint.w== -5.){
    root.x+=pant*.019*smoothstep(.042,.118,position.x);
    float tip=smoothstep(.105,.137,root.x);
    root.y-=pant*.019*tip;
    root.z+=pant*.0035*tip*(.51+.49*sin(time*11.));
 }
 if(zone==2.&&root.y>.062){
   float h=max(0.,root.y-.062);
   float back=run*(.37+.048*sin(time*17.+sign(root.z)))+(root.z>0.?earMotion.x:earMotion.y);
   root+=h*vec3(-sin(back),cos(back)-1.,sign(root.z)*back*.31);
 }
 vec3 w=(bone*vec4(root,1.)).xyz;
 vec3 N=normalize(mat3(bone)*normal);
 deformBody(bone,w,N);
 if(paint.w< -6.5)w=mix(w,(joints[3]*vec4(root-vec3(.022,-.049,0.),1.)).xyz,gaze.x);
 #ifdef OUTER_COAT
 float t=float(gl_InstanceID+1)/max(layers-1.,1.);
 #else
 float t=0.;
 #endif
 if(fibre>.5)t=hair.z;
 level=t;
 float breeze=sin(time*3.+w.x*17.+w.z*13.)*.21+run*(.47+.12*sin(time*23.+w.y*14.));
 vec3 grooming=vec3(-.97,-.31-.56*smoothstep(.1,.29,position.x),position.z*.35);
 if(zone==1.)grooming=vec3(-.47,-.95,position.z*2.4);
 if(zone==2.){
   grooming=vec3(-.95,-.32,position.z*4.);
   float brow=smoothstep(.012,.042,position.y);
   grooming.y+=brow*.84-.33*smoothstep(.026,.068,abs(position.z));
   if(position.x>.077)grooming=vec3(-.82,-.15,position.z*4.);
   if(position.y>.066)grooming=vec3(-.22,.83,position.z*2.);
 }
 if(zone>3.5)grooming=vec3(-.125,-1.,.04);
 if(zone>11.5&&skinLink.y>0.){
   vec3 down=(skinBones[int(skinLink.x)]*vec4(0.,-1.,0.,0.)).xyz;
   grooming=mix(grooming,transpose(mat3(bone))*down,skinLink.y);
 }
 vec3 flow=normalize(mat3(bone)*grooming);
 vec3 laid=flow-N*dot(N,flow);
 tangent=normalize(laid+.4*N);
 float variation=sin(167.*position.x+87.*position.y+116.*position.z);
 float lengthScale=.95+.085*variation;
 w+=t*hair.y*lengthScale*(zone==2.?.73:1.)*(N*(.96-.26*t)+(laid+vec3(.0,-.18,.23*breeze+.092*variation))*t);
 w-=normalize(joints[0][0].xyz)*run*hair.y*t*t*.27;
 p=w;n=N;axis=normal;local=position;
 pigmentation=paint;fur=hair.y;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}
`,Je=`in vec3 p,n,local,axis;
in vec4 pigmentation;
in float level,fur;
flat in float fibre,zone;
in vec3 tangent;
uniform float variant,blink;
uniform vec2 fixation;
in vec3 optical;
uniform sampler2D wool,actorMap;
uniform mat4 actorSun;
uniform sampler3D probes;
out vec4 color;
float luma(vec3 rgb){return dot(rgb,vec3(.24,.66,.1));}
vec3 sampleWool(vec2 uv,float k){
 vec2 at=vec2(mod(k,2.),floor(k*.5));
 return texture(wool,(at+.02+.96*fract(uv))*.5).rgb;
}
// Filter the caster footprint in light space, including the fractional
// position between samples. Near the dog a forest texel can span 23 mm.
float softShadow(sampler2D map,vec3 q,float pitch,float bias){
 if(inside(q)<.5)return 1.;
 vec2 cell=q.xy/pitch-.5;
 vec2 sub=fract(cell)-.5;
 vec2 origin=(floor(cell)+.5)*pitch;
 vec2 lo=.5*sq(.5-sub.x)*vec2(1.,0.)+.5*sq(.5-sub.y)*vec2(0.,1.);
 vec2 hi=.5*(.5+sub)*(.5+sub);
 vec2 mid=vec2(1.)-lo-hi;
 float sum=0.;
 for(int y=-1;y<=1;y++){
   float wy=y<0?lo.y:y==0?mid.y:hi.y;
   for(int x=-1;x<=1;x++){
     float wx=x<0?lo.x:x==0?mid.x:hi.x;
     sum+=wx*wy*step(q.z-bias,texture(map,origin+vec2(x,y)*pitch).r);
   }
 }
 return sum;
}
void main(){
 vec3 N=normalize(n),V=normalize(eye-p);
 float mask=pigmentation.a;
 vec3 base=pigmentation.rgb;
 float scatter=0.;
 if(fur>.00001){
   // A flow chart in metres for each anatomical region. The fine undercoat,
   // coarse clumps and projecting tips share the same curved follicle paths.
   vec2 uv;
   if(zone==2.||zone==3.){
     float arc=atan(local.z,local.x+.017)*.081;
     float z=abs(local.z);
     float cheek=local.y+.096*local.x+.23*z;
     float ridge=exp(-sq((local.x-.058)*42.)-sq((z-.044)*72.));
     float funnel=exp(-sq((local.y-.011)*35.));
     uv=vec2(cheek+.008*ridge-.014*funnel,abs(arc)-.81*local.x-.36*local.y);
     if(local.y>.055||z<.026&&local.y>.001){
       uv=vec2(arc+.22*local.x+.006*sin(38.*local.y+arc*19.),local.y-.36*local.x);
     }
     if(local.x>.076||zone==3.)uv=vec2(local.y+.42*z+.19*local.x,1.4*z-local.x-.24*local.y);
     if(local.y>.064)uv=vec2(local.z+.16*local.x+.065*local.y,local.y-.3*local.x);
   }else if(zone==1.){
     float around=atan(local.z,.743*local.x-.67*local.y)*.109;
     float down=-.69*local.x-.72*local.y;
     uv=vec2(around-.011*sin(around*32.)*sin(down*16.),down);
   }else if(zone<.5){
     float across=atan(local.y-.414,abs(local.z)+.018)*.115;
     uv=vec2(across-.35*local.x-.012*sin(17.*local.x+5.*across),-local.x-.32*across);
     if(local.x>.235)uv=vec2(local.z+.21*local.x,-local.y);
   }else uv=vec2(atan(local.z,local.x+.0001)*.043,-local.y);
   float tuft=noise(uv*vec2(111.,47.));
   uv.x+=.00185*(tuft-.5)+.0016*sin(134.*uv.y+uv.x*91.);
   float clump=noise(uv*vec2(276.,65.));
   uv.x+=.00073*clump;
   float lock=noise(uv*vec2(787.,139.));
   vec2 root=uv*vec2(2180.,514.);
   float tip=noise(root+vec2(.46*lock,1.8*clump));
   float fuzz=noise(vec2(root.x*.71-root.y*.34,root.y*1.3));
   float detail=1.-smoothstep(.8,3.8,fwidth(root.x)+fwidth(root.y));
   float density=tip*.52+clump*.17+lock*.16+fuzz*.15;
   if(fibre<.5&&level>.001&&density<.302+.476*level)discard;
   vec2 st=uv*vec2(4.21,3.84);
   float a=luma(sampleWool(st,3.));
   float b=luma(sampleWool(st+.1,variant));
   vec3 dark=variant<.5?vec3(.017,.019,.023):variant<1.5?vec3(.135,.141,.148):vec3(.271,.065,.025);
   float markings=clamp(mask+(clump-.5)*.18+(tip-.5)*.098,0.,1.);
   if(mask>=0.){
      vec3 winter=vec3(.86,.83,.77)*(.35+.76*a);
      vec3 back=dark*(.26+pow(b,1.5)*(variant<.5?8.:2.46));
      base=mix(winter,back,smoothstep(.16,.93,markings));
   }
   float streak=mix(.59,1.34,lock)*(.79+.39*clump)*(.84+.29*tuft);
   base*=mix(.74,1.,level)*(.88+.19*tip)*mix(1.,streak,.21+.24*detail);
   if(fibre>.5)base*=.89+.19*tip+.13*fuzz;
   if(zone==2.){
     vec3 offset=(abs(local)-vec3(.058,.0194,.0445))/vec3(.031,.021,.022);
     base*=1.-.30*exp(-dot(offset,offset));
   }
   // Snow collects on upward guard hairs.
   float fleck=smoothstep(.88,.987,noise(uv*690.))*smoothstep(.05,.68,N.y)*(.085+.745*tip)*snowAmount;
   base=mix(base,vec3(.89,.94,1.),fleck);
   N=normalize(N+vec3(.14*(tip-.5),.25*(clump-.5),.12*(tip*clump-.4)));
   scatter=pow(1.-abs(dot(N,V)),2.)*(.16+.31*level);
 }
 if(fur<.00001&&zone==0.&&mask<0.){
    vec2 weave=vec2(local.x*.84-local.y*.51,local.z*.56+local.y*.83)*2450.;
    float textile=sin(weave.x)*cos(weave.y);
    base*=.92+.13*textile*(1.-smoothstep(1.,5.,length(fwidth(weave))))+.14*noise(weave*.29);
 }
 vec3 uvw=cabinProbeUV(p+N*.11);
 vec3 gi=texture(probes,clamp(uvw,.0,1.)).rgb;
 float edge=cabinProbeEdge(p);
 gi=trail>.5?texture(probes,field(p+N*.12)).rgb:mix(gi,vec3(.4,.525,.73),edge);
 bool closeUp=distance(eye,p)<3.6;
 vec3 lightCoord=lightPos(p+N*.009);
 float s=closeUp?softShadow(shade,lightCoord,texel,.00018):visibleAt(lightCoord);
 float nl=sat((dot(N,sun)+.24)*.806);
 vec3 q=(actorSun*vec4(p+N*.006,1.)).xyz*.5+.5;
 if(closeUp)s*=.105+.895*softShadow(actorMap,q,1./1024.,trail>.5?.00024:.000115);
 else if(inside(q)>.5){
    float shade=0.;
    for(int j=0;j<4;j++)shade+=step(q.z-.00011,texture(actorMap,q.xy+vec2(j%2,j/2)*.00095).r);
    s*=.075+.925*shade*.25;
 }
 vec3 c=base*(gi*ambient*(.81+.31*N.y)+s*nl*direct);
 vec3 H=normalize(V+sun);
 if(fur>.00001){
   c+=scatter*(vec3(.15,.19,.26)*ambient+direct*pow(sat(dot(V,-sun)),6.)*s*.69);
   float longGloss=pow(max(0.,1.-sq(dot(H,normalize(tangent)))),12.);
   c+=direct*s*(.011*pow(sat(dot(H,N)),16.)+.046*longGloss*nl*(.35+.65*level));
 }else{
   if(mask< -2.5&&mask> -3.5){
     // Leather of the nose, broken up by cells on the rhinarium.
     vec2 cell=vec2(local.z,local.y-.55*local.x)*1270.;
     float grain=noise(cell)*.58+noise(cell*2.7)*.42;
     N=normalize(N+vec3(.051*(noise(cell+9.)-.5),.13*(grain-.5),.12*(noise(cell+3.)-.5)));
     c*=.52+1.05*grain;
   }
   vec3 R=reflect(-V,N);
   float clearcoat=.035+.4*pow(1.-abs(dot(V,N)),4.);
   c+=direct*.19*s*pow(sat(dot(H,N)),112.)+ambient*clearcoat*smoothstep(-.2,.78,R.y);
   if(mask< -1.5&&mask> -2.5){
     // Iris, pupil, limbal ring, a sky reflected over distant spruce, and
     // a film of moisture catching light just above the lower lid.
     vec2 disk=optical.xy-fixation+vec2(.28*sign(local.z),.25);
     float r=length(disk),a=atan(disk.y,disk.x);
     float aa=clamp(fwidth(r)*.62,.12,.85);
     float rays=noise(vec2(a*38.,r*.31))*.62+noise(vec2(a*17.,r*.72))*.38;
     vec3 iris=variant<.5?vec3(.135,.259,.324):variant<1.5?vec3(.28,.191,.07):vec3(.445,.165,.051);
     iris=mix(iris,vec3(.207,.137,.061),.29*(1.-smoothstep(4.2,5.46,r)));
     iris*=.44+1.03*rays;
     iris*=1.-.83*smoothstep(6.72,8.53,r+.35*(rays-.5));
     float pupil=4.85+night*1.38+.12*rays;
     vec3 pigment=mix(vec3(.0036,.0041,.0052),iris,smoothstep(pupil-aa,pupil+aa,r));
     pigment=mix(pigment,vec3(.026,.021,.021),smoothstep(8.31-aa,8.93+aa,r));
     float light=.13+.87*smoothstep(.66,9.15,optical.z-5.5*blink);
     float sky=smoothstep(.06,.28,R.y+.081*noise(R.xz*41.));
     vec2 plane=optical.xy*.061;
     vec2 glint=plane-vec2(-.128+sign(local.z)*.045+R.z*.093,.147+.044*R.y);
     float dotLight=exp(-dot(glint,glint)*430.);
     float gleam=pow(sat(dot(R,normalize(vec3(.54,.67,.53)))),106.);
     c=pigment*(gi*ambient*1.48+direct*s*nl*.74)*light;
     c+=ambient*(vec3(.027,.046,.071)*sky*(1.-.69*sat(R.y))+.009*sat(-R.y));
     c+=ambient*vec3(.72,.86,1.)*(.24*gleam+1.1*dotLight);
     c+=direct*pow(sat(dot(N,H)),250.)*s;
   }else if(mask< -2.5&&mask> -3.5){
     c+=ambient*vec3(.067,.085,.104)*pow(sat(R.y),5.);
   }else if(mask< -4.5&&mask> -5.5){
     float ridges=noise(local.xz*vec2(1678.,2170.));
     float exposure=smoothstep(.064,.124,local.x);
     c*=mix(.32,1.06,exposure)*(.86+.27*ridges);
     c+=ambient*vec3(.20,.051,.039)*exposure+.11*ambient*pow(sat(R.y),9.)*ridges;
   }else if(mask< -3.5)c*=.51+.28*sat(R.y);
   else if(luma(base)<.06)c+=vec3(.52,.67,.87)*pow(sat(dot(R,normalize(vec3(.22,.6,.78)))),48.)*.14;
 }
 color=vec4(air(c,p),1.);
}
`,Ye=new URL(`wool-BhZYOVTG.png`,import.meta.url).href,Xe=qe.replace(`/*SKIN*/`,Ke),Ze,Qe=new Map;function $e(e,t){if(Qe.has(t))return Qe.get(t);let n=[];function r(e,t,r,i=0xffffff,a=.012){n.push({joint:e,g:t,coat:r,color:i,length:a})}We(r,t),M(r);let i=0,a=0;for(let{g:e}of n)i+=e.attributes.position.count,a+=e.index?.count??e.attributes.position.count;let o=new Float32Array(i*3),s=new Float32Array(i*3),c=new Float32Array(i*3),l=new Float32Array(i*4),d=new Float32Array(i*3),f=new Uint32Array(a),m=0,h=0;for(let{joint:t,g:r,coat:i,color:a,length:p}of n){let n=e.indexOf(t);if(n<0||n>31)throw Error(`unknown bone `+t+` `+n);r.attributes.normal||r.computeVertexNormals();let g=r.attributes.position,_=r.attributes.normal,v=r.attributes.coat,y=new u(a);r.attributes.gaze&&o.set(r.attributes.gaze.array,m*3),s.set(g.array,m*3),c.set(_.array,m*3);for(let e=0;e<g.count;e++)y.toArray(l,4*(m+e)),l[4*(m+e)+3]=v?v.getX(e):i,d[3*(m+e)]=n,d[3*(m+e)+1]=r.attributes.furLength?.getX(e)??p,d[3*(m+e)+2]=r.attributes.blink?.getX(e)??0;for(let e=0;e<(r.index?.count??g.count);e++)f[h++]=m+(r.index?.getX(e)??e);m+=g.count}let g=new _;for(let[e,t,n]of[[`position`,s,3],[`normal`,c,3],[`paint`,l,4],[`hair`,d,3],[`gaze`,o,3]])g.setAttribute(e,new p(t,n));g.setIndex(new p(f,1)),we(g,e);let v=[];for(let e=0;e<a;e+=3)Math.max(d[3*f[e]+1],d[3*f[e+1]+1],d[3*f[e+2]+1])>=1e-4&&v.push(f[e],f[e+1],f[e+2]);let y={geo:g,furIndex:new p(Uint32Array.from(v),1)};return Qe.set(t,y),y}function et(a,o=!1,s=0,c=1){let u=he(),d=Object.keys(u.joints),{geo:f,furIndex:p}=$e(d,o),m=new _;m.setIndex(p);for(let e of Object.keys(f.attributes))m.setAttribute(e,f.attributes[e]);let h=xe(d),g=new l,v=new e,y=new e,b=Array.from({length:32},()=>new t);Ze||(Ze=new r().load(Ye),Ze.flipY=!1);let x=a.shader(Xe,Je,{side:2,uniforms:{...a.u,fixation:{value:y},pant:{value:0},earMotion:{value:new e},skinBones:{value:h.bones},muscleLoad:{value:u.muscleLoad},wool:{value:Ze},joints:{value:b},layers:{value:8},variant:{value:s},run:{value:0},blink:{value:0}}}),S=new n(f,x),C=a.shader(`#define OUTER_COAT 1
`+Xe,Je,{side:2,uniforms:x.uniforms}),w=new n(m,C);w.userData.dynamic=!0,w.frustumCulled=!1,w.renderOrder=1,a.scene.add(w),S.userData.dynamic=!0,S.frustumCulled=!1,S.renderOrder=1,a.scene.add(S);let T=o?null:new n(Ge(f),x);T&&(we(T.geometry,d),T.userData.dynamic=!0,T.frustumCulled=!1,T.renderOrder=2,a.scene.add(T));let E=x.uniforms,D=a.shader(Xe,`out vec4 col;void main(){col=vec4(1.);}`,{colorWrite:!1,side:2,uniforms:x.uniforms}),O=new n(f,D);f.instanceCount=1,O.frustumCulled=!1,a.cast.add(O);let k=e=>{E.layers.value=e,m.instanceCount=Math.max(0,e-1),w.visible=e>1,T&&(T.visible=e>1)};k(8);let A=(e,t,n,r,s=.2,l)=>{u.update(e,t,n,c,r,s,l),u.root.updateMatrixWorld(!0),d.forEach((e,t)=>b[t].copy(u.joints[e].matrixWorld)),h.update(b);let f=E.run.value=Math.min(1,t/7),p=(n+.773*c)%(10.61+c%3*.23),m=(e,t)=>Math.exp(-(((p-e)/t)**2)),_=e=>m(e,p<e?.041:.073);E.blink.value=Math.max(_(.24),_(4.38),_(7.78),.71*_(8.08)),E.earMotion.value.set(.21*m(1.72,.11)-.043*m(1.98,.14),.19*m(5.22,.105)-.061*m(5.42,.13)),E.pant.value=Math.min(1,Math.max(0,(-u.joints.jaw.rotation.z-.042)/.174)),g.copy(a.camera.position),u.joints.head.worldToLocal(g);let S=g.length();g.normalize();let w=(o?0:1-f)*i.smoothstep(g.x,.05,.81)*(1-i.smoothstep(S,2,4)),T=.43*m(2.7,.29)-.59*m(6.55,.19)+.26*m(6.88,.16);v.set(1.68*g.z*w+T+.063*Math.sin(n*2.73+c),1.03*g.y*w-.32*m(3.44,.39)-.21*f+.033*Math.sin(n*4.1)),y.lerp(v,1-Math.exp(-e*19)),x.uniformsNeedUpdate=C.uniformsNeedUpdate=D.uniformsNeedUpdate=!0};return{...u,mesh:S,u:E,setLayers:k,update:A}}export{et as t};