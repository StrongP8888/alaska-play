import{$ as e,A as t,B as n,C as r,D as i,F as a,G as o,I as s,K as c,L as l,M as u,N as d,O as f,Q as p,R as m,S as h,U as g,V as _,W as v,X as y,Y as b,Z as x,_ as S,a as C,b as w,c as T,et as E,f as D,g as O,h as ee,i as k,j as te,l as A,m as ne,nt as re,p as ie,q as ae,s as j,u as M,x as N,y as P,z as F}from"./index-8wNtVJsI.js";import{t as I}from"./score-DWeRaPXK.js";function L(e,t,n){let r=Math.max(0,-n+.6);return Math.min(r*.56,[4.6,3.3,13][e])*(1+.065*Math.sin(t*.28+n*.23))}var{sin:R,cos:z,hypot:B,min:V,max:H,abs:oe,exp:U,sqrt:se,atan2:W,PI:ce}=Math,G=ce/180,le=9.81,K=1/120,q=(e,t=0,n=1)=>H(t,V(n,e)),J=(e,t,n)=>e+(t-e)*(1-U(-.008333333333333333*n)),ue=(e,[t,n])=>H(0,t-e,e-n),de=()=>({x:0,y:0,z:0}),fe={spinner:.34,spoon:.54,jig:.84,fly:.06,plug:.17},pe={spinner:.92,spoon:1.05,jig:1.24,fly:.54,plug:1.34},me={spinner:.067,spoon:.048,jig:.039,fly:.11,plug:.076};function he(e,t=Math.floor(Math.random()*0xffffffff)){let n={stage:`ready`,t:0,age:0,range:0,biteWindow:0,slack:0,aim:0,power:0,current:0,twist:0,lure:de(),fish:de(),spot:de(),heading:0,depth:0,speed:0,line:0,tension:0,limit:0,lift:0,reel:0,slip:0,energy:1,weight:0,length:0,reason:``,hint:``},{lure:r,fish:i,spot:a}=n,o=de(),s=de(),c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=!1,_=!1,v=!1,y=0,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=1,O=!1,ee=0,k=0,te=!1,A=0,ne=0,re=0,ie=0,ae=0,j=0,M=0,N=0,P=0,F=0,I=0,he=()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296,Y=(t,n)=>L(e.target.site,t,n);function X(e){n.stage=e,n.age=0,n.hint=``}function Z(e){X(`lost`),n.reason=e,n.speed=n.slip=n.tension=0}function ge(){let t=e.target;X(`ready`),Object.assign(n,{aim:e.guided?t.angle:0,power:0,energy:1,lift:0,slip:0,reel:0,tension:0,speed:0,slack:0,line:.48,depth:0,reason:``,limit:e.lb*4.44822,biteWindow:e.guided?2.25:t.id===`grayling`?1:1.28}),c=f=p=m=h=b=y=x=S=C=T=0,_=v=g=O=te=!1,n.twist=A=k=ne=0,re=ie=ae=j=0,l=2*ce*he();let r=.5*(he()+he());n.length=Math.round(t.cm[0]+(t.cm[1]-t.cm[0])*r),n.weight=Math.round(100*(t.kg[0]+(t.kg[1]-t.kg[0])*r**1.6))/100;let w=t=>e.guided?0:(2*he()-1)*t;u=t.angle+w(4),d=t.distance+w(1.5),n.current=[.58,.34,.035][t.site]*(1+w(.2));let E=R(u*G),D=-z(u*G);Object.assign(a,{x:d*E,y:0,z:d*D});let ee=.5*(t.depth[0]+t.depth[1]);s.x=a.x-3.4*E+.69*n.current*(2+ee/fe[t.lures[0]]),s.z=a.z-3.4*D,s.y=-V(ee,Y(s.x,s.z)*.85),Object.assign(i,s),Object.assign(o,de()),n.heading=-ce/2,_e()}function _e(){let t=me[e.lure],i=5.2+15.3*n.power;F=G*n.aim,M=i*z(.645),N=i*R(.645),I=1.82-.44*n.power,P=(N+se(N*N+2*le*I))/le;for(let e=0;e<4;e++){let e=U(-t*P),n=I+(N+le/t)*(1-e)/t-le/t*P;P-=n/((N+le/t)*e-le/t)}n.range=1.68+M*(1-U(-t*P))/t,r.x=R(F)*1.68,r.z=-z(F)*1.68,r.y=I}function ve(){let t=me[e.lure],i=V(P,n.age),a=(1-U(-t*i))/t,o=1.68+M*a;r.x=R(F)*o,r.z=-z(F)*o,r.y=I+N*a+le/t*(a-i),n.line=H(.48,B(o-1.68,r.y-1.82)),n.speed=M*U(-t*i),n.age>=P&&(r.y=0,n.speed=0,m=-fe[e.lure],X(`retrieve`))}function ye(){let e=l+n.t;o.x=J(o.x,(s.x+R(e*.49)*.92-i.x)*1.75,3),o.z=J(o.z,(s.z+z(e*.66)*.61-i.z)*1.75,3),o.y=J(o.y,(s.y+z(e*1.12)*.09-i.y)*2.6,3),be()}function be(){let e=o;i.x+=K*e.x,i.z+=K*e.z,i.y=q(i.y+K*e.y,-Y(i.x,i.z)+.11,-.065);let t=W(e.x-n.current,-e.z)-n.heading;n.heading+=W(R(t),z(t))*K*6}function xe(e=r){return B(e.x-f*.95,e.z+1.92-.65*n.lift,e.y-1.35-1.52*n.lift)}function Se(t,a,c){let{target:l,lure:u,guided:d}=e,f=B(r.x,r.z),p=r.x/f,_=r.z/f;n.speed=J(n.speed,t,7.3);let v=n.current*(.7+.09*R(n.t*.87)-.17*q(n.speed)),y=c*.54,b=v-p*n.speed-_*y,x=-_*n.speed+p*y,S=B(b-n.current,x),C=fe[u]*(S/pe[u]-1)+.18*n.lift+a*.41;m=J(m,C,7),r.x+=K*b,r.z+=K*x;let w=H(.12,Y(r.x,r.z)-.07);r.y=q(r.y+m*K,-w,-.02),n.depth=-r.y,n.line=xe(),n.reel+=K*n.speed*8,n.tension=q(.12+S**2*.48+H(0,a)*.27,0,3);let T=r.x-i.x,E=r.y-i.y,D=r.z-i.z,O=B(T,E,D),ee=ue(n.speed,l.speed),te=ue(n.depth,l.depth),A=B(r.x-s.x,r.z-s.z)<(d?8.6:5.6),ne=n.speed>.14||oe(a)>.65;k=ne?.78:H(0,k-K);let M=!ne&&k>0&&u!==`spinner`,N=u===`fly`&&S>.06,P=ne||M||N;if(A&&(re+=K),A&&te<.11&&(ie+=K,n.speed>l.speed[1]&&(ae+=K),n.speed<l.speed[0]&&!M&&!N&&(j+=K)),f<2.55||r.z>-.7||n.age>65||oe(r.x)>29){re<.55?Z(`餌沒經過魚群。重新對準標點，留意拋投的距離與角度。`):ie<.45?Z(`餌錯過了魚層。先看深度，再用停收下沉或輕提竿尖調整。`):ae>ie*.52?Z(`收餌太快了。降低捲速，讓魚追上來。`):j>ie*.52?Z(`餌在魚層停滯太久。下一竿加快收線，讓餌游起來。`):l.lures.includes(u)?Z(`這一竿沒咬餌。下次在魚層裡變換節奏，給牠追餌的機會。`):Z(`這款餌沒能吸引牠。換成圖鑑裡的推薦餌再試。`);return}let F=l.lures.includes(u),I=(F?1:.32)*U(-4.6*(M||N&&!ne?0:ee)-2.85*te),L=P&&(A||g)&&O<10?I:0;if(h=q(h+K*(L>.05?L:-.44),0,3),h>(d?.19:.4)&&(g=!0),(h<.01||O>11)&&(g=!1),!g)ye();else{let e=o,t=h>(d?.96:1.44),a=V(t?9:3.2,(1.88+.014*n.length)/H(.001,O)),s=t?1:q(1-.48/H(O,.001));if(e.x=J(e.x,T*a*s+b*.94,7),e.z=J(e.z,D*a*s+x*.94,7),e.y=J(e.y,E*a*s+m*.92,8),be(),t&&O<.13&&L>.12){Object.assign(i,r),X(`bite`),n.speed=0,n.hint=`魚已咬餌，現在提竿！`;return}}let z=W(s.x,-s.z)-W(r.x,-r.z);!A&&!g&&f<B(s.x,s.z)-6?n.hint=`餌已過了標點，可收回重拋。`:!A&&oe(z)*f>6.2?n.hint=z>0?`偏左了，下一竿往右拋。`:`偏右了，下一竿往左拋。`:n.depth<l.depth[0]?n.hint=`餌還太淺，先放開收線，讓它下沉。`:n.depth>l.depth[1]?n.hint=`餌太深，提竿並收線讓它上浮。`:n.speed>l.speed[1]+.06?n.hint=`魚追不上，調低收線速度。`:n.speed<l.speed[0]-.06?n.hint=`到達魚層，開始穩定收線。`:F?n.hint=g?`魚在跟餌，保持速度，等明確咬訊再揚竿。`:`保持速度，讓餌游過標點。`:n.hint=`試試圖鑑裡的推薦餌，這款不容易引起注意。`}function Ce(e){n.hint=`魚咬住了！按一下提竿，或鬆開再按收線。`,n.tension=n.limit*(.095+.048*z(n.age*29)),r.x+=K*(n.current-.29),r.y-=K*.04,Object.assign(i,r),n.depth=-r.y,n.line=xe(),e?(X(`fight`),n.hint=`保持竿彎，魚衝刺時先停收。`,x=.31,w=.08,S=n.tension,n.line-=.08,Object.assign(o,de())):n.age>n.biteWindow&&Z(`錯過揚竿時機。看到咬訊就按一下提竿，別一直壓住收線。`)}function we(t,a,s){let c=o,u=e.target,d=.95*f,m=1.35+1.52*n.lift,h=-1.92+.65*n.lift,g=H(.01,xe(i)),_=(d-i.x)/g,v=(m-i.y)/g,x=(h-i.z)/g,k=H(.01,B(i.x,i.z)),re=n.limit,ie=u.lb*4.44822,ae=q(e.drag,.1,.85)*re,j=e.rod===`soft`?1.73:e.rod===`stiff`?.83:1.24,M=e.lineType===`braid`?.012:.048,N=1/(j/ie+M*n.line/re),P=a?-2.5:t*q(1-.65*S/ae,.12,1);A=H(0,A+K*(t>.25&&C>.68?t*V(2,C):-.26)),n.twist=q(A/(e.guided?5.4:3.2)),n.line=H(1.08,n.line-K*P);let F=g-n.line,I=(g-p)/K+P;p=g;let L=.24*se(N*n.weight),G=F<=0?0:H(0,N*F+L*(I-C)),ue=H(0,G-ae);C=J(C,V(8,ue/N*17),ue>0?21:32),n.line+=C*K,n.slip=C,n.speed=H(0,P),n.reel+=P*8*K,n.slack=H(0,n.line-g),S=J(S,G,36),n.tension=S;let de=n.weight**.68,fe=u.id===`coho`||u.id===`rainbow`,pe=u.id===`pike`&&!te&&k<6.9;pe&&(te=!0,ne=n.age+2),(n.age>=w||pe)&&(E=.86+he()*1.05,T=E,w=n.age+E+1.9+he()*2.8,D=he()<.5?-1:1,O=fe&&n.energy>.38&&(n.age<.25||he()<.44)),T=H(0,T-K);let me=T>0?R(ce*T/E):0,ge=u.id===`pike`?18:u.id===`coho`?14:12.2,_e=n.age<ne?.68:0,ve=de*(3.35+1.1*R(l+n.t*2.5)+me*ge)*(.11+.89*H(_e,n.energy)),ye=u.id===`dolly`||u.id===`grayling`?1.28:.88,be=D*me*ye+.63*R(l+n.t*1.52)+s*.27,Se=W(i.x,-i.z)+be,Ce=i.y>0,we=O&&T>0,Te=u.id===`lake`?-.48:-.12,Ee=we?.94:Te+.22*R(l+n.t*2.26),De=se(1-Ee*Ee),Oe=q((.09-i.y)/.11),Q=1.24*n.weight,ke=c.x-n.current*.53,Ae=(.48+1.16*B(ke,c.y,c.z))*de*Oe,je=ve*Oe,Me=je*Ee+v*G;c.x+=K*(je*De*R(Se)+_*G-Ae*ke)/Q,c.z+=K*(-je*De*z(Se)+x*G-Ae*c.z)/Q;let Ne=Oe*(1-V(.65,H(0,i.y+.33)*2));c.y+=K*(Me-Ae*c.y)/Q-K*le*(1-Ne),!we&&i.y>-.08&&c.y>0&&(c.y*=U(-.008333333333333333*H(14,Me/Q*7))),!fe&&i.y>-.01&&c.y>0&&(c.y=0),i.x+=K*c.x,i.y+=K*c.y,i.z+=K*c.z;let Pe=-Y(i.x,i.z)+.16;i.y<Pe&&(i.y=Pe,c.y=H(0,c.y)),i.y>.78&&(i.y=.78,c.y=V(0,c.y)),i.z>-.74&&(i.z=-.74,c.z=V(-.2,c.z)),i.z<-43&&(i.z=-43,c.z=oe(c.z)*.5),oe(i.x)>29.4&&(i.x=q(i.x,-29.4,29.4),c.x*=-.5);let Fe=W(c.x+.48*R(Se),-c.z+.48*z(Se))-n.heading;n.heading+=W(R(Fe),z(Fe))*K*6.8,Object.assign(r,i),n.depth=H(0,-r.y);let Ie=q(S/(de*6));n.energy=q(n.energy-K*(.013+.041*Ie+.058*me-.019*(1-Ie))),y=H(0,y+K*(G>re?1+4*(G/re-1):-1.55)),b=H(0,b+K*(n.slack>.16?q(.52+n.slack*.62,.5,1.7):-2)),y>.085?Z(`斷線了。把煞車調到線強約三成，衝刺時停止收線。`):b>(e.guided?2.55:1.5)?Z(`鬆線脫鉤了。魚往你游時要趕快收回餘線，維持竿彎。`):n.twist>=1?Z(`持續逆著洩力捲線，釣線扭結了。衝刺時先停收，出線減慢再捲。`):n.line>55?Z(`線杯見底。換高一級的線組或適當加緊煞車。`):k<3.72&&i.y>-.77&&n.energy<.32&&n.slack<.16?(X(`landed`),ee=n.heading,n.slip=n.speed=0):n.slack>.1||b>.2?n.hint=`線鬆了！提竿並收回餘線。`:A>2.1?n.hint=`先停收！別逆著洩力捲線，釣線正在扭結。`:S>.7*re?n.hint=`快到斷線極限，放低竿尖、調鬆煞車。`:Ce?n.hint=`魚躍出水面，放低竿尖，保持線繃緊。`:C>.24?n.hint=`煞車在出線。停止收線，等衝刺結束。`:k<4.7&&n.energy<.35?n.hint=`快進抄網了，慢慢收線並抬高竿尖。`:n.lift>.65?n.hint=`放低竿尖，同時收線。`:n.hint=`穩定收線。輕抬竿尖，放低時收回餘線。`}function Te(t){n.t+=K,n.age+=K;let a=e.target,o=n.stage,s=(a.speed[0]+a.speed[1])*.5,c=(a.depth[0]+a.depth[1])*.5,l=t.hold,m=t.lift,h=q(t.steer,-1,1),y=q(t.speed,.2,2.4);if(t.auto){if(h=0,l=m=!1,o===`ready`||o===`charge`)h=q((u-n.aim)*.6,-1,1),l=o===`ready`?n.age>.85:n.range<d;else if(o===`retrieve`){let t=n.age>15+c/fe[e.lure]||B(r.x,r.z)<d-9&&!g;y=t?2.3:s,l=t||n.depth>V(a.depth[0]+.15,fe[e.lure]*.9+c*.55),m=!t&&n.depth>c+.1}else o===`bite`?m=n.age>.32:o===`fight`&&(y=1.72,l=n.slip<.65||n.slack>.02,m=n.energy<.33&&B(i.x,i.z)<5||n.slip<.25&&R(n.age*2.48)>.52&&n.age>1,h=.61*R(n.age*.71))}let b=l&&!_||m&&!v;_=l,v=m,x=H(0,x-K);let S=n.lift;if(n.lift=J(n.lift,m||x>0?1:0,x>0?10:5.5),f=J(f,h,4),o===`ready`||o===`charge`)n.aim=q(n.aim+h*K*31,-37,37),l?(o===`ready`&&X(`charge`),n.power=V(1,n.power+K/1.85)):o===`charge`&&X(`cast`),_e(),n.hint=n.stage===`ready`?`對準標點，按住蓄力，達到建議距離時放開。`:oe(u-n.aim)>4?u>n.aim?`往右瞄準標點。`:`往左瞄準標點。`:oe(n.range-d)<1.55?`現在放開，拋到標點後方。`:n.range<d?`再多蓄一點力。`:`距離超過標點，落水後先收回一些線。`,ye();else if(o===`cast`)ve(),ye(),n.hint=`注意落水點，準備讓餌下沉。`;else if(o===`retrieve`)Se(l?y:0,(n.lift-S)/K,h);else if(o===`bite`)Ce(b),p=xe(i);else if(o===`fight`)we(l?y:0,!t.auto&&!!t.release,h);else if(o===`landed`){i.x=J(i.x,n.length*.004,3),i.y=J(i.y,-.13,4),i.z=J(i.z,-1.94,3);let e=ce*.5-ee;n.heading=ee+W(R(e),z(e))*(1-U(-n.age*4)),n.tension=J(n.tension,0,4),n.line=xe(i),n.depth=-i.y,Object.assign(r,i)}else o===`lost`&&n.age<4&&ye()}function Ee(e,t){for(c+=q(e,0,.25);c>=.008333333233333334;)c-=K,Te(t)}return ge(),{s:n,step:Ee,reset:ge}}var{sin:Y,cos:X,PI:Z,abs:ge,min:_e,max:ve,pow:ye,exp:be,sqrt:xe}=Math,Se=(e,t,n)=>e+(t-e)*n,Ce=e=>be(-e*e),we=[`rainbow`,`dolly`,`coho`,`grayling`,`pike`,`lake`];function Te(e){let t=[],n=[],r=[],i=e===`pike`,a=e===`grayling`,o=e===`coho`,s=e===`lake`,c=[1,.91,1.1,.96,.68,.92][we.indexOf(e)],l=i?[[0,.012,-.019,.016],[.025,.017,-.022,.028],[.112,.026,-.026,.035],[.16,.049,-.038,.046],[.232,.058,-.05,.049],[.32,.066,-.055,.052],[.52,.061,-.057,.047],[.682,.048,-.043,.034],[.8,.024,-.023,.019],[.864,.021,-.019,.012],[.908,.002,-.001,.001]]:[[0,.009,-.012,.008],[.019,.024,-.023,.025],[.059,.042,-.04,.038],[.122,.064,-.066,.055],[.193,.082,-.089,.066],[.325,.105,-.104,.076],[.46,.099,-.096,.071],[.58,.076,-.082,.058],[.73,.05,-.048,.037],[.813,.032,-.033,.019],[.864,.029,-.024,.013],[.896,.002,-.001,.001]];function u(e){let t=0;for(;t<l.length-2&&l[t+1][0]<e;)t++;let n=l[t],r=l[t+1],a=l[ve(0,t-1)],s=l[_e(l.length-1,t+2)],u=r[0]-n[0],d=Math.min(1,(e-n[0])/u),f=e=>{let t=u*(r[e]-a[e])/(r[0]-a[0]),i=u*(s[e]-n[e])/(s[0]-n[0]);return n[e]+d*(t+d*(3*(r[e]-n[e])-2*t-i+d*(2*(n[e]-r[e])+t+i)))};return[f(1)*(i?1:c),f(2)*(i?1:c),f(3)*(o?1.1:1)]}function d(e,i,a,o,s=!1){let c=i+ +!s,l=t.length/3;for(let s=0;s<=e;s++)for(let u=0;u<c;u++){let d=s/e,f=u/i,p=o(d,f);if(t.push(p[0],p[1],p[2]),n.push(a,p[3]??d,p[4]??f),!s||u===i)continue;let m=l+(s-1)*c+u,h=l+(s-1)*c+(u+1)%c;r.push(m,h,m+c,h,h+c,m+c)}}function f(e,t,n,r,i,a,o){d(15,22,o,(o,s)=>{let c=Z*(o*.9998+1e-4),l=2*Z*s;return[e+r*X(c),t+i*Y(c)*X(l),n+a*Y(c)*Y(l)]},!0)}let p=i?.232:.19;function m(e,t){let[n,r,i]=u(e),a=p-.045*(t+.11)**2,o=i*(1+.045*t+.065*Ce((e-a)/.012)-.058*Ce((e-a-.013)/.01));return[-e,Se(r,n,.5+.5*t),o*xe(ve(0,1-t*t)),e,t]}d(117,56,0,(e,t)=>{let n=2*Z*t,r=m(l[l.length-1][0]*e,X(n));return r[2]*=Math.sign(Y(n)),r},!0),f(-.006,.003,0,.008,.009,i?.019:.013,0),f(-.032,-.003,0,.039,.011,i?.031:.021,5),f(-.043,-.014,0,i?.065:.052,.015,i?.032:.024,6);let h=i?.14:a?.058:.07,g=i?.017:.013,_=m(h,(g-u(h)[1])*2/(u(h)[0]-u(h)[1])-1)[2],v=a?.021:i?.0138:.0168;for(let e of[-1,1]){d(15,25,7,(t,n)=>{let r=Se(-.89,.72,n),i=m(p-.045*(r+.11)**2+.009-t*.081*Y(n*Z),r);return i[2]=e*(i[2]+(.001+.005*Y(Z*t)*Y(Z*n))),[i[0],i[1],i[2],t,r]}),d(24,3,8,(t,n)=>{let r=m(.003+t*(i?.145:a?.047:.101),-.13-.17*t+(n-.5)*.116*(1-t*t));return[r[0],r[1],e*(r[2]+.0017)]}),f(-h,g,e*_,v*1.3,v*1.19,v*.46,1),f(-h+.001,g,e*(_+v*.225),v,v*.962,v*.41,2),f(-h+.002,g,e*(_+v*.38),v*.68,v*.667,v*.37,3),f(-h+.002+v*.2,g+v*.32,e*(_+v*.73),v*.195,v*.135,v*.048,4),f(-h-v*.22,g-v*.35,e*(_+v*.74),v*.072,v*.054,v*.03,4);let t=m(h*.415,.26);f(t[0],t[1],e*t[2],.0046,.0022,.0018,1);for(let t of[!1,!0])d(14,43,9,(n,r)=>{let i=(t?.506:p+.008)+.028*r,a=m(i,(t?-.785:-.485)+.215*r),o=(.91+.19*Y(Z*r)-.4*r*r)*(1-.012*Y(21*Z*r)),s=(t?.093:.146)*n*o,c=Y(Z*n);return[-i-s,a[1]-s*(.42-.26*r)+.004*c,e*(a[2]*.95+s*(.32+.27*r)-.008*n*n+7e-4*n*Y(63*r))]})}function y(e,t,n,r,i){d(19,82,i,(o,s)=>{let c=Se(e,t,s),l=u(c),d=a&&i===10,f=i===11?ye(Y(Z*s),.68):(1-.58*s+.085*Y(Z*2*s))*(1-ye(1-s,32))*(1-.19*ye(s,7));d&&(f=(.69+.3*s+.1*Y(Z*s))*(1-ye(1-s,19)));let p=d?22:13,m=o*f*(.986+.014*X(s*p*Z*2));return[-c-o*(r+.012*Y(Z*s)+.01*X(Z*s)),l[n>0?0:1]*.848+n*m,84e-5*o*Y(2*Z*p*s)+.006*o*o*X(Z*s)]})}i||y(.685,.746,.038,.021,11),a?y(.246,.632,.132,.066,10):y(i?.644:.355,i?.777:.523,i?.076:.112,.046,10),y(i?.668:.633,.742,-.067,.049,9);let b=s?.091:i?.078:a?.067:o?.041:e===`dolly`?.056:.028;d(20,69,12,(e,t)=>{let n=2*t-1,r=ge(n),a=1-b*(1-ye(r,1.65))-.012*ye(r,24)+.0012*X(114*t);return[-Se(.825+.025*r,a,e),n*Se(.014,i?.098:.115,e)+.003,.0017*e*Y(t*114)]});let x=new T;return x.setAttribute(`position`,new P(t,3)),x.setAttribute(`detail`,new P(n,3)),x.setIndex(r),x.computeVertexNormals(),x}var Ee=`
attribute vec3 detail;
uniform vec3 spine[21];
uniform float phase,openJaw;
varying vec3 silk,P,N,rest;
void main(){
  vec3 p=position,n=normal;
  silk=detail;rest=p;
  if(detail.x==6.)p.y-=openJaw*.016*max(0.,1.+p.x/.1);
  if(detail.x==7.)p.z+=sign(p.z)*.004*openJaw*(1.-detail.y);
  if(detail.x==9.)p.z+=detail.y*sin(phase*.69+detail.z*1.2)*.009;
  if(detail.x==10.)p.y+=detail.y*.004*sin(phase*.42+detail.z*5.3);
  float d=clamp(-p.x*20.,0.,20.);
  int i=min(19,int(d));
  vec3 r=mix(spine[i],spine[i+1],d-float(i));
  float c=cos(r.z),s=sin(r.z);
  p.xz=r.xy+vec2(c,s)*max(0.,p.x)+vec2(-s,c)*p.z;
  n.xz=mat2(c,s,-s,c)*n.xz;
  vec4 world=modelMatrix*vec4(p,1.);
  P=world.xyz;
  N=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*world;
}`,De=`
uniform int kind;
uniform float phase;
varying vec3 silk,P,N,rest;
float h(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float band(float x,float w){return 1.-smoothstep(.0,w,abs(x));}
float mottled(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);
}
float spot(vec2 p,float r,float amount){
 // Break axial regularity with rotated, sheared and domain-warped cells.
 p=mat2(.921,.387,-.387,.921)*p;
 p+=.24*vec2(sin(p.y*1.6+p.x*.54),cos(p.x*.82-p.y*.77));
 vec2 cell=floor(p),uv=fract(p)-.5;
 float rand=h(cell+2.28);
 uv+=(vec2(h(cell+2.3),h(cell+7.2))-.5)*.48;
 r*=.57+.54*h(cell+9.2);
 uv.x+=.24*uv.y*sin(23.*rand);
 uv.y*=.82+.49*h(cell+4.);
 float scallop=.10*sin(uv.x*25.+rand*5.)*cos(23.*uv.y);
 return step(rand,amount)*(1.-smoothstep(r*.58,r*1.08,length(uv)*(1.+scallop)));
}
void main(){
 vec3 v=normalize(cameraPosition-P);
 vec3 n=normalize(N); if(dot(v,n)<0.)n=-n;
 float part=silk.x,d=-rest.x,a=silk.y,b=silk.z;
 vec2 q=vec2(d,rest.y);
 vec3 col=vec3(.22);
 float spec=.49;
 float film=0.;
 float grain=mottled(q*230.);
 float clouds=mottled(q*33.0);
 float wetNoise=mottled(q*118.)-.5;
 bool rainbow=kind==0,dolly=kind==1,coho=kind==2,gray=kind==3,pike=kind==4,lake=kind==5;
 vec3 ink=vec3(.008,.012,.013);
 if(part<.5||abs(part-7.)<.5){
   vec3 back=rainbow?vec3(.08,.14,.086):dolly?vec3(.018,.088,.065):coho?vec3(.014,.069,.112):gray?vec3(.052,.076,.096):pike?vec3(.067,.095,.023):vec3(.038,.066,.048);
   vec3 side=dolly?vec3(.137,.26,.215):pike?vec3(.20,.223,.071):gray?vec3(.27,.32,.34):lake?vec3(.116,.167,.118):vec3(.45,.53,.52);
   float y=b+.025*sin(27.*d)+.023*sin(53.*d)+.091*(clouds-.5)+.052*wetNoise;
   col=mix(side,back,smoothstep(-.14,.83,y));
   col=mix(col,vec3(.84,.849,.766),1.-smoothstep(-.94,-.28,y));
   float irid=pow(1.-max(dot(n,v),0.),1.7);
   col+=vec3(.01,.085,.15)*irid;
   if(rainbow){
     col=mix(col,vec3(.535,.104,.142),(.58+.28*clouds)*band(y-.016,.28+.16*clouds));
     col+=vec3(.087,.032,.099)*band(y-.224,.195);
     col=mix(col,vec3(.27,.058,.041),.58*band(d-.147,.075)*band(y+.145,.72));
   }
   if(coho)col+=vec3(.13,.064,.045)*band(y-.03,.45);
   if(gray)col*=.91+.10*sin(b*53.+sin(d*11.));
   vec2 skin=q*vec2(117.,159.);
   skin.y+=.64*sin(q.x*11.)+.46*sin(q.x*27.)+.19*sin(q.y*43.)+.115*wetNoise;
   float vis=smoothstep(.153,.215,d)*(1.-smoothstep(.60,1.24,length(fwidth(skin))));
   skin.x+=.5*mod(floor(skin.y),2.);
   vec2 cell=fract(skin)-.5;
   float seed=h(floor(skin));
   float edge=length(vec2((cell.x+.33)*.98,cell.y));
   float scale=band(edge-.764,.118);
   col*=.81+.21*clouds+.15*grain+vis*(seed*.37-.154-.25*scale+.26*band(edge-.635,.106));
   col+=vis*vec3(.039,.057,.091)*seed*band(y-.31,.29);
   n=normalize(n+vec3(.11*cell.x+.036*seed,.098*cell.y,0.)*vis);
   film=vis*(.28+.72*seed)*(.32+.68*scale);
   vec2 mapped=vec2(d,rest.y+.018*b);
   float spots=spot(mapped*vec2(46.,49.)+vec2(4.63,8.17),.216,rainbow?.56:.29);
   spots=max(spots,spot(mapped.yx*vec2(68.,76.)+7.4,.191,.186));
   if(rainbow||coho)col=mix(col,ink,.93*spots*smoothstep(coho?.03:-.55,coho?.32:.25,b)*smoothstep(.042,.17,d));
   else if(dolly||lake){
     float light=spot(q*vec2(28.,30.),.223,.63);
     col=mix(col,dolly?mix(vec3(.91,.25,.12),vec3(.86,.72,.54),smoothstep(-.12,.62,b)):vec3(.56,.618,.411),light*smoothstep(-.8,-.3,b)*smoothstep(.16,.23,d));
   }else if(pike){
     float fleck=spot(q*vec2(16.,30.),.28,.8);
     col=mix(col,vec3(.76,.72,.33),.85*fleck*smoothstep(.2,.27,d));
   }else col=mix(col,ink,smoothstep(.2,.25,d)*(.88-smoothstep(.34,.55,d)*.88)*spots);
   float lat=band(b-.04-.022*sin(d*14.),.018)*smoothstep(.18,.26,d);
   col*=1.-.44*lat;
   col=mix(col,vec3(.26,.116,.085),.31*band(b+.48,.43)*(1.-smoothstep(.06,.23,d)));
   if(part>6.5){
     float notch=band(a-.23-.18*b*b,.034);
     col*=.81+.12*cos(a*9.+2.*b)-.26*notch;
     col=mix(col,vec3(.055,.012,.008),1.-smoothstep(.012,.066,a));
     col+=.086*band(a-.106,.038)+vec3(.067,.041,.009)*band(a-.57,.09);
     spec=.66;
   }
 }else if(part>8.5){
   float stripes=part>11.5?18.:gray&&part>9.5?22.:13.;
   float angle=(b+.011*sin(5.*b+3.*a))*6.28318*stripes;
   float ray=pow(.5+.5*cos(angle),6.);
   float rib=pow(.5+.5*cos(2.*angle+.3*a),4.);
   col=mix(vec3(.133,.148,.117),vec3(.205,.194,.145),ray);
   if(part<9.5)col=mix(col,dolly?vec3(.55,.17,.067):vec3(.26,.143,.084),.57);
   col*=.79+.19*grain+.27*clouds;
   col+=.063*ray+.043*rib*smoothstep(.35,.88,a);
   if(gray&&abs(part-10.)<.5){
     col=mix(vec3(.023,.056,.152),vec3(.082,.188,.203),ray);
     col=mix(col,vec3(.405,.089,.033),spot(vec2(b*13.,a*4.),.27,.88));
     col+=vec3(.41,.094,.023)*smoothstep(.87,.97,a);
   }else if((rainbow&&part>9.5)||pike||(coho&&b>.5&&part>11.5)){
     col=mix(col,ink,.79*spot(q*55.,.231,.64));
   }
   if((dolly||lake)&&part<9.5){
     col*=.45+.55*smoothstep(.12,.2,b);
     col=mix(col,vec3(.92,.92,.85),1.-smoothstep(.06,.11,b));
   }
   col*=mix(.48,1.18,a)+.17*ray;
   col+=vec3(.095,.09,.087)*smoothstep(.87,.99,a);
   spec=.18;
 }else if(abs(part-2.)<.5){
   col=mix(vec3(.216,.118,.025),vec3(.701,.59,.245),.21+.69*grain);
   col*=.61+.47*smoothstep(.008,.026,q.y);spec=.43;
 }else if(abs(part-4.)<.5)col=vec3(2.2);
 else if(abs(part-6.)<.5)col=vec3(.49,.46,.368);
 else if(abs(part-5.)<.5||abs(part-8.)<.5)col=vec3(.053,.012,.013);
 else{col=ink*.31;spec=part<1.5?.094:.18;}
 vec3 l=normalize(vec3(.48,.38,-.83));
 vec3 r=reflect(-v,n);
 float fres=pow(1.-max(0.,dot(n,v)),3.);
 float glint=pow(max(0.,dot(r,l)),99.);
 float sky=.5+.5*r.y;
 vec3 lighting=vec3(.64,.76,.82)*(.79+.22*n.y)+vec3(1.,.91,.74)*max(dot(n,l),0.);
 float caustic=band(sin(P.x*16.+P.z*7.+sin(P.z*27.+phase*.14))+cos(P.x*4.-P.z*20.+P.y*15.+phase*.32),.32);
 col*=lighting*(1.+.38*caustic*smoothstep(.0,.15,-P.y));
 // A broken reflected skylight band and small flashes from individual scale rims.
 float horizon=r.y+.075*wetNoise+.04*(grain-.5);
 float wet=band(horizon-.53,.123)+.43*band(horizon-.71,.047);
 col+=vec3(.167,.262,.314)*wet*spec*(.39+grain*.89);
 col+=vec3(.29,.385,.46)*film*(wet+.48)*smoothstep(.43,.96,grain);
 col+=vec3(.26,.245,.195)*film*pow(max(dot(normalize(vec3(.11,.36,.93)),r),0.),49.);

 col+=spec*((.06+.54*fres)*mix(vec3(.14,.192,.217),vec3(.54,.82,.94),sky)+2.1*glint+.19*band(horizon-.22,.21));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Oe(){let e=Array.from({length:21},()=>new E),t={spine:{value:e},phase:{value:0},openJaw:{value:0},kind:{value:0}},n=new c({vertexShader:Ee,fragmentShader:De,uniforms:t,side:2}),r=new Map,i=new s(new T,n);i.frustumCulled=!1;let a=0;function o(n,o,s,c){r.has(n)||r.set(n,Te(n)),i.geometry=r.get(n),t.kind.value=we.indexOf(n),a+=o*(4.1+13.6*s),t.phase.value=a,t.openJaw.value=(c?.61:.22)+.19*Y(a*1.47);let l=.048+.74*s,u=0,d=0,f=0;for(let t=0;t<e.length;t++){let n=t/20,r=l*(.075+.925*n*n)*Y(a-n*5.19);t&&(u-=.05*X((r+f)*.5),d-=.05*Y((r+f)*.5)),e[t].set(u,d,r),f=r}}return{mesh:i,swim:o}}var{sin:Q,cos:ke,PI:Ae}=Math,je=E,Me=Ae*2,Ne=new c({side:2,vertexShader:`
    attribute vec3 pigment;
    attribute float finish;
    varying vec3 N,W,P,C;
    varying float F;
    void main(){
      W=(modelMatrix*vec4(position,1.)).xyz;
      N=mat3(modelMatrix)*normal; P=position;C=pigment;F=finish;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,fragmentShader:`
    varying vec3 N,W,P,C;
    varying float F;
    float h(vec2 p){
      vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
      vec2 f=fract(p),i=floor(p);
      f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);
    }
    void main(){
      vec3 n=normalize(N),view=normalize(cameraPosition-W);
      if(dot(n,view)<0.)n=-n;
      vec3 key=normalize(vec3(.48,.38,-.83));
      vec3 shade=C;
      vec2 st=vec2(P.x+P.y*.72,P.z-.4*P.y)*1000.;
      float detail=noise(st*1.56);
      float metal=step(.5,F)*(1.-step(1.5,F));
      float gloss=.23;
      float fiber=0.;
      if(F>1.5&&F<2.5){
        fiber=sin(4.*(st.x-st.y))*sin(4.*(st.x+st.y));
        shade*=1.+fiber*.25;gloss=.102;
      }else if(F>2.5&&F<3.5){
        vec2 grain=st*vec2(.22,1.);
        float k=noise(grain);
        shade*=.76+.23*detail+.20*k-.56*step(.82,k);
        gloss=.08;
      }else if(F>3.5){
        fiber=cos(st.x*8.)*cos(st.y*9.3);
        float crease=noise(st*.084);
        float rib=smoothstep(.64,.84,crease);
        shade*=.79+.23*detail+.073*fiber+.16*crease-.12*rib;
        if(F>4.5){
          float wrinkle=sin(1.34*st.x+.38*st.y+noise(st*.163)*6.);
          float grooved=smoothstep(.84,1.,wrinkle)*smoothstep(.48,.75,crease);
          shade*=.78+.32*noise(st*.037)+.12*detail-.28*grooved;
          n=normalize(n+vec3(.15,-.19,.11)*grooved);
        }
        gloss=F>4.5?.064:.042;
        n=normalize(n+(detail-.5)*.08+fiber*.03);
      }
      float facing=max(dot(n,view),0.);
      float fres=pow(1.-facing,3.);
      vec3 r=reflect(-view,n);
      float spec=pow(max(dot(key,r),0.),mix(30.,102.,metal));
      float sky=smoothstep(.0,.18,r.y);
      vec3 env=mix(vec3(.063,.105,.116),vec3(.67,.84,.96),sky);
      env+=vec3(1.,.89,.63)*(1.-smoothstep(.012,.12,abs(r.y-.22)));
      env+=vec3(2.1)*spec;
      vec3 diffuse=(vec3(.58,.68,.75)*(.67+.28*n.y)+vec3(1.,.86,.71)*max(dot(n,key),0.))*shade;
      vec3 color=mix(diffuse+env*gloss*(.19+fres),shade*(env*1.23+.116),metal);
      if(F>3.5)color*=.69+.31*smoothstep(-.38,.52,n.y);
      gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Pe=1581350,Fe=0xaab5b7,Ie=3556170,Le=0xe4a755,Re=0xc26a38,ze=2769482,Be=0xb57540,Ve=6307115,He=0xd6ad74,Ue=1384229,We=new je(0,1,0),Ge=class{pos=[];nor=[];pig=[];finish=[];idx=[];add(e,t,n){let r=new D(t),i=this.finish.length,{position:a,normal:o}=e.attributes;for(let e=0;e<a.count;e++)this.pos.push(a.getX(e),a.getY(e),a.getZ(e)),this.nor.push(o.getX(e),o.getY(e),o.getZ(e)),this.pig.push(r.r,r.g,r.b),this.finish.push(n);if(e.index)for(let t=0;t<e.index.count;t++)this.idx.push(i+e.index.getX(t));else for(let e=0;e<a.count;e++)this.idx.push(i+e);e.dispose()}oval(e,t,n,r=0,i=[0,0,0]){this.add(new ae(1,18,12).scale(...t).rotateZ(i[2]).rotateX(i[0]).rotateY(i[1]).translate(...e),n,r)}stick(e,t,n,r,i=0,a=n,o=18,s=1){let c=new je(...t).sub(new je(...e)),l=new je(...e).lerp(new je(...t),.5);this.add(new ie(a,n,c.length(),o,s).applyQuaternion(new _().setFromUnitVectors(We,c.normalize())).translate(l.x,l.y,l.z),r,i)}ring(e,t,n,r,i,a=`z`){let o=new b(t,n,7,33);a===`x`&&o.rotateY(Ae/2),a===`y`&&o.rotateX(Ae/2),this.add(o.translate(...e),r,i)}curve(e,t,n,r,i=17){this.add(new y(new M(e.map(e=>new je(...e))),i,t,7),n,r)}loft(e,t,n,r,i,a){let o=new M(e.map(e=>new je(...e))),s=o.computeFrenetFrames(t,!1),c=[],l=[],u=[];for(let e=0;e<=t;e++){let r=e/t,i=o.getPointAt(r);for(let t=0;t<n;t++){let o=Me*t/n,[d,f,p]=a(r,o),m=i.clone().addScaledVector(s.normals[e],d*ke(o)).addScaledVector(s.binormals[e],d*Q(o));if(c.push(m.x,m.y,m.z),u.push(f,p),e){let r=(e-1)*n+t,i=(e-1)*n+(t+1)%n;l.push(r,i,r+n,i,i+n,r+n)}}}let d=new T;d.setAttribute(`position`,new P(c,3)),d.setIndex(l),d.computeVertexNormals();let f=this.pig.length;this.add(d,r,i);let p=new D(Ve).toArray();for(let e=0;e<u.length/2;e++){let t=u[e*2],n=u[e*2+1],r=e*3+f;for(let e=0;e<3;e++)this.pig[r+e]=t*((1-n)*this.pig[r+e]+n*p[e])}}mesh(){let e=new T;for(let[t,n]of[[`position`,this.pos],[`normal`,this.nor],[`pigment`,this.pig],[`finish`,this.finish]])e.setAttribute(t,new P(n,t===`finish`?1:3));return e.setIndex(this.idx),new s(e,Ne)}};function Ke(){let e=new Ge;e.stick([0,0,.304],[0,0,-.257],.0115,Pe,2,.0064);for(let[t,n,r,i]of[[.28,.132,.016,.013],[.122,.063,.0137,.015],[.062,-.065,.015,.014],[-.097,-.174,.017,.014],[-.174,-.197,.014,.008]])e.stick([0,0,t],[0,0,n],r,0xd6a46c,3,i,30),e.ring([0,0,n],i,.0017,Pe,0);for(let t of[-.094,-.081,-.074,.07,.124,.14,-.201,-.205])e.ring([0,0,t],t<-.19?.0086:.014,.0016,t===-.081?Fe:Le,1);e.stick([0,0,-.069],[0,0,-.095],.0152,Ie,1);for(let t=0;t<9;t++)e.ring([0,0,-.078-t*.0018],.015,65e-5,Pe,2);e.stick([0,-.012,-.045],[0,-.018,.026],.006,Ie,1),e.curve([[0,-.012,-.022],[0,-.037,-.022],[0,-.067,-.038],[0,-.083,-.065]],.009,Ie,1),e.curve([[-.008,-.013,-.022],[-.008,-.037,-.022],[-.008,-.067,-.038],[-.008,-.083,-.065]],.0013,Le,1),e.oval([0,-.084,-.063],[.023,.028,.048],Ie,1,[-.32,0,0]);for(let t of[-1,1]){let n=t;e.stick([n*.012,-.08,-.065],[n*.023,-.08,-.065],.025,Pe,1,.021),e.ring([n*.023,-.08,-.065],.018,.0012,Le,1,`x`);for(let t=0;t<6;t++){let r=Me*t/6;e.oval([n*.023,-.08+.014*ke(r),-.065+.014*Q(r)],[.001,.002,.002],Fe,1)}}e.stick([0,-.08,-.086],[0,-.08,-.161],.009,Fe,1);let t=new Ge,n=new Ge;t.stick([0,0,.008],[0,0,-.009],.029,Ie,1,.035),t.ring([0,0,.008],.029,.0016,Le,1);for(let e of[-1,1])t.curve([[e*.024,0,.004],[e*.034,0,-.011],[e*.038,0,-.04]],.005,Le,1),t.stick([e*.033,0,-.04],[e*.043,0,-.04],.008,Ie,1),t.ring([e*.043,0,-.04],.005,.001,Fe,1,`x`);let r=[];for(let e=0;e<=16;e++)r.push([.038*ke(Ae*e/16),.036*Q(Ae*e/16),-.04-.024*Q(Ae*e/16)]);t.curve(r,.0013,Fe,1,29),n.stick([0,0,.022],[0,0,-.022],.026,Le,1),n.stick([0,0,.009],[0,0,-.014],.027,0x9cb491,4);for(let e=0;e<19;e++)n.ring([0,0,.009-e*.00123],.027,48e-5,e%3?0x9fa886:8296317,4);for(let e of[.018,.012,-.016,-.02])n.ring([0,0,e],.028,.0016,e<-.017?Fe:Le,1);n.stick([0,0,-.022],[0,0,-.03],.017,Pe,1,.011);let i=new Ge;return i.stick([-.019,0,0],[-.042,0,0],.007,Fe,1),i.stick([-.042,0,0],[-.064,.048,0],.007,Le,1,.0048),i.stick([-.064,.048,0],[-.124,.048,0],.003,Fe,1),i.oval([-.099,.048,0],[.025,.01,.01],Pe,0),{grip:e.mesh(),rotor:t.mesh(),spool:n.mesh(),crank:i.mesh()}}function qe(e,t){let n=new Ge,r=-t-e*1.57;n.ring([0,r,0],e,.00125,Fe,1),n.ring([0,r,0],e-.001,94e-5,Pe,1);for(let i of[-1,1])n.stick([i*.002,-t,.023],[i*e*.68,r+e*.72,0],92e-5,Fe,1);return n.stick([0,0,.02],[0,0,.039],t+54e-5,9844776,2),n.ring([0,0,.023],t+54e-5,7e-4,Le,1),{ring:n.mesh(),h:r}}function Je(){let e=new Ge;e.stick([0,0,0],[0,0,-2.01],.0066,2306358,2,.0013,14,52);for(let t=0;t<6;t++)e.ring([0,0,-.018-t*.0029],.0066,65e-5,t===0||t===5?Le:8596260,1);return e.mesh()}var Ye=e=>Math.exp(-e*e),Xe=e=>Math.min(1,Math.max(0,e));function Ze(e){let t=new Ge;function n(e,n,r=!1){t.loft(e,44,21,Be,5,(e,t)=>{let i=Xe((e-.885)/.115),a=Xe((.135-e)/.135),o=Math.sqrt(Math.max(1e-5,1-i*i-a*a)),s=e+.021*ke(t*2+.5),c=Ye((s-.42)/.026)+Ye((s-.72)/.023),l=Xe((s-(r?.751:.815))*45),u=Ye((s-(r?.763:.827))/.018),d=r?1.42-.65*e+.106*Ye((e-.7)/.18):1.07-e*.17;return[n*o*d*(1-.045*c-.036*u+.025*ke(4*t+.4)+.012*Q(77*s)),(.75+.22*Q(Ae*e)+.034*ke(t))*(1-.31*c-.51*u),l*.79]})}if(e){t.oval([-.015,-.004,.027],[.043,.032,.037],Be,5,[.2,-.28,0]),t.oval([-.028,-.005,.05],[.034,.029,.016],Ve,5,[.18,-.22,0]);for(let e=0;e<4;e++){let t=.023-.019*e,r=.0111-41e-5*e;n([[t,-.004,.031],[t,-.018,.02],[t,-.023,.002],[t,-.015,-.015],[t,.004,-.018],[t,.015,-.01],[t,.017,-.001]],r)}n([[-.043,.003,.025],[-.033,.017,.018],[-.014,.024,.011],[.006,.026,.001],[.025,.024,-.009],[.034,.021,-.015]],.015,!0)}else{t.oval([.026,-.002,.011],[.029,.035,.057],Be,5,[-.06,-.18,0]),t.oval([.041,-.006,.009],[.015,.031,.042],Ve,5,[-.06,-.17,0]);for(let e=0;e<4;e++){let t=e/3,r=-.035+e*.0201,i=.0116-.00165*t;n([[.034,-.008,r+.005],[.022,-.025,r+.001],[.003,-.029,r-.003*t],[-.016,-.022,r-.005*t],[-.024,-.004,r-.005*t],[-.02,.01-.002*t,r-.005*t],[-.012,.018-.005*t,r-.004*t]],i)}n([[.028,.008,.039],[.013,.022,.025],[-.004,.025,.012],[-.016,.025,-.006],[-.024,.024,-.026],[-.03,.023,-.043]],.0162,!0)}return t.mesh()}function Qe(){let e=new Ge;e.stick([0,0,-.021],[0,0,.049],.038,Ve,5,.044);for(let t=0;t<10;t++)e.ring([0,0,t*.002],.04,.0015,Ue,4);return e.stick([0,0,.018],[0,0,.046],.043,3428954,4,.048),e.ring([0,0,.023],.044,.0014,He,4),e.ring([0,0,.042],.048,.002,Ue,0),e.loft([[0,0,.037],[.004,0,.091],[-.005,.004,.187],[0,0,.445]],107,56,ze,4,(e,t)=>{let n=.044+.011*Xe(e*23)+.041*e,r=66*e+1.61*Q(3*t+e*8)+2.2*ke(2*t-.3),i=Ye((ke(r)-1)/.35),a=Q(8*t+3*e)*.002+Q(12*t-7*e)*.0016;return[n+Xe(e*13)*(.005*Q(r*.5)-.0043*i+a),(1-.31*i)*(.94+.065*ke(t*8+e*3)),0]}),e.mesh()}function $e(e){let t=new Ge,n=new Ge,r=0xed4221,i=0xffedcf,a={fly:.024,spinner:.063,spoon:.072,plug:.104,jig:.059}[e],o=e===`fly`?.004:.009;switch(t.ring([0,0,0],.003,86e-5,Fe,1),t.stick([0,-.003,0],[0,-a,0],.001,Fe,1),t.curve([[0,-a*.86,0],[0,-a-o*.68,0],[o*.72,-a-1.31*o,0],[o*1.44,-a-.84*o,0],[o*1.51,-a+.21*o,0]],94e-5,Fe,1),t.stick([o*1.51,-a+.21*o,0],[o*1.39,-a+.59*o,0],.001,Fe,1,1e-4),e){case`spinner`:t.oval([0,-.037,0],[.005,.018,.005],Re,1);for(let e=0;e<5;e++)t.ring([0,-.023-e*.005,0],.005,.0015,e%2?Le:r,1,`y`);n.oval([.013,-.024,0],[.002,.023,.009],Le,1,[0,0,.54]);for(let e=0;e<3;e++)n.oval([.012+e*.004,-.018-.007*e,0],[.001,.003,.003],r,0,[0,0,.54]);break;case`spoon`:t.oval([0,-.035,0],[.015,.033,.003],Fe,1);for(let e of[-1,1])t.oval([.002,-.032,.002*e],[.006,.03,.0015],r,0,[0,0,.18]);break;case`plug`:t.oval([0,-.051,0],[.012,.05,.014],0xcdd96b,1),t.oval([0,-.024,0],[.012,.021,.0145],r);for(let e of[-1,1])t.oval([e*.011,-.021,0],[.003,.005,.005],Pe),t.oval([e*.014,-.021,0],[8e-4,.002,.002],i);t.oval([0,-.014,.018],[.009,.002,.015],Fe,1,[.46,0,0]);break;case`jig`:t.oval([0,-.011,0],[.011,.011,.011],0xed6724),t.oval([0,-.037,0],[.005,.019,.006],i);for(let e=0;e<13;e++)t.stick([0,-.026,0],[Q(e*5)*.011,-.074,.012*ke(e*5)],.00135,e%4?i:r,0,3e-4);break;case`fly`:t.oval([0,-.013,0],[.003,.011,.003],5911828);for(let e=0;e<25;e++)t.stick([0,-.006,0],[.009*Q(e*5),-.015,.01*ke(e*5)],74e-5,e%4?i:Re,0,7e-5);t.oval([0,-.006,0],[.0038,.004,.004],r)}let s=t.mesh(),c=e===`spinner`?n.mesh():null;return c&&s.add(c),{lure:s,rotor:c}}function et(){let e=new Ge,n=[],r=[];for(let e=0;e<=86;e++){let t=Me*e/86;n.push([.647*ke(t),0,.345*Q(t)]),r.push([.647*ke(t),.014,.345*Q(t)])}e.curve(n,.018,0xa46432,3,90),e.curve(r,.005,0xeeb976,3,90),e.stick([-.49,0,.22],[-1.2,.14,.98],.036,0xaf7139,3,.049),e.stick([-.62,.024,.358],[-.68,.038,.42],.044,Le,1);let i=[];for(let e of[-1,1])for(let t=0;t<37;t++){let n=n=>{let r=Me*t/37+e*n*.87,i=1-n*n*.91;return[.645*ke(r)*i,-.178*n,.345*Q(r)*i]};for(let e=0;e<15;e++)i.push(...n(e/15),...n((e+1)/15))}let a=e.mesh(),o=new T;return o.setAttribute(`position`,new P(i,3)),a.add(new t(o,new f({color:1582632,transparent:!0,opacity:.72}))),a}var tt=E,{min:nt,max:rt,sin:it,cos:at,exp:ot,PI:st,sqrt:ct}=Math,lt=(e,t=0,n=1)=>nt(n,rt(t,e)),ut=new tt(0,0,-1),dt=new tt(0,0,1),ft=[.315,.585,.819,1.017,1.196,1.364,1.516,1.66,1.792],pt=1.8,mt=52;function ht(e){let t=Je();t.position.z=-.207,e.add(t);let n=t.geometry,r=n.getAttribute(`position`),i=n.getAttribute(`normal`),a=r.clone(),o=i.clone();r.setUsage(S),i.setUsage(S);let s=ft.map(t=>{let n=.0066-.0053*t/2.01,r=qe(.0035+.012*(1-t/pt)**2,n);return e.add(r.ring),{...r,d:t,point:new tt}}),c=Array.from({length:53},()=>({p:new tt,q:new _})),l=new tt,u=new tt;function d(e,n,d){l.crossVectors(ut,e.normalize());let f=nt(1.3,n*d*(.22+.78*l.length()));l.lengthSq()<1e-6&&l.set(-1,0,0),l.normalize();for(let e=0;e<=mt;e++){let t=c[e];t.q.setFromAxisAngle(l,f*(e/mt)**1.53),e&&t.p.copy(c[e-1].p).addScaledVector(u.copy(ut).applyQuaternion(t.q),pt/mt)}for(let e=0;e<r.count;e++){let t=a.getZ(e)*pt/2.01,n=Math.round(-t/pt*mt),s=c[n];u.set(a.getX(e),a.getY(e),t+n*pt/mt).applyQuaternion(s.q).add(s.p),r.setXYZ(e,u.x,u.y,u.z),u.fromBufferAttribute(o,e).applyQuaternion(s.q),i.setXYZ(e,u.x,u.y,u.z)}r.needsUpdate=i.needsUpdate=!0,t.frustumCulled=!1;for(let e of s){let n=Math.round(e.d/pt*mt),r=c[n];e.ring.position.copy(r.p).add(t.position).addScaledVector(u.copy(ut).applyQuaternion(r.q),e.d-n*pt/mt),e.ring.quaternion.copy(r.q),e.point.set(0,e.h,0).applyQuaternion(r.q).add(e.ring.position)}}return{guides:s,update:d}}function gt(e,t){let n=new w,r=new w,a=new w;e.add(n),n.userData.noMirror=!0,n.add(r),r.add(a);let{grip:o,rotor:s,spool:c,crank:l}=Ke(),u=Ze(!0),d=Ze(!1),p=Qe(),m=Qe();r.add(p,m,u),a.add(o,s,c,l,d);let h=ht(a);l.position.set(0,-.08,-.065),s.position.set(0,-.08,-.101);let g=new j(new Float32Array((h.guides.length+45)*3),3).setUsage(S),_=new T;_.setAttribute(`position`,g);let v=new i(_,new f({color:0xe0efdb,transparent:!0,opacity:.73,depthWrite:!0}));v.frustumCulled=!1;let y=et(),b=Oe();n.add(b.mesh,v,y);let x=new Map,C=new tt,E=new tt,D=new tt,O=new tt,ee=new tt,k=new tt,te=-1,A=0,ne=.2,re=0,ie=(e,t,n)=>{e.position.copy(t),O.set(n*.25,-.32,.02).sub(e.position).normalize(),e.quaternion.setFromUnitVectors(dt,O)};return({s:e,setup:i,view:o,dt:d})=>{let{stage:f,t:S}=e,w=o===`catch`,T=f===`fight`,ae=T||f===`bite`,j=lt(e.tension/rt(1,e.limit)),M=f===`ready`||f===`charge`,N=f===`cast`?ot(-e.age*8):0,P=T?e.energy*.007*it(31*S)*j:0;r.visible=o===`bank`,o===`bank`?(r.position.copy(t.position),r.quaternion.copy(t.quaternion)):(r.position.set(0,1.6,0),r.rotation.set(-.18,-e.aim*st/180,0,`YXZ`));let F=.124*lt(t.aspect/1.13,.58,1),I=e.lift*.039;a.position.set(F,-.097+I+.002*it(S*1.9),-.349+I*.64);let L=f===`charge`?.23+e.power*.62:M?.23:f===`cast`?.14+.65*N:.103+e.lift*.46;a.rotation.set(L+.005*it(1.73*S)+P,-.126+.012*it(S*1.34),-.108,`YXZ`),l.rotation.x=e.reel,re+=e.slip*d/.026,c.rotation.z=re,s.rotation.z=e.reel*5.15,c.position.set(0,-.08,-.136+.006*it(e.reel*.93)),u.position.set(-.099,.048,0).applyQuaternion(l.quaternion).add(l.position).applyQuaternion(a.quaternion).add(a.position),u.rotation.set(-.1,-.23,.18+.055*it(e.reel)),ie(m,O.set(-.023,-.003,.051).applyQuaternion(u.quaternion).add(u.position),-1),ie(p,O.set(.031,-.004,.061).applyQuaternion(a.quaternion).add(a.position),1),r.updateMatrixWorld(!0),C.copy(e.lure),D.copy(C),a.worldToLocal(D);let R=M?.024+e.power*.29:N*.33;M&&D.set(0,-1,0);let z=R+rt(0,e.tension);h.update(D,z,M?.73:(.028+1.98/rt(14,e.limit))*(i.rod===`soft`?1.395:i.rod===`stiff`?.67:1));let B=0,V=e=>g.setXYZ(B++,e.x,e.y,e.z);r.visible&&V(O.set(.027*at(s.rotation.z),-.08+.027*it(s.rotation.z),-.16).applyMatrix4(a.matrixWorld));for(let e of h.guides)E.copy(e.point).applyMatrix4(a.matrixWorld),r.visible&&V(E);r.visible||(V(O.set(0,1.43,.85)),V(E)),M&&C.copy(E).add(O.set(.043*it(S*2.4),-.47+.025*at(S*1.46),.08*at(2*S)));let H=E.distanceTo(C),oe=M?.009:nt(1.43,ct(rt(0,e.slack)*H*.36)+.016*H/(1+z*1.7));for(let e=1;e<=42;e++){let t=e/42;O.lerpVectors(E,C,t),O.y-=4*oe*t*(1-t),O.x+=(.14+.073*it(S*1.5))*4*oe*t*(1-t),V(O)}if(_.setDrawRange(0,B),g.needsUpdate=!0,v.visible=!w&&!(f===`lost`&&e.reason.includes(`斷線`)),v.material.opacity=lt(.56+j*.74,.51,.95),!x.has(i.lure)){let e=$e(i.lure);n.add(e.lure),x.set(i.lure,e)}for(let[e,t]of x)t.lure.visible=e===i.lure&&v.visible;let U=x.get(i.lure);U.lure.position.copy(C);let se=lt(e.speed*1.08);U.lure.rotation.set(-se*1.12+.12*it(5*S),i.lure===`spoon`?it(S*12)*1.72:S*.98,.13*it(13*S),`YXZ`),U.rotor&&(U.rotor.rotation.y=S*(6+se*24));let W=lt(e.length/100,.18,1.4);y.visible=w,y.position.set(0,.061,-1.1),y.scale.setScalar(W);let ce=b.mesh;if(d>0&&te>=0&&S>te){ee.copy(e.fish).sub(k);let t=Math.atan2(ee.y,.003+Math.hypot(ee.x,ee.z));A+=(lt(t,-.76,.76)-A)*(1-ot(-d*8)),ne+=(lt(.135+ee.length()/(d*2.94)+.14*j)-ne)*(1-ot(-d*6))}k.copy(e.fish),te=S,w?(ce.position.set(W*.47,.032+W*.028+.005*it(2.7*S),-1.1),ce.rotation.set(-.51+.023*it(2.2*S),0,.015*it(S*3.4),`YZX`)):(ce.position.copy(e.fish),ce.rotation.set(.065*it(S*3.2)+P*4,st*.5-e.heading,A,`YZX`)),ce.scale.setScalar(W),b.swim(i.target.id,d,w?.063:ne,ae)}}var{sin:$,cos:_t,min:vt,max:yt,abs:bt,floor:xt,pow:St,PI:Ct,exp:wt}=Math,Tt=(e,t,n)=>e+(t-e)*n,Et=e=>yt(0,vt(1,e)),Dt=e=>e*e*(3-2*e);function Ot(e,t){let n=Math.imul(e,426119)|0,r=Math.imul(t,257413)|0,i=Math.imul(n^r^451235,0x71ef7dcd);return i=Math.imul(i^i>>>15,0x5e5b3a8f),((i^i>>>14)>>>0)/4294967296}function kt(e,t){let n=xt(e),r=xt(t),i=Dt(e-n),a=Dt(t-r);return Tt(Tt(Ot(n,r),Ot(n+1,r),i),Tt(Ot(n,r+1),Ot(n+1,r+1),i),a)}var At=(e,t)=>1-bt(kt(e,t)*2-1);function jt(e,t){let n=0,r=1,i=0;for(let a=0;a<6;a++){let a=At(e,t);n+=r*a*a,i+=r,r*=.55;let o=e*1.83+t*.79;t=t*1.83-e*.79,e=o}return n/i}function Mt(){let e=new F(1,1,566,128),t=[[-1.04,.243,.34],[-.61,.315,.26],[-.29,.431,.31],[-.12,.342,.18],[.21,.285,.3],[.73,.37,.29],[1.2,.31,.46]];for(let n=0;n<=566;n++){let r=2*Ct*(n/566-.5),i=$(r),a=_t(r),o=.085+.135*kt(4*i,4*a);for(let[e,n,i]of t)o=yt(o,n-bt(r-e)*.223/i);for(let t=0;t<=128;t++){let s=134+t*6,c=s*i,l=-s*a,u=jt(c*.009,l*.007),d=481+101*(kt(i*5,a*5)-.5)+26*$(r*14),f=bt(s-d),p=jt(c*.021,l*.018),m=(.86*o+(u-.46)*.151+(p-.49)*.036)*d-f*.36,h=119+(u-.4)*97+(p-.42)*22-bt(s-780)*.63;m=yt(m,h,19+u*21),s<335&&(m*=Dt(Et((s-192)/143))),s<212&&(m-=28*Et((212-s)/32)),e.attributes.position.setXYZ(t*567+n,c,m,l)}}let n=e.index.array;for(let e=0;e<n.length;e+=3){let t=n[e];n[e]=n[e+2],n[e+2]=t}return e.computeVertexNormals(),e}function Nt(){let e=k(62382),t=Uint8Array.from({length:262144},()=>xt(e()*256)),n=new ne(t,256,256);n.generateMipmaps=!0,n.magFilter=te,n.minFilter=u,n.wrapS=n.wrapT=g,n.needsUpdate=!0;let r=document.createElement(`canvas`);r.width=r.height=512;let i=r.getContext(`2d`);i.fillStyle=`#514f46`,i.fillRect(0,0,512,512);for(let t=0;t<4900;t++){let t=512*e(),n=512*e(),r=1+St(e(),2)*11,a=[`#918071`,`#b9b4a1`,`#716c64`,`#b39c83`,`#766354`,`#847c73`,`#646463`][xt(e()*7)],o=.42+.55*e(),s=e()*Math.PI;for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=t+e*512,u=n+c*512;if(l<-r-3||l>516+r||u<-r-3||u>516+r)continue;i.beginPath(),i.ellipse(l-1,u+1,r+2,r*o+2,s,0,Math.PI*2),i.fillStyle=`#201a1480`,i.fill();let d=i.createLinearGradient(l-r*.48,u+r*o,l+r*.24,u-r*o);d.addColorStop(0,`#352e2a`),d.addColorStop(.73,a),d.addColorStop(1,`#aeaa9a`),i.beginPath(),i.ellipse(l,u,r,r*o,s,0,Math.PI*2),i.fillStyle=d,i.fill()}}let a=new A(r);a.wrapS=a.wrapT=g,a.colorSpace=v;let o=document.createElement(`canvas`);o.width=1536,o.height=512;let s=o.getContext(`2d`);function c(e,t,n,r,i,a){s.strokeStyle=`rgb(`+a+`,`+a+`,`+a+`)`,s.lineWidth=i,s.beginPath(),s.moveTo(e,t),s.lineTo(n,r),s.stroke()}for(let t=0;t<8;t++){if(s.save(),s.translate(192*t+96,0),s.beginPath(),s.rect(-92,2,184,508),s.clip(),s.lineCap=`round`,t>=6){let t=e()*22-11;c(0,510,t,144,7,82);for(let n=0;n<34;n++){let r=n/34,i=t*r+(n%2?1:-1)*e()*59*(.76+.27*$(Ct*r)),a=394-r*328+e()*29;c(t*r,a+117,i,a,3,83);for(let t=0;t<22;t++){let t=(e()-.5)*59,n=(e()-.5)*94,r=52+e()*83+Et(.51+i*.007-n*.008)*50;s.fillStyle=`rgb(`+r+`,`+r+`,`+r+`)`,s.beginPath(),s.ellipse(i+t,a+n,5+e()*11,9+e()*17,e(),0,2*Ct),s.fill()}}s.restore();continue}let n=.82+.18*e(),r=350+112*e(),i=.04+.3*e(),a=e()*10-5;for(let e=0;e<12;e++)c(a*(1-e/12),5+42*e,a*(.92-e/12),47+42*e,1.22+e*.68,49);for(let t=35;t>=0;t--){let o=t/35,s=8+r*o,l=n*(2+73*St(o,.92)),u=.62+e()*.51;for(let n of[-1,1]){let r=s+e()*7,d=a*(1-o),f=(t<3?1.2:1)*l*u*(.78+e()*.43),p=(i+e()*.33)*f+9*o-2,m=e=>r+p*e+$(e*Ct)*f*.108,h=41+e()*65;for(let e=0;e<4;e++){let t=e/4;c(d+n*f*t,m(t),d+n*f*(t+.25),m(t+.25),1+2*o,h)}for(let t=0;t<24;t++){let r=e(),i=d+n*f*r,a=m(r),o=(1-r*.71)*(3+f*(.12+e()*.18)),s=t%3==0,l=n*o*(.35+e()*.51),u=s?-o*.55:o*(.51+e()*.63),p=h+(s?32:0)+e()*45;c(i,a,i+l,a+u,1.6+e()*3,p);for(let t=0;t<4;t++){let r=t*.24;c(i+l*r,a+u*r,i+l*r+n*(3+e()*3),a+u*r+(s?-1:1)*e()*6,1+e(),p+e()*51)}}}}s.restore()}return{pine:new A(o),gravel:a,seeds:n}}function Pt(e,t){return[86,67,131][t]+($(e*.05+t*3)+$(e*.093)*.66)*6+(kt(e*.113,t)-.5)*2.8}function Ft(e,t,n){let r=(n===1?-e:e)+[38,44,64][n],i=t+[57,53,93][n]-.27*r;return(1-Math.hypot(r/[24,31,38][n],i/[7,7,14][n]))*8+(kt(.27*e,.32*t)-.51)*1.14}function It(e,t,n){let r=Pt(e,n),i=bt(e),a=$(e*.45)*.15+kt(e*.9,t*.9)*.24-.12,o=Et((i-.35)*.42),s=yt(t-.6+a+o*(1.34+.48*$(e*.64)),-t-r,i-106+9*$(t*.058),Ft(e,t,n));if(s>-1.25){let n=(.44+kt(e*.028,t*.031))*(1+.32*$(e*.045+t*.01));return s*(s<0?.56:Tt(.36,.145,Et(s*.026))*n)+a*.19}return Tt(-.69,-L(n,e,t)+.12*(kt(e*2.8,t*1.9)-.5),Dt(Et((-s-1.25)*.67)))}function Lt(e){let t=new F(1,1,166,192);for(let n=0;n<=192;n++)for(let r=0;r<=166;r++){let i=r/166*2-1,a=n/192-.62,o=i*12+St(i,3)*199,s=a*24+a*a*a*934;t.attributes.position.setXYZ(n*167+r,o,It(o,s,e),s)}return t.computeVertexNormals(),t}function Rt(){let e=[],t=[],n=[],r=[],i=[];function a(i,a,o,s,c,l,u,d,f,p=0,m=0){let h=e.length/3;return e.push(i,a,o),t.push(s,c,l),n.push(u,d,f),r.push(p,m),h}function o(){let a=new T;return a.setAttribute(`position`,new P(e,3)),a.setAttribute(`normal`,new P(t,3)),a.setAttribute(`tint`,new P(n,3)),a.setAttribute(`uv`,new P(r,2)),a.setIndex(i),a}return{point:a,idx:i,geometry:o}}function zt(e){let t=k(3341+e),n=Rt();function r(r,i,a){let o=It(r,i,e);if(o<.3)return;let s=kt(r*.16,i*.095)+t()*.1>.695&&Math.hypot(r,i)<161,c=kt(r*.035+e*1.16,i*.025);a*=s?.25+.28*t():.58+.46*c+.22*t();let l=a*(s?.3+t()*.27:.163+t()*.081),u=(s?6+xt(t()*2):xt(t()*6))/8,d=.14+.72*t(),f=Ct*t(),p=s?.8:.2;for(let e=0;e<2;e++){let t=f+e*Ct*.5,s=_t(t)*l,c=$(t)*l,m=n.point(r-s,o-.62,i-c,-_t(t),0,-$(t),p,d,0,u,0);n.point(r+s,o-.62,i+c,_t(t),0,$(t),p,d,0,u+.125,0),n.point(r+s,o+a,i+c,_t(t),0,$(t),p,d,0,u+.125,1),n.point(r-s,o+a,i-c,-_t(t),0,-$(t),p,d,0,u,1),n.idx.push(m,m+1,m+2,m,m+2,m+3)}}for(let n=0;n<2070;n++){let n=t()*316-158,i=-Pt(n,e)-1.9-t()**1.54*101;r(n,i,2.4+t()**1.8*10+kt(n*.21,i*.06)*3.1)}for(let n=0;n<1450;n++){let n=t()*249-124,i=-Pt(n,e)-1.9-t()**1.82*20;r(n,i,.6+(1+kt(n*.158,i*.112))*t()*2.7)}for(let e=0;e<540;e++){let n=108+t()*63,i=t()*173-137;r(e%2?n:-n,i,5+t()*13)}for(let e=0;e<580;e++){let e=t()*189-94,n=2.1+t()**1.16*43;n<9&&bt(e)<9||r(e,n,4+t()*13)}for(let n=0;n<154;n++){let n=(t()*2-1)*[24,31,38][e],i=(n-[38,44,64][e])*(e===1?-1:1),a=-[57,53,93][e]+.27*n+(t()-.5)*10,o=Et(Ft(i,a,e)*.24);o>.2&&r(i,a,(1.45+t()**1.6*11)*o)}return n.geometry()}function Bt(e){let t=Rt(),n=k(761+e),i=new r(1,0).getAttribute(`position`),a=[9667697,8616305,6120029,7366238,0xa39780,5593177],o=new D;function s(r,s,c){let l=It(r,s,e)-c*.17,u=Ct*n(),d=_t(u),f=$(u),p=.31+.51*n();o.set(a[xt(n()*a.length)]);for(let e=0;e<i.count;e++){let n=i.getX(e),a=i.getY(e),u=i.getZ(e),m=n*d-u*f,h=n*f+u*d,g=1+.25*$(m*8+s*3+h*6)*_t(a*5+r),_=.27+.72*Et(.5+a*.76),v=t.point(r+m*g*c,l+a*p*g*c,s+h*g*c*.82,m,a/p,h,o.r*_,o.g*_,o.b*_);t.idx.push(v)}}for(let e=0;e<478;e++){let e=n()*22-11;s(e,n()*4-2.2,.035+n()**4*(bt(e)<1.4?.09:.41))}for(let e=0;e<310;e++)s(n()*100-50,-3-n()*44,.09+n()**2*.74);for(let t=0;t<273;t++){let t=n()*195-97;s(t,-Pt(t,e)+n()*2.64-.83,.25+n()**2*1.84)}for(let t=0;t<96;t++){let t=(n()*2-1)*[24,31,38][e],r=(t-[38,44,64][e])*(e===1?-1:1),i=-[57,53,93][e]+.27*t+(n()-.5)*16;bt(Ft(r,i,e))<2.1&&s(r,i,.3+n()*.94)}for(let e of[-1,1])for(let t=0;t<14;t++)s(e*(3.7+n()*3.48),-1.61-n()*.9,.6+n()*.83);function c(r,i,a){let o=It(r,i,e)-.02,s=n();for(let e=0;e<14;e++){let e=Ct*2*n(),c=_t(e),l=$(e),u=.007+a*.027,d=a*(.51+n()*.72),f=r+c*.065,p=i+l*.065,m=t.point(f-u*l,o,p+u*c,c,.28,l,.05,.082,.044);t.point(f+u*l,o,p-u*c,c,.28,l,.05,.082,.044),t.point(f+c*.48*d,o+d,p+l*.48*d,c,.63,l,.21+.44*s,.35+.22*s,.056),t.idx.push(m,m+1,m+2)}}for(let e=0;e<460;e++){let e=n()*25-12.5,t=.06+n()*4;bt(e)<1.26||c(e,t,.12+n()*.67)}for(let e=0;e<312;e++){let e=n()*57-28.5,t=-3-n()*33;kt(e*.22,t*.38)>.52&&c(e,t,.16+n()*.76)}let l=(e,r,i,a,o,s,c)=>{let l=new E(a,o,s).normalize(),u=new E(-l.z,0,l.x).normalize(),d=new E().crossVectors(l,u),f=new E;for(let l=0;l<=10;l++){let p=l*Ct*.2;f.copy(u).multiplyScalar(_t(p)).addScaledVector(d,$(p));let m=.19+n()*.14,h=t.point(e+c*f.x,r+c*f.y,i+c*f.z,f.x,f.y,f.z,m,m*.81,m*.61);t.point(e+a+c*f.x*.65,r+o+c*f.y*.65,i+s+c*f.z*.65,f.x,f.y,f.z,m,m*.81,m*.61),l&&t.idx.push(h-2,h-1,h,h-1,h,h+1)}};for(let e of[-1,1]){let t=e*6;l(t,.35,-.65,-e*1.1,-.33,-3.1,.19);for(let r=0;r<8;r++){let r=n();l(t-e*1.1*r,.35-.33*r,-.65-3.1*r,n()*.84-.42,n()*.68,-n()*.61,.03+n()*.07)}}return t.geometry()}function Vt(){let e=Rt(),t=k(964031);function n(n,r,i){let a=t()*Ct*2,o=.004+t()*.009,s=.43+.56*t(),c=e.point(n,o,r,0,1,0,.045*s,.125*s,.012,0,0);for(let t=0;t<=20;t++){let l=a+t*.291,u=$(l)*i,d=_t(l)*i*.84,f=.004+$(3*l)*.005+_t(4*l)*.004,p=e.point(n+u,o+f,r+d,-u*.43,1,-d*.53,.23*s,.33*s,.041,$(l),_t(l));t>0&&e.idx.push(c,p-1,p)}if(t()>.88)for(let t=0;t<6;t++){let i=t*Ct*2/6,a=_t(i),s=$(i),c=e.point(n-.01*s,o+.014,r+.01*a,a,.5,s,.56,.29,.014,0,0);e.point(n+.01*s,o+.014,r-.01*a,a,.5,s,.56,.29,.014,0,0),e.point(n+a*.021,o+.053,r+s*.021,a,.94,s,.99,.82,.24,0,0),e.idx.push(c,c+1,c+2)}}function r(n,r,i){let a=7+xt(t()*6);for(let o=0;o<a;o++){let a=2*Ct*t(),o=$(a),s=_t(a),c=.006+t()*.016,l=i*(.42+t()*.67),u=.07+t()*.64,d=t()**3;for(let t=0;t<=6;t++){let i=t/6,a=c*(1-i*i),f=l*i-.09,p=n+o*(.048+l*i*i*u),m=r+s*(.048+l*i*i*u),h=.037+i*(.14+.29*d),g=.058+i*(.209+.081*d),_=.009+i*.056,v=e.point(p-s*a,f,m+o*a,o,.13+i*i*.74,s,h,g,_,2,i);e.point(p+s*a,f,m-o*a,o,.27+i*i*.74,s,h*.62,g*.64,_*.47,2,i),t&&e.idx.push(v-2,v-1,v,v-1,v,v+1)}}}for(let[e,i,a,o,s,c]of[[-2.43,-5.42,1.7,2.2,94,.72],[6.5,-5.22,2.6,1.45,115,.67],[13,-22,3.9,2.32,154,.86],[-4,-18.7,3,2.45,141,.71]]){for(let r=0;r<s;r++){let r=t()*Ct*2,s=.41+.93*t(),c=e+a*s*$(r),l=i+o*s*_t(r);Math.abs(c+l*.302)<1.16||n(c,l,.068+t()*.126)}for(let n=0;n<54;n++){let n=t()*Ct*2,s=.81*t();r(e+a*s*$(n),i+o*s*_t(n),c*(1.11-s*.68))}}return e.geometry()}var Ht=`
uniform float time,site,mirror,marsh;
uniform vec3 sun,light,haze;
uniform sampler2D seeds;
float sat(float x){return clamp(x,0.,1.);}
float n(vec2 p){return texture2D(seeds,p*.00390625).r;}
vec2 wind(vec2 p){return texture2D(seeds,p*.00390625).gb-.5;}
float fb(vec2 p){
  mat2 r=mat2(1.65,-1.28,1.28,1.65);
  return n(p)*.51+n(r*p)*.27+n(r*r*p)*.14+n(r*r*r*p)*.08;
}
vec3 air(vec3 c,vec3 w){
  vec3 d=w-cameraPosition;
  float a=max(0.,dot(normalize(d),sun));
  float mist=length(d)*(.00045+.00068*exp(-max(w.y,0.)*.023));
  return mix(c,haze+light*(.078*pow(a,8.)),1.-exp(-mist));
}`,Ut=`
varying vec3 w,nm;
void main(){
  w=(modelMatrix*vec4(position,1.)).xyz;
  nm=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,Wt=Ht+`
varying vec3 w;
void main(){
  vec3 d=normalize(w-cameraPosition);
  float dusk=step(1.5,site),h=max(0.,d.y);
  vec3 zen=mix(vec3(.045,.18,.44),vec3(.16,.17,.36),dusk);
  vec3 horizon=mix(vec3(.89,1.14,1.38),vec3(1.64,.68,.38),dusk);
  vec3 sky=mix(horizon,zen,1.-exp(-4.5*h));
  float a=distance(d,sun);
  vec2 p=d.xz/(h+.026);
  vec2 q=p*vec2(1.85,3.75)+time*.004;
  vec2 s=p*vec2(1.4,4.3)-time*.002;
  float thin=smoothstep(.42,.78,fb(s*1.26+fb(s)*3.));
  sky=mix(sky,light+vec3(.23),thin*.3);
  vec2 wisps=wind(q*2.)*.19+wind(q*.54)*.42;
  float f=fb(q+wisps);
  float cloud=smoothstep(.46,.745,f)*smoothstep(.015,.08,h);
  float shadow=sat(.5+3.*(f-fb(q+wisps+vec2(.24,.14))));
  vec3 vapor=mix(mix(vec3(.42,.55,.69),vec3(.29,.18,.29),dusk),light*1.52,shadow);
  sky=mix(sky,vapor,cloud*.94);
  sky+=light*(.16*exp(-2.5*a)+.56*exp(-9.*a)+2.2*exp(-52.*a)+11.*(1.-smoothstep(.006,.009,a)))*(1.-.83*cloud);
  gl_FragColor=vec4(sky,1.);
}`,Gt=Ht+`
varying vec3 w,nm;
void main(){
  vec2 uv=vec2(w.x*.088+w.z*.062,w.y*.099+w.z*.036);
  float strata=fb(uv*vec2(1.,2.8));
  float gully=fb(uv*vec2(1.72,.61)+strata*.58);
  vec3 flatN=normalize(cross(dFdx(w),dFdy(w)));
  vec3 N=normalize(mix(nm,flatN,.45)+vec3(gully-.5,strata-.5,.0)*.58);
  float sunlit=max(0.,dot(N,sun));
  float snowline=(w.y-(site<.5?85.:site<1.5?57.:76.))/53.;
  float snow=smoothstep(.52,.73,N.y*.53+snowline*.4+.88*(gully-.29)+.23*(strata-.56));
  vec3 rock=mix(vec3(.035,.052,.077),vec3(.23,.20,.18),strata);
  vec3 c=mix(rock,vec3(.81,.91,1.)*(.79+.35*strata),snow);
  float shadowMask=smoothstep(.17,.56,fb(w.xz*.009));
  c*=vec3(.19,.29,.48)*(.56+.52*N.y)+light*sunlit*(.39+shadowMask*1.24);
  gl_FragColor=vec4(air(c,w),1.);
}`,Kt=Ht+`
varying vec3 w,nm;
uniform sampler2D gravel;
void main(){
  if(mirror>.5&&w.y<-.02)discard;
  vec3 N=normalize(nm);
  vec2 uv=w.xz*.78+w.y*vec2(.15,.55);
  float g=fb(uv*4.);
  vec3 rock=texture2D(gravel,uv*.46).rgb;
  float wet=smoothstep(-.18,.42,w.y+.18*(g-.5));
  vec3 c=rock*(.38+.56*wet+.24*g);
  c=mix(c,vec3(.038,.068,.033)*(.5+g),smoothstep(.37,1.28,w.y+g*.38));
  c*=.38+light*max(dot(N,sun),0.)*.93;
  if(w.y<0.){
    vec2 u=uv*1.11+time*.16;
    vec2 f=wind(u)+wind(u*2.46-vec2(.42,.21)*time)*.41;
    float ca=pow(1.-sat(abs(f.x+f.y)*3.),4.);
    c*=(.78+.65*ca)*exp(-.10*abs(w.y))*vec3(.62,.97,1.);
  }
  gl_FragColor=vec4(air(c,w),1.);
}`,qt=`
attribute vec3 tint;
varying vec3 w,C,N;
varying vec2 st;
uniform float time;
void main(){
  w=position;C=tint;N=normal;st=uv;
  #ifdef MARSH
    if(st.x>1.5){
      w.x+=sin(w.z*1.54+time*1.9)*.045*st.y*st.y;
      w.z+=cos(w.x*2.4+time*1.45)*.026*st.y;
    }else{
      w.y+=sin(w.x*3.+time*2.+w.z)*.004;
    }
  #endif
  #ifdef FOREST
    w.x+=.065*st.y*sin(w.z+time*1.5);
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,Jt=Ht+`
varying vec3 w,C,N;
varying vec2 st;
uniform sampler2D pine;
void main(){
  if(mirror>.5&&w.y<-.035)discard;
  vec3 c=C;
  #ifdef FOREST
    vec4 b=texture2D(pine,st);
    if(b.a<.42)discard;
    float gold=step(.5,site)*step(.695,C.r);
    float along=fract(st.x*8.)*2.-1.;
    if(C.r>.69){
      float edge=length(vec2(along*1.17,(st.y-.48)*2.02));
      if(edge>.86+.23*n(w.xy*6.4+w.z))discard;
    }else if(abs(along)>.071+(1.-st.y)*1.11)discard;
    vec3 needles=mix(vec3(.028,.069,.040),vec3(.061,.094,.039),step(.695,C.r));
    needles=mix(needles,vec3(.29,.176,.037),gold*(.19+.50*C.g));
    float level=.32+.79*st.y;
    float lit=sat(.35+.87*N.x+.38*N.z);
    c=needles*(b.r*.85+b.g*1.56)*(.56+.73*C.g)*level;
    if(C.r>.69)c*=.57+.45*n(w.xy*3.2+w.z);
    c*=vec3(.29,.42,.62)+light*lit*(1.01+1.02*st.y);
  #else
    #ifdef MARSH
      if(st.x<1.5){
        float angle=atan(st.x,st.y+.0001);
        float vein=pow(abs(cos(6.*angle)),30.);
        c*=.76+.24*vein+.31*n(w.xz*89.);
      }
    #endif
    vec3 norm=normalize(N+vec3(wind(w.xz*7.)*.25,0.));
    c*=.72+.55*fb(w.xz*7.+w.y*3.);
    c*=.36+.12*norm.y+light*max(0.,dot(norm,sun))*1.36;
    if(w.y<0.)c*=vec3(.41,.79,.76);
  #endif
  gl_FragColor=vec4(air(c,w),1.);
}`,Yt=Ht+`
varying vec2 uv0;
uniform vec3 eye,castHit,fish;
uniform vec2 planes,px;
uniform mat4 unproject,reflectVP;
uniform sampler2D beauty,depthMap,surface;
uniform float effort;
float rayLength(vec2 uv,float range){
  float z=texture2D(depthMap,uv).r;
  return range*planes.x/(planes.y-z*(planes.y-planes.x));
}
vec2 ripples(vec2 delta,float rate){
  float radius=length(delta);
  return delta/(radius+.01)*sin(radius*29.-time*rate)*exp(-3.1*radius);
}
void main(){
  vec2 uv=uv0;
  vec4 v=unproject*vec4(uv*2.-1.,1.,1.);
  vec3 ray=v.xyz/v.w-eye;
  float range=length(ray);
  vec3 D=normalize(ray);
  float d=rayLength(uv,range);
  vec3 c=texture2D(beauty,uv).xyz;
  vec3 pool=site<.5?vec3(.021,.205,.197):site<1.5?vec3(.042,.165,.146):vec3(.018,.085,.115);
  pool=mix(pool,vec3(.036,.113,.078),marsh);
  vec3 deep=pool*vec3(.42,.84,.89);
  vec3 sigma=site<.5?vec3(.69,.48,.43):site<1.5?vec3(.41,.29,.27):vec3(.38,.24,.215);
  float t=-eye.y/(D.y+1e-7);
  if(eye.y<0.){
    float path=d;
    float current=site<.5?.58:site<1.5?.34:.035;
    vec2 drift=vec2(current*time,.0);
    // Ripples seen from below: the moving edge of Snell's window alternates
    // between transmitted sky and the darker reflection of the riverbed.
    if(t>0.&&t<d){
      vec3 p=eye+D*t;
      vec2 w=p.xz-drift;
      vec2 warp=wind(w*1.82-time*.22)+wind(w*5.3+time*.44)*.36;
      vec2 bump=wind(w*vec2(4.,9.)+time*.35)*.26+wind(w*24.-time*.41)*.094;
      float crest=fb((w+warp*.13)*vec2(2.3,6.2)+time*.17);
      float glimmer=1.-smoothstep(.008,.07,abs(crest-.55));
      vec3 sky=texture2D(beauty,clamp(uv+bump,.001,.999)).rgb;
      float sparkle=pow(smoothstep(.48,.83,crest),3.);
      vec3 ceiling=pool*(.59+1.55*crest+.55*glimmer);
      ceiling+=vec3(.28,.66,.62)*(sparkle+.042*glimmer);
      c=mix(ceiling,sky,smoothstep(.59,.79,D.y+bump.x));
      path=t;
    }
    // Refract sunlight through the disturbed surface. March across the
    // short visible part of the ray, integrating broken curtains of light.
    vec2 slope=sun.xz*.84;
    vec2 axis=normalize(unproject[0].xz+vec2(.27,.24));
    vec2 top=eye.xz-eye.y*slope-drift*.26;
    vec2 projected=D.xz-D.y*slope;
    float shafts=0.;
    for(int i=0;i<5;i++){
      float dist=.58+float(i)*.27;
      vec2 q=top+dist*projected;
      vec2 grid=vec2(dot(q,axis),dot(q,vec2(-axis.y,axis.x)));
      float wide=n(grid*vec2(3.5,.86)+time*.094);
      float fine=n(grid*vec2(16.4,1.22)+vec2(.12,-.19)*time+wide*.3);
      shafts+=smoothstep(.48,.84,wide*.65+fine*.35)*(.14+fine*.15);
    }
    float height=smoothstep(-.49,.39,D.y);
    float flakes=fb((eye.xz+D.xz*2.)*vec2(1.9,3.)+time*.107);
    vec3 veil=pool*mix(.18,1.28,height)*(.52+.82*flakes);
    float visible=1.-exp(-path*.72);
    vec3 beams=vec3(.18,.36,.32)*shafts*visible*(.13+.87*height);
    vec3 transmission=exp(-sigma*path*.39);
    c=mix(veil,c,transmission)*vec3(.74,.96,.97)+beams;
    // Dappled irradiance follows moving objects and the actual river floor.
    if(d<8.&&d<=path){
      vec2 q=top+projected*d;
      float wrinkled=n(q*6.+wind(q*4.-time*.19)+time*.27);
      float caustic=1.-smoothstep(.0,.097,abs(wrinkled-.48));
      c*=.93+.15*caustic+.13*shafts;
    }
  }else if(t>0.&&t<d&&t<1000.){
    vec3 p=eye+D*t;
    float current=site<.5?.58:site<1.5?.34:.035;
    vec2 a=p.xz-vec2(current*time,.0);
    vec2 warp=wind(a*.37+time*.021);
    vec2 w=a+warp*.16+wind(a*2.7)*.038;
    vec2 slope=wind(w*vec2(.85,2.23)+time*.18)*.056;
    slope+=wind(mat2(.91,.42,-.42,.91)*w*vec2(4.4,8.6)-time*.31)*.052;
    slope+=wind(mat2(.96,-.28,.28,.96)*w*vec2(12.,21.)+time*.47)*.036;
    slope+=wind(w*vec2(28.,64.)-time*.72)*.016;
    slope+=vec2(.005,.012)*cos(2.7*w.x+6.5*w.y-time*2.2);
    float seam=1.-smoothstep(.1,1.98,abs(a.y+14.+warp.x*1.3+1.2*sin(a.x*.31)));
    slope*=site>1.5?.59:.88+.59*seam;
    float rad=length(p.xz-castHit.xz);
    float spread=min(1.,max(0.,castHit.y*2.5));
    float ring=(rad-castHit.y*1.48);
    float hit=exp(-15.*ring*ring-1.55*castHit.y)*spread;
    slope+=normalize(p.xz-castHit.xz+vec2(.0001))*cos(38.*ring)*.22*hit;
    slope+=ripples(p.xz-fish.xz,16.)*effort*.38;
    vec3 N=normalize(vec3(slope.x,1.,slope.y));
    float nV=sat(dot(N,-D));
    float F=.023+.977*pow(1.-nV,5.);
    vec4 q=reflectVP*vec4(p,1.);
    vec2 screen=q.xy/q.w*.5+.5;
    screen+=vec2(-slope.x,slope.y)*vec2(.82,1.28);
    vec3 reflection=texture2D(surface,clamp(screen,.001,.999)).rgb;
    float thick=d-t;
    vec2 refraction=clamp(uv+slope*min(.38,thick*.31),.001,.999);
    if(rayLength(refraction,range)>t)c=texture2D(beauty,refraction).rgb;
    vec3 att=exp(-sigma*thick);
    float lightness=.73+.58*fb(p.xz*.138);
    vec3 body=mix(deep*lightness,c*vec3(.72,.99,.93),att);
    vec3 H=normalize(sun-D);
    float spec=pow(sat(dot(H,N)),2600.);
    c=mix(body,reflection,F)+light*(spec*6.+.12*pow(sat(dot(H,N)),147.));
    // Narrow ribbons of bubbles drifting with the surface current.
    float foam=smoothstep(.62,.82,n(a*vec2(.58,2.4)+warp*2.));
    float flecks=smoothstep(.78,.98,n(w*vec2(28.,65.)))*foam;
    c+=vec3(.86,.91,.86)*(flecks*min(.96,current*(1.+seam*1.5))+hit*.37);
    c=mix(c,haze,1.-exp(-t*.0014));
  }
  c*=1.-.18*dot(uv-.5,uv-.5);
  gl_FragColor=vec4(max(c,vec3(.0)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(n(gl_FragCoord.xy+.5)-.5)*.009;
}`,Xt=`
uniform vec3 castHit,fish;
uniform vec2 px;
uniform float effort,time,site;
varying float opacity,bubble;
void main(){
  bubble=0.;
  vec3 p=position;
  float r;
  if(cameraPosition.y<0.){
    // World-space suspended silt advects downstream; the periodic volume
    // follows the lens without re-seeding when the camera moves.
    bubble=step(.927,position.z);
    vec3 flow=vec3(time*(site<.5?.39:site<1.5?.22:.033),time*(.022+bubble*(.12+.17*p.y)),.0);
    flow.x+=.05*sin(time*1.26+position.x*12.);
    vec3 d=mod(p*8.+flow-cameraPosition+4.,8.)-4.;
    p=d+cameraPosition;
    r=.0014+position.y*.0027+.007*bubble;
    opacity=(.29+.32*bubble)*smoothstep(.11,.7,length(d))*(1.-smoothstep(1.6,4.,length(d)))*step(p.y,0.);
  }else{
    bool splash=position.z<.16;
    float t=splash?castHit.y:mod(time+position.z*5.,.51);
    float power=splash?1.:effort;
    vec3 origin=splash?vec3(castHit.x,.0,castHit.z):vec3(fish.x,.0,fish.z);
    float angle=p.x*6.283;
    vec3 velocity=vec3(cos(angle)*(.11+position.x),.68+2.28*p.y,sin(angle)*(.46+position.z));
    p=origin+velocity*t*power;
    p.y-=4.905*t*t;
    r=.003+p.y*.009;
    opacity=.65*power*smoothstep(0.,.045,p.y)*step(position.z,.39);
  }
  vec4 cp=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*cp;
  gl_PointSize=clamp(r*projectionMatrix[1][1]/(px.y*max(.05,-cp.z)),1.48,14.);
}`,Zt=`
varying float opacity,bubble;
uniform sampler2D depthMap;
uniform vec2 px;
void main(){
  if(opacity<.01||gl_FragCoord.z>=texture2D(depthMap,gl_FragCoord.xy*px).r)discard;
  float q=length(gl_PointCoord-.5);
  float rim=1.-smoothstep(.025,.11,abs(q-.35));
  float glint=1.-smoothstep(.033,.16,length(gl_PointCoord-vec2(.38,.26)));
  float glow=mix(1.-smoothstep(.045,.52,q),rim*.64+glint,bubble);
  gl_FragColor=vec4(.83,.97,1.,opacity*glow);
}`,Qt=(e=0,t=0,n=0)=>new E(e,t,n),$t=[[.48,.375,-.83],[-.68,.56,-.62],[.47,.298,-.95]],en=[[1.16,.96,.72],[1.01,.98,.94],[1.52,.69,.31]],tn=[[.413,.58,.725],[.48,.61,.72],[.54,.29,.27]];function nn(t){let r=new C({canvas:t,alpha:!1,antialias:!1,powerPreference:`high-performance`}),i=new o,u=new m(56,1,.02,1880);u.position.set(0,1.6,0),u.lookAt(0,0,-14),r.toneMapping=4,r.toneMappingExposure=1.08;let d=r.extensions.has(`EXT_color_buffer_float`)?N:x,f=new re(1,1,{type:d,depthTexture:new ee(1,1,p)}),g=new re(1,1,{type:d}),_=new m,v=Qt(),{pine:y,gravel:b,seeds:S}=Nt(),w={time:{value:0},site:{value:0},mirror:{value:0},marsh:{value:0},sun:{value:Qt()},light:{value:Qt()},haze:{value:Qt()},seeds:{value:S},gravel:{value:b},pine:{value:y},eye:{value:u.position},castHit:{value:Qt(0,9,0)},fish:{value:Qt()},effort:{value:0},px:{value:new e},planes:{value:new e},unproject:{value:new a},reflectVP:{value:new a},surface:{value:g.texture},beauty:{value:f.texture},depthMap:{value:f.depthTexture}};function E(e,t=Ut,n={}){return new c({uniforms:w,fragmentShader:e,vertexShader:t,defines:n,side:2})}let D=new s(new ae(1500,30,19),E(Wt));D.material.side=1,D.material.depthWrite=!1,D.renderOrder=50;let te=new s(Mt(),E(Gt)),A=new s(new T,E(Kt)),ne=new s(new T,E(Jt,qt,{FOREST:1})),ie=new s(new T,E(Jt,qt));A.renderOrder=-4,te.renderOrder=-3,ne.renderOrder=-1,ie.renderOrder=-2;let j=new s(new T,E(Jt,qt,{MARSH:1}));i.add(j);let M=new O(0xffeed7,3.2),I=new O(0xc6e0ff,.92);I.position.set(-.78,.57,.84);let L=new h(0xf2faff,9341814,1.4);i.add(D,te,A,ne,ie,M,I,L);let R=k(827),z=new T;z.setAttribute(`position`,new P(Float32Array.from({length:6300},()=>R()),3));let B=new n(z,E(Zt,Xt));B.material.depthWrite=!1,B.material.transparent=!0,B.frustumCulled=!1,B.userData.noMirror=!0;let V=new o;B.material.depthTest=!1,V.add(B);let H=new o,oe=new l(-1,1,1,-1,0,1),U=E(Yt,`
    varying vec2 uv0;
    void main(){
      uv0=uv;gl_Position=vec4(position.xy,0.,1.);
    }`);U.depthTest=U.depthWrite=!1;let se=new s(new F(2,2),U);se.frustumCulled=!1,H.add(se);let W=-1,ce=``,G=0,le=10,K=1,q=0,J=[];function ue(e){W=e,w.site.value=e,w.sun.value.fromArray($t[e]).normalize(),w.light.value.fromArray(en[e]),w.haze.value.fromArray(tn[e]),M.position.copy(w.sun.value).multiplyScalar(42),M.color.setHex([0xffeed7,0xfff9ed,0xffb172][e]),L.intensity=[1.4,1.52,1.12][e],te.rotation.y=[0,.67,-.43][e];for(let e of[A,ne,ie])e.geometry.dispose();A.geometry=Lt(e),ne.geometry=zt(e),ie.geometry=Bt(e),q=0,le=10}function de(e=1){K=Math.max(0,Math.min(2,e|0));let n=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight,a=Math.min(devicePixelRatio,[.86,1.25,1.84][K],Math.sqrt([84e4,161e4,329e4][K]/(n*i))),o=Math.max(1,Math.floor(n*a)),s=Math.max(1,Math.floor(i*a));r.setSize(o,s,!1),f.setSize(o,s);let c=[.37,.56,.79][K];g.setSize(Math.max(1,Math.round(o*c)),Math.max(1,Math.round(s*c))),w.px.value.set(1/o,1/s),u.aspect=n/i,u.updateProjectionMatrix(),q=0}function fe(){_.copy(u,!1),_.position.y*=-1,u.getWorldDirection(v),v.y*=-1,_.up.set(0,1,0).applyQuaternion(u.quaternion),_.up.y*=-1,_.lookAt(v.add(_.position)),_.updateMatrixWorld(),w.reflectVP.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse);for(let e of i.children)e.visible&&e.userData.noMirror&&(e.visible=!1,J.push(e));w.mirror.value=1,r.setRenderTarget(g),r.render(i,_);for(let e of J)e.visible=!0;J.length=0,w.mirror.value=0}function pe({site:e,s:t,view:n,dt:a,setup:o}){let s=o.target.id===`pike`;(W!==e||s!==!!w.marsh.value)&&(W!==e&&ue(e),j.visible=s,s&&!j.geometry.index&&(j.geometry=Vt()),w.marsh.value=Number(s),te.scale.y=s?.145:[1,.69,.84][e],q=0),G+=a,le+=a,t.stage===`retrieve`&&t.age<=a*1.5&&le>1.3&&(le=0,w.castHit.value.set(t.lure.x,0,t.lure.z)),w.castHit.value.y=le,w.fish.value.set(t.fish.x,t.fish.y,t.fish.z);let c=Math.max(0,1+t.fish.y/1.45)*Math.max(0,Math.cos(G*1.24))**8;w.effort.value=t.stage===`fight`||t.stage===`bite`?Math.max(0,1+t.fish.y*1.8):t.stage===`ready`||t.stage===`retrieve`?.36*c:0,B.visible=u.position.y<0||le<.7||w.effort.value>.05,w.time.value=G,w.planes.value.set(u.near,u.far),D.position.copy(u.position),u.updateMatrixWorld(),w.unproject.value.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse),u.position.y>=0&&(K>0||ce!==n||q%2==0)&&fe(),ce=n,q++,r.setRenderTarget(f),r.render(i,u),r.setRenderTarget(null),r.render(H,oe),B.visible&&(r.autoClear=!1,r.render(V,u),r.autoClear=!0)}return de(),{scene:i,camera:u,renderer:r,draw:pe,resize:de}}var rn=d.clamp;function an(e){let t=new E,n=new E,r=new E,i=new E,a,o=0;e.near=.025;function s({s:i,view:s,site:c,dt:l}){let u=a!==s,d=i.t,f=i.aim*Math.PI/180,p=i.tension/i.limit,m=58;if(s===`bank`){let e=p*(.004*Math.sin(d*31)+.006*Math.sin(d*21)),r=i.lure.x,a=i.lure.z,o=Math.hypot(r,a),s=i.stage===`fight`||i.stage===`retrieve`||i.stage===`bite`?Math.atan2(r,-a):f,c=i.stage===`cast`?-.06:i.stage===`fight`||i.stage===`retrieve`||i.stage===`bite`?rn(Math.atan2(1.52,o)+.045,.13,.78):.129;t.set(.009*Math.cos(d*1.08),1.6+.006*Math.sin(d*1.68)+e,0),n.set(Math.sin(s)*10,1.6-10*Math.tan(c)+e*4+.018*Math.sin(d*1.14),-Math.cos(s)*10)}else if(s===`under`){let e=i.fish,r=i.lure,a=Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z),s=i.stage===`retrieve`||i.stage===`bite`?rn(1-a/5,0,.5):0,f=i.length*.0045;n.set(e.x-Math.sin(i.heading)*f,e.y,e.z+Math.cos(i.heading)*f),n.x+=(r.x-e.x)*s,n.y+=(r.y-e.y)*s,n.z+=(r.z-e.z)*s;let p=i.heading+Math.PI*.5;if(u)o=p;else{let e=Math.atan2(Math.sin(p-o),Math.cos(p-o));o+=rn(e,-.97,.97)*Math.min(1,l*2.8)}let h=rn(1.41*i.length*.01+.22,.86,1.86)+a*s;t.set(n.x+Math.sin(o)*h,n.y-.065+.05*Math.cos(d*.98),Math.min(-.77,n.z-Math.cos(o)*h)),t.y=rn(t.y,-L(c,t.x,t.z)+.15,-.19),n.y=Math.min(-.02,n.y),m=47}else if(s===`catch`)t.set(0,1.07,0),n.set(0,.025,-1.1),m=rn(2*Math.atan(i.length*.01/(.52*e.aspect*2*1.42))*180/Math.PI,22,61);else{let e=[`charge`,`ready`,`cast`,`lost`].includes(i.stage),r=e?i.spot:i.lure,a=Math.hypot(r.x,r.z),o=e?9:rn(a*.31,4,10);n.set(r.x*.8,e?.42:0,r.z*.8),t.set(n.x+o,e?3.6:1.5+o*.23,Math.min(.16,n.z+.6*o)),m=53}let h=u?1:1-Math.exp(-l*(s===`bank`?8:s===`under`?11:5));e.position.lerp(t,h),r.lerp(n,h),s===`under`&&(e.position.y=rn(e.position.y,-L(c,e.position.x,e.position.z)+.13,-.14)),e.lookAt(r),e.fov=m,e.updateProjectionMatrix(),e.updateMatrixWorld(),a=s}function c(t,n,r,a){i.set(n,r,a).project(e),t.hidden=i.z>1||i.z<-1||Math.abs(i.x)>.985||Math.abs(i.y)>.98,t.style.left=50+50*i.x+`%`,t.style.top=50-50*i.y+`%`}return{frame:s,project:c}}function on(e,t,n,r){let i=e=>Math.max(0,Math.min(1,e));return{strongMagnitude:i(.68*e+.14*t+.52*n),weakMagnitude:i(.38*t+.43*r+.84*n)}}var sn=class{strength=.72;status=`等待手把`;actuator;effect=`dual-rumble`;nextPulse=0;hit=0;audio;bus;wash;drag;filter;score;noise;stage=`ready`;lastRev=0;click=0;lastT=0;vol=.62;music=.22;disabled=!1;lastPad=-1;busy=!1;mobile=!1;connect(e){let t=e?.vibrationActuator;((e?.index??-1)!==this.lastPad||!t!=!this.actuator)&&(this.stop(),this.disabled=!1,this.lastPad=e?.index??-1,this.actuator=t?.playEffect?t:void 0,this.effect=t?.effects?.includes(`trigger-rumble`)&&!t.effects.includes(`dual-rumble`)?`trigger-rumble`:`dual-rumble`,this.status=this.actuator?`手把已連接，可測試震動`:e?`已連接，瀏覽器未提供震動`:`等待手把`)}pulse(e,t,n){if(!this.strength||this.disabled||this.busy||document.hidden)return;let r=this.actuator;if(!r){this.mobile&&e+t>.65&&navigator.vibrate?.(Math.round(n*this.strength));return}let i=e*this.strength,a=t*this.strength;try{this.busy=!0;let e=r.playEffect(this.effect,{startDelay:0,duration:n,strongMagnitude:i,weakMagnitude:a,leftTrigger:a,rightTrigger:i});Promise.resolve(e).then(e=>{r===this.actuator&&e===`complete`&&(this.status=this.effect===`trigger-rumble`?`扳機震動指令完成`:`雙馬達震動指令完成`)}).catch(()=>this.fail(r)).finally(()=>this.busy=!1)}catch{this.busy=!1,this.fail(r)}}fail(e){e===this.actuator&&(this.effect===`dual-rumble`&&e.effects?.includes(`trigger-rumble`)?this.effect=`trigger-rumble`:(this.disabled=!0,this.status=`裝置未接受震動，改用聲音與竿身回饋`))}test(){this.disabled=!1,this.mobile=!this.actuator&&!!navigator.vibrate,this.strength?this.actuator?(this.status=`測試中…`,this.pulse(.7,.9,280)):this.status=this.mobile&&navigator.vibrate([35,42,115])?`已要求裝置震動`:`未偵測到可震動的裝置`:this.status=`震動強度為零`}stop(){this.hit=0;try{this.actuator?.reset?.().catch(()=>{})}catch{}this.mobile&&navigator.vibrate?.(0)}get volume(){return this.vol}volumeTo(e){this.vol=e,this.bus&&this.bus.gain.setTargetAtTime(e,this.audio.currentTime,.06)}musicTo(e){this.music=e,this.score?.set(e)}start(){if(!window.AudioContext)return;if(this.audio){this.audio.state===`suspended`&&this.audio.resume();return}let e=this.audio=new AudioContext,t=this.bus=e.createGain();t.gain.value=this.vol;let n=e.createDynamicsCompressor();t.connect(n).connect(e.destination),this.score=new I(e,t,`fishing`,this.music);let r=this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=2*Math.random()-1;let a=(n,i,a)=>{let o=e.createBufferSource(),s=e.createBiquadFilter(),c=e.createGain();return o.buffer=r,o.loop=!0,s.type=`bandpass`,s.frequency.value=n,s.Q.value=i,o.connect(s).connect(c).connect(t),o.start(0,Math.random()),c.gain.value=a,{f:s,a:c}};this.wash=a(550,.62,.09).a;let o=a(1580,3,0);this.drag=o.a,this.filter=o.f,a(112,.62,.085)}pause(e){this.stop(),e?this.audio?.suspend():this.audio&&this.audio.resume()}pop(e,t,n,r,i=!1,a=0){let o=this.audio;if(!o||!this.bus||o.state!==`running`||!this.vol)return;let s=o.currentTime+a,c=o.createGain(),l,u;if(i){let e=o.createBufferSource(),t=o.createBiquadFilter();e.buffer=this.noise,t.type=`bandpass`,t.Q.value=.64,e.connect(t).connect(c),u=t.frequency,l=e}else{let e=o.createOscillator();e.type=`sine`,e.connect(c),u=e.frequency,l=e}u.setValueAtTime(e,s),u.exponentialRampToValueAtTime(t,s+n),c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(r,s+Math.min(.008,n*.15)),c.gain.exponentialRampToValueAtTime(1e-4,s+n),c.connect(this.bus),l.start(s),l.stop(s+n+.01)}update({s:e,dt:t,view:n,site:r}){let i=e.stage===`fight`,a=i?Math.min(1,e.tension/e.limit*2.1):0,o=i?Math.min(1,e.slip*.53):0,s=Math.min(1,Math.abs(this.lastT-e.tension)*8/e.limit);if(this.lastT=e.tension,e.stage!==this.stage){if(this.stage=e.stage,e.stage===`cast`&&(this.hit=.42,this.pop(260,2400,.36,.36,!0)),e.stage===`retrieve`){this.hit=.28,this.pop(2e3,350,.5,.46,!0);for(let e=0;e<5;e++)this.pop(270+e*76,780+e*111,.075,.06,!1,e*.044)}e.stage===`bite`&&(this.hit=1,this.pop(170,70,.16,.52),this.pop(640,200,.15,.25,!1,.125)),e.stage===`fight`&&(this.hit=.86,this.pop(520,2140,.25,.28,!0)),e.stage===`lost`&&(this.hit=.48,this.pop(1670,150,.13,.28,!0)),e.stage===`landed`&&(this.hit=.37,this.pop(1300,230,.72,.36,!0),this.pop(440,440,.56,.07),this.pop(659,659,.67,.04,!1,.18))}e.stage===`bite`&&e.age<.9&&(this.hit=Math.max(this.hit,.77*Math.max(0,Math.cos(27*e.age))**5));let c=Math.abs(e.reel-this.lastRev);if(c<3&&(this.click+=c+o*t*36),this.lastRev=e.reel,this.click>.66&&(this.click%=.66,this.pop(1800+o*820,490,.033,.07+.09*o,!0),this.pop(1300+o*440,790,.014,.024+.033*o)),this.nextPulse-=t,this.nextPulse<=0&&(a>.015||this.hit>.035||e.stage===`charge`)){let{strongMagnitude:t,weakMagnitude:n}=on(a+.19*e.power*Number(e.stage===`charge`),o,this.hit,s);this.pulse(t,n,75),this.nextPulse=.09}this.hit*=Math.exp(-t*7);let l=this.audio;l&&l.state===`running`&&(this.score?.update(a,Math.max(this.hit,a)),this.wash.gain.setTargetAtTime((n===`under`?.032:r===2?.043:.112)*(1+.16*Math.sin(e.t*1.5)),l.currentTime,.25),this.drag.gain.setTargetAtTime(.14*o+.009*a,l.currentTime,.035),this.filter.frequency.setTargetAtTime(850+o*1900+a*440,l.currentTime,.027))}},cn=[{id:`rainbow`,name:`彩虹鱒`,english:`Rainbow trout`,site:0,lures:[`spinner`,`fly`,`spoon`],depth:[.4,1.2],speed:[.5,1.1],kg:[.5,3],cm:[35,62],angle:6,distance:16,lb:8},{id:`dolly`,name:`花羔紅點鮭`,english:`Dolly Varden`,site:0,lures:[`spinner`,`jig`,`fly`],depth:[1.1,2.15],speed:[.35,.85],kg:[.4,2.8],cm:[32,60],angle:-15,distance:21,lb:8},{id:`coho`,name:`銀鮭`,english:`Coho salmon`,site:0,lures:[`spoon`,`spinner`,`plug`],depth:[.65,1.65],speed:[.7,1.5],kg:[2.8,6.8],cm:[58,82],angle:21,distance:26,lb:15},{id:`grayling`,name:`北極茴魚`,english:`Arctic grayling`,site:1,lures:[`fly`,`spinner`,`jig`],depth:[.04,.4],speed:[.3,.7],kg:[.24,1.1],cm:[28,45],angle:-9,distance:14,lb:6},{id:`pike`,name:`北方狗魚`,english:`Northern pike`,site:2,lures:[`plug`,`spoon`,`spinner`],depth:[.3,1.15],speed:[.8,1.7],kg:[1.6,7.7],cm:[57,101],angle:17,distance:23,lb:20},{id:`lake`,name:`湖鱒`,english:`Lake trout`,site:2,lures:[`jig`,`spoon`],depth:[4.2,6.8],speed:[.4,.95],kg:[1.7,7.1],cm:[52,86],angle:-20,distance:29,lb:15}],ln={spinner:[`旋轉亮片`,`穩定捲線讓葉片旋轉。收得越快，餌越容易升高。`],spoon:[`湯匙亮片`,`入水後先倒數下沉，再一收一停，讓亮片擺落。`],fly:[`助投浮球・毛鉤`,`輕餌搭配助投浮球，模擬水面附近的蟲。低速帶過緩流。`],jig:[`鉛頭軟餌`,`沉得快，適合探深。輕挑竿尖再停，讓餌自然落下。`],plug:[`泳型硬餌`,`用短促抽動和停頓模擬小魚。在淺層試停收。`]},un={rainbow:{site:`基奈河`,region:`KENAI RIVER`,season:`夏末至秋初`,latin:`Oncorhynchus mykiss`,mark:`淺銀色身體上有黑色細斑，體側常見粉紅色寬帶。尾鰭也常帶細斑。`,water:`基奈河有常住河中的虹鱒。牠們會在急緩流交界等水流送來昆蟲與食物。鮭魚產卵時，漂來的魚卵也是食物。`,plan:`先練穩定收餌。拋到流速不同的水交界，等亮片稍沉再啟動。餌走得太高，短暫停收讓它沉回來。`,fight:`魚跳出水面時降低竿尖，落水後收回多餘的線。用竿身的彈性緩衝下一波。`,quiz:[`淺色底上有深色小斑和粉紅側帶，通常是哪一群？`,`彩虹鱒`,`湖鱒`],source:`https://www.adfg.alaska.gov/static/regulations/fishregulations/PDFs/Southwest/2026sw_sfregs_trout_id.pdf`},dolly:{site:`基奈河`,region:`KENAI RIVER`,season:`夏末至秋初`,latin:`Salvelinus malma`,mark:`深橄欖色底上有淺黃至珊瑚色的圓點，和虹鱒的黑點相反。屬於紅點鮭類。`,water:`阿拉斯加有降海洄游和留居淡水的族群。找河道深槽邊緣，觀察被水帶來的昆蟲和魚卵。`,plan:`把亮片拋到緩流上緣，多等幾秒再回收。餌一離開目標水層，先停收，不要猛拉。`,fight:`小魚衝向岸邊會讓線突然鬆掉。放低竿尖同時補收線，再把竿抬回。`,quiz:[`餌太快浮到魚的上方，先怎麼做？`,`短暫停收讓餌下沉`,`加速收到底`],source:`https://www.adfg.alaska.gov/index.cfm?adfg=dollyvarden.main`},coho:{site:`基奈河下游`,region:`LOWER KENAI`,season:`夏末至秋季`,latin:`Oncorhynchus kisutch`,mark:`又稱銀大麻哈魚。剛入淡水多呈亮銀色，背部和尾鰭上葉有黑點。繁殖期體色會轉紅。`,water:`銀鮭從海中洄游入河。觀察主流旁的緩水灣、深潭入口與回流帶，讓餌從藏身處前方游過。`,plan:`先讓湯匙亮片下沉，再以穩定速度橫越緩流。在水層上緣停一下，讓亮片擺落。`,fight:`銀鮭會突然衝刺。聽見洩力器連響時先停收，等牠減速再捲線。`,quiz:[`洩力器持續出線，哪個動作能減少瞬間負荷？`,`停止強收，讓線杯洩力`,`鎖緊線杯猛收`],source:`https://www.adfg.alaska.gov/index.cfm?adfg=cohosalmon.main`},grayling:{site:`德爾塔清水河`,region:`DELTA CLEARWATER`,season:`夏季孵化期`,latin:`Thymallus arcticus`,mark:`高大的帆狀背鰭有彩色斑紋。體側銀灰、口小，和長吻的掠食魚很容易區分。`,water:`內陸冷涼的清澈泉水河。夏季注意水面浮出的昆蟲，找深潭或回流區。在當地也有人用小亮片和鉛頭鉤。`,plan:`本關用紡車輪搭助投浮球的簡化毛鉤釣組。把餌帶進緩流，慢收幾下就停，模仿漂浮的蟲。`,fight:`線細、魚口小。察覺咬口就短促提竿，勾牢後維持適度彎曲。`,quiz:[`夏天看見魚在緩流表面啄食昆蟲，優先試什麼？`,`淺層毛鉤`,`快速沉底的重鉛頭`],source:`https://www.adfg.alaska.gov/index.cfm?adfg=arcticgrayling.main`},pike:{site:`明托濕地`,region:`MINTO FLATS`,season:`夏季`,latin:`Esox lucius`,mark:`身體修長，扁寬的鴨嘴狀吻部有尖牙。背鰭靠近尾部，利於從伏擊位置瞬間加速。`,water:`內陸明托濕地有原生狗魚。夏季常埋伏在淺水與草帶旁。阿拉斯加不同流域對狗魚的管理不同。`,plan:`本關固定附防咬鋼絲前導線。沿淺區邊緣搜魚，泳型硬餌游一段停一下，或改用大銀色湯匙亮片。`,fight:`注意近岸二次衝刺。以側向竿壓帶開魚頭，別在最後幾公尺把洩力鎖死。`,quiz:[`狗魚的利齒容易割斷前導線，哪一種較合適？`,`防咬鋼絲前導線`,`細尼龍線直接接餌`],source:`https://www.adfg.alaska.gov/index.cfm?adfg=northernpike.main`},lake:{site:`內陸高山湖`,region:`ALPINE LAKE`,season:`夏季深水`,latin:`Salvelinus namaycush`,mark:`身體有乳白或淡黃色不規則斑，尾鰭深叉。雖然英名是 trout，分類上屬於紅點鮭類。`,water:`春季冰融時有機會在岸邊遇到牠。湖面升溫後會往深處冷水移動，本關在岸邊陡降的水下坡面探釣。`,plan:`用鉛頭軟餌倒數探深。到目標水層後短挑、緩收、再停沉。用亮片也可以，換餌要重新估沉降時間。`,fight:`深水拉力持久。把魚緩緩帶上來，抬竿時取回距離，降竿時捲掉多餘的線。`,quiz:[`入夏後表水變暖，湖鱒更可能待在哪裡？`,`陡坡旁的深冷水`,`全天曝曬的淺灘`],source:`https://www.adfg.alaska.gov/index.cfm?adfg=laketrout.main`}},dn=`https://www.adfg.alaska.gov/`;function fn(e){return e===`grayling`||e===`pike`?dn+`index.cfm?adfg=ByAreaInteriorTanana.fishingOpps&fishery=`+(e===`pike`?`Minto+Flats+Northern+Pike`:`Delta+Clearwater+River`):e===`lake`?dn+`index.cfm?adfg=laketrout.uses`:dn+`Static-sf/Region2/pdfpubs/Fishing_the_Kenai_River_2022.pdf`}var pn=dn+`index.cfm?ADFG=fishregulations.sport`;function mn(){let e=0,t=0,n=0,r=0,i=0,a=-1,o=-1,s=0,c=0,l=0,u=0,d=[];function f(f,p,m,h){let g=m.target;f===`cast`&&p.stage===`retrieve`&&(r=Math.hypot(p.lure.x,p.lure.z),i=Math.hypot(p.lure.x-p.spot.x,p.lure.z-p.spot.z)),p.stage===`retrieve`&&(e+=h,p.depth>=g.depth[0]&&p.depth<=g.depth[1]&&(t+=h,p.speed>=g.speed[0]&&p.speed<=g.speed[1]&&(n+=h))),f!==`bite`&&p.stage===`bite`&&(a=p.t-p.age),f===`bite`&&p.stage===`fight`&&(o=p.t-p.age-a),p.stage===`fight`&&(p.slip>.2&&(s+=p.slip*h),p.slack>.12&&(c+=h),l=Math.max(l,p.twist),p.age>=u&&(d.push({t:p.age,value:p.tension/p.limit,brake:m.drag}),u=p.age+.07))}function p(u){let f=u.target,p=un[f.id],m=Math.max(.01,d.at(-1)?.t??0),h=e=>d.map(t=>(t.t*400/m).toFixed(1)+`,`+(98-96*Math.min(1,t[e])).toFixed(2)).join(` `),g=i>5?`這一竿先練準度。調整角度，讓落點接近橘圈，保留誘餌沉降的距離。`:t<.4?`在魚層內的時間很短。試著先停收，再輕提讓餌回到魚的高度。`:o<0&&a>=0?`有咬訊卻沒揚竿。收線時先把另一根手指放在 W，魚一咬就短按。`:l>.37?`魚衝刺時仍在搖捲線器，容易捻線。等洩力聲變慢再收。`:c>1?`魚一往岸邊游就要補收，否則餘線太多，魚容易甩鉤。`:f.lures.includes(u.lure)?p.fight:`比較看看，改用`+ln[f.lures[0]][0]+`，保持相同收速。`;return`<h2>這一竿的紀錄</h2><p>${p.site}　·　${f.name}　·　${ln[u.lure][0]}</p>
    <div class="chapter"><b>落點與餌層</b><p>拋出 ${r.toFixed(1)} m，離參考點 ${i.toFixed(1)} m。收餌期間有 ${t.toFixed(1)} 秒位於目標魚層，佔 ${Math.round(t/Math.max(.01,e)*100)}%。深度和收速同時合適的時間為 ${n.toFixed(1)} 秒。</p><p>${p.plan}</p></div>
    <div class="chapter"><b>咬口</b><p>${o>=0?`魚咬餌後 `+o.toFixed(2)+` 秒揚竿。`:a>=0?`有咬訊，未能勾牢。`:`沒有確實的咬訊。`}</p></div>
    ${d.length?`<div class="chapter"><b>遛魚期間　·　${m.toFixed(1)} 秒</b>
    <svg class="history" viewBox="0 0 400 100"><path d="M0 2H400M0 50H400M0 98H400" stroke="#294c4333"/><polyline points="${h(`brake`)}" stroke="#b7602a" stroke-dasharray="5 3" stroke-width="1.5"/><polyline points="${h(`value`)}" stroke="#1a615a" stroke-width="1.6"/></svg>
    <p>綠線是拉力，橘色虛線是洩力門檻。頂線為線組的標稱斷裂負荷。洩力出線共約 ${s.toFixed(1)} m，明顯鬆線 ${c.toFixed(1)} 秒。</p></div>`:``}
    <div class="chapter"><b>下一竿試試</b><p>${g}</p></div><button class="primary" data-action="close">回到釣場</button>`}return{track:f,page:p}}function hn(e,t){let n=e===`pike`,r=e===`grayling`,i=e===`coho`,a=e===`dolly`,o=e===`lake`,s=e===`rainbow`,c=n||o||a,[l,u,d]={rainbow:[`#324e46`,`#b4bdb1`,`#8d674e`],dolly:[`#14302f`,`#526655`,`#ae582e`],coho:[`#193c52`,`#bacad0`,`#477489`],grayling:[`#153844`,`#8f9f9c`,`#7e4d50`],pike:[`#3a4d30`,`#687745`,`#987139`],lake:[`#1b3936`,`#5a6954`,`#71664b`]}[e],f=`field-`+e+t,p=n?47:i?33:39,m=n?77:i?91:86,h=`M `+(n?4:12)+` 64 Q 26 `+(n?63:45)+` 72 `+(p+4)+` C 145 `+(p-13)+` 202 `+(p-2)+` 248 51 L 262 52 Q 267 60 262 68 C 199 `+(m-7)+` 104 `+(m+15)+` 58 `+(m-5)+` Q 33 76 `+(n?4:12)+` 67 Z`,g=`M 248 52 Q 275 48 310 27 Q `+(o||r?266:n?280:296)+` 59 310 92 Q 271 72 248 68Z`,_=1527,v=()=>(_=_*16807%0x7fffffff)/0x7fffffff,y=``,b=``;for(let e=0;e<(r?32:n?112:205);e++){let t=65+v()*(i||s?250:191),l=p+v()*(i?22:r?30:m-p-3),u=(n?2.4:o?1.6:a?1.4:1.04)*(.48+v());y+=`<ellipse cx="`+t.toFixed(1)+`" cy="`+l.toFixed(1)+`" rx="`+(u*(n?1.55:1)).toFixed(1)+`" ry="`+u.toFixed(1)+`" opacity=".77" fill="`+(c?a&&e%3==1?`#ff8d62`:`#f8e2aa`:`#162c2a`)+`"/>`}for(let e=0;e<15;e++)b+=`<path d="M257 60L309 `+(28+e*4.5)+` M`+((n?193:r?93:120)+e*2.6)+` `+(p+6)+`l`+(e*.6+4)+` -`+(r?35:21)+`" />`;let x=r?`M91 43Q87 10 98 5Q164 2 189 14L180 39Z`:n?`M190 49Q206 24 222 30L234 51Z`:`M116 41Q134 17 141 18L166 42Z`;return`<svg class="plate" aria-hidden="true" viewBox="0 0 320 111" fill="none">
 <defs><linearGradient id="${f}" x1="0" y1="0" x2=".07" y2="1"><stop stop-color="${l}"/><stop offset=".29" stop-color="${u}"/><stop offset=".55" stop-color="${c?u:`#d5dcce`}"/><stop offset=".87" stop-color="${a?`#efa359`:`#f7e9c7`}"/><stop offset="1" stop-color="#bbbb96"/></linearGradient>
 <clipPath id="${f}crop"><path d="${h}"/>${i||s?`<path d="`+g+`"/>`:``}</clipPath>
 <clipPath id="${f}ray"><path d="${x}"/><path d="${g}"/></clipPath>
 <pattern id="${f}scale" patternUnits="userSpaceOnUse" width="5" height="4"><path d="M0 0Q5 2 0 4" stroke="#203c40" stroke-width=".6" opacity=".44"/></pattern></defs>
 <g fill="${d}" stroke="${l}" stroke-width="1.1"><path d="${g}"/><path fill="${r?`#2c6b75`:d}" d="${x}"/>
 <path d="M141 ${m-5}q10 15 36 16l-9 -20M204 73l26 12 -4 -19"/>
 ${n?``:`<path d="M208 47q13 -18 18 -7l-2 8"/>`}</g>
 <g clip-path="url(#${f}ray)" stroke="#182b2a" stroke-width=".95" opacity=".58">${b}</g>
 <path d="${h}" fill="url(#${f})" stroke="${l}"/>
 <g clip-path="url(#${f}crop)">${s?`<path d="M22 68Q100 52 266 60" stroke="#dc7f84" opacity=".73" stroke-width="10"/>`:``}
 <path d="M52 28H258V95H52Z" fill="url(#${f}scale)"/>${y}
 <path d="M48 61Q112 53 262 60" stroke="#ffefd3" opacity=".45"/></g>
 <path d="M52 ${p+10}q20 21 0 30 M${n?4:12} 66l31 1 5 -5" stroke="${l}" stroke-width="1.7"/>
 <path d="M61 70Q66 84 102 87Q94 73 61 70" fill="${d}" stroke="${l}"/>
 <circle cx="${n?45:35}" cy="${n?59:56}" r="5" fill="#efd19a" stroke="#243538"/><circle cx="${n?45:35}" cy="${n?59:56}" r="3.5" fill="#14232b"/><circle cx="${n?44:34}" cy="${n?58:55}" r="1.1" fill="white"/>
 </svg>`}function gn(){let e=`alaska.tackle.log.1`,t={caught:[],answered:[]},n=!0;try{let n=JSON.parse(localStorage.getItem(e)||`null`);n&&Array.isArray(n.caught)&&Array.isArray(n.answered)&&Object.assign(t,n)}catch{n=!1}function r(){try{localStorage.setItem(e,JSON.stringify(t))}catch{n=!1}}return{log:t,count:()=>new Set(t.caught.map(e=>e.id)).size,score(e){t.answered.includes(e)||(t.answered.push(e),r())},record(e,n,i,a){t.caught.unshift({id:n.target.id,weight:e.weight,length:e.length,lure:n.lure,lb:n.lb,drag:n.drag,time:Math.round(i),date:new Date().toLocaleDateString(`zh-TW`),expert:!n.guided,peak:a,gear:(n.rod===`soft`?`軟竿`:n.rod===`stiff`?`硬竿`:`中調竿`)+`・`+(n.lineType===`braid`?`編織線`:`尼龍線`)}),r()},page(){let e=cn.map(e=>{let n=t.caught.filter(t=>t.id===e.id),r=n.sort((e,t)=>t.weight-e.weight)[0];return`<button class="stamp ${r?`ink`:``}" data-action="species-${e.id}">${hn(e.id,`log`)}<b>${e.name}</b><small>${r?r.weight.toFixed(2)+` kg · `+n.length+` 尾`:`尚未手釣`}${t.answered.includes(e.id)?`　✓ 知識`:``}</small></button>`}).join(``);return`<h2>釣行日誌</h2><p>手釣 ${t.caught.length} 尾　・　辨識課題 ${t.answered.length} / 6</p>
     <div class="stamps">${e}</div>
     <p>${n?`紀錄依瀏覽器與開啟位置分開儲存。離線檔與本機網址不共用日誌，示範操作不列入。`:`這個瀏覽器無法儲存，紀錄只保留到本次離開。`}</p>
     ${t.caught.slice(0,24).map(e=>`<article class="entry"><b>${cn.find(t=>t.id===e.id)?.name}　${e.length} cm　${e.weight.toFixed(2)} kg</b><p>${e.date}　${e.expert?`自主`:`教練`}　${ln[e.lure][0]}　${e.gear??``} ${e.lb} lb　洩力 ${Math.round(e.drag*100)}%　峰值 ${e.peak.toFixed(1)} N　${e.time} 秒</p></article>`).join(``)}`}}}var _n=e=>e.id===`pike`?`鋼絲防咬前導`:`單鉤擬餌`,vn=e=>Math.round(5*(e.speed[0]+e.speed[1]))/10;function yn(e,t){return{target:e,rod:`medium`,lineType:`mono`,lure:e.lures[0],lb:e.lb,drag:.3,guided:t}}var bn=`https://www.adfg.alaska.gov/`,xn=(e,t)=>`<a href="${e}" target="_blank" rel="noreferrer">${t} ↗</a>`;function Sn(e,t,n){let r=e.target,i=un[r.id],a=(e,t,n)=>`<option value="${e}" ${n?`selected`:``}>${t}</option>`;return`<div class="indexstrip">${cn.map((e,t)=>`<button aria-pressed="${r.id===e.id}" data-action="species-${e.id}"><em>0${t+1}</em>${e.name}</button>`).join(``)}</div>
 <div class="specArt">${hn(r.id,`guide`)}<small>${r.english.toUpperCase()}</small></div>
 <div class="fishTitle"><h2>${r.name}</h2><i>${i.latin}</i></div><p>${i.mark}</p>
 <div class="chapter"><b>${i.site}　·　${i.season}</b><p>${i.water}</p></div>
 <div class="chapter"><b>讀水與操餌</b><p>${i.plan}</p><p>${i.fight}</p></div>
 <div class="chapter"><b>設定釣組　·　${_n(r)}</b>
 <p>推薦 ${r.lures.map(e=>ln[e][0]).join(`、`)}。練習水層 ${r.depth.join(`–`)} m，收速 ${r.speed.join(`–`)} m/s。</p>
 <div class="kit">
 <label>擬餌<select name="lure">${Object.keys(ln).map(t=>a(t,ln[t][0],e.lure===t)).join(``)}</select></label>
 <label>線強<select name="lb">${[4,6,8,10,12,15,20,25].map(t=>a(t,t+` lb`,e.lb===t)).join(``)}</select></label>
 <label>釣竿<select name="rod">${a(`soft`,`軟調 · 緩衝大`,e.rod===`soft`)}${a(`medium`,`中調 · 均衡`,e.rod===`medium`)}${a(`stiff`,`硬調 · 反應快`,e.rod===`stiff`)}</select></label>
 <label>釣線<select name="lineType">${a(`mono`,`尼龍 · 有延展`,e.lineType===`mono`)}${a(`braid`,`編織 · 低延展`,e.lineType===`braid`)}</select></label>
 <label>收速 <output id="rate"></output><input type="range" name="speed" min=".2" max="2.4" value="${t}" step=".1"></label>
 <label>洩力 <output id="brake"></output><input type="range" name="drag" min=".10" max=".85" value="${e.drag}" step=".05"></label>
 </div>
 <p>軟竿和尼龍線能吸收衝擊。硬竿搭編織線反應較直接，急拉時更要靠洩力保護線組。</p><p id="explain"></p><button data-action="recipe">套用建議釣組</button></div>
 <div class="chapter"><b>釣法模式</b><p>教練會幫忙對準方向並標出落點。自主模式自己找角度、讀水和抓咬口時機，魚也更挑餌。</p>
 <label class="mode"><input type="checkbox" name="guided" ${e.guided?`checked`:``}/> 開啟教練提示</label></div>
 <div class="chapter"><b>魚獵局實地資料</b><p>釣場為地景示意。遊戲的落點、魚重、水層與建議釣組是練習設定，不能用來判定合法漁季。出釣前請確認執照、當日緊急命令及水域限制。</p>
 <div class="sources">${xn(i.source,`辨識`)}${xn(fn(r.id),`釣場與方法`)}${xn(pn,`規章與緊急命令`)}</div></div>
 <details><summary>延伸圖鑑　·　阿拉斯加還能釣什麼？</summary>
 <p>以下比較當地其他魚種，遊戲可實釣的是上方六種。辨認鮭魚時，先看尾鰭，再看牙齦，不能只看體色。</p>
 <b>阿拉斯加五種太平洋鮭</b>
 <p>帝王鮭 Chinook　尾鰭上下葉常有黑點，下顎牙齦黑色。銀鮭 Coho 通常只有上葉有黑點，牙齦較白。</p>
 <p>紅鮭 Sockeye　背及尾無明顯黑點。成熟時常呈綠頭紅身。</p>
 <p>狗鮭 Chum　尾部也少明顯斑點，瞳孔較大。和本遊戲的北方狗魚是完全不同的魚。</p>
 <p>粉紅鮭 Pink　尾鰭上下葉有明顯的橢圓黑斑，洄游雄魚背部隆起。</p>
 <b>沿海魚種</b><p>太平洋大比目魚 Halibut、Lingcod（Ophiodon elongatus） 和多種岩魚 Rockfish 也是海釣對象。釣岩魚常沿岩礁在近底層操餌，不能照搬溪釣設定。</p>
 <div class="sources">${xn(bn+`static/regulations/fishregulations/PDFs/southeast/2025se_sfregs_salmon_id.pdf`,`鮭魚辨識圖`)}${xn(bn+`static/fishing/pdfs/sport/byarea/southeast/publications/sitka_halibut.pdf`,`沿海魚種`)}</div></details>
 <div class="paperFoot"><button data-action="apply" class="primary">${n?`重開釣次`:`前往練釣`}　→</button><button data-action="show">看示範</button></div>`}function Cn(e,t,n){let r=t.target,i=Math.max(.1,(r.depth[0]+r.depth[1])*.5/fe[t.lure]);e.querySelector(`#explain`).textContent=ln[t.lure][1]+` 靜水估計約 `+i.toFixed(1)+` 秒沉到目標中層。`+(r.lures.includes(t.lure)?``:`這種餌較難吸引目標魚。`)+(t.lb<r.lb?` 細線容錯低。`:``)+(t.drag>.55?` 洩力過緊，衝刺容易斷線。`:``),e.querySelector(`#rate`).textContent=n.toFixed(1)+` m/s`,e.querySelector(`#brake`).textContent=Math.round(t.drag*100)+`% · `+(t.lb*4.448*t.drag).toFixed(1)+` N`}function wn(e,t){let[n,r,i]=un[e.id].quiz,a=[`<button data-action="right">${r}</button>`,`<button data-action="wrong">${i}</button>`];return Math.random()>.5&&a.reverse(),t?``:`<div class="challenge"><b>${n}</b><div>${a.join(``)}</div><p role="status"></p></div>`}var Tn=`<h2>從第一竿開始</h2>
 <div class="chapter"><b>01　看水，選餌</b><p>先在圖鑑選魚，套用建議釣組。線強是斷裂負荷，洩力是線杯開始放線的比例。從約三成開始，魚衝刺時留緩衝。</p></div>
 <div class="chapter"><b>02　瞄準，按住再放</b><p>A、D 或左搖桿調方向。按住空白鍵、滑鼠左鍵或 RT 蓄力，估計距離進入橘色區就放開。沒對準可按 R 再來。</p></div>
 <div class="chapter"><b>03　先沉，再收</b><p>讓餌下沉到魚出沒的水層，再按住收線。↑ ↓ 改速度，短點 W 或滑鼠右鍵讓餌跳起。V 看水下，觀察魚怎麼跟餌。</p></div>
 <div class="chapter"><b>04　咬住才揚竿</b><p>咬訊出現時點一下 W、右鍵或 LT。持續壓著收線不會自動揚竿。也能放開再按一次收線。</p></div>
 <div class="chapter"><b>05　用竿與洩力遛魚</b><p>收餘線防脫鉤。魚急衝、線杯響就暫停收線。用 [ ] 調整洩力，S 主動放線。魚一疲倦，提竿拉近、降竿捲線，帶到水面入網。</p></div>
 <div class="chapter"><b>06　辨識後放流</b><p>觀察斑紋、背鰭與尾鰭。遊戲採放流制。實地先確認當地規定，能放流的魚儘快溜回，濕手操作、留在水中。</p></div>
 <div class="chapter"><b>手把與鍵盤</b><p>手把 RT 或 A 拋收、LT 或 X 提竿、B 放線、方向鍵上下調收速、左右調洩力、Y 切鏡、Start 暫停。暫停時 Start 繼續。鍵盤 P 示範、V 換鏡、G 圖鑑、H 隱藏、M 配樂、Esc 暫停。</p></div>`,En=(e,t,n)=>Math.max(t,Math.min(n,e)),Dn=`<svg viewBox="0 0 52 52" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><circle cx="26" cy="26" r="24"/><path d="M5 27l13-13 7 8 7-11 14 15m-35 6c7-3 15-8 24-3l6-5-1 9-6-2c-7 7-17 5-23 1Zm7 7q7 4 16-1"/><circle cx="18" cy="31" r="1"/></svg>`,On={ready:`找準落點`,charge:`蓄力拋投`,cast:`觀察落點`,retrieve:`控制餌層`,bite:`咬餌了！`,fight:`遛魚控線`,landed:`成功入網`,lost:`再試一竿`},kn=[`bank`,`side`,`under`],An={bank:`持竿`,under:`水下`,side:`岸側`,catch:`入網`},jn={KeyV:`view`,KeyP:`auto`,KeyR:`reset`,KeyG:`book`,KeyM:`music`,KeyH:`hide`,Escape:`pause`,KeyJ:`journal`,ArrowUp:`faster`,ArrowDown:`slower`,BracketLeft:`loosen`,BracketRight:`tighten`},Mn={Space:`hold`,KeyW:`lift`,KeyS:`release`,KeyA:`left`,KeyD:`right`,ArrowLeft:`left`,ArrowRight:`right`},Nn=`
 <div class="vignette"></div>
 <div class="instruments">
  <header><button data-action="book" class="crest">${Dn}<span><small id="region"></small><b id="water"></b></span></button>
   <div class="tools">
   <button data-action="book">圖鑑與釣組 <kbd>G</kbd></button><button data-action="journal" id="log"></button>
   <button data-action="auto" id="auto"></button><button data-action="view" id="view"></button>
   <button data-action="pause" aria-label="暫停與設定" class="pause"><svg viewBox="0 0 20 20" width="17" height="17"><path stroke="currentColor" stroke-width="4" d="M6 3v14M14 3v14"/></svg></button>
   </div>
  </header>
  <div id="spot" hidden><i></i><span></span></div><div id="pin" hidden></div>
  <div class="castDeck">
   <div class="readout">
    <div class="minor"><span id="mode"></span><i></i><span id="species"></span></div>
    <h1 id="step"></h1><p id="advice"></p>
    <div id="meter"><div class="read"><b></b><span></span></div><div class="bar"><span></span><i></i><em></em></div></div>
    <div class="strain" hidden><svg viewBox="0 0 300 34" preserveAspectRatio="none"><path class="threshold" stroke-dasharray="3 3"/><path class="trace"/></svg><span id="strainValue"></span></div>
    <div class="params"><button data-action="book" id="lure"></button><span id="line"></span><span id="depth"></span></div>
   </div>
   <div class="reel">
    <div class="adjust"><button data-action="slower" aria-label="降低收速">−</button><span id="speed"></span><button data-action="faster" aria-label="提高收速">＋</button></div>
    <div class="adjust"><button data-action="loosen" aria-label="調鬆洩力">−</button><span id="drag"></span><button data-action="tighten" aria-label="調緊洩力">＋</button></div>
   </div>
  </div>
  <div class="actions"><button data-action="help" aria-label="怎麼釣">?</button><button data-hold="left">◀</button><button data-hold="right">▶</button><button data-hold="hold" class="mainKey"></button><button data-hold="lift">提竿 <kbd>W</kbd></button><button data-hold="release">放線 <kbd>S</kbd></button><button data-action="reset">重拋 <kbd>R</kbd></button></div>
 </div>
 <div class="outcome" hidden></div>
 <button id="showHud" data-action="hide" hidden>顯示介面</button>
 <div class="sheet" hidden><div role="dialog" aria-modal="true" class="paper"><div class="paperTop"><span>ALASKA　/　FIELD NOTES</span><button data-action="close" aria-label="關閉">×</button></div><div class="pages"></div></div></div>
`;function Pn(e){let t=document.querySelector(`main`),n=document.querySelector(`#intro`);t.classList.add(`fishery`);let r=document.createElement(`div`);r.className=`inlet`,r.innerHTML=Nn,t.append(r);let i=e=>r.querySelector(e),a=i(`.outcome`),o=i(`.sheet`),s=i(`.pages`),c=i(`.instruments`),l=nn(e),u=an(l.camera),d=gt(l.scene,l.camera),f=new sn,p=gn(),m=new URLSearchParams(location.search),h=yn(cn.find(e=>e.id===m.get(`fish`))??cn[0],!m.has(`expert`)),g=mn(),_=he(h),v=_.s,y=vn(h.target),b=m.has(`auto`),x=b,S=b,C,w={...h},T=y,E=`bank`,D=`bank`,O=!1,ee=m.has(`q`)?En((Number(m.get(`q`))||0)-1,0,2):1,k=0,te=0,A=0,ne=0,re=0,ie=0;l.resize(ee);let ae=[],j=[],M=0,N=new Set,P=new Set,F=new Set,I=new Map,L=()=>v.stage===`landed`||v.stage===`lost`,R=()=>{N.clear(),P.clear(),I.clear(),F.clear()},z=(e,t)=>{let n=i(e);n.textContent!==t&&(n.textContent=t)},B=e=>N.has(e)||P.has(e)||F.has(e)||Array.from(I.values()).includes(e);function V(){let e=(e,t,n)=>`<label>${e}<input type="range" min="0" max="100" name="${t}" value="${Math.round(100*n)}"></label>`;return`<h2>已暫停</h2><div class="menu"><button class="primary" data-action="close">繼續釣魚</button><button data-action="help">怎麼釣</button><button data-action="book">魚種與釣組</button><button data-action="journal">釣行日誌</button></div>
   <div class="chapter"><b>影像與聲音</b><div class="kit"><label>畫質<select name="quality">${[`流暢`,`標準`,`細緻`].map((e,t)=>`<option value="`+t+`" `+(t===ee?`selected`:``)+`>`+e+`</option>`).join(``)}</select></label>${e(`總音量`,`volume`,f.volume)}${e(`背景音樂`,`music`,f.music)}${e(`震動強度`,`rumble`,f.strength)}</div><p id="perf"></p></div>
   <div class="chapter"><b>手把震動</b><p>連接手把後按任一鍵。咬餌是短震，拉力越大，低頻震動越強。急衝時會有連續細震。裝置與瀏覽器需要支援震動，手把無法產生真實釣竿的反向阻力。</p><button data-action="test">測試震動</button><p id="motors"></p></div>
   <div class="menu"><button data-action="hide">隱藏介面 H</button>${location.protocol===`file:`?``:`<a href="./">返回阿拉斯加主選單</a>`}</div>`}function H(t){R(),C=t,o.hidden=!1,f.pause(!0),t===`book`&&(w={...h},T=y),s.innerHTML=t===`book`?Sn(w,T,v.stage!==`ready`):t===`help`?Tn:t===`journal`?p.page():t===`review`?g.page(h):V(),t===`book`&&Cn(s,w,T),t===`pause`&&z(`#motors`,f.status),t===`pause`&&z(`#perf`,(ae.length>3?`近 `+ae.length+` 幀平均 `+(ae.length/ae.reduce((e,t)=>e+t,0)).toFixed(1)+` FPS　·　`:``)+e.width+` × `+e.height),s.scrollTop=0,r.classList.add(`open`),i(`.paperTop button`).focus({preventScroll:!0})}function oe(e,t=!1){let n=s.scrollTop;w=yn(e,w.guided),T=vn(e),s.innerHTML=Sn(w,T,v.stage!==`ready`),Cn(s,w,T),s.scrollTop=t?n:0}function U(){o.hidden=!0,C=void 0,R(),r.classList.remove(`open`),f.pause(!1),re=performance.now(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function se(){c.hidden=O||!!A,i(`#showHud`).hidden=!O||!!A}function W(e=!1){f.stop(),R(),e?(_=he(h),v=_.s):_.reset(),g=mn(),te=v.t,j.length=0,M=0,k=0,A=0,a.hidden=!0,x=b,E=D=`bank`,O=!1,se(),Z()}function ce(){b=!0,x=!0,S=!0,(v.stage===`ready`||L())&&(h=yn(h.target,h.guided),y=vn(h.target),W(!0))}function G(){b&&(b=!1,S=!1,D=E===`catch`?`bank`:E,L()&&le())}function le(){let e=h.target,t=un[e.id],n=v.stage===`landed`;a.hidden=!1,se(),a.innerHTML=`<div class="minor">${x?`示範釣次　·　不列入紀錄`:n?`入網　/　`+e.english.toUpperCase():`本次觀察`}</div>
   <h2>${n?e.name+`　`+v.length+` cm　`+v.weight.toFixed(2)+` kg`:`這一竿未能上魚`}</h2>
   <p>${n?t.mark:v.reason}</p>
   ${n?`<div class="statLine">用時 `+Math.round(A-te)+` 秒　·　峰值 `+k.toFixed(1)+` N　·　`+ln[h.lure][0]+`</div>`:``}
   ${n&&!b?wn(e,p.log.answered.includes(e.id)):``}
   <div class="endActions"><button class="primary" data-action="${b?`take`:`reset`}">${b?`我來試試`:n?`放流再釣`:`再拋一竿`}</button>
   <button data-action="review">釣次分析</button><button data-action="book">換魚種</button>${n?`<button data-action="next">下一課 →</button>`:`<button data-action="auto">看示範</button>`}</div>`}function K(e){if(e===`pause`)C?U():H(`pause`);else if(e===`close`)U();else if(e===`book`||e===`journal`||e===`help`||e===`review`)H(e);else if(e===`test`)f.test(),z(`#motors`,f.status);else if(e.startsWith(`species-`))C!==`book`&&H(`book`),oe(cn.find(t=>t.id===e.slice(8)));else if(e===`recipe`)oe(w.target,!0);else if(e===`apply`||e===`show`)h={...w},y=T,U(),b=S=e===`show`,b&&(h=yn(h.target,h.guided),y=vn(h.target)),W(!0);else if(e===`hide`)C&&U(),O=!O,se();else if(!C){if(e===`right`||e===`wrong`){let t=e===`right`;t&&(p.score(h.target.id),i(`.challenge div`).hidden=!0),z(`.challenge p`,t?`正確，已記錄在日誌。`:`再想想。`+un[h.target.id].plan)}else e===`music`?f.musicTo(f.music?0:.22):e===`auto`?(b?G():ce(),Z()):e===`take`||e===`reset`||e===`next`?(e!==`next`&&(b=S=!1),e===`next`&&(h=yn(cn[(cn.indexOf(h.target)+1)%cn.length],h.guided),y=vn(h.target)),W(e===`next`)):e===`view`?(b&&!S&&D===`under`?S=!0:(D=kn[(kn.indexOf(E)+1)%kn.length],S=!1),Z()):[`faster`,`slower`,`tighten`,`loosen`].includes(e)&&(G(),e===`faster`||e===`slower`?y=En(Math.round(y*10)+(e===`faster`?1:-1),2,24)/10:h.drag=En(Math.round(h.drag*20)+(e===`tighten`?1:-1),2,17)/20)}}s.oninput=function(e){let t=e.target,n=Number(t.value);C===`book`&&(t.name===`drag`&&(w.drag=n),t.name===`speed`&&(T=n),t.name===`guided`&&(w.guided=t.checked),t.name===`lure`&&(w.lure=t.value),t.name===`lb`&&(w.lb=n),t.name===`rod`&&(w.rod=t.value),t.name===`lineType`&&(w.lineType=t.value),Cn(s,w,T)),t.name===`volume`&&f.volumeTo(n/100),t.name===`music`&&f.musicTo(n/100),t.name===`rumble`&&(f.strength=n/100,f.stop()),t.name===`quality`&&l.resize(ee=n)},r.onclick=e=>{let t=e.target.closest(`[data-action]`)?.dataset.action;e.target===o?U():t&&(C&&t!==`show`&&t!==`apply`||f.start(),K(t))},window.onkeydown=e=>{if(e.metaKey||e.ctrlKey||e.altKey||C&&e.code!==`Escape`)return;let t=Mn[e.code],n=jn[e.code];if(n||t){if(C||f.start(),e.preventDefault(),n)(!e.repeat||[`faster`,`slower`,`tighten`,`loosen`].includes(n))&&K(n);else if(!e.repeat){if(L()&&t===`hold`){K(`reset`);return}G(),P.add(t),N.add(t)}}},window.onkeyup=e=>P.delete(Mn[e.code]),e.oncontextmenu=e=>e.preventDefault(),e.onmousedown=e=>{C||L()||e.button===2&&(P.add(`lift`),N.add(`lift`))},window.addEventListener(`mouseup`,e=>{if(e.button===2&&P.delete(`lift`),e.button===0)for(let[t,n]of I)n===`hold`&&e.buttons===2&&I.delete(t)}),t.onpointerdown=t=>{if(C||L())return;let n=t.target;f.start();let r=n.closest(`[data-hold]`)?.dataset.hold??(n===e?t.button===2?`lift`:`hold`:``);r&&(G(),N.add(r),I.set(t.pointerId,r),n.setPointerCapture(t.pointerId),t.preventDefault())},t.onpointercancel=t.onpointerup=e=>{I.delete(e.pointerId)},e.onwheel=e=>{C||(K(e.deltaY>0?`slower`:`faster`),e.preventDefault())};let q=[],J=0,ue=!1;function de(){if(ue)return;let e;try{e=Array.from(navigator.getGamepads?.()??[]).find(e=>e?.connected)??void 0}catch{ue=!0}if(f.connect(e),F.clear(),J=0,!e){q=[];return}let t=e.buttons.map(e=>e.pressed||e.value>.45),n=e=>t[e]&&!q[e];if(n(9)||C&&n(1))K(`pause`);else if(!C){if(t.some(Boolean)&&f.start(),L()&&n(0)){K(`reset`),q=t;return}for(let[e,t]of[[3,`view`],[8,`auto`],[12,`faster`],[13,`slower`],[14,`loosen`],[15,`tighten`]])n(e)&&K(t);(t[0]||t[7])&&F.add(`hold`),(t[2]||t[6])&&F.add(`lift`),t[1]&&F.add(`release`),J=Math.abs(e.axes[0])>.16?e.axes[0]:0,(F.size||J)&&G()}q=t}let fe=i(`.bar`),pe=i(`#meter`),me=i(`#spot`),Y=i(`#pin`);function X(e,t,n,r,i,a=-1){z(`.read b`,e),z(`.read span`,t);let o=e=>En(e*100,0,100)+`%`;fe.style.setProperty(`--pct`,o(n)),fe.style.setProperty(`--low`,o(r)),fe.style.setProperty(`--high`,o(i)),fe.style.setProperty(`--mark`,a<0?`-10%`:o(a))}function Z(){let e=v.stage,t=h.target,n=un[t.id],a=h.guided||b,o=e===`charge`||e===`ready`,s=Math.round(Math.hypot(v.spot.x,v.spot.z)*10)/10;r.dataset.stage=e,z(`#region`,n.region+`　/　AK`),z(`#water`,n.site+`　·　`+n.season),z(`#log`,`日誌 `+p.count()+`/6`),z(`#auto`,b?`接手 P`:`示範 P`),i(`#auto`).setAttribute(`aria-pressed`,String(b)),z(`#view`,(b&&S?`輪播`:`視角`)+` · `+An[E]+` V`),z(`#mode`,b?`教練示範`:a?`教練陪釣`:`自主實釣`),z(`#species`,t.name+(o?`　流速 → `+v.current.toFixed(2)+` m/s`:`　`+t.english)),z(`#step`,On[e]),z(`#speed`,b?`實收 `+(e===`fight`||e===`retrieve`?v.speed:0).toFixed(1)+` m/s`:`收速 `+y.toFixed(1)+` m/s`),z(`#drag`,`洩力 `+Math.round(h.drag*100)+` %`),z(`#lure`,ln[h.lure][0]+` · `+h.lb+` lb`),z(`#line`,o?`方向 `+Math.round(v.aim)+`°`:`出線 `+v.line.toFixed(1)+` m`),z(`#depth`,o?`魚層 `+t.depth.join(`–`)+` m`:`深度 `+v.depth.toFixed(2)+` m`),z(`.mainKey`,o?`按住拋投　␣`:e===`bite`?`鬆開再按　␣`:`按住收線　␣`),pe.hidden=e===`ready`||e===`cast`;let c=v.hint;if(e===`ready`&&(c=a?`按住空白鍵蓄力，到 `+s+` m 時放開。`:`往`+(t.angle<0?`左`:`右`)+`側約 `+Math.abs(t.angle)+`°、距岸約 `+t.distance+` m 搜魚。A、D 瞄準。`),!a&&e===`charge`&&(c=`放開拋出，預估落點取決於蓄力與餌型。`),e===`charge`&&X(`預計 `+v.range.toFixed(1)+` m`,a?`目標 `+s+` m`:`蓄力 `+Math.round(v.power*100)+` %`,v.range/43,a?(s-1.6)/43:0,a?(s+1.6)/43:0),e===`retrieve`){let e=t.depth[1]*1.5;X(`餌深 `+v.depth.toFixed(2)+` m`,a?`魚層 `+t.depth.join(`–`)+` m`:`餌速 `+v.speed.toFixed(1)+` m/s`,v.depth/e,a?t.depth[0]/e:0,a?t.depth[1]/e:0),a||(c=`注意竿尖與水面。按住收線，點 W 操餌。`)}if(e===`bite`&&(X(`揚竿時機`,Math.max(0,v.biteWindow-v.age).toFixed(1)+` s`,1-v.age/v.biteWindow,0,1),c=`現在點一下 W 或滑鼠右鍵！`),i(`.strain`).hidden=e!==`fight`,e===`fight`){let e=e=>(33-32*e).toFixed(1);i(`.threshold`).setAttribute(`d`,`M0 `+e(h.drag)+`H300`),i(`.trace`).setAttribute(`d`,j.map((t,n)=>(n?`L`:`M`)+(80-j.length+n)*3.79+` `+e(t)).join(` `)),z(`#strainValue`,v.twist>.3?`捻線 `+Math.round(v.twist*100)+`%`:v.slip>.12?`洩力 `+v.slip.toFixed(1)+` m/s`:v.slack>.1?`鬆線 `+v.slack.toFixed(1)+` m`:`峰值 `+k.toFixed(1)+` N`),X(`張力 `+v.tension.toFixed(1)+` / `+v.limit.toFixed(0)+` N`,`魚力 `+Math.round(v.energy*100)+`%`,v.tension/v.limit,.12,.54,h.drag),v.twist>.32&&(c=`捲線器還在洩力，暫時停收，避免捻線。`),a||(c=v.slip>.24?`線杯出線中`:v.slack>.12?`注意餘線`:`用竿身彈性吸收衝擊。`)}b&&(c=e===`fight`?v.slip>.25?`讓洩力器放線，等魚停下。`:v.lift>.45?`抬竿把魚帶近。`:`降竿收回餘線。`:e===`bite`?`等咬口確實，短促揚竿。`:e===`ready`?`瞄準魚道後方，留出沉降的距離。`:e===`charge`?`接近 `+s+` m 放開。`:c),e===`ready`&&a&&!b&&Math.abs(v.aim-t.angle)>3&&(c=`用 A、D 調整角度，對準橘圈再蓄力。`),z(`#advice`,c),z(`#spot span`,s+` m`),fe.classList.toggle(`warn`,e===`fight`&&(v.tension/v.limit>.7||v.slack>.15))}function ge(e){let t=(e-re)/1e3,r=re?En(t,0,.12):.016;if(re=e,de(),C===`pause`&&z(`#motors`,f.status),C||document.hidden){requestAnimationFrame(ge);return}t>0&&ie>2&&(ae.push(t),ae.length>120&&ae.shift());let a=v.stage,o=+!!B(`right`)-!!B(`left`)+J;_.step(r,{hold:B(`hold`),lift:B(`lift`),release:B(`release`),steer:o,speed:y,auto:b}),a===`ready`&&v.stage===`charge`&&(te=v.t-v.age),g.track(a,v,h,r),N.clear(),v.stage===`fight`&&(k=Math.max(k,v.tension),v.t>=M&&(M=v.t+.055,j.push(En(v.tension/v.limit,0,1)),j.length>80&&j.shift())),a!==v.stage&&L()&&(A=v.t,!x&&v.stage===`landed`&&p.record(v,h,A-te,k),le()),b&&L()&&v.age>(v.stage===`landed`?6:3)&&(v.stage===`landed`?K(`next`):(h=yn(h.target,h.guided),y=vn(h.target),W(!0))),E=v.stage===`landed`?`catch`:b&&S?v.stage===`retrieve`||v.stage===`bite`?`under`:v.stage===`fight`?[`bank`,`under`,`side`][Math.floor(v.age/5)%3]:`bank`:D;let s={s:v,setup:h,site:h.target.site,view:E,dt:r};if(u.frame(s),d(s),l.draw(s),f.update(s),E===`bank`&&(v.stage===`ready`||v.stage===`charge`)){h.guided||b?u.project(me,v.spot.x,.04,v.spot.z):me.hidden=!0;let e=v.stage===`charge`?v.range:h.guided||b?Math.hypot(v.spot.x,v.spot.z):19;u.project(Y,Math.sin(v.aim*Math.PI/180)*e,.03,-Math.cos(v.aim*Math.PI/180)*e)}else me.hidden=Y.hidden=!0;(a!==v.stage||e>ne||An[E]!==i(`#view`).dataset.current)&&(Z(),ne=e+50,i(`#view`).dataset.current=An[E]),++ie===2&&(n.hidden=!0),requestAnimationFrame(ge)}window.addEventListener(`blur`,()=>{R(),f.stop()}),document.addEventListener(`visibilitychange`,()=>{R(),document.hidden&&ie>1&&!C&&H(`pause`)}),window.addEventListener(`resize`,()=>l.resize(ee)),window.addEventListener(`pagehide`,()=>f.pause(!0)),e.addEventListener(`webglcontextlost`,()=>{f.stop(),n.hidden=!1,n.textContent=`畫面已中斷，請重新整理以恢復釣場。`}),Z(),requestAnimationFrame(ge)}export{Pn as angling};