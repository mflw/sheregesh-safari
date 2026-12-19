(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const vc=2500,yt=1410,Yr=20,gl=1,{abs:jr,sin:Hi,min:zr,max:bi,exp:md}=Math,Ma=(i,e,t)=>{const n=zr(1,bi(0,(t-i)/(e-i)));return n*n*(3-2*n)};function gd(i){if(i.metres>=i.nextGate-107){const e=(i.seed^Math.round(i.nextGate/vc))&1?1:-1;i.route={x:i.x+26*Hi(i.travel),d:i.d+99,sign:e},i.nextGate+=vc}i.route&&i.d>i.route.d+yt+170&&(i.route=null)}function vn(i,e){return i.x+i.sign*(6+30*(1-md(-bi(e,0)/90))+15*Hi(.018*e)+4*Hi(.031*e))}function _c(i,e,t){if(!i)return 1/0;const n=t-i.d;return n<-36||n>yt+70?1/0:zr(jr(n)-18,jr(e-vn(i,n))-Yr+bi(0,-n))}function Kr(i,e,t,n=0){if(!i)return!1;const r=t-i.d;return r>yt+69?!1:r>yt-7&&jr(e-vn(i,yt))<78+n?!0:_c(i,e,t)<n}function Ql(i,e,t,n,r){if(!i)return n;const s=t-i.d;if(s<-36||s>yt+70)return n;const o=jr(e-vn(i,s)),a=Ma(yt-16,yt+12,s),c=(1-Ma(0,16,zr(jr(s)-18,o-Yr+bi(0,-s)-a*65)))*(1-Ma(yt+40,yt+70,s));return c<=0?n:n+c*(-.256*t+1.96*Hi(s*.039)+.48*Hi(s*.077)-n)}const Yh=`
  uniform vec3 piste;
  float trailX(float z){
    return piste.x+piste.z*(6.+30.*(1.-exp(-max(0.,z)/90.))+15.*sin(.018*z)+4.*sin(.031*z));
  }
  float roadEdge(vec2 p){
    float z=p.y-piste.y;
    return min(abs(z)-18.,abs(p.x-trailX(z))-${Yr}.+max(0.,-z));
  }
  vec3 groomSnow(vec2 p,vec3 n){
    float z=p.y-piste.y;
    if(piste.z==0. || z< -36. || z>${yt+70}.)return n;
    float dx=p.x-trailX(z), k=clamp((z-${yt-16}.)/28.,0.,1.);
    float side=abs(dx)-${Yr}.+max(0.,-z)-65.*k*k*(3.-2.*k), crossway=abs(z)-18.;
    float t=clamp(min(side,crossway)/16.,0.,1.);
    if(t>=1.)return n;
    float end=clamp((z-${yt+40}.)/30.,0.,1.);
    float slope=piste.z*((z>0. ? exp(-z/90.)/3. : 0.)+.27*cos(.018*z)+.124*cos(.031*z));
    vec2 grad=side<crossway ? vec2(sign(dx),-sign(dx)*slope-step(z,0.)-65.*6.*k*(1.-k)/28.) : vec2(0.,sign(z));
    float edge=1.-t*t*(3.-2.*t), stop=1.-end*end*(3.-2.*end);
    vec2 dw=-6.*t*(1.-t)*grad/16.*stop-vec2(0.,6.*end*(1.-end)*edge/30.);
    vec3 hill=vec3(1.96*sin(z*.039)+.48*sin(z*.077),0.,.07644*cos(z*.039)+.03696*cos(z*.077));
    return mix(n,hill,edge*stop)+vec3(0.,dw*(hill.x-n.x));
  }
`;function vd(i){const e=[];for(let t=0;t<14;t++){const n=t===3||t===9||t===12;e.push({i:t,board:n||t%3===1,rest:n,gettingUp:t===9,phase:i%97+t*2.39,speed:n?0:[6.5,12,16,10,9][t%5],side:t===9?-1:1,active:!1})}return e}function eu(i,e,t,n){const r=i.phase+n*(i.speed<9?.77:1.04);if(i.rest){i.x=vn(e,t)+i.side*(Yr-1.6)+.28*Hi(i.phase),i.d=e.d+t;return}const s=8.6*Hi(i.phase)+(i.speed<9?5.8:3.1)*Hi(r);i.x=vn(e,bi(0,t))+s+e.sign*1.17*zr(0,t),i.d=e.d+bi(0,t)+.13*zr(0,t)-.14*s*bi(0,zr(1,1-t/22))}function _d(i,e,t){const n=e.route;if(!n)return;const r=e.d-n.d;if(r<-119||r>yt+15||jr(e.x-vn(n,r))>150){for(const s of i)s.active=!1;return}for(const s of i){(!s.active||s.z<r-14||!s.rest&&s.z>r+164)&&(s.z=s.active?s.z<r-14?s.z+158:r-12:(s.rest?bi(0,r-8):r-8)+s.i*10,s.active=!0,eu(s,n,s.z,e.age-t));const o=s.x,a=s.d;if(s.z+=t*s.speed,eu(s,n,s.z,e.age),s.visible=s.z>-98&&s.z<yt-9&&s.d-e.d<108&&s.d>e.d-2,!!s.visible&&(s.turn=s.rest?s.side*1.52:Math.atan2(s.x-o,bi(1e-4,s.d-a)),!e.fall&&!e.joined&&e.air<(s.rest?.8:1.6)&&Math.hypot(e.x-s.x,.76*(e.d-s.d))<(s.rest?.8:.66)))return s}}function Hn(i,e,t){let n=Math.imul(i,1597334677)^Math.imul(e,3812015801)^t;return()=>{n=n+1831565813|0;let r=Math.imul(n^n>>>15,1|n);return r^=r+Math.imul(r^r>>>7,61|r),((r^r>>>14)>>>0)/4294967296}}const bt=348,Wi=.256,Hr=i=>i-bt*(Math.floor(i/bt)+.5),lr=bt/2,{abs:ua,cos:jh,sin:Mi,floor:vl}=Math,Jo=[[.76,-.09,.032],[.76,.052,.102],[.87,.12,.031],[.325,.114,.067],[.325,-.002,.111],[.15,.24,-.21],[.15,.24,.074],[.0475,.14,.55],[.0475,-.74,-.03],[.0165,.67,1.34],[.0165,1.37,-.34]];let oo;function ha(i=0){if(oo?.seed===i)return oo;const e=Hn(901,73,i),t=()=>2*Math.PI*e(),n=(e()<.5?-1:1)*(.87+.26*e()),r=new Float32Array(4*Jo.length);Jo.forEach(([a,c,l],h)=>{const u=h<5?.84+.32*e():1,f=h<5?.8+.35*e():1;r.set([a*f,c*n,l*u,t()],4*h)});const s=new Float32Array([t(),t(),1.14+.27*e(),.93+.18*e()]),o=new Float32Array([t(),t(),(e()-.5)*.54,5.3+1.6*e()]);return oo={seed:i,waves:r,wind:s,ice:o},oo}function Kh(i,e){const t=Mi(2.07*i+e[0]);return i===0?47+6*t:i*lr+41+10*t}function xd(i,e,t){const n=vl(e/lr),r=e-Kh(n,t);if(r<-14||r>8)return 0;const s=.127*i+2.17*n+t[1],o=(r-1.9*Mi(s))/t[3],a=Math.max(0,1-ua(o)/(o<0?10:4.7));return(t[2]+.35*jh(1.43*s))*a*a*(3-2*a)}function yd(i,e,t){const{ice:n}=ha(t),r=vl(e/lr),s=e-r*lr-116-13*Mi(1.63*r+n[0]);if(ua(s)>19)return 0;const o=i-12*Mi(2.4*r+n[1])-n[2]*s,a=o-27*Math.round(o/27),c=a/n[3],l=(s+2*Mi(.57*a))/11.5,h=c*c+l*l+.13*Mi(.74*i+.92*e)+.09*jh(1.82*i-.53*e),u=Math.min(1,Math.max(0,(1.12-h)*3));return u*u*(3-2*u)}function Md(i,e,t){if(e<1e3)return 0;const n=vl(e/bt),r=e-n*bt-313;if(ua(r)>9)return 0;const s=i-11*Mi(1.73*n+t[1]),o=(s-22*Math.round(s/22))/4.3,a=(r+2*Mi(.17*i+t[0]))/6.7;return t[2]*Math.max(0,1-o*o-a*a)**3}function Vt(i,e,t,n){const{waves:r,wind:s}=ha(t),o=Math.min(1,Math.max(0,(e-10)/60));let a=0;for(let f=0;f<r.length;f+=4)f===12&&(a*=o*o*(3-2*o)),a+=r[f]*Mi(i*r[f+1]+e*r[f+2]+r[f+3]);a+=xd(i,e,s)+Md(i,e,s);const c=Hr(e),l=ua(c);if(l>=23)return Ql(n,i,e,-Wi*e+a);const h=Math.min(1,Math.max(0,(l-4)/19)),u=Math.min(1,Math.max(0,(l-3.35)/8.65));return Ql(n,i,e,-Wi*e+a*h*h*(3-2*h)+.145*c*(1-u*u*(3-2*u)))}function $h(i){const e=i.uTerrainWaves={value:null},t=i.uWindLip={value:null},n=i.uIceField={value:null},r=i.piste={value:new Float32Array(3)};return(s,o)=>{o?r.value.set([o.x,o.d,o.sign]):r.value[2]=0;const a=ha(s);e.value=a.waves,t.value=a.wind,n.value=a.ice}}const Zh=`
  ${Yh}
  uniform vec4 uTerrainWaves[${Jo.length}];
  uniform vec4 uWindLip;
  vec3 surface(vec2 p){
    vec3 n=vec3(0.);
    for(int i=0;i<${Jo.length};i++){
      if(i==3){
        float a=clamp((p.y-10.)/60.,0.,1.);
        float slope=n.x*a*(1.-a)*.1;
        n*=a*a*(3.-2.*a);
        n.z+=slope;
      }
      vec4 w=uTerrainWaves[i];
      float phase=dot(w.yz,p)+w.w;
      n+=w.x*vec3(sin(phase),w.yz*cos(phase));
    }
    float kLip=floor(p.y/${lr}.);
    float shift=sin(2.07*kLip+uWindLip.x);
    float z=p.y-(kLip==0. ? 47.+6.*shift : kLip*${lr}.+41.+10.*shift);
    if(z > -14. && z < 8.){
      float phi=.127*p.x+2.17*kLip+uWindLip.y;
      float lip=z-1.9*sin(phi);
      float rate=(lip<0.?.1:-1./4.7)/uWindLip.w;
      float f=clamp(1.+lip*rate,0.,1.);
      float amp=uWindLip.z+.35*cos(1.43*phi);
      float shape=f*f*(3.-2.*f), slope=amp*rate*6.*f*(1.-f);
      n+=vec3(amp*shape,-.35*1.43*.127*sin(1.43*phi)*shape-1.9*.127*cos(phi)*slope,slope);
    }
    float pillowZ=mod(p.y,${bt}.)-313.;
    if(p.y>=1000. && abs(pillowZ)<9.){
      float a=.17*p.x+uWindLip.x;
      float c=11.*sin(1.73*floor(p.y/${bt}.)+uWindLip.y);
      float u=(mod(p.x-c+11.,22.)-11.)/4.3, v=(pillowZ+2.*sin(a))/6.7;
      float h=max(0.,1.-u*u-v*v);
      n+=uWindLip.z*h*h*vec3(h,-6.*(u/4.3+v*.34*cos(a)/6.7),-6.*v/6.7);
    }
    float q=mod(p.y,${bt}.)-${lr}.;
    if(abs(q)<23.){
      float t=clamp((abs(q)-4.)/19.,0.,1.);
      float k=clamp((abs(q)-3.35)/8.65,0.,1.);
      float shelf=1.-k*k*(3.-2.*k);
      float correction=n.x*sign(q)*6.*t*(1.-t)/19.;
      n*=t*t*(3.-2.*t);
      n.x+=.145*q*shelf;
      n.z+=correction+.145*(shelf-abs(q)*6.*k*(1.-k)/8.65);
    }
    return groomSnow(p,n)+vec3(-${Wi}*p.y,0.,-${Wi});
  }
  float elevation(float x,float d){ return surface(vec2(x,d)).x; }
`,{abs:Ps,min:Sd,max:Qo,sin:bd,cos:Ed,floor:us}=Math,Td=["log","well","rock","ravine","log","creek"],Jh={log:"Бревно",well:"Колодец",rock:"Камень",ravine:"Овраг",creek:"Ручей"};function Qh(i,e,t,n,r=80){const s=[];for(let o=Qo(3,us((e-r)/bt));o<=us((e+r+32)/bt);o++)for(const[a,c]of[10,123,238].entries()){const l=o*3+a,h=Hn(816,l,t),u=o*bt+c+5*(h()-.5);if(u<e-r||u>e+r+32)continue;const f=Td[(l+t%6)%6],d=f==="ravine"||f==="creek",m=d?32:21,v=h()*m;for(let g=us((i-v-r)/m);g<=us((i-v+r)/m);g++){const p=Hn(g,l,t^853),y=g*m+v+(p()-.5)*3,_=u+(p()-.5)*4,x=d?9+3*p():f==="log"?3.8+1.6*p():f==="well"?2.1:1.55;if(Kr(n,y,_,x+7))continue;const E=d?1.55+p()*.63:f==="log"?.31:f==="well"?1.56:1.1,T=f==="rock"?.63+.27*p():f==="log"?.39+.12*p():0;s.push({kind:f,x:y,d:_,rx:x,rz:E,h:T,seed:us(p()*1e8)})}}return s}function wd(i,e,t){const n=(e-i.x)/i.rx,r=(t-i.d)/i.rz;return i.kind==="log"?Qo(Ps(n),Ps(r)):n*n+r*r}function Ad(i,e){if(i.fall||i.joined||i.onTrail)return;let t,n=1/0;const r=bd(i.travel),s=Ed(i.travel);for(const o of e){const a=o.d-i.d,c=o.x-i.x;if(Ps(a)<3&&Ps(c)<o.rx+.3){const h=wd(o,i.x,i.d);if(h<1&&i.air<=o.h*(o.kind==="rock"?Math.sqrt(1-h):1)+.035)return{hit:o}}const l=a/Qo(.1,s);a<0||l>Sd(n,Qo(15,i.speed*1.72))||Ps(c-l*r)>o.rx+1||(t=o,n=l)}if(t&&!i.flight)return{object:t,range:n}}const _l="180",Rd=0,tu=1,Cd=2,ef=1,tf=2,_i=3,Ti=0,gn=1,an=2,Vi=0,Vr=1,nu=2,iu=3,ru=4,Pd=5,sr=100,Ld=101,Id=102,Dd=103,Ud=104,Nd=200,Fd=201,Od=202,Bd=203,xc=204,yc=205,kd=206,zd=207,Hd=208,Vd=209,Gd=210,Wd=211,Xd=212,qd=213,Yd=214,Mc=0,Sc=1,bc=2,$r=3,Ec=4,Tc=5,wc=6,Ac=7,xl=0,jd=1,Kd=2,Gi=0,$d=1,Zd=2,Jd=3,Qd=4,ep=5,tp=6,np=7,su="attached",ip="detached",nf=300,Zr=301,Jr=302,Rc=303,Cc=304,fa=306,ri=1e3,ki=1001,fr=1002,ln=1003,rf=1004,bs=1005,cn=1006,Ho=1007,Qn=1008,si=1009,sf=1010,of=1011,Hs=1012,yl=1013,dr=1014,kn=1015,ro=1016,Ml=1017,Sl=1018,Vs=1020,af=35902,cf=35899,lf=1021,uf=1022,Cn=1023,Gs=1026,Ws=1027,bl=1028,El=1029,hf=1030,Tl=1031,wl=1033,Vo=33776,Go=33777,Wo=33778,Xo=33779,Pc=35840,Lc=35841,Ic=35842,Dc=35843,Uc=36196,Nc=37492,Fc=37496,Oc=37808,Bc=37809,kc=37810,zc=37811,Hc=37812,Vc=37813,Gc=37814,Wc=37815,Xc=37816,qc=37817,Yc=37818,jc=37819,Kc=37820,$c=37821,Zc=36492,Jc=36494,Qc=36495,el=36283,tl=36284,nl=36285,il=36286,Xs=2300,qs=2301,Sa=2302,ou=2400,au=2401,cu=2402,rp=2500,sp=0,ff=1,rl=2,op=3200,df=3201,Al=0,ap=1,Oi="",Ht="srgb",un="srgb-linear",ea="linear",gt="srgb",vr=7680,lu=519,cp=512,lp=513,up=514,pf=515,hp=516,fp=517,dp=518,pp=519,sl=35044,Rl=35048,uu="300 es",ei=2e3,ta=2001;class ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hu=1234567;const Ls=Math.PI/180,Qr=180/Math.PI;function Pn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function mp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function gp(i,e,t){return i!==e?(t-i)/(e-i):0}function Is(i,e,t){return(1-t)*i+t*e}function vp(i,e,t,n){return Is(i,e,1-Math.exp(-t*n))}function _p(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sp(i,e){return i+Math.random()*(e-i)}function bp(i){return i*(.5-Math.random())}function Ep(i){i!==void 0&&(hu=i);let e=hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tp(i){return i*Ls}function wp(i){return i*Qr}function Ap(i){return(i&i-1)===0&&i!==0}function Rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pp(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pt={DEG2RAD:Ls,RAD2DEG:Qr,generateUUID:Pn,clamp:nt,euclideanModulo:Cl,mapLinear:mp,inverseLerp:gp,lerp:Is,damp:vp,pingpong:_p,smoothstep:xp,smootherstep:yp,randInt:Mp,randFloat:Sp,randFloatSpread:bp,seededRandom:Ep,degToRad:Tp,radToDeg:wp,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Pp,normalize:dt,denormalize:On};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3];const f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a;const p=c*f+l*d+h*m+u*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const E=Math.sqrt(_),T=Math.atan2(E,p*y);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const x=a*y;if(c=c*g+f*x,l=l*g+d*x,h=h*g+m*x,u=u*g+v*x,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new U,fu=new Ut;class Je{constructor(e,t,n,r,s,o,a,c,l){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=r[0],g=r[3],p=r[6],y=r[1],_=r[4],x=r[7],E=r[2],T=r[5],A=r[8];return s[0]=o*v+a*y+c*E,s[3]=o*g+a*_+c*T,s[6]=o*p+a*x+c*A,s[1]=l*v+h*y+u*E,s[4]=l*g+h*_+u*T,s[7]=l*p+h*x+u*A,s[2]=f*v+d*y+m*E,s[5]=f*g+d*_+m*T,s[8]=f*p+d*x+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=t*u+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new Je;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){const i=Ys("canvas");return i.style.display="block",i}const du={};function js(i){i in du||(du[i]=!0,console.warn(i))}function Ip(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const pu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){const i={enabled:!0,workingColorSpace:un,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[un]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const ct=Dp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _r;class Up{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Ys("canvas")),_r.width=e.width,_r.height=e.height;const r=_r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ys("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ei(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Np=0;class Pl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ta(r[o].image)):s.push(Ta(r[o]))}else s=Ta(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Up.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fp=0;const wa=new U;class Gt extends ss{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=ki,r=ki,s=cn,o=Qn,a=Cn,c=si,l=Gt.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Pn(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=nf;Gt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(d+1)/2,E=(p+1)/2,T=(h+f)/4,A=(u+v)/4,C=(m+g)/4;return _>x&&_>E?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=T/n,s=A/n):x>E?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=T/r,s=C/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=A/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Op extends ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Gt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pr extends Op{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gf extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bp extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),co.subVectors(this.max,hs),xr.subVectors(e.a,hs),yr.subVectors(e.b,hs),Mr.subVectors(e.c,hs),Ci.subVectors(yr,xr),Pi.subVectors(Mr,yr),Yi.subVectors(xr,Mr);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Yi.z,Yi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Yi.z,0,-Yi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Yi.y,Yi.x,0];return!Aa(t,xr,yr,Mr,co)||(t=[1,0,0,0,1,0,0,0,1],!Aa(t,xr,yr,Mr,co))?!1:(lo.crossVectors(Ci,Pi),t=[lo.x,lo.y,lo.z],Aa(t,xr,yr,Mr,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new U,new U,new U,new U,new U,new U,new U,new U],In=new U,ao=new Ai,xr=new U,yr=new U,Mr=new U,Ci=new U,Pi=new U,Yi=new U,hs=new U,co=new U,lo=new U,ji=new U;function Aa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ji.fromArray(i,s);const a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const kp=new Ai,fs=new U,Ra=new U;class Gn{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(fs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Ra)),this.expandByPoint(fs.copy(e.center).sub(Ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ui=new U,Ca=new U,uo=new U,Li=new U,Pa=new U,ho=new U,La=new U;class da{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ca.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Ca);const s=e.distanceTo(t)*.5,o=-this.direction.dot(uo),a=Li.dot(this.direction),c=-Li.dot(uo),l=Li.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ca).addScaledVector(uo,f),d}intersectSphere(e,t){ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),r=ui.dot(ui)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,r,s){Pa.subVectors(t,e),ho.subVectors(n,e),La.crossVectors(Pa,ho);let o=this.direction.dot(La),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);const c=a*this.direction.dot(ho.crossVectors(Li,ho));if(c<0)return null;const l=a*this.direction.dot(Pa.cross(Li));if(l<0||c+l>o)return null;const h=-a*Li.dot(La);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,m,v,g){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,v,g)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),s=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Hp)}lookAt(e,t,n){const r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ii.crossVectors(n,_n),Ii.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ii.crossVectors(n,_n)),Ii.normalize(),fo.crossVectors(_n,Ii),r[0]=Ii.x,r[4]=fo.x,r[8]=_n.x,r[1]=Ii.y,r[5]=fo.y,r[9]=_n.y,r[2]=Ii.z,r[6]=fo.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],_=n[7],x=n[11],E=n[15],T=r[0],A=r[4],C=r[8],b=r[12],M=r[1],P=r[5],O=r[9],z=r[13],X=r[2],L=r[6],D=r[10],N=r[14],B=r[3],W=r[7],Y=r[11],ee=r[15];return s[0]=o*T+a*M+c*X+l*B,s[4]=o*A+a*P+c*L+l*W,s[8]=o*C+a*O+c*D+l*Y,s[12]=o*b+a*z+c*N+l*ee,s[1]=h*T+u*M+f*X+d*B,s[5]=h*A+u*P+f*L+d*W,s[9]=h*C+u*O+f*D+d*Y,s[13]=h*b+u*z+f*N+d*ee,s[2]=m*T+v*M+g*X+p*B,s[6]=m*A+v*P+g*L+p*W,s[10]=m*C+v*O+g*D+p*Y,s[14]=m*b+v*z+g*N+p*ee,s[3]=y*T+_*M+x*X+E*B,s[7]=y*A+_*P+x*L+E*W,s[11]=y*C+_*O+x*D+E*Y,s[15]=y*b+_*z+x*N+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,x=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,E=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,T=t*y+n*_+r*x+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=y*A,e[1]=(v*f*s-u*g*s-v*r*d+n*g*d+u*r*p-n*f*p)*A,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*p+n*c*p)*A,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*A,e[4]=_*A,e[5]=(h*g*s-m*f*s+m*r*d-t*g*d-h*r*p+t*f*p)*A,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*A,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*A,e[8]=x*A,e[9]=(m*u*s-h*v*s-m*n*d+t*v*d+h*n*p-t*u*p)*A,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*A,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=E*A,e[13]=(h*v*r-m*u*r+m*n*f-t*v*f-h*n*g+t*u*g)*A,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*A,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,v=o*h,g=o*u,p=a*u,y=c*l,_=c*h,x=c*u,E=n.x,T=n.y,A=n.z;return r[0]=(1-(v+p))*E,r[1]=(d+x)*E,r[2]=(m-_)*E,r[3]=0,r[4]=(d-x)*T,r[5]=(1-(f+p))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(m+_)*A,r[9]=(g-y)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Sr.set(r[0],r[1],r[2]).length();const o=Sr.set(r[4],r[5],r[6]).length(),a=Sr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Dn.copy(this);const l=1/s,h=1/o,u=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ei,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let m,v;if(c)m=s/(o-s),v=o*s/(o-s);else if(a===ei)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ta)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ei,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let m,v;if(c)m=1/(o-s),v=o/(o-s);else if(a===ei)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===ta)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Sr=new U,Dn=new Ke,zp=new U(0,0,0),Hp=new U(1,1,1),Ii=new U,fo=new U,_n=new U,gu=new Ke,vu=new Ut;class hn{constructor(e=0,t=0,n=0,r=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class vf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vp=0;const _u=new U,br=new Ut,hi=new Ke,po=new U,ds=new U,Gp=new U,Wp=new Ut,xu=new U(1,0,0),yu=new U(0,1,0),Mu=new U(0,0,1),Su={type:"added"},Xp={type:"removed"},Er={type:"childadded",child:null},Ia={type:"childremoved",child:null};class At extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new U,t=new hn,n=new Ut,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ds,po,this.up):hi.lookAt(po,ds,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),br.setFromRotationMatrix(hi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}At.DEFAULT_UP=new U(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new U,fi=new U,Da=new U,di=new U,Tr=new U,wr=new U,bu=new U,Ua=new U,Na=new U,Fa=new U,Oa=new at,Ba=new at,ka=new at;class Bn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Un.subVectors(r,t),fi.subVectors(n,t),Da.subVectors(e,t);const o=Un.dot(Un),a=Un.dot(fi),c=Un.dot(Da),l=fi.dot(fi),h=fi.dot(Da),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Oa.setScalar(0),Ba.setScalar(0),ka.setScalar(0),Oa.fromBufferAttribute(e,t),Ba.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oa,s.x),o.addScaledVector(Ba,s.y),o.addScaledVector(ka,s.z),o}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),fi.subVectors(e,t),Un.cross(fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Un.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Bn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Tr.subVectors(r,n),wr.subVectors(s,n),Ua.subVectors(e,n);const c=Tr.dot(Ua),l=wr.dot(Ua);if(c<=0&&l<=0)return t.copy(n);Na.subVectors(e,r);const h=Tr.dot(Na),u=wr.dot(Na);if(h>=0&&u<=h)return t.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Tr,o);Fa.subVectors(e,s);const d=Tr.dot(Fa),m=wr.dot(Fa);if(m>=0&&d<=m)return t.copy(s);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(wr,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return bu.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(bu,a);const p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},mo={h:0,s:0,l:0};function za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=Cl(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=za(o,s,e+1/3),this.g=za(o,s,e),this.b=za(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=_f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ct.workingToColorSpace(Qt.copy(this),e),Math.round(nt(Qt.r*255,0,255))*65536+Math.round(nt(Qt.g*255,0,255))*256+Math.round(nt(Qt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Qt.copy(this),t);const n=Qt.r,r=Qt.g,s=Qt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Ht){ct.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,r=Qt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(mo);const n=Is(Di.h,mo.h,t),r=Is(Di.s,mo.s,t),s=Is(Di.l,mo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new qe;qe.NAMES=_f;let qp=0;class Vn extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Vr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=yc,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ti extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new U,go=new Ae;let Yp=0;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sl&&(e.usage=this.usage),e}}class xf extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yf extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jp=0;const Tn=new Ke,Ha=new At,Ar=new U,xn=new Ai,ps=new Ai,qt=new U;class Ct extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?yf:xf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(xn.min,ps.min),xn.expandByPoint(qt),qt.addVectors(xn.max,ps.max),xn.expandByPoint(qt)):(xn.expandByPoint(ps.min),xn.expandByPoint(ps.max))}xn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(Ar.fromBufferAttribute(e,l),qt.add(Ar)),r=Math.max(r,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new U,c[C]=new U;const l=new U,h=new U,u=new U,f=new Ae,d=new Ae,m=new Ae,v=new U,g=new U;function p(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[C].add(v),a[b].add(v),a[M].add(v),c[C].add(g),c[b].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){const M=y[C],P=M.start,O=M.count;for(let z=P,X=P+O;z<X;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const _=new U,x=new U,E=new U,T=new U;function A(C){E.fromBufferAttribute(r,C),T.copy(E);const b=a[C];_.copy(b),_.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(T,b);const P=x.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,b=y.length;C<b;++C){const M=y[C],P=M.start,O=M.count;for(let z=P,X=P+O;z<X;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new Ke,Ki=new da,vo=new Gn,Tu=new U,_o=new U,xo=new U,yo=new U,Va=new U,Mo=new U,wu=new U,So=new U;class vt extends At{constructor(e=new Ct,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Mo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Va.fromBufferAttribute(u,e),o?Mo.addScaledVector(Va,h):Mo.addScaledVector(Va.sub(t),h))}t.add(Mo)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),!(vo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(vo,Tu)===null||Ki.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){const T=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);r=bo(this,p,e,n,l,h,u,T,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);r=bo(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){const T=x,A=x+1,C=x+2;r=bo(this,p,e,n,l,h,u,T,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=g,_=g+1,x=g+2;r=bo(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Kp(i,e,t,n,r,s,o,a){let c;if(e.side===gn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Ti,a),c===null)return null;So.copy(a),So.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(So);return l<t.near||l>t.far?null:{distance:l,point:So.clone(),object:i}}function bo(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,_o),i.getVertexPosition(c,xo),i.getVertexPosition(l,yo);const h=Kp(i,e,t,n,_o,xo,yo,wu);if(h){const u=new U;Bn.getBarycoord(wu,_o,xo,yo,u),r&&(h.uv=Bn.getInterpolatedAttribute(r,a,c,l,u,new Ae)),s&&(h.uv1=Bn.getInterpolatedAttribute(s,a,c,l,u,new Ae)),o&&(h.normal=Bn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};Bn.getNormal(_o,xo,yo,f.normal),h.face=f,h.barycoord=u}return h}class Xi extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function m(v,g,p,y,_,x,E,T,A,C,b){const M=x/A,P=E/C,O=x/2,z=E/2,X=T/2,L=A+1,D=C+1;let N=0,B=0;const W=new U;for(let Y=0;Y<D;Y++){const ee=Y*P-z;for(let Me=0;Me<L;Me++){const we=Me*M-O;W[v]=we*y,W[g]=ee*_,W[p]=X,l.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[p]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(Me/A),u.push(1-Y/C),N+=1}}for(let Y=0;Y<C;Y++)for(let ee=0;ee<A;ee++){const Me=f+ee+L*Y,we=f+ee+L*(Y+1),Ue=f+(ee+1)+L*(Y+1),ze=f+(ee+1)+L*Y;c.push(Me,we,ze),c.push(we,Ue,ze),B+=6}a.addGroup(d,B,b),d+=B,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function es(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function sn(i){const e={};for(let t=0;t<i.length;t++){const n=es(i[t]);for(const r in n)e[r]=n[r]}return e}function $p(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Ll={clone:es,merge:sn};var Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Sf extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new U,Au=new Ae,Ru=new Ae;class on extends Sf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Rr=-90,Cr=1;class Qp extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(Rr,Cr,e,t);r.layers=this.layers,this.add(r);const s=new on(Rr,Cr,e,t);s.layers=this.layers,this.add(s);const o=new on(Rr,Cr,e,t);o.layers=this.layers,this.add(o);const a=new on(Rr,Cr,e,t);a.layers=this.layers,this.add(a);const c=new on(Rr,Cr,e,t);c.layers=this.layers,this.add(c);const l=new on(Rr,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class bf extends Gt{constructor(e=[],t=Zr,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class em extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Xi(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Vi});s.uniforms.tEquirect.value=t;const o=new vt(r,s),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=cn),new Qp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Mn extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class nm extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Il{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sl,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new U;class wi{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Cu=new U,Pu=new at,Lu=new at,im=new U,Iu=new Ke,Eo=new U,Wa=new Gn,Du=new Ke,Xa=new da;class rm extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=su,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(r),e.ray.intersectsSphere(Wa)!==!1&&(Du.copy(r).invert(),Xa.copy(e.ray).applyMatrix4(Du),!(this.boundingBox!==null&&Xa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;Pu.fromBufferAttribute(r.attributes.skinIndex,e),Lu.fromBufferAttribute(r.attributes.skinWeight,e),Cu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Lu.getComponent(s);if(o!==0){const a=Pu.getComponent(s);Iu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(im.copy(Cu).applyMatrix4(Iu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ef extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}}class pa extends Gt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=ln,h=ln,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Uu=new Ke,sm=new Ke;class Dl{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:sm;Uu.multiplyMatrices(a,t[s]),Uu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Dl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new pa(t,e,e,Cn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ef),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class ol extends Yt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pr=new Ke,Nu=new Ke,To=[],Fu=new Ai,om=new Ke,ms=new vt,gs=new Gn;class ma extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,om)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Fu.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Fu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),gs.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Pr),Nu.multiplyMatrices(n,Pr),ms.matrixWorld=Nu,ms.raycast(e,To);for(let o=0,a=To.length;o<a;o++){const c=To[o];c.instanceId=s,c.object=this,t.push(c)}To.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(r*this.count),r,this.count,bl,kn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new U,am=new U,cm=new Je;class ir{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=qa.subVectors(n,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cm.getNormalMatrix(e),r=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new Gn,lm=new Ae(.5,.5),wo=new U;class ga{constructor(e=new ir,t=new ir,n=new ir,r=new ir,s=new ir,o=new ir){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],y=s[12],_=s[13],x=s[14],E=s[15];if(r[0].setComponents(l-o,d-h,p-m,E-y).normalize(),r[1].setComponents(l+o,d+h,p+m,E+y).normalize(),r[2].setComponents(l+a,d+u,p+v,E+_).normalize(),r[3].setComponents(l-a,d-u,p-v,E-_).normalize(),n)r[4].setComponents(c,f,g,x).normalize(),r[5].setComponents(l-c,d-f,p-g,E-x).normalize();else if(r[4].setComponents(l-c,d-f,p-g,E-x).normalize(),t===ei)r[5].setComponents(l+c,d+f,p+g,E+x).normalize();else if(t===ta)r[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);const t=lm.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(wo.x=r.normal.x>0?e.max.x:e.min.x,wo.y=r.normal.y>0?e.max.y:e.min.y,wo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tf extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new U,ia=new U,Ou=new Ke,vs=new da,Ao=new Gn,Ya=new U,Bu=new U;class Ul extends At{constructor(e=new Ct,t=new Tf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)na.fromBufferAttribute(t,r-1),ia.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=na.distanceTo(ia);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Ao.radius+=s,e.ray.intersectsSphere(Ao)===!1)return;Ou.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Ou);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=h.getX(v),y=h.getX(v+1),_=Ro(this,e,vs,c,p,y,v);_&&t.push(_)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(d),p=Ro(this,e,vs,c,v,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=Ro(this,e,vs,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ro(this,e,vs,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ro(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(na.fromBufferAttribute(a,r),ia.fromBufferAttribute(a,s),t.distanceSqToSegment(na,ia,Ya,Bu)>n)return;Ya.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ya);if(!(l<e.near||l>e.far))return{distance:l,point:Bu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ku=new U,zu=new U;class um extends Ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ku.fromBufferAttribute(t,r),zu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ku.distanceTo(zu);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hm extends Ul{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class wf extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hu=new Ke,al=new da,Co=new Gn,Po=new U;class Af extends At{constructor(e=new Ct,t=new wf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Co.radius+=s,e.ray.intersectsSphere(Co)===!1)return;Hu.copy(r).invert(),al.copy(e.ray).applyMatrix4(Hu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=l.getX(m);Po.fromBufferAttribute(u,g),Vu(Po,g,c,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Po.fromBufferAttribute(u,m),Vu(Po,m,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Vu(i,e,t,n,r,s,o){const a=al.distanceSqToPoint(i);if(a<t){const c=new U;al.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class va extends Gt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rf extends Gt{constructor(e,t,n=dr,r,s,o,a=ln,c=ln,l,h=Gs,u=1){if(h!==Gs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cf extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ks extends Ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function y(){const x=new U,E=new U;let T=0;const A=(t-e)/n;for(let C=0;C<=s;C++){const b=[],M=C/s,P=M*(t-e)+e;for(let O=0;O<=r;O++){const z=O/r,X=z*c+a,L=Math.sin(X),D=Math.cos(X);E.x=P*L,E.y=-M*n+g,E.z=P*D,u.push(E.x,E.y,E.z),x.set(L,A,D).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-M),b.push(m++)}v.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){const M=v[b][C],P=v[b+1][C],O=v[b+1][C+1],z=v[b][C+1];(e>0||b!==0)&&(h.push(M,P,z),T+=3),(t>0||b!==s-1)&&(h.push(P,O,z),T+=3)}l.addGroup(p,T,0),p+=T}function _(x){const E=m,T=new Ae,A=new U;let C=0;const b=x===!0?e:t,M=x===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;const P=m;for(let O=0;O<=r;O++){const X=O/r*c+a,L=Math.cos(X),D=Math.sin(X);A.x=b*D,A.y=g*M,A.z=b*L,u.push(A.x,A.y,A.z),f.push(0,M,0),T.x=L*.5+.5,T.y=D*.5*M+.5,d.push(T.x,T.y),m++}for(let O=0;O<r;O++){const z=E+O,X=P+O;x===!0?h.push(X,X+1,z):h.push(X+1,X,z),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ae:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,r=[],s=[],o=[],a=new U,c=new Ke;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(nt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(nt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Nl extends oi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fm extends Nl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Lo=new U,ja=new Fl,Ka=new Fl,$a=new Fl;class dm extends oi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Lo.subVectors(r[0],r[1]).add(r[0]),l=Lo);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Lo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ja.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),Ka.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),$a.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ka.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$a.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(c),Ka.calc(c),$a.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gu(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function pm(i,e){const t=1-i;return t*t*e}function mm(i,e){return 2*(1-i)*i*e}function gm(i,e){return i*i*e}function Ds(i,e,t,n){return pm(i,e)+mm(i,t)+gm(i,n)}function vm(i,e){const t=1-i;return t*t*t*e}function _m(i,e){const t=1-i;return 3*t*t*i*e}function xm(i,e){return 3*(1-i)*i*i*e}function ym(i,e){return i*i*i*e}function Us(i,e,t,n,r){return vm(i,e)+_m(i,t)+xm(i,n)+ym(i,r)}class Pf extends oi{constructor(e=new Ae,t=new Ae,n=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ae){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,r.x,s.x,o.x,a.x),Us(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mm extends oi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,r.x,s.x,o.x,a.x),Us(e,r.y,s.y,o.y,a.y),Us(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lf extends oi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends oi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Df extends oi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ds(e,r.x,s.x,o.x),Ds(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uf extends oi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ds(e,r.x,s.x,o.x),Ds(e,r.y,s.y,o.y),Ds(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nf extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Gu(a,c.x,l.x,h.x,u.x),Gu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}}var ra=Object.freeze({__proto__:null,ArcCurve:fm,CatmullRomCurve3:dm,CubicBezierCurve:Pf,CubicBezierCurve3:Mm,EllipseCurve:Nl,LineCurve:Lf,LineCurve3:If,QuadraticBezierCurve:Df,QuadraticBezierCurve3:Uf,SplineCurve:Nf});class Sm extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ra[r.type]().fromJSON(r))}return this}}class Wu extends Sm{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Lf(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Df(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Pf(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r),new Ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Nf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new Nl(e,t,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ff extends Wu{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Wu().fromJSON(r))}return this}}function bm(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Of(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Rm(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return $s(s,o,t,a,c,l,0),o}function Of(i,e,t,n,r){let s;if(r===km(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Xu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Xu(o/n|0,i[o],i[o+1],s);return s&&ts(s,s.next)&&(Js(s),s=s.next),s}function mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ts(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Dm(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Tm(i,n,r,s):Em(i)){e.push(c.i,i.i,l.i),Js(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=wm(mr(i),e),$s(i,e,t,n,r,s,2)):o===2&&Am(i,e,t,n,r,s):$s(mr(i),e,t,n,r,s,1);break}}}function Em(i){const e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Es(r,a,s,c,o,l,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tm(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Rt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),v=Math.max(a,c,l),g=Math.max(h,u,f),p=cl(d,m,e,t,n),y=cl(v,g,e,t,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Es(a,h,c,u,l,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&Es(a,h,c,u,l,f,x.x,x.y)&&Rt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Es(a,h,c,u,l,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&Es(a,h,c,u,l,f,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wm(i,e){let t=i;do{const n=t.prev,r=t.next.next;!ts(n,r)&&kf(n,t,t.next,r)&&Zs(n,r)&&Zs(r,n)&&(e.push(n.i,t.i,r.i),Js(t),Js(t.next),t=i=r),t=t.next}while(t!==i);return mr(t)}function Am(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fm(o,a)){let c=zf(o,a);o=mr(o,o.next),c=mr(c,c.next),$s(o,e,t,n,r,s,0),$s(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Rm(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Of(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Nm(l))}r.sort(Cm);for(let s=0;s<r.length;s++)t=Pm(r[s],t);return t}function Cm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Pm(i,e){const t=Lm(i,e);if(!t)return e;const n=zf(t,i);return mr(n,n.next),mr(t,t.next)}function Lm(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(ts(i,t))return t;do{if(ts(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Bf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);Zs(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Im(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Im(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Dm(i,e,t,n){let r=i;do r.z===0&&(r.z=cl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Um(r)}function Um(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function cl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Es(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Bf(i,e,t,n,r,s,o,a)}function Fm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Om(i,e)&&(Zs(i,e)&&Zs(e,i)&&Bm(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||ts(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ts(i,e){return i.x===e.x&&i.y===e.y}function kf(i,e,t,n){const r=Do(Rt(i,e,t)),s=Do(Rt(i,e,n)),o=Do(Rt(t,n,i)),a=Do(Rt(t,n,e));return!!(r!==s&&o!==a||r===0&&Io(i,t,e)||s===0&&Io(i,n,e)||o===0&&Io(t,i,n)||a===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Do(i){return i>0?1:i<0?-1:0}function Om(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zs(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Bm(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zf(i,e){const t=ll(i.i,i.x,i.y),n=ll(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Xu(i,e,t,n){const r=ll(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class zm{static triangulate(e,t,n=2){return bm(e,t,n)}}class Or{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Or.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];qu(e),Yu(n,e);let o=e.length;t.forEach(qu);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Yu(n,t[c]);const a=zm.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function qu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ol extends Ct{constructor(e=new Ff([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Hm;let _,x=!1,E,T,A,C;p&&(_=p.getSpacedPoints(h),x=!0,f=!1,E=p.computeFrenetFrames(h,!1),T=new U,A=new U,C=new U),f||(g=0,d=0,m=0,v=0);const b=a.extractPoints(l);let M=b.shape;const P=b.holes;if(!Or.isClockWise(M)){M=M.reverse();for(let te=0,j=P.length;te<j;te++){const Q=P[te];Or.isClockWise(Q)&&(P[te]=Q.reverse())}}function z(te){const Q=10000000000000001e-36;let ne=te[0];for(let ve=1;ve<=te.length;ve++){const re=ve%te.length,ue=te[re],ke=ue.x-ne.x,Be=ue.y-ne.y,R=ke*ke+Be*Be,S=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(ne.x),Math.abs(ne.y)),k=Q*S*S;if(R<=k){te.splice(re,1),ve--;continue}ne=ue}}z(M),P.forEach(z);const X=P.length,L=M;for(let te=0;te<X;te++){const j=P[te];M=M.concat(j)}function D(te,j,Q){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(j,Q)}const N=M.length;function B(te,j,Q){let ne,ve,re;const ue=te.x-j.x,ke=te.y-j.y,Be=Q.x-te.x,R=Q.y-te.y,S=ue*ue+ke*ke,k=ue*R-ke*Be;if(Math.abs(k)>Number.EPSILON){const V=Math.sqrt(S),se=Math.sqrt(Be*Be+R*R),q=j.x-ke/V,Ie=j.y+ue/V,oe=Q.x-R/se,Se=Q.y+Be/se,Re=((oe-q)*R-(Se-Ie)*Be)/(ue*R-ke*Be);ne=q+ue*Re-te.x,ve=Ie+ke*Re-te.y;const fe=ne*ne+ve*ve;if(fe<=2)return new Ae(ne,ve);re=Math.sqrt(fe/2)}else{let V=!1;ue>Number.EPSILON?Be>Number.EPSILON&&(V=!0):ue<-Number.EPSILON?Be<-Number.EPSILON&&(V=!0):Math.sign(ke)===Math.sign(R)&&(V=!0),V?(ne=-ke,ve=ue,re=Math.sqrt(S)):(ne=ue,ve=ke,re=Math.sqrt(S/2))}return new Ae(ne/re,ve/re)}const W=[];for(let te=0,j=L.length,Q=j-1,ne=te+1;te<j;te++,Q++,ne++)Q===j&&(Q=0),ne===j&&(ne=0),W[te]=B(L[te],L[Q],L[ne]);const Y=[];let ee,Me=W.concat();for(let te=0,j=X;te<j;te++){const Q=P[te];ee=[];for(let ne=0,ve=Q.length,re=ve-1,ue=ne+1;ne<ve;ne++,re++,ue++)re===ve&&(re=0),ue===ve&&(ue=0),ee[ne]=B(Q[ne],Q[re],Q[ue]);Y.push(ee),Me=Me.concat(ee)}let we;if(g===0)we=Or.triangulateShape(L,P);else{const te=[],j=[];for(let Q=0;Q<g;Q++){const ne=Q/g,ve=d*Math.cos(ne*Math.PI/2),re=m*Math.sin(ne*Math.PI/2)+v;for(let ue=0,ke=L.length;ue<ke;ue++){const Be=D(L[ue],W[ue],re);le(Be.x,Be.y,-ve),ne===0&&te.push(Be)}for(let ue=0,ke=X;ue<ke;ue++){const Be=P[ue];ee=Y[ue];const R=[];for(let S=0,k=Be.length;S<k;S++){const V=D(Be[S],ee[S],re);le(V.x,V.y,-ve),ne===0&&R.push(V)}ne===0&&j.push(R)}}we=Or.triangulateShape(te,j)}const Ue=we.length,ze=m+v;for(let te=0;te<N;te++){const j=f?D(M[te],Me[te],ze):M[te];x?(A.copy(E.normals[0]).multiplyScalar(j.x),T.copy(E.binormals[0]).multiplyScalar(j.y),C.copy(_[0]).add(A).add(T),le(C.x,C.y,C.z)):le(j.x,j.y,0)}for(let te=1;te<=h;te++)for(let j=0;j<N;j++){const Q=f?D(M[j],Me[j],ze):M[j];x?(A.copy(E.normals[te]).multiplyScalar(Q.x),T.copy(E.binormals[te]).multiplyScalar(Q.y),C.copy(_[te]).add(A).add(T),le(C.x,C.y,C.z)):le(Q.x,Q.y,u/h*te)}for(let te=g-1;te>=0;te--){const j=te/g,Q=d*Math.cos(j*Math.PI/2),ne=m*Math.sin(j*Math.PI/2)+v;for(let ve=0,re=L.length;ve<re;ve++){const ue=D(L[ve],W[ve],ne);le(ue.x,ue.y,u+Q)}for(let ve=0,re=P.length;ve<re;ve++){const ue=P[ve];ee=Y[ve];for(let ke=0,Be=ue.length;ke<Be;ke++){const R=D(ue[ke],ee[ke],ne);x?le(R.x,R.y+_[h-1].y,_[h-1].x+Q):le(R.x,R.y,u+Q)}}}Z(),ie();function Z(){const te=r.length/3;if(f){let j=0,Q=N*j;for(let ne=0;ne<Ue;ne++){const ve=we[ne];ce(ve[2]+Q,ve[1]+Q,ve[0]+Q)}j=h+g*2,Q=N*j;for(let ne=0;ne<Ue;ne++){const ve=we[ne];ce(ve[0]+Q,ve[1]+Q,ve[2]+Q)}}else{for(let j=0;j<Ue;j++){const Q=we[j];ce(Q[2],Q[1],Q[0])}for(let j=0;j<Ue;j++){const Q=we[j];ce(Q[0]+N*h,Q[1]+N*h,Q[2]+N*h)}}n.addGroup(te,r.length/3-te,0)}function ie(){const te=r.length/3;let j=0;J(L,j),j+=L.length;for(let Q=0,ne=P.length;Q<ne;Q++){const ve=P[Q];J(ve,j),j+=ve.length}n.addGroup(te,r.length/3-te,1)}function J(te,j){let Q=te.length;for(;--Q>=0;){const ne=Q;let ve=Q-1;ve<0&&(ve=te.length-1);for(let re=0,ue=h+g*2;re<ue;re++){const ke=N*re,Be=N*(re+1),R=j+ne+ke,S=j+ve+ke,k=j+ve+Be,V=j+ne+Be;de(R,S,k,V)}}}function le(te,j,Q){c.push(te),c.push(j),c.push(Q)}function ce(te,j,Q){pe(te),pe(j),pe(Q);const ne=r.length/3,ve=y.generateTopUV(n,r,ne-3,ne-2,ne-1);I(ve[0]),I(ve[1]),I(ve[2])}function de(te,j,Q,ne){pe(te),pe(j),pe(ne),pe(j),pe(Q),pe(ne);const ve=r.length/3,re=y.generateSideWallUV(n,r,ve-6,ve-3,ve-2,ve-1);I(re[0]),I(re[1]),I(re[3]),I(re[1]),I(re[2]),I(re[3])}function pe(te){r.push(c[te*3+0]),r.push(c[te*3+1]),r.push(c[te*3+2])}function I(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ra[r.type]().fromJSON(r)),new Ol(n,e.options)}}const Hm={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new Ae(s,o),new Ae(a,c),new Ae(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ae(o,1-c),new Ae(l,1-u),new Ae(f,1-m),new Ae(v,1-p)]:[new Ae(a,1-c),new Ae(h,1-u),new Ae(d,1-m),new Ae(g,1-p)]}};function Vm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class gr extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*f-o;for(let _=0;_<l;_++){const x=_*u-s;m.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const _=y+l*p,x=y+l*(p+1),E=y+1+l*(p+1),T=y+1+l*p;d.push(_,x,T),d.push(x,E,T)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bl extends Ct{constructor(e=new Uf(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new Ae;let h=new U;const u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function v(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),y(),p()}function g(_){h=e.getPointAt(_/t,h);const x=o.normals[_],E=o.binormals[_];for(let T=0;T<=r;T++){const A=T/r*Math.PI*2,C=Math.sin(A),b=-Math.cos(A);c.x=b*x.x+C*E.x,c.y=b*x.y+C*E.y,c.z=b*x.z+C*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){const E=(r+1)*(_-1)+(x-1),T=(r+1)*_+(x-1),A=(r+1)*_+x,C=(r+1)*(_-1)+x;m.push(E,T,C),m.push(T,A,C)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)l.x=_/t,l.y=x/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bl(new ra[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Jn extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ai extends Jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Hf extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vf extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gm extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Uo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xm(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function ju(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function Gf(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class so{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qm extends so{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:s=e,a=2*t-n;break;case cu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case au:o=e,c=2*n-t;break;case cu:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+y*o[l+E]+_*o[c+E]+x*o[u+E];return s}}class Ym extends so{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}}class jm extends so{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Wm(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Sa,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=qs;class os extends Wn{constructor(e,t,n){super(e,t,n)}}os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Xs;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;class Wf extends Wn{constructor(e,t,n,r){super(e,t,n,r)}}Wf.prototype.ValueTypeName="color";class ns extends Wn{constructor(e,t,n,r){super(e,t,n,r)}}ns.prototype.ValueTypeName="number";class Km extends so{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t);let l=e*a;for(let h=l+a;l!==h;l+=4)Ut.slerpFlat(s,0,o,l-a,o,l,c);return s}}class is extends Wn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Km(this.times,this.values,this.getValueSize(),e)}}is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;class as extends Wn{constructor(e,t,n){super(e,t,n)}}as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Xs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;class rs extends Wn{constructor(e,t,n,r){super(e,t,n,r)}}rs.prototype.ValueTypeName="vector";class $m{constructor(e="",t=-1,n=[],r=rp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Jm(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Wn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Xm(c);c=ju(c,1,h),l=ju(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ns(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let f=r[u];f||(r[u]=f=[]),f.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,v){if(d.length!==0){const g=[],p=[];Gf(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(const v in d){const g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){const _=f[m];g.push(_.time),p.push(_.morphTarget===v?1:0)}r.push(new ns(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(rs,d+".position",f,"pos",r),n(is,d+".quaternion",f,"rot",r),n(rs,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Zm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return Wf;case"quaternion":return is;case"bool":case"boolean":return os;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Zm(i.type);if(i.times===void 0){const t=[],n=[];Gf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Qm{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const e0=new Qm;class cs{constructor(e){this.manager=e!==void 0?e:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cs.DEFAULT_MATERIAL_NAME="__DEFAULT";const pi={};class t0 extends Error{constructor(e,t){super(e),this.response=t}}class Xf extends cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Si.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:r});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=pi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let v=0;const g=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:x})=>{if(_)p.close();else{v+=x.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let T=0,A=h.length;T<A;T++){const C=h[T];C.onProgress&&C.onProgress(E)}p.enqueue(x),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new t0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Si.add(`file:${e}`,l);const h=pi[e];delete pi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete pi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Lr=new WeakMap;class n0 extends cs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Lr.get(o);u===void 0&&(u=[],Lr.set(o,u)),u.push({onLoad:t,onError:r})}return o}const a=Ys("img");function c(){h(),t&&t(this);const u=Lr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Lr.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),Si.remove(`image:${e}`);const f=Lr.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(u)}Lr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class qf extends cs{constructor(e){super(e)}load(e,t,n,r){const s=new Gt,o=new n0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class _a extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class i0 extends _a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Za=new Ke,Ku=new U,$u=new U;class kl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ga,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ku),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),Za.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class r0 extends kl{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Qr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class s0 extends _a{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new r0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Zu=new Ke,_s=new U,Ja=new U;class o0 extends kl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_s.setFromMatrixPosition(e.matrixWorld),n.position.copy(_s),Ja.copy(n.position),Ja.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ja),n.updateMatrixWorld(),r.makeTranslation(-_s.x,-_s.y,-_s.z),Zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu,n.coordinateSystem,n.reversedDepth)}}class a0 extends _a{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new o0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class zl extends Sf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class c0 extends kl{constructor(){super(new zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yf extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new c0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ns{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class jf extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Qa=new WeakMap;class l0 extends cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Si.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Qa.has(o)===!0)r&&r(Qa.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Qa.set(c,l),Si.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class u0 extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Hl="\\[\\]\\.:\\/",h0=new RegExp("["+Hl+"]","g"),Vl="[^"+Hl+"]",f0="[^"+Hl.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",Vl),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),v0=new RegExp("^"+d0+p0+m0+g0+"$"),_0=["material","materials","bones","map"];class x0{constructor(e,t,n){const r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){const t=v0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);_0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[r];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=x0;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Kf extends Il{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}function Ju(i,e,t,n){const r=y0(n);switch(t){case lf:return i*e;case bl:return i*e/r.components*r.byteLength;case El:return i*e/r.components*r.byteLength;case hf:return i*e*2/r.components*r.byteLength;case Tl:return i*e*2/r.components*r.byteLength;case uf:return i*e*3/r.components*r.byteLength;case Cn:return i*e*4/r.components*r.byteLength;case wl:return i*e*4/r.components*r.byteLength;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Pc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Uc:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case si:case sf:return{byteLength:1,components:1};case Hs:case of:case ro:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case dr:case yl:case kn:return{byteLength:4,components:1};case af:case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);function $f(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function M0(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,N0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,F0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,X0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Y0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,pg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ov=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,qv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:w0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:I0,beginnormal_vertex:D0,bsdfs:U0,iridescence_fragment:N0,bumpmap_pars_fragment:F0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:z0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:W0,common:X0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:j0,displacementmap_vertex:K0,emissivemap_fragment:$0,emissivemap_pars_fragment:Z0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:eg,envmap_common_pars_fragment:tg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:rg,fog_vertex:sg,fog_pars_vertex:og,fog_fragment:ag,fog_pars_fragment:cg,gradientmap_pars_fragment:lg,lightmap_pars_fragment:ug,lights_lambert_fragment:hg,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:vg,lights_phong_pars_fragment:_g,lights_physical_fragment:xg,lights_physical_pars_fragment:yg,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:bg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Ag,map_fragment:Rg,map_pars_fragment:Cg,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ug,morphcolor_vertex:Ng,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:kg,normal_fragment_maps:zg,normal_pars_fragment:Hg,normal_pars_vertex:Vg,normal_vertex:Gg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:jg,opaque_fragment:Kg,packing:$g,premultiplied_alpha_fragment:Zg,project_vertex:Jg,dithering_fragment:Qg,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:rv,shadowmap_vertex:sv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:uv,specularmap_fragment:hv,specularmap_pars_fragment:fv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:vv,uv_pars_vertex:_v,uv_vertex:xv,worldpos_vertex:yv,background_vert:Mv,background_frag:Sv,backgroundCube_vert:bv,backgroundCube_frag:Ev,cube_vert:Tv,cube_frag:wv,depth_vert:Av,depth_frag:Rv,distanceRGBA_vert:Cv,distanceRGBA_frag:Pv,equirect_vert:Lv,equirect_frag:Iv,linedashed_vert:Dv,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:Fv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:kv,meshmatcap_frag:zv,meshnormal_vert:Hv,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:jv,points_vert:Kv,points_frag:$v,shadow_vert:Zv,shadow_frag:Jv,sprite_vert:Qv,sprite_frag:e_},Ce={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Zn={basic:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:sn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:sn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:sn([Ce.points,Ce.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:sn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:sn([Ce.common,Ce.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:sn([Ce.sprite,Ce.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:sn([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:sn([Ce.lights,Ce.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Zn.physical={uniforms:sn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const No={r:0,b:0,g:0},Zi=new hn,t_=new Ke;function n_(i,e,t,n,r,s,o){const a=new qe(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const E=m(_);E===null?p(a,c):E&&E.isColor&&(p(E,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){const E=m(x);E&&(E.isCubeTexture||E.mapping===fa)?(h===void 0&&(h=new vt(new Xi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:es(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Zi.copy(x.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Zi)),h.material.toneMapped=ct.getTransfer(E.colorSpace)!==gt,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new vt(new gr(2,2),new Sn({name:"BackgroundMaterial",uniforms:es(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ct.getTransfer(E.colorSpace)!==gt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(No,Mf(i)),n.buffers.color.setClear(No.r,No.g,No.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:g,dispose:y}}function i_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(M,P,O,z,X){let L=!1;const D=u(z,O,P);s!==D&&(s=D,l(s.object)),L=d(M,z,O,X),L&&m(M,z,O,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(M,P,O,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,O){const z=O.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let L=X[P.id];L===void 0&&(L={},X[P.id]=L);let D=L[z];return D===void 0&&(D=f(c()),L[z]=D),D}function f(M){const P=[],O=[],z=[];for(let X=0;X<t;X++)P[X]=0,O[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,P,O,z){const X=s.attributes,L=P.attributes;let D=0;const N=O.getAttributes();for(const B in N)if(N[B].location>=0){const Y=X[B];let ee=L[B];if(ee===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),Y===void 0||Y.attribute!==ee||ee&&Y.data!==ee.data)return!0;D++}return s.attributesNum!==D||s.index!==z}function m(M,P,O,z){const X={},L=P.attributes;let D=0;const N=O.getAttributes();for(const B in N)if(N[B].location>=0){let Y=L[B];Y===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));const ee={};ee.attribute=Y,Y&&Y.data&&(ee.data=Y.data),X[B]=ee,D++}s.attributes=X,s.attributesNum=D,s.index=z}function v(){const M=s.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){const O=s.newAttributes,z=s.enabledAttributes,X=s.attributeDivisors;O[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),X[M]!==P&&(i.vertexAttribDivisor(M,P),X[M]=P)}function y(){const M=s.newAttributes,P=s.enabledAttributes;for(let O=0,z=P.length;O<z;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function _(M,P,O,z,X,L,D){D===!0?i.vertexAttribIPointer(M,P,O,X,L):i.vertexAttribPointer(M,P,O,z,X,L)}function x(M,P,O,z){v();const X=z.attributes,L=O.getAttributes(),D=P.defaultAttributeValues;for(const N in L){const B=L[N];if(B.location>=0){let W=X[N];if(W===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const Y=W.normalized,ee=W.itemSize,Me=e.get(W);if(Me===void 0)continue;const we=Me.buffer,Ue=Me.type,ze=Me.bytesPerElement,Z=Ue===i.INT||Ue===i.UNSIGNED_INT||W.gpuType===yl;if(W.isInterleavedBufferAttribute){const ie=W.data,J=ie.stride,le=W.offset;if(ie.isInstancedInterleavedBuffer){for(let ce=0;ce<B.locationSize;ce++)p(B.location+ce,ie.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ce=0;ce<B.locationSize;ce++)g(B.location+ce);i.bindBuffer(i.ARRAY_BUFFER,we);for(let ce=0;ce<B.locationSize;ce++)_(B.location+ce,ee/B.locationSize,Ue,Y,J*ze,(le+ee/B.locationSize*ce)*ze,Z)}else{if(W.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)p(B.location+ie,W.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ie=0;ie<B.locationSize;ie++)g(B.location+ie);i.bindBuffer(i.ARRAY_BUFFER,we);for(let ie=0;ie<B.locationSize;ie++)_(B.location+ie,ee/B.locationSize,Ue,Y,ee*ze,ee/B.locationSize*ie*ze,Z)}}else if(D!==void 0){const Y=D[N];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(B.location,Y);break;case 3:i.vertexAttrib3fv(B.location,Y);break;case 4:i.vertexAttrib4fv(B.location,Y);break;default:i.vertexAttrib1fv(B.location,Y)}}}}y()}function E(){C();for(const M in n){const P=n[M];for(const O in P){const z=P[O];for(const X in z)h(z[X].object),delete z[X];delete P[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const O in P){const z=P[O];for(const X in z)h(z[X].object),delete z[X];delete P[O]}delete n[M.id]}function A(M){for(const P in n){const O=n[P];if(O[M.id]===void 0)continue;const z=O[M.id];for(const X in z)h(z[X].object),delete z[X];delete O[M.id]}}function C(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function r_(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function s_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===ro&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==si&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function o_(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new ir,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{const y=s?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=h(m,f,_,d);for(let E=0;E!==_;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function a_(i){let e=new WeakMap;function t(o,a){return a===Rc?o.mapping=Zr:a===Cc&&(o.mapping=Jr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Rc||a===Cc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new em(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Br=4,Qu=[.125,.215,.35,.446,.526,.582],or=20,ec=new zl,eh=new qe;let tc=null,nc=0,ic=0,rc=!1;const rr=(1+Math.sqrt(5))/2,Ir=1/rr,th=[new U(-rr,Ir,0),new U(rr,Ir,0),new U(-Ir,0,rr),new U(Ir,0,rr),new U(0,rr,-Ir),new U(0,rr,Ir),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],c_=new U;class nh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=c_}=s;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=rc,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ro,format:Cn,colorSpace:un,depthBuffer:!1},r=ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(s)),this._blurMaterial=u_(s,e,t)}return r}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,r,s){const c=new on(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(eh),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new ti({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new vt(new Xi,v);let p=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(eh),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));const E=this._cubeSize;Fo(r,x*E,_>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Zr||e.mapping===Jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Fo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ec)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=th[(r-s-1)%th.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new vt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*or-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):or;g>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);const p=[];let y=0;for(let A=0;A<or;++A){const C=A/v,b=Math.exp(-C*C/2);p.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const x=this._sizeLods[r],E=3*x*(r>_-Br?r-_+Br:0),T=4*(this._cubeSize-x);Fo(t,E,T,3*x,2*x),c.setRenderTarget(t),c.render(u,ec)}}function l_(i){const e=[],t=[],n=[];let r=i;const s=i-Br+1+Qu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Br?c=Qu[o-i+Br-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),_=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,C=T>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(b,v*m*T),_.set(f,g*m*T);const M=[T,T,T,T,T,T];x.set(M,p*m*T)}const E=new Ct;E.setAttribute("position",new Yt(y,v)),E.setAttribute("uv",new Yt(_,g)),E.setAttribute("faceIndex",new Yt(x,p)),e.push(E),r>Br&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ih(i,e,t){const n=new pr(i,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function u_(i,e,t){const n=new Float32Array(or),r=new U(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function rh(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function sh(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Rc||c===Cc,h=c===Zr||c===Jr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new nh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function f_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function d_(i,e,t,n){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const E=y[_+0],T=y[_+1],A=y[_+2];f.push(E,T,T,A,A,E)}}else if(m!==void 0){const y=m.array;v=m.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const E=_+0,T=_+1,A=_+2;f.push(E,T,T,A,A,E)}}else return;const g=new(mf(f)?yf:xf)(f,1);g.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function p_(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function g_(i,e,t){const n=new WeakMap,r=new at;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*T*4*u),C=new gf(A,E,T,u);C.type=kn,C.needsUpdate=!0;const b=x*4;for(let P=0;P<u;P++){const O=p[P],z=y[P],X=_[P],L=E*T*4*P;for(let D=0;D<O.count;D++){const N=D*b;m===!0&&(r.fromBufferAttribute(O,D),A[L+N+0]=r.x,A[L+N+1]=r.y,A[L+N+2]=r.z,A[L+N+3]=0),v===!0&&(r.fromBufferAttribute(z,D),A[L+N+4]=r.x,A[L+N+5]=r.y,A[L+N+6]=r.z,A[L+N+7]=0),g===!0&&(r.fromBufferAttribute(X,D),A[L+N+8]=r.x,A[L+N+9]=r.y,A[L+N+10]=r.z,A[L+N+11]=X.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new Ae(E,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function v_(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Zf=new Gt,oh=new Rf(1,1),Jf=new gf,Qf=new Bp,ed=new bf,ah=[],ch=[],lh=new Float32Array(16),uh=new Float32Array(9),hh=new Float32Array(4);function ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=ah[r];if(s===void 0&&(s=new Float32Array(r),ah[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=ch[e];t===void 0&&(t=new Int32Array(e),ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function __(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function x_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function M_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function S_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),Xt(t,n)}}function b_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),Xt(t,n)}}function E_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),Xt(t,n)}}function T_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function C_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function L_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function D_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(oh.compareFunction=pf,s=oh):s=Zf,t.setTexture2D(e||s,r)}function U_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qf,r)}function N_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ed,r)}function F_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jf,r)}function O_(i){switch(i){case 5126:return __;case 35664:return x_;case 35665:return y_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return w_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return L_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return F_}}function B_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){const t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function z_(i,e){const t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function H_(i,e){const t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){const t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G_(i,e){const t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W_(i,e){const t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function q_(i,e){i.uniform2iv(this.addr,e)}function Y_(i,e){i.uniform3iv(this.addr,e)}function j_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function $_(i,e){i.uniform2uiv(this.addr,e)}function Z_(i,e){i.uniform3uiv(this.addr,e)}function J_(i,e){i.uniform4uiv(this.addr,e)}function Q_(i,e,t){const n=this.cache,r=e.length,s=xa(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zf,s[o])}function ex(i,e,t){const n=this.cache,r=e.length,s=xa(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qf,s[o])}function tx(i,e,t){const n=this.cache,r=e.length,s=xa(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ed,s[o])}function nx(i,e,t){const n=this.cache,r=e.length,s=xa(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jf,s[o])}function ix(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return H_;case 35674:return V_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return j_;case 5125:return K_;case 36294:return $_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}class rx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O_(t.type)}}class sx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}}class ox{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function fh(i,e){i.seq.push(e),i.map[e.id]=e}function ax(i,e,t){const n=i.name,r=n.length;for(sc.lastIndex=0;;){const s=sc.exec(n),o=sc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){fh(t,l===void 0?new rx(a,i,e):new sx(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ox(a),fh(t,u)),t=u}}}class qo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ax(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function dh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cx=37297;let lx=0;function ux(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ph=new Je;function hx(i){ct._getMatrix(ph,ct.workingColorSpace,i);const e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ux(i.getShaderSource(e),a)}else return s}function fx(i,e){const t=hx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dx(i,e){let t;switch(e){case $d:t="Linear";break;case Zd:t="Reinhard";break;case Jd:t="Cineon";break;case Qd:t="ACESFilmic";break;case tp:t="AgX";break;case np:t="Neutral";break;case ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new U;function px(){ct.getLuminanceCoefficients(Oo);const i=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function gx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ts(i){return i!==""}function gh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(i){return i.replace(_x,yx)}const xx=new Map;function yx(i,e){let t=et[e];if(t===void 0){const n=xx.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(Mx,Sx)}function Sx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zr:case Jr:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Jr&&(e="ENVMAP_MODE_REFRACTION"),e}function wx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xl:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case Kd:e="ENVMAP_BLENDING_ADD";break}return e}function Ax(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rx(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=bx(t),l=Ex(t),h=Tx(t),u=wx(t),f=Ax(t),d=mx(t),m=gx(s),v=r.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ts).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(g=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?et.tonemapping_pars_fragment:"",t.toneMapping!==Gi?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=ul(o),o=gh(o,t),o=vh(o,t),a=ul(a),a=gh(a,t),a=vh(a,t),o=_h(o),a=_h(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+g+o,x=y+p+a,E=dh(r,r.VERTEX_SHADER,_),T=dh(r,r.FRAGMENT_SHADER,x);r.attachShader(v,E),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(v)||"",z=r.getShaderInfoLog(E)||"",X=r.getShaderInfoLog(T)||"",L=O.trim(),D=z.trim(),N=X.trim();let B=!0,W=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,T);else{const Y=mh(r,E,"vertex"),ee=mh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+Y+`
`+ee)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(W=!1);W&&(P.diagnostics={runnable:B,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}r.deleteShader(E),r.deleteShader(T),C=new qo(r,v),b=vx(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,cx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let Cx=0;class Px{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lx(e),t.set(e,n)),n}}class Lx{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}}function Ix(i,e,t,n,r,s,o){const a=new vf,c=new Px,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,O,z){const X=O.fog,L=z.geometry,D=b.isMeshStandardMaterial?O.environment:null,N=(b.isMeshStandardMaterial?t:e).get(b.envMap||D),B=N&&N.mapping===fa?N.image.height:null,W=m[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=Y!==void 0?Y.length:0;let Me=0;L.morphAttributes.position!==void 0&&(Me=1),L.morphAttributes.normal!==void 0&&(Me=2),L.morphAttributes.color!==void 0&&(Me=3);let we,Ue,ze,Z;if(W){const st=Zn[W];we=st.vertexShader,Ue=st.fragmentShader}else we=b.vertexShader,Ue=b.fragmentShader,c.update(b),ze=c.getVertexShaderID(b),Z=c.getFragmentShaderID(b);const ie=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),le=z.isInstancedMesh===!0,ce=z.isBatchedMesh===!0,de=!!b.map,pe=!!b.matcap,I=!!N,te=!!b.aoMap,j=!!b.lightMap,Q=!!b.bumpMap,ne=!!b.normalMap,ve=!!b.displacementMap,re=!!b.emissiveMap,ue=!!b.metalnessMap,ke=!!b.roughnessMap,Be=b.anisotropy>0,R=b.clearcoat>0,S=b.dispersion>0,k=b.iridescence>0,V=b.sheen>0,se=b.transmission>0,q=Be&&!!b.anisotropyMap,Ie=R&&!!b.clearcoatMap,oe=R&&!!b.clearcoatNormalMap,Se=R&&!!b.clearcoatRoughnessMap,Re=k&&!!b.iridescenceMap,fe=k&&!!b.iridescenceThicknessMap,ye=V&&!!b.sheenColorMap,Fe=V&&!!b.sheenRoughnessMap,be=!!b.specularMap,Ee=!!b.specularColorMap,He=!!b.specularIntensityMap,F=se&&!!b.transmissionMap,_e=se&&!!b.thicknessMap,me=!!b.gradientMap,Te=!!b.alphaMap,ge=b.alphaTest>0,ae=!!b.alphaHash,De=!!b.extensions;let Ve=Gi;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const $e={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:Ue,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ce,batchingColor:ce&&z._colorsTexture!==null,instancing:le,instancingColor:le&&z.instanceColor!==null,instancingMorph:le&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:un,alphaToCoverage:!!b.alphaToCoverage,map:de,matcap:pe,envMap:I,envMapMode:I&&N.mapping,envMapCubeUVHeight:B,aoMap:te,lightMap:j,bumpMap:Q,normalMap:ne,displacementMap:f&&ve,emissiveMap:re,normalMapObjectSpace:ne&&b.normalMapType===ap,normalMapTangentSpace:ne&&b.normalMapType===Al,metalnessMap:ue,roughnessMap:ke,anisotropy:Be,anisotropyMap:q,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:oe,clearcoatRoughnessMap:Se,dispersion:S,iridescence:k,iridescenceMap:Re,iridescenceThicknessMap:fe,sheen:V,sheenColorMap:ye,sheenRoughnessMap:Fe,specularMap:be,specularColorMap:Ee,specularIntensityMap:He,transmission:se,transmissionMap:F,thicknessMap:_e,gradientMap:me,opaque:b.transparent===!1&&b.blending===Vr&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:ge,alphaHash:ae,combine:b.combine,mapUv:de&&v(b.map.channel),aoMapUv:te&&v(b.aoMap.channel),lightMapUv:j&&v(b.lightMap.channel),bumpMapUv:Q&&v(b.bumpMap.channel),normalMapUv:ne&&v(b.normalMap.channel),displacementMapUv:ve&&v(b.displacementMap.channel),emissiveMapUv:re&&v(b.emissiveMap.channel),metalnessMapUv:ue&&v(b.metalnessMap.channel),roughnessMapUv:ke&&v(b.roughnessMap.channel),anisotropyMapUv:q&&v(b.anisotropyMap.channel),clearcoatMapUv:Ie&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(b.sheenRoughnessMap.channel),specularMapUv:be&&v(b.specularMap.channel),specularColorMapUv:Ee&&v(b.specularColorMap.channel),specularIntensityMapUv:He&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:_e&&v(b.thicknessMap.channel),alphaMapUv:Te&&v(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ne||Be),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!L.attributes.uv&&(de||Te),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:z.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:re&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===an,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const M=m[b.type];let P;if(M){const O=Zn[M];P=Ll.clone(O.uniforms)}else P=b.uniforms;return P}function E(b,M){let P;for(let O=0,z=h.length;O<z;O++){const X=h[O];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new Rx(i,M,b,s),h.push(P)),P}function T(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function Dx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Ux),n.length>1&&n.sort(f||yh),r.length>1&&r.sort(f||yh)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Nx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Mh,i.set(n,[o])):r>=s.length?(o=new Mh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Ox(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Bx=0;function kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zx(i){const e=new Fx,t=Ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const r=new U,s=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,_=0,x=0,E=0,T=0,A=0;l.sort(kx);for(let b=0,M=l.length;b<M;b++){const P=l[b],O=P.color,z=P.intensity,X=P.distance,L=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],z);A++}else if(P.isDirectionalLight){const D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const N=P.shadow,B=t.get(P);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=D,d++}else if(P.isSpotLight){const D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(O).multiplyScalar(z),D.distance=X,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[v]=D;const N=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,N.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=N.matrix,P.castShadow){const B=t.get(P);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=L,x++}v++}else if(P.isRectAreaLight){const D=e.get(P);D.color.copy(O).multiplyScalar(z),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=D,g++}else if(P.isPointLight){const D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){const N=P.shadow,B=t.get(P);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,B.shadowCameraNear=N.camera.near,B.shadowCameraFar=N.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=P.shadow.matrix,_++}n.point[m]=D,m++}else if(P.isHemisphereLight){const D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(z),D.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=A,n.version=Bx++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Sh(i){const e=new zx(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Hx(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Sh(i),e.set(r,[a])):s>=o.length?(a=new Sh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wx(i,e,t){let n=new ga;const r=new Ae,s=new Ae,o=new at,a=new Vf({depthPacking:df}),c=new Gm,l={},h=t.maxTextureSize,u={[Ti]:gn,[gn]:Ti,[an]:an},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ct;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new vt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let p=this.type;this.render=function(T,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Vi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=p!==_i&&this.type===_i,X=p===_i&&this.type!==_i;for(let L=0,D=T.length;L<D;L++){const N=T[L],B=N.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const W=B.getFrameExtents();if(r.multiply(W),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,B.mapSize.y=s.y)),B.map===null||z===!0||X===!0){const ee=this.type!==_i?{minFilter:ln,magFilter:ln}:{};B.map!==null&&B.map.dispose(),B.map=new pr(r.x,r.y,ee),B.map.texture.name=N.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const Y=B.getViewportCount();for(let ee=0;ee<Y;ee++){const Me=B.getViewport(ee);o.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),O.viewport(o),B.updateMatrices(N,ee),n=B.getFrustum(),x(A,C,B.camera,N,this.type)}B.isPointLightShadow!==!0&&this.type===_i&&y(B,C),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,P)};function y(T,A){const C=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pr(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function _(T,A,C,b){let M=null;const P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const O=M.uuid,z=A.uuid;let X=l[O];X===void 0&&(X={},l[O]=X);let L=X[z];L===void 0&&(L=M.clone(),X[z]=L,A.addEventListener("dispose",E)),M=L}if(M.visible=A.visible,M.wireframe=A.wireframe,b===_i?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=i.properties.get(M);O.light=C}return M}function x(T,A,C,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===_i)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const z=e.update(T),X=T.material;if(Array.isArray(X)){const L=z.groups;for(let D=0,N=L.length;D<N;D++){const B=L[D],W=X[B.materialIndex];if(W&&W.visible){const Y=_(T,W,b,M);T.onBeforeShadow(i,T,A,C,z,Y,B),i.renderBufferDirect(C,null,z,Y,T,B),T.onAfterShadow(i,T,A,C,z,Y,B)}}}else if(X.visible){const L=_(T,X,b,M);T.onBeforeShadow(i,T,A,C,z,L,null),i.renderBufferDirect(C,null,z,L,T,null),T.onAfterShadow(i,T,A,C,z,L,null)}}const O=T.children;for(let z=0,X=O.length;z<X;z++)x(O[z],A,C,b,M)}function E(T){T.target.removeEventListener("dispose",E);for(const C in l){const b=l[C],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Xx={[Mc]:Sc,[bc]:wc,[Ec]:Ac,[$r]:Tc,[Sc]:Mc,[wc]:bc,[Ac]:Ec,[Tc]:$r};function qx(i,e){function t(){let F=!1;const _e=new at;let me=null;const Te=new at(0,0,0,0);return{setMask:function(ge){me!==ge&&!F&&(i.colorMask(ge,ge,ge,ge),me=ge)},setLocked:function(ge){F=ge},setClear:function(ge,ae,De,Ve,$e){$e===!0&&(ge*=Ve,ae*=Ve,De*=Ve),_e.set(ge,ae,De,Ve),Te.equals(_e)===!1&&(i.clearColor(ge,ae,De,Ve),Te.copy(_e))},reset:function(){F=!1,me=null,Te.set(-1,0,0,0)}}}function n(){let F=!1,_e=!1,me=null,Te=null,ge=null;return{setReversed:function(ae){if(_e!==ae){const De=e.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),_e=ae;const Ve=ge;ge=null,this.setClear(Ve)}},getReversed:function(){return _e},setTest:function(ae){ae?ie(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(ae){me!==ae&&!F&&(i.depthMask(ae),me=ae)},setFunc:function(ae){if(_e&&(ae=Xx[ae]),Te!==ae){switch(ae){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=ae}},setLocked:function(ae){F=ae},setClear:function(ae){ge!==ae&&(_e&&(ae=1-ae),i.clearDepth(ae),ge=ae)},reset:function(){F=!1,me=null,Te=null,ge=null,_e=!1}}}function r(){let F=!1,_e=null,me=null,Te=null,ge=null,ae=null,De=null,Ve=null,$e=null;return{setTest:function(st){F||(st?ie(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(st){_e!==st&&!F&&(i.stencilMask(st),_e=st)},setFunc:function(st,jt,Kt){(me!==st||Te!==jt||ge!==Kt)&&(i.stencilFunc(st,jt,Kt),me=st,Te=jt,ge=Kt)},setOp:function(st,jt,Kt){(ae!==st||De!==jt||Ve!==Kt)&&(i.stencilOp(st,jt,Kt),ae=st,De=jt,Ve=Kt)},setLocked:function(st){F=st},setClear:function(st){$e!==st&&(i.clearStencil(st),$e=st)},reset:function(){F=!1,_e=null,me=null,Te=null,ge=null,ae=null,De=null,Ve=null,$e=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,E=null,T=null,A=new qe(0,0,0),C=0,b=!1,M=null,P=null,O=null,z=null,X=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,N=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=N>=1):B.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=N>=2);let W=null,Y={};const ee=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),we=new at().fromArray(ee),Ue=new at().fromArray(Me);function ze(F,_e,me,Te){const ge=new Uint8Array(4),ae=i.createTexture();i.bindTexture(F,ae),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<me;De++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(_e+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ae}const Z={};Z[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc($r),Q(!1),ne(tu),ie(i.CULL_FACE),te(Vi);function ie(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function J(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function le(F,_e){return u[F]!==_e?(i.bindFramebuffer(F,_e),u[F]=_e,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ce(F,_e){let me=d,Te=!1;if(F){me=f.get(_e),me===void 0&&(me=[],f.set(_e,me));const ge=F.textures;if(me.length!==ge.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,De=ge.length;ae<De;ae++)me[ae]=i.COLOR_ATTACHMENT0+ae;me.length=ge.length,Te=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Te=!0);Te&&i.drawBuffers(me)}function de(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const pe={[sr]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};pe[Dd]=i.MIN,pe[Ud]=i.MAX;const I={[Nd]:i.ZERO,[Fd]:i.ONE,[Od]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function te(F,_e,me,Te,ge,ae,De,Ve,$e,st){if(F===Vi){v===!0&&(J(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),F!==Pd){if(F!==g||st!==b){if((p!==sr||x!==sr)&&(i.blendEquation(i.FUNC_ADD),p=sr,x=sr),st)switch(F){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,E=null,T=null,A.set(0,0,0),C=0,g=F,b=st}return}ge=ge||_e,ae=ae||me,De=De||Te,(_e!==p||ge!==x)&&(i.blendEquationSeparate(pe[_e],pe[ge]),p=_e,x=ge),(me!==y||Te!==_||ae!==E||De!==T)&&(i.blendFuncSeparate(I[me],I[Te],I[ae],I[De]),y=me,_=Te,E=ae,T=De),(Ve.equals(A)===!1||$e!==C)&&(i.blendColor(Ve.r,Ve.g,Ve.b,$e),A.copy(Ve),C=$e),g=F,b=!1}function j(F,_e){F.side===an?J(i.CULL_FACE):ie(i.CULL_FACE);let me=F.side===gn;_e&&(me=!me),Q(me),F.blending===Vr&&F.transparent===!1?te(Vi):te(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Te=F.stencilWrite;a.setTest(Te),Te&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function ne(F){F!==Rd?(ie(i.CULL_FACE),F!==P&&(F===tu?i.cullFace(i.BACK):F===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),P=F}function ve(F){F!==O&&(D&&i.lineWidth(F),O=F)}function re(F,_e,me){F?(ie(i.POLYGON_OFFSET_FILL),(z!==_e||X!==me)&&(i.polygonOffset(_e,me),z=_e,X=me)):J(i.POLYGON_OFFSET_FILL)}function ue(F){F?ie(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function ke(F){F===void 0&&(F=i.TEXTURE0+L-1),W!==F&&(i.activeTexture(F),W=F)}function Be(F,_e,me){me===void 0&&(W===null?me=i.TEXTURE0+L-1:me=W);let Te=Y[me];Te===void 0&&(Te={type:void 0,texture:void 0},Y[me]=Te),(Te.type!==F||Te.texture!==_e)&&(W!==me&&(i.activeTexture(me),W=me),i.bindTexture(F,_e||Z[F]),Te.type=F,Te.texture=_e)}function R(){const F=Y[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(F){we.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),we.copy(F))}function Fe(F){Ue.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ue.copy(F))}function be(F,_e){let me=l.get(_e);me===void 0&&(me=new WeakMap,l.set(_e,me));let Te=me.get(F);Te===void 0&&(Te=i.getUniformBlockIndex(_e,F.name),me.set(F,Te))}function Ee(F,_e){const Te=l.get(_e).get(F);c.get(_e)!==Te&&(i.uniformBlockBinding(_e,Te,F.__bindingPointIndex),c.set(_e,Te))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,Y={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,_=null,x=null,E=null,T=null,A=new qe(0,0,0),C=0,b=!1,M=null,P=null,O=null,z=null,X=null,we.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:J,bindFramebuffer:le,drawBuffers:ce,useProgram:de,setBlending:te,setMaterial:j,setFlipSided:Q,setCullFace:ne,setLineWidth:ve,setPolygonOffset:re,setScissorTest:ue,activeTexture:ke,bindTexture:Be,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:Re,texImage3D:fe,updateUBOMapping:be,uniformBlockBinding:Ee,texStorage2D:oe,texStorage3D:Se,texSubImage2D:V,texSubImage3D:se,compressedTexSubImage2D:q,compressedTexSubImage3D:Ie,scissor:ye,viewport:Fe,reset:He}}function Yx(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return d?new OffscreenCanvas(R,S):Ys("canvas")}function v(R,S,k){let V=1;const se=Be(R);if((se.width>k||se.height>k)&&(V=k/Math.max(se.width,se.height)),V<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(V*se.width),Ie=Math.floor(V*se.height);u===void 0&&(u=m(q,Ie));const oe=S?m(q,Ie):u;return oe.width=q,oe.height=Ie,oe.getContext("2d").drawImage(R,0,0,q,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+q+"x"+Ie+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,S,k,V,se=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=S;if(S===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),S===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),S===i.RGBA){const Ie=se?ea:ct.getTransfer(V);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=Ie===gt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(R,S){let k;return R?S===null||S===dr||S===Vs?k=i.DEPTH24_STENCIL8:S===kn?k=i.DEPTH32F_STENCIL8:S===Hs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===dr||S===Vs?k=i.DEPTH_COMPONENT24:S===kn?k=i.DEPTH_COMPONENT32F:S===Hs&&(k=i.DEPTH_COMPONENT16),k}function E(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){const S=R.target;S.removeEventListener("dispose",T),C(S),S.isVideoTexture&&h.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),M(S)}function C(R){const S=n.get(R);if(S.__webglInit===void 0)return;const k=R.source,V=f.get(k);if(V){const se=V[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&b(R),Object.keys(V).length===0&&f.delete(k)}n.remove(R)}function b(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const k=R.source,V=f.get(k);delete V[S.__cacheKey],o.memory.textures--}function M(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(S.__webglFramebuffer[V]))for(let se=0;se<S.__webglFramebuffer[V].length;se++)i.deleteFramebuffer(S.__webglFramebuffer[V][se]);else i.deleteFramebuffer(S.__webglFramebuffer[V]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[V])}else{if(Array.isArray(S.__webglFramebuffer))for(let V=0;V<S.__webglFramebuffer.length;V++)i.deleteFramebuffer(S.__webglFramebuffer[V]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let V=0;V<S.__webglColorRenderbuffer.length;V++)S.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[V]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=R.textures;for(let V=0,se=k.length;V<se;V++){const q=n.get(k[V]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(k[V])}n.remove(R)}let P=0;function O(){P=0}function z(){const R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function X(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function L(R,S){const k=n.get(R);if(R.isVideoTexture&&ue(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const V=R.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,R,S);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function D(R,S){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function N(R,S){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function B(R,S){const k=n.get(R);if(R.version>0&&k.__version!==R.version){ie(k,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}const W={[ri]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[fr]:i.MIRRORED_REPEAT},Y={[ln]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[bs]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},ee={[cp]:i.NEVER,[pp]:i.ALWAYS,[lp]:i.LESS,[pf]:i.LEQUAL,[up]:i.EQUAL,[dp]:i.GEQUAL,[hp]:i.GREATER,[fp]:i.NOTEQUAL};function Me(R,S){if(S.type===kn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===cn||S.magFilter===Ho||S.magFilter===bs||S.magFilter===Qn||S.minFilter===cn||S.minFilter===Ho||S.minFilter===bs||S.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,W[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,W[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,W[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Y[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==bs&&S.minFilter!==Qn||S.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function we(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));const V=S.source;let se=f.get(V);se===void 0&&(se={},f.set(V,se));const q=X(S);if(q!==R.__cacheKey){se[q]===void 0&&(se[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),se[q].usedTimes++;const Ie=se[R.__cacheKey];Ie!==void 0&&(se[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(S)),R.__cacheKey=q,R.__webglTexture=se[q].texture}return k}function Ue(R,S,k){return Math.floor(Math.floor(R/k)/S)}function ze(R,S,k,V){const q=R.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,V,S.data);else{q.sort((fe,ye)=>fe.start-ye.start);let Ie=0;for(let fe=1;fe<q.length;fe++){const ye=q[Ie],Fe=q[fe],be=ye.start+ye.count,Ee=Ue(Fe.start,S.width,4),He=Ue(ye.start,S.width,4);Fe.start<=be+1&&Ee===He&&Ue(Fe.start+Fe.count-1,S.width,4)===Ee?ye.count=Math.max(ye.count,Fe.start+Fe.count-ye.start):(++Ie,q[Ie]=Fe)}q.length=Ie+1;const oe=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let fe=0,ye=q.length;fe<ye;fe++){const Fe=q[fe],be=Math.floor(Fe.start/4),Ee=Math.ceil(Fe.count/4),He=be%S.width,F=Math.floor(be/S.width),_e=Ee,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,He,F,_e,me,k,V,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Z(R,S,k){let V=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(V=i.TEXTURE_3D);const se=we(R,S),q=S.source;t.bindTexture(V,R.__webglTexture,i.TEXTURE0+k);const Ie=n.get(q);if(q.version!==Ie.__version||se===!0){t.activeTexture(i.TEXTURE0+k);const oe=ct.getPrimaries(ct.workingColorSpace),Se=S.colorSpace===Oi?null:ct.getPrimaries(S.colorSpace),Re=S.colorSpace===Oi||oe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let fe=v(S.image,!1,r.maxTextureSize);fe=ke(S,fe);const ye=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type);let be=_(S.internalFormat,ye,Fe,S.colorSpace,S.isVideoTexture);Me(V,S);let Ee;const He=S.mipmaps,F=S.isVideoTexture!==!0,_e=Ie.__version===void 0||se===!0,me=q.dataReady,Te=E(S,fe);if(S.isDepthTexture)be=x(S.format===Ws,S.type),_e&&(F?t.texStorage2D(i.TEXTURE_2D,1,be,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,be,fe.width,fe.height,0,ye,Fe,null));else if(S.isDataTexture)if(He.length>0){F&&_e&&t.texStorage2D(i.TEXTURE_2D,Te,be,He[0].width,He[0].height);for(let ge=0,ae=He.length;ge<ae;ge++)Ee=He[ge],F?me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,ye,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,be,Ee.width,Ee.height,0,ye,Fe,Ee.data);S.generateMipmaps=!1}else F?(_e&&t.texStorage2D(i.TEXTURE_2D,Te,be,fe.width,fe.height),me&&ze(S,fe,ye,Fe)):t.texImage2D(i.TEXTURE_2D,0,be,fe.width,fe.height,0,ye,Fe,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){F&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,be,He[0].width,He[0].height,fe.depth);for(let ge=0,ae=He.length;ge<ae;ge++)if(Ee=He[ge],S.format!==Cn)if(ye!==null)if(F){if(me)if(S.layerUpdates.size>0){const De=Ju(Ee.width,Ee.height,S.format,S.type);for(const Ve of S.layerUpdates){const $e=Ee.data.subarray(Ve*De/Ee.data.BYTES_PER_ELEMENT,(Ve+1)*De/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ve,Ee.width,Ee.height,1,ye,$e)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,fe.depth,ye,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,be,Ee.width,Ee.height,fe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,fe.depth,ye,Fe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,be,Ee.width,Ee.height,fe.depth,0,ye,Fe,Ee.data)}else{F&&_e&&t.texStorage2D(i.TEXTURE_2D,Te,be,He[0].width,He[0].height);for(let ge=0,ae=He.length;ge<ae;ge++)Ee=He[ge],S.format!==Cn?ye!==null?F?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,ye,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,be,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,ye,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,be,Ee.width,Ee.height,0,ye,Fe,Ee.data)}else if(S.isDataArrayTexture)if(F){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,be,fe.width,fe.height,fe.depth),me)if(S.layerUpdates.size>0){const ge=Ju(fe.width,fe.height,S.format,S.type);for(const ae of S.layerUpdates){const De=fe.data.subarray(ae*ge/fe.data.BYTES_PER_ELEMENT,(ae+1)*ge/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,fe.width,fe.height,1,ye,Fe,De)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ye,Fe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,fe.width,fe.height,fe.depth,0,ye,Fe,fe.data);else if(S.isData3DTexture)F?(_e&&t.texStorage3D(i.TEXTURE_3D,Te,be,fe.width,fe.height,fe.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ye,Fe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,be,fe.width,fe.height,fe.depth,0,ye,Fe,fe.data);else if(S.isFramebufferTexture){if(_e)if(F)t.texStorage2D(i.TEXTURE_2D,Te,be,fe.width,fe.height);else{let ge=fe.width,ae=fe.height;for(let De=0;De<Te;De++)t.texImage2D(i.TEXTURE_2D,De,be,ge,ae,0,ye,Fe,null),ge>>=1,ae>>=1}}else if(He.length>0){if(F&&_e){const ge=Be(He[0]);t.texStorage2D(i.TEXTURE_2D,Te,be,ge.width,ge.height)}for(let ge=0,ae=He.length;ge<ae;ge++)Ee=He[ge],F?me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ye,Fe,Ee):t.texImage2D(i.TEXTURE_2D,ge,be,ye,Fe,Ee);S.generateMipmaps=!1}else if(F){if(_e){const ge=Be(fe);t.texStorage2D(i.TEXTURE_2D,Te,be,ge.width,ge.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Fe,fe)}else t.texImage2D(i.TEXTURE_2D,0,be,ye,Fe,fe);g(S)&&p(V),Ie.__version=q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ie(R,S,k){if(S.image.length!==6)return;const V=we(R,S),se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);const q=n.get(se);if(se.version!==q.__version||V===!0){t.activeTexture(i.TEXTURE0+k);const Ie=ct.getPrimaries(ct.workingColorSpace),oe=S.colorSpace===Oi?null:ct.getPrimaries(S.colorSpace),Se=S.colorSpace===Oi||Ie===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Re=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let ae=0;ae<6;ae++)!Re&&!fe?ye[ae]=v(S.image[ae],!0,r.maxCubemapSize):ye[ae]=fe?S.image[ae].image:S.image[ae],ye[ae]=ke(S,ye[ae]);const Fe=ye[0],be=s.convert(S.format,S.colorSpace),Ee=s.convert(S.type),He=_(S.internalFormat,be,Ee,S.colorSpace),F=S.isVideoTexture!==!0,_e=q.__version===void 0||V===!0,me=se.dataReady;let Te=E(S,Fe);Me(i.TEXTURE_CUBE_MAP,S);let ge;if(Re){F&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,He,Fe.width,Fe.height);for(let ae=0;ae<6;ae++){ge=ye[ae].mipmaps;for(let De=0;De<ge.length;De++){const Ve=ge[De];S.format!==Cn?be!==null?F?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ve.width,Ve.height,be,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,He,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ve.width,Ve.height,be,Ee,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,He,Ve.width,Ve.height,0,be,Ee,Ve.data)}}}else{if(ge=S.mipmaps,F&&_e){ge.length>0&&Te++;const ae=Be(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,He,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(fe){F?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ye[ae].width,ye[ae].height,be,Ee,ye[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,He,ye[ae].width,ye[ae].height,0,be,Ee,ye[ae].data);for(let De=0;De<ge.length;De++){const $e=ge[De].image[ae].image;F?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,$e.width,$e.height,be,Ee,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,He,$e.width,$e.height,0,be,Ee,$e.data)}}else{F?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,be,Ee,ye[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,He,be,Ee,ye[ae]);for(let De=0;De<ge.length;De++){const Ve=ge[De];F?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,be,Ee,Ve.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,He,be,Ee,Ve.image[ae])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),q.__version=se.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function J(R,S,k,V,se,q){const Ie=s.convert(k.format,k.colorSpace),oe=s.convert(k.type),Se=_(k.internalFormat,Ie,oe,k.colorSpace),Re=n.get(S),fe=n.get(k);if(fe.__renderTarget=S,!Re.__hasExternalTextures){const ye=Math.max(1,S.width>>q),Fe=Math.max(1,S.height>>q);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,q,Se,ye,Fe,S.depth,0,Ie,oe,null):t.texImage2D(se,q,Se,ye,Fe,0,Ie,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),re(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,se,fe.__webglTexture,0,ve(S)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,se,fe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(R,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const V=S.depthTexture,se=V&&V.isDepthTexture?V.type:null,q=x(S.stencilBuffer,se),Ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=ve(S);re(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,q,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,R)}else{const V=S.textures;for(let se=0;se<V.length;se++){const q=V[se],Ie=s.convert(q.format,q.colorSpace),oe=s.convert(q.type),Se=_(q.internalFormat,Ie,oe,q.colorSpace),Re=ve(S);k&&re(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Se,S.width,S.height):re(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(S.depthTexture);V.__renderTarget=S,(!V.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);const se=V.__webglTexture,q=ve(S);if(S.depthTexture.format===Gs)re(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(S.depthTexture.format===Ws)re(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function de(R){const S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const V=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),V){const se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,V.removeEventListener("dispose",se)};V.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=V}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const V=R.texture.mipmaps;V&&V.length>0?ce(S.__webglFramebuffer[0],R):ce(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[V]),S.__webglDepthbuffer[V]===void 0)S.__webglDepthbuffer[V]=i.createRenderbuffer(),le(S.__webglDepthbuffer[V],R,!1);else{const se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,q)}}else{const V=R.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),le(S.__webglDepthbuffer,R,!1);else{const se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,S,k){const V=n.get(R);S!==void 0&&J(V.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&de(R)}function I(R){const S=R.texture,k=n.get(R),V=n.get(S);R.addEventListener("dispose",A);const se=R.textures,q=R.isWebGLCubeRenderTarget===!0,Ie=se.length>1;if(Ie||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=S.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let Se=0;Se<S.mipmaps.length;Se++)k.__webglFramebuffer[oe][Se]=i.createFramebuffer()}else k.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)k.__webglFramebuffer[oe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let oe=0,Se=se.length;oe<Se;oe++){const Re=n.get(se[oe]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&re(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<se.length;oe++){const Se=se[oe];k.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);const Re=s.convert(Se.format,Se.colorSpace),fe=s.convert(Se.type),ye=_(Se.internalFormat,Re,fe,Se.colorSpace,R.isXRRenderTarget===!0),Fe=ve(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),le(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Me(i.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)J(k.__webglFramebuffer[oe][Se],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se);else J(k.__webglFramebuffer[oe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let oe=0,Se=se.length;oe<Se;oe++){const Re=se[oe],fe=n.get(Re);let ye=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,fe.__webglTexture),Me(ye,Re),J(k.__webglFramebuffer,R,Re,i.COLOR_ATTACHMENT0+oe,ye,0),g(Re)&&p(ye)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,V.__webglTexture),Me(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)J(k.__webglFramebuffer[Se],R,S,i.COLOR_ATTACHMENT0,oe,Se);else J(k.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,oe,0);g(S)&&p(oe),t.unbindTexture()}R.depthBuffer&&de(R)}function te(R){const S=R.textures;for(let k=0,V=S.length;k<V;k++){const se=S[k];if(g(se)){const q=y(R),Ie=n.get(se).__webglTexture;t.bindTexture(q,Ie),p(q),t.unbindTexture()}}}const j=[],Q=[];function ne(R){if(R.samples>0){if(re(R)===!1){const S=R.textures,k=R.width,V=R.height;let se=i.COLOR_BUFFER_BIT;const q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(R),oe=S.length>1;if(oe)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Se=R.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);const fe=n.get(S[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,k,V,0,0,k,V,se,i.NEAREST),c===!0&&(j.length=0,Q.length=0,j.push(i.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.resolveDepthBuffer===!1&&(j.push(q),Q.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);const fe=n.get(S[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ve(R){return Math.min(r.maxSamples,R.samples)}function re(R){const S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ke(R,S){const k=R.colorSpace,V=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==un&&k!==Oi&&(ct.getTransfer(k)===gt?(V!==Cn||se!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=B,this.rebindTextures=pe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=J,this.useMultisampledRTT=re}function jx(i,e){function t(n,r=Oi){let s;const o=ct.getTransfer(r);if(n===si)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return i.BYTE;if(n===of)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===dr)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===ro)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Cn)return i.RGBA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===hf)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Vo||n===Go||n===Wo||n===Xo)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Ic||n===Dc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Nc||n===Fc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Uc||n===Nc)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===jc||n===Kc||n===$c)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Oc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Jc||n===Qc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zc)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===el)return s.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Cf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Sn({vertexShader:Kx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jx extends ss{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Zx,p={},y=t.getContextAttributes();let _=null,x=null;const E=[],T=[],A=new Ae;let C=null;const b=new on;b.viewport=new at;const M=new on;M.viewport=new at;const P=[b,M],O=new u0;let z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=E[Z];return ie===void 0&&(ie=new Ga,E[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=E[Z];return ie===void 0&&(ie=new Ga,E[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=E[Z];return ie===void 0&&(ie=new Ga,E[Z]=ie),ie.getHandSpace()};function L(Z){const ie=T.indexOf(Z.inputSource);if(ie===-1)return;const J=E[ie];J!==void 0&&(J.update(Z.inputSource,Z.frame,l||o),J.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",N);for(let Z=0;Z<E.length;Z++){const ie=T[Z];ie!==null&&(T[Z]=null,E[Z].disconnect(ie))}z=null,X=null,g.reset();for(const Z in p)delete p[Z];e.setRenderTarget(_),d=null,f=null,u=null,r=null,x=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",D),r.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,le=null,ce=null;y.depth&&(ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=y.stencil?Ws:Gs,le=y.stencil?Vs:dr);const de={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(de),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new pr(f.textureWidth,f.textureHeight,{format:Cn,type:si,depthTexture:new Rf(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new pr(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Z){for(let ie=0;ie<Z.removed.length;ie++){const J=Z.removed[ie],le=T.indexOf(J);le>=0&&(T[le]=null,E[le].disconnect(J))}for(let ie=0;ie<Z.added.length;ie++){const J=Z.added[ie];let le=T.indexOf(J);if(le===-1){for(let de=0;de<E.length;de++)if(de>=T.length){T.push(J),le=de;break}else if(T[de]===null){T[de]=J,le=de;break}if(le===-1)break}const ce=E[le];ce&&ce.connect(J)}}const B=new U,W=new U;function Y(Z,ie,J){B.setFromMatrixPosition(ie.matrixWorld),W.setFromMatrixPosition(J.matrixWorld);const le=B.distanceTo(W),ce=ie.projectionMatrix.elements,de=J.projectionMatrix.elements,pe=ce[14]/(ce[10]-1),I=ce[14]/(ce[10]+1),te=(ce[9]+1)/ce[5],j=(ce[9]-1)/ce[5],Q=(ce[8]-1)/ce[0],ne=(de[8]+1)/de[0],ve=pe*Q,re=pe*ne,ue=le/(-Q+ne),ke=ue*-Q;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ke),Z.translateZ(ue),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ce[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Be=pe+ue,R=I+ue,S=ve-ke,k=re+(le-ke),V=te*I/R*Be,se=j*I/R*Be;Z.projectionMatrix.makePerspective(S,k,V,se,Be,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ee(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ie=Z.near,J=Z.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(J=g.depthFar)),O.near=M.near=b.near=ie,O.far=M.far=b.far=J,(z!==O.near||X!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,X=O.far),O.layers.mask=Z.layers.mask|6,b.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;const le=Z.parent,ce=O.cameras;ee(O,le);for(let de=0;de<ce.length;de++)ee(ce[de],le);ce.length===2?Y(O,b,M):O.projectionMatrix.copy(b.projectionMatrix),Me(Z,O,le)};function Me(Z,ie,J){J===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(J.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let we=null;function Ue(Z,ie){if(h=ie.getViewerPose(l||o),m=ie,h!==null){const J=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let le=!1;J.length!==O.cameras.length&&(O.cameras.length=0,le=!0);for(let I=0;I<J.length;I++){const te=J[I];let j=null;if(d!==null)j=d.getViewport(te);else{const ne=u.getViewSubImage(f,te);j=ne.viewport,I===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let Q=P[I];Q===void 0&&(Q=new on,Q.layers.enable(I),Q.viewport=new at,P[I]=Q),Q.matrix.fromArray(te.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(te.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(j.x,j.y,j.width,j.height),I===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),le===!0&&O.cameras.push(Q)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const I=u.getDepthInformation(J[0]);I&&I.isValid&&I.texture&&g.init(I,r.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<J.length;I++){const te=J[I].camera;if(te){let j=p[te];j||(j=new Cf,p[te]=j);const Q=u.getCameraImage(te);j.sourceTexture=Q}}}}for(let J=0;J<E.length;J++){const le=T[J],ce=E[J];le!==null&&ce!==void 0&&ce.update(le,ie,l||o)}we&&we(Z,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}const ze=new $f;ze.setAnimationLoop(Ue),this.setAnimationLoop=function(Z){we=Z},this.dispose=function(){}}}const Ji=new hn,Qx=new Ke;function e1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Mf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Ji.copy(x),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(Ji)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function t1(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=r[y.id];x===void 0&&(m(y),x=h(y),r[y.id]=x,y.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(y,E);const T=e.render.frame;s[y.id]!==T&&(f(y),s[y.id]=T)}function h(y){const _=u();y.__bindingPointIndex=_;const x=i.createBuffer(),E=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=r[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=x.length;T<A;T++){const C=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,M=C.length;b<M;b++){const P=C[b];if(d(P,T,b,E)===!0){const O=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let L=0;L<z.length;L++){const D=z[L],N=v(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,O+X,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,X),X+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,E){const T=y.value,A=_+"_"+x;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const C=E[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return E[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(y){const _=y.uniforms;let x=0;const E=16;for(let A=0,C=_.length;A<C;A++){const b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,P=b.length;M<P;M++){const O=b[M],z=Array.isArray(O.value)?O.value:[O.value];for(let X=0,L=z.length;X<L;X++){const D=z[X],N=v(D),B=x%E,W=B%N.boundary,Y=B+W;x+=W,Y!==0&&E-Y<N.storage&&(x+=E-Y),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=N.storage}}}const T=x%E;return T>0&&(x+=E-T),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class n1{constructor(e={}){const{canvas:t=Lp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=Ht;let T=0,A=0,C=null,b=-1,M=null;const P=new at,O=new at;let z=null;const X=new qe(0);let L=0,D=t.width,N=t.height,B=1,W=null,Y=null;const ee=new at(0,0,D,N),Me=new at(0,0,D,N);let we=!1;const Ue=new ga;let ze=!1,Z=!1;const ie=new Ke,J=new U,le=new at,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function pe(){return C===null?B:1}let I=n;function te(w,H){return t.getContext(w,H)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_l}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){const H="webgl2";if(I=te(H,w),I===null)throw te(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,Q,ne,ve,re,ue,ke,Be,R,S,k,V,se,q,Ie,oe,Se,Re,fe,ye,Fe,be,Ee,He;function F(){j=new f_(I),j.init(),be=new jx(I,j),Q=new s_(I,j,e,be),ne=new qx(I,j),Q.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),ve=new m_(I),re=new Dx,ue=new Yx(I,j,ne,re,Q,be,ve),ke=new a_(x),Be=new h_(x),R=new M0(I),Ee=new i_(I,R),S=new d_(I,R,ve,Ee),k=new v_(I,S,R,ve),fe=new g_(I,Q,ue),oe=new o_(re),V=new Ix(x,ke,Be,j,Q,Ee,oe),se=new e1(x,re),q=new Nx,Ie=new Hx(j),Re=new n_(x,ke,Be,ne,k,d,c),Se=new Wx(x,k,Q),He=new t1(I,ve,Q,ne),ye=new r_(I,j,ve),Fe=new p_(I,j,ve),ve.programs=V.programs,x.capabilities=Q,x.extensions=j,x.properties=re,x.renderLists=q,x.shadowMap=Se,x.state=ne,x.info=ve}F();const _e=new Jx(x,I);this.xr=_e,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(D,N,!1))},this.getSize=function(w){return w.set(D,N)},this.setSize=function(w,H,K=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,N=H,t.width=Math.floor(w*B),t.height=Math.floor(H*B),K===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(D*B,N*B).floor()},this.setDrawingBufferSize=function(w,H,K){D=w,N=H,B=K,t.width=Math.floor(w*K),t.height=Math.floor(H*K),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ee)},this.setViewport=function(w,H,K,$){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,H,K,$),ne.viewport(P.copy(ee).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(Me)},this.setScissor=function(w,H,K,$){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,H,K,$),ne.scissor(O.copy(Me).multiplyScalar(B).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(w){ne.setScissorTest(we=w)},this.setOpaqueSort=function(w){W=w},this.setTransparentSort=function(w){Y=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,K=!0){let $=0;if(w){let G=!1;if(C!==null){const xe=C.texture.format;G=xe===wl||xe===Tl||xe===El}if(G){const xe=C.texture.type,Pe=xe===si||xe===dr||xe===Hs||xe===Vs||xe===Ml||xe===Sl,Ne=Re.getClearColor(),Le=Re.getClearAlpha(),Xe=Ne.r,Ye=Ne.g,Ge=Ne.b;Pe?(m[0]=Xe,m[1]=Ye,m[2]=Ge,m[3]=Le,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Xe,v[1]=Ye,v[2]=Ge,v[3]=Le,I.clearBufferiv(I.COLOR,0,v))}else $|=I.COLOR_BUFFER_BIT}H&&($|=I.DEPTH_BUFFER_BIT),K&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Re.dispose(),q.dispose(),Ie.dispose(),re.dispose(),ke.dispose(),Be.dispose(),k.dispose(),Ee.dispose(),He.dispose(),V.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Kt),_e.removeEventListener("sessionend",Mt),lt.stop()};function me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ve.autoReset,H=Se.enabled,K=Se.autoUpdate,$=Se.needsUpdate,G=Se.type;F(),ve.autoReset=w,Se.enabled=H,Se.autoUpdate=K,Se.needsUpdate=$,Se.type=G}function ge(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ae(w){const H=w.target;H.removeEventListener("dispose",ae),De(H)}function De(w){Ve(w),re.remove(w)}function Ve(w){const H=re.get(w).programs;H!==void 0&&(H.forEach(function(K){V.releaseProgram(K)}),w.isShaderMaterial&&V.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,K,$,G,xe){H===null&&(H=ce);const Pe=G.isMesh&&G.matrixWorld.determinant()<0,Ne=en(w,H,K,$,G);ne.setMaterial($,Pe);let Le=K.index,Xe=1;if($.wireframe===!0){if(Le=S.getWireframeAttribute(K),Le===void 0)return;Xe=2}const Ye=K.drawRange,Ge=K.attributes.position;let Ze=Ye.start*Xe,ft=(Ye.start+Ye.count)*Xe;xe!==null&&(Ze=Math.max(Ze,xe.start*Xe),ft=Math.min(ft,(xe.start+xe.count)*Xe)),Le!==null?(Ze=Math.max(Ze,0),ft=Math.min(ft,Le.count)):Ge!=null&&(Ze=Math.max(Ze,0),ft=Math.min(ft,Ge.count));const Tt=ft-Ze;if(Tt<0||Tt===1/0)return;Ee.setup(G,$,Ne,K,Le);let _t,ht=ye;if(Le!==null&&(_t=R.get(Le),ht=Fe,ht.setIndex(_t)),G.isMesh)$.wireframe===!0?(ne.setLineWidth($.wireframeLinewidth*pe()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(G.isLine){let We=$.linewidth;We===void 0&&(We=1),ne.setLineWidth(We*pe()),G.isLineSegments?ht.setMode(I.LINES):G.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else G.isPoints?ht.setMode(I.POINTS):G.isSprite&&ht.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const We=G._multiDrawStarts,xt=G._multiDrawCounts,ot=G._multiDrawCount,$t=Le?R.get(Le).bytesPerElement:1,Ri=re.get($).currentProgram.getUniforms();for(let tn=0;tn<ot;tn++)Ri.setValue(I,"_gl_DrawID",tn),ht.render(We[tn]/$t,xt[tn])}else if(G.isInstancedMesh)ht.renderInstances(Ze,Tt,G.count);else if(K.isInstancedBufferGeometry){const We=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,xt=Math.min(K.instanceCount,We);ht.renderInstances(Ze,Tt,xt)}else ht.render(Ze,Tt)};function $e(w,H,K){w.transparent===!0&&w.side===an&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,it(w,H,K),w.side=Ti,w.needsUpdate=!0,it(w,H,K),w.side=an):it(w,H,K)}this.compile=function(w,H,K=null){K===null&&(K=w),p=Ie.get(K),p.init(H),_.push(p),K.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),w!==K&&w.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const $=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const xe=G.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){const Ne=xe[Pe];$e(Ne,K,G),$.add(Ne)}else $e(xe,K,G),$.add(xe)}),p=_.pop(),$},this.compileAsync=function(w,H,K=null){const $=this.compile(w,H,K);return new Promise(G=>{function xe(){if($.forEach(function(Pe){re.get(Pe).currentProgram.isReady()&&$.delete(Pe)}),$.size===0){G(w);return}setTimeout(xe,10)}j.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let st=null;function jt(w){st&&st(w)}function Kt(){lt.stop()}function Mt(){lt.start()}const lt=new $f;lt.setAnimationLoop(jt),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(w){st=w,_e.setAnimationLoop(w),w===null?lt.stop():lt.start()},_e.addEventListener("sessionstart",Kt),_e.addEventListener("sessionend",Mt),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(H),H=_e.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,H,C),p=Ie.get(w,_.length),p.init(H),_.push(p),ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ue.setFromProjectionMatrix(ie,ei,H.reversedDepth),Z=this.localClippingEnabled,ze=oe.init(this.clippingPlanes,Z),g=q.get(w,y.length),g.init(),y.push(g),_e.enabled===!0&&_e.isPresenting===!0){const xe=x.xr.getDepthSensingMesh();xe!==null&&fn(xe,H,-1/0,x.sortObjects)}fn(w,H,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(W,Y),de=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,de&&Re.addToRenderList(g,w),this.info.render.frame++,ze===!0&&oe.beginShadows();const K=p.state.shadowsArray;Se.render(K,w,H),ze===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,G=g.transmissive;if(p.setupLights(),H.isArrayCamera){const xe=H.cameras;if(G.length>0)for(let Pe=0,Ne=xe.length;Pe<Ne;Pe++){const Le=xe[Pe];he($,G,w,Le)}de&&Re.render(w);for(let Pe=0,Ne=xe.length;Pe<Ne;Pe++){const Le=xe[Pe];bn(g,w,Le,Le.viewport)}}else G.length>0&&he($,G,w,H),de&&Re.render(w),bn(g,w,H);C!==null&&A===0&&(ue.updateMultisampleRenderTarget(C),ue.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(x,w,H),Ee.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],ze===!0&&oe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function fn(w,H,K,$){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ue.intersectsSprite(w)){$&&le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);const Pe=k.update(w),Ne=w.material;Ne.visible&&g.push(w,Pe,Ne,K,le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ue.intersectsObject(w))){const Pe=k.update(w),Ne=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),le.copy(w.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),le.copy(Pe.boundingSphere.center)),le.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(Ne)){const Le=Pe.groups;for(let Xe=0,Ye=Le.length;Xe<Ye;Xe++){const Ge=Le[Xe],Ze=Ne[Ge.materialIndex];Ze&&Ze.visible&&g.push(w,Pe,Ze,K,le.z,Ge)}}else Ne.visible&&g.push(w,Pe,Ne,K,le.z,null)}}const xe=w.children;for(let Pe=0,Ne=xe.length;Pe<Ne;Pe++)fn(xe[Pe],H,K,$)}function bn(w,H,K,$){const G=w.opaque,xe=w.transmissive,Pe=w.transparent;p.setupLightsView(K),ze===!0&&oe.setGlobalState(x.clippingPlanes,K),$&&ne.viewport(P.copy($)),G.length>0&&Oe(G,H,K),xe.length>0&&Oe(xe,H,K),Pe.length>0&&Oe(Pe,H,K),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function he(w,H,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new pr(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ro:si,minFilter:Qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const xe=p.state.transmissionRenderTarget[$.id],Pe=$.viewport||P;xe.setSize(Pe.z*x.transmissionResolutionScale,Pe.w*x.transmissionResolutionScale);const Ne=x.getRenderTarget(),Le=x.getActiveCubeFace(),Xe=x.getActiveMipmapLevel();x.setRenderTarget(xe),x.getClearColor(X),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),de&&Re.render(K);const Ye=x.toneMapping;x.toneMapping=Gi;const Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ze===!0&&oe.setGlobalState(x.clippingPlanes,$),Oe(w,K,$),ue.updateMultisampleRenderTarget(xe),ue.updateRenderTargetMipmap(xe),j.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ft=0,Tt=H.length;ft<Tt;ft++){const _t=H[ft],ht=_t.object,We=_t.geometry,xt=_t.material,ot=_t.group;if(xt.side===an&&ht.layers.test($.layers)){const $t=xt.side;xt.side=gn,xt.needsUpdate=!0,je(ht,K,$,We,xt,ot),xt.side=$t,xt.needsUpdate=!0,Ze=!0}}Ze===!0&&(ue.updateMultisampleRenderTarget(xe),ue.updateRenderTargetMipmap(xe))}x.setRenderTarget(Ne,Le,Xe),x.setClearColor(X,L),Ge!==void 0&&($.viewport=Ge),x.toneMapping=Ye}function Oe(w,H,K){const $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,xe=w.length;G<xe;G++){const Pe=w[G],Ne=Pe.object,Le=Pe.geometry,Xe=Pe.group;let Ye=Pe.material;Ye.allowOverride===!0&&$!==null&&(Ye=$),Ne.layers.test(K.layers)&&je(Ne,H,K,Le,Ye,Xe)}}function je(w,H,K,$,G,xe){w.onBeforeRender(x,H,K,$,G,xe),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,H,K,$,w,xe),G.transparent===!0&&G.side===an&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,x.renderBufferDirect(K,H,$,G,w,xe),G.side=Ti,G.needsUpdate=!0,x.renderBufferDirect(K,H,$,G,w,xe),G.side=an):x.renderBufferDirect(K,H,$,G,w,xe),w.onAfterRender(x,H,K,$,G,xe)}function it(w,H,K){H.isScene!==!0&&(H=ce);const $=re.get(w),G=p.state.lights,xe=p.state.shadowsArray,Pe=G.state.version,Ne=V.getParameters(w,G.state,xe,H,K),Le=V.getProgramCacheKey(Ne);let Xe=$.programs;$.environment=w.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(w.isMeshStandardMaterial?Be:ke).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Xe===void 0&&(w.addEventListener("dispose",ae),Xe=new Map,$.programs=Xe);let Ye=Xe.get(Le);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===Pe)return Bt(w,Ne),Ye}else Ne.uniforms=V.getUniforms(w),w.onBeforeCompile(Ne,x),Ye=V.acquireProgram(Ne,Le),Xe.set(Le,Ye),$.uniforms=Ne.uniforms;const Ge=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=oe.uniform),Bt(w,Ne),$.needsLights=Et(w),$.lightsStateVersion=Pe,$.needsLights&&(Ge.ambientLightColor.value=G.state.ambient,Ge.lightProbe.value=G.state.probe,Ge.directionalLights.value=G.state.directional,Ge.directionalLightShadows.value=G.state.directionalShadow,Ge.spotLights.value=G.state.spot,Ge.spotLightShadows.value=G.state.spotShadow,Ge.rectAreaLights.value=G.state.rectArea,Ge.ltc_1.value=G.state.rectAreaLTC1,Ge.ltc_2.value=G.state.rectAreaLTC2,Ge.pointLights.value=G.state.point,Ge.pointLightShadows.value=G.state.pointShadow,Ge.hemisphereLights.value=G.state.hemi,Ge.directionalShadowMap.value=G.state.directionalShadowMap,Ge.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ge.spotShadowMap.value=G.state.spotShadowMap,Ge.spotLightMatrix.value=G.state.spotLightMatrix,Ge.spotLightMap.value=G.state.spotLightMap,Ge.pointShadowMap.value=G.state.pointShadowMap,Ge.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function Lt(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=qo.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Bt(w,H){const K=re.get(w);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function en(w,H,K,$,G){H.isScene!==!0&&(H=ce),ue.resetTextureUnits();const xe=H.fog,Pe=$.isMeshStandardMaterial?H.environment:null,Ne=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:un,Le=($.isMeshStandardMaterial?Be:ke).get($.envMap||Pe),Xe=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!K.morphAttributes.position,Ze=!!K.morphAttributes.normal,ft=!!K.morphAttributes.color;let Tt=Gi;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const _t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ht=_t!==void 0?_t.length:0,We=re.get($),xt=p.state.lights;if(ze===!0&&(Z===!0||w!==M)){const Nt=w===M&&$.id===b;oe.setState($,w,Nt)}let ot=!1;$.version===We.__version?(We.needsLights&&We.lightsStateVersion!==xt.state.version||We.outputColorSpace!==Ne||G.isBatchedMesh&&We.batching===!1||!G.isBatchedMesh&&We.batching===!0||G.isBatchedMesh&&We.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&We.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&We.instancing===!1||!G.isInstancedMesh&&We.instancing===!0||G.isSkinnedMesh&&We.skinning===!1||!G.isSkinnedMesh&&We.skinning===!0||G.isInstancedMesh&&We.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&We.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&We.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&We.instancingMorph===!1&&G.morphTexture!==null||We.envMap!==Le||$.fog===!0&&We.fog!==xe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==oe.numPlanes||We.numIntersection!==oe.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==Ye||We.morphTargets!==Ge||We.morphNormals!==Ze||We.morphColors!==ft||We.toneMapping!==Tt||We.morphTargetsCount!==ht)&&(ot=!0):(ot=!0,We.__version=$.version);let $t=We.currentProgram;ot===!0&&($t=it($,H,G));let Ri=!1,tn=!1,qi=!1;const St=$t.getUniforms(),dn=We.uniforms;if(ne.useProgram($t.program)&&(Ri=!0,tn=!0,qi=!0),$.id!==b&&(b=$.id,tn=!0),Ri||M!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(I,"projectionMatrix",w.projectionMatrix),St.setValue(I,"viewMatrix",w.matrixWorldInverse);const kt=St.map.cameraPosition;kt!==void 0&&kt.setValue(I,J.setFromMatrixPosition(w.matrixWorld)),Q.logarithmicDepthBuffer&&St.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&St.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,tn=!0,qi=!0)}if(G.isSkinnedMesh){St.setOptional(I,G,"bindMatrix"),St.setOptional(I,G,"bindMatrixInverse");const Nt=G.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),St.setValue(I,"boneTexture",Nt.boneTexture,ue))}G.isBatchedMesh&&(St.setOptional(I,G,"batchingTexture"),St.setValue(I,"batchingTexture",G._matricesTexture,ue),St.setOptional(I,G,"batchingIdTexture"),St.setValue(I,"batchingIdTexture",G._indirectTexture,ue),St.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&St.setValue(I,"batchingColorTexture",G._colorsTexture,ue));const nn=K.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&fe.update(G,K,$t),(tn||We.receiveShadow!==G.receiveShadow)&&(We.receiveShadow=G.receiveShadow,St.setValue(I,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(dn.envMap.value=Le,dn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(dn.envMapIntensity.value=H.environmentIntensity),tn&&(St.setValue(I,"toneMappingExposure",x.toneMappingExposure),We.needsLights&&mt(dn,qi),xe&&$.fog===!0&&se.refreshFogUniforms(dn,xe),se.refreshMaterialUniforms(dn,$,B,N,p.state.transmissionRenderTarget[w.id]),qo.upload(I,Lt(We),dn,ue)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(qo.upload(I,Lt(We),dn,ue),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&St.setValue(I,"center",G.center),St.setValue(I,"modelViewMatrix",G.modelViewMatrix),St.setValue(I,"normalMatrix",G.normalMatrix),St.setValue(I,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Nt=$.uniformsGroups;for(let kt=0,ci=Nt.length;kt<ci;kt++){const It=Nt[kt];He.update(It,$t),He.bind(It,$t)}}return $t}function mt(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Et(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,H,K){const $=re.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=H,re.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){const K=re.get(w);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};const Xn=I.createFramebuffer();this.setRenderTarget=function(w,H=0,K=0){C=w,T=H,A=K;let $=!0,G=null,xe=!1,Pe=!1;if(w){const Le=re.get(w);if(Le.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Le.__webglFramebuffer===void 0)ue.setupRenderTarget(w);else if(Le.__hasExternalTextures)ue.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ge=w.depthTexture;if(Le.__boundDepthTexture!==Ge){if(Ge!==null&&re.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(w)}}const Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Pe=!0);const Ye=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ye[H])?G=Ye[H][K]:G=Ye[H],xe=!0):w.samples>0&&ue.useMultisampledRTT(w)===!1?G=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[K]:G=Ye,P.copy(w.viewport),O.copy(w.scissor),z=w.scissorTest}else P.copy(ee).multiplyScalar(B).floor(),O.copy(Me).multiplyScalar(B).floor(),z=we;if(K!==0&&(G=Xn),ne.bindFramebuffer(I.FRAMEBUFFER,G)&&$&&ne.drawBuffers(w,G),ne.viewport(P),ne.scissor(O),ne.setScissorTest(z),xe){const Le=re.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,K)}else if(Pe){const Le=H;for(let Xe=0;Xe<w.textures.length;Xe++){const Ye=re.get(w.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,K,Le)}}else if(w!==null&&K!==0){const Le=re.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(w,H,K,$,G,xe,Pe,Ne=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe]),Le){ne.bindFramebuffer(I.FRAMEBUFFER,Le);try{const Xe=w.textures[Ne],Ye=Xe.format,Ge=Xe.type;if(!Q.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-$&&K>=0&&K<=w.height-G&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne),I.readPixels(H,K,$,G,be.convert(Ye),be.convert(Ge),xe))}finally{const Xe=C!==null?re.get(C).__webglFramebuffer:null;ne.bindFramebuffer(I.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(w,H,K,$,G,xe,Pe,Ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe]),Le)if(H>=0&&H<=w.width-$&&K>=0&&K<=w.height-G){ne.bindFramebuffer(I.FRAMEBUFFER,Le);const Xe=w.textures[Ne],Ye=Xe.format,Ge=Xe.type;if(!Q.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.bufferData(I.PIXEL_PACK_BUFFER,xe.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne),I.readPixels(H,K,$,G,be.convert(Ye),be.convert(Ge),0);const ft=C!==null?re.get(C).__webglFramebuffer:null;ne.bindFramebuffer(I.FRAMEBUFFER,ft);const Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ip(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xe),I.deleteBuffer(Ze),I.deleteSync(Tt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,K=0){const $=Math.pow(2,-K),G=Math.floor(w.image.width*$),xe=Math.floor(w.image.height*$),Pe=H!==null?H.x:0,Ne=H!==null?H.y:0;ue.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Pe,Ne,G,xe),ne.unbindTexture()};const Ln=I.createFramebuffer(),En=I.createFramebuffer();this.copyTextureToTexture=function(w,H,K=null,$=null,G=0,xe=null){xe===null&&(G!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=G,G=0):xe=0);let Pe,Ne,Le,Xe,Ye,Ge,Ze,ft,Tt;const _t=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(K!==null)Pe=K.max.x-K.min.x,Ne=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,Ye=K.min.y,Ge=K.isBox3?K.min.z:0;else{const nn=Math.pow(2,-G);Pe=Math.floor(_t.width*nn),Ne=Math.floor(_t.height*nn),w.isDataArrayTexture?Le=_t.depth:w.isData3DTexture?Le=Math.floor(_t.depth*nn):Le=1,Xe=0,Ye=0,Ge=0}$!==null?(Ze=$.x,ft=$.y,Tt=$.z):(Ze=0,ft=0,Tt=0);const ht=be.convert(H.format),We=be.convert(H.type);let xt;H.isData3DTexture?(ue.setTexture3D(H,0),xt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ue.setTexture2DArray(H,0),xt=I.TEXTURE_2D_ARRAY):(ue.setTexture2D(H,0),xt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const ot=I.getParameter(I.UNPACK_ROW_LENGTH),$t=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ri=I.getParameter(I.UNPACK_SKIP_PIXELS),tn=I.getParameter(I.UNPACK_SKIP_ROWS),qi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,_t.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ge);const St=w.isDataArrayTexture||w.isData3DTexture,dn=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){const nn=re.get(w),Nt=re.get(H),kt=re.get(nn.__renderTarget),ci=re.get(Nt.__renderTarget);ne.bindFramebuffer(I.READ_FRAMEBUFFER,kt.__webglFramebuffer),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let It=0;It<Le;It++)St&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,re.get(w).__webglTexture,G,Ge+It),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,re.get(H).__webglTexture,xe,Tt+It)),I.blitFramebuffer(Xe,Ye,Pe,Ne,Ze,ft,Pe,Ne,I.DEPTH_BUFFER_BIT,I.NEAREST);ne.bindFramebuffer(I.READ_FRAMEBUFFER,null),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||re.has(w)){const nn=re.get(w),Nt=re.get(H);ne.bindFramebuffer(I.READ_FRAMEBUFFER,Ln),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,En);for(let kt=0;kt<Le;kt++)St?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,G,Ge+kt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,G),dn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.__webglTexture,xe,Tt+kt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,xe),G!==0?I.blitFramebuffer(Xe,Ye,Pe,Ne,Ze,ft,Pe,Ne,I.COLOR_BUFFER_BIT,I.NEAREST):dn?I.copyTexSubImage3D(xt,xe,Ze,ft,Tt+kt,Xe,Ye,Pe,Ne):I.copyTexSubImage2D(xt,xe,Ze,ft,Xe,Ye,Pe,Ne);ne.bindFramebuffer(I.READ_FRAMEBUFFER,null),ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else dn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(xt,xe,Ze,ft,Tt,Pe,Ne,Le,ht,We,_t.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(xt,xe,Ze,ft,Tt,Pe,Ne,Le,ht,_t.data):I.texSubImage3D(xt,xe,Ze,ft,Tt,Pe,Ne,Le,ht,We,_t):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,xe,Ze,ft,Pe,Ne,ht,We,_t.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,xe,Ze,ft,_t.width,_t.height,ht,_t.data):I.texSubImage2D(I.TEXTURE_2D,xe,Ze,ft,Pe,Ne,ht,We,_t);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$t),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ri),I.pixelStorei(I.UNPACK_SKIP_ROWS,tn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qi),xe===0&&H.generateMipmaps&&I.generateMipmap(xt),ne.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ue.setTextureCube(w,0):w.isData3DTexture?ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ue.setTexture2DArray(w,0):ue.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,ne.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}function ya(){const i=[],e=[],t=new qe;function n(c,l,h,u,f=1){t.setHex(u).multiplyScalar(f),i.push(...c,...l,...h);for(let d=0;d<3;d++)e.push(t.r,t.g,t.b)}function r(c,l,h,u,f,d=1){n(c,l,h,f,d),n(c,h,u,f,d)}function s(c,l,h,u,f,d,m){const v=c-u*.5,g=v+u,p=l-f*.5,y=p+f,_=h+d*.5,x=_-d;r([v,p,_],[g,p,_],[g,y,_],[v,y,_],m),r([g,p,x],[v,p,x],[v,y,x],[g,y,x],m),r([v,y,_],[g,y,_],[g,y,x],[v,y,x],m),r([v,p,x],[g,p,x],[g,p,_],[v,p,_],m),r([g,p,_],[g,p,x],[g,y,x],[g,y,_],m),r([v,p,x],[v,p,_],[v,y,_],[v,y,x],m)}function o(c,l,h,u,f=h,d=6){const m=new U().fromArray(l).sub(new U().fromArray(c)).normalize(),v=new U(m.y,-m.x,0);v.length()<.001&&v.set(1,0,0),v.normalize();const g=m.clone().cross(v);function p(y,_,x){const E=x*Math.PI*2/d;return new U().fromArray(y).addScaledVector(v,Math.cos(E)*_).addScaledVector(g,Math.sin(E)*_).toArray()}for(let y=0;y<d;y++)r(p(c,h,y),p(c,h,y+1),p(l,f,y+1),p(l,f,y),u)}function a(){const c=new Ct;return c.setAttribute("position",new ut(i,3)),c.setAttribute("color",new ut(e,3)),c.computeVertexNormals(),c}return{tri:n,quad:r,box:s,pole:o,bake:a}}function Wl(){return new Hf({vertexColors:!0,side:an})}const{abs:Fs,min:i1,max:hl,sin:r1,floor:bh}=Math,ur=8.6,Zt=2.55,Yo=1.35,s1=["У-у-ху!","Йе-е-ей!"];function o1(i){const e=i.kicker;e&&(i.d>e.d+83||Kr(i.route,e.x,e.d,15)?i.kicker=null:e.walker&&(e.walker.d=e.d+20.2-.74*(i.age-e.born)));const t=bh(i.d/bt);if(t===i.siteRow||i.d-t*bt<184)return;i.siteRow=t;const n=bh((t+1)/3),r=Hn(479,n,i.seed);if(t!==0&&t!==n*3-(r()<.5?1:0))return;const s=t*bt+298+r()*5;if(s-i.d<45||i.nextGate-i.metres<188)return;const o=i.x+12*r1(i.travel);let a,c=1/0;for(const f of[0,-3.6,3.6,-6.8,6.8]){const d=o+f+r()*2.6-1.3;if([s-10,s+12,s+38].some(p=>Kr(i.route,d,p,27)))continue;const m=p=>Vt(d,s+p,i.seed,i.route),v=(m(11)-m(33))/22,g=Fs(v-.29)*4+Fs(m(11)+m(33)-2*m(22))*.17+Fs(f)*.034;g<c&&(c=g,a=d)}if(a===void 0)return;const l=1.55+r()*.24,h=r()<.5?1:-1,u=r()<.65?{x:a+h*4.36,d:s+20.2}:null;i.kicker={x:a,d:s,h:l,sign:h,walker:u,cheer:r()<.5?0:1,born:i.age,fired:0}}function Xl(i,e,t){return!!i&&((e-i.x)/22)**2+((t-i.d-10)/51)**2<1}function ql(i,e,t,n=!1){if(!i)return 0;const r=t-i.d;if(r<=-ur||r>=1.55)return 0;const s=hl(0,(Fs(e-i.x)-Zt)/Yo);if(s>=1)return 0;const o=r<=0?(1+r/ur)**2:n?1+2*r/ur:1-r/1.55;return i.h*o*(1-s)}function hr(i,e,t,n=!1){return Vt(e,t,i.seed,i.route)+ql(i.kicker,e,t,n)}function a1(i,e,t,n,r){const s=i.kicker;if(!s||s.fired||i.flight||i.onTrail||n<.55||e<5)return!1;const o=s.d-i.d,a=o/(e*n);if(o<0||a>r+5e-4&&!(i.launch&&o<ur*.65)||Fs(i.x-s.x)>Zt+.1)return!1;const c=19,l=Vt(i.x,i.d,i.seed,i.route),h=(Vt(i.x+t*c,i.d+n*c,i.seed,i.route)-l)/c,u=i1(7.25,2*s.h/ur*e)+.52+(i.launch?.17*i.launch:.72*i.charge);i.vy=h*e+u;const f=hr(i,i.x+t*e*a,s.d)-hr(i,i.x,i.d);return a<=r+5e-4?i.air=hl(0,f-i.vy*a+4.905*a**2+.002):i.vy=hl(i.vy,f/a+4.905*a+.3),i.planar=e,s.fired=i.age,!0}const{PI:sa,cos:Os,sin:Bi,abs:c1}=Math,Qs=16120319;function l1(i,e,t,n){function o(c,l){const h=c/21,u=2*sa*l/20,f=e.x+e.rx*(2*h-1),d=Bi(u)>.63?.083+.036*Os(c*.87):0,m=(e.h-.06)*(.59-.24*h)+.014*Bi(u*8+c*.3)+d;return[f,t(f,e.d)+.19+Bi(u)*m,-e.d+Os(u)*m]}for(let c=0;c<21;c++){for(let l=0;l<20;l++){const h=Bi(sa*(l+.5)*2/20)>.59;i.quad(o(c,l),o(c+1,l),o(c+1,l+1),o(c,l+1),h?Qs:l%3===0?4599329:6833971,.8+.32*n())}if(n()<.43){const l=o(c,1),h=[l[0]+.25+n()*.37,l[1]+n()*.24,l[2]+.3+n()*.66];i.pole(l,h,.073,4468776,.021),i.pole(h,[h[0]+.27,h[1]+.07,h[2]+.26],.019,3744277,.003),n()>.4&&i.pole(h,[h[0]+.26,h[1]+.16,h[2]-.16],.021,5647120,.006),i.pole(h,[h[0]+.5,h[1]-.08,h[2]+.18],.021,4993057,.003),i.pole([l[0],l[1]+.06,l[2]],h,.047,Qs,.025)}}for(const c of[0,21]){const l=o(c,0)[0],h=[l,t(l,e.d)+.19,-e.d];for(let u=0;u<20;u++)i.tri(h,o(c,u),o(c,u+1),12354642)}const a=o(0,0);for(let c=0;c<7;c++){const l=n()*6.28;i.pole(a,[a[0]-.22,a[1]+.55*c1(Bi(l)),a[2]+.72*Os(l)],.108,5849131,.02)}}function u1(i,e,t,n){let r;for(const[o,a]of[[-.48,1],[.32,.93],[.71,.69],[.85,.61],[1,.29],[1.04,0]]){const c=[];for(let l=0;l<12;l++){const h=l*sa*2/12,u=a*(.86+.21*n()),f=e.x+e.rx*u*Os(h),d=e.d+e.rz*u*Bi(h);c.push([f,t(f,d)+e.h*(o+.17*a*n()),-d])}if(r)for(let l=0;l<12;l++){const h=(l+1)%12,u=o>.74?Qs:5395810;i.tri(r[l],r[h],c[l],u,.7+.39*n()),i.tri(r[h],c[h],c[l],u,.81+.32*n())}r=c}}function h1(i,e,t,n){let r;const s=e.kind==="well"?36:84,o=e.kind==="creek",a=o?-.19:-1.84,c=Array.from({length:s},()=>n());for(const[l,h,u]of[[1.23,-.09,Qs],[1.12,.12,Qs],[.98,.14,14412538],[.95,-.04,7841238],[.91,a*.73,2639211],[.86,a,1583690],[0,a,o?1280934:859449]]){const f=[];for(let d=0;d<s;d++){const m=d*2*sa/s,v=l*(1+.061*(c[d]-.5)),g=e.x+e.rx*v*Os(m),p=e.d+e.rz*v*Bi(m),y=t(g,p)+h+.093*v*(c[d]-.5)+.058*v*Bi(8*m);f.push([g,y,-p])}if(r)for(let d=0;d<s;d++){const m=(d+1)%s;if(i.quad(r[d],r[m],f[m],f[d],u,.8+.26*n()),h===-.04&&n()>.62){const v=r[d];i.pole(v,[v[0],v[1]-.33*n()-.11,v[2]],.047,11263743,.002,4)}}r=f}if(o)for(let l=0;l<38;l++){const h=e.x+(n()-.5)*e.rx*1.25,u=e.d+(n()-.5)*.84,f=t(h,u)+a+.039;i.quad([h,f,-u],[h+.43,f,-u],[h+.28,f,-u+.044],[h+.06,f,-u+.044],8577258)}}function f1(i,e){const t=Wl(),n=new Map;let r,s,o,a,c,l=[];return h=>{const u=Math.floor(h.x/16),f=Math.floor(h.d/16);if(r===u&&s===f&&o===h.seed&&a===h.route&&c===h.kicker)return l;c=h.kicker,r=u,s=f,o=h.seed,a=h.route,l=Qh(u*16,f*16,h.seed,h.route).filter(m=>!Xl(c,m.x,m.d));const d=new Set;for(const m of l){if(Math.abs(m.x-h.x)>62||m.d<h.d-25||m.d>h.d+90||(d.add(m.seed),n.has(m.seed)))continue;const v=ya(),g=Hn(m.seed,87,h.seed);(m.kind==="log"?l1:m.kind==="rock"?u1:h1)(v,m,e,g);const y=new vt(v.bake(),t);y.castShadow=m.h>0,y.receiveShadow=!0,i.add(y),n.set(m.seed,y)}for(const[m,v]of n)d.has(m)||(v.removeFromParent(),v.geometry.dispose(),n.delete(m));return l}}function d1(i,e,t,n,r){const c=(l,h,u=0)=>[e+r*(l+.19*h),t+h,n+u+.08*h];for(let l=-4;l<4;l++){const h=(u,f)=>c(u*(f?.042:.048),f?.28-.004*u*u:-.08,.004*u*u+(f?0:.073));i.quad(h(l,!1),h(l+1,!1),h(l+1,!0),h(l,!0),16730898,1-.015*l*l),l%2===0&&i.pole(h(l,!1),h(l,!0),.008,16745508)}i.pole(c(0,.1,.036),c(0,.36),.042,1517111,.026),i.pole(c(0,.36),c(0,1.22),.021,11127001),i.pole(c(0,.79),c(0,1.13),.025,1517111);for(const l of[-1,1])i.pole(c(0,1.17),c(l*.106,1.36),.022,16730898);i.pole(c(-.116,1.36),c(.116,1.36),.032,1517111)}function p1(i,e,t){const n=ya(),r=Hn(51,Math.floor(i.d),t),s=(u,f,d=0)=>[i.x+u,e(i.x+u,i.d+f)+ql(i,i.x+u,i.d+f)+d,-i.d-f],o=[-Zt-Yo,-Zt-.94,-Zt-.53,-Zt-.13];for(let u=0;u<=24;u++)o.push(Zt*(u/12-1));o.push(Zt+.13,Zt+.53,Zt+.94,Zt+Yo);const a=Array.from({length:28},(u,f)=>ur*(f/27-1)).concat([.19,.47,.77,1.1,1.55]),c=a.map(u=>o.map(f=>{const d=Math.abs(f)>Zt||u>0,m=u===1.55||Math.abs(f)>=Zt+Yo||u<=-ur+.001;return s(f,u,m?-.06:d?.012+.093*(r()-.5):.009)}));for(let u=1;u<a.length;u++)for(let f=1;f<o.length;f++){const d=f<=4||f>28||a[u]>0,m=d?12705531:15923711,v=d?.82+.17*r():.975+.025*r();n.quad(c[u-1][f-1],c[u-1][f],c[u][f],c[u][f-1],m,v)}for(let u=0;u<42;u++){const f=(u/21-1)*Zt,d=f+Zt/21;n.quad(s(f,-.25-.09*r(),.023),s(d,-.28,.023),s(d,0,.023),s(f,0,.023),1673949,.77+.38*r())}for(const u of[-1,1]){for(let d=0;d<25;d++){const m=-.31*(d+1),v=u*(Zt-.15);n.quad(s(v,m,.023),s(v+u*.115,m,.023),s(v+u*.115,m+.31,.023),s(v,m+.31,.023),5811179,.85+.3*r());const g=p=>u*(.54+.017*p*p+.09*Math.sin(p*.64+u));for(const[p,y,_]of[[.024,.095,12836591],[0,.024,10009820]])n.quad(s(g(m)+p,m,.018),s(g(m)+y,m,.018),s(g(m+.31)+y,m+.31,.018),s(g(m+.31)+p,m+.31,.018),_)}const f=(d,m=0)=>s(u*(Zt-.04+m+.12*d),-.12,d+.08*d);n.pole(f(-.07),f(1.02),.018,1980245,.013),n.pole(f(.52),f(.67),.02,16741929),n.quad(f(.75),f(.98),f(1.02,.16),f(.77,.15),16732958),n.tri(f(1.02,.16),f(.84,.47),f(.77,.15),16738075)}const l=i.x-i.sign*4.18,h=i.d-2.23;return d1(n,l,e(l,h),-h,-i.sign),n.bake()}function m1(i,e,t){const n=Wl();n.onBeforeCompile=o=>{o.uniforms.grain={value:t},o.vertexShader=`varying vec2 faceUV;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
faceUV=position.xz;`),o.fragmentShader=`varying vec2 faceUV; uniform sampler2D grain;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 packedSnow=texture2D(grain,faceUV*.47).rg-.5;
      outgoingLight*=1.+.21*packedSnow.r+.17*packedSnow.g;
      #include <opaque_fragment>`)};let r,s;return o=>{r!==o.kicker&&(s&&(s.removeFromParent(),s.geometry.dispose(),s=null),r=o.kicker,r&&(s=new vt(p1(r,e,o.seed),n),s.castShadow=s.receiveShadow=!0,i.add(s))),s&&(s.visible=r.d>o.d-8)}}const{atan:Eh,exp:g1,max:oa,min:Bs,tanh:v1}=Math,aa=i=>{const e=oa(0,Bs(1,i));return e*e*(3-2*e)};function Yl(){return{flex:0,velocity:0,pitch:0,impact:0,recovery:0,cushion:0,turn:0,rate:0,tap:0,until:0,yaw:0}}function _1(i,e,t,n,r,s,o,a){const c=i.stance;let l=0,h=0;if(!i.flight){const u=1.65+Bs(1.47,i.speed*.084),f=Vt(i.x+t*u,i.d+n*u,i.seed,i.route),d=Vt(i.x-t*u,i.d-n*u,i.seed,i.route),m=(f-d)/(2*u),v=(s-o)/1.7,g=r-a-(f+d)*.5,p=r-(s+o)*.5,y=aa(i.speed/11),_=.87*g-.24*p+.82*(v-m);l=y*(_>0?.12:.071)*v1(_/(_>0?.145:.11)),h=Eh(v)-Eh(.55*m-.45*Wi*n)}if(c.velocity+=e*(324*(l-c.flex)-32*c.velocity),c.flex+=e*c.velocity,c.pitch+=(oa(-.39,Bs(.39,h))-c.pitch)*(1-g1(-16*e)),c.impact){c.recovery+=e;const u=Bs(1,c.recovery/.13);c.cushion=c.impact*u*(2-u)*(1-aa((c.recovery-.13)/.29)),c.cushion||(c.impact=0)}}function x1(){const i=["x","d","air","flight","vy","heading","travel","speed","edge","turnRate","charge","skid"],e=["flex","velocity","pitch","yaw","cushion"],t={stance:{}},n={stance:{}};function r(o){for(const a of i)t[a]=o[a];for(const a of e)t.stance[a]=o.stance[a]}function s(o,a){for(const c of i)n[c]=t[c]+a*(o[c]-t[c]);for(const c of e)n.stance[c]=t.stance[c]+a*(o.stance[c]-t.stance[c]);return n}return{remember:r,sample:s}}function y1(i,e,t,n){const r=i.stance;if(!i.flight){r.turn=r.rate=r.tap=r.until=r.yaw=0;return}const s=e||(i.flight<r.until?r.tap:0),o=s?17:15,a=oa(-1,Bs(1,s-r.turn));r.rate+=t*(o*o*a-2*o*r.rate),r.turn+=t*r.rate;const c=oa(0,-i.vy-n*i.planar),l=aa(i.flight/.14)*aa(i.air/(.23+.24*c));r.yaw=.61*r.turn*l}const{min:M1,max:S1,abs:b1,cos:td,sin:fl,PI:ks,floor:zs}=Math,Fn=16251903,yn=3292497,kr=9149361,ca=1526662,eo=16732695,ni=60;function nd(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));const r=new va(n);return r.colorSpace=Ht,r.anisotropy=4,r}function E1(){const i=nd(128,128,e=>{e.fillStyle="#ff331e2b",e.fillRect(0,0,128,128),e.strokeStyle="#fe2710",e.lineWidth=3;for(let t=0;t<=128;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t,128),e.moveTo(0,t),e.lineTo(128,t),e.stroke();e.fillStyle="#f22119",e.fillRect(0,0,128,9),e.fillRect(0,122,128,6)});return i.wrapS=ri,new ti({map:i,transparent:!0,side:an,depthWrite:!1,forceSinglePass:!0})}function T1(i){const e={};function t(s,o,a,c){if(!e[s]){const l=nd(o,a,c);e[s]=new ti({map:l}),e[s].onBeforeCompile=i}return e[s]}function n(s,o,a){return t(s,640,144,c=>{c.fillStyle="#fff",c.fillRect(0,0,640,144),c.fillStyle=a,c.fillRect(6,6,628,132),c.fillStyle="white",c.font='900 62px "Onest Variable", sans-serif',c.textBaseline="middle",c.textAlign="center",c.fillText(o,320,75,582)})}function r(s){return t("disc"+s,256,256,o=>{o.fillStyle="#103772",o.fillRect(0,0,256,256);const a=o.createLinearGradient(0,0,140,256);a.addColorStop(0,"#227ed9"),a.addColorStop(1,"#0648a0"),o.fillStyle=a,o.beginPath(),o.arc(128,128,125,0,2*ks),o.fill(),o.fillStyle="#fff",s?(o.save(),o.translate(128,128),o.scale(s,1),o.rotate(-ks/4),o.fill(new Path2D("M-88 -19 H21 L-12 -53 L15 -80 L94 0 L15 80 L-12 53 L21 19 H-88 Z")),o.restore()):(o.textAlign="center",o.font='850 201px "Onest Variable", sans-serif',o.fillText(gl,128,196,190));for(const c of[15,241])o.fillStyle="#a5bfda",o.beginPath(),o.arc(128,c,3.5,0,2*ks),o.fill()})}return{label:n,marker:r}}function Th(i,e,t,n,r,s,o){const a=new Ks(s,s,.045,40).rotateX(ks/2),{position:c,normal:l,uv:h}=a.attributes;for(let f=0;f<c.count;f++)l.getZ(f)>.9?h.setXY(f,.5+.5*c.getX(f)/s,.5+.5*c.getY(f)/s):h.setXY(f,0,0);const u=new vt(a,e);u.rotation.y=o,u.position.set(t+.1*fl(o),n,-r+.1*td(o)),i.add(u)}function jo(i,e,t,n,r,s,o=0){const a=new vt(new gr(s,s*.225),e);a.position.set(t,n,-r),a.rotation.y=o,i.add(a)}function w1(i,e,t,n,r,s,o,a){const c=[],l=[],h=[],u=(d,m)=>vn(i,m)+d*(Yr+.5);for(const d of[-1,1])for(let m=t;m<n;m+=3){if(m<33||m>yt-12||(m+(d>0?36:0))%90>=57)continue;const v=u(d,m),g=u(d,m+3),p=i.d+m,y=e(v,p),_=e(g,p+3),x=c.length/3;c.push(v,y+.11,-p,g,_+.11,-p-3,g,_+1.24,-p-3,v,y+1.24,-p),l.push(x,x+1,x+2,x,x+2,x+3),h.push(0,0,3,0,3,1,0,1),s.pole([v,y-.05,-p],[v+.09*d,y+1.46,-p],.04,eo),(m+(d>0?36:0))%90===54&&s.pole([g,_-.05,-p-3],[g,_+1.46,-p-3],.04,eo)}if(c.length){const d=new Ct;d.setAttribute("position",new ut(c,3)),d.setAttribute("uv",new ut(h,2)),d.setIndex(l),r.add(new vt(d,o))}const f=t/ni;for(const d of[-1,1]){const m=t+12;if(m>yt-20||f>0&&f%2!==0)continue;const v=f===0?i.x+d*6:u(d,m),g=i.d+m,p=e(v,g);if(f===0?d===i.sign:f%6!==2){const _=f===0?-d*.27:Math.atan2(vn(i,m-36)-v,36),x=p+(f===0?2.9:2.28);s.pole([v,p-.15,-g],[v,x+.41,-g],.069,13145179,.054,8),Th(r,a.marker(0),v,x,g,f===0?.68:.59,_),f===0&&Th(r,a.marker(d),v,x-1.23,g,.54,_);continue}const y=f===0?a.label("woods","ПРЯМО  •  ЛЕС","#106456"):a.label("join","СЛИЯНИЕ ТРАСС","#cd3b1a");s.pole([v,p-.15,-g],[v,p+2.7,-g],.065,kr),s.box(v,p+.58,-g,.31,1.3,.31,ca),jo(r,y,v,p+2.55,g,3.8,-d*.22)}}function A1(){const i=ya();i.pole([0,5.1,0],[0,2.1,0],.065,yn),i.box(0,5.1,0,.24,.14,.56,yn),i.box(0,2.1,0,2.6,.096,.096,kr);for(const e of[-1,1])i.pole([e*1.25,2.1,0],[e*1.25,.04,0],.052,kr),i.pole([e*1.25,.04,0],[e*1.25,.04,.45],.055,yn);i.box(0,.01,.15,2.56,.16,.73,yn),i.box(0,.43,-.14,2.58,.78,.13,ca),i.box(0,.51,.55,2.6,.077,.085,kr),i.box(0,.84,-.14,2.59,.083,.15,Fn);for(let e=-1;e<2;e++)i.box(e*.81,.095,.15,.77,.07,.6,3492968),i.pole([e*.81,.5,.55],[e*.81,-.65,.69],.033,kr),i.box(e*.81,-.65,.69,.65,.063,.071,yn);return i.bake()}function R1(i,e,t,n){function r(u){const f=vn(i,u)-i.sign*23.2,d=i.d+u;return[f,e(f,d)+11.4,-d]}const s=r(t),o=r(t+ni),[a,c,l]=s;n.pole([a,c-12,l],s,.37,kr,.23,10),n.box(a,c-10.63,l,1.2,2.38,1.2,eo),n.box(a,c-.51,l,5.42,.4,.48,yn),n.box(a,c-.27,l,5.53,.1,.56,Fn);for(const u of[-1,1]){n.pole([a,c-2.8,l],[a+u*1.96,c-.5,l],.086,yn);for(let f=-1;f<=1;f++)n.pole([a+u*2-.21,c-.18,l+f*.43],[a+u*2+.21,c-.18,l+f*.43],.2,yn,.2,9)}function h(u,f){return[a+f*2+u*(o[0]-a),c+u*(o[1]-c)-5.9*u*(1-u),l-u*ni]}for(const u of[-1,1])for(let f=0;f<10;f++)n.pole(h(f/10,u),h((f+1)/10,u),.034,yn,.034,4);return{cable:h,angle:Math.atan2(a-o[0],ni)}}function oc(i,e,t,n,r,s,o,a,c){const l=r*.79,h=n+l/2,u=t+s+r*.24;i.box(e,t+s/2-1.6,n,r,s+3.2,l,o),i.box(e,t+1,n,r+.14,2.5,l+.15,yn),i.box(e,t+.9,h+.47,1.9,3.2,.35,4469551),i.box(e,t+.81,h+.66,1.45,3.1,.09,1385274),i.box(e,t+1.6,h+.75,1.1,1.09,.04,16763766),i.box(e,t+2.7,h+1.08,3.18,.25,2.35,a),i.box(e,t+2.88,h+1.08,3.26,.15,2.4,Fn);for(const d of[-1,1])i.box(e+d*1.35,t+.65,h+2,.16,4.14,.16,a);i.box(e,t+s-.23,n,r+.28,.5,l+.38,a),i.tri([e-r/2,t+s-.1,h],[e+r/2,t+s-.1,h],[e,u,h],a);for(const d of[-1,1]){const m=e+d*(r/2+.63);i.quad([m,t+s-.3,h+.8],[e,u,h+.8],[e,u,n-l/2-.8],[m,t+s-.3,n-l/2-.8],Fn),i.pole([m,t+s-.3,h+.8],[e,u,h+.8],.18,a,.18,4),i.box(e+d*(r/2-.12),t+s/2,h+.07,.28,s,.28,a);for(let v=1;v<s-1.6;v+=2.66){const g=zs(l/3);for(let p=0;p<g;p++){const y=e+d*r/2,_=n+(p+.5-.5*g)*l/g;i.box(y,t+v+.34,_,.32,1.66,1.7,a),i.box(y+d*.15,t+v+.34,_,.09,1.41,1.42,2440536),i.box(y+d*.24,t+v-.48,_,.37,.09,1.78,Fn)}}}i.box(e+r*.29,u-.38,n-.4,1.03,3,.77,7421748),i.box(e+r*.29,u+1.12,n-.4,1.23,.23,.91,Fn);const f=zs(r/2.5);for(let d=0;d<s-1.8;d+=2.66){for(let m=0;m<f;m++){const v=e+(m+.5-f/2)*r/f,g=t+d+1.34,p=(c+m+zs(d))%3===0?16761456:2572640;i.box(v,g,h+.12,1.63,1.65,.15,a),i.box(v,g,h+.21,1.37,1.34,.045,p),i.box(v,g,h+.25,.085,1.43,.052,15129807),i.box(v,g+.37,h+.26,1.38,.074,.051,6572345),i.box(v,g-.8,h+.22,1.76,.12,.43,Fn)}if(d>0&&c%2===0){i.box(e,t+d+.19,h+.49,r*.96,.14,1.05,Fn),i.box(e,t+d+.64,h+1,r*.96,.096,.08,a);for(let m=0;m<r;m++)i.box(e+m-r*.45,t+d+.41,h+1,.057,.56,.05,a)}}}function C1(i,e,t,n,r){const s=vn(i,yt),o=i.d+yt;e(s,o);const a=[13195060,13942433,10372138,14992006,7424054];for(let m=0;m<3;m++)for(let v=-3;v<=3;v++){if(m===0&&v===-i.sign)continue;const g=s+v*18+m%2*8,p=o+40+m*18+5*fl(v*8+m),y=v+3+m*8;oc(n,g,e(g,p),-p,12+3*fl(v*13+2*m),8+m*6+3*td(v*4+m),a[y%5],y%2?5583401:2703181,y)}for(const m of[-1,1]){const v=s+m*6,g=e(v,o+22);n.box(v,g+3.46,-o-22,.74,7.2,.72,yn),n.box(v,g+1,-o-22,1.04,2.45,1.06,eo);const p=s+m*39;oc(n,p,e(p,o+8),-o-8,12,8,13199921,4532776,4)}const c=e(s,o+22);n.box(s,c+6.6,-o-22,13.15,2.48,.65,ca),n.box(s,c+7.92,-o-22,13.42,.19,.84,Fn),jo(t,r("finish","Ш Е Р Е Г Е Ш","#0b407b"),s,c+6.62,o+21.6,10.6);const l=o+25,h=e(s,l);oc(n,s,h,-l-3.95,10,5.6,13199921,4534578,3),jo(t,r("rental","ПРОКАТ","#096151"),s,h+4.14,l-.5,7.8);const u=vn(i,ni*24)-i.sign*23.2,f=i.d+ni*24,d=e(u,f);n.box(u,d+5.4,-f,6.6,12,8.4,yn),n.box(u,d+10.65,-f,11.4,3.37,13.6,12924962),n.box(u,d+12.46,-f,11.65,.35,13.9,Fn),n.box(u,d+8.77,-f,10.13,.97,12.2,2443623),jo(t,r("lift","ПОДЪЁМНИК","#bc321e"),u,d+10.8,f-6.84,8.3);for(let m=-18;m<18;m++){const v=c+9.4+.008*m*m;n.pole([s+m,v,-o-20],[s+m+1,c+9.4+.008*(m+1)**2,-o-20],.021,yn,.021,3),n.tri([s+m,v,-o-20],[s+m+.72,v,-o-20],[s+m+.41,v-.72,-o-20],[eo,Fn,ca][(m+18)%3])}}function P1(i,e){const t=Wl(),n=E1(),r=new ma(A1(),t,48);r.frustumCulled=!1,r.count=0,i.add(r);const s=new Map,o=new Ke;let a;const c={value:new U};for(const h of[t,n])h.onBeforeCompile=u=>{u.uniforms.boardAt=c,u.vertexShader=`varying vec3 vEquipment;
`+u.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vEquipment=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz+cameraPosition;
    `),u.fragmentShader=`varying vec3 vEquipment; uniform vec3 boardAt;
`+u.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      vec2 rel=vEquipment.xz-boardAt.xz, lens=cameraPosition.xz-boardAt.xz;
      float behind=dot(rel,normalize(lens));
      float side=length(rel-behind*normalize(lens));
      if(behind>0. && side<1.6 && behind<length(lens)+.5)discard;
    `),h===t&&(u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float dWall=length(vEquipment-cameraPosition);
        vec2 planks=vec2(dot(vEquipment.xz,vec2(.31,.43)),vEquipment.y*4.);
        float board=floor(planks.y);
        float noise=fract(sin(dot(vec2(board,floor(planks.x)),vec2(23.37,16.664)))*1029.59);
        float tint=1.-.19*smoothstep(.83,1.,fract(planks.y))+.09*(noise-.5);
        float wood=step(diffuseColor.b*1.28,diffuseColor.r);
        diffuseColor.rgb*=mix(1.,tint,wood*(1.-smoothstep(24.,85.,dWall)));
      `).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,vec3(.39,.55,.81),.69*smoothstep(20.,175.,length(vEquipment-cameraPosition)));
        #include <opaque_fragment>
      `))};const l=T1(n.onBeforeCompile);return h=>{const u=h.route,f=u?h.d-u.d:-500,d=u&&b1(vn(u,f)-h.x)<164;c.value.set(h.x,0,-h.d);const m=d?S1(0,zs((f-46)/ni)):1,v=d?M1(23,zs((f+190)/ni)):0;for(const[p,y]of s)u===a&&p>=m&&p<=v||(y.group.removeFromParent(),y.group.traverse(_=>_.geometry?.dispose()),s.delete(p));a=u;let g=0;for(let p=m;p<=v;p++){const y=p*ni;if(!s.has(p)){const x=ya(),E=new Mn;w1(u,e,y,y+ni,E,x,n,l);const T=R1(u,e,y,x);p===23&&C1(u,e,E,x,l.label);const A=new vt(x.bake(),t);A.castShadow=A.receiveShadow=!0,E.add(A),i.add(E),s.set(p,{group:E,lift:T})}const{lift:_}=s.get(p);for(const x of[-1,1])for(let E=0;E<3;E++){const T=(E+1+h.age*x*.17%1)%3/3,[A,C,b]=_.cable(T,x);o.makeRotationY(_.angle+(x>0?ks:0)).setPosition(A,C-5.1,b),r.setMatrixAt(g++,o)}}r.count=g,r.visible=!!g,g&&(r.instanceMatrix.needsUpdate=!0)}}function L1(i,e){const t=new Float32Array(4770);for(let a=0;a<t.length;a++)t[a]=Math.random();const n=new Ct;n.setAttribute("position",new Yt(t,3));const r={value:0},s={value:1},o=new Af(n,new Sn({uniforms:{time:r,scale:s,weather:e},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time,scale;
      uniform vec3 weather;
      varying float strength;
      void main(){
        vec3 size=vec3(28.,16.,28.);
        vec3 breeze=vec3(.8*time+.46*sin(time*1.7+position.z*65.),-time*(1.15+position.x*1.5),-.7*time);
        vec3 rel=mod(position*size+breeze-cameraPosition,size)-.5*size;
        vec4 mv=viewMatrix*vec4(cameraPosition+rel,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(scale*(.013+.019*position.y)/max(1.,-mv.z),1.,8.);
        strength=weather.z*smoothstep(.4,2.1,-mv.z)*(1.-smoothstep(.6,.99,length(rel/size)*2.));
      }
    `,fragmentShader:`
      varying float strength;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.98,1.,1.,strength*(1.-smoothstep(.14,.49,r)));
      }
    `}));return o.frustumCulled=!1,i.add(o),(a,c)=>{const l=Pt.smoothstep(a.d,1e3,1230),h=(a.d-1080)*.009+a.seed%19*.093,u=l*Pt.smoothstep(Math.sin(h),-.45,.85),f=l*Pt.smoothstep(-Math.sin(h),.05,.73),d=u*Pt.smoothstep(Math.sin(h-.73),-.45,.54);e.value.set(u*.83,f,d),r.value=c,s.value=innerHeight*Math.min(2,devicePixelRatio),o.visible=d>.01}}function I1(i){const e=new Map,t=new Map,n=i.clone();return id(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function id(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)id(i.children[n],e.children[n],t)}function wh(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Ct;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in s){const u=Ah(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const m=Ah(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Ah(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Yt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){const v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function Rh(i,e){if(e===sp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===rl||e===ff){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===rl)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class D1 extends cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new B1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new $1(t)}),this.register(function(t){return new H1(t)}),this.register(function(t){return new V1(t)}),this.register(function(t){return new G1(t)}),this.register(function(t){return new W1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new X1(t)}),this.register(function(t){return new z1(t)}),this.register(function(t){return new Y1(t)}),this.register(function(t){return new q1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new Z1(t)}),this.register(function(t){return new J1(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ns.extractUrlBase(e);o=Ns.resolveURL(l,this.path)}else o=Ns.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Xf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rd){try{o[rt.KHR_BINARY_GLTF]=new Q1(e)}catch(u){r&&r(u);return}s=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new fy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new F1;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ey(s,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new ty;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new ny;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function U1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class N1{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],un);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Yf(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new a0(h),l.distance=u;break;case"spot":l=new s0(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Kn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class F1{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return ti}extendParams(e,t,n){const r=[];e.color=new qe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ht))}return Promise.all(r)}}class O1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class B1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(a,a)}return Promise.all(s)}}class k1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class z1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class H1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ht)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class V1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class G1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],un),Promise.all(s)}}class W1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class X1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ht)),Promise.all(s)}}class q1{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Y1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class j1{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class K1{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class $1{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Z1{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=r.byteOffset||0,l=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}}class J1{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const l of r.primitives)if(l.mode!==An.TRIANGLES&&l.mode!==An.TRIANGLE_STRIP&&l.mode!==An.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const m of u){const v=new Ke,g=new U,p=new Ut,y=new U(1,1,1),_=new ma(m.geometry,m.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,v.compose(g,p,y));for(const x in c)if(x==="_COLOR_0"){const E=c[x];_.instanceColor=new ol(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);At.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const rd="glTF",xs=12,Ch={JSON:1313821514,BIN:5130562};class Q1{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,xs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-xs,s=new DataView(e,xs);let o=0;for(;o<r;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===Ch.JSON){const l=new Uint8Array(e,xs+o,a);this.content=n.decode(l)}else if(c===Ch.BIN){const l=xs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ey{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=dl[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=dl[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Wr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(const m in d.attributes){const v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},a,l,un,f)})})}}class ty{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ny{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class sd extends so{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=r-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,y=1-g,_=p-f+u;for(let x=0;x!==a;x++){const E=o[v+x+a],T=o[v+x+c]*h,A=o[m+x+a],C=o[m+x]*h;s[x]=y*E+_*T+g*A+p*C}return s}}const iy=new Ut;class ry extends sd{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return iy.fromArray(s).normalize().toArray(s),s}}const An={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ph={9728:ln,9729:cn,9984:rf,9985:Ho,9986:bs,9987:Qn},Lh={33071:ki,33648:fr,10497:ri},ac={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sy={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},cc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),i.DefaultMaterial}function Qi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Kn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ay(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(r){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function cy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ly(i){let e;const t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lc(t.attributes):e=i.indices+":"+lc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+lc(i.targets[n]);return e}function lc(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const hy=new Ke;class fy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new U1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new qf(this.options.manager):this.textureLoader=new l0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Qi(s,a,r),Kn(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(Ns.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=ac[r.type],a=Wr[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Yt(l,o,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=ac[r.type],l=Wr[r.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0;let v,g;if(d&&d!==u){const p=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count;let _=t.cache.get(y);_||(v=new l(a,p*d,r.count*d/h),_=new Il(v,d/h),t.cache.add(y,_)),g=new wi(_,c,f%d/h,m)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),g=new Yt(v,c,m);if(r.sparse!==void 0){const p=ac.SCALAR,y=Wr[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,E=new y(o[1],_,r.sparse.count*p),T=new l(o[2],x,r.sparse.count*c);a!==null&&(g=new Yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=E.length;A<C;A++){const b=E[A];if(g.setX(b,T[A*c]),c>=2&&g.setY(b,T[A*c+1]),c>=3&&g.setZ(b,T[A*c+2]),c>=4&&g.setW(b,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=Ph[f.magFilter]||cn,h.minFilter=Ph[f.minFilter]||Qn,h.wrapS=Lh[f.wrapS]||ri,h.wrapT=Lh[f.wrapT]||ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ln&&h.minFilter!==cn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=r.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){const g=new Gt(v);g.needsUpdate=!0,f(g)}),t.load(Ns.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Kn(u,o),u.userData.mimeType=o.mimeType||uy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new wf,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Tf,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Jn}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){const u=r[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],un),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ht)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=an);const h=s.alphaMode||cc.OPAQUE;if(h===cc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===cc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ti&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ae(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==ti&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ti){const u=s.emissiveFactor;a.emissive=new qe().setRGB(u[0],u[1],u[2],un)}return s.emissiveTexture!==void 0&&o!==ti&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ht)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Kn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Qi(r,u,s),u})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ih(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=ly(l),u=r[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=Ih(new Ct,l,t),r[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?oy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const v=h[d],g=o[d];let p;const y=l[d];if(g.mode===An.TRIANGLES||g.mode===An.TRIANGLE_STRIP||g.mode===An.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new rm(v,y):new vt(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===An.TRIANGLE_STRIP?p.geometry=Rh(p.geometry,ff):g.mode===An.TRIANGLE_FAN&&(p.geometry=Rh(p.geometry,rl));else if(g.mode===An.LINES)p=new um(v,y);else if(g.mode===An.LINE_STRIP)p=new Ul(v,y);else if(g.mode===An.LINE_LOOP)p=new hm(v,y);else if(g.mode===An.POINTS)p=new Af(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&cy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Kn(p,s),g.extensions&&Qi(r,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Qi(r,u[0],s),u[0];const f=new Mn;s.extensions&&Qi(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Pt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new zl(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Ke;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Dl(a,c)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){const d=r.channels[u],m=r.samplers[d.sampler],v=d.target,g=v.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,y=r.parameters!==void 0?r.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let _=0,x=f.length;_<x;_++){const E=f[_],T=d[_],A=m[_],C=v[_],b=g[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const M=n._createAnimationTracks(E,T,A,C,b);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}const y=new $m(s,void 0,p);return Kn(y,r),y})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,hy)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Ef:l.length>1?h=new Mn:l.length===1?h=l[0]:h=new At,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Kn(h,s),s.extensions&&Qi(n,h,s),s.matrix!==void 0){const u=new Ke;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new Mn;n.name&&(s.name=r.createUniqueName(n.name)),Kn(s,n),n.extensions&&Qi(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of r.associations)(f instanceof Vn||f instanceof Gt)&&u.set(f,d);return h.traverse(f=>{const d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],a=e.name?e.name:e.uuid,c=[];Ni[s.path]===Ni.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Ni[s.path]){case Ni.weights:l=ns;break;case Ni.rotation:l=is;break;case Ni.translation:case Ni.scale:l=rs;break;default:n.itemSize===1?l=ns:l=rs;break}const h=r.interpolation!==void 0?sy[r.interpolation]:qs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const m=new l(c[f]+"."+Ni[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=pl(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof is?ry:sd;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function dy(i,e,t){const n=e.attributes,r=new Ai;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const h=pl(Wr[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new U,c=new U;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const v=pl(Wr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;const o=new Gn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Ih(i,e,t){const n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=dl[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return ct.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Kn(i,e),dy(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?ay(i,e.targets,t):i})}const{sin:pn,abs:ws}=Math,{damp:Nn,lerp:Bo,clamp:Yn,smoothstep:Dr}=Pt;function Dh(i,e,t){const n=t>0?"L":"R",r={ankle:new U,rotation:new Ut,pole:0},s=e(i,t,!1,r),o=new hn,a=new U,c=i["Thigh"+n],l=.97*(i["Shin"+n].position.length()+i["Foot"+n].position.length());function h(u,f,d,m,v,g){const p=t*f<0,y=f*(p?.95:1);r.rotation.setFromEuler(o.set(g,0,y,"ZXY")),r.ankle.set(0,.104,0).applyQuaternion(r.rotation),r.ankle.x+=t*m,r.ankle.y+=.047*ws(pn(y))*(1-v),r.ankle.z-=t*d,r.pole=.021*t-.38*f,a.copy(c.position).applyQuaternion(u.quaternion).add(u.position).sub(r.ankle);const _=Math.sqrt(Math.max(0,l*l-a.x**2-a.z**2));u.position.y-=Math.max(0,a.y-_)}return{place:h,solve:s}}function py(i,e,t){const{Board:n,Hips:r,Spine:s,Chest:o,Head:a}=i,c=Dh(i,e,1),l=Dh(i,e,-1),h=[1,-1].map(b=>{const M=b>0?"L":"R";return{side:b,shoulder:i["Shoulder"+M],hand:i["Hand"+M],arm:t(i,M,12+b)}}),u=new Ut,f=new Ut,d=new hn;let m=0,v=0,g=0,p=0,y=0,_=1,x=1,E=0,T=0,A=0,C=0;return function({time:M=0,dt:P=0,start:O=0,speed:z=0,edge:X=0,turn:L=0,charge:D=0,skid:N=0,cant:B=0,slopePitch:W=0,stance:Y,airborne:ee=0,tuck:Me=0,descent:we=0,fall:Ue=0,side:ze=1,idle:Z=!1}){const ie=M,J=Dr(Ue,0,.81),le=pn(Math.PI*Ue);_=Z?1:Math.min(Nn(_,0,7.5,P),1-Dr(z,7,12));const ce=(1-_)*(1-J)*Dr(z,1,7),de=ce*(1-ee),pe=(Y?.yaw||0)*ce,I=(Y?.cushion||0)*de,te=(Y?.flex||0)*de,j=(Y?.pitch||0)*de,Q=Yn((Y?.velocity||0)*.95,-.8,.8)*de,ne=Yn(B,-.32,.32)*de,ve=ws(N),re=Yn(ws(L)*z/13,0,1),ue=pn(ie*2.35)+.25*pn(ie*4.8+.65),ke=Yn(W,-.38,.38)*_,Be=Yn(B,-.38,.38)*_,R=(.021+.011*pn(ie*1.12))*_;m=Z?0:Nn(m,X,16,P),v=Z?0:Nn(v,m,12,P),g=Z?0:Nn(g,v,10,P);const S=m*de,k=v*de,V=g*de,se=S-V,q=ws(k);E=Z?0:Math.max(D,Nn(E,0,19,P));const Ie=Dr(z,6,18),oe=de*(1-ve)*(1-E),Se=oe*(1-Dr(q,0,.7)),Re=Ie*oe,fe=oe*v*(.55+.45*re);T=Z?0:Nn(T,oe*(1-.5*q),14,P);const ye=T*(1-I);Z?x=1:q>.15&&(x=Nn(x,Math.sign(k),8*q*de,P));const Fe=Yn(x*(.7+.13*pn(ie*1.65)+.08*ue)-.85*ne,-1,1),be=(.52+.13*re)*S+.19*N,Ee=pn(Math.PI*we)*Me,He=.017+.088*ce+.036*q+.025*re+.071*ve+.168*D+.054*Re+.005*ue;p=Z?He:Nn(p,Bo(He,.074+.218*Me+.035*Ee,ee),18,P);const F=Yn(p+te*(1-.64*E-.72*I)+.136*I,.01,.356);y=Z?0:Nn(y,(F-.106)*4.5,12,P),n.rotation.set(-.112*Me+.115*we*Me+.21*J,-pe-.49*ze*J,-.13*pe+ze*(1.53*J+.095*le*pn(Ue*16)),"YZX"),n.position.y=.211*Me*ee+.155*J;const _e=-(.326+.065*re)*k-.047*N-.22*ne-.045*fe,me=.928-F+.069*_+.086*ye,Te=-.086-.579*F+.19*j-.023*Q+.034*Me+.046*_+.2*ke+.135*ye;r.position.set(Bo(R+.29*Be+_e+.067*pe+.01*Se*Fe,0,J),Bo(me,.73,J),Bo(Te,-.18,J));const ge=.12*oe+.05*Re+.104*de*E-.115*ye;r.rotation.set(.053*ce+.042*y-.65*j+.34*ke-.025*_+ge,.189*V+.39*N+.32*pe+.12*_+.085*Se*Fe,.302*k+.058*N-.23*ne+R-.37*Be+.058*fe,"ZXY");const ae=.029*S+.016*N-.028*pe+.085*_+.042*Se*Fe,De=.106+.01*q-.009*Me+.013*ve+.04*J+.046*_-.004*oe;c.place(r,be,ae,De,ee,-.072*pe-.14*J),l.place(r,be,ae,De,ee,.072*pe+.13*J),c.solve(r),l.solve(r),s.rotation.set(.205*ce+.24*E+.18*Me+.085*y-.24*j+.15*J-.095*_+.55*ke+.091*oe+.022*Re-.071*ye,.085*V+.244*N+.33*pe+.11*_,-.112*k-.23*ne+.055*se-.46*Be-.075*Se*Fe,"ZXY"),o.rotation.set(.022*ue+.08*I-.049*Q+.062*Ee,.11*V-.17*se+.187*N+.26*pe+.022*pn(1.7*ie)+.052*_-.186*Se*Fe,-.157*V+.056*pe+.115*ze*le-.025*Se*Fe+.301*fe,"ZXY"),u.copy(r.quaternion).multiply(s.quaternion).multiply(o.quaternion),f.setFromEuler(d.set(.087*ce-.46*j+.043*Me+.25*J+ke+.055*_+.078*Re,-.18*S-.21*se+.91*N+pe+_*(.67+.1*pn(1.17*ie))+.046*Se*pn(ie*1.55)-.1*fe,.055*k-.47*ne+.055*pe+.12*le-.96*Be+.106*fe,"ZXY")),a.quaternion.copy(u).invert().multiply(f),A=Z?0:Nn(A,Yn(te*4.2+.65*Q+.76*I,-.65,1),8,P),C=Z?0:Nn(C,V,5.6,P);const Ve=Yn(S-C,-1,1)*oe,$e=Se*Dr(O,.12,.9),st=.22*ce-.13*E+.21*I-.08*y-.18*ye+.18*Se-.245*$e,jt=.14*q+.28*ws(se)+.57*ee+.19*ve+.65*Math.max(0,te),Kt=.1*oe-(.11-.14*Ie)*Se+.098*E-.115*ye-.22*$e;for(const Mt of h){const lt=Mt.side,fn=lt*(.21*k+.31*se+.27*pe+.11*N+.16*Ee-.39*fe),bn=(lt===ze?.88:.52)*J,he=lt*Se*Fe,Oe=Se*(.094*pn(ie*1.83+lt*1.24)+.045*pn(ie*3.13-.8*lt)),je=.045*(1-Se)*pn(ie*2.43+lt)+.14*A+.15*lt*Ve+Oe;Mt.shoulder.rotation.set((.23+.085*lt)*_-st+fn+je+.24*ee-.51*le-.67*J+.1*oe+.085*he,lt*(-.09*ce+.21*_+.31*oe+.44*Oe)+.19*pe+.057*fe,lt*(-.42*_+.03*ce+jt-.12*E-bn-.246*oe-.039*Re-.094*Se+.045*he+.36*Oe)-.13*k+.18*pe-.215*Ee-.04*fe,"ZXY");const it=.47+.57*ce-.29*ee+.14*I-.23*fn-.102*_+Kt;Mt.arm.bend(Yn(it+.39*A-.175*he-.19*lt*Ve-.82*Oe,.29,1.37),lt*(.17-.1*ce-.13*ee+.025*Se-.52*Oe)+.16*se),Mt.hand.rotation.set(.07*y-.15*A+.14*fn+.13*_-.065*oe+.092*he+.55*Oe-.085*$e,lt*(.15-.27*Se)-.18*se,lt*(.05+.19*ee-.12*Se)+.14*Ve),Mt.arm.settle(P,Z)}}}var my={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","freeski.glb":"./assets/freeski.glb?v=87ce0d0ceedd","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};const{sin:Dt,abs:ko,sqrt:gy}=Math,{clamp:mi,lerp:gi,smoothstep:er}=Pt;function uc(i,e,t,n){const r=e>0?"L":"R",s=i["Thigh"+r],o=i["Shin"+r],a=i["Foot"+r],c=s.position.clone().add(o.position).add(a.position).add(i.Hips.position),l=c.clone(),h=o.position.length(),u=a.position.length(),f=o.position.clone().normalize(),d=a.position.clone().normalize(),m=new U,v=new U,g=new U,p=new Ut,y=new Ut;return function(x,E,T,A=0,C){n?c.copy(n.ankle):C!==void 0?c.set(.137*e,.08+.116*Math.max(0,-Dt(C)),.242*Math.cos(C)):c.copy(l),m.copy(s.position).applyQuaternion(x.quaternion).add(x.position),v.subVectors(c,m);const b=Math.min(v.length(),h+u-1e-4);v.normalize();const M=(h*h-u*u+b*b)/(2*b),P=gy(Math.max(0,h*h-M*M));n?g.set(n.pole,0,1):t||C!==void 0?g.set(e*.025-E*.27,0,1):g.set(e*(.27+.26*A)+.15+T*.08-E*.155,.04,1),g.addScaledVector(v,-v.dot(g)).normalize().multiplyScalar(P),g.addScaledVector(v,M),p.setFromUnitVectors(f,g.normalize()),y.setFromUnitVectors(d,v.multiplyScalar(b).addScaledVector(g,-h).normalize()),s.quaternion.copy(x.quaternion).invert().multiply(p),o.quaternion.copy(p).invert().multiply(y),a.quaternion.copy(y).invert(),a.position.subVectors(c,m).addScaledVector(g,-h).applyQuaternion(a.quaternion),n&&a.quaternion.multiply(n.rotation)}}function hc(i,e,t){const n=i["Shoulder"+e],r=i["Elbow"+e],s=i["Hand"+e],o=new U().crossVectors(r.position,s.position).normalize(),a=r.position.clone().normalize(),c=r.position.angleTo(s.position),l=new Ut,h=new Ut,u=new Ut;return{bend(f,d){n.rotateOnAxis(a,d),r.quaternion.setFromAxisAngle(o,f-c)},settle(f,d){const m=d?0:Math.exp(-t*f);n.quaternion.copy(l.slerp(n.quaternion,1-m)),r.quaternion.copy(h.slerp(r.quaternion,1-m**.74)),s.quaternion.copy(u.slerp(s.quaternion,1-m**.55))}}}function vy(i,e,t){const n=new Ct;n.userData=i.userData,n.setIndex(i.index);for(const[o,a]of Object.entries(i.attributes))n.setAttribute(o,a);if(e===void 0)return n;const r=i.attributes.color.clone(),s=new qe(e);for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o);if(t?a>c*1.35&&l>c*1.16&&a>l&&a<.06:a>c*1.6&&c>l*2){const h=t?a/.05286:a;r.setXYZ(o,s.r*h,s.g*h,s.b*h)}else t&&a>c*1.65&&c>l*1.85&&r.setXYZ(o,.08*a,.14*a,.26*a)}return n.setAttribute("color",r),n}async function cr({skier:i=!1,playableSkier:e=!1,source:t,coat:n,hiking:r=!1}={}){const s=e?"freeski.glb":i?"skier.glb":"rider.glb",o=t||await new D1().loadAsync(my[s]),a=t?I1(t.scene):o.scene,c=o.parser,l=new Mn,h={},u=[];a.traverse(J=>{if(J.isBone&&(h[J.name]=J),J.isSkinnedMesh){!t&&["Dynamo","Vision"].includes(J.material.name)&&(J.material.map.anisotropy=4),t&&(J.geometry=vy(J.geometry,n,i));const le=J.geometry;if(le.userData.lite!==void 0){const ce=le.index;u.push(c.getDependency("bufferView",le.userData.lite).then(de=>{const pe=new Yt(new Uint16Array(de),1);return I=>le.setIndex(I?pe:ce)}))}J.castShadow=!0,J.receiveShadow=!0,J.frustumCulled=!1}}),a.rotation.y=e?Math.PI:i||r?0:Math.PI/2,l.add(a);const{Board:f,Hips:d,Spine:m,Chest:v,Head:g}=h;r&&f.parent.add(d);const p=await Promise.all(u),y=J=>p.forEach(le=>le(J));if(e){const J=py(h,uc,hc);return J({idle:!0}),{root:l,asset:o,pose:J,setLite:y}}const _=uc(h,1,i),x=uc(h,-1,i),E=new Ut,T=new Ut,A=new Ut,C=new hn(0,0,0,"ZXY"),b=h.ShoulderR,M=h.ShoulderL,P=!t&&!i,O=P&&hc(h,"L",18),z=P&&hc(h,"R",12),X=new Ut,L=(J,le,ce,de,pe)=>{X.setFromEuler(C.set(ce,de,pe)),J.quaternion.slerp(X,le)};let D=0,N=0,B=1,W=0,Y=0,ee=0,Me=0,we=0,Ue=0;function ze(J,le,ce){const de=J*4.8,pe=Dt(de),I=.022*Dt(de*2-.55);d.position.set(-.033*pe,.817+I,-.06),d.rotation.set(.055,.105*pe,-.045*pe),_(d,0,0,0,de),x(d,0,0,0,de+Math.PI),m.rotation.set(.198-.11*le,-.17*pe,.03*pe),v.rotation.set(-.03,.04*pe,-.03),g.rotation.set(-.13-.23*le,ce-.1*pe,.08*le),M.rotation.set(-.19-.36*Math.cos(de),.12,-.14),b.rotation.set(-.17+.052*pe,-.16,.19),h.ElbowL.rotation.set(-.23,-.17,.085),h.ElbowR.rotation.set(-.29,.21,-.13),L(M,le,-.28,-.19,1.81+.22*Dt(J*9)),L(h.ElbowL,le,.32,-.06,.8+.32*Dt(J*9));const te=h.HandR;f.position.set(.13,-.099,.04);for(let j=te;j!==f.parent;j=j.parent)f.position.applyQuaternion(j.quaternion).add(j.position);f.rotation.set(-Math.PI/2,-.31+.054*pe,.26+.05*pe,"ZYX")}function Z(J,le,ce,de=0,pe=0){const I=Dt(2.6*J),te=Dt(3.2*J),j=le?.077+.019*I+pe*.038:.009*I;d.position.set(-de*.08,.868-j,-.089-.58*j),_(d,de,0),x(d,de,0),m.rotation.set((le?.24:.012)+.022*I,.04*I,.12*de),v.rotation.set(.013*I,-.058*te,.057*de),g.rotation.set(le?-.22:-.03,(le?.26:.42)*Dt(1.34*J),-.08*de),M.rotation.set(-.19+.09*te,.06,(le?.19:-.25)+.04*I),b.rotation.set(-.15-.09*te,-.08,(le?-.21:.24)+.05*I),h.ElbowL.rotation.set(-.12,-.17,.085),h.ElbowR.rotation.set(-.09,.21,-.08),ce&&(b.rotation.set(-.41,.2,-1.62+.21*te),h.ElbowR.rotation.set(.67,.1,-.72+.35*Dt(J*6.4)))}function ie({time:J=0,dt:le=0,edge:ce=0,skid:de=0,tuck:pe=0,airborne:I=0,descent:te=0,charge:j=0,sit:Q=0,cant:ne=0,stance:ve,compression:re=0,turn:ue=0,speed:ke=0,fall:Be=0,side:R=1,idle:S=!1}){const k=J,V=er(Be,0,.8),se=Dt(Math.PI*Be),q=S?0:er(ke,0,16);B=Pt.damp(B,S?1:0,7,le),Y=S?Y+le:0;const Ie=Y%10.8;W=S?er(Ie,2.4,3.35)*(1-er(Ie,4.32,5.08)):Math.max(0,W-le*2.7);const oe=R>0;we=Pt.damp(we,ce,11,le),Ue=Pt.damp(Ue,ue,16,le),ue=Ue,D=Pt.damp(D,we,11,le);const Se=t||S||Be?0:er(ke,1.5,10),Re=Se*(1-I),fe=(ve?.flex||0)*Re,ye=ve?.cushion||0,Fe=(ve?.pitch||0)*Re,be=S?0:ve?.yaw||0,Ee=mi(ne,-.32,.32)*Re,He=ve?fe/.15:mi(re,-1,1);N=Pt.damp(N,He,11,le);const F=gi(we,0,V),_e=ko(F),me=gi(D,0,V),Te=F-me,ge=Dt(k*2.7+.3)+.27*Dt(k*4.85),ae=ko(de),De=gi(.54*we+.055*ce+.15*de,R*(oe?1.473:1.55),V)+R*.09*Dt(Be*5*Math.PI)*se,Ve=.29*be,$e=be*be/.61,st=.11*be+.09*$e;f.rotation.set(De+st-.075*pe,-R*V*.55-be,Ve,"YZX"),f.position.y=.097*ko(Dt(De))+V*.066+I*pe*(.183+.06*$e);const jt=mi(ko(ue)*ke/13,0,1);ee=Pt.damp(ee,j,j?14:19,le),j=ee*(1-V);const Kt=.026+.055*q+.04*Se+.032*_e+.046*jt+.004*ge+.03*se+.084*ae,Mt=pe*Dt(Math.PI*te),lt=gi(Kt+.16*j,.087+.208*pe+.032*Mt,I);Me=Pt.damp(Me,lt,16,le);const fn=mi(Me+.109*ye*Re+fe*(1-.67*j-.8*ye),.018,.348),bn=mi((fn-.105)*5,-.4,1.2)*Re,he=(ve?.velocity||0)/Math.max(7,ke),Oe=mi(.7*.29/.115*he,-.09,.09)*Re*(1-.7*ye-.45*j),je=.38*Fe+.2*Oe-Re*(.025*jt+.045*ye+.026*He)-(.085-.074*te)*pe,it=B*(.022*Dt(k*1.14)-.026*W);d.position.set(.03+.045*q-.038*Se-.042*_e+it+je+.28*be,.866-fn+.07*$e,gi(-.099-.64*fn-.078*F+.072*pe-.36*Ee-.045*be,oe?-.075:-.022,V)),d.rotation.set(-.087*F-.185*be-.9*Ee-.12*de,.195+.033*q-.174*me+.08*pe+.22*be+.16*de,-.024*q+.082*Se*ue+(.16-.22*te)*pe-.07*ye-.93*Fe-Oe-Ve,"ZXY"),d.position.y-=Q*.655,d.position.z-=Q*.525,L(d,V,0,.027,-.04);const Lt=Se*(.46*bn+.28*j+.95*pe),Bt=.29*ue+1.23*Fe+.47*be+.79*Oe;_(d,F,q,Lt+Bt),x(d,F,q,Lt-Bt),m.rotation.set(.064*q-.054*me-.045*N-.19*Ee,.199-.026*me,-.061-.05*q+.178*V+it*.48+.86*Oe,"ZXY"),v.rotation.set(-.028*me-.031*q+.035*ge+.12*V,.27-.116*F-.42*Te+.032*Dt(k*1.8),-.061*q+.024*N,"ZXY"),m.rotateX(.19*j+.25*Q+.33*pe+.128*Mt+.105*bn),m.rotateY(.39*be+.21*de),v.rotateZ(-.1*j-.18*pe-.055*bn+.064*(He-N)),v.rotateY(-.15*pe+.12*ue+.53*be+.24*de),L(m,V,oe?.035:-.064,.06,-.035),L(v,V,oe?.093:-.039,.015,.03),E.copy(d.quaternion).multiply(m.quaternion).multiply(v.quaternion),T.copy(E).invert();const en=.24*Re*(ce-me);if(A.setFromEuler(C.set(-.41*me+.083*V-.18*be-.85*Ee,1.393-.295*F-en+be+.96*de+(S?.14:.042)*Dt(k*1.55),-.069-.07*q-.04*N+.153*V-Fe-Ve)),V&&A.slerp(X.setFromEuler(C.set(oe?-.13:.31,oe?.833:.52,.14)),V),g.quaternion.copy(T).multiply(A),P&&!S&&!Be){const mt=F+.75*Te,Et=mi(.65*He+.35*N+.65*ye,-.5,.85),Xn=.115*jt+.96*Te*Te+.28*I+.16*ye+.12*ae,Ln=.05*ge+.62*Fe-.38*Oe;M.rotation.set(.29-.045*mt+.09*Et,.73+.12*mt+.16*bn,.18+Xn+.18*mt+Ln+.24*Et,"ZXY"),b.rotation.set(.34-.075*me-.25*Et,.47-.08*me+.19*Te,-.24-Xn+.1*me+Ln-.38*Et,"ZXY");let En=.91+.18*mt+.35*Et+.095*ue,w=.92-.24*me+.52*Et+.53*Te-.08*ge;j&&(L(M,j,.24,.14,-.12),L(b,j,.34,.57,-.2),En=gi(En,1.21,j),w=gi(w,1.12,j)),pe&&(L(b,pe,-.38+.39*Mt,.43-.18*te,-.48+.5*Mt-.3*te),L(M,pe,.22,.82,.83+.17*Mt-.31*te),En=gi(En,.77+.38*Mt+.18*be,pe),w=gi(w,1.04-.37*Mt-.21*be,pe)),be&&(M.rotateZ(.44*be),b.rotateZ(.67*be),M.rotateX(-.21*be),b.rotateX(.3*be));const H=.12-.29*_e-.12*mt-.34*Te-.18*Et-.31*pe,K=-.32+.32*(me+_e)-.8*Te+.34*Et-.1*pe-.48*be;O.bend(mi(En,.47,1.43),H),z.bend(mi(w,.47,1.43),K),h.HandL.rotation.set(.22*(En-.8)-Ln,.15-.19*mt,.12+.17*Te),h.HandR.rotation.set(.11+.32*(w-.8)+Ln,-.16+.2*me,-.12+.19*Te)}else{const mt=.121*q+.253*_e+.52*se+.32*V,Et=.037*Dt(k*2.9)+.11*N+Te*.34;M.rotation.set(.087-.23*F+.27*V,.091+.51*F,mt+.29+F*.155+Et,"ZXY"),b.rotation.set(.445+.071*me-.47*V,.353+.212*q,-.014-mt+.135*me+Et,"ZXY"),h.ElbowL.rotation.set(-.11-.139*q-.27*F+.21*V,-.298,-.021+Te*.2),h.ElbowR.rotation.set(-.211+.19*q-.225*F,.015-.16*F,-.201-.081*me),h.HandL.rotation.set(.015-Et,.152,.113),h.HandR.rotation.set(.063+Et,-.162,-.115)}if(B>.001&&(L(M,B,.23+.06*Dt(k*1.41),.21,-.31+.054*ge),L(b,B,.56,.27,.24-.043*ge),L(h.ElbowL,B,.12,.19,.09),L(h.ElbowR,B,.082,-.11,-.11),W>.001)){const mt=Dt(10*k)*W;L(b,W,-.08,0,-1.744+.02*mt),L(h.ElbowR,er(W,.015,.68),.81,0,-1.99),L(h.HandR,W,.16,.08,-.5-.02*mt),g.rotateX(.087*W)}if(Q&&(L(M,Q,.93,-.35,-.3),L(b,Q,.92,.35,.3),L(h.ElbowL,Q,-.28,0,0),L(h.ElbowR,Q,-.28,0,0)),Be>0){const mt=er(Be,.18,.64),Et=oe?.12:.67;L(b,mt,Et,oe?-.184:-.14,-.78),L(M,mt,Et,oe?-.136:.033,.52),L(h.ElbowR,mt,oe?.27:.65,.019,-.95),L(h.ElbowL,mt,oe?.42:.5,.019,.61)}if(P){const mt=S&&B>.999;O.settle(le,mt),z.settle(le,mt)}}return i||ie({idle:!0}),{root:l,asset:o,pose:ie,skiPose:Z,walk:ze,setLite:y}}function _y(i){let e=i.read("skier-unlocked")==="1",t=e&&i.read("rider")==="ski";return{get skier(){return t},get unlocked(){return e},get locked(){return t&&!e},select(n){t=n,(!t||e)&&i.set("rider",t?"ski":"board")},finish(n){return e||!n.joined||n.reason!=="pass"?!1:(e=!0,i.set("skier-unlocked","1"),!0)}}}const{abs:Ko,sin:$o,max:Uh,min:od,floor:zo}=Math,fc=118,dc=43;function ad(i,e){const t=e-i.d;return i.x+t*i.drift+i.amp*$o(i.phase+i.freq*t)}function jl(i,e,t,n,r){const s=[],{wind:o}=ha(r);for(let a=Uh(0,zo(t/fc)-1);a<=zo(n/fc)+1;a++){const c=a===0?0:Hn(4027,a,r)()-.5;for(let l=zo(i/dc)-2;l<=zo(e/dc)+2;l++){const h=Hn(l,a,r^1171011194),u=a===0?53:(a+.5)*fc+26*(h()-.5),f=od(1,Uh(0,(u-1190)/630)),d=f*f*(3-2*f),m=h();if(a===0?l!==0||m>.54:m>.27+.66*d)continue;const v=a===0?(h()-.5)*2.5:(l+c)*dc+(h()-.5)*15;if(Ko(v-(i+e)*.5)>(e-i)*.5+37||u<t-64||u>n+64)continue;const g=u>1e3&&m<.13,p=a===0?24:g?54:37+14*h(),y=m<(a===0?.54:.27+.13*d),_={x:v,d:u,half:p,marked:y,skis:h()<.38,phase:h()*Math.PI*2,drift:(h()-.5)*(a===0?.08:.34),amp:a===0?2.7:2.6+1.6*h(),freq:.061+.023*h(),width:(g?5.9:1.9)+d*(1.9+1.6*h()),basin:d*(10+h()*8),centre:(h()-.5)*p,extent:15+h()*13},x=Kh(Math.round((u-41)/(bt/2)),o);a>0&&y&&Math.abs(x+9-u)<p+12&&(_.phase=(_.phase<Math.PI?0:Math.PI)-(x+9-u)*_.freq),s.push(_)}}return s}function cd(i,e,t){for(const n of i){const r=t-n.d,s=Ko(r)-n.half;if(s>12||Ko(e-n.x)>37)continue;const o=Ko(e-ad(n,t));if(o>23)continue;const a=(n.width+.52+.44*$o(.26*r+n.phase))*od(1,(12-s)/7);if(o<a)return!0;if(n.basin>0){const c=(r-n.centre)/n.extent,l=o/n.basin;if(l*l+c*c<1+.12*$o(e*.52+t*.23)+.09*$o(t*.72))return!0}}return!1}const Kl=270,{sin:As,cos:Nr,abs:zt,min:la,max:$n,exp:Xr,hypot:ys}=Math,Qe=(i,e,t)=>la(t,$n(e,i)),mn=(i,e,t)=>i+(e-i)*t,Rn=(i,e,t,n)=>mn(i,e,1-Xr(-t*n));function xy(i){const e=Qe((i-40)/1060,0,1),t=e*e*(3-2*e);return t*(1.3-.3*t)}function Nh(i,e,t,n,r,s=.35,o=0,a){return{x:e,d:t,y:Vt(e,t,i,a),h:n,kind:r,w:s,lean:o,r:.288+.022*n}}const yy=[[-6.6,4.7,8.35,0],[6.8,5.9,8.8,2],[-3.35,9.7,4.5,2],[4.1,13.8,5.65,0],[-8.7,13.2,9.1,3],[9.4,16.3,9,1],[-5.7,20.6,7.4,0],[3.1,24.2,3.8,2],[13,7.5,11.1,0],[-13.5,8,10.6,2],[10.5,26,8.3,0],[-10,28,8.2,2],[-7.2,32,5.6,1],[6.66,35,6.6,3],[-7.4,43,5.1,0],[7.4,51,7.5,2],[.05,108,6.15,0]],Ot=6;function My(i,e,t,n,r){const s=Qh(i*Ot,e*Ot,t,n,200),o=jl((i-27)*Ot,(i+27)*Ot,(e-10)*Ot,(e+32)*Ot,t),a=[];if(e*Ot<=120){const c=Hn(17,92,t);for(const[l,h,u,f]of yy){const d=h<90?Math.sign(l)*(c()*1.8-.45):0,m=h+(c()-.5)*Math.min(4,h*.4),v=u*(.84+.32*c());zt(l+d-i*Ot)<154&&m>=e*Ot-24&&a.push(Nh(t,l+d,m,v,f))}}for(let c=e-10;c<=e+31;c++){const l=Hn(9217,c,t)()-.5,h=o.filter(f=>zt(f.d-(c+.5)*Ot)<=f.half+12+Ot*.5),u=s.filter(f=>zt(f.d-(c+.5)*Ot)<18);for(let f=i-26;f<=i+26;f++){const d=Hn(f,c,t),m=(f+l+.13+.74*d())*Ot,v=(c+.13+.74*d())*Ot,g=Hr(v),p=v%(2*bt)-Kl;if(g>-27&&g<13||p>-17&&p<9||v<39&&zt(m)<14||v<98&&zt(m)<6||v<112&&zt(m)<3)continue;const y=1-Xr(-$n(0,v-50)/650),_=.52+.26*As(m*.164+v*.109)+.22*Nr(.082*v-.13*m),x=v<85&&zt(m)>14?.37:0;if(d()>.135+.25*_+.405*y+x||v>90&&cd(h,m,v)||Kr(n,m,v,7)||Xl(r,m,v)||u.some(A=>zt(A.x-m)<A.rx+2.6&&v>A.d-12&&v<A.d+8))continue;const E=1-Xr(-$n(0,v-95)/510),T=(1.6+d()**.87*(5.95+3.46*_))*(1+.79*E);a.push(Nh(t,m,v,T,Math.floor(d()*4),(.273+.13*d())*(1-.23*E),.105*(d()-.5),n))}}return a}function Fh(i=0,e=!1){return{seed:i,skier:e,x:0,d:0,metres:0,speed:6,edge:0,heading:0,travel:0,depth:.7,brake:null,skid:0,air:0,flight:0,vy:0,planar:0,landing:0,finishAir:0,ice:0,stance:Yl(),charge:0,chord:!1,holding:!1,launch:0,release:null,route:null,nextGate:vc,onTrail:!1,overflight:"",badge:"",badgeUntil:0,kicker:null,siteRow:-1,compression:0,fall:0,side:1,idle:!1,age:0,impact:0,turnRate:0,uphill:0,warning:0,blocked:0,reason:"",joined:!1}}function to(i){return!i.flight&&!i.fall&&!i.joined&&!i.uphill}function ii(i,e,t=!1){i.release=null,e?to(i)&&(i.holding=!0):(i.holding&&!t&&to(i)&&(i.launch=4.16+2.94*i.charge),i.holding=!1,i.charge=0,t&&(i.launch=0))}function Oh(i,e,t,n,r=!1){return r||e?i.stance.until=0:i.flight&&t&&!i.chord&&(i.stance.tap=t,i.stance.until=i.flight+.115),r?ii(i,!1,!0):e&&!i.chord?ii(i,!0):!e&&i.chord?(ii(i,!1),t&&i.launch&&(i.release={side:t,until:n+85,pop:i.launch},i.launch=0)):i.release&&(t!==i.release.side||n>i.release.until)&&(!t&&n<=i.release.until&&(i.launch=i.release.pop),i.release=null),i.chord=e,e?0:t}function Bh(i,e){return!e||i.brake||i.skid||i.flight||i.fall||i.joined||i.idle||i.holding||i.chord||i.release||i.launch||i.uphill?!1:(i.brake={side:Math.sign(e),time:0},!0)}function Sy(i,e){if((i.flight||i.holding||i.uphill)&&(i.brake=null),!i.brake){i.skid=zt(i.skid)<.002?0:Rn(i.skid,0,17,e);return}const t=i.brake.time+=e,n=Qe(la(t/.235,(.76-t)/.36),0,1);i.skid=i.brake.side*n*n*(3-2*n),t>=.76&&(i.brake=null)}function no(i,e,t){ii(i,!1,!0),i.heading+=i.skid,i.brake=null,i.skid=0,i.overflight="",i.side=e,i.reason=t,i.impact=i.speed,i.flight=0,i.stance=Yl(),i.fall=1e-4,i.speed*=.46}function by(i,e,t,n){if(i.joined)return;if(i.age+=e,i.fall){i.vy-=9.81*e,i.air=$n(0,i.air+i.vy*e),i.fall=la(1,i.fall+e/1.26),i.speed*=Xr(-5.3*e),i.x+=i.side*i.speed*.82*e,i.d+=i.speed*e*.36,i.heading+=i.side*e*2.65*Xr(-i.fall*3.4),i.edge=Rn(i.edge,0,9,e);return}gd(i),o1(i);const{x:r,d:s,speed:o,travel:a,seed:c,route:l}=i;i.onTrail=_c(l,r,s)<=0,to(i)||ii(i,!1,!0),i.holding&&(i.charge=la(1,i.charge+e/.78)),i.landing=$n(0,i.landing-3.1*e);const h=ql(i.kicker,r,s);i.ice=i.flight||i.onTrail||Xl(i.kicker,r,s)?0:yd(r,s,c);const u=Qe(.65+.2*As(.21*r+.091*s)+.135*Nr(.18*s-.08*r),.25,1);i.depth=i.onTrail||h?.12:u*(1-.98*i.ice)*Qe((zt(Hr(s))-2.8)/1.8,.15,1);const f=As(a),d=Nr(a),m=h>0&&s<=i.kicker.d,v=hr(i,r+.85*f,s+.85*d,m),g=hr(i,r-.85*f,s-.85*d,m),p=(g-v)/1.7,y=Vt(r,s,c,l)+h;_1(i,e,f,d,y,v,g,h);const _=(v+g-2*y)*(o*o/9.81)/.72,x=i.flight?0:Qe(_*.4+i.landing*1.35,-.92,1);i.compression=Rn(i.compression,x,12,e),i.warning=$n(0,i.warning-e),zt(a)>=Math.PI/2&&!i.uphill&&(i.uphill=Math.sign(a),i.blocked=i.uphill,i.warning=2.6),t!==i.blocked&&(i.blocked=0),(t===i.blocked||t===i.uphill)&&(t=0);const E=o/ys(1,p);if(a1(i,E,f,d,e))i.flight=e,ii(i,!1,!0);else if(i.launch){i.planar=E;const M=.38,P=E*M,O=(Vt(r+f*P,s+d*P,c,l)-y)/M,z=-p*E;i.vy=z+i.launch+Qe(O-z,0,2.25);const X=-Hr(s);if(!i.onTrail&&X>4&&X<28&&d>.7&&i.launch>6){const D=8.93+(Vt(r+E*f*.89,s+.89*E*d,c,l)-y)/.89;i.vy=mn(i.vy,D,Qe((i.launch-6)/1.1,0,1))}i.launch=0,i.flight=e}if(!h&&!i.onTrail&&!i.flight&&!i.landing&&E>7&&_<-.82){const P=Vt(r+f*1.65,s+d*1.65,c,l),O=Vt(r-f*1.65,s-d*1.65,c,l),z=(P+O-2*y)/(1.65*1.65);z<-.059&&z*E*E<-10.3&&zt(Hr(s))>13&&i.ice<.2&&(i.planar=E,i.vy=E*(y-g)/.85,i.flight=e,ii(i,!1,!0))}Sy(i,e);const T=i.brake?zt(i.skid):0,A=mn(t,i.brake?.side||0,T);if(i.edge=Rn(i.edge,A,mn(t?5.65:8,19,T),e),i.flight){i.turnRate=0,i.x+=f*i.planar*e,i.d+=d*i.planar*e;const M=(i.vy-4.905*e)*e;if(i.vy-=9.81*e,i.air+=y+M-hr(i,i.x,i.d),i.flight+=e,i.speed=ys(i.planar,i.vy),i.air<=0){const P=$n(0,-i.vy-p*i.planar);i.speed=Qe((i.planar-p*i.vy)/ys(1,p),1.4,21.5),i.landing=Qe(P/4,.08,1),i.stance.impact=i.landing,i.stance.recovery=i.stance.cushion=0,i.flight=i.air=i.vy=0}y1(i,t,e,p)}else{const M=zt(i.edge),P=Qe(1.23-.39*i.depth+.18*i.compression,.63,1.08)*(1-.59*i.ice),O=7.6+.032*o*o+5.9*(1-M),z=mn(t?1:0,.46,T)*o/O*P*i.edge,X=Qe((zt(a)-1.12)/.45,0,1)*Qe((8-o)/6,0,1),L=i.uphill?Qe((2.6-i.warning-.28)*2,0,1):0,D=Math.sign(a)*(i.uphill?1.12*L:.6*X);i.turnRate=Rn(i.turnRate,z-D,t?12:17,e),i.heading=Qe(i.heading+i.turnRate*e,-1.84,1.84),i.uphill&&zt(i.heading)<.85&&(i.uphill=0),i.travel=Rn(a,i.heading,P*(9.4-.14*o)*(1-.68*i.ice),e);const N=.012-.0074*(1-Xr(-i.metres/650)),B=zt(i.heading-i.travel),W=9.81*p/ys(1,p)-N*o*o-.36*i.depth-.037*o*M-.19*o*B,Y=i.uphill&&d<.4?1.85*o:0,ee=T*$n(0,o-2)*(.91+.24*i.depth)*(1-.69*i.ice),Me=1.72*i.charge*$n(0,d);i.speed=Qe(o+e*(W+Me-Y-ee),1.4,21.5+1.5*i.charge);const we=i.speed*e/ys(1,p);i.x+=As(i.travel)*we,i.d+=Nr(i.travel)*we}if(Nr(i.travel)>0&&(i.metres+=i.speed*e),l){if(i.onTrail=_c(l,i.x,i.d)<=0,i.onTrail&&i.d>=l.d+yt&&s<l.d+yt){ii(i,!1,!0),i.finishAir=i.air,i.air=i.flight=i.vy=i.planar=0,i.stance=Yl(),i.joined=!0,i.reason="pass",i.speed=i.edge=i.turnRate=0;return}if(i.onTrail)return}const C=i.skid?As(i.travel+i.skid):f,b=i.skid?Nr(i.travel+i.skid):d;for(const M of n){const P=M.d-i.d;if(zt(P)>.92)continue;const O=M.x-i.x,z=O*C+P*b,X=O*b-P*C,L=$n(0,zt(z)-.34);if(L*L+X*X<M.r*M.r){if(i.air>0&&Vt(i.x,i.d,c,l)+i.air>M.y+M.h+.07)continue;no(i,X>0?-1:1,"tree");return}}}const xi=384,Zo=96,Ms=xi/Zo;function Ey(i){const e=new Uint8Array(xi*xi*4),t=new pa(e,xi,xi);t.minFilter=t.magFilter=cn;const n=new U;i.oldTracks={value:t},i.trackRegion={value:n};let r;return(s,o,a)=>{const c=12*Math.floor(s/12)-42,l=12*Math.floor(o/12)-42;if(c===n.x&&l===n.y&&r===a)return;r=a,n.set(c,l,0);const h=jl(c,c+Zo,l,l+Zo,a);for(const u of h){if(!u.marked)continue;const f=Math.max(0,Math.floor((u.d-u.half-l)*Ms)),d=Math.min(xi,Math.ceil((u.d+u.half-l)*Ms));for(let m=f;m<d;m++){const v=l+(m+.5)/Ms,g=v-u.d,p=Math.min(u.half-Math.abs(g),Math.abs(Hr(v))-3.9,Math.abs(v%(2*bt)-Kl)-6);if(p<=0)continue;const y=ad(u,v),_=Math.floor((y-c)*Ms);if(_<-6||_>=xi+6)continue;n.z||(e.fill(0),n.z=1/Zo);const x=u.phase+u.freq*g,E=u.drift+u.amp*u.freq*Math.cos(x),T=1/Math.hypot(1,E),A=Qe(p/7,0,1)*(.87+.13*Math.cos(g*.28+u.phase));for(let C=Math.max(0,_-6);C<=Math.min(xi-1,_+6);C++){const b=(c+(C+.5)/Ms-y)*T,M=4*(m*xi+C);e[M+1]&&Math.abs(e[M]-128)<Math.abs(b)*88||(e[M]=Qe(Math.round(128+b*88),0,255),e[M+1]=Math.round(255*A*Qe((1.05-Math.abs(b))*3,0,1)),e[M+2]=u.skis?255:0,e[M+3]=Math.round(128+116*Math.sin(x)))}}}n.z&&(t.needsUpdate=!0)}}const Ty=`
  uniform sampler2D oldTracks;
  uniform vec3 trackRegion;
  vec3 tracks(vec3 snow,vec2 p,float dist,float blur,vec2 grain,float powder){
    if(trackRegion.z==0. || dist>=36.)return snow;
    vec4 mark=texture2D(oldTracks,(p-trackRegion.xy)*trackRegion.z);
    if(mark.g<.012)return snow;
    float x=(mark.r*255.-128.)/88.+.046*grain.x+.023*grain.y;
    float pair=mark.b, load=mark.a*2.-1.;
    float cut=mix(x,abs(x)-.189-.017*grain.y,pair);
    float width=mix(.14,.059,pair)+.029*grain.y;
    float aa=.014+min(.135,blur*.32);
    float groove=1.-smoothstep(width*.58,width+aa,abs(cut));
    float bank=abs(cut)-width-.036;
    float lip=1.-smoothstep(.007,.086+aa,abs(bank));
    float side=sign(cut);
    float pressure=.7+.3*side*load;
    float fade=mark.g*(1.-smoothstep(20.,36.,dist))*clamp(1.02+powder*.8,.45,1.);
    float inner=1.-smoothstep(.0,.034+aa,abs(cut-width*.73));
    float edge=1.-smoothstep(.0,.044+aa,abs(cut+width+.074));
    vec3 base=min(snow,vec3(1.));
    vec3 shade=vec3(.415,.274,.102)*(.54+.46*base);
    vec3 trough=shade*(groove*(.77+.22*grain.x)+inner*.44+edge*.34*pressure);
    vec3 crest=lip*pressure*(.105-.03*side)*vec3(1.,.97,.905);
    return mix(snow,base,fade*groove)+fade*(crest-trough);
  }
`,pc=new U(-.86,.68,.32).normalize();function wy(i){i.add(new i0(13953023,13885690,1.66));const e=new Yf(16772819,2.52),t=36,n=matchMedia("(pointer:coarse)").matches?1024:1536;e.castShadow=!0,e.shadow.mapSize.set(n,n),Object.assign(e.shadow.camera,{left:-t/2,right:t/2,bottom:-t/2,top:t/2,near:.5,far:87}),e.shadow.bias=-17e-5,e.shadow.normalBias=.021,e.shadow.camera.updateProjectionMatrix(),i.add(e,e.target);const r=new U().crossVectors(pc,new U(0,1,0)).normalize(),s=new U().crossVectors(r,pc);return(o,a,c)=>{e.intensity=(2.52-.26*a)*(1-.32*c.x+.2*c.y);const l=e.target.position.copy(o);l.z-=8,l.y-=8*Wi;for(const h of[r,s]){const u=l.dot(h)*n/t;l.addScaledVector(h,(Math.round(u)-u)*t/n)}e.position.copy(l).addScaledVector(pc,44)}}function Ay(i){const e=document.createElement("canvas"),t=e.getContext("2d"),n=2048,r=512;e.width=n,e.height=r;let s=4414;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=i.width/4;t.fillStyle="#36547a",t.fillRect(0,231,n,r);for(let l=0;l<6;l++)for(let h=0;h<82;h++){const u=n*(h+o())/82,f=Math.cos(10*Math.PI*u/n+.5*l),d=136+o()*111+22*f,m=d*(.237+o()*.125),v=275+l*86-d+o()*43+l*7*Math.sin(u*6*Math.PI/n+l),g=a*Math.floor(o()*4);t.globalAlpha=.9+o()*.1;for(const p of[u-m*.5,u-m*.5-n,u-m*.5+n])p<n&&p+m>0&&t.drawImage(i,g+2,0,a-4,i.height,p,v,m,d)}const c=new va(e);return c.wrapS=ri,c.premultiplyAlpha=!0,c}function Ry(i){return .38*i+.62*.42*Math.atan(i/.42)}function Cy(i,e,t){e.wrapS=fr;const n={value:new at},r={value:Ay(t.image)},s={value:0},o={value:new U},a=new Sn({uniforms:{photo:{value:e},canopy:r,valley:n,turn:s,weather:o},vertexShader:`
      varying vec3 ray;
      void main(){
        vec3 viewRay = vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
        ray = viewRay * mat3(viewMatrix);
        gl_Position = vec4(position.xy,1.,1.);
      }
    `,fragmentShader:`
      uniform sampler2D photo,canopy;
      uniform float turn;
      uniform vec3 weather;
      uniform vec4 valley;
      varying vec3 ray;
      // Each ridge has its own angular scale, parallax and blue haze.
      vec3 ridge(vec3 behind,float bearing,float v,float span,vec3 haze,float fog){
        vec2 st=vec2(bearing*.25/span,.82+v/span);
        vec4 firs=texture2D(canopy,st,-.42);
        vec3 wood=(firs.rgb*firs.rgb+.085*firs.rgb)*vec3(.69,.81,.97);
        // Haze pools at the foot of each ridge. Fade to a smooth colour
        // before the texture's lower edge so it never stretches into lines.
        float mist=1.-smoothstep(.015,.39,st.y);
        vec3 front=mix(wood,haze*firs.a,mix(fog,1.,mist));
        front+=mist*vec3(.046,.063,.078);
        return behind*(1.-firs.a)+front;
      }
      void main(){
        vec3 rd = normalize(ray);
        float azimuth=atan(rd.x,-rd.z)-turn;
        float pitch=asin(rd.y);
        vec2 st = vec2(.5+azimuth*.395,.761+pitch*1.315);
        vec3 col=texture2D(photo,st).rgb;
        vec3 blue=mix(vec3(.018,.39,.78),vec3(.012,.205,.52),smoothstep(.15,.7,pitch));
        col=mix(col,blue,smoothstep(.90,1.08,st.y));
        col+=vec3(.14,.094,.035)*smoothstep(.07,.53,pitch)*smoothstep(.1,.95,-rd.x);
        if(valley.x>0. && pitch<.42){
          vec3 summit=col;
          float side=(1.-cos(azimuth))*.085*valley.x;
          float far=azimuth+valley.y/690.;
          float mid=azimuth+valley.y/345.+1.72;
          float near=azimuth+valley.y/177.+.36;
          float a=.029*sin(4.*far+valley.z)+.012*cos(11.*far-.9);
          float b=.049*cos(4.*mid-.7*valley.z)+.014*sin(13.*mid+2.);
          float c=.036*sin(5.*near+1.6*valley.z)+.017*sin(10.*near);
          float base=pitch-side;
          col=ridge(col,far,base-mix(-.325,.028,valley.x)-a+valley.w/690.,.18,vec3(.5,.69,.932),.63);
          col=ridge(col,mid,base-mix(-.379,-.042,valley.x)-b+valley.w/345.,.323,vec3(.45,.628,.875),.39);
          col=ridge(col,near,base-mix(-.46,-.118,valley.x)-c+valley.w/177.,.565,vec3(.546,.71,.907),.24);
          col=mix(summit,col,smoothstep(0.,.065,valley.x));
        }
        col=mix(col,vec3(.764,.836,.923),weather.x*.66);
        col+=weather.y*vec3(.18,.137,.072)*smoothstep(-.4,.8,-rd.x);
        gl_FragColor=vec4(col,1.);
      }
    `,depthWrite:!1}),c=new vt(new gr(2,2),a);return c.frustumCulled=!1,c.renderOrder=10,i.add(c),{valley:n,canopy:r,weather:o,update(l,h,u){s.value=u-Ry(u),n.value.set(h,.3*l.x,-l.z*.0015,l.y-Wi*l.z)}}}function Py(){const i=[],e=[],t=[],n=[];for(let o=-64;o<=64;o++){const a=Math.max(0,Math.ceil((Math.abs(o)-16)/8)),c=.25*2**a;n.push({offset:(o-Math.sign(o)*8*a)*c,step:c})}const r=n.length;for(let o=0;o<r;o++)for(let a=0;a<r;a++)if(i.push(n[a].offset,0,-n[o].offset),e.push(n[a].step,n[o].step),a<r-1&&o<r-1){const c=a+r*o,l=c+r;t.push(c,c+1,l,l,c+1,l+1)}const s=new Ct;return s.setAttribute("position",new ut(i,3)),s.setAttribute("spacing",new ut(e,2)),s.setIndex(t),s}function Ly(){const i=document.createElement("canvas"),e=i.getContext("2d");i.width=i.height=768;let t=2178;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(o,a,c,l,h){e.beginPath(),e.moveTo(o,a);for(let u=0;u<l;u++){const f=n()*32+3;c+=(n()-.5)*.81,o+=Math.cos(c)*f,a+=Math.sin(c)*f,e.lineTo(o,a)}e.lineWidth=h,e.strokeStyle="white",e.stroke()}for(let o=0;o<19;o++){const a=n()*768,c=n()*768;for(let l=0;l<4;l++)r(a,c,n()*6.28,3+n()*12,.4+n()*1.14)}for(let o=0;o<980;o++)r(n()*768,n()*768,1.39+n()*.28,n()*3,.27);const s=new va(i);return s.wrapS=s.wrapT=fr,s}function Iy(i,e,t,n,r){e.wrapS=e.wrapT=ri,e.anisotropy=1,t.anisotropy=2,t.wrapS=t.wrapT=fr;const s=Ll.clone(Ce.lights),o=Ey(s),a=$h(s);s.frostMap={value:Ly()},s.skyMap={value:n},s.valley=r.valley,s.weather=r.weather,s.holes={value:new Float32Array(32)},s.holeCount={value:0},s.canopy=r.canopy,s.grain={value:e},s.fluff={value:t},s.at={value:new Ae},s.skis={value:new at},s.glade={value:new at},s.player={value:new at};const c=new Sn({lights:!0,uniforms:s,vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform vec2 at;
      attribute vec2 spacing;
      varying vec3 vSurface, vNormalSnow;
${Zh}
      void main(){
        // Anchor samples to the mountain. Collapse odd samples onto their
        // even neighbours before a row is recycled. Every shared sample
        // (including its normal and UV) survives a change of origin.
        vec2 p=floor(at/spacing)*spacing+vec2(position.x,-position.z);
        vec2 blend=smoothstep(vec2(9.),vec2(15.),abs(p-at)/spacing);
        p-=blend*mod(p,2.*spacing);
        vec3 sampleSnow=surface(p);
        // Hide the outermost recycled rows beyond the last visible trees.
        float horizon=smoothstep(164.,222.,length(p-at));
        float y=mix(sampleSnow.x,-${Wi}*p.y-12.,horizon);
        vec3 n=normalize(vec3(-sampleSnow.y,1.,sampleSnow.z));
        vNormalSnow=n;
        vSurface=vec3(p.x,y,-p.y);
        vec4 worldPosition=vec4(vSurface,1.);
        vec3 transformedNormal=mat3(viewMatrix)*n;
        gl_Position=projectionMatrix*viewMatrix*worldPosition;
        #include <shadowmap_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <packing>
      #include <bsdfs>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      uniform sampler2D grain, fluff, frostMap, skyMap, canopy;
      uniform vec4 valley;
      uniform vec4 player, skis, uIceField;
      uniform vec4 glade;
      uniform vec3 weather;
      uniform vec4 holes[8];
      uniform int holeCount;
      ${Yh}
      ${Ty}
      varying vec3 vSurface, vNormalSnow;

      float random(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      void main(){
        vec3 view=cameraPosition-vSurface;
        float dist=length(view);
        vec2 uv=vSurface.xz;
        for(int i=0;i<8;i++){
          if(i>=holeCount)break;
          vec2 offset=(uv-holes[i].xy)*holes[i].zw;
          if(dot(offset,offset)<1.07)discard;
        }
        vec3 drift=texture2D(grain,uv*.086+vec2(.36,.09)).rgb-.5;
        vec3 ripple=texture2D(grain,mat2(.31,-.23,.23,.31)*uv).rgb-.5;
        vec2 rough=vec2(1.14,.91)*drift.xy + .58*ripple.xy;
        // Blend two wind directions. Mirrored boundaries and a slow bend in the
        // texture coordinates keep the frost continuous over kilometre runs.
        vec2 crustUV=mat2(.19,.035,-.035,.19)*uv + .083*vec2(sin(.43*uv.y),sin(.55*uv.x));
        float tuft=texture2D(fluff,crustUV).r;
        float dust=texture2D(fluff,mat2(.44,-.32,.32,.44)*uv).r;
        float variance=(tuft-.78)*.61+(dust-.78)*.275;
        vec3 normal=normalize(vNormalSnow+vec3(-rough.x,0.,-rough.y)*.65);
        float lum=dot(normal,normalize(vec3(-.86,.68,.32)));
        float shadow=dist<30. ? getShadowMask() : 1.;
        float light=smoothstep(.15,.83,lum);
        float contrast=clamp(.27+light*.83+.16*drift.b+.053*ripple.b+variance,.0,1.);
        vec3 blue=vec3(.39,.585,.886)+vec3(.54,.44,.28)*(contrast-.6);
        vec3 warm=mix(vec3(.425,.644,.925),vec3(1.105,1.076,1.03),contrast);
        float reach=smoothstep(12.,17.,length(vSurface-player.xyw-vec3(0.,-2.,-8.)));
        vec3 col=mix(blue,warm,mix(shadow,1.,reach));
        vec2 footprint=fwidth(uv);
        col=tracks(col,vec2(uv.x,-uv.y),dist,footprint.x+.38*footprint.y,ripple.rg,variance);
        // A staggered uphill trail of boot prints behind the builder.
        if(abs(uv.x-glade.z)<.56 && uv.y<glade.w && uv.y>glade.y-10.2){
          float stepZ=(uv.y-glade.y+10.2)/.484;
          float foot=mod(floor(stepZ),2.)<.5?.14:-.14;
          vec2 offset=vec2(uv.x-glade.z-foot,(fract(stepZ)-.5)*.484)+rough*.048;
          float sole=length(offset/vec2(.093,.178));
          float fade=1.-smoothstep(.085,.29,footprint.y);
          col+=fade*(.085*exp(-abs(sole-1.11)*6.)-vec3(.29,.2,.08)*(1.-smoothstep(.53,1.08,sole)));
        }
        // Match iceAt(). Striations, fine fractures and a moving reflection
        // distinguish wind-polished ice from shaded powder in the forest.
        float cycle=floor(-uv.y/${bt/2}.);
        float along=-uv.y-cycle*${bt/2}.-116.-13.*sin(1.63*cycle+uIceField.x);
        if(abs(along)<19. && dist<84.){
          float clearing=length((uv-glade.xy)/vec2(22.,51.));
          float lat=mod(uv.x-12.*sin(2.4*cycle+uIceField.y)-uIceField.z*along+13.5,27.)-13.5;
          vec2 pos=vec2(lat/uIceField.w,(along+2.*sin(.57*lat))/11.5);
          // A grazing pixel can span metres of the sheet. Filter the edge
          // over its footprint and drop subpixel chips, keeping the same
          // half-coverage contour as the grip calculation.
          float span=length(footprint);
          float detail=1.-smoothstep(.32,1.9,span);
          float rim=dot(pos,pos)+detail*(.13*sin(.74*uv.x-.92*uv.y)+.09*cos(1.82*uv.x+.53*uv.y));
          float aa=1./6.+min(.36,.115*span);
          float ice=smoothstep(-aa,aa,1.12-1./6.-rim-detail*(.38*drift.r+.18*ripple.g));
          ice*=smoothstep(1.,1.04,clearing)*(1.-smoothstep(45.,84.,dist));
          vec3 shine=reflect(-normalize(view),normalize(vNormalSnow+vec3(rough.x,0.,rough.y)*.15));
          float gloss=pow(max(0.,dot(shine,normalize(vec3(-.86,.68,.32)))),14.);
          float crack=texture2D(frostMap,uv*.128+drift.rg*.007).a;
          float azimuth=atan(shine.x,-shine.z);
          // Frost diffuses the reflection. Explicit mip levels avoid flashes
          // when adjacent fragments reflect different sides of a ridge.
          float blur=3.2+2.8*smoothstep(6.,44.,dist);
          vec3 sky=textureLod(skyMap,vec2(.5+azimuth*.36,.71+shine.y*.94),blur).rgb;
          vec4 woods=textureLod(canopy,vec2((azimuth+valley.y/177.+.36)*.4425,.61+shine.y*1.77),blur);
          sky+=smoothstep(.2,.82,valley.x)*(woods.rgb*vec3(.69,.81,.97)-sky*woods.a);
          vec3 glacier=mix(vec3(.44,.67,.85),vec3(.69,.85,.96),.54+variance*1.6);
          glacier=mix(glacier,sky,.31)+vec3(.26,.26,.23)*crack+.41*gloss+.31*drift.g;
          glacier+=smoothstep(.48,.97,rim)*.1+.2*ripple.r;
          glacier*=mix(vec3(.51,.68,.86),vec3(1.),mix(shadow,1.,reach));
          col=mix(col,glacier,ice);
        }
        // Corduroy and a pair of steel grouser impressions across the slope.
        float q=abs(mod(-uv.y,${bt}.)-${bt/2}.);
        if(q<4.4){
          float verge=q+.13*drift.r+.085*ripple.b;
          float road=1.-smoothstep(3.55,3.98,verge);
          float tread=1.-smoothstep(.48,.56,abs(q-1.22));
          float rib=sin(q*83.)*(1.-smoothstep(.01,.08,footprint.y));
          float bar=smoothstep(.22,.96,cos(uv.x*27.))*(1.-smoothstep(.06,.22,footprint.x));
          vec3 groomed=mix(vec3(.42,.61,.89),vec3(.895,.956,1.),mix(shadow,1.,reach));
          groomed+=.037*rib+.07*drift.b-tread*(.055+.135*bar);
          groomed-=.12*exp(-abs(q-1.74)*24.)+.17*exp(-abs(verge-3.46)*9.);
          col=mix(col,groomed,road*.84);
          col+=.076*exp(-abs(verge-3.95)*7.);
        }
        if(piste.z!=0.){
          float z=-uv.y-piste.y;
          if(z> -24. && z<${yt+46}.){
            float across=uv.x-trailX(z);
            float edge=roadEdge(vec2(uv.x,-uv.y))+.25*drift.r;
            float t=(1.-smoothstep(-.3,1.6,edge))*(1.-smoothstep(${yt+20}.,${yt+46}.,z));
            float lateral=mix(z,across,smoothstep(-20.,8.,z));
            float groom=.027*sin(69.*lateral)*(1.-smoothstep(.012,.07,footprint.x));
            float join=abs(mod(lateral,3.8)-1.9);
            float turns=abs(mod(across+.18*drift.g+3.1*sin(z*.18+across*.23),7.3)-3.65);
            float cut=.083*(1.-smoothstep(.02,.16,turns))+.048*(1.-smoothstep(.012,.09,join));
            vec3 packed=mix(vec3(.43,.64,.87),vec3(.882,.94,1.),mix(shadow,1.,reach));
            col=mix(col,packed+groom+.09*drift.r+.025*ripple.b-cut,t*.92);
            col-=.14*exp(-abs(edge-1.6)*2.6);
          }
        }
        if(skis.w!=0.){
          float back=skis.y+uv.y;
          float lateral=abs(uv.x-skis.x+skis.z*back);
          float distanceToSki=skis.w>0.?abs(lateral-.18):max(lateral-.054,0.);
          float trace=smoothstep(.04,.62,back)*(1.-smoothstep(8.,16.,back))*abs(skis.w);
          col-=trace*vec3(.236,.15,.058)*exp(-160.*distanceToSki*distanceToSki);
          col+=.059*trace*exp(-abs(distanceToSki-.103)*38.);
        }
        // Board contact and low-frequency occlusion in the folds of windpack.
        vec2 rel=uv-player.xw;
        vec2 tangent=vec2(sin(player.z),-cos(player.z));
        rel-=tangent*clamp(dot(rel,tangent),-.64,.64);
        col*=1.-.235*exp(-dot(rel,rel)*39.)*(1.-smoothstep(.05,.42,player.y-vSurface.y));
        // Ease glints to zero at their cell boundaries and below pixel size.
        vec2 crystal=uv*64., delta=fract(crystal)-.5;
        float sparkle=smoothstep(.96,1.,random(floor(crystal)));
        float glint=max(0.,1.-4.*dot(delta,delta));
        col+=.21*sparkle*glint*(1.-smoothstep(.008,.028,max(footprint.x,footprint.y)))*(1.-smoothstep(3.,7.,dist));
        col+=.037*(random(gl_FragCoord.xy)-.5)*(1.-smoothstep(2.,12.,dist));
        // Cold skylight takes over under the canopy, leaving sunlit glades.
        vec3 shelter=mix(vec3(.82,.89,.967),vec3(.938,.965,.996),shadow);
        col*=mix(vec3(1.),shelter,valley.x*valley.x);
        col=mix(col,vec3(.59,.76,.957),.9*smoothstep(26.,185.,dist));
        if(weather.y>0.){
          float sunlight=smoothstep(.15,.83,sin(uv.x*.34+uv.y*.21)+.5*sin(uv.y*.11-uv.x*.15));
          col*=1.+weather.y*sunlight*vec3(.22,.137,.055);
        }
        col=mix(col,vec3(.764,.844,.942),weather.x*.76*smoothstep(4.,72.,dist));
        gl_FragColor=vec4(col,1.);
      }
    `}),l=new vt(Py(),c);return l.frustumCulled=!1,l.receiveShadow=!0,l.renderOrder=-5,i.add(l),(h,u,f,d,m,v,g)=>{a(d,m);const p=g?.walker;s.glade.value.set(g?.x||0,g?-g.d-10:1e3,p?.x??1e6,p?-p.d:-1e6);let y=0;for(const _ of v)if(!(_.h||Math.abs(_.x-h.x)>43||_.d+h.z>66||_.d+h.z<-8)&&(s.holes.value.set([_.x,-_.d,1/_.rx,1/_.rz],y*4),++y===8))break;s.holeCount.value=y,o(h.x,-h.z,d),f?.kind==="skier"||f?.kind==="board"?s.skis.value.set(f.x,f.d,f.dx,(f.kind==="board"?-1:1)*Math.min(1,f.age*2,(f.end-f.d)*.33)):s.skis.value.w=0,s.at.value.set(h.x,-h.z),s.player.value.set(h.x,h.y,u,h.z)}}function Dy(i,e){let t=501;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=[],s=[],o=[];function a(d,m,v,g,p=!1){const y=r.length/3,_=m.clone().sub(d).normalize(),x=new U(_.y,-_.x,0).normalize(),E=x.clone().cross(_);for(const[T,A]of[[d,v],[m,g]])for(let C=0;C<4;C++){const b=C*Math.PI*.5,M=T.clone().addScaledVector(x,Math.cos(b)*A).addScaledVector(E,Math.sin(b)*A);r.push(M.x,M.y,M.z),p?s.push(.79,.88,1):s.push(.108,.076,.067)}for(let T=0;T<4;T++){const A=y+T,C=y+(T+1)%4;o.push(A,C,A+4,C,C+4,A+4)}}for(let d=0;d<11;d++){const m=2.4*d,v=.49+.61*n(),g=.29+n()*.54,p=new U(.13*Math.cos(m),-.13,.13*Math.sin(m)),y=new U(g*Math.cos(m)*.5,v*.54,g*Math.sin(m)*.5);a(p,y,.026,.014);for(let _=-1;_<2;_++){const x=m+_*.51,E=new U(g*Math.cos(x),v*(1-.23*n()),g*Math.sin(x));a(y,E,.015,.003);const T=y.clone().lerp(E,.58),A=T.clone().add(new U(.13*Math.cos(x+1.6),.21*n(),.13*Math.sin(x+1.6)));if(a(T,A,.008,.001),n()>.26){const C=y.clone().lerp(T,.3);C.y+=.023,a(C,T,.037+.019*n(),.019,!0),a(y,C,.016,.043,!0)}}}const c=new Ct;c.setAttribute("position",new ut(r,3)),c.setAttribute("color",new ut(s,3)),c.setIndex(o),c.computeVertexNormals();const l=new Hf({vertexColors:!0,side:an});l.onBeforeCompile=d=>{d.uniforms.observer={value:e},d.vertexShader=`uniform vec4 observer;
`+d.vertexShader.replace("#include <begin_vertex>",`
      vec3 deltaBush=instanceMatrix[3].xyz-vec3(observer.x,0.,observer.y);
      float distBush=length(deltaBush.xz);
      float guard=smoothstep(-1.,1.,dot(deltaBush.xz,observer.zw));
      float emerge=(1.-smoothstep(16.,24.,distBush))*max(guard,smoothstep(2.,5.,distBush));
      vec3 transformed=position*emerge;
    `)};const h=new ma(c,l,64);h.frustumCulled=!1,h.receiveShadow=!0,i.add(h);const u=new Ke,f=new U;return(d,m,v,g,p)=>{const y=jl(m-34,m+34,v-34,v+34,g);let _=0;for(const x of d){if(x.d<100||Math.abs(x.x-m)>31||Math.abs(x.d-v)>31)continue;const E=Qe((x.d-100)/730,0,1);if(x.w*837%1>.78*E)continue;const T=x.h*7,A=x.x+Math.cos(T)*1.76,C=x.d+Math.sin(T)*1.76;if(cd(y,A,C))continue;const b=(.57+.56*E)*(.69+.5*(x.h%1));if(u.makeRotationY(x.x).scale(f.set(b*1.22,b,b)),h.setMatrixAt(_++,u.setPosition(A,Vt(A,C,g,p),-C)),_===h.instanceMatrix.count)break}h.count=_,h.instanceMatrix.needsUpdate=!0}}function Uy(i,e){const t=new jf,n=[],r=[],s=[],o=[];function a(u,f,d,m,v,g){const p=n.length/3;for(const y of[u,f,d,m])n.push(...y),o.push(g);r.push(...v),s.push(p,p+1,p+2,p,p+2,p+3)}if(i==="crown"){const f=(d,m)=>[d-.5,m-.027,.063*(1-(d*2-1)**2)*(1-m)];for(let d=0;d<6;++d){const m=d/6,v=(d+1)/6;a(f(m,0),f(v,0),f(v,1),f(m,1),[m,0,v,0,v,1,m,1],1)}}else if(i==="base"){let f=function(d,m){const[v,g]=u[m],p=d*Math.PI/6,y=v*(1+.09*Math.sin(5*p));return[Math.cos(p)*y,g*(1+.08*Math.cos(3*p)),Math.sin(p)*y]};var c=f;const u=[[0,.006],[.092,.023],[.166,.013],[.363,-.004]];for(let d=0;d<12;d++)for(let m=0;m<3;m++)a(f(d,m),f(d+1,m),f(d+1,m+1),f(d,m+1),[0,m,0,m,0,m+1,0,m+1],.72-.23*Math.cos((d+.5)*Math.PI/6))}else if(i==="shade")for(let u=0;u<6;u++){const f=u/6,d=(u+1)/6;a([-.5,f,0],[.5,f,0],[.5,d,0],[-.5,d,0],[0,f,1,f,1,d,0,d],1)}else if(i==="bark"){let u=function(f,d){const m=f*Math.PI*.2,v=(.047+.004*Math.cos(m*3))*(1-2.4*d);return[v*Math.cos(m),d,v*Math.sin(m)-.012-.25*d]};var l=u;for(let f=0;f<10;f++){const d=f/10,m=(f+1)/10;a(u(f,-.02),u(f+1,-.02),u(f+1,.31),u(f,.31),[d,0,m,0,m,1,d,1],.71-.19*Math.cos((f+.5)*Math.PI*.2))}}else{let f=function(){return u=Math.imul(u,1664525)+1013904223|0,(u>>>0)/4294967296};var h=f;let u=341+e*17;const d=[48,29,53,30][e];for(let m=0;m<d;m++){const v=m*2.39996+.87*f(),g=.136+.784*(m+f())/d,p=(1-g*.82)*(.391+f()*.238),y=Math.sign(Math.cos(v))*(.36+.64*Math.abs(Math.cos(v)))*p,_=Math.sin(v)*p*.92,x=e===2&&f()<.72?0:(e%2?1:0)+(f()>.5?2:0),E=.866-.15*y/p+.06*f(),T=.5*(x%2),A=.5*Math.floor(x/2),C=(b,M)=>[y*b,g+p*(.243*(M-.61)+.039*b*(1-b)),_*b+p*(M-.5)*.124];for(let b=0;b<2;b++){const M=b*.5,P=M+.5,O=T+M*.49+.005,z=T+P*.49+.005,X=A+.005,L=A+.495;a(C(M,0),C(P,0),C(P,1),C(M,1),[O,X,z,X,z,L,O,L],E)}}}return t.setAttribute("position",new ut(n,3)),t.setAttribute("uv",new ut(r,2)),t.setAttribute("lum",new ut(o,1)),t.setIndex(s),t.instanceCount=0,t}function kh(i,e,t,n,r,s,o){const a=e==="base",c=e==="bough",l=e==="bark",h=e==="shade",u=Uy(e,t),f=new Kf(new Float32Array(7*(c?200:2250)),7).setUsage(Rl);u.setAttribute("plant",new wi(f,4,0)),u.setAttribute("form",new wi(f,3,4));const d=new Sn({uniforms:{atlas:{value:n},observer:{value:r},weather:o},side:an,defines:{[e.toUpperCase()]:1,MSAA:s},transparent:h||a,depthWrite:!h&&!a,alphaToCoverage:s&&!h&&!a,vertexShader:`
      ${Zh}
      attribute vec4 plant;
      attribute vec3 form;
      attribute float lum;
      uniform vec4 observer;
      varying vec2 st;
      varying vec3 factors;
      void main(){
        float h=plant.w, width=h*form.x;
        vec3 p=plant.xyz;
        vec2 delta=p.xz-observer.xy;
        float dist=length(delta);
        float forward=dot(delta,observer.zw);
        float across=abs(dot(delta,vec2(observer.w,-observer.z)));
        // A tree can be inside the lens frustum even when its trunk is behind
        // the board. Fade the entire crown, including branches, on approach.
        float guard=smoothstep(.025,max(.82,width*.74),forward)+smoothstep(width*.49+.7,width*.49+3.1,across);
        float alpha=min(1.,guard)*(1.-smoothstep(122.,163.,dist));
        #ifdef BOUGH
          alpha*=(1.-smoothstep(12.,27.,dist))*smoothstep(.72,2.2,forward);
        #endif
        #if defined(BARK) || defined(BASE)
          alpha=min(1.,guard*1.72)*(1.-smoothstep(24.,38.,dist));
        #elif defined(SHADE)
          alpha=1.-smoothstep(65.,94.,dist);
        #endif
        if(alpha<.005){
          gl_Position=vec4(3.,3.,3.,1.);
          return;
        }
        st=uv;
        #ifdef CROWN
          st.x=(form.y+mix(.004,.996,uv.x))*.25;
          // A traverse can expose the side of every distant tree at once.
          vec2 right=vec2(-observer.w,observer.z);
          p.xz+=(right*position.x+observer.zw*position.z)*width;
          p+=vec3(position.y*form.z*h,position.y*h,0.);
        #elif defined(BOUGH)
          p+=vec3(position.x*width+position.y*form.z*h,position.y*h,position.z*width);
        #elif defined(BARK)
          p+=vec3(position.x*width+position.y*form.z*h,position.y*h,position.z*width);
        #elif defined(BASE)
          p.xz+=position.xz*width;
          st.x=position.x;
          st.y=length(position.xz);
          p.y=elevation(p.x,-p.z)+position.y*h;
        #elif defined(SHADE)
          st.x=(form.y+mix(.004,.996,uv.x))*.25;
          p.xz+=vec2(.348,.937)*position.x*width+vec2(1.44+form.z,-.535)*position.y*h;
          p.y=elevation(p.x,-p.z)+min(.22,.06+dist*.0017);
          alpha*=smoothstep(12.,17.,length(p.xz-observer.xy+vec2(0.,8.)));
        #endif
        factors=vec3(alpha,lum,dist);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      uniform sampler2D atlas;
      uniform vec3 weather;
      varying vec2 st;
      varying vec3 factors;
      void main(){
        float coverage=factors.x;
        vec3 col;
        #ifdef BASE
          float ruffle=texture2D(atlas,st*vec2(.9,1.3)).r;
          float sun=smoothstep(.035,.18,st.y-st.x*.36+(ruffle-.5)*.2);
          col=mix(vec3(.24,.43,.69),vec3(.95,.98,1.),sun*.84+.08-.22*st.x);
          coverage*=(1.-smoothstep(.064,.26,st.y));

        #elif defined(BARK)
          float bark=texture2D(atlas,vec2(st.x,st.y*.23)).r;
          col=mix(vec3(.18,.14,.12),vec3(.51,.46,.39),bark)*factors.y;
          col+=.22*smoothstep(.72,.93,bark);
        #elif defined(SHADE)
          float tex=texture2D(atlas,st).a;
          col=vec3(.268,.493,.82);
          coverage*=tex*.56;
        #else
          vec4 tex=texture2D(atlas,st);
          coverage*=smoothstep(.19,.62,tex.a);
          if(coverage<.01)discard;
          col=tex.rgb*vec3(.967,1.014,1.084)*factors.y;
          float woods=smoothstep(90.,900.,-cameraPosition.z);
          col=mix(col,col*vec3(.75,.85,.98),woods*(1.-smoothstep(.16,.88,col.b)));
          col=mix(col,vec3(.646,.76,.897),.75*smoothstep(8.,168.,factors.z));
        #endif
        #if !defined(MSAA) && !defined(SHADE) && !defined(BASE)
          // Fixed screen-space coverage threshold for WebGL contexts without MSAA.
          if(coverage < fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))) discard;
          coverage=1.;
        #endif
        col=mix(col,vec3(.764,.844,.942),weather.x*.82*smoothstep(5.,74.,factors.z));
        col+=weather.y*vec3(.073,.051,.021)*smoothstep(8.,40.,factors.z);
        gl_FragColor=vec4(col,coverage);
      }
    `}),m=new vt(u,d);if(m.frustumCulled=!1,a&&(m.renderOrder=1),e==="crown"){m.castShadow=!0,d.map=n;const g=m.customDepthMaterial=new Vf({depthPacking:df,map:n,alphaTest:.42,side:an});g.onBeforeCompile=p=>{p.vertexShader=`attribute vec4 plant; attribute vec3 form;
`+p.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
          vMapUv.x=(form.y+mix(.004,.996,uv.x))*.25;`).replace("#include <begin_vertex>",`
          vec3 transformed=plant.xyz+
            vec3(position.y*form.z,position.y,0.)*plant.w+
            vec3(.348,0.,.937)*position.x*form.x*plant.w;`)}}i.add(m);const v=$h(d.uniforms);return(g,p,y,_,x)=>{v(_,x);let E=0;for(const T of g){if(c&&(t!==T.kind||Math.abs(T.x-p)>39||Math.abs(T.d-y)>39)||(a||l)&&(Math.abs(T.x-p)>47||Math.abs(T.d-y)>47)||h&&(Math.abs(T.x-p)>104||Math.abs(T.d-y)>104))continue;const A=f.array;A[E++]=T.x,A[E++]=T.y,A[E++]=-T.d,A[E++]=T.h,A[E++]=T.w,A[E++]=T.kind,A[E++]=T.lean}f.clearUpdateRanges(),E&&(f.addUpdateRange(0,E),f.needsUpdate=!0),u.instanceCount=E/7}}function Ny(i,e,t,n,r,s){e.anisotropy=t.anisotropy=2;const o=new at,a=["crown","bark","base","shade"].map(v=>kh(i,v,0,v==="crown"||v==="shade"?e:r,o,n,s));for(let v=0;v<4;v++)a.push(kh(i,"bough",v,t,o,n,s));a.push(Dy(i,o));let c,l,h,u,f,d=[],m=[];return{get nearby(){return m},get trees(){return d},refresh(v,g,p,y,_){const x=Math.floor(v/Ot),E=Math.floor(g/Ot);if(x!==c||E!==l||p!==h||u!==y||f!==_){f=_,u=y,c=x,l=E,h=p,d=My(x,E,p,y,_),m=d.filter(T=>Math.abs(T.x-x*Ot)<14&&Math.abs(T.d-E*Ot)<14);for(const T of a)T(d,x*Ot,E*Ot,p,y)}return m},look(v,g,p){o.set(v,-g,Math.sin(p),-Math.cos(p))}}}const ld=i=>Math.max(0,Math.min(1,i)),qr=(i,e,t)=>i+(e-i)*t;function Fy(){const e=new Uint8Array(65536),t=new Float32Array(16384);let n=92453;function r(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}for(let o=4;o<=128;o*=2){const a=Float32Array.from({length:o*o},r),c=(h,u)=>a[h%o+u%o*o],l=h=>h*h*(3-2*h);for(let h=0;h<128;h++)for(let u=0;u<128;u++){const f=u*o/128,d=h*o/128,m=Math.floor(f),v=Math.floor(d),g=l(f-m),p=l(d-v),y=u+h*128,_=qr(qr(c(m,v),c(m+1,v),g),qr(c(m,v+1),c(m+1,v+1),g),p);t[y]+=(_-.5)*Math.pow(4/o,.51),o===16&&(e[y*4+1]=255*_),o===128&&(e[y*4]=ld(.5+.61*t[y])*255,e[y*4+2]=255*_,e[y*4+3]=255)}}const s=new pa(e,128,128);return s.wrapS=s.wrapT=ri,s.generateMipmaps=!0,s.minFilter=Qn,s.magFilter=cn,s.needsUpdate=!0,s}const Oy=`
  #include <common>
  #include <packing>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  uniform sampler2D noiseMap;
`;function ud(i,e,t,n,r,s){const o=Ll.clone(Ce.lights);o.noiseMap={value:t},o.cursor={value:0};const a=new Sn({uniforms:o,lights:!0,transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform float cursor;
      ${n}
    `,fragmentShader:Oy+r}),c=new vt(e,a);return c.receiveShadow=!0,c.frustumCulled=!1,c.renderOrder=s,i.add(c),o.cursor}const zh=[[-.33,0,.56,0],[-.241,.019,.98,.36],[-.186,.047,1.1,.95],[-.151,.058,1.1,1],[-.121,.045,.18,1],[-.102,.004,0,1],[-.087,.001,.03,.99],[-.052,0,.22,.97],[.037,0,.31,.94],[.086,0,.43,.95],[.099,.008,.93,1],[.132,.053,1.2,1],[.168,.061,1.1,.98],[.206,.039,.3,.95],[.245,.013,.12,.85],[.276,.005,.25,.6],[.346,0,.55,0]],By=[[-.291,0,.53,0],[-.213,.017,.93,.58],[-.18,.042,1,1],[-.153,.016,.18,1],[-.141,.003,.02,1],[-.095,.001,.1,1],[-.068,.005,.35,1],[-.052,.026,.95,.97],[0,.03,.9,.95],[.054,.024,.52,.97],[.067,.006,.02,1],[.09,.001,.1,1],[.143,.004,.19,1],[.159,.019,.96,1],[.18,.044,1,1],[.225,.015,.25,.68],[.298,0,.45,0]];function ky(i,e,t){const r=zh.length,s=7,o=.105,a=new Ct,c=new Il(new Float32Array(132*r*s),s);c.setUsage(Rl),a.setAttribute("position",new wi(c,3,0)),a.setAttribute("profile",new wi(c,4,3));const l=[];for(let _=0;_<264;_++)for(let x=0;x<r-1;x++){const E=_%132*r+x,T=(_+1)%132*r+x;l.push(E,E+1,T,T,E+1,T+1)}a.setIndex(l),a.setDrawRange(0,0);const h=ud(i,a,t,`
    attribute vec4 profile;
    varying vec4 vProfile;
    varying float vFade;
    void main() {
      vec4 worldPosition = vec4(position, 1.);
      vec3 transformedNormal = mat3(viewMatrix) * vec3(0.,1.,0.);
      #include <shadowmap_vertex>
      vProfile = profile;
      float behind = cursor - profile.y;
      // The displaced banks rise as the tail clears the groove.
      vFade = smoothstep(.56,.89,behind) * (1.-smoothstep(10.,13.,behind));
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec4 vProfile;
    varying float vFade;
    void main() {
      vec3 grain = texture2D(noiseMap, vProfile.xy * vec2(2.1,1.4)).rgb - .5;
      float churn = smoothstep(.07,.18,abs(vProfile.x));
      float relief = dot(grain,vec3(.23,.36,.19)) * (.44 + churn);
      // Striations inside the pressed base of the groove.
      relief += .06 * (1.-churn) * (texture2D(noiseMap, vProfile.xy*vec2(4.,.4)).r-.5);
      float light = clamp(vProfile.z + relief, 0., 1.);
      float sun = getShadowMask();
      vec3 sheltered = mix(vec3(.151,.29,.58),vec3(.27,.466,.84),light);
      vec3 exposed = mix(vec3(.25,.448,.846),vec3(1.,.992,.956),light);
      float alpha = vProfile.w * vFade * (1. + churn * grain.g * .21);
      gl_FragColor = vec4(mix(sheltered,exposed,sun),clamp(alpha,0.,1.));
      #include <colorspace_fragment>
    }
  `,2);let u,f,d,m,v;function g(){u=f=d=0,c.clearUpdateRanges(),a.setDrawRange(0,0)}function p(_,x,E,T,A,C,b,M){const P=Math.cos(E),O=-Math.sin(E),z=e(_,x),X=e(_+P*.4,x+O*.4)-z,L=e(_-P*.4,x-O*.4)-z,D=1+(M?.075:-.24)*Math.abs(T),N=.53+A*.77;let B=u*r*s;for(const[W,Y,ee,Me]of M?By:zh){const we=(1-.37*Math.sign(W)*T)*N,Ue=Math.random()-.5,ze=M&&Math.abs(W)<.068?b:0,Z=Y*we*(1+Ue*.56)*(1-ze),ie=Math.sign(W)*Math.min(1,Math.abs(W)/.115)*.54*b,J=W*D+ie+Math.sign(W)*Math.max(0,Math.abs(W)-.1)*(we-.9+Ue*.61)*.46,le=b?e(_+P*J,x+O*J)-z:Math.abs(J)*(J<0?L:X)/.4;c.array[B++]=_+P*J,c.array[B++]=z+le+.015+Z,c.array[B++]=-x-O*J,c.array[B++]=W+ie,c.array[B++]=d,c.array[B++]=qr(ee,.26,ze)+Ue*Y*2.3,c.array[B++]=Me*C}c.addUpdateRange(u*r*s,r*s),m=_,v=x,u=(u+1)%132,f=Math.min(132,f+1)}function y(_){const x=Math.abs(_.skid),E=qr(_.heading,_.travel,x);(!f||Math.hypot(_.x-m,_.d-v)>10)&&(g(),p(_.x,_.d,E,_.edge,_.depth,_.flight?0:1-_.ice,x,_.skier));let T=Math.hypot(_.x-m,_.d-v);if(T<o)return;const A=(_.x-m)*o/T,C=(_.d-v)*o/T;for(;T>=o;)d+=o,p(m+A,v+C,E,_.edge,_.depth,_.flight?0:1-_.ice,x,_.skier),T-=o;c.needsUpdate=!0,h.value=d+T;const b=(r-1)*6;a.setDrawRange((f===132?u:0)*b,(f-1)*b)}return g(),{update:y,reset:g}}function Hh(i,e,t){const r=new jf;r.setAttribute("position",new ut([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new Kf(new Float32Array(15*960),15);s.setUsage(Rl);for(const[y,_]of["birth","motion","shape"].entries())r.setAttribute(_,new wi(s,4,y*4));r.setAttribute("terrain",new wi(s,3,12));const o=ud(i,r,e,`
    #include <packing>
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      uniform sampler2D directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
    #endif
    attribute vec4 birth, motion, shape;
    attribute vec3 terrain;
    varying vec2 vUV;
    varying float vHeight;
    varying vec4 vLight;
    varying float vSun;
    void main() {
      float t = cursor - birth.w;
      float age = t / motion.w;
      if (age >= 1. || age < 0.) {
        gl_Position = vec4(3.,3.,3.,1.);
        return;
      }
      bool mist = shape.x > 0.;
      float travel = t / (1. + t * (mist ? 1.3 : .31));
      vec3 centre = birth.xyz + motion.xyz * travel;
      bool shower = terrain.x < -10.;
      float drop = shower ? (mist ? 2.75 : 4.9)*t*t : (mist ? 2.65 : 4.9) * travel * t;
      centre.y -= drop;
      vec4 mv = viewMatrix * vec4(centre, 1.);
      float spin = shape.y + t * shape.z;
      vec2 uv = position.xy;
      float diameter = abs(shape.x) * (mist ? .27 + 1.28 * sqrt(age) : 1.);
      vec2 corner = mat2(cos(spin),sin(spin),-sin(spin),cos(spin)) * uv;
      float proximity = smoothstep(.43,1.68,-mv.z);
      float opacity = shape.w * proximity * (1. - smoothstep(mist ? .13 : .52,1.,age));
      opacity *= smoothstep(0.,mist ? .045 : .013,t);
      vUV = uv;
      vLight = vec4(dot(corner,vec2(-.8,.61)),shape.x,opacity,shape.y);
      // Sample the sun on the billboard face, including branch and rider shadows.
      vec3 offset = vec3(corner*diameter,0.) * mat3(viewMatrix);
      vec4 worldPosition = vec4(centre + offset,1.);
      // Fade against the local snow surface instead of slicing puffs at the ground.
      vHeight = .044 + terrain.x*travel - drop + offset.y
        - dot(offset.xz, terrain.yz);
      if(shower){
        vHeight = centre.y-terrain.y+offset.y;
        vLight.z *= smoothstep(2.6,5.1,-mv.z);
      }
      vec3 transformedNormal = mat3(viewMatrix) * vec3(0.,1.,0.);
      #include <shadowmap_vertex>
      vSun = 1.;
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        vec3 lightUV = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
        float depth = unpackRGBAToDepth(texture2D(directionalShadowMap[0], lightUV.xy));
        vSun = step(lightUV.z + directionalLightShadows[0].shadowBias,depth);
      #endif
      if(shower)vSun = .34 + .66*vSun;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec2 vUV;
    varying float vHeight;
    varying vec4 vLight;
    varying float vSun;
    void main() {
      bool mist = vLight.y > 0.;
      vec3 n = texture2D(noiseMap, vUV + vec2(vLight.w, .26 * vLight.w)).rgb - .5;
      float dist = dot(vUV, vUV) * 4.;
      float alpha, illum;
      if (mist) {
        float cloud = 1. - dist + dot(n,vec3(.89,.34,.19));
        alpha = smoothstep(.05,1.13,cloud) * (1. - smoothstep(.37,1.,dist));
        alpha *= smoothstep(.003,.128,vHeight);
        illum = .48 + .99*vLight.x + .39*n.r + .41*n.g + .38*n.b;
      } else {
        alpha = 1. - smoothstep(.22,.96,dist + n.r*.64+n.g*.48);
        illum = .77 + vLight.x + .58 * sin(vLight.w);
      }
      alpha *= vLight.z;
      if (alpha < .012) discard;
      vec3 color = mix(vec3(.30,.494,.84),vec3(1.09,1.085,1.13),vSun);
      color *= mix(vec3(.19,.365,.779),vec3(1.),clamp(illum,0.,1.));
      gl_FragColor = vec4(color,alpha);
      #include <colorspace_fragment>
    }
  `,3);let a,c,l,h,u,f,d;const m=Math.random;function v(){o.value=0,a=c=l=0,h=u=null,f=d=0,s.clearUpdateRanges(),r.instanceCount=0}function g(y,_,x){const T=y.w*y.h*.39/Math.hypot(_,x),A=y.x-_*T,C=y.d-x*T,b=t(A,C),M=y.y+Math.min(4.4,.34*y.h);for(let P=0;P<104;P++){const O=P<14,z=a*15;s.array.set([A+(m()-.5)*.76,M+m()*.47,-C+(m()-.5)*.57,o.value+m()*(O?.34:.24),1.35*m()-.45,-m()*(O?2.45:3.1),m()-.5,O?1.48:1.04,O?.36+.56*m():-(.022+.121*m()**3),m()*6.28,m()*3,O?.24+.26*m():.74+m()*.26,-11,b,0],z),a=(a+1)%960}r.instanceCount=Math.min(960,r.instanceCount+104),s.addUpdateRange(0,960*15),s.needsUpdate=!0}function p(y,_){if(o.value+=y,_.idle)return;const x=_.x-(h??_.x),E=_.d-(u??_.d);h=_.x,u=_.d;const T=Math.abs(_.edge),A=ld(_.speed/18),C=(.24+.76*T)*(.5+.5*A)*(.63+.62*_.depth),b=_.fall>0&&f===0,M=_.fall>.5&&f===1,P=_.landing>.23&&!d;if(d=_.landing||0,_.flight)return;P&&(c+=17*_.landing,l+=98*_.landing);const O=b||M,z=Math.hypot(x,E)*(1-_.fall)*(1-(_.ice||0)*.96);if(z>10)return;const X=_.skid||0,L=Math.abs(X);if(c+=z*(4.5+6.3*C+7*L),l+=z*(25+40*C+14*L),O&&(c+=b?22:14,l+=b?150:95,f++),c<1&&l<1)return;const D=Math.sin(_.heading+X),N=Math.cos(_.heading+X),B=Math.sin(_.heading+.26*X),W=Math.cos(_.heading+.26*X),Y=t(_.x,_.d),ee=t(_.x+1,_.d)-Y,Me=t(_.x,_.d+1)-Y,we=a;function Ue(ze){const Z=O||P?0:m(),ie=m()*2<1+(O?0:.83*_.edge)?-1:1,J=!O&&!P,le=qr(J&&ze?.46:M?-.41:.13,-.39,L)+m()*(.49+.66*L),ce=ie*((J?_.skier?.111:.137:.06)+m()*.073)+(M?.67*_.side:0),de=-D*le+N*ce-x*Z,pe=-N*le-D*ce-E*Z,I=O?M?5:8:P?4:1.05+6.75*C+2.8*L,te=ie*I*(.31+m()*(ze?.7:1.04)),j=O?7*(m()-.3):_.speed*(.2+m()*.33),Q=(O?M?3.5:5.3:P?4:1.08+5.2*C)*(.36+.78*m())*(ze?.78:1),ne=B*j+W*te,ve=W*j-B*te;let re=a*15;const ue=s.array;ue[re++]=_.x+de,ue[re++]=Y+ee*de+Me*pe+.044,ue[re++]=-_.d-pe,ue[re++]=o.value-y*Z,ue[re++]=ne,ue[re++]=Q+ee*ne+Me*ve,ue[re++]=-ve,ue[re++]=ze?.51+.45*m():.28+.49*m(),ue[re++]=ze?(.48+.69*C+.23*O)*(.69+.7*m()):-(.008+.03*m()**3),ue[re++]=m()*6.28,ue[re++]=ie*(1.7+3*m()),ue[re++]=ze?.49+.34*m():.65+.35*m(),ue[re++]=Q,ue[re++]=ee,ue[re++]=-Me,a=(a+1)%960,r.instanceCount=Math.min(960,r.instanceCount+1)}for(;c>=1;)Ue(!0),c--;for(;l>=1;)Ue(!1),l--;a>we?s.addUpdateRange(we*15,(a-we)*15):(s.addUpdateRange(we*15,(960-we)*15),a&&s.addUpdateRange(0,a*15)),s.needsUpdate=!0}return v(),{update:p,reset:v,shed:g}}function zy(i,e){const t=Fy(),n=ky(i,e,t),r=Hh(i,t,e),s=Hh(i,t,e);let o=!1,a=0;return{reset(){a=0,n.reset(),r.reset(),s.reset()},update(c,l,h,u){if(!l.fall&&l.age>=a){const f=Math.sin(l.travel),d=Math.cos(l.travel);for(const m of u){const v=m.x-l.x,g=m.d-l.d,p=Math.abs(v*d-g*f),y=v*f+g*d;if(!(m.h<4||y<5.4||y>Math.min(11,l.speed*.66+3)||p<1||p>3.9)){r.shed(m,v,g),a=l.age+2.8+Math.random()*1.8;break}}}h?.kind==="skier"||h?.kind==="board"?(s.update(c,{...h,speed:(l.impact||l.speed)*.8,heading:Math.atan(h.dx),edge:h.dx,depth:.43,fall:0}),o=!0):o&&(s.reset(),o=!1),!l.idle&&!l.fall&&n.update(l),r.update(c,l)}}}const{abs:yi,cos:$l,sin:io,hypot:hd}=Math,ml=[{x:0,d:0,turn:.24,size:1.04,coat:16728369},{x:1.15,d:.91,turn:-1.24,size:.95,coat:1820074,board:!0},{x:2.29,d:1.13,turn:-.83,size:1.01,coat:16760862},{x:4.29,d:-.72,turn:-1.83,size:.92,coat:12770047,board:!0},{x:3.34,d:.44,turn:-1.31,size:.98,coat:2319048}],Hy=["Сюда!","Сбор группы здесь!"],Vh={skier:"Лыжня на втором этаже!",board:"Две лыжи над одной доской!",cat:"Ратрак? Брал и выше!",group:"Сбор группы? Я пролётом!"};function mc(i,e,t,n,r,s){return!i.flight||i.air+Vt(i.x,i.d,i.seed,i.route)-Vt(t,n,i.seed,i.route)<r?!1:(i.d>=n&&i.d-n<.24&&yi(i.x-t)<s&&(i.overflight=e),!0)}function Vy(i,e,t,n){const r=t-i.d,s=t-r*.78,o=i.x+Qe(7*io(i.travel),-3,3);for(const a of[0,.9,-.9,1.8,-1.8,3,-3,4,-4])for(const c of[.126,.15,.097,.18,.21,.08])for(const l of[n,-n]){const h=l*c,u=o+a;let f=t+29;for(const d of e)if(!(d.d<s-1.6||d.d>f+2)&&(yi(d.x-u-h*(d.d-t))<1.17&&(f=d.d-1.6),f<t+5))break;if(f>=t+5)return{kind:i.skier?"board":"skier",d:s,x:u+(s-t)*h,dx:h,end:f,age:0}}}function Gh(i,e,t,n){const r=e-i.x,s=t-i.d,o=io(i.travel+i.skid),a=$l(i.travel+i.skid),c=Math.max(0,yi(r*o+s*a)-.38),l=r*a-s*o;return c*c+l*l<n*n}const Wh=i=>2.15+1.65*Qe((i-12)/9.5,0,1);function Gy(i,e,t,n){const r=Qe(i.speed*$l(i.travel),6,21),s=i.x+Qe(7*io(i.travel),-3,3),o=t==="hare",a=o?1.15:r*.55,c=o?r*.82+5.6:9.5,l=o?.84:c/(r-a),h=o?2.45:l+1;for(const u of[n,-n]){const f=u*(o?5.8:a*.35);for(const d of[0,1.8,-1.8,3.8,-3.8]){const m=s-f*l+(o?0:u*1.59),v=i.d+c+d;if(e.every(p=>{if(p.d<v-1||p.d>v+h*a+1)return!0;const y=Qe(((p.x-m)*f+(p.d-v)*a)/(f*f+a*a),0,h);return hd(p.x-m-y*f,p.d-v-y*a)>(o?.65:1.04)}))return{kind:t,x:m,d:v,vx:f,vd:a,age:0,duration:h}}}}function Wy(i=()=>{}){let e,t,n,r,s;function o(u){e=u,t=0,r=null,s=-1,n=null}function a(u,f){const d=Math.floor(t/3),m=t%3,v=d*bt,g=Math.imul(e+t,2654435761)>>>30&1?1:-1,p=v+(m===0?74:m===1?bt/2:Kl),y=p-u.d;if(!(y>(m===0?54:m===1?70:60))&&(t++,!(y<12||Kr(u.route,u.x,p,44))))if(m===1){const _=g*Wh(u.speed),x=y/Math.max(10,u.speed*.97);n={kind:"cat",x:u.x+Qe(9*io(u.travel),-4,4)-_*x,d:p,vx:_,age:0,distance:0}}else if(m===2&&d%2===0)n={kind:"group",x:u.x+g*1.72,d:p,sign:g,call:0,age:0};else{const _=(Math.imul(e+t,1831565813)>>>29)-3.5;n=Vy(u,f,p+_,g)}}function c(u,f,d){const m=Math.floor(u.d/bt),v=u.d-m*bt,g=v>=308?2:v>=178?1:0,p=m*3+g;if(!u.fall&&p>s&&(g!==0||v>=4)){s=p;const y=Math.imul(e+p,2654435761)>>>0;(y>>>24)/256<(g===0?m===0?.34:0:m===0?1:g===1?.49:.56)&&!r&&Math.abs(u.travel)<.91&&!(g===2&&u.kicker)&&(r=Gy(u,d,g===2?"ski":"hare",y&32768?1:-1))}r&&(r.x+=r.vx*f,r.d+=r.vd*f,r.age+=f,(r.age>=r.duration||r.d<u.d-2)&&(r=null))}function l(u,f,d){if(u.joined)return;if(u.onTrail||Kr(u.route,u.x,u.d,7)){n=r=null;return}u.fall||a(u,d),c(u,f,d);const m=n;if(m)if(m.age+=f,m.kind==="skier"||m.kind==="board"){const v=(Vt(m.x-m.dx,m.d-1,e,u.route)-Vt(m.x+m.dx,m.d+1,e,u.route))*.5,g=.78*(u.fall?u.impact:u.speed)*f/hd(1,v);if(m.x+=m.dx*g,m.d+=g,m.d>m.end||m.d<u.d-3){n=null;return}!u.fall&&Gh(u,m.x,m.d,.62)&&!mc(u,m.kind,m.x,m.d,1.63,.49)&&no(u,m.x>u.x?-1:1,m.kind)}else if(m.kind==="cat"){if(u.fall||(m.vx=Rn(m.vx,Math.sign(m.vx)*Wh(u.speed),.9,f)),m.distance+=f*yi(m.vx),m.x+=f*m.vx,m.d<u.d-3){n=null;return}const v=yi(u.x-m.x)<3.7+.34*yi(io(u.travel+u.skid));!u.fall&&v&&yi(m.d-u.d)<2.13+.34*yi($l(u.travel+u.skid))&&!mc(u,"cat",m.x,m.d,3.18,3.42)&&no(u,m.x>u.x?-1:1,"cat")}else{if(m.d<u.d-4){n=null;return}if(u.fall)return;const v=(m.d-u.d)/u.speed;v>0&&m.call<2&&v<(m.call===0?2.85:1.82)&&yi(m.x-u.x)<16&&i(m.call++,m.x-u.x);for(const g of ml){const p=m.x+m.sign*g.x,y=m.d+g.d;if(!(!Gh(u,p,y,.71)||mc(u,"group",p,y,1.77*g.size,.53))){u.joined=!0,u.reason="group",u.air=u.flight=u.vy=0,u.speed=u.edge=u.turnRate=0;return}}}}function h(u,f,d){l(u,f,d),u.overflight&&(!u.flight||u.joined)&&(!u.fall&&!u.joined&&(u.badge=u.overflight,u.badgeUntil=u.age+2.6),u.overflight="")}return{reset:o,update:h,get current(){return n},get detail(){return r}}}const{PI:Zl,sin:Rs,cos:fd}=Math;function Cs(i,e){const t=[],n=[],r=[],s=new qe,o=12;for(const[l,h]of e)for(let u=0;u<h.length;u++){const[f,d,m,v,g]=h[u],p=t.length/3;s.setHex(g);for(let y=0;y<o;y++){const _=2*Zl*y/o;if(t.push(f,d+m*fd(_),l+v*Rs(_)),n.push(s.r,s.g,s.b),!u)continue;const x=p+y,E=p+(y+1)%o;r.push(x-o,E-o,x,x,E-o,E)}}const a=new Ct;a.setAttribute("position",new ut(t,3)),a.setAttribute("color",new ut(n,3)),a.setIndex(r),a.computeVertexNormals();const c=new vt(a,i);return c.castShadow=c.receiveShadow=!0,c}function Xy(){const i=new Jn({vertexColors:!0,roughness:.94}),e=16118763,t=11777210,n=3156529,r=10064789,s=new Mn,o=Cs(i,[[0,[[-.47,.05,0,0,e],[-.42,.09,.062,.072,e],[-.34,.075,.05,.058,t],[-.31,.04,0,0,t]]],[0,[[-.4,.015,0,0,t],[-.36,.018,.112,.099,t],[-.25,.04,.176,.145,e],[-.11,.048,.174,.139,e],[.04,.024,.139,.118,t],[.16,.024,.124,.101,e],[.23,.082,.08,.08,t],[.28,.13,0,0,e]]],[0,[[.12,.12,0,0,t],[.17,.145,.096,.088,e],[.24,.15,.115,.099,e],[.3,.148,.093,.092,t],[.36,.12,.064,.071,e],[.406,.131,.028,.04,e],[.413,.134,.019,.025,n],[.42,.134,0,0,n]]],...[-.088,.088].map(c=>[c,[[.267,.17,0,0,n],[.287,.17,.021,.015,n],[.31,.17,0,0,n]]])]);s.add(o);const a=[];for(const c of[-1,1]){const l=Cs(i,[[0,[[0,0,.032,.018,t],[.083,0,.044,.026,e],[.185,-.01,.035,.021,r],[.212,-.014,.028,.018,n],[.254,-.021,0,0,n]]]]);l.position.set(.204,.216,c*.044),l.rotation.y=c*.16;const h=Cs(i,[[0,[[-.14,-.013,0,0,r],[-.095,-.023,.102,.049,e],[0,-.045,.123,.068,e],[.059,-.079,.062,.046,t],[.071,-.122,.05,.037,t],[.18,-.147,.031,.032,e],[.209,-.146,0,0,t]]]]);h.position.set(-.231,-.028,c*.091);const u=Cs(i,[[0,[[-.049,-.037,0,0,r],[0,-.051,.081,.039,t],[.043,-.104,.047,.03,e],[.14,-.131,.024,.023,e],[.165,-.13,0,0,r]]]]);u.position.set(.131,-.065,c*.064),o.add(h,u,l),a.push({ear:l,rear:h,front:u,side:c})}return{root:s,hop(c){const l=c/.47%1,h=Zl*l;o.position.y=.211+1.01*l*(1-l),o.rotation.z=.24*fd(h),o.scale.x=.94+.15*Rs(h);for(const{ear:u,rear:f,front:d,side:m}of a)u.rotation.z=2.03+.51*Rs(h)+.15*m,f.rotation.z=-1.42*Rs(h*1.1)+.09*m,d.rotation.z=-.49+.66*Rs(h)+.14*m}}}function qy(){const s=Cs(new Jn({vertexColors:!0,roughness:.38}),[[0,[[-.92,.093,0,0,1515829],[-.89,.074,.009,.061,1515829],[-.8,.027,.014,.068,16722204],[-.63,.013,.012,.066,16722204],[-.62,.013,.012,.066,16764200],[-.48,.018,.015,.062,16764200],[-.47,.018,.015,.062,1515829],[-.21,.021,.016,.054,1515829],[0,.025,.018,.051,16722204],[.4,.016,.014,.058,16722204],[.68,.016,.012,.07,16722204],[.69,.019,.013,.07,13687520],[.73,.029,.012,.073,13687520],[.74,.031,.012,.073,16722204],[.85,.092,.01,.067,16722204],[.92,.145,0,0,1515829]]],[0,[[-.36,.04,0,0,3555416],[-.32,.049,.036,.048,3555416],[-.25,.059,.044,.044,1515829],[-.218,.085,.064,.05,1515829],[-.18,.087,.063,.049,16764200],[-.14,.074,.034,.045,1515829],[-.137,.071,0,0,1515829]]],[0,[[.077,.064,0,0,1515829],[.082,.071,.036,.043,1515829],[.119,.083,.05,.05,1515829],[.16,.064,.037,.048,13687520],[.237,.054,.03,.04,1515829],[.25,.042,0,0,1515829]]]]);s.rotation.y=Zl/2;const o=new Mn;return o.add(s),o}const Ss=new U;function wn(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Ss.copy(e),Ss[n]=0,Ss.normalize();const l=.5*o/(o+a),h=1-Ss.angleTo(i)/c;return Math.sign(Ss[t])===1?h*l:a/(o+a)+l+l*(1-h)}class Jl extends Xi{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new U,l=new U,h=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new U,g=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[y+0]=wn(v,l,"z","y",s,n),d[y+1]=1-wn(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[y+0]=1-wn(v,l,"z","y",s,n),d[y+1]=1-wn(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[y+0]=1-wn(v,l,"x","z",s,e),d[y+1]=wn(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),d[y+0]=1-wn(v,l,"x","z",s,e),d[y+1]=1-wn(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),d[y+0]=1-wn(v,l,"x","y",s,e),d[y+1]=1-wn(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[y+0]=wn(v,l,"x","y",s,e),d[y+1]=1-wn(v,l,"y","x",s,t);break}}static fromJSON(e){return new Jl(e.width,e.height,e.depth,e.segments,e.radius)}}function Yy(){const i=document.createElement("canvas");i.width=1024,i.height=192;const e=i.getContext("2d");e.fillStyle="#ebf5ff",e.beginPath(),e.moveTo(0,40);for(let n=0;n<1024;n+=5)e.lineTo(n,33+Math.sin(n*.07)*5+Math.cos(n*.018)*19+Math.sin(n*3)*3);e.lineTo(1024,192),e.lineTo(0,192),e.fill(),e.fillStyle="#94b6e4",e.beginPath(),e.moveTo(6,180),e.lineTo(220,0),e.lineTo(428,180),e.lineTo(358,180),e.lineTo(217,68),e.lineTo(104,180),e.fill(),e.fillStyle="#321a56",e.font="italic 1000 88px sans-serif",e.fillText("ЙЕТИ ФРИРАЙД",258,149,742);const t=new va(i);return t.colorSpace=Ht,t.anisotropy=4,t}function jy(i){const e=new Mn,t=[],n=[],r=Yy(),s=7418285,o=5318787,a=1054503,c=5793924,l=10399427,h=1454930,u=16120319,{sin:f,cos:d,PI:m}=Math;function v(L,D,N=!1){const B=new qe(D),W=L.attributes.position,Y=[];for(let Me=0;Me<W.count;Me++){if(N){const we=(W.getY(Me)-1.75)/1.08;B.set(726574).lerp(new qe(7847145),Math.max(0,we)*.79)}Y.push(B.r,B.g,B.b)}L.setAttribute("color",new ut(Y,3)),L.deleteAttribute("uv"),(N?n:t).push(L.index?L.toNonIndexed():L)}function g(L,D,N,B,W,Y,ee,Me=.04){const we=Me>0?new Jl(W,Y,ee,1,Me):new Xi(W,Y,ee);v(we.translate(D,N,B),L)}function p(L,D,N,B=0,W=.015){const Y=new Ff(D.map(Me=>new Ae(...Me))),ee=new Ol(Y,{depth:N,bevelEnabled:W>0,bevelSize:W,bevelThickness:W,bevelSegments:1});v(ee.translate(0,0,B-N/2),L,L===h)}function y(L,D,N,B=.021){const W=new U(...D),Y=new U(...N),ee=new If(W,Y);v(new Bl(ee,1,B,6,!1),L)}function _(L,D,N,B,W,Y){v(new Ks(W,W,Y,16).rotateX(m/2).translate(D,N,B),L)}g(a,-.24,.99,0,5.67,.43,2.54,.12),g(o,-1.47,1.96,0,3.26,1.86,2.44,.15),g(s,-1.47,2.8,0,3.29,.21,2.47,.095),g(u,-1.55,2.905,-.02,3.12,.128,2.35,.064),p(s,[[.25,1.09],[2.64,1.09],[2.8,1.37],[2.71,1.75],[2.17,2.76],[.24,2.76]],2.42,0,.074),p(a,[[2.16,2.72],[2.22,2.7],[2.74,1.7],[2.65,1.69]],2.32),p(h,[[2.21,2.65],[2.255,2.65],[2.717,1.79],[2.66,1.79]],2.19),g(s,1.21,2.79,0,2.19,.16,2.59,.07),g(u,1.16,2.877,.05,2.02,.11,2.4,.05),g(a,1.26,2.876,.05,.79,.095,1.15,.04);for(const L of[-1,1]){const D=L*1.25;g(s,-1.47,1.47,L*1.221,3.04,.71,.043,.018);for(let Y=0;Y<3;Y++){const ee=-2.49+Y*1.016;g(a,ee,2.273,L*1.218,.924,.78,.08,.04),p(h,[[ee-.413,1.948],[ee+.413,1.948],[ee+.413,2.593],[ee-.413,2.593]],.036,L*1.258),y(c,[ee-.41,2.405,D*1.04],[ee+.41,2.405,D*1.04],.012)}p(a,[[.47,1.87],[2.53,1.87],[2.106,2.65],[.47,2.65]],.045,D*1.03),p(h,[[.532,1.936],[2.43,1.936],[2.065,2.59],[.532,2.59]],.02,D*1.056,.008),y(a,[1.36,1.89,D*1.075],[1.24,2.634,D*1.075],.027),y(a,[2.734,1.745,L*.55],[2.512,2.207,L*.91],.019),y(a,[2.55,2.16,L*1.01],[2.397,2.439,L*.26],.015),y(a,[2,2.68,D],[2.11,2.63,D*1.31],.034),g(a,2.129,2.45,D*1.3,.163,.42,.18,.062),g(a,.646,1.776,D*1.037,.214,.051,.056,.02),g(c,.23,1.905,D*1.03,.044,1.618,.037,0),y(a,[-2.92,3.06,L*1.12],[-.07,3.06,L*1.12],.027);for(const Y of[-2.92,-1.28,-.07])y(a,[Y,2.86,L*1.12],[Y,3.08,L*1.12],.024);g(16751115,2.76,1.49,.79*L,.093,.162,.52),g(16776652,2.789,1.49,.74*L,.083,.15,.29),g(16726048,-3.086,2.38,1.06*L,.1,.547,.121);for(let Y=0;Y<8;Y++)g(a,-.64+.086*Y,1.446,D,.049,.46,.075,0);g(c,-1.47,1.128,D,3.126,.074,.144,.016),g(c,1.389,1.117,D,2.284,.074,.143,.016);for(const Y of[-2.982,-1.982,-.957,-.015]){g(3611485,Y,1.503,D,.024,.65,.025,0);for(const ee of[1.32,1.71])g(l,Y,ee,D*1.013,.064,.043,.039,0)}if(L>0)for(const Y of[1.35,1.74,2.19,2.606])y(c,[-3.195,Y,-.55],[-3.195,Y,.12]);g(16751891,-2.889,1.21,D*1.03,.168,.06,.03,0),g(16751891,2.384,1.18,D*1.045,.169,.065,.044,0);const N=new vt(new gr(2.27,.46),new Jn({map:r,alphaTest:.5}));N.position.set(1.466,1.42,L*1.293),N.rotation.y=L>0?0:m,e.add(N);const B=L*1.246,W=[];for(let Y=0;Y<18;Y++){const ee=Y/18*m*2;W.push([-.25+Math.sign(d(ee))*2.275+.464*d(ee),.487+.464*f(ee)])}p(a,W,1.006,B,.016);for(const Y of[.109,.86])g(c,-.25,Y,1.756*L,4.52,.04,.034,0);for(let Y=0;Y<6;Y++){const ee=-2.51+Y*.901;for(const[Me,we,Ue]of[[2372165,.355,1.766],[c,.252,1.785],[a,.202,1.812],[l,.094,1.838]])_(Me,ee,.47,L*Ue,we,.042);for(let Me=0;Me<6;Me++){const we=m*Me/3;g(l,ee+.15*d(we),.47+.15*f(we),1.843*L,.029,.029,.019,0)}}y(c,[2.078,.72,L*.76],[3.22,.39,L*1.31],.089),y(l,[2.36,.975,L*.76],[3.23,.439,L*1.25],.045)}for(const L of[-.55,.12])y(c,[-3.195,1.125,L],[-3.195,2.813,L],.027);p(c,[[3.15,.097],[3.383,.097],[3.297,.312],[3.31,.66],[3.404,.87],[3.29,.87],[3.167,.68]],3.93),g(l,3.367,.884,0,.125,.065,3.987,.024),g(u,3.37,.136,0,.154,.172,3.9,.064),g(a,.591,2.934,0,.253,.14,.261,.034);const x=new vt(wh(t),new Jn({vertexColors:!0,roughness:.55,metalness:.09}));x.castShadow=x.receiveShadow=!0,e.add(x);const E=new vt(wh(n),new Jn({vertexColors:!0,roughness:.19,metalness:.18}));e.add(E);for(const L of[x,E]){const D=L===E;L.material.customProgramCacheKey=()=>D?"windshield":"coachwork",L.material.onBeforeCompile=N=>{N.uniforms.taiga={value:i},N.vertexShader=`varying vec3 localPos;
`+N.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;localPos=position;"),N.fragmentShader=`varying vec3 localPos; uniform sampler2D taiga;
`+N.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 uv=vec2(localPos.x+localPos.z,localPos.y);
          vec3 q=fract(vec3(floor(uv*149.),floor(uv.x*67.))*.1031);
          q+=dot(q,q.yzx+33.33);
          float grain=fract((q.x+q.y)*q.z);
          ${D?`
            vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            vec3 landscape=texture2D(taiga,vec2(.5+atan(ray.x,-ray.z)*.26,.66+ray.y)).rgb;
            outgoingLight=mix(outgoingLight,vec3(.16,.36,.66)*landscape,.52);
            outgoingLight+=.04*grain*grain;`:`
            float h=localPos.y;
            float snow=exp(-abs(h-1.11)*4.)+.4*exp(-abs(h-.09)*7.);
            outgoingLight*=.92+.19*grain;
            outgoingLight+=vec3(.52,.63,.74)*smoothstep(.97-.48*snow,1.,grain)*snow;
          `}
          #include <opaque_fragment>`)}}const T=new vt(new Ks(.102,.132,.179,12),new Jn({color:16751380,emissive:16734208}));T.position.set(.591,3.085,0),e.add(T);const A=58,C=4.55,b=.49,M=m*b,P=2*(C+M),O=new ma(new Xi(.091,.067,1.148),new Jn({color:9939136,roughness:.53,metalness:.26}),2*A),z=new Ke;e.add(O);function X(L,D=0){T.material.emissiveIntensity=.33+4*Math.max(0,d(L*9))**6;for(let N=0;N<A;N++){const B=(N*P/A+D)%P,W=B<C+M?1:-1,Y=W===1?B:B-C-M,ee=Math.max(0,(Y-C)/b),Me=-.25+W*(Math.min(C,Y)-C/2+b*f(ee)),we=.487+W*b*d(ee);z.makeRotationZ(-ee),O.setMatrixAt(N,z.setPosition(Me,we,1.246)),O.setMatrixAt(N+A,z.setPosition(Me,we,-1.246))}O.instanceMatrix.needsUpdate=!0}return X(0),{root:e,animate:X}}const{PI:gc,abs:tr,sin:jn}=Math,Xh=new U,Ky=new U(0,1,0),nr=new U;function Fi(i,e){const t=new Set;return e.visible=!1,i.add(e),e.traverse(n=>{if(!n.material||t.has(n.material))return;n.isSkinnedMesh&&(n.material=n.material.clone());const r=n.material.onBeforeCompile;n.material.onBeforeCompile=s=>{r(s),s.fragmentShader=s.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if(opacity<1. && opacity<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
      `)},t.add(n.material)}),n=>{if(e.visible=n>0,e.visible)for(const r of t)r.opacity=n}}async function $y(i,e,t,n,r){function s(L,D,N,B){L.position.set(D,r(D,N)+.006,-N),Xh.set(r(D-.55,N)-r(D+.55,N),1.1,r(D,N+.55)-r(D,N-.55)).normalize(),L.quaternion.setFromUnitVectors(Ky,Xh),L.rotateY(B)}const o=jy(n),a=new Mn,c=await Promise.all(ml.map(async L=>{const D=await cr({source:(L.board?e:t).asset,skier:!L.board,coat:L.coat});return D.setLite(!0),D.root.scale.setScalar(L.size),a.add(D.root),D})),l=Fi(i,a),h=Fi(i,t.root),u=Fi(i,o.root),f=await cr({source:e.asset}),d=Fi(i,f.root),m=await cr({source:e.asset,hiking:!0,coat:16009497}),v=Fi(i,m.root);m.setLite(!0);function g(L){const D=L.kicker;if(!D?.walker){v(0);return}const N=L.age-D.born,{x:B,d:W}=D.walker,Y=Math.hypot(L.x-B,L.d-W);if(v(Qe(Math.min((W-L.d+3)*.65,(66-Y)*.07),0,1)),!m.root.visible)return;const ee=D.fired?Qe((L.age-D.fired)*8,0,1):0;s(m.root,B,W,-D.sign*.14),m.walk(N,ee,-D.sign*(.45+.91*ee))}const p=Xy(),y=qy(),_=Fi(i,p.root),x=Fi(i,y),E=[16727333,309418,1926143,14239577,9643664,16746534,11918881],T=[],A=new ga,C=new Ke,b=new Gn(new U,1.72);async function M(L){const D=await cr({source:(L.board?e:t).asset,skier:!L.board,coat:E[L.i%E.length]});D.setLite(!0),T[L.i]={actor:D,show:Fi(i,D.root)}}let P=0;function O(L,D,N,B){if(L.metres>1500&&P<D.length&&M(D[P++]),!!P){L.route&&(B.updateMatrixWorld(),A.setFromProjectionMatrix(C.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)));for(const W of D){if(!T[W.i])continue;const{show:Y,actor:ee}=T[W.i];if(!L.route||!W.active||!W.visible){Y(0);continue}const Me=Math.hypot(L.x-W.x,L.d-W.d);if(b.center.set(W.x,r(W.x,W.d)+.86,-W.d),Me>90||Me>15&&!A.intersectsSphere(b)){Y(0);continue}const we=L.age+W.phase;if(Y(Qe(Math.min((90-Me)/25,(W.d-L.d+2)*.7,(yt-9-W.z)/6),0,1)),s(ee.root,W.x,W.d,(W.board?0:gc)-W.turn),W.board){const Ue=W.gettingUp?.63+.34*jn(we*2.7):W.rest?.97:0;ee.pose({time:we,dt:N,speed:W.speed,sit:Ue,compression:W.rest?0:.45*jn(we*2.1),edge:W.rest?0:.43*jn(we*(W.speed<9?.77:1.04))})}else ee.skiPose(we,!0,!1,.58*jn(we),.4*jn(we*1.43))}}}const z=document.getElementById("callout");function X(L,D,N,B){if(!z.hidden&&["uphill","jump"].includes(z.dataset.arrow))return;const W=z.lastElementChild;W.textContent!==L&&(W.textContent=L),z.dataset.arrow=B,z.hidden=!1;const Y=Math.min(112,innerWidth*.5),ee=Qe(D,Y,innerWidth-Y);z.style.left=ee+"px",z.style.setProperty("--pointer",Qe(D-ee,-L.length*3.4,L.length*3.4)+"px"),z.style.top=Math.max(83,N)+"px"}return function(D,N,B,W,Y,ee,Me){g(D),O(D,ee,W,B);const we=Y?Qe(Math.min(Y.age*4,(Y.duration-Y.age)*3,(Y.d-D.d+2)*.7),0,1):0;if(_(Y?.kind==="hare"?we:0),x(Y?.kind==="ski"?we:0),Y){const{x:ce,d:de,vx:pe,vd:I,age:te}=Y;Y.kind==="hare"?(s(p.root,ce,de,Math.atan2(I,pe)),p.hop(te)):(s(y,ce,de,-Math.atan2(pe,I)+.047*jn(7*te)),y.position.y+=.014+.012*jn(16*te))}const Ue=N?N.d-D.d:0,ze=N?Qe(N.age*2.7,0,1):0;u(N?.kind==="cat"?ze*Qe(Ue+2.95,0,1):0),l(N?.kind==="group"?ze*Qe((Ue+3.45)*.55,0,1):0);const Z=N?.kind==="skier"||N?.kind==="board",ie=Z?Math.min(ze,Qe((N.end-N.d)*.34,0,1),Qe((Ue+3)*.65,0,1)):0;h(N?.kind==="skier"?ie:0),d(N?.kind==="board"?ie:0),z.hidden=!0;const J=D.kicker;if(J?.walker&&J.fired&&!D.fall&&D.age-J.fired<1.38)X(s1[J.cheer],innerWidth*.5,innerHeight*.19,"cheer");else if(J&&!J.fired&&J.d-D.d<45&&J.d-D.d>10&&tr(J.x-D.x)<25&&!N){const ce=J.x-D.x-(J.d-D.d)*Math.tan(D.travel);X("Кикер · "+Math.ceil(J.d-D.d)+" м",innerWidth*.5,innerHeight*.19,tr(ce)<2.55?"jump":ce<0?"left":"right")}if(D.warning>0&&X("В гору? Ты же не ратрак!",innerWidth*.5,innerHeight*.19,"uphill"),Me?.object){const de=Me.range/Math.max(1,D.speed)<(D.holding?.76:.6)?D.holding?"Отпусти!":"Прыгай!":Math.ceil(Me.range)+" м";X(Jh[Me.object.kind]+" · "+de,innerWidth*.5,innerHeight*.19,"jump")}if(D.route){const ce=D.d-D.route.d;if(ce>-74&&ce<19){const de=vn(D.route,49)>D.x;X("Трасса №"+gl+(de?" справа":" слева"),innerWidth*.5,innerHeight*.19,de?"right":"left")}}if(!N)return;const le=N.age;if(D.holding&&D.charge>.74&&!D.flight&&Ue>0){const ce=Ue/Math.max(1,D.speed*(Z?.22:.97)),de=N.x-D.x+(N.kind==="cat"?N.vx*ce:Z?N.dx*.78*D.speed*ce:2*N.sign)-jn(D.travel)*D.speed*ce;ce<(N.kind==="cat"?1.06:.93)&&ce>.47&&tr(de)<(N.kind==="cat"?3.76:N.kind==="group"?2.78:.81)&&X("Отпусти оба!",innerWidth*.5,innerHeight*.19,"jump")}if(Z){const ce=N.x-D.x;if(tr(ce)<10&&Ue>D.speed*.27&&Ue<D.speed*.71&&le>.46){const pe=N.kind==="board"?"Сноубордист":"Лыжник";X(pe+(ce<0?" слева":" справа"),innerWidth*.5,innerHeight*.19,ce<0?"left":"right")}const de=r(N.x,N.d+1.25)+r(N.x,N.d-1.25)-2*r(N.x,N.d);if(N.kind==="board"){f.setLite(Ue>7),s(f.root,N.x,N.d,-Math.atan(N.dx)),f.pose({time:le,dt:W,speed:.78*(D.impact||D.speed),compression:Qe(de*6,-1,1),edge:N.dx*1.6+.12*jn(2.1*le)});return}t.setLite(Ue>7),s(t.root,N.x,N.d,gc-Math.atan(N.dx)),t.skiPose(le,!0,!1,N.dx*1.6+.24*jn(le*2.1),Qe(de*6,-1,1))}else N.kind==="cat"?(s(o.root,N.x,N.d,N.vx>0?0:gc),o.animate(le,N.distance),Ue<3.6*D.speed&&Ue>D.speed&&tr(N.x-D.x)<18&&X(N.vx>0?"Ратрак едет вправо":"Ратрак едет влево",innerWidth*.5,innerHeight*.19,N.vx>0?"right":"left")):(c.forEach((ce,de)=>{const pe=ml[de];s(ce.root,N.x+pe.x*N.sign,N.d+pe.d,pe.board?pe.turn:pe.turn*N.sign),pe.board?ce.pose({time:le+de,dt:W,idle:!0}):ce.skiPose(le+de,!1,de===0)}),N.call&&Ue>-.5&&tr(D.x-N.x)<16&&(B.updateMatrixWorld(),nr.copy(c[0].root.position),nr.y+=2.28,nr.project(B),nr.z<1&&tr(nr.x)<1.17&&X(Hy[N.call-1],(.5+nr.x*.5)*innerWidth,(.5-nr.y*.5)*innerHeight-30,"guide")))}}var Zy={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","freeski.glb":"./assets/freeski.glb?v=87ce0d0ceedd","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};function Jy(i){const e=i.createBuffer(1,Math.ceil(i.sampleRate*4.7),i.sampleRate),t=e.getChannelData(0);let n=0,r=0;for(let s=0;s<t.length;s++){const o=Math.random()*2-1;r+=.12*(o-r),n=Math.max(n*.995,Math.random()<.0017?Math.random():0),t[s]=(.39*o+.75*r)*(.65+n)}return e}function Qy(i){const e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);let n=0,r=0;for(let s=0;s<t.length;s++){const o=s/i.sampleRate,a=Math.random()*2-1;n+=.034*(a-n),r+=.31*(a-r);const l=(.43*Math.sin(2*Math.PI*(47*o+3*(1-Math.exp(-22*o))))+1.65*n)*Math.exp(-14*o),h=(.31*r+.6*n)*Math.exp(-5.4*o);t[s]=.74*(l+h)*Math.min(1,o*420)}return e}function eM(i){const e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=Jy(i),n=Qy(i),r=()=>i.createStereoPanner?.()??i.createGain(),s=r();s.connect(e);function o(y,_,x,E,T){const A=i.createBufferSource();A.buffer=t,A.loop=!0,A.playbackRate.value=x;const C=i.createBiquadFilter();C.type="bandpass",C.Q.value=T,C.frequency.value=E;const b=i.createGain();return b.gain.value=0,A.connect(C).connect(b).connect(y),A.start(0,_),{gain:b.gain,hz:C.frequency}}const a=[-1,1].map(y=>{const _=r();return _.pan&&(_.pan.value=y*.76),_.connect(e),o(_,1+y,.86+y*.05,380,.52)}),c=o(s,2.8,.97,260,.72),l=o(s,.4,1.07,2650,.66),h=r();h.connect(e);const u=o(h,1.8,.55,113,2),f=o(h,1.2,.65,478,1.4),d=[];let m;for(const[y,_]of["here","group"].entries())fetch(Zy[_+".mp3"]).then(x=>x.arrayBuffer()).then(x=>i.decodeAudioData(x)).then(x=>{d[y]=x}).catch(()=>{});function v(){m?.stop(),m=null}function g(y,_){if(!d[y])return;v();const x=r();x.pan&&(x.pan.value=Math.tanh(_/8)*.72),m=i.createBufferSource(),m.buffer=d[y],m.connect(x).connect(e),m.start()}function p(y,_,x){const E=i.currentTime,T=(D,N,B=.065)=>D.setTargetAtTime(N,E,B),A=x?.kind==="cat",C=A?Math.hypot(y.x-x.x,y.d-x.d):100,b=Math.max(0,1-C/42)**2;h.pan&&T(h.pan,A?Math.tanh((x.x-y.x)/9):0),T(u.gain,b*(1.15+.16*Math.sin(E*21))),T(f.gain,b*(.26+.2*Math.sin(E*56)),.015);const M=Math.min(1.2,y.speed/21),P=Math.abs(y.edge),O=Math.abs(y.skid),z=Math.max(0,1-y.fall*3)*Math.sqrt(M),X=1+.1*Math.sin(E*2.63)+.07*Math.sin(E*4.4);for(const D of a)T(D.gain,.26*z*M*X,.18),T(D.hz,220+400*M,.21);const L=y.flight?0:z;if(T(c.hz,180+200*M+140*P),T(c.gain,L*(.23+.41*P+.74*y.landing+.36*O)*(.9+.36*y.depth)),T(l.hz,1950+1620*y.ice+1300*P+650*M-880*y.depth),T(l.gain,L*(.053+.17*y.ice+.25*P+.28*O)*(1.1-.24*y.depth)),s.pan&&T(s.pan,-.41*y.edge-.12*Math.sin(y.heading),.1),_){const D=i.createBufferSource();D.buffer=n,D.connect(e),D.start()}}return{master:e.gain,ride:p,speak:g,quiet:v}}function tM(){let i,e,t,n=-1,r=!1,s=!1,o=!1,a=!1;function c(h=!1){!e||!h&&o===(s&&!r)||(o=s&&!r,clearTimeout(t),e.master.setTargetAtTime(o?.8:0,i.currentTime,.027),o?!h&&i.state!=="running"&&i.resume().catch(()=>{}):(e.quiet(),t=setTimeout(()=>i.suspend().catch(()=>{}),280)))}function l(){clearTimeout(t),i?.close().catch(()=>{}),i=e=null,o=s=a=!1,n=-1}return{unlock(){const h=window.AudioContext||window.webkitAudioContext;if(h)try{i||(i=new h),i.state!=="running"&&i.resume().catch(()=>{}),e||(e=eM(i)),c(!0)}catch{l()}},mute(h){r=h,c()},speak(h,u){o&&e.speak(h,u)},update(h,u,f){s=u,c();const d=!a&&h.fall>0;a=h.fall>0,!(!o||!d&&i.currentTime-n<1/36)&&(n=i.currentTime,e.ride(h,d,f))},dispose:l}}const qh=document.querySelector('meta[name="gesh-ranking"]').content,wt=i=>document.getElementById(i),nM=i=>i.toLocaleString("ru-RU")+" м";function iM(i){const e=window.Telegram?.WebApp?.initData||new URLSearchParams(location.hash.slice(1)).get("tgWebAppData")||"",t=new URLSearchParams(e);t.delete("hash");const n="9167298627",r=["group","supergroup"].includes(t.get("chat_type"))&&t.has("chat_instance"),s=!!(r&&qh&&/^\d{1,16}$/.test(n)&&t.has("signature"));s&&(wt("standing").textContent="· Рейтинг чата");const o=wt("invite");o.hidden=!!r,o.onclick=E=>{c?.isVersionAtLeast("6.1")&&(E.preventDefault(),c.openTelegramLink(o.href))};const a=wt("leaders");let c,l="loading",h,u=Promise.resolve(),f=0,d=null;function m(){a.open?a.close():wt("instructions").open?wt("instructions").close():i()}function v(){c?.isVersionAtLeast("6.1")&&(a.open||wt("instructions").open||["run","pause","over"].includes(l)?c.BackButton.show():c.BackButton.hide())}function g(){const E=window.Telegram?.WebApp;!e||!E||c||(c=E,c.ready(),c.expand(),c.isVersionAtLeast("6.1")&&c.BackButton.onClick(m),c.isVersionAtLeast("6.9")&&c.setHeaderColor("#075eab"),c.isVersionAtLeast("7.7")&&c.disableVerticalSwipes(),c.isVersionAtLeast("8.0")&&(c.onEvent("deactivated",()=>{l==="run"&&i()}),c.onEvent("activated",()=>window.dispatchEvent(new Event("gesh:active")))),v())}document.querySelector('script[src*="telegram-web-app.js"]')?.addEventListener("load",g,{once:!0}),g(),wt("instructions").addEventListener("close",v),a.addEventListener("close",()=>{f++,v()});async function p(E,T={}){const A=new AbortController,C=setTimeout(()=>A.abort(),9e3);try{const b=await fetch(qh,{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({action:E,botId:n,initData:t.toString(),...T}),signal:A.signal,credentials:"omit",redirect:"error"});if(!b.ok)throw new Error(b.status===401?"expired":"unavailable");return await b.json()}finally{clearTimeout(C)}}function y(E){const T=wt("standings");T.replaceChildren();const A=E.find(C=>C.me);wt("standing").textContent=A?"· № "+A.place+" в чате":"· Рейтинг чата";for(const C of E){const b=document.createElement("li");C.me&&(b.className="mine");const M=document.createElement("span"),P=document.createElement("b"),O=document.createElement("strong");M.textContent=C.place,P.textContent=C.name+(C.me?" · Вы":""),O.textContent=nM(C.metres),b.append(M,P,O),T.append(b)}wt("rankStatus").textContent=E.length?"Лучшие спуски в этой группе"+(E.length>=50?" · Топ-50":""):"Пока нет результатов. Заверши первый спуск в этой группе!"}async function _(E){const{rows:T}=await p("finish",E);d=null,y(T)}async function x(){const E=++f;if(wt("personal").querySelector("strong").textContent=wt("record").querySelector("b").textContent,wt("refresh").textContent=s?"Обновить":"Понятно",!s){wt("rankStatus").textContent=r?t.has("signature")?"Рейтинг ещё не подключён к боту. Рекорд сохранится на этом устройстве.":"Обнови Telegram и открой игру из группы заново.":"Чтобы соревноваться с друзьями, поделись игрой в группе Telegram и открой ссылку прямо из чата. У каждой группы свой рейтинг.";return}wt("refresh").disabled=!0,wt("rankStatus").textContent="Загружаем результаты…";try{if(await u,d&&await _(d),E!==f)return;const{rows:T}=await p("list");E===f&&y(T)}catch(T){E===f&&(wt("rankStatus").textContent=T.message==="expired"?"Открой игру заново по ссылке в группе, чтобы подтвердить вход.":"Нет связи с рейтингом. Личный рекорд хранится на этом устройстве.")}finally{E===f&&(wt("refresh").disabled=!1)}}return wt("ranking").onclick=wt("record").onclick=()=>{a.showModal(),v(),x()},wt("dismiss").onclick=()=>a.close(),wt("refresh").onclick=()=>s?x():a.close(),{navigation:v,change(E,T,A){if(l=E,v(),!!s&&(E==="run"&&T!=="pause"&&(h=u.then(async()=>(d&&await _(d).catch(()=>{}),d=null,p("start"))).catch(()=>null)),E==="over"&&A>0&&h)){const C=h;document.body.setAttribute("data-saving",""),wt("standing").textContent="· Сохранение…";const b=C.then(async M=>{if(!M)throw new Error("offline");const P={runId:M.runId,metres:A};d=P,await _(P)}).catch(()=>{wt("standing").textContent="· Локально"});u=b,b.then(()=>{u===b&&document.body.removeAttribute("data-saving")})}}}}function rM(i,e){const t=Math.min(76,Math.max(42,e*.13)),n=[i];return{side:0,read(r){if(this.side||r.pointerId!==i.pointerId)return 0;for(;n.length&&r.timeStamp-n[0].timeStamp>150;)n.shift();for(const s of n){const o=r.clientX-s.clientX,a=r.clientY-s.clientY;if(Math.abs(o)>=t&&Math.abs(o)>1.65*Math.abs(a))return this.side=Math.sign(o),this.side}return n.push(r),0}}}function sM(){let i=null,e=null;function t(){i=e=null}function n(r){i&&(r.pointerId!==i.pointerId||r.timeStamp-i.timeStamp>190||Math.hypot(r.clientX-i.clientX,r.clientY-i.clientY)>18)&&t()}return{reset:t,move:n,start(r){i?t():i=r},end(r){if(n(r),!i)return!1;const s=e?i.timeStamp-e.end:1/0,o=s>=0&&s<=280&&e.type===i.pointerType&&Math.hypot(i.clientX-e.x,i.clientY-e.y)<=48;return e=o?null:{x:i.clientX,y:i.clientY,type:i.pointerType,end:r.timeStamp},i=null,o}}}var oM={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","freeski.glb":"./assets/freeski.glb?v=87ce0d0ceedd","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};const tt=i=>document.getElementById(i),Ur=document.body,vi=tt("mountain");tt("trail").dataset.number=gl;const zn={read(i){try{return localStorage.getItem("gesh-powder-"+i)}catch{return null}},set(i,e){try{localStorage.setItem("gesh-powder-"+i,e)}catch{}}};for(const i of["far","rate"])tt(i).checked=zn.read(i)==="1",tt(i).onchange=()=>zn.set(i,tt(i).checked?"1":"0");const ar=tM();let Fr=Number(zn.read("best"))||0,zi=zn.read("silent")==="1";function dd(){tt("sound").querySelector("use").setAttribute("href",zi?"#quiet":"#audio"),tt("sound").setAttribute("aria-label",zi?"Включить звук":"Выключить звук"),ar.mute(zi)}dd();tt("sound").onclick=()=>{zi=!zi,zi||ar.unlock(),zn.set("silent",zi?"1":"0"),dd()};const pd=()=>{tt("record").querySelector("b").textContent=Fr.toLocaleString("ru-RU")+" м"};pd();const aM={tree:["Ёлка была против","Обнял Сибирь","Опять эта ёлка","Ёлка не уступила","Шишки в подарок"],skier:["Лыжня занята","Разошлись во мнениях","Две лыжи и доска","Палки в крепления"],log:["Не взял бревно","На пути — валежник"],rock:["Камень оказался крепче","Скала на связи"],well:["По уши в пухляке","Проверил глубину"],ravine:["До берега был метр","Не долетел"],creek:["Промочил ботинки","Зимнее купание"],board:["Доска встретила доску","Не разъехались"],cat:["Ратрак не заметил","У него главная","Раскатали в вельвет","Ратрак вне конкурса"]};function cM(i,e){if(i==="pass")return"Вы не купили единый скипасс";if(i==="group")return"Сбор группы";const t=zn.read("quip"),r=(e&&i==="board"?["Лыжи против доски","Жёлтый был главным","Не разъехались"]:e&&i==="skier"?["Четыре лыжи в куче","Лыжня занята"]:aM[i]).filter(o=>o!==t),s=r[Math.floor(Math.random()*r.length)];return zn.set("quip",s),s}function lM(i){const e=new ti({color:729919,fog:!1,toneMapped:!1}),t=new Map;return i.traverse(n=>{n.isMesh&&(t.set(n,n.material),n.material=e)}),()=>{for(const[n,r]of t)n.material=r;t.clear(),e.dispose()}}async function uM(){const i=new n1({canvas:vi,antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=tf;const e=new nm,t=new on(54,1,.065,370),n=new qf,[r,s,o,a,c,l,h,u]=await Promise.all([...["taiga.webp","firs.webp","branches.webp","spindrift.jpg","powder.webp"].map(he=>n.loadAsync(oM[he])),cr(),cr({skier:!0}),cr({playableSkier:!0})]);for(const he of[l,u])he.root.traverse(Oe=>{Oe.material?.name==="Lens"&&(Oe.material.onBeforeCompile=je=>{je.uniforms.mountain={value:r},je.fragmentShader=`uniform sampler2D mountain;
`+je.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
          vec3 reflection=texture2D(mountain,vec2(.5+atan(ray.x,-ray.z)*.22,.55+ray.y)).rgb;
          vec3 tint=diffuseColor.rgb;
          outgoingLight+=tint*reflection*reflection*1.72+vec3(.11)*pow(reflection,vec3(3.));
          #include <opaque_fragment>`)})});e.add(l.root,u.root);const f=_y(zn),d=f.unlocked?null:lM(u.root);let m,v=!1,g="loading",p=Fh(),y=0,_=0,x=0;const E=x1(),T=1/120,A=(he,Oe)=>Vt(he,Oe,p.seed,p.route),C=(he,Oe)=>hr(p,he,Oe),b=m1(e,A,a),M=Wy(ar.speak),P=f1(e,A),O=P1(e,A);let z=[],X=[],L;const D=await $y(e,l,h,r,A),N=wy(e),B=Cy(e,r,s),W=L1(e,B.weather),Y=Iy(e,a,c,r,B),ee=Ny(e,s,o,i.getContext().getContextAttributes().antialias,a,B.weather),Me=zy(e,C),we=iM(()=>{g==="run"?Te():(g==="pause"||g==="over")&&me(!0)}),Ue=tt("instructions"),ze=tt("tips");tt("how").onclick=()=>{Ue.showModal(),Ue.scrollTop=0,we.navigation()},tt("back").onclick=tt("ok").onclick=()=>Ue.close();const Z=Ue.querySelectorAll("[data-keys]"),ie=2;let J=zn.read("controls-seen")!=="1",le=-1;function ce(he){const Oe=Z[he];if(le=Oe?he:-1,!Oe)return ze.replaceChildren();const je=Oe.cloneNode(!0);if(je.querySelector(".more")?.remove(),matchMedia("(pointer:fine)").matches&&!navigator.maxTouchPoints){const it=document.createElement("kbd");it.textContent=je.dataset.keys,je.querySelector("svg").replaceWith(it),je.querySelector("div").replaceChildren(je.querySelector("strong"),je.dataset.action)}ze.replaceChildren(je)}const de=new Map,pe=sM();let I=0,te=null,j=0,Q=0,ne=0,ve=0;const re=new Set;let ue=0,ke=-1,Be=0,R=0,S=0,k=0,V=null,se=null,q=0,Ie=0,oe,Se,Re=0,fe=0,ye=!0;function Fe(){t.aspect=innerWidth/innerHeight,Se=Math.min(devicePixelRatio,2.4,Math.sqrt(235e4/(innerWidth*innerHeight))),be(Se)}function be(he){oe=he,i.setPixelRatio(he),i.setSize(innerWidth,innerHeight,!1),ye=!0,Re=fe=0}function Ee(he){if(!(g!=="run"||p.age<.38)&&(Ie+=he,q++,Ie>=.65&&(tt("fps").textContent=tt("rate").checked?Math.round(q/Ie)+" FPS":"",q=Ie=0),Re++,fe+=Math.min(.2,he),fe>1.8)){const Oe=Re/fe,je=Math.min(Se,Math.max(.66,Se*.53));Oe<43&&m.setLite(!0),Oe<48&&oe>je?be(Math.max(je,oe*.84)):Oe>58&&oe<Se&&be(Math.min(Se,oe*1.065)),Re=fe=0}}Fe(),window.addEventListener("resize",Fe);function He(he){const Oe=g;g=Ur.dataset.mode=he,g==="gather"&&f.finish(p)&&(d(),v=!0);const je=g==="over"&&v;Ur.classList.toggle("reward",je),we.change(g,Oe,Math.floor(p.metres));const it={menu:"Начать спуск",pause:"Продолжить",over:"Ещё раз"}[g];if(it&&(tt("go").querySelector("span").textContent=je?"Играть за лыжника":it,tt("go").querySelector("use").setAttribute("href",je?"#skis":g==="over"?"#restart":"#play")),g==="pause"||g==="over"){const Lt=Math.floor(p.metres),Bt=g==="pause"?"Пауза":cM(p.reason,p.skier);tt("summary").textContent=je?"Вы открыли лыжника!":Bt,tt("distance").textContent=Lt.toLocaleString("ru-RU");const en={...Jh,tree:"Ель",skier:"Лыжник",cat:"Ратрак",board:"Сноубордист"}[p.reason],mt=p.reason==="pass"?"Шерегеш · Нижняя станция":p.joined?"Ты остановился у гида":en+" · Макс. "+Math.round(ue*3.6)+" км/ч",Et=Lt>Fr?" · Новый рекорд":"";tt("details").textContent=g==="pause"?Lt+" м  ·  "+Math.round(p.speed*3.6)+" км/ч":(je?Bt:mt)+Et,g==="over"&&Lt>Fr&&(Fr=Lt,zn.set("best",Lt),pd())}Ur.classList.toggle("base",g==="over"&&p.reason==="pass"),g!=="run"&&(Oh(p,!1,0,0,!0),I=0,te=null,pe.reset(),de.clear(),re.clear(),g!=="pause"&&le>=0&&ce(-1)),g!=="run"&&g!=="fall"&&ar.update(p,!1),ye=!0,y=0}function F(){m=f.skier?u:l,l.root.visible=m===l,u.root.visible=m===u,p.skier=m===u,Ur.classList.toggle("locked",f.locked),tt("go").disabled=f.locked,tt("discipline").textContent=f.locked?"???":p.skier?"Лыжник":"Сноубордист",tt("gear").setAttribute("href",f.locked?"#lock":p.skier?"#skis":"#deck"),tt("airGear").textContent=p.skier&&f.unlocked?"лыжи":"доску"}function _e(he){if(g!=="menu")return;const Oe=m;f.select(!f.skier),F(),R=S=k=0,V=null,m.setLite(!1),matchMedia("(prefers-reduced-motion: reduce)").matches||(se={previous:Oe,dir:he,t:0},Oe.root.visible=!0),ye=!0}tt("prevRider").onclick=()=>_e(-1),tt("nextRider").onclick=()=>_e(1);function me(he){v=!1,p=Fh(g==="menu"?p.seed:Math.floor(2147483647*Math.random())),p.idle=he,E.remember(p),se=V=null,F(),he&&(R=S=k=0),ke=-1,q=Ie=0,tt("fps").textContent="",Ur.classList.remove("ahead"),Be=j=Q=x=ve=ue=0,ne=C(0,0),z=vd(p.seed),L=null,X=P(p),M.reset(p.seed),Me.reset(),ee.refresh(p.x,p.d,p.seed),He(he?"menu":"run"),he&&m.setLite(!1),he&&oe<Se&&be(Se),!he&&J&&(J=!1,zn.set("controls-seen","1"),ce(0))}function Te(){g==="run"&&He("pause")}function ge(){f.locked||(g==="over"&&v&&f.select(!0),zi||ar.unlock(),g==="pause"?He("run"):(g==="menu"||g==="over")&&me(!1),document.activeElement?.blur())}tt("go").onclick=ge,tt("homeBtn").onclick=()=>me(!0),tt("stop").onclick=Te,window.addEventListener("blur",Te),document.addEventListener("visibilitychange",()=>{document.hidden&&(Te(),ar.update(p,!1)),y=0}),vi.addEventListener("contextmenu",he=>he.preventDefault());function ae(he){const Oe=te?.read(he);Oe&&!Bh(p,Oe)&&(te=null)}vi.addEventListener("pointerdown",he=>{if(g==="menu"&&!V&&he.button===0){vi.setPointerCapture(he.pointerId),S=R,V={x:he.clientX,angle:R,id:he.pointerId};return}g!=="run"||he.button!==0||(vi.setPointerCapture(he.pointerId),de.set(he.pointerId,he.clientX<innerWidth*.5?-1:1),te=de.size===1&&!p.flight?rM(he,innerWidth):null,de.size===1&&to(p)&&!p.chord&&!p.launch?pe.start(he):pe.reset(),Ve(he))});function De(he){R=S=V.angle-(he-V.x)*2*Math.PI/Math.min(innerWidth,innerHeight*.9),k=3.5,ye=!0}vi.addEventListener("pointermove",he=>{V?.id===he.pointerId&&De(he.clientX),de.has(he.pointerId)&&!p.chord&&(pe.move(he),ae(he),de.set(he.pointerId,he.clientX<innerWidth*.5?-1:1),Ve(he))});for(const he of["pointerup","pointercancel","lostpointercapture"])vi.addEventListener(he,Oe=>{V?.id===Oe.pointerId&&(he==="pointerup"&&De(Oe.clientX),V=null),de.has(Oe.pointerId)&&(he==="pointerup"?(ae(Oe),pe.end(Oe)&&(ii(p,!0),ii(p,!1))):pe.reset(),de.delete(Oe.pointerId),te=null,Ve(Oe,he!=="pointerup"))});function Ve(he,Oe=!1){if(g!=="run")return;const je=re.has("ArrowLeft")||re.has("KeyA"),it=re.has("ArrowRight")||re.has("KeyD"),Lt=[...de.values()],Bt=Lt.includes(-1)&&Lt.includes(1)||je&&it||re.has("ArrowUp")||re.has("KeyW");Bt&&pe.reset();const en=Lt.length?te?.side||Lt.at(-1):+it-+je;!Oe&&Bt===p.chord&&I===(Bt?0:en)||(I=Oh(p,Bt,en,he.timeStamp,Oe))}window.addEventListener("keydown",he=>{if(!(Ue.open||tt("leaders").open||he.metaKey||he.ctrlKey||he.altKey))if(g==="menu"&&(he.code==="ArrowLeft"||he.code==="ArrowRight"))he.repeat||_e(he.code==="ArrowLeft"?-1:1);else if(he.code==="Escape"||he.code==="Space"||he.code==="Enter"){if(he.target instanceof HTMLButtonElement&&he.code!=="Escape"||(he.preventDefault(),he.repeat))return;g==="run"?Te():(he.code!=="Escape"||g==="pause")&&ge()}else g==="run"&&(he.code==="KeyQ"||he.code==="KeyE")?he.repeat||Bh(p,he.code==="KeyQ"?-1:1):g==="run"&&(re.add(he.code),Ve(he))}),window.addEventListener("keyup",he=>{re.delete(he.code),Ve(he)}),vi.addEventListener("webglcontextlost",he=>{he.preventDefault(),Te()}),vi.addEventListener("webglcontextrestored",()=>{ye=!0});const $e=new U,st=new U(0,1,0),jt=new Ut,Kt=new hn(0,0,0,"YXZ"),{sin:Mt,cos:lt}=Math;function fn(he,Oe=p){const{x:je,d:it,edge:Lt,flight:Bt,vy:en,travel:mt,speed:Et}=Oe,{fall:Xn}=p,Ln=C(je,it),En=p.kicker?A(je,it):Ln,w=p.idle?1:1-Pt.smoothstep(p.age,0,1.08);V||(k-=he),(!p.idle||k<=0)&&(S=Math.round(S/(Math.PI*2))*Math.PI*2),V||(R=Rn(R,S,p.idle?3:6,he));const H=Pt.smoothstep(Be,0,.68),K=Oe.air+p.finishAir*(1-H),$=p.reason==="pass"?H:0,G=$?1:p.joined?M.current?.sign||1:0,xe=mn(mn(Oe.heading+Oe.skid,G*1.41,H),(p.skier?-2.37:-.91)+.038*Mt(.42*_),w)+R,Pe=p.kicker?.d,Ne=Bt&&p.kicker?.fired&&it<Pe+2.6?Math.min(it,Pe):it;$e.set(C(je-.48,Ne)-C(je+.48,Ne),.96,hr(p,je,Ne+.48,Ne<=Pe)-C(je,Ne-.48)).normalize();const Le=m.root;if(Le.position.set(je,Ln+K+.002,-it),se){se.t+=he;const It=Pt.smoothstep(se.t,0,.34),qn=(1.16+2.25*t.aspect)*se.dir;Le.position.x=qn*(1-It),Le.position.y=C(Le.position.x,it)+.002,se.previous.root.position.set(-qn*It,C(-qn*It,it)+.002,-it),It===1&&(se.previous.root.visible=!1,se=null)}Le.quaternion.setFromUnitVectors(st,$e),Le.rotateY(-xe);const Xe=en+.256*p.planar*lt(mt),Ye=Pt.smoothstep(-Xe,-6,6),Ge=Math.max(0,-Xe),Ze=Pt.smoothstep(Bt,0,.185)*Pt.smoothstep(K,0,.43+Ge*.18),ft=Pt.smoothstep(Bt,.035,.37)*Pt.smoothstep(K,.055,1.05+Ge*.19);if(Ze&&!Xn){const It=Qe(Math.atan2(en,p.planar)*.65+.08,-.39,.31);Kt.set(It,-xe,0),Le.quaternion.slerp(jt.setFromEuler(Kt),Ze)}const Tt=Math.atan2($e.x*lt(xe)+$e.z*Mt(xe),$e.y),_t=Math.atan2($e.z*lt(xe)-$e.x*Mt(xe),$e.y);m.pose({time:_,dt:he,start:w,tuck:ft,airborne:Ze,descent:Ye,cant:Tt,slopePitch:_t,stance:Oe.stance,skid:Oe.skid*(1-H),charge:Oe.charge,edge:Lt*(1-Ze),compression:p.compression,turn:Oe.turnRate,speed:Et,fall:Xn,side:p.side,idle:p.idle||p.joined});const ht=Qe((1.28-t.aspect)*1.5,0,1),We=Qe((Et-6)/14,0,1);j=Rn(j,p.skier?mt:(.82+.13*ht)*mt,7,he),Q=Rn(Q,Lt*(1-Ze),4,he);const xt=tt("far").checked?1:0,ot=mn(4.72+H*1.18+.48*We+Xn*.55+xt*1.47,4.52,w),$t=mn((p.skier?0:-.27)-G*H*1.65,-.28+.17*Mt(_*.27),w),Ri=-Mt(j)*ot+lt(j)*$t,tn=lt(j)*ot+Mt(j)*$t,qi=mn(3.33+H*.27+.56*We-.68*Xn+xt*1.38,1.985,w),St=Et*.042*(1-w);ne=Rn(ne,En+.69*(Ln+K-En)-St*.24,22,he);const dn=mn(.332+.046*We-.028*Xn+xt*.064,.186,w);if(ve=Rn(ve,Math.atan2(En-A(je+Mt(j)*7,it+lt(j)*7),7)-.25,4,he),t.position.set(je+Ri,ne+qi,-it+tn),t.fov=mn(51.5+9*ht+5*We,48.5+2*ht,w),t.updateProjectionMatrix(),t.rotation.set(-dn-.25*ve*(1-w),-j-Math.atan2(-$t+Q*.365,ot),.022*Q,"YXZ"),$){const It=vn(p.route,yt),qn=Math.atan2(It-je,22);t.position.lerp($e.set(je-8.6*Mt(qn),Ln+4.86,-it+8.6*lt(qn)),$),t.rotation.y=mn(t.rotation.y,-qn,$),t.rotation.x=mn(t.rotation.x,-.245,$)}ee.look(je,it,$?-t.rotation.y:j);const nn=xy(it);W(p,_),B.update(Le.position,nn,-t.rotation.y),N(Le.position,nn,B.weather.value),D(p,M.current,t,he,M.detail,z,L),O(p),b(p),Y(Le.position,xe,M.current,p.seed,p.route,X,p.kicker);const Nt=tt("charge"),kt=tt("trail"),ci=tt("badge");if(ci.hidden=p.age>=p.badgeUntil,!ci.hidden&&ci.lastElementChild.textContent!==Vh[p.badge]&&(ci.querySelector("b").textContent="Перелёт · "+{skier:"Лыжник",board:"Сноубордист",cat:"Ратрак",group:"Группа"}[p.badge],ci.lastElementChild.textContent=Vh[p.badge]),Nt.hidden=!p.holding,p.holding){Nt.style.setProperty("--held",p.charge);const It=p.charge===1?"Прыжок заряжен":"Отпусти оба для прыжка";Nt.firstElementChild.textContent!==It&&(Nt.firstElementChild.textContent=It)}if(kt.hidden=!p.route||!p.onTrail||p.d<p.route.d+19,!kt.hidden){const It=Math.ceil((yt-p.d+p.route.d)*1.055/10)*10,qn=Math.max(0,It)+" м до посёлка";kt.textContent!==qn&&(kt.textContent=qn)}he>0&&!p.idle&&Me.update(he,p,M.current,ee.nearby),i.render(e,t),ye=!1}function bn(he){if(requestAnimationFrame(bn),document.hidden)return;const Oe=y?(he-y)*.001:.016,je=g==="pause"||g==="over";if(je&&!ye||g==="menu"&&!ye&&Oe<.032)return;y=he;const it=je?0:Math.min(Oe,.075);if(_+=it,g==="run"||g==="fall"){for(Ee(Oe),x+=it;x>=T;){const Bt=ee.refresh(p.x,p.d,p.seed,p.route,p.kicker);E.remember(p),by(p,T,I,Bt),p.flight&&(te=null),to(p)||pe.reset(),X=P(p),L=Ad(p,X),L?.hit&&no(p,L.hit.x>p.x?-1:1,L.hit.kind);const en=_d(z,p,T);if(en&&no(p,en.x>p.x?-1:1,en.board?"board":"skier"),M.update(p,T,ee.trees),x-=T,ue=Math.max(ue,p.speed),p.joined)break;p.fall&&g==="run"&&(He("fall"),navigator.vibrate?.(42))}le>=0&&p.age>=(le+1)*ie&&ce(le+1),Fr>0&&ke<0&&Math.floor(p.metres)>Fr&&(ke=p.age),Ur.classList.toggle("ahead",ke>=0&&p.age-ke<2.1),tt("metres").textContent=Math.floor(p.metres),tt("speed").textContent=Math.round(3.6*p.speed),ar.update(p,!p.joined,M.current),p.joined?He("gather"):p.fall>=1&&He("over")}else g==="gather"&&(Be+=it,Be>=.72&&He("over"));fn(it,g==="run"||g==="pause"?E.sample(p,x/T):p)}me(!0),fn(.016),requestAnimationFrame(bn)}uM().catch(i=>{console.error(i),tt("loading").textContent="Не удалось загрузить склон. Проверь подключение и поддержку WebGL 2.";const e=document.createElement("button");e.className="primary",e.textContent="Повторить",e.onclick=()=>location.reload(),tt("action").append(e)});
