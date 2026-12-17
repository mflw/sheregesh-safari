(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const ec=2500,ht=1410,Rr=20,{abs:Cr,sin:gi,min:Sr,max:Zn,exp:jf}=Math,sa=(i,e,t)=>{const n=Sr(1,Zn(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Kf(i){if(i.metres>=i.nextGate-107){const e=(i.seed^Math.round(i.nextGate/ec))&1?1:-1;i.route={x:i.x+26*gi(i.travel),d:i.d+99,sign:e},i.nextGate+=ec}i.route&&i.d>i.route.d+ht+170&&(i.route=null)}function nn(i,e){return i.x+i.sign*(6+30*(1-jf(-Zn(e,0)/90))+15*gi(.018*e)+4*gi(.031*e))}function tc(i,e,t){if(!i)return 1/0;const n=t-i.d;return n<-36||n>ht+70?1/0:Sr(Cr(n)-18,Cr(e-nn(i,n))-Rr+Zn(0,-n))}function Pr(i,e,t,n=0){if(!i)return!1;const r=t-i.d;return r>ht+69?!1:r>ht-7&&Cr(e-nn(i,ht))<78+n?!0:tc(i,e,t)<n}function Nl(i,e,t,n,r){if(!i)return n;const s=t-i.d;if(s<-36||s>ht+70)return n;const o=Cr(e-nn(i,s)),a=sa(ht-16,ht+12,s),c=(1-sa(0,16,Sr(Cr(s)-18,o-Rr+Zn(0,-s)-a*65)))*(1-sa(ht+40,ht+70,s));return c<=0?n:n+c*(-.256*t+1.96*gi(s*.039)+.48*gi(s*.077)-n)}const Ah=`
  uniform vec3 piste;
  float trailX(float z){
    return piste.x+piste.z*(6.+30.*(1.-exp(-max(0.,z)/90.))+15.*sin(.018*z)+4.*sin(.031*z));
  }
  float roadEdge(vec2 p){
    float z=p.y-piste.y;
    return min(abs(z)-18.,abs(p.x-trailX(z))-${Rr}.+max(0.,-z));
  }
  vec3 groomSnow(vec2 p,vec3 n){
    float z=p.y-piste.y;
    if(piste.z==0. || z< -36. || z>${ht+70}.)return n;
    float dx=p.x-trailX(z), k=clamp((z-${ht-16}.)/28.,0.,1.);
    float side=abs(dx)-${Rr}.+max(0.,-z)-65.*k*k*(3.-2.*k), crossway=abs(z)-18.;
    float t=clamp(min(side,crossway)/16.,0.,1.);
    if(t>=1.)return n;
    float end=clamp((z-${ht+40}.)/30.,0.,1.);
    float slope=piste.z*((z>0. ? exp(-z/90.)/3. : 0.)+.27*cos(.018*z)+.124*cos(.031*z));
    vec2 grad=side<crossway ? vec2(sign(dx),-sign(dx)*slope-step(z,0.)-65.*6.*k*(1.-k)/28.) : vec2(0.,sign(z));
    float edge=1.-t*t*(3.-2.*t), stop=1.-end*end*(3.-2.*end);
    vec2 dw=-6.*t*(1.-t)*grad/16.*stop-vec2(0.,6.*end*(1.-end)*edge/30.);
    vec3 hill=vec3(1.96*sin(z*.039)+.48*sin(z*.077),0.,.07644*cos(z*.039)+.03696*cos(z*.077));
    return mix(n,hill,edge*stop)+vec3(0.,dw*(hill.x-n.x));
  }
`;function $f(i){const e=[];for(let t=0;t<14;t++){const n=t===3||t===9||t===12;e.push({i:t,board:n||t%3===1,rest:n,gettingUp:t===9,phase:i%97+t*2.39,speed:n?0:[6.5,12,16,10,9][t%5],side:t===9?-1:1,active:!1})}return e}function Fl(i,e,t,n){const r=i.phase+n*(i.speed<9?.77:1.04);if(i.rest){i.x=nn(e,t)+i.side*(Rr-1.6)+.28*gi(i.phase),i.d=e.d+t;return}const s=8.6*gi(i.phase)+(i.speed<9?5.8:3.1)*gi(r);i.x=nn(e,Zn(0,t))+s+e.sign*1.17*Sr(0,t),i.d=e.d+Zn(0,t)+.13*Sr(0,t)-.14*s*Zn(0,Sr(1,1-t/22))}function Zf(i,e,t){const n=e.route;if(!n)return;const r=e.d-n.d;if(r<-119||r>ht+15||Cr(e.x-nn(n,r))>150){for(const s of i)s.active=!1;return}for(const s of i){(!s.active||s.z<r-14||!s.rest&&s.z>r+164)&&(s.z=s.active?s.z<r-14?s.z+158:r-12:(s.rest?Zn(0,r-8):r-8)+s.i*10,s.active=!0,Fl(s,n,s.z,e.age-t));const o=s.x,a=s.d;if(s.z+=t*s.speed,Fl(s,n,s.z,e.age),s.visible=s.z>-98&&s.z<ht-9&&s.d-e.d<108&&s.d>e.d-2,!!s.visible&&(s.turn=s.rest?s.side*1.52:Math.atan2(s.x-o,Zn(1e-4,s.d-a)),!e.fall&&!e.joined&&e.air<(s.rest?.8:1.6)&&Math.hypot(e.x-s.x,.76*(e.d-s.d))<(s.rest?.8:.66)))return s}}function bn(i,e,t){let n=Math.imul(i,1597334677)^Math.imul(e,3812015801)^t;return()=>{n=n+1831565813|0;let r=Math.imul(n^n>>>15,1|n);return r^=r+Math.imul(r^r>>>7,61|r),((r^r>>>14)>>>0)/4294967296}}const mt=348,Wi=.256,br=i=>i-mt*(Math.floor(i/mt)+.5),Hi=mt/2,{abs:Wo,cos:Rh,sin:jn,floor:el}=Math,Uo=[[.76,-.09,.032],[.76,.052,.102],[.87,.12,.031],[.325,.114,.067],[.325,-.002,.111],[.15,.24,-.21],[.15,.24,.074],[.0475,.14,.55],[.0475,-.74,-.03],[.0165,.67,1.34],[.0165,1.37,-.34]];let Gs;function Xo(i=0){if(Gs?.seed===i)return Gs;const e=bn(901,73,i),t=()=>2*Math.PI*e(),n=(e()<.5?-1:1)*(.87+.26*e()),r=new Float32Array(4*Uo.length);Uo.forEach(([a,c,l],f)=>{const u=f<5?.84+.32*e():1,h=f<5?.8+.35*e():1;r.set([a*h,c*n,l*u,t()],4*f)});const s=new Float32Array([t(),t(),1.14+.27*e(),.93+.18*e()]),o=new Float32Array([t(),t(),(e()-.5)*.54,5.3+1.6*e()]);return Gs={seed:i,waves:r,wind:s,ice:o},Gs}function Ch(i,e){const t=jn(2.07*i+e[0]);return i===0?47+6*t:i*Hi+41+10*t}function Jf(i,e,t){const n=el(e/Hi),r=e-Ch(n,t);if(r<-14||r>8)return 0;const s=.127*i+2.17*n+t[1],o=(r-1.9*jn(s))/t[3],a=Math.max(0,1-Wo(o)/(o<0?10:4.7));return(t[2]+.35*Rh(1.43*s))*a*a*(3-2*a)}function Qf(i,e,t){const{ice:n}=Xo(t),r=el(e/Hi),s=e-r*Hi-116-13*jn(1.63*r+n[0]);if(Wo(s)>19)return 0;const o=i-12*jn(2.4*r+n[1])-n[2]*s,a=o-27*Math.round(o/27),c=a/n[3],l=(s+2*jn(.57*a))/11.5,f=c*c+l*l+.13*jn(.74*i+.92*e)+.09*Rh(1.82*i-.53*e),u=Math.min(1,Math.max(0,(1.12-f)*3));return u*u*(3-2*u)}function ed(i,e,t){if(e<1e3)return 0;const n=el(e/mt),r=e-n*mt-313;if(Wo(r)>9)return 0;const s=i-11*jn(1.73*n+t[1]),o=(s-22*Math.round(s/22))/4.3,a=(r+2*jn(.17*i+t[0]))/6.7;return t[2]*Math.max(0,1-o*o-a*a)**3}function Nt(i,e,t,n){const{waves:r,wind:s}=Xo(t),o=Math.min(1,Math.max(0,(e-10)/60));let a=0;for(let h=0;h<r.length;h+=4)h===12&&(a*=o*o*(3-2*o)),a+=r[h]*jn(i*r[h+1]+e*r[h+2]+r[h+3]);a+=Jf(i,e,s)+ed(i,e,s);const c=br(e),l=Wo(c);if(l>=23)return Nl(n,i,e,-Wi*e+a);const f=Math.min(1,Math.max(0,(l-4)/19)),u=Math.min(1,Math.max(0,(l-3.35)/8.65));return Nl(n,i,e,-Wi*e+a*f*f*(3-2*f)+.145*c*(1-u*u*(3-2*u)))}function Ph(i){const e=i.uTerrainWaves={value:null},t=i.uWindLip={value:null},n=i.uIceField={value:null},r=i.piste={value:new Float32Array(3)};return(s,o)=>{o?r.value.set([o.x,o.d,o.sign]):r.value[2]=0;const a=Xo(s);e.value=a.waves,t.value=a.wind,n.value=a.ice}}const Lh=`
  ${Ah}
  uniform vec4 uTerrainWaves[${Uo.length}];
  uniform vec4 uWindLip;
  vec3 surface(vec2 p){
    vec3 n=vec3(0.);
    for(int i=0;i<${Uo.length};i++){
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
    float kLip=floor(p.y/${Hi}.);
    float shift=sin(2.07*kLip+uWindLip.x);
    float z=p.y-(kLip==0. ? 47.+6.*shift : kLip*${Hi}.+41.+10.*shift);
    if(z > -14. && z < 8.){
      float phi=.127*p.x+2.17*kLip+uWindLip.y;
      float lip=z-1.9*sin(phi);
      float rate=(lip<0.?.1:-1./4.7)/uWindLip.w;
      float f=clamp(1.+lip*rate,0.,1.);
      float amp=uWindLip.z+.35*cos(1.43*phi);
      float shape=f*f*(3.-2.*f), slope=amp*rate*6.*f*(1.-f);
      n+=vec3(amp*shape,-.35*1.43*.127*sin(1.43*phi)*shape-1.9*.127*cos(phi)*slope,slope);
    }
    float pillowZ=mod(p.y,${mt}.)-313.;
    if(p.y>=1000. && abs(pillowZ)<9.){
      float a=.17*p.x+uWindLip.x;
      float c=11.*sin(1.73*floor(p.y/${mt}.)+uWindLip.y);
      float u=(mod(p.x-c+11.,22.)-11.)/4.3, v=(pillowZ+2.*sin(a))/6.7;
      float h=max(0.,1.-u*u-v*v);
      n+=uWindLip.z*h*h*vec3(h,-6.*(u/4.3+v*.34*cos(a)/6.7),-6.*v/6.7);
    }
    float q=mod(p.y,${mt}.)-${Hi}.;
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
`,{abs:ds,min:td,max:No,sin:nd,cos:id,floor:Yr}=Math,rd=["log","well","rock","ravine","log","creek"],Ih={log:"Бревно",well:"Колодец",rock:"Камень",ravine:"Овраг",creek:"Ручей"};function Dh(i,e,t,n,r=80){const s=[];for(let o=No(3,Yr((e-r)/mt));o<=Yr((e+r+32)/mt);o++)for(const[a,c]of[10,123,238].entries()){const l=o*3+a,f=bn(816,l,t),u=o*mt+c+5*(f()-.5);if(u<e-r||u>e+r+32)continue;const h=rd[(l+t%6)%6],d=h==="ravine"||h==="creek",p=d?32:21,_=f()*p;for(let g=Yr((i-_-r)/p);g<=Yr((i-_+r)/p);g++){const m=bn(g,l,t^853),y=g*p+_+(m()-.5)*3,v=u+(m()-.5)*4,x=d?9+3*m():h==="log"?3.8+1.6*m():h==="well"?2.1:1.55;if(Pr(n,y,v,x+7))continue;const E=d?1.55+m()*.63:h==="log"?.31:h==="well"?1.56:1.1,T=h==="rock"?.63+.27*m():h==="log"?.39+.12*m():0;s.push({kind:h,x:y,d:v,rx:x,rz:E,h:T,seed:Yr(m()*1e8)})}}return s}function sd(i,e,t){const n=(e-i.x)/i.rx,r=(t-i.d)/i.rz;return i.kind==="log"?No(ds(n),ds(r)):n*n+r*r}function od(i,e){if(i.fall||i.joined||i.onTrail)return;let t,n=1/0;const r=nd(i.travel),s=id(i.travel);for(const o of e){const a=o.d-i.d,c=o.x-i.x;if(ds(a)<3&&ds(c)<o.rx+.3){const f=sd(o,i.x,i.d);if(f<1&&i.air<=o.h*(o.kind==="rock"?Math.sqrt(1-f):1)+.035)return{hit:o}}const l=a/No(.1,s);a<0||l>td(n,No(15,i.speed*1.72))||ds(c-l*r)>o.rx+1||(t=o,n=l)}if(t&&!i.flight)return{object:t,range:n}}const tl="180",ad=0,Ol=1,cd=2,Uh=1,Nh=2,Xn=3,Qn=0,jt=1,Vt=2,_i=0,Er=1,Bl=2,zl=3,kl=4,ld=5,Bi=100,ud=101,hd=102,fd=103,dd=104,pd=200,md=201,gd=202,_d=203,nc=204,ic=205,vd=206,xd=207,yd=208,Md=209,Sd=210,bd=211,Ed=212,Td=213,wd=214,rc=0,sc=1,oc=2,Lr=3,ac=4,cc=5,lc=6,uc=7,nl=0,Ad=1,Rd=2,vi=0,Cd=1,Pd=2,Ld=3,Id=4,Dd=5,Ud=6,Nd=7,Hl="attached",Fd="detached",Fh=300,Ir=301,Dr=302,hc=303,fc=304,qo=306,Dn=1e3,pi=1001,Xi=1002,Xt=1003,Oh=1004,as=1005,Gt=1006,bo=1007,Pn=1008,Un=1009,Bh=1010,zh=1011,bs=1012,il=1013,qi=1014,Sn=1015,Bs=1016,rl=1017,sl=1018,Es=1020,kh=35902,Hh=35899,Vh=1021,Gh=1022,fn=1023,Ts=1026,ws=1027,ol=1028,al=1029,Wh=1030,cl=1031,ll=1033,Eo=33776,To=33777,wo=33778,Ao=33779,dc=35840,pc=35841,mc=35842,gc=35843,_c=36196,vc=37492,xc=37496,yc=37808,Mc=37809,Sc=37810,bc=37811,Ec=37812,Tc=37813,wc=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Lc=37819,Ic=37820,Dc=37821,Uc=36492,Nc=36494,Fc=36495,Oc=36283,Bc=36284,zc=36285,kc=36286,As=2300,Rs=2301,oa=2302,Vl=2400,Gl=2401,Wl=2402,Od=2500,Bd=0,Xh=1,Hc=2,zd=3200,qh=3201,ul=0,kd=1,hi="",wt="srgb",qt="srgb-linear",Fo="linear",lt="srgb",tr=7680,Xl=519,Hd=512,Vd=513,Gd=514,Yh=515,Wd=516,Xd=517,qd=518,Yd=519,Vc=35044,hl=35048,ql="300 es",Ln=2e3,Oo=2001;class kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yl=1234567;const ps=Math.PI/180,Ur=180/Math.PI;function dn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function fl(i,e){return(i%e+e)%e}function jd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Kd(i,e,t){return i!==e?(t-i)/(e-i):0}function ms(i,e,t){return(1-t)*i+t*e}function $d(i,e,t,n){return ms(i,e,1-Math.exp(-t*n))}function Zd(i,e=1){return e-Math.abs(fl(i,e*2)-e)}function Jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tp(i,e){return i+Math.random()*(e-i)}function np(i){return i*(.5-Math.random())}function ip(i){i!==void 0&&(Yl=i);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(i){return i*ps}function sp(i){return i*Ur}function op(i){return(i&i-1)===0&&i!==0}function ap(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lp(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),f=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*f,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*f,a*l);break;case"XZX":i.set(a*f,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Tt={DEG2RAD:ps,RAD2DEG:Ur,generateUUID:dn,clamp:$e,euclideanModulo:fl,mapLinear:jd,inverseLerp:Kd,lerp:ms,damp:$d,pingpong:Zd,smoothstep:Jd,smootherstep:Qd,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:rp,radToDeg:sp,isPowerOfTwo:op,ceilPowerOfTwo:ap,floorPowerOfTwo:cp,setQuaternionFromProperEuler:lp,normalize:ot,denormalize:xn};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],f=n[r+2],u=n[r+3];const h=s[o+0],d=s[o+1],p=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==h||l!==d||f!==p){let g=1-a;const m=c*h+l*d+f*p+u*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const E=Math.sqrt(v),T=Math.atan2(E,m*y);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const x=a*y;if(c=c*g+h*x,l=l*g+d*x,f=f*g+p*x,u=u*g+_*x,g===1-a){const E=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=E,l*=E,f*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],f=n[r+3],u=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+f*u+c*d-l*h,e[t+1]=c*p+f*h+l*u-a*d,e[t+2]=l*p+f*d+a*h-c*u,e[t+3]=f*p-a*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(r/2),u=a(s/2),h=c(n/2),d=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"YZX":this._x=h*f*u+l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u-h*d*p;break;case"XZY":this._x=h*f*u-l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-n*l,this._z=s*f+o*l+n*c-r*a,this._w=o*f-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),f=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*f,this.y=n+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new D,jl=new Wt;class qe{constructor(e,t,n,r,s,o,a,c,l){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],_=r[0],g=r[3],m=r[6],y=r[1],v=r[4],x=r[7],E=r[2],T=r[5],A=r[8];return s[0]=o*_+a*y+c*E,s[3]=o*g+a*v+c*T,s[6]=o*m+a*x+c*A,s[1]=l*_+f*y+u*E,s[4]=l*g+f*v+u*T,s[7]=l*m+f*x+u*A,s[2]=h*_+d*y+p*E,s[5]=h*g+d*v+p*T,s[8]=h*m+d*x+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*s*f+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,h=a*c-f*s,d=l*s-o*c,p=t*u+n*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(r*l-f*n)*_,e[2]=(a*n-r*o)*_,e[3]=h*_,e[4]=(f*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new qe;function jh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){const i=Cs("canvas");return i.style.display="block",i}const Kl={};function Ps(i){i in Kl||(Kl[i]=!0,console.warn(i))}function hp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const $l=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){const i={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?Fo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qt]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:$l,fromXYZ:Zl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:$l,fromXYZ:Zl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}const nt=fp();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let nr;class dp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=Cs("canvas")),nr.width=e.width,nr.height=e.height;const r=nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Jn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pp=0;class dl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(la(r[o].image)):s.push(la(r[o]))}else s=la(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mp=0;const ua=new D;class At extends kr{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,n=pi,r=pi,s=Gt,o=Pn,a=fn,c=Un,l=At.DEFAULT_ANISOTROPY,f=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=dn(),this.name="",this.source=new dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Xi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Xi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=Fh;At.DEFAULT_ANISOTROPY=1;class et{constructor(e=0,t=0,n=0,r=1){et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(d+1)/2,E=(m+1)/2,T=(f+h)/4,A=(u+_)/4,R=(p+g)/4;return v>x&&v>E?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=T/n,s=A/n):x>E?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=T/r,s=R/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=A/s,r=R/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(h-f)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gp extends kr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new At(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new dl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends gp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kh extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _p extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(s,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(e.matrixWorld),this.union(Ws)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Xs.subVectors(this.max,jr),ir.subVectors(e.a,jr),rr.subVectors(e.b,jr),sr.subVectors(e.c,jr),ri.subVectors(rr,ir),si.subVectors(sr,rr),Ti.subVectors(ir,sr);let t=[0,-ri.z,ri.y,0,-si.z,si.y,0,-Ti.z,Ti.y,ri.z,0,-ri.x,si.z,0,-si.x,Ti.z,0,-Ti.x,-ri.y,ri.x,0,-si.y,si.x,0,-Ti.y,Ti.x,0];return!ha(t,ir,rr,sr,Xs)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,ir,rr,sr,Xs))?!1:(qs.crossVectors(ri,si),t=[qs.x,qs.y,qs.z],ha(t,ir,rr,sr,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,Ws=new ti,ir=new D,rr=new D,sr=new D,ri=new D,si=new D,Ti=new D,jr=new D,Xs=new D,qs=new D,wi=new D;function ha(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){wi.fromArray(i,s);const a=r.x*Math.abs(wi.x)+r.y*Math.abs(wi.y)+r.z*Math.abs(wi.z),c=e.dot(wi),l=t.dot(wi),f=n.dot(wi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const vp=new ti,Kr=new D,fa=new D;class Tn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const t=Kr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Kr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(fa)),this.expandByPoint(Kr.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bn=new D,da=new D,Ys=new D,oi=new D,pa=new D,js=new D,ma=new D;class Yo{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){da.copy(e).add(t).multiplyScalar(.5),Ys.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(da);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ys),a=oi.dot(this.direction),c=-oi.dot(Ys),l=oi.lengthSq(),f=Math.abs(1-o*o);let u,h,d,p;if(f>0)if(u=o*c-a,h=o*a-c,p=s*f,u>=0)if(h>=-p)if(h<=p){const _=1/f;u*=_,h*=_,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(da).addScaledVector(Ys,h),d}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),r=Bn.dot(Bn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,r,s){pa.subVectors(t,e),js.subVectors(n,e),ma.crossVectors(pa,js);let o=this.direction.dot(ma),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);const c=a*this.direction.dot(js.crossVectors(oi,js));if(c<0)return null;const l=a*this.direction.dot(pa.cross(oi));if(l<0||c+l>o)return null;const f=-a*oi.dot(ma);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,r,s,o,a,c,l,f,u,h,d,p,_,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,f,u,h,d,p,_,g)}set(e,t,n,r,s,o,a,c,l,f,u,h,d,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),s=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=o*f,d=o*u,p=a*f,_=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*f,d=c*u,p=l*f,_=l*u;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*f,d=c*u,p=l*f,_=l*u;t[0]=h-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*f,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*f,d=o*u,p=a*f,_=a*u;t[0]=c*f,t[4]=p*l-d,t[8]=h*l+_,t[1]=c*u,t[5]=_*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*f,t[4]=_-h*u,t[8]=p*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*u+p,t[10]=h-_*u}else if(e.order==="XZY"){const h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+_,t[5]=o*f,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*f,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,yp)}lookAt(e,t,n){const r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ai.crossVectors(n,Jt),ai.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ai.crossVectors(n,Jt)),ai.normalize(),Ks.crossVectors(Jt,ai),r[0]=ai.x,r[4]=Ks.x,r[8]=Jt.x,r[1]=ai.y,r[5]=Ks.y,r[9]=Jt.y,r[2]=ai.z,r[6]=Ks.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],v=n[7],x=n[11],E=n[15],T=r[0],A=r[4],R=r[8],S=r[12],b=r[1],L=r[5],N=r[9],O=r[13],U=r[2],P=r[6],z=r[10],B=r[14],k=r[3],Z=r[7],J=r[11],ne=r[15];return s[0]=o*T+a*b+c*U+l*k,s[4]=o*A+a*L+c*P+l*Z,s[8]=o*R+a*N+c*z+l*J,s[12]=o*S+a*O+c*B+l*ne,s[1]=f*T+u*b+h*U+d*k,s[5]=f*A+u*L+h*P+d*Z,s[9]=f*R+u*N+h*z+d*J,s[13]=f*S+u*O+h*B+d*ne,s[2]=p*T+_*b+g*U+m*k,s[6]=p*A+_*L+g*P+m*Z,s[10]=p*R+_*N+g*z+m*J,s[14]=p*S+_*O+g*B+m*ne,s[3]=y*T+v*b+x*U+E*k,s[7]=y*A+v*L+x*P+E*Z,s[11]=y*R+v*N+x*z+E*J,s[15]=y*S+v*O+x*B+E*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+s*c*u-r*l*u-s*a*h+n*l*h+r*a*d-n*c*d)+_*(+t*c*d-t*l*h+s*o*h-r*o*d+r*l*f-s*c*f)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*f-n*l*f)+m*(-r*a*f-t*c*u+t*a*h+r*o*u-n*o*h+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=u*g*l-_*h*l+_*c*d-a*g*d-u*c*m+a*h*m,v=p*h*l-f*g*l-p*c*d+o*g*d+f*c*m-o*h*m,x=f*_*l-p*u*l+p*a*d-o*_*d-f*a*m+o*u*m,E=p*u*c-f*_*c-p*a*h+o*_*h+f*a*g-o*u*g,T=t*y+n*v+r*x+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=y*A,e[1]=(_*h*s-u*g*s-_*r*d+n*g*d+u*r*m-n*h*m)*A,e[2]=(a*g*s-_*c*s+_*r*l-n*g*l-a*r*m+n*c*m)*A,e[3]=(u*c*s-a*h*s-u*r*l+n*h*l+a*r*d-n*c*d)*A,e[4]=v*A,e[5]=(f*g*s-p*h*s+p*r*d-t*g*d-f*r*m+t*h*m)*A,e[6]=(p*c*s-o*g*s-p*r*l+t*g*l+o*r*m-t*c*m)*A,e[7]=(o*h*s-f*c*s+f*r*l-t*h*l-o*r*d+t*c*d)*A,e[8]=x*A,e[9]=(p*u*s-f*_*s-p*n*d+t*_*d+f*n*m-t*u*m)*A,e[10]=(o*_*s-p*a*s+p*n*l-t*_*l-o*n*m+t*a*m)*A,e[11]=(f*a*s-o*u*s-f*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=E*A,e[13]=(f*_*r-p*u*r+p*n*h-t*_*h-f*n*g+t*u*g)*A,e[14]=(p*a*r-o*_*r-p*n*c+t*_*c+o*n*g-t*a*g)*A,e[15]=(o*u*r-f*a*r+f*n*c-t*u*c-o*n*h+t*a*h)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+n,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,u=a+a,h=s*l,d=s*f,p=s*u,_=o*f,g=o*u,m=a*u,y=c*l,v=c*f,x=c*u,E=n.x,T=n.y,A=n.z;return r[0]=(1-(_+m))*E,r[1]=(d+x)*E,r[2]=(p-v)*E,r[3]=0,r[4]=(d-x)*T,r[5]=(1-(h+m))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(p+v)*A,r[9]=(g-y)*A,r[10]=(1-(h+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=or.set(r[0],r[1],r[2]).length();const o=or.set(r[4],r[5],r[6]).length(),a=or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mn.copy(this);const l=1/s,f=1/o,u=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=f,mn.elements[5]*=f,mn.elements[6]*=f,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ln,c=!1){const l=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r);let p,_;if(c)p=s/(o-s),_=o*s/(o-s);else if(a===Ln)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Oo)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ln,c=!1){const l=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r);let p,_;if(c)p=1/(o-s),_=o/(o-s);else if(a===Ln)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===Oo)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const or=new D,mn=new Xe,xp=new D(0,0,0),yp=new D(1,1,1),ai=new D,Ks=new D,Jt=new D,Jl=new Xe,Ql=new Wt;class rn{constructor(e=0,t=0,n=0,r=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class $h{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mp=0;const eu=new D,ar=new Wt,zn=new Xe,$s=new D,$r=new D,Sp=new D,bp=new Wt,tu=new D(1,0,0),nu=new D(0,1,0),iu=new D(0,0,1),ru={type:"added"},Ep={type:"removed"},cr={type:"childadded",child:null},ga={type:"childremoved",child:null};class _t extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new D,t=new rn,n=new Wt,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new qe}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$s.copy(e):$s.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt($r,$s,this.up):zn.lookAt($s,$r,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),ar.setFromRotationMatrix(zn),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}_t.DEFAULT_UP=new D(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new D,kn=new D,_a=new D,Hn=new D,lr=new D,ur=new D,su=new D,va=new D,xa=new D,ya=new D,Ma=new et,Sa=new et,ba=new et;class yn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gn.subVectors(r,t),kn.subVectors(n,t),_a.subVectors(e,t);const o=gn.dot(gn),a=gn.dot(kn),c=gn.dot(_a),l=kn.dot(kn),f=kn.dot(_a),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const h=1/u,d=(l*c-a*f)*h,p=(o*f-a*c)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Hn.x),c.addScaledVector(o,Hn.y),c.addScaledVector(a,Hn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ma.setScalar(0),Sa.setScalar(0),ba.setScalar(0),Ma.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ma,s.x),o.addScaledVector(Sa,s.y),o.addScaledVector(ba,s.z),o}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),kn.subVectors(e,t),gn.cross(kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),gn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;lr.subVectors(r,n),ur.subVectors(s,n),va.subVectors(e,n);const c=lr.dot(va),l=ur.dot(va);if(c<=0&&l<=0)return t.copy(n);xa.subVectors(e,r);const f=lr.dot(xa),u=ur.dot(xa);if(f>=0&&u<=f)return t.copy(r);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(lr,o);ya.subVectors(e,s);const d=lr.dot(ya),p=ur.dot(ya);if(p>=0&&d<=p)return t.copy(s);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ur,a);const g=f*p-d*u;if(g<=0&&u-f>=0&&d-p>=0)return su.subVectors(s,r),a=(u-f)/(u-f+(d-p)),t.copy(r).addScaledVector(su,a);const m=1/(g+_+h);return o=_*m,a=h*m,t.copy(n).addScaledVector(lr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function Ea(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=fl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ea(o,s,e+1/3),this.g=Ea(o,s,e),this.b=Ea(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const n=Zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return nt.workingToColorSpace(Ot.copy(this),e),Math.round($e(Ot.r*255,0,255))*65536+Math.round($e(Ot.g*255,0,255))*256+Math.round($e(Ot.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ot.copy(this),t);const n=Ot.r,r=Ot.g,s=Ot.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=wt){nt.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,r=Ot.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Zs);const n=ms(ci.h,Zs.h,t),r=ms(ci.s,Zs.s,t),s=ms(ci.l,Zs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new ke;ke.NAMES=Zh;let Tp=0;class En extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=Er,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Kn extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new D,Js=new be;let wp=0;class Lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}}class Jh extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Qh extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ap=0;const ln=new Xe,Ta=new _t,hr=new D,Qt=new ti,Zr=new ti,Pt=new D;class Mt extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?Qh:Jh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(Qt.min,Zr.min),Qt.expandByPoint(Pt),Pt.addVectors(Qt.max,Zr.max),Qt.expandByPoint(Pt)):(Qt.expandByPoint(Zr.min),Qt.expandByPoint(Zr.max))}Qt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Pt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Pt.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(e,l),Pt.add(hr)),r=Math.max(r,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;const l=new D,f=new D,u=new D,h=new be,d=new be,p=new be,_=new D,g=new D;function m(R,S,b){l.fromBufferAttribute(n,R),f.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),h.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,b),f.sub(l),u.sub(l),d.sub(h),p.sub(h);const L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(_.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(L),a[R].add(_),a[S].add(_),a[b].add(_),c[R].add(g),c[S].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,S=y.length;R<S;++R){const b=y[R],L=b.start,N=b.count;for(let O=L,U=L+N;O<U;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const v=new D,x=new D,E=new D,T=new D;function A(R){E.fromBufferAttribute(r,R),T.copy(E);const S=a[R];v.copy(S),v.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(T,S);const L=x.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,S=y.length;R<S;++R){const b=y[R],L=b.start,N=b.count;for(let O=L,U=L+N;O<U;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,f=new D,u=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,h=new l.constructor(c.length*f);let d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*f;for(let m=0;m<f;m++)h[p++]=l[d++]}return new Lt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ou=new Xe,Ai=new Yo,Qs=new Tn,au=new D,eo=new D,to=new D,no=new D,wa=new D,io=new D,cu=new D,ro=new D;class ft extends _t{constructor(e=new Mt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){io.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(wa.fromBufferAttribute(u,e),o?io.addScaledVector(wa,f):io.addScaledVector(wa.sub(t),f))}t.add(io)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(s),Ai.copy(e.ray).recast(e.near),!(Qs.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Qs,au)===null||Ai.origin.distanceToSquared(au)>(e.far-e.near)**2))&&(ou.copy(s).invert(),Ai.copy(e.ray).applyMatrix4(ou),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,E=v;x<E;x+=3){const T=a.getX(x),A=a.getX(x+1),R=a.getX(x+2);r=so(this,m,e,n,l,f,u,T,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);r=so(this,o,e,n,l,f,u,y,v,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,E=v;x<E;x+=3){const T=x,A=x+1,R=x+2;r=so(this,m,e,n,l,f,u,T,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=g,v=g+1,x=g+2;r=so(this,o,e,n,l,f,u,y,v,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Rp(i,e,t,n,r,s,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Qn,a),c===null)return null;ro.copy(a),ro.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ro);return l<t.near||l>t.far?null:{distance:l,point:ro.clone(),object:i}}function so(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,eo),i.getVertexPosition(c,to),i.getVertexPosition(l,no);const f=Rp(i,e,t,n,eo,to,no,cu);if(f){const u=new D;yn.getBarycoord(cu,eo,to,no,u),r&&(f.uv=yn.getInterpolatedAttribute(r,a,c,l,u,new be)),s&&(f.uv1=yn.getInterpolatedAttribute(s,a,c,l,u,new be)),o&&(f.normal=yn.getInterpolatedAttribute(o,a,c,l,u,new D),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new D,materialIndex:0};yn.getNormal(eo,to,no,h.normal),f.face=h,f.barycoord=u}return f}class yi extends Mt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(u,2));function p(_,g,m,y,v,x,E,T,A,R,S){const b=x/A,L=E/R,N=x/2,O=E/2,U=T/2,P=A+1,z=R+1;let B=0,k=0;const Z=new D;for(let J=0;J<z;J++){const ne=J*L-O;for(let re=0;re<P;re++){const de=re*b-N;Z[_]=de*y,Z[g]=ne*v,Z[m]=U,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[m]=T>0?1:-1,f.push(Z.x,Z.y,Z.z),u.push(re/A),u.push(1-J/R),B+=1}}for(let J=0;J<R;J++)for(let ne=0;ne<A;ne++){const re=h+ne+P*J,de=h+ne+P*(J+1),Pe=h+(ne+1)+P*(J+1),Me=h+(ne+1)+P*J;c.push(re,de,Me),c.push(de,Pe,Me),k+=6}a.addGroup(d,k,S),d+=k,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Nr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function kt(i){const e={};for(let t=0;t<i.length;t++){const n=Nr(i[t]);for(const r in n)e[r]=n[r]}return e}function Cp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ef(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const pl={clone:Nr,merge:kt};var Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class tf extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new D,lu=new be,uu=new be;class Ht extends tf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,lu,uu),t.subVectors(uu,lu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ps*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fr=-90,dr=1;class Ip extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ht(fr,dr,e,t);r.layers=this.layers,this.add(r);const s=new Ht(fr,dr,e,t);s.layers=this.layers,this.add(s);const o=new Ht(fr,dr,e,t);o.layers=this.layers,this.add(o);const a=new Ht(fr,dr,e,t);a.layers=this.layers,this.add(a);const c=new Ht(fr,dr,e,t);c.layers=this.layers,this.add(c);const l=new Ht(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class nf extends At{constructor(e=[],t=Ir,n,r,s,o,a,c,l,f){super(e,t,n,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dp extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yi(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:_i});s.uniforms.tEquirect.value=t;const o=new ft(r,s),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Gt),new Ip(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class tn extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Up={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Np extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ml{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const zt=new D;class ei{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ei(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const hu=new D,fu=new et,du=new et,Fp=new D,pu=new Xe,oo=new D,Ra=new Tn,mu=new Xe,Ca=new Yo;class Op extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(r),e.ray.intersectsSphere(Ra)!==!1&&(mu.copy(r).invert(),Ca.copy(e.ray).applyMatrix4(mu),!(this.boundingBox!==null&&Ca.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ca)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;fu.fromBufferAttribute(r.attributes.skinIndex,e),du.fromBufferAttribute(r.attributes.skinWeight,e),hu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=du.getComponent(s);if(o!==0){const a=fu.getComponent(s);pu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fp.copy(hu).applyMatrix4(pu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class rf extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jo extends At{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Xt,f=Xt,u,h){super(null,o,a,c,l,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gu=new Xe,Bp=new Xe;class gl{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Bp;gu.multiplyMatrices(a,t[s]),gu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new gl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new jo(t,e,e,fn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new rf),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class Gc extends Lt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const pr=new Xe,_u=new Xe,ao=[],vu=new ti,zp=new Xe,Jr=new ft,Qr=new Tn;class Ko extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,zp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),vu.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(vu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Qr.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,pr),_u.multiplyMatrices(n,pr),Jr.matrixWorld=_u,Jr.raycast(e,ao);for(let o=0,a=ao.length;o<a;o++){const c=ao[o];c.instanceId=s,c.object=this,t.push(c)}ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(r*this.count),r,this.count,ol,Sn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pa=new D,kp=new D,Hp=new qe;class Fi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Pa.subVectors(n,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hp.getNormalMatrix(e),r=this.coplanarPoint(Pa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Tn,Vp=new be(.5,.5),co=new D;class $o{constructor(e=new Fi,t=new Fi,n=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],h=s[6],d=s[7],p=s[8],_=s[9],g=s[10],m=s[11],y=s[12],v=s[13],x=s[14],E=s[15];if(r[0].setComponents(l-o,d-f,m-p,E-y).normalize(),r[1].setComponents(l+o,d+f,m+p,E+y).normalize(),r[2].setComponents(l+a,d+u,m+_,E+v).normalize(),r[3].setComponents(l-a,d-u,m-_,E-v).normalize(),n)r[4].setComponents(c,h,g,x).normalize(),r[5].setComponents(l-c,d-h,m-g,E-x).normalize();else if(r[4].setComponents(l-c,d-h,m-g,E-x).normalize(),t===Ln)r[5].setComponents(l+c,d+h,m+g,E+x).normalize();else if(t===Oo)r[5].setComponents(c,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=Vp.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(co.x=r.normal.x>0?e.max.x:e.min.x,co.y=r.normal.y>0?e.max.y:e.min.y,co.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sf extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bo=new D,zo=new D,xu=new Xe,es=new Yo,lo=new Tn,La=new D,yu=new D;class _l extends _t{constructor(e=new Mt,t=new sf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Bo.fromBufferAttribute(t,r-1),zo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Bo.distanceTo(zo);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),lo.radius+=s,e.ray.intersectsSphere(lo)===!1)return;xu.copy(r).invert(),es.copy(e.ray).applyMatrix4(xu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=f.getX(_),y=f.getX(_+1),v=uo(this,e,es,c,m,y,_);v&&t.push(v)}if(this.isLineLoop){const _=f.getX(p-1),g=f.getX(d),m=uo(this,e,es,c,_,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=uo(this,e,es,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=uo(this,e,es,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function uo(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(Bo.fromBufferAttribute(a,r),zo.fromBufferAttribute(a,s),t.distanceSqToSegment(Bo,zo,La,yu)>n)return;La.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(La);if(!(l<e.near||l>e.far))return{distance:l,point:yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Mu=new D,Su=new D;class Gp extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mu.fromBufferAttribute(t,r),Su.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mu.distanceTo(Su);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wp extends _l{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class of extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bu=new Xe,Wc=new Yo,ho=new Tn,fo=new D;class af extends _t{constructor(e=new Mt,t=new of){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ho.radius+=s,e.ray.intersectsSphere(ho)===!1)return;bu.copy(r).invert(),Wc.copy(e.ray).applyMatrix4(bu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,_=d;p<_;p++){const g=l.getX(p);fo.fromBufferAttribute(u,g),Eu(fo,g,c,r,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=h,_=d;p<_;p++)fo.fromBufferAttribute(u,p),Eu(fo,p,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Eu(i,e,t,n,r,s,o){const a=Wc.distanceSqToPoint(i);if(a<t){const c=new D;Wc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Zo extends At{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cf extends At{constructor(e,t,n=qi,r,s,o,a=Xt,c=Xt,l,f=Ts,u=1){if(f!==Ts&&f!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,r,s,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class lf extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ko extends Mt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],h=[],d=[];let p=0;const _=[],g=n/2;let m=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function y(){const x=new D,E=new D;let T=0;const A=(t-e)/n;for(let R=0;R<=s;R++){const S=[],b=R/s,L=b*(t-e)+e;for(let N=0;N<=r;N++){const O=N/r,U=O*c+a,P=Math.sin(U),z=Math.cos(U);E.x=L*P,E.y=-b*n+g,E.z=L*z,u.push(E.x,E.y,E.z),x.set(P,A,z).normalize(),h.push(x.x,x.y,x.z),d.push(O,1-b),S.push(p++)}_.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){const b=_[S][R],L=_[S+1][R],N=_[S+1][R+1],O=_[S][R+1];(e>0||S!==0)&&(f.push(b,L,O),T+=3),(t>0||S!==s-1)&&(f.push(L,N,O),T+=3)}l.addGroup(m,T,0),m+=T}function v(x){const E=p,T=new be,A=new D;let R=0;const S=x===!0?e:t,b=x===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,g*b,0),h.push(0,b,0),d.push(.5,.5),p++;const L=p;for(let N=0;N<=r;N++){const U=N/r*c+a,P=Math.cos(U),z=Math.sin(U);A.x=S*z,A.y=g*b,A.z=S*P,u.push(A.x,A.y,A.z),h.push(0,b,0),T.x=P*.5+.5,T.y=z*.5*b+.5,d.push(T.x,T.y),p++}for(let N=0;N<r;N++){const O=E+N,U=L+N;x===!0?f.push(U,U+1,O):f.push(U+1,U,O),R+=3}l.addGroup(m,R,x===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const f=n[r],h=n[r+1]-f,d=(o-f)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,r=[],s=[],o=[],a=new D,c=new Xe;for(let d=0;d<=e;d++){const p=d/e;r[d]=this.getTangentAt(p,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos($e(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos($e(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vl extends Nn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xp extends vl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let h=(o-s)/l-(a-s)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;h*=f,d*=f,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const po=new D,Ia=new xl,Da=new xl,Ua=new xl;class qp extends Nn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(po.subVectors(r[0],r[1]).add(r[0]),l=po);const u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(po.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=po),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ia.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,p,_,g),Da.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,p,_,g),Ua.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,p,_,g)}else this.curveType==="catmullrom"&&(Ia.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),Da.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),Ua.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(Ia.calc(c),Da.calc(c),Ua.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tu(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Yp(i,e){const t=1-i;return t*t*e}function jp(i,e){return 2*(1-i)*i*e}function Kp(i,e){return i*i*e}function gs(i,e,t,n){return Yp(i,e)+jp(i,t)+Kp(i,n)}function $p(i,e){const t=1-i;return t*t*t*e}function Zp(i,e){const t=1-i;return 3*t*t*i*e}function Jp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function _s(i,e,t,n,r){return $p(i,e)+Zp(i,t)+Jp(i,n)+Qp(i,r)}class uf extends Nn{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class em extends Nn{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y),_s(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hf extends Nn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ff extends Nn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class df extends Nn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(gs(e,r.x,s.x,o.x),gs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pf extends Nn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(gs(e,r.x,s.x,o.x),gs(e,r.y,s.y,o.y),gs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mf extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Tu(a,c.x,l.x,f.x,u.x),Tu(a,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var Ho=Object.freeze({__proto__:null,ArcCurve:Xp,CatmullRomCurve3:qp,CubicBezierCurve:uf,CubicBezierCurve3:em,EllipseCurve:vl,LineCurve:hf,LineCurve3:ff,QuadraticBezierCurve:df,QuadraticBezierCurve3:pf,SplineCurve:mf});class tm extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Ho[r.type]().fromJSON(r))}return this}}class wu extends tm{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new hf(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new df(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new uf(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new mf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new vl(e,t,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gf extends wu{constructor(e){super(e),this.uuid=dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new wu().fromJSON(r))}return this}}function nm(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=_f(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=am(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=t;h<r;h+=t){const d=i[h],p=i[h+1];d<a&&(a=d),p<c&&(c=p),d>f&&(f=d),p>u&&(u=p)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}return Ls(s,o,t,a,c,l,0),o}function _f(i,e,t,n,r){let s;if(r===vm(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Au(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Au(o/n|0,i[o],i[o+1],s);return s&&Fr(s,s.next)&&(Ds(s),s=s.next),s}function ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||yt(t.prev,t,t.next)===0)){if(Ds(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ls(i,e,t,n,r,s,o){if(!i)return;!o&&s&&fm(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?rm(i,n,r,s):im(i)){e.push(c.i,i.i,l.i),Ds(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=sm(ji(i),e),Ls(i,e,t,n,r,s,2)):o===2&&om(i,e,t,n,r,s):Ls(ji(i),e,t,n,r,s,1);break}}}function im(i){const e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=Math.min(r,s,o),u=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&cs(r,a,s,c,o,l,p.x,p.y)&&yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rm(i,e,t,n){const r=i.prev,s=i,o=i.next;if(yt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,f=r.y,u=s.y,h=o.y,d=Math.min(a,c,l),p=Math.min(f,u,h),_=Math.max(a,c,l),g=Math.max(f,u,h),m=Xc(d,p,e,t,n),y=Xc(_,g,e,t,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==r&&v!==o&&cs(a,f,c,u,l,h,v.x,v.y)&&yt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==r&&x!==o&&cs(a,f,c,u,l,h,x.x,x.y)&&yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==r&&v!==o&&cs(a,f,c,u,l,h,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==r&&x!==o&&cs(a,f,c,u,l,h,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function sm(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Fr(n,r)&&xf(n,t,t.next,r)&&Is(n,r)&&Is(r,n)&&(e.push(n.i,t.i,r.i),Ds(t),Ds(t.next),t=i=r),t=t.next}while(t!==i);return ji(t)}function om(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mm(o,a)){let c=yf(o,a);o=ji(o,o.next),c=ji(c,c.next),Ls(o,e,t,n,r,s,0),Ls(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function am(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=_f(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(pm(l))}r.sort(cm);for(let s=0;s<r.length;s++)t=lm(r[s],t);return t}function cm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function lm(i,e){const t=um(i,e);if(!t)return e;const n=yf(t,i);return ji(n,n.next),ji(t,t.next)}function um(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Fr(i,t))return t;do{if(Fr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&vf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);Is(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&hm(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function hm(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function fm(i,e,t,n){let r=i;do r.z===0&&(r.z=Xc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,dm(r)}function dm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Xc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function cs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&vf(i,e,t,n,r,s,o,a)}function mm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gm(i,e)&&(Is(i,e)&&Is(e,i)&&_m(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Fr(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function xf(i,e,t,n){const r=go(yt(i,e,t)),s=go(yt(i,e,n)),o=go(yt(t,n,i)),a=go(yt(t,n,e));return!!(r!==s&&o!==a||r===0&&mo(i,t,e)||s===0&&mo(i,n,e)||o===0&&mo(t,i,n)||a===0&&mo(t,e,n))}function mo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function go(i){return i>0?1:i<0?-1:0}function gm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Is(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function _m(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yf(i,e){const t=qc(i.i,i.x,i.y),n=qc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Au(i,e,t,n){const r=qc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vm(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class xm{static triangulate(e,t,n=2){return nm(e,t,n)}}class xr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return xr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Ru(e),Cu(n,e);let o=e.length;t.forEach(Ru);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Cu(n,t[c]);const a=xm.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Ru(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class yl extends Mt{constructor(e=new gf([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ym;let v,x=!1,E,T,A,R;m&&(v=m.getSpacedPoints(f),x=!0,h=!1,E=m.computeFrenetFrames(f,!1),T=new D,A=new D,R=new D),h||(g=0,d=0,p=0,_=0);const S=a.extractPoints(l);let b=S.shape;const L=S.holes;if(!xr.isClockWise(b)){b=b.reverse();for(let ie=0,K=L.length;ie<K;ie++){const j=L[ie];xr.isClockWise(j)&&(L[ie]=j.reverse())}}function O(ie){const j=10000000000000001e-36;let ee=ie[0];for(let ae=1;ae<=ie.length;ae++){const he=ae%ie.length,le=ie[he],Ve=le.x-ee.x,Ie=le.y-ee.y,C=Ve*Ve+Ie*Ie,M=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(ee.x),Math.abs(ee.y)),V=j*M*M;if(C<=V){ie.splice(he,1),ae--;continue}ee=le}}O(b),L.forEach(O);const U=L.length,P=b;for(let ie=0;ie<U;ie++){const K=L[ie];b=b.concat(K)}function z(ie,K,j){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(K,j)}const B=b.length;function k(ie,K,j){let ee,ae,he;const le=ie.x-K.x,Ve=ie.y-K.y,Ie=j.x-ie.x,C=j.y-ie.y,M=le*le+Ve*Ve,V=le*C-Ve*Ie;if(Math.abs(V)>Number.EPSILON){const q=Math.sqrt(M),oe=Math.sqrt(Ie*Ie+C*C),te=K.x-Ve/q,Le=K.y+le/q,ve=j.x-C/oe,Re=j.y+Ie/oe,Ce=((ve-te)*C-(Re-Le)*Ie)/(le*C-Ve*Ie);ee=te+le*Ce-ie.x,ae=Le+Ve*Ce-ie.y;const pe=ee*ee+ae*ae;if(pe<=2)return new be(ee,ae);he=Math.sqrt(pe/2)}else{let q=!1;le>Number.EPSILON?Ie>Number.EPSILON&&(q=!0):le<-Number.EPSILON?Ie<-Number.EPSILON&&(q=!0):Math.sign(Ve)===Math.sign(C)&&(q=!0),q?(ee=-Ve,ae=le,he=Math.sqrt(M)):(ee=le,ae=Ve,he=Math.sqrt(M/2))}return new be(ee/he,ae/he)}const Z=[];for(let ie=0,K=P.length,j=K-1,ee=ie+1;ie<K;ie++,j++,ee++)j===K&&(j=0),ee===K&&(ee=0),Z[ie]=k(P[ie],P[j],P[ee]);const J=[];let ne,re=Z.concat();for(let ie=0,K=U;ie<K;ie++){const j=L[ie];ne=[];for(let ee=0,ae=j.length,he=ae-1,le=ee+1;ee<ae;ee++,he++,le++)he===ae&&(he=0),le===ae&&(le=0),ne[ee]=k(j[ee],j[he],j[le]);J.push(ne),re=re.concat(ne)}let de;if(g===0)de=xr.triangulateShape(P,L);else{const ie=[],K=[];for(let j=0;j<g;j++){const ee=j/g,ae=d*Math.cos(ee*Math.PI/2),he=p*Math.sin(ee*Math.PI/2)+_;for(let le=0,Ve=P.length;le<Ve;le++){const Ie=z(P[le],Z[le],he);ye(Ie.x,Ie.y,-ae),ee===0&&ie.push(Ie)}for(let le=0,Ve=U;le<Ve;le++){const Ie=L[le];ne=J[le];const C=[];for(let M=0,V=Ie.length;M<V;M++){const q=z(Ie[M],ne[M],he);ye(q.x,q.y,-ae),ee===0&&C.push(q)}ee===0&&K.push(C)}}de=xr.triangulateShape(ie,K)}const Pe=de.length,Me=p+_;for(let ie=0;ie<B;ie++){const K=h?z(b[ie],re[ie],Me):b[ie];x?(A.copy(E.normals[0]).multiplyScalar(K.x),T.copy(E.binormals[0]).multiplyScalar(K.y),R.copy(v[0]).add(A).add(T),ye(R.x,R.y,R.z)):ye(K.x,K.y,0)}for(let ie=1;ie<=f;ie++)for(let K=0;K<B;K++){const j=h?z(b[K],re[K],Me):b[K];x?(A.copy(E.normals[ie]).multiplyScalar(j.x),T.copy(E.binormals[ie]).multiplyScalar(j.y),R.copy(v[ie]).add(A).add(T),ye(R.x,R.y,R.z)):ye(j.x,j.y,u/f*ie)}for(let ie=g-1;ie>=0;ie--){const K=ie/g,j=d*Math.cos(K*Math.PI/2),ee=p*Math.sin(K*Math.PI/2)+_;for(let ae=0,he=P.length;ae<he;ae++){const le=z(P[ae],Z[ae],ee);ye(le.x,le.y,u+j)}for(let ae=0,he=L.length;ae<he;ae++){const le=L[ae];ne=J[ae];for(let Ve=0,Ie=le.length;Ve<Ie;Ve++){const C=z(le[Ve],ne[Ve],ee);x?ye(C.x,C.y+v[f-1].y,v[f-1].x+j):ye(C.x,C.y,u+j)}}}W(),Y();function W(){const ie=r.length/3;if(h){let K=0,j=B*K;for(let ee=0;ee<Pe;ee++){const ae=de[ee];Se(ae[2]+j,ae[1]+j,ae[0]+j)}K=f+g*2,j=B*K;for(let ee=0;ee<Pe;ee++){const ae=de[ee];Se(ae[0]+j,ae[1]+j,ae[2]+j)}}else{for(let K=0;K<Pe;K++){const j=de[K];Se(j[2],j[1],j[0])}for(let K=0;K<Pe;K++){const j=de[K];Se(j[0]+B*f,j[1]+B*f,j[2]+B*f)}}n.addGroup(ie,r.length/3-ie,0)}function Y(){const ie=r.length/3;let K=0;ge(P,K),K+=P.length;for(let j=0,ee=L.length;j<ee;j++){const ae=L[j];ge(ae,K),K+=ae.length}n.addGroup(ie,r.length/3-ie,1)}function ge(ie,K){let j=ie.length;for(;--j>=0;){const ee=j;let ae=j-1;ae<0&&(ae=ie.length-1);for(let he=0,le=f+g*2;he<le;he++){const Ve=B*he,Ie=B*(he+1),C=K+ee+Ve,M=K+ae+Ve,V=K+ae+Ie,q=K+ee+Ie;Be(C,M,V,q)}}}function ye(ie,K,j){c.push(ie),c.push(K),c.push(j)}function Se(ie,K,j){Ye(ie),Ye(K),Ye(j);const ee=r.length/3,ae=y.generateTopUV(n,r,ee-3,ee-2,ee-1);I(ae[0]),I(ae[1]),I(ae[2])}function Be(ie,K,j,ee){Ye(ie),Ye(K),Ye(ee),Ye(K),Ye(j),Ye(ee);const ae=r.length/3,he=y.generateSideWallUV(n,r,ae-6,ae-3,ae-2,ae-1);I(he[0]),I(he[1]),I(he[3]),I(he[1]),I(he[2]),I(he[3])}function Ye(ie){r.push(c[ie*3+0]),r.push(c[ie*3+1]),r.push(c[ie*3+2])}function I(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ho[r.type]().fromJSON(r)),new yl(n,e.options)}}const ym={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],f=e[r*3+1];return[new be(s,o),new be(a,c),new be(l,f)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[r*3],d=e[r*3+1],p=e[r*3+2],_=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-u),new be(h,1-p),new be(_,1-m)]:[new be(a,1-c),new be(f,1-u),new be(d,1-p),new be(g,1-m)]}};function Mm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ki extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,f=c+1,u=e/a,h=t/c,d=[],p=[],_=[],g=[];for(let m=0;m<f;m++){const y=m*h-o;for(let v=0;v<l;v++){const x=v*u-s;p.push(x,-y,0),_.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const v=y+l*m,x=y+l*(m+1),E=y+1+l*(m+1),T=y+1+l*m;d.push(v,x,T),d.push(x,E,T)}this.setIndex(d),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ml extends Mt{constructor(e=new pf(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new be;let f=new D;const u=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function _(){for(let v=0;v<t;v++)g(v);g(s===!1?t:0),y(),m()}function g(v){f=e.getPointAt(v/t,f);const x=o.normals[v],E=o.binormals[v];for(let T=0;T<=r;T++){const A=T/r*Math.PI*2,R=Math.sin(A),S=-Math.cos(A);c.x=S*x.x+R*E.x,c.y=S*x.y+R*E.y,c.z=S*x.z+R*E.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let x=1;x<=r;x++){const E=(r+1)*(v-1)+(x-1),T=(r+1)*v+(x-1),A=(r+1)*v+x,R=(r+1)*(v-1)+x;p.push(E,T,R),p.push(T,A,R)}}function y(){for(let v=0;v<=t;v++)for(let x=0;x<=r;x++)l.x=v/t,l.y=x/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ml(new Ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Cn extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fn extends Cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Mf extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sf extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sm extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function _o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Em(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Pu(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function bf(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class zs{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Tm extends zs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gl:s=e,a=2*t-n;break;case Wl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gl:o=e,c=2*n-t;break;case Wl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}const l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),_=p*p,g=_*p,m=-h*g+2*h*_-h*p,y=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*p+1,v=(-1-d)*g+(1.5+d)*_+.5*p,x=d*g-d*_;for(let E=0;E!==a;++E)s[E]=m*o[f+E]+y*o[l+E]+v*o[c+E]+x*o[u+E];return s}}class wm extends zs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(r-t),u=1-f;for(let h=0;h!==a;++h)s[h]=o[l+h]*u+o[c+h]*f;return s}}class Am extends zs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class wn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&bm(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oa,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(r)c=!0;else{const u=a*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[h+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Rs;class Hr extends wn{constructor(e,t,n){super(e,t,n)}}Hr.prototype.ValueTypeName="bool";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=As;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ef extends wn{constructor(e,t,n,r){super(e,t,n,r)}}Ef.prototype.ValueTypeName="color";class Or extends wn{constructor(e,t,n,r){super(e,t,n,r)}}Or.prototype.ValueTypeName="number";class Rm extends zs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t);let l=e*a;for(let f=l+a;l!==f;l+=4)Wt.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Br extends wn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Rm(this.times,this.values,this.getValueSize(),e)}}Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;class Vr extends wn{constructor(e,t,n){super(e,t,n)}}Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=As;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;class zr extends wn{constructor(e,t,n,r){super(e,t,n,r)}}zr.prototype.ValueTypeName="vector";class Cm{constructor(e="",t=-1,n=[],r=Od){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lm(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(wn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const f=Em(c);c=Pu(c,1,f),l=Pu(l,1,f),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Or(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],f=l.name.match(s);if(f&&f.length>1){const u=f[1];let h=r[u];h||(r[u]=h=[]),h.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,d,p,_){if(d.length!==0){const g=[],m=[];bf(d,g,m,p),g.length!==0&&_.push(new u(h,g,m))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const d={};let p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let _=0;_<h[p].morphTargets.length;_++)d[h[p].morphTargets[_]]=-1;for(const _ in d){const g=[],m=[];for(let y=0;y!==h[p].morphTargets.length;++y){const v=h[p];g.push(v.time),m.push(v.morphTarget===_?1:0)}r.push(new Or(".morphTargetInfluence["+_+"]",g,m))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(zr,d+".position",h,"pos",r),n(Br,d+".quaternion",h,"rot",r),n(zr,d+".scale",h,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Pm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Or;case"vector":case"vector2":case"vector3":case"vector4":return zr;case"color":return Ef;case"quaternion":return Br;case"bool":case"boolean":return Hr;case"string":return Vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Pm(i.type);if(i.times===void 0){const t=[],n=[];bf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const $n={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Im{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Dm=new Im;class Gr{constructor(e){this.manager=e!==void 0?e:Dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vn={};class Um extends Error{constructor(e,t){super(e),this.response=t}}class Tf extends Gr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=$n.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Vn[e]!==void 0){Vn[e].push({onLoad:t,onProgress:n,onError:r});return}Vn[e]=[],Vn[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=Vn[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0;let _=0;const g=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let T=0,A=f.length;T<A;T++){const R=f[T];R.onProgress&&R.onProgress(E)}m.enqueue(x),y()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Um(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{$n.add(`file:${e}`,l);const f=Vn[e];delete Vn[e];for(let u=0,h=f.length;u<h;u++){const d=f[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const f=Vn[e];if(f===void 0)throw this.manager.itemError(e),l;delete Vn[e];for(let u=0,h=f.length;u<h;u++){const d=f[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const mr=new WeakMap;class Nm extends Gr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=$n.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=mr.get(o);u===void 0&&(u=[],mr.set(o,u)),u.push({onLoad:t,onError:r})}return o}const a=Cs("img");function c(){f(),t&&t(this);const u=mr.get(this)||[];for(let h=0;h<u.length;h++){const d=u[h];d.onLoad&&d.onLoad(this)}mr.delete(this),s.manager.itemEnd(e)}function l(u){f(),r&&r(u),$n.remove(`image:${e}`);const h=mr.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onError&&p.onError(u)}mr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class wf extends Gr{constructor(e){super(e)}load(e,t,n,r){const s=new At,o=new Nm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Jo extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fm extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Na=new Xe,Lu=new D,Iu=new D;class Sl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lu),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Om extends Sl{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ur*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Bm extends Jo{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Om}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Du=new Xe,ts=new D,Fa=new D;class zm extends Sl{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ts.setFromMatrixPosition(e.matrixWorld),n.position.copy(ts),Fa.copy(n.position),Fa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fa),n.updateMatrixWorld(),r.makeTranslation(-ts.x,-ts.y,-ts.z),Du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du,n.coordinateSystem,n.reversedDepth)}}class km extends Jo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new zm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class bl extends tf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hm extends Sl{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Af extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Hm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class vs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Rf extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Oa=new WeakMap;class Vm extends Gr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=$n.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Oa.has(o)===!0)r&&r(Oa.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return $n.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Oa.set(c,l),$n.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Gm extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const El="\\[\\]\\.:\\/",Wm=new RegExp("["+El+"]","g"),Tl="[^"+El+"]",Xm="[^"+El.replace("\\.","")+"]",qm=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Ym=/(WCOD+)?/.source.replace("WCOD",Xm),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),$m=new RegExp("^"+qm+Ym+jm+Km+"$"),Zm=["material","materials","bones","map"];class Jm{constructor(e,t,n){const r=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class at{constructor(e,t,n){this.path=t,this.parsedPath=n||at.parseTrackName(t),this.node=at.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new at.Composite(e,t,n):new at(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wm,"")}static parseTrackName(e){const t=$m.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);Zm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=at.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[r];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}at.Composite=Jm;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Cf extends ml{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}function Uu(i,e,t,n){const r=Qm(n);switch(t){case Vh:return i*e;case ol:return i*e/r.components*r.byteLength;case al:return i*e/r.components*r.byteLength;case Wh:return i*e*2/r.components*r.byteLength;case cl:return i*e*2/r.components*r.byteLength;case Gh:return i*e*3/r.components*r.byteLength;case fn:return i*e*4/r.components*r.byteLength;case ll:return i*e*4/r.components*r.byteLength;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qm(i){switch(i){case Un:case Bh:return{byteLength:1,components:1};case bs:case zh:case Bs:return{byteLength:2,components:1};case rl:case sl:return{byteLength:2,components:4};case qi:case il:case Sn:return{byteLength:4,components:1};case kh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);function Pf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function e0(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){const p=u[h],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,Q0=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,E_=`#define STANDARD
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
}`,T_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,A_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,I_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:r0,alphatest_fragment:s0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:c0,batching_pars_vertex:l0,batching_vertex:u0,begin_vertex:h0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:b0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:I0,envmap_fragment:D0,envmap_common_pars_fragment:U0,envmap_pars_fragment:N0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:k0,fog_pars_fragment:H0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:G0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:j0,lights_toon_pars_fragment:K0,lights_phong_fragment:$0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:Q0,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:cg,map_particle_fragment:lg,map_particle_pars_fragment:ug,metalnessmap_fragment:hg,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:_g,normal_fragment_begin:vg,normal_fragment_maps:xg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Lg,dithering_fragment:Ig,dithering_pars_fragment:Dg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:kg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:jg,transmission_pars_fragment:Kg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Qg,background_vert:e_,background_frag:t_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:r_,cube_frag:s_,depth_vert:o_,depth_frag:a_,distanceRGBA_vert:c_,distanceRGBA_frag:l_,equirect_vert:u_,equirect_frag:h_,linedashed_vert:f_,linedashed_frag:d_,meshbasic_vert:p_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:__,meshmatcap_vert:v_,meshmatcap_frag:x_,meshnormal_vert:y_,meshnormal_frag:M_,meshphong_vert:S_,meshphong_frag:b_,meshphysical_vert:E_,meshphysical_frag:T_,meshtoon_vert:w_,meshtoon_frag:A_,points_vert:R_,points_frag:C_,shadow_vert:P_,shadow_frag:L_,sprite_vert:I_,sprite_frag:D_},Te={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Rn={basic:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:kt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:kt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:kt([Te.points,Te.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:kt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:kt([Te.common,Te.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:kt([Te.sprite,Te.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:kt([Te.common,Te.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:kt([Te.lights,Te.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Rn.physical={uniforms:kt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const vo={r:0,b:0,g:0},Ci=new rn,U_=new Xe;function N_(i,e,t,n,r,s,o){const a=new ke(0);let c=s===!0?0:1,l,f,u=null,h=0,d=null;function p(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const E=p(v);E===null?m(a,c):E&&E.isColor&&(m(E,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,x){const E=p(x);E&&(E.isCubeTexture||E.mapping===qo)?(f===void 0&&(f=new ft(new yi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Nr(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ci.copy(x.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(Ci)),f.material.toneMapped=nt.getTransfer(E.colorSpace)!==lt,(u!==E||h!==E.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ft(new Ki(2,2),new sn({name:"BackgroundMaterial",uniforms:Nr(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=nt.getTransfer(E.colorSpace)!==lt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(vo,ef(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,x,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:g,dispose:y}}function F_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(b,L,N,O,U){let P=!1;const z=u(O,N,L);s!==z&&(s=z,l(s.object)),P=d(b,O,N,U),P&&p(b,O,N,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,x(b,L,N,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function u(b,L,N){const O=N.wireframe===!0;let U=n[b.id];U===void 0&&(U={},n[b.id]=U);let P=U[L.id];P===void 0&&(P={},U[L.id]=P);let z=P[O];return z===void 0&&(z=h(c()),P[O]=z),z}function h(b){const L=[],N=[],O=[];for(let U=0;U<t;U++)L[U]=0,N[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,L,N,O){const U=s.attributes,P=L.attributes;let z=0;const B=N.getAttributes();for(const k in B)if(B[k].location>=0){const J=U[k];let ne=P[k];if(ne===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),J===void 0||J.attribute!==ne||ne&&J.data!==ne.data)return!0;z++}return s.attributesNum!==z||s.index!==O}function p(b,L,N,O){const U={},P=L.attributes;let z=0;const B=N.getAttributes();for(const k in B)if(B[k].location>=0){let J=P[k];J===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));const ne={};ne.attribute=J,J&&J.data&&(ne.data=J.data),U[k]=ne,z++}s.attributes=U,s.attributesNum=z,s.index=O}function _(){const b=s.newAttributes;for(let L=0,N=b.length;L<N;L++)b[L]=0}function g(b){m(b,0)}function m(b,L){const N=s.newAttributes,O=s.enabledAttributes,U=s.attributeDivisors;N[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),U[b]!==L&&(i.vertexAttribDivisor(b,L),U[b]=L)}function y(){const b=s.newAttributes,L=s.enabledAttributes;for(let N=0,O=L.length;N<O;N++)L[N]!==b[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function v(b,L,N,O,U,P,z){z===!0?i.vertexAttribIPointer(b,L,N,U,P):i.vertexAttribPointer(b,L,N,O,U,P)}function x(b,L,N,O){_();const U=O.attributes,P=N.getAttributes(),z=L.defaultAttributeValues;for(const B in P){const k=P[B];if(k.location>=0){let Z=U[B];if(Z===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const J=Z.normalized,ne=Z.itemSize,re=e.get(Z);if(re===void 0)continue;const de=re.buffer,Pe=re.type,Me=re.bytesPerElement,W=Pe===i.INT||Pe===i.UNSIGNED_INT||Z.gpuType===il;if(Z.isInterleavedBufferAttribute){const Y=Z.data,ge=Y.stride,ye=Z.offset;if(Y.isInstancedInterleavedBuffer){for(let Se=0;Se<k.locationSize;Se++)m(k.location+Se,Y.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Se=0;Se<k.locationSize;Se++)g(k.location+Se);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Se=0;Se<k.locationSize;Se++)v(k.location+Se,ne/k.locationSize,Pe,J,ge*Me,(ye+ne/k.locationSize*Se)*Me,W)}else{if(Z.isInstancedBufferAttribute){for(let Y=0;Y<k.locationSize;Y++)m(k.location+Y,Z.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Y=0;Y<k.locationSize;Y++)g(k.location+Y);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Y=0;Y<k.locationSize;Y++)v(k.location+Y,ne/k.locationSize,Pe,J,ne*Me,ne/k.locationSize*Y*Me,W)}}else if(z!==void 0){const J=z[B];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}y()}function E(){R();for(const b in n){const L=n[b];for(const N in L){const O=L[N];for(const U in O)f(O[U].object),delete O[U];delete L[N]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const N in L){const O=L[N];for(const U in O)f(O[U].object),delete O[U];delete L[N]}delete n[b.id]}function A(b){for(const L in n){const N=n[L];if(N[b.id]===void 0)continue;const O=N[b.id];for(const U in O)f(O[U].object),delete O[U];delete N[b.id]}}function R(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function O_(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let p=0;p<u;p++)d+=f[p];t.update(d,n,1)}function c(l,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],f[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=f[_]*h[_];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function B_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function z_(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Fi,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||p===null||p.length===0||s&&!g)s?f(null):l();else{const y=s?0:n,v=y*4;let x=m.clippingState||null;c.value=x,x=f(p,h,v,d);for(let E=0;E!==v;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=d+_*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=d;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function k_(i){let e=new WeakMap;function t(o,a){return a===hc?o.mapping=Ir:a===fc&&(o.mapping=Dr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===hc||a===fc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Dp(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const yr=4,Nu=[.125,.215,.35,.446,.526,.582],zi=20,Ba=new bl,Fu=new ke;let za=null,ka=0,Ha=0,Va=!1;const Oi=(1+Math.sqrt(5))/2,gr=1/Oi,Ou=[new D(-Oi,gr,0),new D(Oi,gr,0),new D(-gr,0,Oi),new D(gr,0,Oi),new D(0,Oi,-gr),new D(0,Oi,gr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],H_=new D;class Bu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=H_}=s;za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(za,ka,Ha),this._renderer.xr.enabled=Va,e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Bs,format:fn,colorSpace:qt,depthBuffer:!1},r=zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(s)),this._blurMaterial=G_(s,e,t)}return r}_compileMaterial(e){const t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Ba)}_sceneToCubeUV(e,t,n,r,s){const c=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Fu),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new Kn({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new ft(new yi,_);let m=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,m=!0):(_.color.copy(Fu),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[v],s.y,s.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[v]));const E=this._cubeSize;xo(r,x*E,v>2?E:0,E,E),u.setRenderTarget(r),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ir||e.mapping===Dr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;xo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ba)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ou[(r-s-1)%Ou.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new ft(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zi-1),_=s/p,g=isFinite(s)?1+Math.floor(f*_):zi;g>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);const m=[];let y=0;for(let A=0;A<zi;++A){const R=A/_,S=Math.exp(-R*R/2);m.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;const x=this._sizeLods[r],E=3*x*(r>v-yr?r-v+yr:0),T=4*(this._cubeSize-x);xo(t,E,T,3*x,2*x),c.setRenderTarget(t),c.render(u,Ba)}}function V_(i){const e=[],t=[],n=[];let r=i;const s=i-yr+1+Nu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-yr?c=Nu[o-i+yr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*d),v=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,R=T>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(S,_*p*T),v.set(h,g*p*T);const b=[T,T,T,T,T,T];x.set(b,m*p*T)}const E=new Mt;E.setAttribute("position",new Lt(y,_)),E.setAttribute("uv",new Lt(v,g)),E.setAttribute("faceIndex",new Lt(x,m)),e.push(E),r>yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zu(i,e,t){const n=new Yi(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function G_(i,e,t){const n=new Float32Array(zi),r=new D(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ku(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Hu(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function W_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===hc||c===fc,f=c===Ir||c===Dr;if(l||f){let u=e.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Bu(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new Bu(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function q_(i,e,t,n){const r={},s=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let v=0,x=y.length;v<x;v+=3){const E=y[v+0],T=y[v+1],A=y[v+2];h.push(E,T,T,A,A,E)}}else if(p!==void 0){const y=p.array;_=p.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const E=v+0,T=v+1,A=v+2;h.push(E,T,T,A,A,E)}}else return;const g=new(jh(h)?Qh:Jh)(h,1);g.version=_;const m=s.get(u);m&&e.remove(m),s.set(u,g)}function f(u){const h=s.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Y_(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*o),t.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,s,h*o,p),t.update(d,n,p))}function f(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(h,d,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)l(h[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*_[y];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function j_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function K_(i,e,t){const n=new WeakMap,r=new et;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*T*4*u),R=new Kh(A,E,T,u);R.type=Sn,R.needsUpdate=!0;const S=x*4;for(let L=0;L<u;L++){const N=m[L],O=y[L],U=v[L],P=E*T*4*L;for(let z=0;z<N.count;z++){const B=z*S;p===!0&&(r.fromBufferAttribute(N,z),A[P+B+0]=r.x,A[P+B+1]=r.y,A[P+B+2]=r.z,A[P+B+3]=0),_===!0&&(r.fromBufferAttribute(O,z),A[P+B+4]=r.x,A[P+B+5]=r.y,A[P+B+6]=r.z,A[P+B+7]=0),g===!0&&(r.fromBufferAttribute(U,z),A[P+B+8]=r.x,A[P+B+9]=r.y,A[P+B+10]=r.z,A[P+B+11]=U.itemSize===4?r.w:1)}}h={count:u,texture:R,size:new be(E,T)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function $_(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Lf=new At,Vu=new cf(1,1),If=new Kh,Df=new _p,Uf=new nf,Gu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function Wr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Gu[r];if(s===void 0&&(s=new Float32Array(r),Gu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function tv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),Ct(t,n)}}function nv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),Ct(t,n)}}function iv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),Ct(t,n)}}function rv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function cv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function fv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Vu.compareFunction=Yh,s=Vu):s=Lf,t.setTexture2D(e||s,r)}function dv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Df,r)}function pv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Uf,r)}function mv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||If,r)}function gv(i){switch(i){case 5126:return Z_;case 35664:return J_;case 35665:return Q_;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return rv;case 35667:case 35671:return sv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function _v(i,e){i.uniform1fv(this.addr,e)}function vv(i,e){const t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function xv(i,e){const t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function yv(i,e){const t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Mv(i,e){const t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sv(i,e){const t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bv(i,e){const t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ev(i,e){i.uniform1iv(this.addr,e)}function Tv(i,e){i.uniform2iv(this.addr,e)}function wv(i,e){i.uniform3iv(this.addr,e)}function Av(i,e){i.uniform4iv(this.addr,e)}function Rv(i,e){i.uniform1uiv(this.addr,e)}function Cv(i,e){i.uniform2uiv(this.addr,e)}function Pv(i,e){i.uniform3uiv(this.addr,e)}function Lv(i,e){i.uniform4uiv(this.addr,e)}function Iv(i,e,t){const n=this.cache,r=e.length,s=Qo(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Lf,s[o])}function Dv(i,e,t){const n=this.cache,r=e.length,s=Qo(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Df,s[o])}function Uv(i,e,t){const n=this.cache,r=e.length,s=Qo(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Uf,s[o])}function Nv(i,e,t){const n=this.cache,r=e.length,s=Qo(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||If,s[o])}function Fv(i){switch(i){case 5126:return _v;case 35664:return vv;case 35665:return xv;case 35666:return yv;case 35674:return Mv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return wv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}class Ov{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}}class Bv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}}class zv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function ju(i,e){i.seq.push(e),i.map[e.id]=e}function kv(i,e,t){const n=i.name,r=n.length;for(Ga.lastIndex=0;;){const s=Ga.exec(n),o=Ga.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ju(t,l===void 0?new Ov(a,i,e):new Bv(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new zv(a),ju(t,u)),t=u}}}class Ro{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);kv(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Ku(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hv=37297;let Vv=0;function Gv(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const $u=new qe;function Wv(i){nt._getMatrix($u,nt.workingColorSpace,i);const e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Fo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Gv(i.getShaderSource(e),a)}else return s}function Xv(i,e){const t=Wv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qv(i,e){let t;switch(e){case Cd:t="Linear";break;case Pd:t="Reinhard";break;case Ld:t="Cineon";break;case Id:t="ACESFilmic";break;case Ud:t="AgX";break;case Nd:t="Neutral";break;case Dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yo=new D;function Yv(){nt.getLuminanceCoefficients(yo);const i=yo.x.toFixed(4),e=yo.y.toFixed(4),t=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function Kv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $v(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ls(i){return i!==""}function Ju(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(Zv,Qv)}const Jv=new Map;function Qv(i,e){let t=je[e];if(t===void 0){const n=Jv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yc(t)}const ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(ex,tx)}function tx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function th(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function nx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function ix(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ir:case Dr:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Dr&&(e="ENVMAP_MODE_REFRACTION"),e}function sx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ad:e="ENVMAP_BLENDING_MIX";break;case Rd:e="ENVMAP_BLENDING_ADD";break}return e}function ox(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ax(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=nx(t),l=ix(t),f=rx(t),u=sx(t),h=ox(t),d=jv(t),p=Kv(s),_=r.createProgram();let g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ls).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ls).join(`
`),m.length>0&&(m+=`
`)):(g=[th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),m=[th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?je.tonemapping_pars_fragment:"",t.toneMapping!==vi?qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ls).join(`
`)),o=Yc(o),o=Ju(o,t),o=Qu(o,t),a=Yc(a),a=Ju(a,t),a=Qu(a,t),o=eh(o),a=eh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=y+g+o,x=y+m+a,E=Ku(r,r.VERTEX_SHADER,v),T=Ku(r,r.FRAGMENT_SHADER,x);r.attachShader(_,E),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(_)||"",O=r.getShaderInfoLog(E)||"",U=r.getShaderInfoLog(T)||"",P=N.trim(),z=O.trim(),B=U.trim();let k=!0,Z=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,E,T);else{const J=Zu(r,E,"vertex"),ne=Zu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+J+`
`+ne)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(z===""||B==="")&&(Z=!1);Z&&(L.diagnostics={runnable:k,programLog:P,vertexShader:{log:z,prefix:g},fragmentShader:{log:B,prefix:m}})}r.deleteShader(E),r.deleteShader(T),R=new Ro(r,_),S=$v(r,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,Hv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}let cx=0;class lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ux(e),t.set(e,n)),n}}class ux{constructor(e){this.id=cx++,this.code=e,this.usedTimes=0}}function hx(i,e,t,n,r,s,o){const a=new $h,c=new lx,l=new Set,f=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,L,N,O){const U=N.fog,P=O.geometry,z=S.isMeshStandardMaterial?N.environment:null,B=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),k=B&&B.mapping===qo?B.image.height:null,Z=p[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=J!==void 0?J.length:0;let re=0;P.morphAttributes.position!==void 0&&(re=1),P.morphAttributes.normal!==void 0&&(re=2),P.morphAttributes.color!==void 0&&(re=3);let de,Pe,Me,W;if(Z){const Je=Rn[Z];de=Je.vertexShader,Pe=Je.fragmentShader}else de=S.vertexShader,Pe=S.fragmentShader,c.update(S),Me=c.getVertexShaderID(S),W=c.getFragmentShaderID(S);const Y=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),ye=O.isInstancedMesh===!0,Se=O.isBatchedMesh===!0,Be=!!S.map,Ye=!!S.matcap,I=!!B,ie=!!S.aoMap,K=!!S.lightMap,j=!!S.bumpMap,ee=!!S.normalMap,ae=!!S.displacementMap,he=!!S.emissiveMap,le=!!S.metalnessMap,Ve=!!S.roughnessMap,Ie=S.anisotropy>0,C=S.clearcoat>0,M=S.dispersion>0,V=S.iridescence>0,q=S.sheen>0,oe=S.transmission>0,te=Ie&&!!S.anisotropyMap,Le=C&&!!S.clearcoatMap,ve=C&&!!S.clearcoatNormalMap,Re=C&&!!S.clearcoatRoughnessMap,Ce=V&&!!S.iridescenceMap,pe=V&&!!S.iridescenceThicknessMap,we=q&&!!S.sheenColorMap,Q=q&&!!S.sheenRoughnessMap,me=!!S.specularMap,fe=!!S.specularColorMap,Ue=!!S.specularIntensityMap,F=oe&&!!S.transmissionMap,ce=oe&&!!S.thicknessMap,_e=!!S.gradientMap,Ee=!!S.alphaMap,ue=S.alphaTest>0,se=!!S.alphaHash,Ne=!!S.extensions;let Ge=vi;S.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ge=i.toneMapping);const st={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:Pe,defines:S.defines,customVertexShaderID:Me,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Se,batchingColor:Se&&O._colorsTexture!==null,instancing:ye,instancingColor:ye&&O.instanceColor!==null,instancingMorph:ye&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:qt,alphaToCoverage:!!S.alphaToCoverage,map:Be,matcap:Ye,envMap:I,envMapMode:I&&B.mapping,envMapCubeUVHeight:k,aoMap:ie,lightMap:K,bumpMap:j,normalMap:ee,displacementMap:h&&ae,emissiveMap:he,normalMapObjectSpace:ee&&S.normalMapType===kd,normalMapTangentSpace:ee&&S.normalMapType===ul,metalnessMap:le,roughnessMap:Ve,anisotropy:Ie,anisotropyMap:te,clearcoat:C,clearcoatMap:Le,clearcoatNormalMap:ve,clearcoatRoughnessMap:Re,dispersion:M,iridescence:V,iridescenceMap:Ce,iridescenceThicknessMap:pe,sheen:q,sheenColorMap:we,sheenRoughnessMap:Q,specularMap:me,specularColorMap:fe,specularIntensityMap:Ue,transmission:oe,transmissionMap:F,thicknessMap:ce,gradientMap:_e,opaque:S.transparent===!1&&S.blending===Er&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ue,alphaHash:se,combine:S.combine,mapUv:Be&&_(S.map.channel),aoMapUv:ie&&_(S.aoMap.channel),lightMapUv:K&&_(S.lightMap.channel),bumpMapUv:j&&_(S.bumpMap.channel),normalMapUv:ee&&_(S.normalMap.channel),displacementMapUv:ae&&_(S.displacementMap.channel),emissiveMapUv:he&&_(S.emissiveMap.channel),metalnessMapUv:le&&_(S.metalnessMap.channel),roughnessMapUv:Ve&&_(S.roughnessMap.channel),anisotropyMapUv:te&&_(S.anisotropyMap.channel),clearcoatMapUv:Le&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ve&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Q&&_(S.sheenRoughnessMap.channel),specularMapUv:me&&_(S.specularMap.channel),specularColorMapUv:fe&&_(S.specularColorMap.channel),specularIntensityMapUv:Ue&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:ce&&_(S.thicknessMap.channel),alphaMapUv:Ee&&_(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ee||Ie),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(Be||Ee),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:O.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===lt,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vt,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const b=p[S.type];let L;if(b){const N=Rn[b];L=pl.clone(N.uniforms)}else L=S.uniforms;return L}function E(S,b){let L;for(let N=0,O=f.length;N<O;N++){const U=f[N];if(U.cacheKey===b){L=U,++L.usedTimes;break}}return L===void 0&&(L=new ax(i,b,S,s),f.push(L)),L}function T(S){if(--S.usedTimes===0){const b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function A(S){c.remove(S)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:f,dispose:R}}function fx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function dx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ih(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,h,d,p,_,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,h,d,p,_,g){const m=o(u,h,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function c(u,h,d,p,_,g){const m=o(u,h,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function l(u,h){t.length>1&&t.sort(u||dx),n.length>1&&n.sort(h||nh),r.length>1&&r.sort(h||nh)}function f(){for(let u=e,h=i.length;u<h;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function px(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new ih,i.set(n,[o])):r>=s.length?(o=new ih,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function mx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function gx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _x=0;function vx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xx(i){const e=new mx,t=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const r=new D,s=new Xe,o=new Xe;function a(l){let f=0,u=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,y=0,v=0,x=0,E=0,T=0,A=0;l.sort(vx);for(let S=0,b=l.length;S<b;S++){const L=l[S],N=L.color,O=L.intensity,U=L.distance,P=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=N.r*O,u+=N.g*O,h+=N.b*O;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],O);A++}else if(L.isDirectionalLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,k=t.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=z,d++}else if(L.isSpotLight){const z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(N).multiplyScalar(O),z.distance=U,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[_]=z;const B=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,B.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,L.castShadow){const k=t.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=P,x++}_++}else if(L.isRectAreaLight){const z=e.get(L);z.color.copy(N).multiplyScalar(O),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=z,g++}else if(L.isPointLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const B=L.shadow,k=t.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=L.shadow.matrix,v++}n.point[p]=z,p++}else if(L.isHemisphereLight){const z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(O),z.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[m]=z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=d,R.pointLength=p,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=E,R.numLightProbes=A,n.version=_x++)}function c(l,f){let u=0,h=0,d=0,p=0,_=0;const g=f.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const v=l[m];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(v.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),d++}else if(v.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function rh(i){const e=new xx(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function yx(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new rh(i),e.set(r,[a])):s>=o.length?(a=new rh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function bx(i,e,t){let n=new $o;const r=new be,s=new be,o=new et,a=new Sf({depthPacking:qh}),c=new Sm,l={},f=t.maxTextureSize,u={[Qn]:jt,[jt]:Qn,[Vt]:Vt},h=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new Mt;p.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ft(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let m=this.type;this.render=function(T,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_i),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=m!==Xn&&this.type===Xn,U=m===Xn&&this.type!==Xn;for(let P=0,z=T.length;P<z;P++){const B=T[P],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const Z=k.getFrameExtents();if(r.multiply(Z),s.copy(k.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Z.x),r.x=s.x*Z.x,k.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Z.y),r.y=s.y*Z.y,k.mapSize.y=s.y)),k.map===null||O===!0||U===!0){const ne=this.type!==Xn?{minFilter:Xt,magFilter:Xt}:{};k.map!==null&&k.map.dispose(),k.map=new Yi(r.x,r.y,ne),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const J=k.getViewportCount();for(let ne=0;ne<J;ne++){const re=k.getViewport(ne);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),N.viewport(o),k.updateMatrices(B,ne),n=k.getFrustum(),x(A,R,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===Xn&&y(k,R),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,L)};function y(T,A){const R=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yi(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,d,_,null)}function v(T,A,R,S){let b=null;const L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=b.uuid,O=A.uuid;let U=l[N];U===void 0&&(U={},l[N]=U);let P=U[O];P===void 0&&(P=b.clone(),U[O]=P,A.addEventListener("dispose",E)),b=P}if(b.visible=A.visible,b.wireframe=A.wireframe,S===Xn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=i.properties.get(b);N.light=R}return b}function x(T,A,R,S,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const O=e.update(T),U=T.material;if(Array.isArray(U)){const P=O.groups;for(let z=0,B=P.length;z<B;z++){const k=P[z],Z=U[k.materialIndex];if(Z&&Z.visible){const J=v(T,Z,S,b);T.onBeforeShadow(i,T,A,R,O,J,k),i.renderBufferDirect(R,null,O,J,T,k),T.onAfterShadow(i,T,A,R,O,J,k)}}}else if(U.visible){const P=v(T,U,S,b);T.onBeforeShadow(i,T,A,R,O,P,null),i.renderBufferDirect(R,null,O,P,T,null),T.onAfterShadow(i,T,A,R,O,P,null)}}const N=T.children;for(let O=0,U=N.length;O<U;O++)x(N[O],A,R,S,b)}function E(T){T.target.removeEventListener("dispose",E);for(const R in l){const S=l[R],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Ex={[rc]:sc,[oc]:lc,[ac]:uc,[Lr]:cc,[sc]:rc,[lc]:oc,[uc]:ac,[cc]:Lr};function Tx(i,e){function t(){let F=!1;const ce=new et;let _e=null;const Ee=new et(0,0,0,0);return{setMask:function(ue){_e!==ue&&!F&&(i.colorMask(ue,ue,ue,ue),_e=ue)},setLocked:function(ue){F=ue},setClear:function(ue,se,Ne,Ge,st){st===!0&&(ue*=Ge,se*=Ge,Ne*=Ge),ce.set(ue,se,Ne,Ge),Ee.equals(ce)===!1&&(i.clearColor(ue,se,Ne,Ge),Ee.copy(ce))},reset:function(){F=!1,_e=null,Ee.set(-1,0,0,0)}}}function n(){let F=!1,ce=!1,_e=null,Ee=null,ue=null;return{setReversed:function(se){if(ce!==se){const Ne=e.get("EXT_clip_control");se?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ce=se;const Ge=ue;ue=null,this.setClear(Ge)}},getReversed:function(){return ce},setTest:function(se){se?Y(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(se){_e!==se&&!F&&(i.depthMask(se),_e=se)},setFunc:function(se){if(ce&&(se=Ex[se]),Ee!==se){switch(se){case rc:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=se}},setLocked:function(se){F=se},setClear:function(se){ue!==se&&(ce&&(se=1-se),i.clearDepth(se),ue=se)},reset:function(){F=!1,_e=null,Ee=null,ue=null,ce=!1}}}function r(){let F=!1,ce=null,_e=null,Ee=null,ue=null,se=null,Ne=null,Ge=null,st=null;return{setTest:function(Je){F||(Je?Y(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Je){ce!==Je&&!F&&(i.stencilMask(Je),ce=Je)},setFunc:function(Je,It,Kt){(_e!==Je||Ee!==It||ue!==Kt)&&(i.stencilFunc(Je,It,Kt),_e=Je,Ee=It,ue=Kt)},setOp:function(Je,It,Kt){(se!==Je||Ne!==It||Ge!==Kt)&&(i.stencilOp(Je,It,Kt),se=Je,Ne=It,Ge=Kt)},setLocked:function(Je){F=Je},setClear:function(Je){st!==Je&&(i.clearStencil(Je),st=Je)},reset:function(){F=!1,ce=null,_e=null,Ee=null,ue=null,se=null,Ne=null,Ge=null,st=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,v=null,x=null,E=null,T=null,A=new ke(0,0,0),R=0,S=!1,b=null,L=null,N=null,O=null,U=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,B=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=B>=2);let Z=null,J={};const ne=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),de=new et().fromArray(ne),Pe=new et().fromArray(re);function Me(F,ce,_e,Ee){const ue=new Uint8Array(4),se=i.createTexture();i.bindTexture(F,se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<_e;Ne++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(ce+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return se}const W={};W[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Lr),j(!1),ee(Ol),Y(i.CULL_FACE),ie(_i);function Y(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ge(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function ye(F,ce){return u[F]!==ce?(i.bindFramebuffer(F,ce),u[F]=ce,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Se(F,ce){let _e=d,Ee=!1;if(F){_e=h.get(ce),_e===void 0&&(_e=[],h.set(ce,_e));const ue=F.textures;if(_e.length!==ue.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ne=ue.length;se<Ne;se++)_e[se]=i.COLOR_ATTACHMENT0+se;_e.length=ue.length,Ee=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(_e)}function Be(F){return p!==F?(i.useProgram(F),p=F,!0):!1}const Ye={[Bi]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[hd]:i.FUNC_REVERSE_SUBTRACT};Ye[fd]=i.MIN,Ye[dd]=i.MAX;const I={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[Sd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(F,ce,_e,Ee,ue,se,Ne,Ge,st,Je){if(F===_i){_===!0&&(ge(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),F!==ld){if(F!==g||Je!==S){if((m!==Bi||x!==Bi)&&(i.blendEquation(i.FUNC_ADD),m=Bi,x=Bi),Je)switch(F){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,E=null,T=null,A.set(0,0,0),R=0,g=F,S=Je}return}ue=ue||ce,se=se||_e,Ne=Ne||Ee,(ce!==m||ue!==x)&&(i.blendEquationSeparate(Ye[ce],Ye[ue]),m=ce,x=ue),(_e!==y||Ee!==v||se!==E||Ne!==T)&&(i.blendFuncSeparate(I[_e],I[Ee],I[se],I[Ne]),y=_e,v=Ee,E=se,T=Ne),(Ge.equals(A)===!1||st!==R)&&(i.blendColor(Ge.r,Ge.g,Ge.b,st),A.copy(Ge),R=st),g=F,S=!1}function K(F,ce){F.side===Vt?ge(i.CULL_FACE):Y(i.CULL_FACE);let _e=F.side===jt;ce&&(_e=!_e),j(_e),F.blending===Er&&F.transparent===!1?ie(_i):ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ee=F.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),he(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function ee(F){F!==ad?(Y(i.CULL_FACE),F!==L&&(F===Ol?i.cullFace(i.BACK):F===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),L=F}function ae(F){F!==N&&(z&&i.lineWidth(F),N=F)}function he(F,ce,_e){F?(Y(i.POLYGON_OFFSET_FILL),(O!==ce||U!==_e)&&(i.polygonOffset(ce,_e),O=ce,U=_e)):ge(i.POLYGON_OFFSET_FILL)}function le(F){F?Y(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Ve(F){F===void 0&&(F=i.TEXTURE0+P-1),Z!==F&&(i.activeTexture(F),Z=F)}function Ie(F,ce,_e){_e===void 0&&(Z===null?_e=i.TEXTURE0+P-1:_e=Z);let Ee=J[_e];Ee===void 0&&(Ee={type:void 0,texture:void 0},J[_e]=Ee),(Ee.type!==F||Ee.texture!==ce)&&(Z!==_e&&(i.activeTexture(_e),Z=_e),i.bindTexture(F,ce||W[F]),Ee.type=F,Ee.texture=ce)}function C(){const F=J[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(F){de.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),de.copy(F))}function Q(F){Pe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Pe.copy(F))}function me(F,ce){let _e=l.get(ce);_e===void 0&&(_e=new WeakMap,l.set(ce,_e));let Ee=_e.get(F);Ee===void 0&&(Ee=i.getUniformBlockIndex(ce,F.name),_e.set(F,Ee))}function fe(F,ce){const Ee=l.get(ce).get(F);c.get(ce)!==Ee&&(i.uniformBlockBinding(ce,Ee,F.__bindingPointIndex),c.set(ce,Ee))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Z=null,J={},u={},h=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,v=null,x=null,E=null,T=null,A=new ke(0,0,0),R=0,S=!1,b=null,L=null,N=null,O=null,U=null,de.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:ge,bindFramebuffer:ye,drawBuffers:Se,useProgram:Be,setBlending:ie,setMaterial:K,setFlipSided:j,setCullFace:ee,setLineWidth:ae,setPolygonOffset:he,setScissorTest:le,activeTexture:Ve,bindTexture:Ie,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Ce,texImage3D:pe,updateUBOMapping:me,uniformBlockBinding:fe,texStorage2D:ve,texStorage3D:Re,texSubImage2D:q,texSubImage3D:oe,compressedTexSubImage2D:te,compressedTexSubImage3D:Le,scissor:we,viewport:Q,reset:Ue}}function wx(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return d?new OffscreenCanvas(C,M):Cs("canvas")}function _(C,M,V){let q=1;const oe=Ie(C);if((oe.width>V||oe.height>V)&&(q=V/Math.max(oe.width,oe.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(q*oe.width),Le=Math.floor(q*oe.height);u===void 0&&(u=p(te,Le));const ve=M?p(te,Le):u;return ve.width=te,ve.height=Le,ve.getContext("2d").drawImage(C,0,0,te,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+Le+")."),ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,M,V,q,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=M;if(M===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),M===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){const Le=oe?Fo:nt.getTransfer(q);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=Le===lt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(C,M){let V;return C?M===null||M===qi||M===Es?V=i.DEPTH24_STENCIL8:M===Sn?V=i.DEPTH32F_STENCIL8:M===bs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qi||M===Es?V=i.DEPTH_COMPONENT24:M===Sn?V=i.DEPTH_COMPONENT32F:M===bs&&(V=i.DEPTH_COMPONENT16),V}function E(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==Gt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function T(C){const M=C.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&f.delete(M)}function A(C){const M=C.target;M.removeEventListener("dispose",A),b(M)}function R(C){const M=n.get(C);if(M.__webglInit===void 0)return;const V=C.source,q=h.get(V);if(q){const oe=q[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(C),Object.keys(q).length===0&&h.delete(V)}n.remove(C)}function S(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const V=C.source,q=h.get(V);delete q[M.__cacheKey],o.memory.textures--}function b(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let oe=0;oe<M.__webglFramebuffer[q].length;oe++)i.deleteFramebuffer(M.__webglFramebuffer[q][oe]);else i.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)i.deleteFramebuffer(M.__webglFramebuffer[q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=C.textures;for(let q=0,oe=V.length;q<oe;q++){const te=n.get(V[q]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(V[q])}n.remove(C)}let L=0;function N(){L=0}function O(){const C=L;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function U(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function P(C,M){const V=n.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function z(C,M){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){W(V,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function B(C,M){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){W(V,C,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function k(C,M){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const Z={[Dn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Xi]:i.MIRRORED_REPEAT},J={[Xt]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[as]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},ne={[Hd]:i.NEVER,[Yd]:i.ALWAYS,[Vd]:i.LESS,[Yh]:i.LEQUAL,[Gd]:i.EQUAL,[qd]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function re(C,M){if(M.type===Sn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Gt||M.magFilter===bo||M.magFilter===as||M.magFilter===Pn||M.minFilter===Gt||M.minFilter===bo||M.minFilter===as||M.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Z[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xt||M.minFilter!==as&&M.minFilter!==Pn||M.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function de(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",T));const q=M.source;let oe=h.get(q);oe===void 0&&(oe={},h.set(q,oe));const te=U(M);if(te!==C.__cacheKey){oe[te]===void 0&&(oe[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[te].usedTimes++;const Le=oe[C.__cacheKey];Le!==void 0&&(oe[C.__cacheKey].usedTimes--,Le.usedTimes===0&&S(M)),C.__cacheKey=te,C.__webglTexture=oe[te].texture}return V}function Pe(C,M,V){return Math.floor(Math.floor(C/V)/M)}function Me(C,M,V,q){const te=C.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,q,M.data);else{te.sort((pe,we)=>pe.start-we.start);let Le=0;for(let pe=1;pe<te.length;pe++){const we=te[Le],Q=te[pe],me=we.start+we.count,fe=Pe(Q.start,M.width,4),Ue=Pe(we.start,M.width,4);Q.start<=me+1&&fe===Ue&&Pe(Q.start+Q.count-1,M.width,4)===fe?we.count=Math.max(we.count,Q.start+Q.count-we.start):(++Le,te[Le]=Q)}te.length=Le+1;const ve=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let pe=0,we=te.length;pe<we;pe++){const Q=te[pe],me=Math.floor(Q.start/4),fe=Math.ceil(Q.count/4),Ue=me%M.width,F=Math.floor(me/M.width),ce=fe,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Ue,F,ce,_e,V,q,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function W(C,M,V){let q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=i.TEXTURE_3D);const oe=de(C,M),te=M.source;t.bindTexture(q,C.__webglTexture,i.TEXTURE0+V);const Le=n.get(te);if(te.version!==Le.__version||oe===!0){t.activeTexture(i.TEXTURE0+V);const ve=nt.getPrimaries(nt.workingColorSpace),Re=M.colorSpace===hi?null:nt.getPrimaries(M.colorSpace),Ce=M.colorSpace===hi||ve===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let pe=_(M.image,!1,r.maxTextureSize);pe=Ve(M,pe);const we=s.convert(M.format,M.colorSpace),Q=s.convert(M.type);let me=v(M.internalFormat,we,Q,M.colorSpace,M.isVideoTexture);re(q,M);let fe;const Ue=M.mipmaps,F=M.isVideoTexture!==!0,ce=Le.__version===void 0||oe===!0,_e=te.dataReady,Ee=E(M,pe);if(M.isDepthTexture)me=x(M.format===ws,M.type),ce&&(F?t.texStorage2D(i.TEXTURE_2D,1,me,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,me,pe.width,pe.height,0,we,Q,null));else if(M.isDataTexture)if(Ue.length>0){F&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,me,Ue[0].width,Ue[0].height);for(let ue=0,se=Ue.length;ue<se;ue++)fe=Ue[ue],F?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,fe.width,fe.height,we,Q,fe.data):t.texImage2D(i.TEXTURE_2D,ue,me,fe.width,fe.height,0,we,Q,fe.data);M.generateMipmaps=!1}else F?(ce&&t.texStorage2D(i.TEXTURE_2D,Ee,me,pe.width,pe.height),_e&&Me(M,pe,we,Q)):t.texImage2D(i.TEXTURE_2D,0,me,pe.width,pe.height,0,we,Q,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,me,Ue[0].width,Ue[0].height,pe.depth);for(let ue=0,se=Ue.length;ue<se;ue++)if(fe=Ue[ue],M.format!==fn)if(we!==null)if(F){if(_e)if(M.layerUpdates.size>0){const Ne=Uu(fe.width,fe.height,M.format,M.type);for(const Ge of M.layerUpdates){const st=fe.data.subarray(Ge*Ne/fe.data.BYTES_PER_ELEMENT,(Ge+1)*Ne/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ge,fe.width,fe.height,1,we,st)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,fe.width,fe.height,pe.depth,we,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,me,fe.width,fe.height,pe.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,fe.width,fe.height,pe.depth,we,Q,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,me,fe.width,fe.height,pe.depth,0,we,Q,fe.data)}else{F&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,me,Ue[0].width,Ue[0].height);for(let ue=0,se=Ue.length;ue<se;ue++)fe=Ue[ue],M.format!==fn?we!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,fe.width,fe.height,we,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,me,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,fe.width,fe.height,we,Q,fe.data):t.texImage2D(i.TEXTURE_2D,ue,me,fe.width,fe.height,0,we,Q,fe.data)}else if(M.isDataArrayTexture)if(F){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,me,pe.width,pe.height,pe.depth),_e)if(M.layerUpdates.size>0){const ue=Uu(pe.width,pe.height,M.format,M.type);for(const se of M.layerUpdates){const Ne=pe.data.subarray(se*ue/pe.data.BYTES_PER_ELEMENT,(se+1)*ue/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,pe.width,pe.height,1,we,Q,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,we,Q,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,pe.width,pe.height,pe.depth,0,we,Q,pe.data);else if(M.isData3DTexture)F?(ce&&t.texStorage3D(i.TEXTURE_3D,Ee,me,pe.width,pe.height,pe.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,we,Q,pe.data)):t.texImage3D(i.TEXTURE_3D,0,me,pe.width,pe.height,pe.depth,0,we,Q,pe.data);else if(M.isFramebufferTexture){if(ce)if(F)t.texStorage2D(i.TEXTURE_2D,Ee,me,pe.width,pe.height);else{let ue=pe.width,se=pe.height;for(let Ne=0;Ne<Ee;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,me,ue,se,0,we,Q,null),ue>>=1,se>>=1}}else if(Ue.length>0){if(F&&ce){const ue=Ie(Ue[0]);t.texStorage2D(i.TEXTURE_2D,Ee,me,ue.width,ue.height)}for(let ue=0,se=Ue.length;ue<se;ue++)fe=Ue[ue],F?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,we,Q,fe):t.texImage2D(i.TEXTURE_2D,ue,me,we,Q,fe);M.generateMipmaps=!1}else if(F){if(ce){const ue=Ie(pe);t.texStorage2D(i.TEXTURE_2D,Ee,me,ue.width,ue.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Q,pe)}else t.texImage2D(i.TEXTURE_2D,0,me,we,Q,pe);g(M)&&m(q),Le.__version=te.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Y(C,M,V){if(M.image.length!==6)return;const q=de(C,M),oe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const te=n.get(oe);if(oe.version!==te.__version||q===!0){t.activeTexture(i.TEXTURE0+V);const Le=nt.getPrimaries(nt.workingColorSpace),ve=M.colorSpace===hi?null:nt.getPrimaries(M.colorSpace),Re=M.colorSpace===hi||Le===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,we=[];for(let se=0;se<6;se++)!Ce&&!pe?we[se]=_(M.image[se],!0,r.maxCubemapSize):we[se]=pe?M.image[se].image:M.image[se],we[se]=Ve(M,we[se]);const Q=we[0],me=s.convert(M.format,M.colorSpace),fe=s.convert(M.type),Ue=v(M.internalFormat,me,fe,M.colorSpace),F=M.isVideoTexture!==!0,ce=te.__version===void 0||q===!0,_e=oe.dataReady;let Ee=E(M,Q);re(i.TEXTURE_CUBE_MAP,M);let ue;if(Ce){F&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ue,Q.width,Q.height);for(let se=0;se<6;se++){ue=we[se].mipmaps;for(let Ne=0;Ne<ue.length;Ne++){const Ge=ue[Ne];M.format!==fn?me!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,Ge.width,Ge.height,me,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,Ue,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,Ge.width,Ge.height,me,fe,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,Ue,Ge.width,Ge.height,0,me,fe,Ge.data)}}}else{if(ue=M.mipmaps,F&&ce){ue.length>0&&Ee++;const se=Ie(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ue,se.width,se.height)}for(let se=0;se<6;se++)if(pe){F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,we[se].width,we[se].height,me,fe,we[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ue,we[se].width,we[se].height,0,me,fe,we[se].data);for(let Ne=0;Ne<ue.length;Ne++){const st=ue[Ne].image[se].image;F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,st.width,st.height,me,fe,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,Ue,st.width,st.height,0,me,fe,st.data)}}else{F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,me,fe,we[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ue,me,fe,we[se]);for(let Ne=0;Ne<ue.length;Ne++){const Ge=ue[Ne];F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,me,fe,Ge.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,Ue,me,fe,Ge.image[se])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),te.__version=oe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ge(C,M,V,q,oe,te){const Le=s.convert(V.format,V.colorSpace),ve=s.convert(V.type),Re=v(V.internalFormat,Le,ve,V.colorSpace),Ce=n.get(M),pe=n.get(V);if(pe.__renderTarget=M,!Ce.__hasExternalTextures){const we=Math.max(1,M.width>>te),Q=Math.max(1,M.height>>te);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,te,Re,we,Q,M.depth,0,Le,ve,null):t.texImage2D(oe,te,Re,we,Q,0,Le,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,oe,pe.__webglTexture,0,ae(M)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,oe,pe.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const q=M.depthTexture,oe=q&&q.isDepthTexture?q.type:null,te=x(M.stencilBuffer,oe),Le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=ae(M);he(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,te,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{const q=M.textures;for(let oe=0;oe<q.length;oe++){const te=q[oe],Le=s.convert(te.format,te.colorSpace),ve=s.convert(te.type),Re=v(te.internalFormat,Le,ve,te.colorSpace),Ce=ae(M);V&&he(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Re,M.width,M.height):he(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Re,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),P(M.depthTexture,0);const oe=q.__webglTexture,te=ae(M);if(M.depthTexture.format===Ts)he(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(M.depthTexture.format===ws)he(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Be(C){const M=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){const oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",oe)};q.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const q=C.texture.mipmaps;q&&q.length>0?Se(M.__webglFramebuffer[0],C):Se(M.__webglFramebuffer,C)}else if(V){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=i.createRenderbuffer(),ye(M.__webglDepthbuffer[q],C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,te)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ye(M.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(C,M,V){const q=n.get(C);M!==void 0&&ge(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Be(C)}function I(C){const M=C.texture,V=n.get(C),q=n.get(M);C.addEventListener("dispose",A);const oe=C.textures,te=C.isWebGLCubeRenderTarget===!0,Le=oe.length>1;if(Le||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=M.version,o.memory.textures++),te){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let Re=0;Re<M.mipmaps.length;Re++)V.__webglFramebuffer[ve][Re]=i.createFramebuffer()}else V.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<M.mipmaps.length;ve++)V.__webglFramebuffer[ve]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ve=0,Re=oe.length;ve<Re;ve++){const Ce=n.get(oe[ve]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&he(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<oe.length;ve++){const Re=oe[ve];V.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);const Ce=s.convert(Re.format,Re.colorSpace),pe=s.convert(Re.type),we=v(Re.internalFormat,Ce,pe,Re.colorSpace,C.isXRRenderTarget===!0),Q=ae(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,we,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),re(i.TEXTURE_CUBE_MAP,M);for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)ge(V.__webglFramebuffer[ve][Re],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re);else ge(V.__webglFramebuffer[ve],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ve=0,Re=oe.length;ve<Re;ve++){const Ce=oe[ve],pe=n.get(Ce);let we=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,pe.__webglTexture),re(we,Ce),ge(V.__webglFramebuffer,C,Ce,i.COLOR_ATTACHMENT0+ve,we,0),g(Ce)&&m(we)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,q.__webglTexture),re(ve,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)ge(V.__webglFramebuffer[Re],C,M,i.COLOR_ATTACHMENT0,ve,Re);else ge(V.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ve,0);g(M)&&m(ve),t.unbindTexture()}C.depthBuffer&&Be(C)}function ie(C){const M=C.textures;for(let V=0,q=M.length;V<q;V++){const oe=M[V];if(g(oe)){const te=y(C),Le=n.get(oe).__webglTexture;t.bindTexture(te,Le),m(te),t.unbindTexture()}}}const K=[],j=[];function ee(C){if(C.samples>0){if(he(C)===!1){const M=C.textures,V=C.width,q=C.height;let oe=i.COLOR_BUFFER_BIT;const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),ve=M.length>1;if(ve)for(let Ce=0;Ce<M.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);const Re=C.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);const pe=n.get(M[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,V,q,0,0,V,q,oe,i.NEAREST),c===!0&&(K.length=0,j.length=0,K.push(i.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(K.push(te),j.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ce=0;Ce<M.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);const pe=n.get(M[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ae(C){return Math.min(r.maxSamples,C.samples)}function he(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function le(C){const M=o.render.frame;f.get(C)!==M&&(f.set(C,M),C.update())}function Ve(C,M){const V=C.colorSpace,q=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==qt&&V!==hi&&(nt.getTransfer(V)===lt?(q!==fn||oe!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=Ye,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=he}function Ax(i,e){function t(n,r=hi){let s;const o=nt.getTransfer(r);if(n===Un)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===zh)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Bs)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===fn)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===Eo||n===To||n===wo||n===Ao)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===vc||n===xc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_c||n===vc)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===Mc||n===Sc||n===bc||n===Ec||n===Tc||n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Nc||n===Fc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Uc)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===zc||n===kc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`;class Px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new sn({vertexShader:Rx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lx extends kr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Px,m={},y=t.getContextAttributes();let v=null,x=null;const E=[],T=[],A=new be;let R=null;const S=new Ht;S.viewport=new et;const b=new Ht;b.viewport=new et;const L=[S,b],N=new Gm;let O=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=E[W];return Y===void 0&&(Y=new Aa,E[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=E[W];return Y===void 0&&(Y=new Aa,E[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=E[W];return Y===void 0&&(Y=new Aa,E[W]=Y),Y.getHandSpace()};function P(W){const Y=T.indexOf(W.inputSource);if(Y===-1)return;const ge=E[Y];ge!==void 0&&(ge.update(W.inputSource,W.frame,l||o),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",B);for(let W=0;W<E.length;W++){const Y=T[W];Y!==null&&(T[W]=null,E[W].disconnect(Y))}O=null,U=null,g.reset();for(const W in m)delete m[W];e.setRenderTarget(v),d=null,h=null,u=null,r=null,x=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",z),r.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ye=null,Se=null;y.depth&&(Se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=y.stencil?ws:Ts,ye=y.stencil?Es:qi);const Be={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(Be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Yi(h.textureWidth,h.textureHeight,{format:fn,type:Un,depthTexture:new cf(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ge={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Yi(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(W){for(let Y=0;Y<W.removed.length;Y++){const ge=W.removed[Y],ye=T.indexOf(ge);ye>=0&&(T[ye]=null,E[ye].disconnect(ge))}for(let Y=0;Y<W.added.length;Y++){const ge=W.added[Y];let ye=T.indexOf(ge);if(ye===-1){for(let Be=0;Be<E.length;Be++)if(Be>=T.length){T.push(ge),ye=Be;break}else if(T[Be]===null){T[Be]=ge,ye=Be;break}if(ye===-1)break}const Se=E[ye];Se&&Se.connect(ge)}}const k=new D,Z=new D;function J(W,Y,ge){k.setFromMatrixPosition(Y.matrixWorld),Z.setFromMatrixPosition(ge.matrixWorld);const ye=k.distanceTo(Z),Se=Y.projectionMatrix.elements,Be=ge.projectionMatrix.elements,Ye=Se[14]/(Se[10]-1),I=Se[14]/(Se[10]+1),ie=(Se[9]+1)/Se[5],K=(Se[9]-1)/Se[5],j=(Se[8]-1)/Se[0],ee=(Be[8]+1)/Be[0],ae=Ye*j,he=Ye*ee,le=ye/(-j+ee),Ve=le*-j;if(Y.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ve),W.translateZ(le),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Se[10]===-1)W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Ie=Ye+le,C=I+le,M=ae-Ve,V=he+(ye-Ve),q=ie*I/C*Ie,oe=K*I/C*Ie;W.projectionMatrix.makePerspective(M,V,q,oe,Ie,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ne(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Y=W.near,ge=W.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),N.near=b.near=S.near=Y,N.far=b.far=S.far=ge,(O!==N.near||U!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,U=N.far),N.layers.mask=W.layers.mask|6,S.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;const ye=W.parent,Se=N.cameras;ne(N,ye);for(let Be=0;Be<Se.length;Be++)ne(Se[Be],ye);Se.length===2?J(N,S,b):N.projectionMatrix.copy(S.projectionMatrix),re(W,N,ye)};function re(W,Y,ge){ge===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(ge.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ur*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(W){c=W,h!==null&&(h.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(W){return m[W]};let de=null;function Pe(W,Y){if(f=Y.getViewerPose(l||o),p=Y,f!==null){const ge=f.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ye=!1;ge.length!==N.cameras.length&&(N.cameras.length=0,ye=!0);for(let I=0;I<ge.length;I++){const ie=ge[I];let K=null;if(d!==null)K=d.getViewport(ie);else{const ee=u.getViewSubImage(h,ie);K=ee.viewport,I===0&&(e.setRenderTargetTextures(x,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(x))}let j=L[I];j===void 0&&(j=new Ht,j.layers.enable(I),j.viewport=new et,L[I]=j),j.matrix.fromArray(ie.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ie.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(K.x,K.y,K.width,K.height),I===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ye===!0&&N.cameras.push(j)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const I=u.getDepthInformation(ge[0]);I&&I.isValid&&I.texture&&g.init(I,r.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ge.length;I++){const ie=ge[I].camera;if(ie){let K=m[ie];K||(K=new lf,m[ie]=K);const j=u.getCameraImage(ie);K.sourceTexture=j}}}}for(let ge=0;ge<E.length;ge++){const ye=T[ge],Se=E[ge];ye!==null&&Se!==void 0&&Se.update(ye,Y,l||o)}de&&de(W,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}const Me=new Pf;Me.setAnimationLoop(Pe),this.setAnimationLoop=function(W){de=W},this.dispose=function(){}}}const Pi=new rn,Ix=new Xe;function Dx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ef(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),f(g,m)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),_(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),v=y.envMap,x=y.envMapRotation;v&&(g.envMap.value=v,Pi.copy(x),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Pi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ux(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=r[y.id];x===void 0&&(p(y),x=f(y),r[y.id]=x,y.addEventListener("dispose",g));const E=v.program;n.updateUBOMapping(y,E);const T=e.render.frame;s[y.id]!==T&&(h(y),s[y.id]=T)}function f(y){const v=u();y.__bindingPointIndex=v;const x=i.createBuffer(),E=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const v=r[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,A=x.length;T<A;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,b=R.length;S<b;S++){const L=R[S];if(d(L,T,S,E)===!0){const N=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let P=0;P<O.length;P++){const z=O[P],B=_(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+U,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,x,E){const T=y.value,A=v+"_"+x;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const R=E[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return E[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function p(y){const v=y.uniforms;let x=0;const E=16;for(let A=0,R=v.length;A<R;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,L=S.length;b<L;b++){const N=S[b],O=Array.isArray(N.value)?N.value:[N.value];for(let U=0,P=O.length;U<P;U++){const z=O[U],B=_(z),k=x%E,Z=k%B.boundary,J=k+Z;x+=Z,J!==0&&E-J<B.storage&&(x+=E-J),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=B.storage}}}const T=x%E;return T>0&&(x+=E-T),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){const v=y.target;v.removeEventListener("dispose",g);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}class Nx{constructor(e={}){const{canvas:t=up(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=wt;let T=0,A=0,R=null,S=-1,b=null;const L=new et,N=new et;let O=null;const U=new ke(0);let P=0,z=t.width,B=t.height,k=1,Z=null,J=null;const ne=new et(0,0,z,B),re=new et(0,0,z,B);let de=!1;const Pe=new $o;let Me=!1,W=!1;const Y=new Xe,ge=new D,ye=new et,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Ye(){return R===null?k:1}let I=n;function ie(w,H){return t.getContext(w,H)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ue,!1),I===null){const H="webgl2";if(I=ie(H,w),I===null)throw ie(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let K,j,ee,ae,he,le,Ve,Ie,C,M,V,q,oe,te,Le,ve,Re,Ce,pe,we,Q,me,fe,Ue;function F(){K=new X_(I),K.init(),me=new Ax(I,K),j=new B_(I,K,e,me),ee=new Tx(I,K),j.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),ae=new j_(I),he=new fx,le=new wx(I,K,ee,he,j,me,ae),Ve=new k_(x),Ie=new W_(x),C=new e0(I),fe=new F_(I,C),M=new q_(I,C,ae,fe),V=new $_(I,M,C,ae),pe=new K_(I,j,le),ve=new z_(he),q=new hx(x,Ve,Ie,K,j,fe,ve),oe=new Dx(x,he),te=new px,Le=new yx(K),Ce=new N_(x,Ve,Ie,ee,V,d,c),Re=new bx(x,V,j),Ue=new Ux(I,ae,j,ee),we=new O_(I,K,ae),Q=new Y_(I,K,ae),ae.programs=q.programs,x.capabilities=j,x.extensions=K,x.properties=he,x.renderLists=te,x.shadowMap=Re,x.state=ee,x.info=ae}F();const ce=new Lx(x,I);this.xr=ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=K.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=K.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(z,B,!1))},this.getSize=function(w){return w.set(z,B)},this.setSize=function(w,H,X=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,B=H,t.width=Math.floor(w*k),t.height=Math.floor(H*k),X===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(z*k,B*k).floor()},this.setDrawingBufferSize=function(w,H,X){z=w,B=H,k=X,t.width=Math.floor(w*X),t.height=Math.floor(H*X),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(ne)},this.setViewport=function(w,H,X,$){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,H,X,$),ee.viewport(L.copy(ne).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,H,X,$){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,H,X,$),ee.scissor(N.copy(re).multiplyScalar(k).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){ee.setScissorTest(de=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){J=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,X=!0){let $=0;if(w){let G=!1;if(R!==null){const xe=R.texture.format;G=xe===ll||xe===cl||xe===al}if(G){const xe=R.texture.type,Ae=xe===Un||xe===qi||xe===bs||xe===Es||xe===rl||xe===sl,Fe=Ce.getClearColor(),De=Ce.getClearAlpha(),He=Fe.r,We=Fe.g,Oe=Fe.b;Ae?(p[0]=He,p[1]=We,p[2]=Oe,p[3]=De,I.clearBufferuiv(I.COLOR,0,p)):(_[0]=He,_[1]=We,_[2]=Oe,_[3]=De,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}H&&($|=I.DEPTH_BUFFER_BIT),X&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce.dispose(),te.dispose(),Le.dispose(),he.dispose(),Ve.dispose(),Ie.dispose(),V.dispose(),fe.dispose(),Ue.dispose(),q.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Kt),ce.removeEventListener("sessionend",Xr),on.stop()};function _e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ae.autoReset,H=Re.enabled,X=Re.autoUpdate,$=Re.needsUpdate,G=Re.type;F(),ae.autoReset=w,Re.enabled=H,Re.autoUpdate=X,Re.needsUpdate=$,Re.type=G}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){const H=w.target;H.removeEventListener("dispose",se),Ne(H)}function Ne(w){Ge(w),he.remove(w)}function Ge(w){const H=he.get(w).programs;H!==void 0&&(H.forEach(function(X){q.releaseProgram(X)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,X,$,G,xe){H===null&&(H=Se);const Ae=G.isMesh&&G.matrixWorld.determinant()<0,Fe=ta(w,H,X,$,G);ee.setMaterial($,Ae);let De=X.index,He=1;if($.wireframe===!0){if(De=M.getWireframeAttribute(X),De===void 0)return;He=2}const We=X.drawRange,Oe=X.attributes.position;let Qe=We.start*He,ct=(We.start+We.count)*He;xe!==null&&(Qe=Math.max(Qe,xe.start*He),ct=Math.min(ct,(xe.start+xe.count)*He)),De!==null?(Qe=Math.max(Qe,0),ct=Math.min(ct,De.count)):Oe!=null&&(Qe=Math.max(Qe,0),ct=Math.min(ct,Oe.count));const St=ct-Qe;if(St<0||St===1/0)return;fe.setup(G,$,Fe,X,De);let dt,ut=we;if(De!==null&&(dt=C.get(De),ut=Q,ut.setIndex(dt)),G.isMesh)$.wireframe===!0?(ee.setLineWidth($.wireframeLinewidth*Ye()),ut.setMode(I.LINES)):ut.setMode(I.TRIANGLES);else if(G.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),ee.setLineWidth(ze*Ye()),G.isLineSegments?ut.setMode(I.LINES):G.isLineLoop?ut.setMode(I.LINE_LOOP):ut.setMode(I.LINE_STRIP)}else G.isPoints?ut.setMode(I.POINTS):G.isSprite&&ut.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))ut.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const ze=G._multiDrawStarts,vt=G._multiDrawCounts,it=G._multiDrawCount,$t=De?C.get(De).bytesPerElement:1,er=he.get($).currentProgram.getUniforms();for(let Zt=0;Zt<it;Zt++)er.setValue(I,"_gl_DrawID",Zt),ut.render(ze[Zt]/$t,vt[Zt])}else if(G.isInstancedMesh)ut.renderInstances(Qe,St,G.count);else if(X.isInstancedBufferGeometry){const ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,vt=Math.min(X.instanceCount,ze);ut.renderInstances(Qe,St,vt)}else ut.render(Qe,St)};function st(w,H,X){w.transparent===!0&&w.side===Vt&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,ii(w,H,X),w.side=Qn,w.needsUpdate=!0,ii(w,H,X),w.side=Vt):ii(w,H,X)}this.compile=function(w,H,X=null){X===null&&(X=w),m=Le.get(X),m.init(H),v.push(m),X.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),w!==X&&w.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const $=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const xe=G.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){const Fe=xe[Ae];st(Fe,X,G),$.add(Fe)}else st(xe,X,G),$.add(xe)}),m=v.pop(),$},this.compileAsync=function(w,H,X=null){const $=this.compile(w,H,X);return new Promise(G=>{function xe(){if($.forEach(function(Ae){he.get(Ae).currentProgram.isReady()&&$.delete(Ae)}),$.size===0){G(w);return}setTimeout(xe,10)}K.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Je=null;function It(w){Je&&Je(w)}function Kt(){on.stop()}function Xr(){on.start()}const on=new Pf;on.setAnimationLoop(It),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(w){Je=w,ce.setAnimationLoop(w),w===null?on.stop():on.start()},ce.addEventListener("sessionstart",Kt),ce.addEventListener("sessionend",Xr),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,H,R),m=Le.get(w,v.length),m.init(H),v.push(m),Y.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Pe.setFromProjectionMatrix(Y,Ln,H.reversedDepth),W=this.localClippingEnabled,Me=ve.init(this.clippingPlanes,W),g=te.get(w,y.length),g.init(),y.push(g),ce.enabled===!0&&ce.isPresenting===!0){const xe=x.xr.getDepthSensingMesh();xe!==null&&Si(xe,H,-1/0,x.sortObjects)}Si(w,H,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Z,J),Be=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Be&&Ce.addToRenderList(g,w),this.info.render.frame++,Me===!0&&ve.beginShadows();const X=m.state.shadowsArray;Re.render(X,w,H),Me===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){const xe=H.cameras;if(G.length>0)for(let Ae=0,Fe=xe.length;Ae<Fe;Ae++){const De=xe[Ae];bi($,G,w,De)}Be&&Ce.render(w);for(let Ae=0,Fe=xe.length;Ae<Fe;Ae++){const De=xe[Ae];$i(g,w,De,De.viewport)}}else G.length>0&&bi($,G,w,H),Be&&Ce.render(w),$i(g,w,H);R!==null&&A===0&&(le.updateMultisampleRenderTarget(R),le.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,H),fe.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],Me===!0&&ve.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Si(w,H,X,$){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Pe.intersectsSprite(w)){$&&ye.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Y);const Ae=V.update(w),Fe=w.material;Fe.visible&&g.push(w,Ae,Fe,X,ye.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Pe.intersectsObject(w))){const Ae=V.update(w),Fe=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ye.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ye.copy(Ae.boundingSphere.center)),ye.applyMatrix4(w.matrixWorld).applyMatrix4(Y)),Array.isArray(Fe)){const De=Ae.groups;for(let He=0,We=De.length;He<We;He++){const Oe=De[He],Qe=Fe[Oe.materialIndex];Qe&&Qe.visible&&g.push(w,Ae,Qe,X,ye.z,Oe)}}else Fe.visible&&g.push(w,Ae,Fe,X,ye.z,null)}}const xe=w.children;for(let Ae=0,Fe=xe.length;Ae<Fe;Ae++)Si(xe[Ae],H,X,$)}function $i(w,H,X,$){const G=w.opaque,xe=w.transmissive,Ae=w.transparent;m.setupLightsView(X),Me===!0&&ve.setGlobalState(x.clippingPlanes,X),$&&ee.viewport(L.copy($)),G.length>0&&ni(G,H,X),xe.length>0&&ni(xe,H,X),Ae.length>0&&ni(Ae,H,X),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function bi(w,H,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Yi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Bs:Un,minFilter:Pn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const xe=m.state.transmissionRenderTarget[$.id],Ae=$.viewport||L;xe.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);const Fe=x.getRenderTarget(),De=x.getActiveCubeFace(),He=x.getActiveMipmapLevel();x.setRenderTarget(xe),x.getClearColor(U),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),Be&&Ce.render(X);const We=x.toneMapping;x.toneMapping=vi;const Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Me===!0&&ve.setGlobalState(x.clippingPlanes,$),ni(w,X,$),le.updateMultisampleRenderTarget(xe),le.updateRenderTargetMipmap(xe),K.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ct=0,St=H.length;ct<St;ct++){const dt=H[ct],ut=dt.object,ze=dt.geometry,vt=dt.material,it=dt.group;if(vt.side===Vt&&ut.layers.test($.layers)){const $t=vt.side;vt.side=jt,vt.needsUpdate=!0,Zi(ut,X,$,ze,vt,it),vt.side=$t,vt.needsUpdate=!0,Qe=!0}}Qe===!0&&(le.updateMultisampleRenderTarget(xe),le.updateRenderTargetMipmap(xe))}x.setRenderTarget(Fe,De,He),x.setClearColor(U,P),Oe!==void 0&&($.viewport=Oe),x.toneMapping=We}function ni(w,H,X){const $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,xe=w.length;G<xe;G++){const Ae=w[G],Fe=Ae.object,De=Ae.geometry,He=Ae.group;let We=Ae.material;We.allowOverride===!0&&$!==null&&(We=$),Fe.layers.test(X.layers)&&Zi(Fe,H,X,De,We,He)}}function Zi(w,H,X,$,G,xe){w.onBeforeRender(x,H,X,$,G,xe),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,H,X,$,w,xe),G.transparent===!0&&G.side===Vt&&G.forceSinglePass===!1?(G.side=jt,G.needsUpdate=!0,x.renderBufferDirect(X,H,$,G,w,xe),G.side=Qn,G.needsUpdate=!0,x.renderBufferDirect(X,H,$,G,w,xe),G.side=Vt):x.renderBufferDirect(X,H,$,G,w,xe),w.onAfterRender(x,H,X,$,G,xe)}function ii(w,H,X){H.isScene!==!0&&(H=Se);const $=he.get(w),G=m.state.lights,xe=m.state.shadowsArray,Ae=G.state.version,Fe=q.getParameters(w,G.state,xe,H,X),De=q.getProgramCacheKey(Fe);let He=$.programs;$.environment=w.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(w.isMeshStandardMaterial?Ie:Ve).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",se),He=new Map,$.programs=He);let We=He.get(De);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===Ae)return Hs(w,Fe),We}else Fe.uniforms=q.getUniforms(w),w.onBeforeCompile(Fe,x),We=q.acquireProgram(Fe,De),He.set(De,We),$.uniforms=Fe.uniforms;const Oe=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=ve.uniform),Hs(w,Fe),$.needsLights=ia(w),$.lightsStateVersion=Ae,$.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function ks(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=Ro.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Hs(w,H){const X=he.get(w);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function ta(w,H,X,$,G){H.isScene!==!0&&(H=Se),le.resetTextureUnits();const xe=H.fog,Ae=$.isMeshStandardMaterial?H.environment:null,Fe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qt,De=($.isMeshStandardMaterial?Ie:Ve).get($.envMap||Ae),He=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,We=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Oe=!!X.morphAttributes.position,Qe=!!X.morphAttributes.normal,ct=!!X.morphAttributes.color;let St=vi;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(St=x.toneMapping);const dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ut=dt!==void 0?dt.length:0,ze=he.get($),vt=m.state.lights;if(Me===!0&&(W===!0||w!==b)){const Bt=w===b&&$.id===S;ve.setState($,w,Bt)}let it=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==vt.state.version||ze.outputColorSpace!==Fe||G.isBatchedMesh&&ze.batching===!1||!G.isBatchedMesh&&ze.batching===!0||G.isBatchedMesh&&ze.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ze.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ze.instancing===!1||!G.isInstancedMesh&&ze.instancing===!0||G.isSkinnedMesh&&ze.skinning===!1||!G.isSkinnedMesh&&ze.skinning===!0||G.isInstancedMesh&&ze.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ze.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ze.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ze.instancingMorph===!1&&G.morphTexture!==null||ze.envMap!==De||$.fog===!0&&ze.fog!==xe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ve.numPlanes||ze.numIntersection!==ve.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==We||ze.morphTargets!==Oe||ze.morphNormals!==Qe||ze.morphColors!==ct||ze.toneMapping!==St||ze.morphTargetsCount!==ut)&&(it=!0):(it=!0,ze.__version=$.version);let $t=ze.currentProgram;it===!0&&($t=ii($,H,G));let er=!1,Zt=!1,qr=!1;const xt=$t.getUniforms(),an=ze.uniforms;if(ee.useProgram($t.program)&&(er=!0,Zt=!0,qr=!0),$.id!==S&&(S=$.id,Zt=!0),er||b!==w){ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(I,"projectionMatrix",w.projectionMatrix),xt.setValue(I,"viewMatrix",w.matrixWorldInverse);const Yt=xt.map.cameraPosition;Yt!==void 0&&Yt.setValue(I,ge.setFromMatrixPosition(w.matrixWorld)),j.logarithmicDepthBuffer&&xt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Zt=!0,qr=!0)}if(G.isSkinnedMesh){xt.setOptional(I,G,"bindMatrix"),xt.setOptional(I,G,"bindMatrixInverse");const Bt=G.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),xt.setValue(I,"boneTexture",Bt.boneTexture,le))}G.isBatchedMesh&&(xt.setOptional(I,G,"batchingTexture"),xt.setValue(I,"batchingTexture",G._matricesTexture,le),xt.setOptional(I,G,"batchingIdTexture"),xt.setValue(I,"batchingIdTexture",G._indirectTexture,le),xt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&xt.setValue(I,"batchingColorTexture",G._colorsTexture,le));const cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&pe.update(G,X,$t),(Zt||ze.receiveShadow!==G.receiveShadow)&&(ze.receiveShadow=G.receiveShadow,xt.setValue(I,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(an.envMap.value=De,an.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(an.envMapIntensity.value=H.environmentIntensity),Zt&&(xt.setValue(I,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&na(an,qr),xe&&$.fog===!0&&oe.refreshFogUniforms(an,xe),oe.refreshMaterialUniforms(an,$,k,B,m.state.transmissionRenderTarget[w.id]),Ro.upload(I,ks(ze),an,le)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ro.upload(I,ks(ze),an,le),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(I,"center",G.center),xt.setValue(I,"modelViewMatrix",G.modelViewMatrix),xt.setValue(I,"normalMatrix",G.normalMatrix),xt.setValue(I,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Bt=$.uniformsGroups;for(let Yt=0,ra=Bt.length;Yt<ra;Yt++){const Ei=Bt[Yt];Ue.update(Ei,$t),Ue.bind(Ei,$t)}}return $t}function na(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function ia(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,H,X){const $=he.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),he.get(w.texture).__webglTexture=H,he.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:X,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){const X=he.get(w);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0};const Vs=I.createFramebuffer();this.setRenderTarget=function(w,H=0,X=0){R=w,T=H,A=X;let $=!0,G=null,xe=!1,Ae=!1;if(w){const De=he.get(w);if(De.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)le.setupRenderTarget(w);else if(De.__hasExternalTextures)le.rebindTextures(w,he.get(w.texture).__webglTexture,he.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Oe=w.depthTexture;if(De.__boundDepthTexture!==Oe){if(Oe!==null&&he.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(w)}}const He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ae=!0);const We=he.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[H])?G=We[H][X]:G=We[H],xe=!0):w.samples>0&&le.useMultisampledRTT(w)===!1?G=he.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?G=We[X]:G=We,L.copy(w.viewport),N.copy(w.scissor),O=w.scissorTest}else L.copy(ne).multiplyScalar(k).floor(),N.copy(re).multiplyScalar(k).floor(),O=de;if(X!==0&&(G=Vs),ee.bindFramebuffer(I.FRAMEBUFFER,G)&&$&&ee.drawBuffers(w,G),ee.viewport(L),ee.scissor(N),ee.setScissorTest(O),xe){const De=he.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,X)}else if(Ae){const De=H;for(let He=0;He<w.textures.length;He++){const We=he.get(w.textures[He]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+He,We.__webglTexture,X,De)}}else if(w!==null&&X!==0){const De=he.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(w,H,X,$,G,xe,Ae,Fe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){ee.bindFramebuffer(I.FRAMEBUFFER,De);try{const He=w.textures[Fe],We=He.format,Oe=He.type;if(!j.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-$&&X>=0&&X<=w.height-G&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(H,X,$,G,me.convert(We),me.convert(Oe),xe))}finally{const He=R!==null?he.get(R).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,H,X,$,G,xe,Ae,Fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De)if(H>=0&&H<=w.width-$&&X>=0&&X<=w.height-G){ee.bindFramebuffer(I.FRAMEBUFFER,De);const He=w.textures[Fe],We=He.format,Oe=He.type;if(!j.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,xe.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(H,X,$,G,me.convert(We),me.convert(Oe),0);const ct=R!==null?he.get(R).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,ct);const St=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hp(I,St,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xe),I.deleteBuffer(Qe),I.deleteSync(St),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,X=0){const $=Math.pow(2,-X),G=Math.floor(w.image.width*$),xe=Math.floor(w.image.height*$),Ae=H!==null?H.x:0,Fe=H!==null?H.y:0;le.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Ae,Fe,G,xe),ee.unbindTexture()};const Ji=I.createFramebuffer(),Qi=I.createFramebuffer();this.copyTextureToTexture=function(w,H,X=null,$=null,G=0,xe=null){xe===null&&(G!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=G,G=0):xe=0);let Ae,Fe,De,He,We,Oe,Qe,ct,St;const dt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(X!==null)Ae=X.max.x-X.min.x,Fe=X.max.y-X.min.y,De=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,We=X.min.y,Oe=X.isBox3?X.min.z:0;else{const cn=Math.pow(2,-G);Ae=Math.floor(dt.width*cn),Fe=Math.floor(dt.height*cn),w.isDataArrayTexture?De=dt.depth:w.isData3DTexture?De=Math.floor(dt.depth*cn):De=1,He=0,We=0,Oe=0}$!==null?(Qe=$.x,ct=$.y,St=$.z):(Qe=0,ct=0,St=0);const ut=me.convert(H.format),ze=me.convert(H.type);let vt;H.isData3DTexture?(le.setTexture3D(H,0),vt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(le.setTexture2DArray(H,0),vt=I.TEXTURE_2D_ARRAY):(le.setTexture2D(H,0),vt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const it=I.getParameter(I.UNPACK_ROW_LENGTH),$t=I.getParameter(I.UNPACK_IMAGE_HEIGHT),er=I.getParameter(I.UNPACK_SKIP_PIXELS),Zt=I.getParameter(I.UNPACK_SKIP_ROWS),qr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,He),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);const xt=w.isDataArrayTexture||w.isData3DTexture,an=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){const cn=he.get(w),Bt=he.get(H),Yt=he.get(cn.__renderTarget),ra=he.get(Bt.__renderTarget);ee.bindFramebuffer(I.READ_FRAMEBUFFER,Yt.__webglFramebuffer),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let Ei=0;Ei<De;Ei++)xt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(w).__webglTexture,G,Oe+Ei),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(H).__webglTexture,xe,St+Ei)),I.blitFramebuffer(He,We,Ae,Fe,Qe,ct,Ae,Fe,I.DEPTH_BUFFER_BIT,I.NEAREST);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||he.has(w)){const cn=he.get(w),Bt=he.get(H);ee.bindFramebuffer(I.READ_FRAMEBUFFER,Ji),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qi);for(let Yt=0;Yt<De;Yt++)xt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,G,Oe+Yt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,G),an?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bt.__webglTexture,xe,St+Yt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Bt.__webglTexture,xe),G!==0?I.blitFramebuffer(He,We,Ae,Fe,Qe,ct,Ae,Fe,I.COLOR_BUFFER_BIT,I.NEAREST):an?I.copyTexSubImage3D(vt,xe,Qe,ct,St+Yt,He,We,Ae,Fe):I.copyTexSubImage2D(vt,xe,Qe,ct,He,We,Ae,Fe);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else an?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(vt,xe,Qe,ct,St,Ae,Fe,De,ut,ze,dt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(vt,xe,Qe,ct,St,Ae,Fe,De,ut,dt.data):I.texSubImage3D(vt,xe,Qe,ct,St,Ae,Fe,De,ut,ze,dt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,xe,Qe,ct,Ae,Fe,ut,ze,dt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,xe,Qe,ct,dt.width,dt.height,ut,dt.data):I.texSubImage2D(I.TEXTURE_2D,xe,Qe,ct,Ae,Fe,ut,ze,dt);I.pixelStorei(I.UNPACK_ROW_LENGTH,it),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$t),I.pixelStorei(I.UNPACK_SKIP_PIXELS,er),I.pixelStorei(I.UNPACK_SKIP_ROWS,Zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qr),xe===0&&H.generateMipmaps&&I.generateMipmap(vt),ee.unbindTexture()},this.initRenderTarget=function(w){he.get(w).__webglFramebuffer===void 0&&le.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?le.setTextureCube(w,0):w.isData3DTexture?le.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?le.setTexture2DArray(w,0):le.setTexture2D(w,0),ee.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function ea(){const i=[],e=[],t=new ke;function n(c,l,f,u,h=1){t.setHex(u).multiplyScalar(h),i.push(...c,...l,...f);for(let d=0;d<3;d++)e.push(t.r,t.g,t.b)}function r(c,l,f,u,h,d=1){n(c,l,f,h,d),n(c,f,u,h,d)}function s(c,l,f,u,h,d,p){const _=c-u*.5,g=_+u,m=l-h*.5,y=m+h,v=f+d*.5,x=v-d;r([_,m,v],[g,m,v],[g,y,v],[_,y,v],p),r([g,m,x],[_,m,x],[_,y,x],[g,y,x],p),r([_,y,v],[g,y,v],[g,y,x],[_,y,x],p),r([_,m,x],[g,m,x],[g,m,v],[_,m,v],p),r([g,m,v],[g,m,x],[g,y,x],[g,y,v],p),r([_,m,x],[_,m,v],[_,y,v],[_,y,x],p)}function o(c,l,f,u,h=f,d=6){const p=new D().fromArray(l).sub(new D().fromArray(c)).normalize(),_=new D(p.y,-p.x,0);_.length()<.001&&_.set(1,0,0),_.normalize();const g=p.clone().cross(_);function m(y,v,x){const E=x*Math.PI*2/d;return new D().fromArray(y).addScaledVector(_,Math.cos(E)*v).addScaledVector(g,Math.sin(E)*v).toArray()}for(let y=0;y<d;y++)r(m(c,f,y),m(c,f,y+1),m(l,h,y+1),m(l,h,y),u)}function a(){const c=new Mt;return c.setAttribute("position",new rt(i,3)),c.setAttribute("color",new rt(e,3)),c.computeVertexNormals(),c}return{tri:n,quad:r,box:s,pole:o,bake:a}}function Al(){return new Mf({vertexColors:!0,side:Vt})}const{abs:xs,min:Fx,max:jc,sin:Ox,floor:sh}=Math,Vi=8.6,Dt=2.55,Co=1.35,Bx=["У-у-ху!","Йе-е-ей!"];function zx(i){const e=i.kicker;e&&(i.d>e.d+83||Pr(i.route,e.x,e.d,15)?i.kicker=null:e.walker&&(e.walker.d=e.d+20.2-.74*(i.age-e.born)));const t=sh(i.d/mt);if(t===i.siteRow||i.d-t*mt<184)return;i.siteRow=t;const n=sh((t+1)/3),r=bn(479,n,i.seed);if(t!==0&&t!==n*3-(r()<.5?1:0))return;const s=t*mt+298+r()*5;if(s-i.d<45||i.nextGate-i.metres<188)return;const o=i.x+12*Ox(i.travel);let a,c=1/0;for(const h of[0,-3.6,3.6,-6.8,6.8]){const d=o+h+r()*2.6-1.3;if([s-10,s+12,s+38].some(m=>Pr(i.route,d,m,27)))continue;const p=m=>Nt(d,s+m,i.seed,i.route),_=(p(11)-p(33))/22,g=xs(_-.29)*4+xs(p(11)+p(33)-2*p(22))*.17+xs(h)*.034;g<c&&(c=g,a=d)}if(a===void 0)return;const l=1.55+r()*.24,f=r()<.5?1:-1,u=r()<.65?{x:a+f*4.36,d:s+20.2}:null;i.kicker={x:a,d:s,h:l,sign:f,walker:u,voice:r()<.5?0:1,born:i.age,fired:0,called:!1}}function Rl(i,e,t){return!!i&&((e-i.x)/22)**2+((t-i.d-10)/51)**2<1}function Cl(i,e,t,n=!1){if(!i)return 0;const r=t-i.d;if(r<=-Vi||r>=1.55)return 0;const s=jc(0,(xs(e-i.x)-Dt)/Co);if(s>=1)return 0;const o=r<=0?(1+r/Vi)**2:n?1+2*r/Vi:1-r/1.55;return i.h*o*(1-s)}function Gi(i,e,t,n=!1){return Nt(e,t,i.seed,i.route)+Cl(i.kicker,e,t,n)}function kx(i,e,t,n,r){const s=i.kicker;if(!s||s.fired||i.flight||i.onTrail||n<.55||e<5)return!1;const o=s.d-i.d,a=o/(e*n);if(o<0||a>r+5e-4&&!(i.launch&&o<Vi*.65)||xs(i.x-s.x)>Dt+.1)return!1;const c=19,l=Nt(i.x,i.d,i.seed,i.route),f=(Nt(i.x+t*c,i.d+n*c,i.seed,i.route)-l)/c,u=Fx(7.25,2*s.h/Vi*e)+.52+(i.launch?.17*i.launch:.72*i.charge);i.vy=f*e+u;const h=Gi(i,i.x+t*e*a,s.d)-Gi(i,i.x,i.d);return a<=r+5e-4?i.air=jc(0,h-i.vy*a+4.905*a**2+.002):i.vy=jc(i.vy,h/a+4.905*a+.3),i.planar=e,s.fired=i.age,!0}const{PI:Vo,cos:ys,sin:fi,abs:Hx}=Math,Us=16120319;function Vx(i,e,t,n){function o(c,l){const f=c/21,u=2*Vo*l/20,h=e.x+e.rx*(2*f-1),d=fi(u)>.63?.083+.036*ys(c*.87):0,p=(e.h-.06)*(.59-.24*f)+.014*fi(u*8+c*.3)+d;return[h,t(h,e.d)+.19+fi(u)*p,-e.d+ys(u)*p]}for(let c=0;c<21;c++){for(let l=0;l<20;l++){const f=fi(Vo*(l+.5)*2/20)>.59;i.quad(o(c,l),o(c+1,l),o(c+1,l+1),o(c,l+1),f?Us:l%3===0?4599329:6833971,.8+.32*n())}if(n()<.43){const l=o(c,1),f=[l[0]+.25+n()*.37,l[1]+n()*.24,l[2]+.3+n()*.66];i.pole(l,f,.073,4468776,.021),i.pole(f,[f[0]+.27,f[1]+.07,f[2]+.26],.019,3744277,.003),n()>.4&&i.pole(f,[f[0]+.26,f[1]+.16,f[2]-.16],.021,5647120,.006),i.pole(f,[f[0]+.5,f[1]-.08,f[2]+.18],.021,4993057,.003),i.pole([l[0],l[1]+.06,l[2]],f,.047,Us,.025)}}for(const c of[0,21]){const l=o(c,0)[0],f=[l,t(l,e.d)+.19,-e.d];for(let u=0;u<20;u++)i.tri(f,o(c,u),o(c,u+1),12354642)}const a=o(0,0);for(let c=0;c<7;c++){const l=n()*6.28;i.pole(a,[a[0]-.22,a[1]+.55*Hx(fi(l)),a[2]+.72*ys(l)],.108,5849131,.02)}}function Gx(i,e,t,n){let r;for(const[o,a]of[[-.48,1],[.32,.93],[.71,.69],[.85,.61],[1,.29],[1.04,0]]){const c=[];for(let l=0;l<12;l++){const f=l*Vo*2/12,u=a*(.86+.21*n()),h=e.x+e.rx*u*ys(f),d=e.d+e.rz*u*fi(f);c.push([h,t(h,d)+e.h*(o+.17*a*n()),-d])}if(r)for(let l=0;l<12;l++){const f=(l+1)%12,u=o>.74?Us:5395810;i.tri(r[l],r[f],c[l],u,.7+.39*n()),i.tri(r[f],c[f],c[l],u,.81+.32*n())}r=c}}function Wx(i,e,t,n){let r;const s=e.kind==="well"?36:84,o=e.kind==="creek",a=o?-.19:-1.84,c=Array.from({length:s},()=>n());for(const[l,f,u]of[[1.23,-.09,Us],[1.12,.12,Us],[.98,.14,14412538],[.95,-.04,7841238],[.91,a*.73,2639211],[.86,a,1583690],[0,a,o?1280934:859449]]){const h=[];for(let d=0;d<s;d++){const p=d*2*Vo/s,_=l*(1+.061*(c[d]-.5)),g=e.x+e.rx*_*ys(p),m=e.d+e.rz*_*fi(p),y=t(g,m)+f+.093*_*(c[d]-.5)+.058*_*fi(8*p);h.push([g,y,-m])}if(r)for(let d=0;d<s;d++){const p=(d+1)%s;if(i.quad(r[d],r[p],h[p],h[d],u,.8+.26*n()),f===-.04&&n()>.62){const _=r[d];i.pole(_,[_[0],_[1]-.33*n()-.11,_[2]],.047,11263743,.002,4)}}r=h}if(o)for(let l=0;l<38;l++){const f=e.x+(n()-.5)*e.rx*1.25,u=e.d+(n()-.5)*.84,h=t(f,u)+a+.039;i.quad([f,h,-u],[f+.43,h,-u],[f+.28,h,-u+.044],[f+.06,h,-u+.044],8577258)}}function Xx(i,e){const t=Al(),n=new Map;let r,s,o,a,c,l=[];return f=>{const u=Math.floor(f.x/16),h=Math.floor(f.d/16);if(r===u&&s===h&&o===f.seed&&a===f.route&&c===f.kicker)return l;c=f.kicker,r=u,s=h,o=f.seed,a=f.route,l=Dh(u*16,h*16,f.seed,f.route).filter(p=>!Rl(c,p.x,p.d));const d=new Set;for(const p of l){if(Math.abs(p.x-f.x)>62||p.d<f.d-25||p.d>f.d+90||(d.add(p.seed),n.has(p.seed)))continue;const _=ea(),g=bn(p.seed,87,f.seed);(p.kind==="log"?Vx:p.kind==="rock"?Gx:Wx)(_,p,e,g);const y=new ft(_.bake(),t);y.castShadow=p.h>0,y.receiveShadow=!0,i.add(y),n.set(p.seed,y)}for(const[p,_]of n)d.has(p)||(_.removeFromParent(),_.geometry.dispose(),n.delete(p));return l}}function qx(i,e,t,n,r){const c=(l,f,u=0)=>[e+r*(l+.19*f),t+f,n+u+.08*f];for(let l=-4;l<4;l++){const f=(u,h)=>c(u*(h?.042:.048),h?.28-.004*u*u:-.08,.004*u*u+(h?0:.073));i.quad(f(l,!1),f(l+1,!1),f(l+1,!0),f(l,!0),16730898,1-.015*l*l),l%2===0&&i.pole(f(l,!1),f(l,!0),.008,16745508)}i.pole(c(0,.1,.036),c(0,.36),.042,1517111,.026),i.pole(c(0,.36),c(0,1.22),.021,11127001),i.pole(c(0,.79),c(0,1.13),.025,1517111);for(const l of[-1,1])i.pole(c(0,1.17),c(l*.106,1.36),.022,16730898);i.pole(c(-.116,1.36),c(.116,1.36),.032,1517111)}function Yx(i,e,t){const n=ea(),r=bn(51,Math.floor(i.d),t),s=(u,h,d=0)=>[i.x+u,e(i.x+u,i.d+h)+Cl(i,i.x+u,i.d+h)+d,-i.d-h],o=[-Dt-Co,-Dt-.94,-Dt-.53,-Dt-.13];for(let u=0;u<=24;u++)o.push(Dt*(u/12-1));o.push(Dt+.13,Dt+.53,Dt+.94,Dt+Co);const a=Array.from({length:28},(u,h)=>Vi*(h/27-1)).concat([.19,.47,.77,1.1,1.55]),c=a.map(u=>o.map(h=>{const d=Math.abs(h)>Dt||u>0,p=u===1.55||Math.abs(h)>=Dt+Co||u<=-Vi+.001;return s(h,u,p?-.06:d?.012+.093*(r()-.5):.009)}));for(let u=1;u<a.length;u++)for(let h=1;h<o.length;h++){const d=h<=4||h>28||a[u]>0,p=d?12705531:15923711,_=d?.82+.17*r():.975+.025*r();n.quad(c[u-1][h-1],c[u-1][h],c[u][h],c[u][h-1],p,_)}for(let u=0;u<42;u++){const h=(u/21-1)*Dt,d=h+Dt/21;n.quad(s(h,-.25-.09*r(),.023),s(d,-.28,.023),s(d,0,.023),s(h,0,.023),1673949,.77+.38*r())}for(const u of[-1,1]){for(let d=0;d<25;d++){const p=-.31*(d+1),_=u*(Dt-.15);n.quad(s(_,p,.023),s(_+u*.115,p,.023),s(_+u*.115,p+.31,.023),s(_,p+.31,.023),5811179,.85+.3*r());const g=m=>u*(.54+.017*m*m+.09*Math.sin(m*.64+u));for(const[m,y,v]of[[.024,.095,12836591],[0,.024,10009820]])n.quad(s(g(p)+m,p,.018),s(g(p)+y,p,.018),s(g(p+.31)+y,p+.31,.018),s(g(p+.31)+m,p+.31,.018),v)}const h=(d,p=0)=>s(u*(Dt-.04+p+.12*d),-.12,d+.08*d);n.pole(h(-.07),h(1.02),.018,1980245,.013),n.pole(h(.52),h(.67),.02,16741929),n.quad(h(.75),h(.98),h(1.02,.16),h(.77,.15),16732958),n.tri(h(1.02,.16),h(.84,.47),h(.77,.15),16738075)}const l=i.x-i.sign*4.18,f=i.d-2.23;return qx(n,l,e(l,f),-f,-i.sign),n.bake()}function jx(i,e,t){const n=Al();n.onBeforeCompile=o=>{o.uniforms.grain={value:t},o.vertexShader=`varying vec2 faceUV;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
faceUV=position.xz;`),o.fragmentShader=`varying vec2 faceUV; uniform sampler2D grain;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 packedSnow=texture2D(grain,faceUV*.47).rg-.5;
      outgoingLight*=1.+.21*packedSnow.r+.17*packedSnow.g;
      #include <opaque_fragment>`)};let r,s;return o=>{r!==o.kicker&&(s&&(s.removeFromParent(),s.geometry.dispose(),s=null),r=o.kicker,r&&(s=new ft(Yx(r,e,o.seed),n),s.castShadow=s.receiveShadow=!0,i.add(s))),s&&(s.visible=r.d>o.d-8)}}const{min:Kx,max:$x,abs:Zx,cos:Jx,sin:oh,PI:Qx,floor:Ms}=Math,vn=16251903,en=3292497,Mr=9149361,Go=1526662,Ns=16732695,In=60;function Nf(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));const r=new Zo(n);return r.colorSpace=wt,r.anisotropy=4,r}function e1(){const i=Nf(128,128,e=>{e.fillStyle="#ff331e2b",e.fillRect(0,0,128,128),e.strokeStyle="#fe2710",e.lineWidth=3;for(let t=0;t<=128;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t,128),e.moveTo(0,t),e.lineTo(128,t),e.stroke();e.fillStyle="#f22119",e.fillRect(0,0,128,9),e.fillRect(0,122,128,6)});return i.wrapS=Dn,new Kn({map:i,transparent:!0,side:Vt,depthWrite:!1,forceSinglePass:!0})}function t1(i){const e={};return(t,n,r="#0762bc")=>{if(!e[t]){const s=Nf(640,144,o=>{o.fillStyle="#fff",o.fillRect(0,0,640,144),o.fillStyle=r,o.fillRect(6,6,628,132),o.fillStyle="white",o.font='900 62px "Onest Variable", sans-serif',o.textBaseline="middle",o.textAlign="center",o.fillText(n,320,75,582)});e[t]=new Kn({map:s}),e[t].onBeforeCompile=i}return e[t]}}function Kc(i,e,t,n,r,s,o=0){const a=new ft(new Ki(s,s*.225),e);a.position.set(t,n,-r),a.rotation.y=o,i.add(a)}function n1(i,e,t,n,r,s,o,a){const c=[],l=[],f=[],u=(d,p)=>nn(i,p)+d*(Rr+.5);for(const d of[-1,1])for(let p=t;p<n;p+=3){if(p<33||p>ht-12||(p+(d>0?36:0))%90>=57)continue;const _=u(d,p),g=u(d,p+3),m=i.d+p,y=e(_,m),v=e(g,m+3),x=c.length/3;c.push(_,y+.11,-m,g,v+.11,-m-3,g,v+1.24,-m-3,_,y+1.24,-m),l.push(x,x+1,x+2,x,x+2,x+3),f.push(0,0,3,0,3,1,0,1),s.pole([_,y-.05,-m],[_+.09*d,y+1.46,-m],.04,Ns),(p+(d>0?36:0))%90===54&&s.pole([g,v-.05,-m-3],[g,v+1.46,-m-3],.04,Ns)}if(c.length){const d=new Mt;d.setAttribute("position",new rt(c,3)),d.setAttribute("uv",new rt(f,2)),d.setIndex(l),r.add(new ft(d,o))}const h=t/In;for(const d of[-1,1]){const p=t+12;if(p>ht-20||h>0&&h%2!==0)continue;const _=h===0?i.x+d*7:u(d,p),g=i.d+p,m=e(_,g),y=h===0?d===i.sign?a("entry"+d,d>0?"СИНЯЯ  1   ↗":"↖   СИНЯЯ  1"):a("woods","ПРЯМО  •  ЛЕС","#106456"):h%6===2?a("join","СЛИЯНИЕ ТРАСС","#cd3b1a"):a("blue","●   СИНЯЯ   1");s.pole([_,m-.15,-g],[_,m+2.7,-g],.065,Mr),s.box(_,m+.58,-g,.31,1.3,.31,Go),Kc(r,y,_,m+2.55,g,3.8,-d*.22)}}function i1(){const i=ea();i.pole([0,5.1,0],[0,2.1,0],.065,en),i.box(0,5.1,0,.24,.14,.56,en),i.box(0,2.1,0,2.6,.096,.096,Mr);for(const e of[-1,1])i.pole([e*1.25,2.1,0],[e*1.25,.04,0],.052,Mr),i.pole([e*1.25,.04,0],[e*1.25,.04,.45],.055,en);i.box(0,.01,.15,2.56,.16,.73,en),i.box(0,.43,-.14,2.58,.78,.13,Go),i.box(0,.51,.55,2.6,.077,.085,Mr),i.box(0,.84,-.14,2.59,.083,.15,vn);for(let e=-1;e<2;e++)i.box(e*.81,.095,.15,.77,.07,.6,3492968),i.pole([e*.81,.5,.55],[e*.81,-.65,.69],.033,Mr),i.box(e*.81,-.65,.69,.65,.063,.071,en);return i.bake()}function r1(i,e,t,n){function r(u){const h=nn(i,u)-i.sign*23.2,d=i.d+u;return[h,e(h,d)+11.4,-d]}const s=r(t),o=r(t+In),[a,c,l]=s;n.pole([a,c-12,l],s,.37,Mr,.23,10),n.box(a,c-10.63,l,1.2,2.38,1.2,Ns),n.box(a,c-.51,l,5.42,.4,.48,en),n.box(a,c-.27,l,5.53,.1,.56,vn);for(const u of[-1,1]){n.pole([a,c-2.8,l],[a+u*1.96,c-.5,l],.086,en);for(let h=-1;h<=1;h++)n.pole([a+u*2-.21,c-.18,l+h*.43],[a+u*2+.21,c-.18,l+h*.43],.2,en,.2,9)}function f(u,h){return[a+h*2+u*(o[0]-a),c+u*(o[1]-c)-5.9*u*(1-u),l-u*In]}for(const u of[-1,1])for(let h=0;h<10;h++)n.pole(f(h/10,u),f((h+1)/10,u),.034,en,.034,4);return{cable:f,angle:Math.atan2(a-o[0],In)}}function ah(i,e,t,n,r,s,o,a,c){const l=r*.79,f=n+l/2,u=t+s+r*.24;i.box(e,t+s/2-1.6,n,r,s+3.2,l,o),i.box(e,t+1,n,r+.14,2.5,l+.15,en),i.box(e,t+.9,f+.47,1.9,3.2,.35,4469551),i.box(e,t+.81,f+.66,1.45,3.1,.09,1385274),i.box(e,t+1.6,f+.75,1.1,1.09,.04,16763766),i.box(e,t+2.7,f+1.08,3.18,.25,2.35,a),i.box(e,t+2.88,f+1.08,3.26,.15,2.4,vn);for(const d of[-1,1])i.box(e+d*1.35,t+.65,f+2,.16,4.14,.16,a);i.box(e,t+s-.23,n,r+.28,.5,l+.38,a),i.tri([e-r/2,t+s-.1,f],[e+r/2,t+s-.1,f],[e,u,f],a);for(const d of[-1,1]){const p=e+d*(r/2+.63);i.quad([p,t+s-.3,f+.8],[e,u,f+.8],[e,u,n-l/2-.8],[p,t+s-.3,n-l/2-.8],vn),i.pole([p,t+s-.3,f+.8],[e,u,f+.8],.18,a,.18,4),i.box(e+d*(r/2-.12),t+s/2,f+.07,.28,s,.28,a);for(let _=1;_<s-1.6;_+=2.66){const g=Ms(l/3);for(let m=0;m<g;m++){const y=e+d*r/2,v=n+(m+.5-.5*g)*l/g;i.box(y,t+_+.34,v,.32,1.66,1.7,a),i.box(y+d*.15,t+_+.34,v,.09,1.41,1.42,2440536),i.box(y+d*.24,t+_-.48,v,.37,.09,1.78,vn)}}}i.box(e+r*.29,u-.38,n-.4,1.03,3,.77,7421748),i.box(e+r*.29,u+1.12,n-.4,1.23,.23,.91,vn);const h=Ms(r/2.5);for(let d=0;d<s-1.8;d+=2.66){for(let p=0;p<h;p++){const _=e+(p+.5-h/2)*r/h,g=t+d+1.34,m=(c+p+Ms(d))%3===0?16761456:2572640;i.box(_,g,f+.12,1.63,1.65,.15,a),i.box(_,g,f+.21,1.37,1.34,.045,m),i.box(_,g,f+.25,.085,1.43,.052,15129807),i.box(_,g+.37,f+.26,1.38,.074,.051,6572345),i.box(_,g-.8,f+.22,1.76,.12,.43,vn)}if(d>0&&c%2===0){i.box(e,t+d+.19,f+.49,r*.96,.14,1.05,vn),i.box(e,t+d+.64,f+1,r*.96,.096,.08,a);for(let p=0;p<r;p++)i.box(e+p-r*.45,t+d+.41,f+1,.057,.56,.05,a)}}}function s1(i,e,t,n,r){const s=nn(i,ht),o=i.d+ht;e(s,o);const a=[13195060,13942433,10372138,14992006,7424054];for(let h=0;h<3;h++)for(let d=-3;d<=3;d++){if(h===0&&d===-i.sign)continue;const p=s+d*18+h%2*8,_=o+40+h*18+5*oh(d*8+h),g=d+3+h*8;ah(n,p,e(p,_),-_,12+3*oh(d*13+2*h),8+h*6+3*Jx(d*4+h),a[g%5],g%2?5583401:2703181,g)}for(const h of[-1,1]){const d=s+h*6,p=e(d,o+22);n.box(d,p+3.46,-o-22,.74,7.2,.72,en),n.box(d,p+1,-o-22,1.04,2.45,1.06,Ns);const _=s+h*39;ah(n,_,e(_,o+8),-o-8,12,8,13199921,4532776,4)}const c=e(s,o+22);n.box(s,c+6.6,-o-22,13.15,2.48,.65,Go),n.box(s,c+7.92,-o-22,13.42,.19,.84,vn),Kc(t,r("finish","Ш Е Р Е Г Е Ш","#0b407b"),s,c+6.62,o+21.6,10.6);const l=nn(i,In*24)-i.sign*23.2,f=i.d+In*24,u=e(l,f);n.box(l,u+5.4,-f,6.6,12,8.4,en),n.box(l,u+10.65,-f,11.4,3.37,13.6,12924962),n.box(l,u+12.46,-f,11.65,.35,13.9,vn),n.box(l,u+8.77,-f,10.13,.97,12.2,2443623),Kc(t,r("lift","ПОДЪЁМНИК","#bc321e"),l,u+10.8,f-6.84,8.3);for(let h=-18;h<18;h++){const d=c+9.4+.008*h*h;n.pole([s+h,d,-o-20],[s+h+1,c+9.4+.008*(h+1)**2,-o-20],.021,en,.021,3),n.tri([s+h,d,-o-20],[s+h+.72,d,-o-20],[s+h+.41,d-.72,-o-20],[Ns,vn,Go][(h+18)%3])}}function o1(i,e){const t=Al(),n=e1(),r=new Ko(i1(),t,48);r.frustumCulled=!1,r.count=0,i.add(r);const s=new Map,o=new Xe;let a;const c={value:new D};for(const f of[t,n])f.onBeforeCompile=u=>{u.uniforms.boardAt=c,u.vertexShader=`varying vec3 vEquipment;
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
    `),f===t&&(u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`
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
      `))};const l=t1(n.onBeforeCompile);return f=>{const u=f.route,h=u?f.d-u.d:-500,d=u&&Zx(nn(u,h)-f.x)<164;c.value.set(f.x,0,-f.d);const p=d?$x(0,Ms((h-46)/In)):1,_=d?Kx(23,Ms((h+190)/In)):0;for(const[m,y]of s)u===a&&m>=p&&m<=_||(y.group.removeFromParent(),y.group.traverse(v=>v.geometry?.dispose()),s.delete(m));a=u;let g=0;for(let m=p;m<=_;m++){const y=m*In;if(!s.has(m)){const x=ea(),E=new tn;n1(u,e,y,y+In,E,x,n,l);const T=r1(u,e,y,x);m===23&&s1(u,e,E,x,l);const A=new ft(x.bake(),t);A.castShadow=A.receiveShadow=!0,E.add(A),i.add(E),s.set(m,{group:E,lift:T})}const{lift:v}=s.get(m);for(const x of[-1,1])for(let E=0;E<3;E++){const T=(E+1+f.age*x*.17%1)%3/3,[A,R,S]=v.cable(T,x);o.makeRotationY(v.angle+(x>0?Qx:0)).setPosition(A,R-5.1,S),r.setMatrixAt(g++,o)}}r.count=g,r.visible=!!g,g&&(r.instanceMatrix.needsUpdate=!0)}}function a1(i,e){const t=new Float32Array(4770);for(let a=0;a<t.length;a++)t[a]=Math.random();const n=new Mt;n.setAttribute("position",new Lt(t,3));const r={value:0},s={value:1},o=new af(n,new sn({uniforms:{time:r,scale:s,weather:e},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return o.frustumCulled=!1,i.add(o),(a,c)=>{const l=Tt.smoothstep(a.d,1e3,1230),f=(a.d-1080)*.009+a.seed%19*.093,u=l*Tt.smoothstep(Math.sin(f),-.45,.85),h=l*Tt.smoothstep(-Math.sin(f),.05,.73),d=u*Tt.smoothstep(Math.sin(f-.73),-.45,.54);e.value.set(u*.83,h,d),r.value=c,s.value=innerHeight*Math.min(2,devicePixelRatio),o.visible=d>.01}}function c1(i){const e=new Map,t=new Map,n=i.clone();return Ff(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Ff(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ff(i.children[n],e.children[n],t)}function ch(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Mt;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(t){let f=0;const u=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+f);f+=i[h].attributes.position.count}c.setIndex(u)}for(const f in s){const u=lh(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][h]);const p=lh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}return c}function lh(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new Lt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let h=0,d=f.count;h<d;h++)for(let p=0;p<t;p++){const _=f.getComponent(h,p);a.setComponent(h+u,p,_)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}function uh(i,e){if(e===Bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Hc||e===Xh){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===Hc)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class l1 extends Gr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new p1(t)}),this.register(function(t){return new m1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new _1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new x1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new d1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new h1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new R1(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=vs.extractUrlBase(e);o=vs.resolveURL(l,this.path)}else o=vs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Tf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(f){t(f),s.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Of){try{o[Ze.KHR_BINARY_GLTF]=new C1(e)}catch(u){r&&r(u);return}s=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new V1(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){const u=s.extensionsUsed[f],h=s.extensionsRequired||[];switch(u){case Ze.KHR_MATERIALS_UNLIT:o[u]=new f1;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[u]=new P1(s,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[u]=new L1;break;case Ze.KHR_MESH_QUANTIZATION:o[u]=new I1;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function u1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class h1{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const f=new ke(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],qt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Af(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new km(f),l.distance=u;break;case"spot":l=new Bm(f),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),An(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class f1{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Kn}extendParams(e,t,n){const r=[];e.color=new ke(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,wt))}return Promise.all(r)}}class d1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class p1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(s)}}class m1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class g1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class _1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,wt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class v1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class x1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],qt),Promise.all(s)}}class y1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class M1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,wt)),Promise.all(s)}}class S1{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class b1{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class E1{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class T1{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class w1{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class A1{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=r.byteOffset||0,l=r.byteLength||0,f=r.count,u=r.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,h,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(d),f,u,h,r.mode,r.filter),d})})}else return null}}class R1{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const l of r.primitives)if(l.mode!==hn.TRIANGLES&&l.mode!==hn.TRIANGLE_STRIP&&l.mode!==hn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(f=>(c[l]=f,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const f=l.pop(),u=f.isGroup?f.children:[f],h=l[0].count,d=[];for(const p of u){const _=new Xe,g=new D,m=new Wt,y=new D(1,1,1),v=new Ko(p.geometry,p.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(g,m,y));for(const x in c)if(x==="_COLOR_0"){const E=c[x];v.instanceColor=new Gc(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,c[x]);_t.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}}const Of="glTF",ns=12,hh={JSON:1313821514,BIN:5130562};class C1{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ns),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-ns,s=new DataView(e,ns);let o=0;for(;o<r;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===hh.JSON){const l=new Uint8Array(e,ns+o,a);this.content=n.decode(l)}else if(c===hh.BIN){const l=ns+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class P1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const f in o){const u=$c[f]||f.toLowerCase();a[u]=o[f]}for(const f in e.attributes){const u=$c[f]||f.toLowerCase();if(o[f]!==void 0){const h=n.accessors[e.attributes[f]],d=wr[h.componentType];l[u]=d.name,c[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(u,h){r.decodeDracoFile(f,function(d){for(const p in d.attributes){const _=d.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}u(d)},a,l,qt,h)})})}}class L1{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class I1{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class Bf extends zs{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,f=r-t,u=(n-t)/f,h=u*u,d=h*u,p=e*l,_=p-l,g=-2*d+3*h,m=d-h,y=1-g,v=m-h+u;for(let x=0;x!==a;x++){const E=o[_+x+a],T=o[_+x+c]*f,A=o[p+x+a],R=o[p+x]*f;s[x]=y*E+v*T+g*A+m*R}return s}}const D1=new Wt;class U1 extends Bf{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return D1.fromArray(s).normalize().toArray(s),s}}const hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fh={9728:Xt,9729:Gt,9984:Oh,9985:bo,9986:as,9987:Pn},dh={33071:pi,33648:Xi,10497:Dn},Wa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$c={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},N1={CUBICSPLINE:void 0,LINEAR:Rs,STEP:As},Xa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function F1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),i.DefaultMaterial}function Li(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function An(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function O1(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,f=e.length;l<f;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,f=e.length;l<f;l++){const u=e[l];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(h)}if(r){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(h)}if(s){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const f=l[0],u=l[1],h=l[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function B1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function z1(i){let e;const t=i.extensions&&i.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qa(t.attributes):e=i.indices+":"+qa(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+qa(i.targets[n]);return e}function qa(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function k1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const H1=new Xe;class V1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new u1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new wf(this.options.manager):this.textureLoader=new Vm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Li(s,a,r),An(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,f]of o.children.entries())s(f,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(vs.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=Wa[r.type],a=wr[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Lt(l,o,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Wa[r.type],l=wr[r.componentType],f=l.BYTES_PER_ELEMENT,u=f*c,h=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0;let _,g;if(d&&d!==u){const m=Math.floor(h/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let v=t.cache.get(y);v||(_=new l(a,m*d,r.count*d/f),v=new ml(_,d/f),t.cache.add(y,v)),g=new ei(v,c,h%d/f,p)}else a===null?_=new l(r.count*c):_=new l(a,h,r.count*c),g=new Lt(_,c,p);if(r.sparse!==void 0){const m=Wa.SCALAR,y=wr[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,E=new y(o[1],v,r.sparse.count*m),T=new l(o[2],x,r.sparse.count*c);a!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,R=E.length;A<R;A++){const S=E[A];if(g.setX(S,T[A*c]),c>=2&&g.setY(S,T[A*c+1]),c>=3&&g.setZ(S,T[A*c+2]),c>=4&&g.setW(S,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);const h=(s.samplers||{})[o.sampler]||{};return f.magFilter=fh[h.magFilter]||Gt,f.minFilter=fh[h.minFilter]||Pn,f.wrapS=dh[h.wrapS]||Dn,f.wrapT=dh[h.wrapT]||Dn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Xt&&f.minFilter!==Gt,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=r.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const h=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(u){return new Promise(function(h,d){let p=h;t.isImageBitmapLoader===!0&&(p=function(_){const g=new At(_);g.needsUpdate=!0,h(g)}),t.load(vs.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),An(u,o),u.userData.mimeType=o.mimeType||k1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new of,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new sf,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Cn}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){const u=r[Ze.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],qt),a.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Vt);const f=s.alphaMode||Xa.OPAQUE;if(f===Xa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Xa.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Kn&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Kn&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Kn){const u=s.emissiveFactor;a.emissive=new ke().setRGB(u[0],u[1],u[2],qt)}return s.emissiveTexture!==void 0&&o!==Kn&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,wt)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),An(u,s),t.associations.set(u,{materials:e}),s.extensions&&Li(r,u,s),u})}createUniqueName(e){const t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ph(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],f=z1(l),u=r[f];if(u)o.push(u.promise);else{let h;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=ph(new Mt,l,t),r[f]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const f=o[c].material===void 0?F1(this.cache):this.getDependency("material",o[c].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],u=[];for(let d=0,p=f.length;d<p;d++){const _=f[d],g=o[d];let m;const y=l[d];if(g.mode===hn.TRIANGLES||g.mode===hn.TRIANGLE_STRIP||g.mode===hn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new Op(_,y):new ft(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===hn.TRIANGLE_STRIP?m.geometry=uh(m.geometry,Xh):g.mode===hn.TRIANGLE_FAN&&(m.geometry=uh(m.geometry,Hc));else if(g.mode===hn.LINES)m=new Gp(_,y);else if(g.mode===hn.LINE_STRIP)m=new _l(_,y);else if(g.mode===hn.LINE_LOOP)m=new Wp(_,y);else if(g.mode===hn.POINTS)m=new af(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&B1(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),An(m,s),g.extensions&&Li(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Li(r,u[0],s),u[0];const h=new tn;s.extensions&&Li(r,h,s),t.associations.set(h,{meshes:e});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Tt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new bl(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),An(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,a=[],c=[];for(let l=0,f=o.length;l<f;l++){const u=o[l];if(u){a.push(u);const h=new Xe;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new gl(a,c)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],f=[];for(let u=0,h=r.channels.length;u<h;u++){const d=r.channels[u],p=r.samplers[d.sampler],_=d.target,g=_.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,y=r.parameters!==void 0?r.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),f.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(u){const h=u[0],d=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let v=0,x=h.length;v<x;v++){const E=h[v],T=d[v],A=p[v],R=_[v],S=g[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const b=n._createAnimationTracks(E,T,A,R,S);if(b)for(let L=0;L<b.length;L++)m.push(b[L])}const y=new Cm(s,void 0,m);return An(y,r),y})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,f=a.length;l<f;l++)o.push(n.getDependency("node",a[l]));const c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const f=l[0],u=l[1],h=l[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,H1)});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let f;if(s.isBone===!0?f=new rf:l.length>1?f=new tn:l.length===1?f=l[0]:f=new _t,f!==l[0])for(let u=0,h=l.length;u<h;u++)f.add(l[u]);if(s.name&&(f.userData.name=s.name,f.name=o),An(f,s),s.extensions&&Li(n,f,s),s.matrix!==void 0){const u=new Xe;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const u=r.associations.get(f);r.associations.set(f,{...u})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new tn;n.name&&(s.name=r.createUniqueName(n.name)),An(s,n),n.extensions&&Li(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let f=0,u=c.length;f<u;f++)s.add(c[f]);const l=f=>{const u=new Map;for(const[h,d]of r.associations)(h instanceof En||h instanceof At)&&u.set(h,d);return f.traverse(h=>{const d=r.associations.get(h);d!=null&&u.set(h,d)}),u};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],a=e.name?e.name:e.uuid,c=[];ui[s.path]===ui.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(ui[s.path]){case ui.weights:l=Or;break;case ui.rotation:l=Br;break;case ui.translation:case ui.scale:l=zr;break;default:n.itemSize===1?l=Or:l=zr;break}const f=r.interpolation!==void 0?N1[r.interpolation]:Rs,u=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){const p=new l(c[h]+"."+ui[s.path],t.array,u,f);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zc(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof Br?U1:Bf;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function G1(i,e,t){const n=e.attributes,r=new ti;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){const f=Zc(wr[a.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new D,c=new D;for(let l=0,f=s.length;l<f;l++){const u=s[l];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){const _=Zc(wr[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;const o=new Tn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function ph(i,e,t){const n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=$c[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return nt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),An(i,e),G1(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?O1(i,e.targets,t):i})}var W1={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};const{sin:pt,abs:Ya,sqrt:X1}=Math,{clamp:Mo,lerp:is,smoothstep:_r}=Tt;function mh(i,e,t){const n=e>0?"L":"R",r=i["Thigh"+n],s=i["Shin"+n],o=i["Foot"+n],a=r.position.clone().add(s.position).add(o.position).add(i.Hips.position),c=a.clone(),l=s.position.length(),f=o.position.length(),u=s.position.clone().normalize(),h=o.position.clone().normalize(),d=new D,p=new D,_=new D,g=new Wt,m=new Wt;return function(v,x,E,T=0,A){A!==void 0?a.set(.137*e,.08+.116*Math.max(0,-pt(A)),.242*Math.cos(A)):a.copy(c),d.copy(r.position).applyQuaternion(v.quaternion).add(v.position),p.subVectors(a,d);const R=Math.min(p.length(),l+f-1e-4);p.normalize();const S=(l*l-f*f+R*R)/(2*R),b=X1(Math.max(0,l*l-S*S));t||A!==void 0?_.set(e*.025-x*.27,0,1):_.set(e*(.27+.26*T)+.15+E*.08-x*.155,.04,1),_.addScaledVector(p,-p.dot(_)).normalize().multiplyScalar(b),_.addScaledVector(p,S),g.setFromUnitVectors(u,_.normalize()),m.setFromUnitVectors(h,p.multiplyScalar(R).addScaledVector(_,-l).normalize()),r.quaternion.copy(v.quaternion).invert().multiply(g),s.quaternion.copy(g).invert().multiply(m),o.quaternion.copy(m).invert(),o.position.subVectors(a,d).addScaledVector(_,-l).applyQuaternion(o.quaternion)}}function q1(i,e,t){const n=new Mt;n.userData=i.userData,n.setIndex(i.index);for(const[o,a]of Object.entries(i.attributes))n.setAttribute(o,a);const r=i.attributes.color.clone(),s=new ke(e);for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o);if(t?a>c*1.35&&l>c*1.16&&a>l&&a<.06:a>c*1.6&&c>l*2){const f=t?a/.05286:a;r.setXYZ(o,s.r*f,s.g*f,s.b*f)}else t&&a>c*1.65&&c>l*1.85&&r.setXYZ(o,.08*a,.14*a,.26*a)}return n.setAttribute("color",r),n}async function Ss({skier:i=!1,source:e,coat:t,hiking:n=!1}={}){const r=e||await new l1().loadAsync(W1[i?"skier.glb":"rider.glb"]),s=e?c1(e.scene):r.scene,o=r.parser,a=new tn,c={},l=[];s.traverse(re=>{if(re.isBone&&(c[re.name]=re),re.isSkinnedMesh){!e&&re.material.name==="Dynamo"&&(re.material.map.anisotropy=4),e&&(re.geometry=q1(re.geometry,t,i));const de=re.geometry;if(de.userData.lite!==void 0){const Pe=de.index;l.push(o.getDependency("bufferView",de.userData.lite).then(Me=>{const W=new Lt(new Uint16Array(Me),1);return Y=>de.setIndex(Y?W:Pe)}))}re.castShadow=!0,re.receiveShadow=!0,re.frustumCulled=!1}}),s.rotation.y=i||n?0:Math.PI/2,a.add(s);const{Board:f,Hips:u,Spine:h,Chest:d,Head:p}=c;n&&f.parent.add(u);const _=mh(c,1,i),g=mh(c,-1,i),m=new Wt,y=new Wt,v=new Wt,x=new rn(0,0,0,"ZXY"),E=c.ShoulderR,T=c.ShoulderL,A=new Wt,R=(re,de,Pe,Me,W)=>{A.setFromEuler(x.set(Pe,Me,W)),re.quaternion.slerp(A,de)};let S=0,b=0,L=0,N=1,O=0,U=0,P=0,z=0,B=0;function k(re,de,Pe){const Me=re*4.8,W=pt(Me),Y=.022*pt(Me*2-.55);u.position.set(-.033*W,.817+Y,-.06),u.rotation.set(.055,.105*W,-.045*W),_(u,0,0,0,Me),g(u,0,0,0,Me+Math.PI),h.rotation.set(.198-.11*de,-.17*W,.03*W),d.rotation.set(-.03,.04*W,-.03),p.rotation.set(-.13-.23*de,Pe-.1*W,.08*de),T.rotation.set(-.19-.36*Math.cos(Me),.12,-.14),E.rotation.set(-.17+.052*W,-.16,.19),c.ElbowL.rotation.set(-.23,-.17,.085),c.ElbowR.rotation.set(-.29,.21,-.13),R(T,de,-.28,-.19,1.81+.22*pt(re*9)),R(c.ElbowL,de,.32,-.06,.8+.32*pt(re*9));const ge=c.HandR;f.position.set(.13,-.099,.04);for(let ye=ge;ye!==f.parent;ye=ye.parent)f.position.applyQuaternion(ye.quaternion).add(ye.position);f.rotation.set(-Math.PI/2,-.31+.054*W,.26+.05*W,"ZYX")}function Z(re,de,Pe,Me=0,W=0){const Y=pt(2.6*re),ge=pt(3.2*re),ye=de?.077+.019*Y+W*.038:.009*Y;u.position.set(-Me*.08,.868-ye,-.089-.58*ye),_(u,Me,0),g(u,Me,0),h.rotation.set((de?.24:.012)+.022*Y,.04*Y,.12*Me),d.rotation.set(.013*Y,-.058*ge,.057*Me),p.rotation.set(de?-.22:-.03,(de?.26:.42)*pt(1.34*re),-.08*Me),T.rotation.set(-.19+.09*ge,.06,(de?.19:-.25)+.04*Y),E.rotation.set(-.15-.09*ge,-.08,(de?-.21:.24)+.05*Y),c.ElbowL.rotation.set(-.12,-.17,.085),c.ElbowR.rotation.set(-.09,.21,-.08),Pe&&(E.rotation.set(-.41,.2,-1.62+.21*ge),c.ElbowR.rotation.set(.67,.1,-.72+.35*pt(re*6.4)))}function J({time:re=0,dt:de=0,edge:Pe=0,tuck:Me=0,airborne:W=0,descent:Y=0,landing:ge=0,charge:ye=0,sit:Se=0,compression:Be=0,turn:Ye=0,speed:I=0,fall:ie=0,side:K=1,idle:j=!1}){const ee=re,ae=_r(ie,0,.8),he=pt(Math.PI*ie),le=j?0:_r(I,0,16);N=Tt.damp(N,j?1:0,7,de),U=j?U+de:0;const Ve=U%10.8;O=j?_r(Ve,2.4,3.35)*(1-_r(Ve,4.32,5.08)):Math.max(0,O-de*2.7);const Ie=K>0;S=Tt.damp(S,Pe,11,de),b=Tt.damp(b,Mo(Be,-1,1),23,de),L=Tt.damp(L,b,11,de);const C=is(Pe,0,ae),M=Ya(C),V=is(S,0,ae),q=C-V,oe=pt(ee*2.7+.3)+.27*pt(ee*4.85),te=is(Pe*.595,K*(Ie?1.473:1.55),ae)+K*.09*pt(ie*5*Math.PI)*he;f.rotation.set(te,-K*ae*.55,0,"YXZ"),f.position.y=.097*Ya(pt(te))+ae*.066;const Le=e||j||ie?0:le,ve=Mo(Ya(Ye)*I/13,0,1),Re=Le*(.52*pt(ee*3.13)+.29*pt(ee*4.51+.7)+.19*pt(ee*6.8));z=Tt.damp(z,ye,ye?16:26,de),ye=z*(1-ae);const Ce=pt(Math.PI*ge)*.74+ge*.38,pe=Mo(.52*b+.54*ve+.19*Re+.62*Ce,-.54,1.45);P=Tt.damp(P,Le*pe,15,de);const we=Mo(.24+le*.45+.28*M+P+.045*oe+.29*he,0,2.1),Q=Me*pt(Math.PI*Y),me=is(.112*we+.177*ye,.032+.265*Me+.044*Q,W);B=Tt.damp(B,me,W?24:19,de);const fe=Le*((.04*b+.024*Re-.045*ve-.048*ge)*(1-W)-(.1-.077*Y)*Me),Ue=N*(.022*pt(ee*1.14)-.026*O);u.position.set(.03+.045*le-.042*M+Ue+fe,.866-B,is(-.099-.64*B-.078*C+.072*Me,Ie?-.075:-.022,ae)),u.rotation.set(-.087*C,.195+.033*le-.174*V+.125*Me,-.024*le+.082*Le*Ye+(.16-.22*Y)*Me-.07*ge,"ZXY"),u.position.y-=Se*.655,u.position.z-=Se*.525,R(u,ae,0,.027,-.04);const F=Le*(.37*P+.28*ye+.95*Me);_(u,C,le,F+.29*Ye),g(u,C,le,F-.29*Ye),h.rotation.set(.064*le-.054*V-.045*L,.199-.026*V,-.061-.05*le+.178*ae+Ue*.48,"ZXY"),d.rotation.set(-.028*V-.031*le+.035*oe+.12*ae,.27-.116*C-.42*q+.032*pt(ee*1.8),-.061*le+.024*L,"ZXY"),h.rotateX(.275*ye+.25*Se+.33*Me+.128*Q+.11*P),d.rotateZ(-.14*ye-.18*Me-.07*P),d.rotateY(-.33*Me+.12*Ye),R(h,ae,Ie?.035:-.064,.06,-.035),R(d,ae,Ie?.093:-.039,.015,.03),m.copy(u.quaternion).multiply(h.quaternion).multiply(d.quaternion),y.copy(m).invert(),v.setFromEuler(x.set(-.41*V+.083*ae,1.393-.295*C+(j?.14:.042)*pt(ee*1.55),-.069-.07*le-.04*b+.153*ae)),ae&&v.slerp(A.setFromEuler(x.set(Ie?-.13:.31,Ie?.833:.52,.14)),ae),p.quaternion.copy(y).multiply(v);const ce=.34*W+.121*le+.253*M+.52*he+.32*ae+.19*Ce,_e=.037*pt(ee*2.9)+.056*L+q*.41;if(T.rotation.set(.087-.23*C+.27*ae,.091+.51*C,ce+.29+C*.155+_e,"ZXY"),E.rotation.set(.445+.071*V-.47*ae,.353+.212*le,-.014-ce+.135*V+_e,"ZXY"),c.ElbowL.rotation.set(-.11-.139*le-.27*C+.21*ae,-.298,-.021+q*.2),c.ElbowR.rotation.set(-.211+.19*le-.225*C,.015-.16*C,-.201-.081*V),c.HandL.rotation.set(.015-_e,.152,.113),c.HandR.rotation.set(.063+_e,-.162,-.115),N>.001&&(R(T,N,.23+.06*pt(ee*1.41),.21,-.31+.054*oe),R(E,N,.56,.27,.24-.043*oe),R(c.ElbowL,N,.12,.19,.09),R(c.ElbowR,N,.082,-.11,-.11),O>.001)){const Ee=pt(10*ee)*O;R(E,O,-.08,0,-1.744+.02*Ee),R(c.ElbowR,_r(O,.015,.68),.81,0,-1.99),R(c.HandR,O,.16,.08,-.5-.02*Ee),p.rotateX(.087*O)}if(ye&&(R(T,ye,.24,.14,-.12),R(E,ye,.34,.57,-.2)),Me&&(R(E,Me,-.07+.4*Q,.19,.04+.15*Y),R(c.ElbowR,Me,-.34+.42*Q,.13,.09),R(T,Me,.12,.36,.74+.21*Q),R(c.ElbowL,Me,-.44,-.34,-.16)),Se&&(R(T,Se,.93,-.35,-.3),R(E,Se,.92,.35,.3),R(c.ElbowL,Se,-.28,0,0),R(c.ElbowR,Se,-.28,0,0)),ie>0){const Ee=_r(ie,.18,.64),ue=Ie?.12:.67;R(E,Ee,ue,Ie?-.184:-.14,-.78),R(T,Ee,ue,Ie?-.136:.033,.52),R(c.ElbowR,Ee,Ie?.27:.65,.019,-.95),R(c.ElbowL,Ee,Ie?.42:.5,.019,.61)}}i||J({idle:!0});const ne=await Promise.all(l);return{root:a,asset:r,pose:J,skiPose:Z,walk:k,setLite:re=>ne.forEach(de=>de(re))}}const{abs:Po,sin:Lo,max:gh,min:zf,floor:So}=Math,ja=118,Ka=43;function kf(i,e){const t=e-i.d;return i.x+t*i.drift+i.amp*Lo(i.phase+i.freq*t)}function Pl(i,e,t,n,r){const s=[],{wind:o}=Xo(r);for(let a=gh(0,So(t/ja)-1);a<=So(n/ja)+1;a++){const c=a===0?0:bn(4027,a,r)()-.5;for(let l=So(i/Ka)-2;l<=So(e/Ka)+2;l++){const f=bn(l,a,r^1171011194),u=a===0?53:(a+.5)*ja+26*(f()-.5),h=zf(1,gh(0,(u-1190)/630)),d=h*h*(3-2*h),p=f();if(a===0?l!==0||p>.54:p>.27+.66*d)continue;const _=a===0?(f()-.5)*2.5:(l+c)*Ka+(f()-.5)*15;if(Po(_-(i+e)*.5)>(e-i)*.5+37||u<t-64||u>n+64)continue;const g=u>1e3&&p<.13,m=a===0?24:g?54:37+14*f(),y=p<(a===0?.54:.27+.13*d),v={x:_,d:u,half:m,marked:y,skis:f()<.38,phase:f()*Math.PI*2,drift:(f()-.5)*(a===0?.08:.34),amp:a===0?2.7:2.6+1.6*f(),freq:.061+.023*f(),width:(g?5.9:1.9)+d*(1.9+1.6*f()),basin:d*(10+f()*8),centre:(f()-.5)*m,extent:15+f()*13},x=Ch(Math.round((u-41)/(mt/2)),o);a>0&&y&&Math.abs(x+9-u)<m+12&&(v.phase=(v.phase<Math.PI?0:Math.PI)-(x+9-u)*v.freq),s.push(v)}}return s}function Hf(i,e,t){for(const n of i){const r=t-n.d,s=Po(r)-n.half;if(s>12||Po(e-n.x)>37)continue;const o=Po(e-kf(n,t));if(o>23)continue;const a=(n.width+.52+.44*Lo(.26*r+n.phase))*zf(1,(12-s)/7);if(o<a)return!0;if(n.basin>0){const c=(r-n.centre)/n.extent,l=o/n.basin;if(l*l+c*c<1+.12*Lo(e*.52+t*.23)+.09*Lo(t*.72))return!0}}return!1}const Ll=270,{sin:Io,cos:us,abs:Ut,min:Jc,max:Yn,exp:Ar,hypot:rs}=Math,Ke=(i,e,t)=>Jc(t,Yn(e,i)),_n=(i,e,t)=>i+(e-i)*t,Mn=(i,e,t,n)=>_n(i,e,1-Ar(-t*n));function Y1(i){const e=Ke((i-40)/1060,0,1),t=e*e*(3-2*e);return t*(1.3-.3*t)}function _h(i,e,t,n,r,s=.35,o=0,a){return{x:e,d:t,y:Nt(e,t,i,a),h:n,kind:r,w:s,lean:o,r:.288+.022*n}}const j1=[[-6.6,4.7,8.35,0],[6.8,5.9,8.8,2],[-3.35,9.7,4.5,2],[4.1,13.8,5.65,0],[-8.7,13.2,9.1,3],[9.4,16.3,9,1],[-5.7,20.6,7.4,0],[3.1,24.2,3.8,2],[13,7.5,11.1,0],[-13.5,8,10.6,2],[10.5,26,8.3,0],[-10,28,8.2,2],[-7.2,32,5.6,1],[6.66,35,6.6,3],[-7.4,43,5.1,0],[7.4,51,7.5,2],[.05,108,6.15,0]],Et=6;function K1(i,e,t,n,r){const s=Dh(i*Et,e*Et,t,n,200),o=Pl((i-27)*Et,(i+27)*Et,(e-10)*Et,(e+32)*Et,t),a=[];if(e*Et<=120){const c=bn(17,92,t);for(const[l,f,u,h]of j1){const d=f<90?Math.sign(l)*(c()*1.8-.45):0,p=f+(c()-.5)*Math.min(4,f*.4),_=u*(.84+.32*c());Ut(l+d-i*Et)<154&&p>=e*Et-24&&a.push(_h(t,l+d,p,_,h))}}for(let c=e-10;c<=e+31;c++){const l=bn(9217,c,t)()-.5,f=o.filter(h=>Ut(h.d-(c+.5)*Et)<=h.half+12+Et*.5),u=s.filter(h=>Ut(h.d-(c+.5)*Et)<18);for(let h=i-26;h<=i+26;h++){const d=bn(h,c,t),p=(h+l+.13+.74*d())*Et,_=(c+.13+.74*d())*Et,g=br(_),m=_%(2*mt)-Ll;if(g>-27&&g<13||m>-17&&m<9||_<39&&Ut(p)<14||_<98&&Ut(p)<6||_<112&&Ut(p)<3)continue;const y=1-Ar(-Yn(0,_-50)/650),v=.52+.26*Io(p*.164+_*.109)+.22*us(.082*_-.13*p),x=_<85&&Ut(p)>14?.37:0;if(d()>.135+.25*v+.405*y+x||_>90&&Hf(f,p,_)||Pr(n,p,_,7)||Rl(r,p,_)||u.some(A=>Ut(A.x-p)<A.rx+2.6&&_>A.d-12&&_<A.d+8))continue;const E=1-Ar(-Yn(0,_-95)/510),T=(1.6+d()**.87*(5.95+3.46*v))*(1+.79*E);a.push(_h(t,p,_,T,Math.floor(d()*4),(.273+.13*d())*(1-.23*E),.105*(d()-.5),n))}}return a}function vh(i=0){return{seed:i,x:0,d:0,metres:0,speed:6,edge:0,heading:0,travel:0,depth:.7,air:0,flight:0,vy:0,planar:0,landing:0,ice:0,charge:0,chord:!1,holding:!1,launch:0,release:null,route:null,nextGate:ec,onTrail:!1,overflight:"",badge:"",badgeUntil:0,kicker:null,siteRow:-1,compression:0,fall:0,side:1,idle:!1,age:0,impact:0,turnRate:0,uphill:0,warning:0,blocked:0,reason:"",joined:!1}}function xi(i,e,t=!1){i.release=null,e?!i.flight&&!i.fall&&!i.joined&&!i.onTrail&&!i.uphill&&(i.holding=!0):(i.holding&&!t&&!i.flight&&!i.onTrail&&(i.launch=4.16+2.94*i.charge),i.holding=!1,i.charge=0,t&&(i.launch=0))}function $1(i,e,t,n,r=!1){return r?xi(i,!1,!0):e&&!i.chord?xi(i,!0):!e&&i.chord?(xi(i,!1),t&&i.launch&&(i.release={side:t,until:n+85,pop:i.launch},i.launch=0)):i.release&&(t!==i.release.side||n>i.release.until)&&(!t&&n<=i.release.until&&(i.launch=i.release.pop),i.release=null),i.chord=e,e?0:t}function Fs(i,e,t){xi(i,!1,!0),i.overflight="",i.side=e,i.reason=t,i.impact=i.speed,i.flight=0,i.fall=1e-4,i.speed*=.46}function Z1(i,e,t,n){if(i.joined)return;if(i.age+=e,i.fall){i.vy-=9.81*e,i.air=Yn(0,i.air+i.vy*e),i.fall=Jc(1,i.fall+e/1.26),i.speed*=Ar(-5.3*e),i.x+=i.side*i.speed*.82*e,i.d+=i.speed*e*.36,i.heading+=i.side*e*2.65*Ar(-i.fall*3.4),i.edge=Mn(i.edge,0,9,e);return}Kf(i),zx(i);const{x:r,d:s,speed:o,travel:a,seed:c,route:l}=i;i.onTrail=tc(l,r,s)<=0,(i.onTrail||i.flight||i.uphill)&&xi(i,!1,!0),i.holding&&(i.charge=Jc(1,i.charge+e/.78)),i.landing=Yn(0,i.landing-3.1*e);const f=Cl(i.kicker,r,s);i.ice=i.flight||i.onTrail||Rl(i.kicker,r,s)?0:Qf(r,s,c);const u=Ke(.65+.2*Io(.21*r+.091*s)+.135*us(.18*s-.08*r),.25,1);i.depth=i.onTrail||f?.12:u*(1-.98*i.ice)*Ke((Ut(br(s))-2.8)/1.8,.15,1);const h=Io(a),d=us(a),p=f>0&&s<=i.kicker.d,_=Gi(i,r+.85*h,s+.85*d,p),g=Gi(i,r-.85*h,s-.85*d,p),m=(g-_)/1.7,y=Nt(r,s,c,l)+f,v=(_+g-2*y)*(o*o/9.81)/.72,x=i.flight?0:Ke(v*.4+i.landing*1.35,-.92,1);i.compression=Mn(i.compression,x,12,e),i.warning=Yn(0,i.warning-e),Ut(a)>=Math.PI/2&&!i.uphill&&(i.uphill=Math.sign(a),i.blocked=i.uphill,i.warning=2.6),t!==i.blocked&&(i.blocked=0),(t===i.blocked||t===i.uphill)&&(t=0),i.edge=Mn(i.edge,t,t?5.65:8,e);const E=Ut(i.edge),T=Ke(1.23-.39*i.depth+.18*i.compression,.63,1.08)*(1-.59*i.ice),A=7.6+.032*o*o+5.9*(1-E),R=t?o/A*T*i.edge:0,S=Ke((Ut(a)-1.12)/.45,0,1)*Ke((8-o)/6,0,1),b=i.uphill?Ke((2.6-i.warning-.28)*2,0,1):0,L=Math.sign(a)*(i.uphill?1.12*b:.6*S),N=o/rs(1,m);if(kx(i,N,h,d,e))i.flight=e,xi(i,!1,!0);else if(i.launch){i.planar=N;const O=.38,U=N*O,P=(Nt(r+h*U,s+d*U,c,l)-y)/O,z=-m*N;i.vy=z+i.launch+Ke(P-z,0,2.25);const B=-br(s);if(B>4&&B<28&&d>.7&&i.launch>6){const Z=8.93+(Nt(r+N*h*.89,s+.89*N*d,c,l)-y)/.89;i.vy=_n(i.vy,Z,Ke((i.launch-6)/1.1,0,1))}i.launch=0,i.flight=e}if(!f&&!i.onTrail&&!i.flight&&!i.landing&&N>7&&v<-.82){const U=Nt(r+h*1.65,s+d*1.65,c,l),P=Nt(r-h*1.65,s-d*1.65,c,l),z=(U+P-2*y)/(1.65*1.65);z<-.059&&z*N*N<-10.3&&Ut(br(s))>13&&i.ice<.2&&(i.planar=N,i.vy=N*(y-g)/.85,i.flight=e,xi(i,!1,!0))}if(i.flight){i.turnRate=0,i.x+=h*i.planar*e,i.d+=d*i.planar*e;const O=(i.vy-4.905*e)*e;if(i.vy-=9.81*e,i.air+=y+O-Gi(i,i.x,i.d),i.flight+=e,i.speed=rs(i.planar,i.vy),i.air<=0){const U=Yn(0,-i.vy-m*i.planar);i.speed=Ke((i.planar-m*i.vy)/rs(1,m),1.4,21.5),i.landing=Ke(U/4,.08,1),i.flight=i.air=i.vy=0}}else{i.turnRate=Mn(i.turnRate,R-L,t?12:17,e),i.heading=Ke(i.heading+i.turnRate*e,-1.84,1.84),i.uphill&&Ut(i.heading)<.85&&(i.uphill=0),i.travel=Mn(a,i.heading,T*(9.4-.14*o)*(1-.68*i.ice),e);const O=.012-.0074*(1-Ar(-i.metres/650)),U=Ut(i.heading-i.travel),P=9.81*m/rs(1,m)-O*o*o-.36*i.depth-.037*o*E-.19*o*U,z=i.uphill&&d<.4?1.85*o:0,B=1.72*i.charge*Yn(0,d);i.speed=Ke(o+e*(P+B-z),1.4,21.5+1.5*i.charge);const k=i.speed*e/rs(1,m);i.x+=Io(i.travel)*k,i.d+=us(i.travel)*k}if(us(i.travel)>0&&(i.metres+=i.speed*e),l){if(i.onTrail=tc(l,i.x,i.d)<=0,i.onTrail&&i.d>=l.d+ht&&s<l.d+ht){i.joined=!0,i.reason="pass",i.speed=i.edge=i.turnRate=0;return}if(i.onTrail)return}for(const O of n){const U=O.d-i.d;if(Ut(U)>.92)continue;const P=O.x-i.x,z=P*h+U*d,B=P*d-U*h,k=Yn(0,Ut(z)-.34);if(k*k+B*B<O.r*O.r){if(i.air>0&&Nt(i.x,i.d,c,l)+i.air>O.y+O.h+.07)continue;Fs(i,B>0?-1:1,"tree");return}}}const qn=384,Do=96,ss=qn/Do;function J1(i){const e=new Uint8Array(qn*qn*4),t=new jo(e,qn,qn);t.minFilter=t.magFilter=Gt;const n=new D;i.oldTracks={value:t},i.trackRegion={value:n};let r;return(s,o,a)=>{const c=12*Math.floor(s/12)-42,l=12*Math.floor(o/12)-42;if(c===n.x&&l===n.y&&r===a)return;r=a,n.set(c,l,0);const f=Pl(c,c+Do,l,l+Do,a);for(const u of f){if(!u.marked)continue;const h=Math.max(0,Math.floor((u.d-u.half-l)*ss)),d=Math.min(qn,Math.ceil((u.d+u.half-l)*ss));for(let p=h;p<d;p++){const _=l+(p+.5)/ss,g=_-u.d,m=Math.min(u.half-Math.abs(g),Math.abs(br(_))-3.9,Math.abs(_%(2*mt)-Ll)-6);if(m<=0)continue;const y=kf(u,_),v=Math.floor((y-c)*ss);if(v<-6||v>=qn+6)continue;n.z||(e.fill(0),n.z=1/Do);const x=u.phase+u.freq*g,E=u.drift+u.amp*u.freq*Math.cos(x),T=1/Math.hypot(1,E),A=Ke(m/7,0,1)*(.87+.13*Math.cos(g*.28+u.phase));for(let R=Math.max(0,v-6);R<=Math.min(qn-1,v+6);R++){const S=(c+(R+.5)/ss-y)*T,b=4*(p*qn+R);e[b+1]&&Math.abs(e[b]-128)<Math.abs(S)*88||(e[b]=Ke(Math.round(128+S*88),0,255),e[b+1]=Math.round(255*A*Ke((1.05-Math.abs(S))*3,0,1)),e[b+2]=u.skis?255:0,e[b+3]=Math.round(128+116*Math.sin(x)))}}}n.z&&(t.needsUpdate=!0)}}const Q1=`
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
`,$a=new D(-.86,.68,.32).normalize();function ey(i){i.add(new Fm(13953023,13885690,1.66));const e=new Af(16772819,2.52),t=36,n=matchMedia("(pointer:coarse)").matches?1024:1536;e.castShadow=!0,e.shadow.mapSize.set(n,n),Object.assign(e.shadow.camera,{left:-t/2,right:t/2,bottom:-t/2,top:t/2,near:.5,far:87}),e.shadow.bias=-17e-5,e.shadow.normalBias=.021,e.shadow.camera.updateProjectionMatrix(),i.add(e,e.target);const r=new D().crossVectors($a,new D(0,1,0)).normalize(),s=new D().crossVectors(r,$a);return(o,a,c)=>{e.intensity=(2.52-.26*a)*(1-.32*c.x+.2*c.y);const l=e.target.position.copy(o);l.z-=8,l.y-=8*Wi;for(const f of[r,s]){const u=l.dot(f)*n/t;l.addScaledVector(f,(Math.round(u)-u)*t/n)}e.position.copy(l).addScaledVector($a,44)}}function ty(i){const e=document.createElement("canvas"),t=e.getContext("2d"),n=2048,r=512;e.width=n,e.height=r;let s=4414;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=i.width/4;t.fillStyle="#36547a",t.fillRect(0,231,n,r);for(let l=0;l<6;l++)for(let f=0;f<82;f++){const u=n*(f+o())/82,h=Math.cos(10*Math.PI*u/n+.5*l),d=136+o()*111+22*h,p=d*(.237+o()*.125),_=275+l*86-d+o()*43+l*7*Math.sin(u*6*Math.PI/n+l),g=a*Math.floor(o()*4);t.globalAlpha=.9+o()*.1;for(const m of[u-p*.5,u-p*.5-n,u-p*.5+n])m<n&&m+p>0&&t.drawImage(i,g+2,0,a-4,i.height,m,_,p,d)}const c=new Zo(e);return c.wrapS=Dn,c.premultiplyAlpha=!0,c}function ny(i){return .38*i+.62*.42*Math.atan(i/.42)}function iy(i,e,t){e.wrapS=Xi;const n={value:new et},r={value:ty(t.image)},s={value:0},o={value:new D},a=new sn({uniforms:{photo:{value:e},canopy:r,valley:n,turn:s,weather:o},vertexShader:`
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
    `,depthWrite:!1}),c=new ft(new Ki(2,2),a);return c.frustumCulled=!1,c.renderOrder=10,i.add(c),{valley:n,canopy:r,weather:o,update(l,f,u){s.value=u-ny(u),n.value.set(f,.3*l.x,-l.z*.0015,l.y-Wi*l.z)}}}function ry(){const i=[],e=[],t=[],n=[];for(let o=-64;o<=64;o++){const a=Math.max(0,Math.ceil((Math.abs(o)-16)/8)),c=.25*2**a;n.push({offset:(o-Math.sign(o)*8*a)*c,step:c})}const r=n.length;for(let o=0;o<r;o++)for(let a=0;a<r;a++)if(i.push(n[a].offset,0,-n[o].offset),e.push(n[a].step,n[o].step),a<r-1&&o<r-1){const c=a+r*o,l=c+r;t.push(c,c+1,l,l,c+1,l+1)}const s=new Mt;return s.setAttribute("position",new rt(i,3)),s.setAttribute("spacing",new rt(e,2)),s.setIndex(t),s}function sy(){const i=document.createElement("canvas"),e=i.getContext("2d");i.width=i.height=768;let t=2178;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(o,a,c,l,f){e.beginPath(),e.moveTo(o,a);for(let u=0;u<l;u++){const h=n()*32+3;c+=(n()-.5)*.81,o+=Math.cos(c)*h,a+=Math.sin(c)*h,e.lineTo(o,a)}e.lineWidth=f,e.strokeStyle="white",e.stroke()}for(let o=0;o<19;o++){const a=n()*768,c=n()*768;for(let l=0;l<4;l++)r(a,c,n()*6.28,3+n()*12,.4+n()*1.14)}for(let o=0;o<980;o++)r(n()*768,n()*768,1.39+n()*.28,n()*3,.27);const s=new Zo(i);return s.wrapS=s.wrapT=Xi,s}function oy(i,e,t,n,r){e.wrapS=e.wrapT=Dn,e.anisotropy=1,t.anisotropy=2,t.wrapS=t.wrapT=Xi;const s=pl.clone(Te.lights),o=J1(s),a=Ph(s);s.frostMap={value:sy()},s.skyMap={value:n},s.valley=r.valley,s.weather=r.weather,s.holes={value:new Float32Array(32)},s.holeCount={value:0},s.canopy=r.canopy,s.grain={value:e},s.fluff={value:t},s.at={value:new be},s.skis={value:new et},s.glade={value:new et},s.player={value:new et};const c=new sn({lights:!0,uniforms:s,vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform vec2 at;
      attribute vec2 spacing;
      varying vec3 vSurface, vNormalSnow;
${Lh}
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
      ${Ah}
      ${Q1}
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
        float cycle=floor(-uv.y/${mt/2}.);
        float along=-uv.y-cycle*${mt/2}.-116.-13.*sin(1.63*cycle+uIceField.x);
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
        float q=abs(mod(-uv.y,${mt}.)-${mt/2}.);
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
          if(z> -24. && z<${ht+46}.){
            float across=uv.x-trailX(z);
            float edge=roadEdge(vec2(uv.x,-uv.y))+.25*drift.r;
            float t=(1.-smoothstep(-.3,1.6,edge))*(1.-smoothstep(${ht+20}.,${ht+46}.,z));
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
        if(skis.w>0.){
          float back=skis.y+uv.y;
          float lateral=abs(uv.x-skis.x+skis.z*back);
          float distanceToSki=abs(lateral-.18);
          float trace=smoothstep(.04,.62,back)*(1.-smoothstep(8.,16.,back))*skis.w;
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
    `}),l=new ft(ry(),c);return l.frustumCulled=!1,l.receiveShadow=!0,l.renderOrder=-5,i.add(l),(f,u,h,d,p,_,g)=>{a(d,p);const m=g?.walker;s.glade.value.set(g?.x||0,g?-g.d-10:1e3,m?.x??1e6,m?-m.d:-1e6);let y=0;for(const v of _)if(!(v.h||Math.abs(v.x-f.x)>43||v.d+f.z>66||v.d+f.z<-8)&&(s.holes.value.set([v.x,-v.d,1/v.rx,1/v.rz],y*4),++y===8))break;s.holeCount.value=y,o(f.x,-f.z,d),h?.kind==="skier"?s.skis.value.set(h.x,h.d,h.dx,Math.min(1,h.age*2,(h.end-h.d)*.33)):s.skis.value.w=0,s.at.value.set(f.x,-f.z),s.player.value.set(f.x,f.y,u,f.z)}}function ay(i,e){let t=501;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=[],s=[],o=[];function a(d,p,_,g,m=!1){const y=r.length/3,v=p.clone().sub(d).normalize(),x=new D(v.y,-v.x,0).normalize(),E=x.clone().cross(v);for(const[T,A]of[[d,_],[p,g]])for(let R=0;R<4;R++){const S=R*Math.PI*.5,b=T.clone().addScaledVector(x,Math.cos(S)*A).addScaledVector(E,Math.sin(S)*A);r.push(b.x,b.y,b.z),m?s.push(.79,.88,1):s.push(.108,.076,.067)}for(let T=0;T<4;T++){const A=y+T,R=y+(T+1)%4;o.push(A,R,A+4,R,R+4,A+4)}}for(let d=0;d<11;d++){const p=2.4*d,_=.49+.61*n(),g=.29+n()*.54,m=new D(.13*Math.cos(p),-.13,.13*Math.sin(p)),y=new D(g*Math.cos(p)*.5,_*.54,g*Math.sin(p)*.5);a(m,y,.026,.014);for(let v=-1;v<2;v++){const x=p+v*.51,E=new D(g*Math.cos(x),_*(1-.23*n()),g*Math.sin(x));a(y,E,.015,.003);const T=y.clone().lerp(E,.58),A=T.clone().add(new D(.13*Math.cos(x+1.6),.21*n(),.13*Math.sin(x+1.6)));if(a(T,A,.008,.001),n()>.26){const R=y.clone().lerp(T,.3);R.y+=.023,a(R,T,.037+.019*n(),.019,!0),a(y,R,.016,.043,!0)}}}const c=new Mt;c.setAttribute("position",new rt(r,3)),c.setAttribute("color",new rt(s,3)),c.setIndex(o),c.computeVertexNormals();const l=new Mf({vertexColors:!0,side:Vt});l.onBeforeCompile=d=>{d.uniforms.observer={value:e},d.vertexShader=`uniform vec4 observer;
`+d.vertexShader.replace("#include <begin_vertex>",`
      vec3 deltaBush=instanceMatrix[3].xyz-vec3(observer.x,0.,observer.y);
      float distBush=length(deltaBush.xz);
      float guard=smoothstep(-1.,1.,dot(deltaBush.xz,observer.zw));
      float emerge=(1.-smoothstep(16.,24.,distBush))*max(guard,smoothstep(2.,5.,distBush));
      vec3 transformed=position*emerge;
    `)};const f=new Ko(c,l,64);f.frustumCulled=!1,f.receiveShadow=!0,i.add(f);const u=new Xe,h=new D;return(d,p,_,g,m)=>{const y=Pl(p-34,p+34,_-34,_+34,g);let v=0;for(const x of d){if(x.d<100||Math.abs(x.x-p)>31||Math.abs(x.d-_)>31)continue;const E=Ke((x.d-100)/730,0,1);if(x.w*837%1>.78*E)continue;const T=x.h*7,A=x.x+Math.cos(T)*1.76,R=x.d+Math.sin(T)*1.76;if(Hf(y,A,R))continue;const S=(.57+.56*E)*(.69+.5*(x.h%1));if(u.makeRotationY(x.x).scale(h.set(S*1.22,S,S)),f.setMatrixAt(v++,u.setPosition(A,Nt(A,R,g,m),-R)),v===f.instanceMatrix.count)break}f.count=v,f.instanceMatrix.needsUpdate=!0}}function cy(i,e){const t=new Rf,n=[],r=[],s=[],o=[];function a(u,h,d,p,_,g){const m=n.length/3;for(const y of[u,h,d,p])n.push(...y),o.push(g);r.push(..._),s.push(m,m+1,m+2,m,m+2,m+3)}if(i==="crown"){const h=(d,p)=>[d-.5,p-.027,.063*(1-(d*2-1)**2)*(1-p)];for(let d=0;d<6;++d){const p=d/6,_=(d+1)/6;a(h(p,0),h(_,0),h(_,1),h(p,1),[p,0,_,0,_,1,p,1],1)}}else if(i==="base"){let h=function(d,p){const[_,g]=u[p],m=d*Math.PI/6,y=_*(1+.09*Math.sin(5*m));return[Math.cos(m)*y,g*(1+.08*Math.cos(3*m)),Math.sin(m)*y]};var c=h;const u=[[0,.006],[.092,.023],[.166,.013],[.363,-.004]];for(let d=0;d<12;d++)for(let p=0;p<3;p++)a(h(d,p),h(d+1,p),h(d+1,p+1),h(d,p+1),[0,p,0,p,0,p+1,0,p+1],.72-.23*Math.cos((d+.5)*Math.PI/6))}else if(i==="shade")for(let u=0;u<6;u++){const h=u/6,d=(u+1)/6;a([-.5,h,0],[.5,h,0],[.5,d,0],[-.5,d,0],[0,h,1,h,1,d,0,d],1)}else if(i==="bark"){let u=function(h,d){const p=h*Math.PI*.2,_=(.047+.004*Math.cos(p*3))*(1-2.4*d);return[_*Math.cos(p),d,_*Math.sin(p)-.012-.25*d]};var l=u;for(let h=0;h<10;h++){const d=h/10,p=(h+1)/10;a(u(h,-.02),u(h+1,-.02),u(h+1,.31),u(h,.31),[d,0,p,0,p,1,d,1],.71-.19*Math.cos((h+.5)*Math.PI*.2))}}else{let h=function(){return u=Math.imul(u,1664525)+1013904223|0,(u>>>0)/4294967296};var f=h;let u=341+e*17;const d=[48,29,53,30][e];for(let p=0;p<d;p++){const _=p*2.39996+.87*h(),g=.136+.784*(p+h())/d,m=(1-g*.82)*(.391+h()*.238),y=Math.sign(Math.cos(_))*(.36+.64*Math.abs(Math.cos(_)))*m,v=Math.sin(_)*m*.92,x=e===2&&h()<.72?0:(e%2?1:0)+(h()>.5?2:0),E=.866-.15*y/m+.06*h(),T=.5*(x%2),A=.5*Math.floor(x/2),R=(S,b)=>[y*S,g+m*(.243*(b-.61)+.039*S*(1-S)),v*S+m*(b-.5)*.124];for(let S=0;S<2;S++){const b=S*.5,L=b+.5,N=T+b*.49+.005,O=T+L*.49+.005,U=A+.005,P=A+.495;a(R(b,0),R(L,0),R(L,1),R(b,1),[N,U,O,U,O,P,N,P],E)}}}return t.setAttribute("position",new rt(n,3)),t.setAttribute("uv",new rt(r,2)),t.setAttribute("lum",new rt(o,1)),t.setIndex(s),t.instanceCount=0,t}function xh(i,e,t,n,r,s,o){const a=e==="base",c=e==="bough",l=e==="bark",f=e==="shade",u=cy(e,t),h=new Cf(new Float32Array(7*(c?200:2250)),7).setUsage(hl);u.setAttribute("plant",new ei(h,4,0)),u.setAttribute("form",new ei(h,3,4));const d=new sn({uniforms:{atlas:{value:n},observer:{value:r},weather:o},side:Vt,defines:{[e.toUpperCase()]:1,MSAA:s},transparent:f||a,depthWrite:!f&&!a,alphaToCoverage:s&&!f&&!a,vertexShader:`
      ${Lh}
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
    `}),p=new ft(u,d);if(p.frustumCulled=!1,a&&(p.renderOrder=1),e==="crown"){p.castShadow=!0,d.map=n;const g=p.customDepthMaterial=new Sf({depthPacking:qh,map:n,alphaTest:.42,side:Vt});g.onBeforeCompile=m=>{m.vertexShader=`attribute vec4 plant; attribute vec3 form;
`+m.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
          vMapUv.x=(form.y+mix(.004,.996,uv.x))*.25;`).replace("#include <begin_vertex>",`
          vec3 transformed=plant.xyz+
            vec3(position.y*form.z,position.y,0.)*plant.w+
            vec3(.348,0.,.937)*position.x*form.x*plant.w;`)}}i.add(p);const _=Ph(d.uniforms);return(g,m,y,v,x)=>{_(v,x);let E=0;for(const T of g){if(c&&(t!==T.kind||Math.abs(T.x-m)>39||Math.abs(T.d-y)>39)||(a||l)&&(Math.abs(T.x-m)>47||Math.abs(T.d-y)>47)||f&&(Math.abs(T.x-m)>104||Math.abs(T.d-y)>104))continue;const A=h.array;A[E++]=T.x,A[E++]=T.y,A[E++]=-T.d,A[E++]=T.h,A[E++]=T.w,A[E++]=T.kind,A[E++]=T.lean}h.clearUpdateRanges(),E&&(h.addUpdateRange(0,E),h.needsUpdate=!0),u.instanceCount=E/7}}function ly(i,e,t,n,r,s){e.anisotropy=t.anisotropy=2;const o=new et,a=["crown","bark","base","shade"].map(_=>xh(i,_,0,_==="crown"||_==="shade"?e:r,o,n,s));for(let _=0;_<4;_++)a.push(xh(i,"bough",_,t,o,n,s));a.push(ay(i,o));let c,l,f,u,h,d=[],p=[];return{get nearby(){return p},get trees(){return d},refresh(_,g,m,y,v){const x=Math.floor(_/Et),E=Math.floor(g/Et);if(x!==c||E!==l||m!==f||u!==y||h!==v){h=v,u=y,c=x,l=E,f=m,d=K1(x,E,m,y,v),p=d.filter(T=>Math.abs(T.x-x*Et)<14&&Math.abs(T.d-E*Et)<14);for(const T of a)T(d,x*Et,E*Et,m,y)}return p},look(_,g,m){o.set(_,-g,Math.sin(m),-Math.cos(m))}}}const Vf=i=>Math.max(0,Math.min(1,i)),Za=(i,e,t)=>i+(e-i)*t;function uy(){const e=new Uint8Array(65536),t=new Float32Array(16384);let n=92453;function r(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}for(let o=4;o<=128;o*=2){const a=Float32Array.from({length:o*o},r),c=(f,u)=>a[f%o+u%o*o],l=f=>f*f*(3-2*f);for(let f=0;f<128;f++)for(let u=0;u<128;u++){const h=u*o/128,d=f*o/128,p=Math.floor(h),_=Math.floor(d),g=l(h-p),m=l(d-_),y=u+f*128,v=Za(Za(c(p,_),c(p+1,_),g),Za(c(p,_+1),c(p+1,_+1),g),m);t[y]+=(v-.5)*Math.pow(4/o,.51),o===16&&(e[y*4+1]=255*v),o===128&&(e[y*4]=Vf(.5+.61*t[y])*255,e[y*4+2]=255*v,e[y*4+3]=255)}}const s=new jo(e,128,128);return s.wrapS=s.wrapT=Dn,s.generateMipmaps=!0,s.minFilter=Pn,s.magFilter=Gt,s.needsUpdate=!0,s}const hy=`
  #include <common>
  #include <packing>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  uniform sampler2D noiseMap;
`;function Gf(i,e,t,n,r,s){const o=pl.clone(Te.lights);o.noiseMap={value:t},o.cursor={value:0};const a=new sn({uniforms:o,lights:!0,transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform float cursor;
      ${n}
    `,fragmentShader:hy+r}),c=new ft(e,a);return c.receiveShadow=!0,c.frustumCulled=!1,c.renderOrder=s,i.add(c),o.cursor}const yh=[[-.33,0,.56,0],[-.241,.019,.98,.36],[-.186,.047,1.1,.95],[-.151,.058,1.1,1],[-.121,.045,.18,1],[-.102,.004,0,1],[-.087,.001,.03,.99],[-.052,0,.22,.97],[.037,0,.31,.94],[.086,0,.43,.95],[.099,.008,.93,1],[.132,.053,1.2,1],[.168,.061,1.1,.98],[.206,.039,.3,.95],[.245,.013,.12,.85],[.276,.005,.25,.6],[.346,0,.55,0]];function fy(i,e,t){const r=yh.length,s=7,o=.105,a=new Mt,c=new ml(new Float32Array(132*r*s),s);c.setUsage(hl),a.setAttribute("position",new ei(c,3,0)),a.setAttribute("profile",new ei(c,4,3));const l=[];for(let v=0;v<264;v++)for(let x=0;x<r-1;x++){const E=v%132*r+x,T=(v+1)%132*r+x;l.push(E,E+1,T,T,E+1,T+1)}a.setIndex(l),a.setDrawRange(0,0);const f=Gf(i,a,t,`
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
  `,2);let u,h,d,p,_;function g(){u=h=d=0,c.clearUpdateRanges(),a.setDrawRange(0,0)}function m(v,x,E,T,A,R){const S=Math.cos(E),b=-Math.sin(E),L=e(v,x),N=e(v+S*.4,x+b*.4)-L,O=e(v-S*.4,x-b*.4)-L,U=1-.24*Math.abs(T),P=.53+A*.77;let z=u*r*s;for(const[B,k,Z,J]of yh){const ne=(1-.37*Math.sign(B)*T)*P,re=Math.random()-.5,de=k*ne*(1+re*.56),Pe=B*U+Math.sign(B)*Math.max(0,Math.abs(B)-.1)*(ne-.9+re*.61)*.46,Me=Math.abs(Pe)*(Pe<0?O:N)/.4;c.array[z++]=v+S*Pe,c.array[z++]=L+Me+.015+de,c.array[z++]=-x-b*Pe,c.array[z++]=B,c.array[z++]=d,c.array[z++]=Z+re*k*2.3,c.array[z++]=J*R}c.addUpdateRange(u*r*s,r*s),p=v,_=x,u=(u+1)%132,h=Math.min(132,h+1)}function y(v){(!h||Math.hypot(v.x-p,v.d-_)>10)&&(g(),m(v.x,v.d,v.heading,v.edge,v.depth,v.flight?0:1-v.ice));let x=Math.hypot(v.x-p,v.d-_);if(x<o)return;const E=(v.x-p)*o/x,T=(v.d-_)*o/x;for(;x>=o;)d+=o,m(p+E,_+T,v.heading,v.edge,v.depth,v.flight?0:1-v.ice),x-=o;c.needsUpdate=!0,f.value=d+x;const A=(r-1)*6;a.setDrawRange((h===132?u:0)*A,(h-1)*A)}return g(),{update:y,reset:g}}function Mh(i,e,t){const r=new Rf;r.setAttribute("position",new rt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new Cf(new Float32Array(15*960),15);s.setUsage(hl);for(const[y,v]of["birth","motion","shape"].entries())r.setAttribute(v,new ei(s,4,y*4));r.setAttribute("terrain",new ei(s,3,12));const o=Gf(i,r,e,`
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
  `,3);let a,c,l,f,u,h,d;const p=Math.random;function _(){o.value=0,a=c=l=0,f=u=null,h=d=0,s.clearUpdateRanges(),r.instanceCount=0}function g(y,v,x){const T=y.w*y.h*.39/Math.hypot(v,x),A=y.x-v*T,R=y.d-x*T,S=t(A,R),b=y.y+Math.min(4.4,.34*y.h);for(let L=0;L<104;L++){const N=L<14,O=a*15;s.array.set([A+(p()-.5)*.76,b+p()*.47,-R+(p()-.5)*.57,o.value+p()*(N?.34:.24),1.35*p()-.45,-p()*(N?2.45:3.1),p()-.5,N?1.48:1.04,N?.36+.56*p():-(.022+.121*p()**3),p()*6.28,p()*3,N?.24+.26*p():.74+p()*.26,-11,S,0],O),a=(a+1)%960}r.instanceCount=Math.min(960,r.instanceCount+104),s.addUpdateRange(0,960*15),s.needsUpdate=!0}function m(y,v){if(o.value+=y,v.idle)return;const x=v.x-(f??v.x),E=v.d-(u??v.d);f=v.x,u=v.d;const T=Math.abs(v.edge),A=Vf(v.speed/18),R=(.24+.76*T)*(.5+.5*A)*(.63+.62*v.depth),S=v.fall>0&&h===0,b=v.fall>.5&&h===1,L=v.landing>.23&&!d;if(d=v.landing||0,v.flight)return;L&&(c+=17*v.landing,l+=98*v.landing);const N=S||b,O=Math.hypot(x,E)*(1-v.fall)*(1-(v.ice||0)*.96);if(O>10||(c+=O*(4.5+6.3*R),l+=O*(25+40*R),N&&(c+=S?22:14,l+=S?150:95,h++),c<1&&l<1))return;const U=Math.sin(v.heading),P=Math.cos(v.heading),z=t(v.x,v.d),B=t(v.x+1,v.d)-z,k=t(v.x,v.d+1)-z,Z=a;function J(ne){const re=N||L?0:p(),de=p()*2<1+(N?0:.83*v.edge)?-1:1,Pe=!N&&!L,Me=(Pe&&ne?.46:b?-.41:.13)+p()*.49,W=de*((Pe?.137:.06)+p()*.073)+(b?.67*v.side:0),Y=-U*Me+P*W-x*re,ge=-P*Me-U*W-E*re,ye=N?b?5:8:L?4:1.05+6.75*R,Se=de*ye*(.31+p()*(ne?.7:1.04)),Be=N?7*(p()-.3):v.speed*(.2+p()*.33),Ye=(N?b?3.5:5.3:L?4:1.08+5.2*R)*(.36+.78*p())*(ne?.78:1),I=U*Be+P*Se,ie=P*Be-U*Se;let K=a*15;const j=s.array;j[K++]=v.x+Y,j[K++]=z+B*Y+k*ge+.044,j[K++]=-v.d-ge,j[K++]=o.value-y*re,j[K++]=I,j[K++]=Ye+B*I+k*ie,j[K++]=-ie,j[K++]=ne?.51+.45*p():.28+.49*p(),j[K++]=ne?(.48+.69*R+.23*N)*(.69+.7*p()):-(.008+.03*p()**3),j[K++]=p()*6.28,j[K++]=de*(1.7+3*p()),j[K++]=ne?.49+.34*p():.65+.35*p(),j[K++]=Ye,j[K++]=B,j[K++]=-k,a=(a+1)%960,r.instanceCount=Math.min(960,r.instanceCount+1)}for(;c>=1;)J(!0),c--;for(;l>=1;)J(!1),l--;a>Z?s.addUpdateRange(Z*15,(a-Z)*15):(s.addUpdateRange(Z*15,(960-Z)*15),a&&s.addUpdateRange(0,a*15)),s.needsUpdate=!0}return _(),{update:m,reset:_,shed:g}}function dy(i,e){const t=uy(),n=fy(i,e,t),r=Mh(i,t,e),s=Mh(i,t,e);let o=!1,a=0;return{reset(){a=0,n.reset(),r.reset(),s.reset()},update(c,l,f,u){if(!l.fall&&l.age>=a){const h=Math.sin(l.travel),d=Math.cos(l.travel);for(const p of u){const _=p.x-l.x,g=p.d-l.d,m=Math.abs(_*d-g*h),y=_*h+g*d;if(!(p.h<4||y<5.4||y>Math.min(11,l.speed*.66+3)||m<1||m>3.9)){r.shed(p,_,g),a=l.age+2.8+Math.random()*1.8;break}}}f?.kind==="skier"?(s.update(c,{...f,speed:(l.impact||l.speed)*.8,heading:Math.atan(f.dx),edge:f.dx,depth:.43,fall:0}),o=!0):o&&(s.reset(),o=!1),!l.idle&&!l.fall&&n.update(l),r.update(c,l)}}}const{abs:di,cos:Il,sin:Os,hypot:Wf}=Math,Qc=[{x:0,d:0,turn:.24,size:1.04,coat:16728369},{x:1.15,d:.91,turn:-1.24,size:.95,coat:1820074,board:!0},{x:2.29,d:1.13,turn:-.83,size:1.01,coat:16760862},{x:4.29,d:-.72,turn:-1.83,size:.92,coat:12770047,board:!0},{x:3.34,d:.44,turn:-1.31,size:.98,coat:2319048}],py=["Сюда!","Сбор группы здесь!"],Sh={skier:"Лыжня на втором этаже!",cat:"Ратрак? Брал и выше!",group:"Сбор группы? Я пролётом!"};function Ja(i,e,t,n,r,s){return!i.flight||i.air+Nt(i.x,i.d,i.seed,i.route)-Nt(t,n,i.seed,i.route)<r?!1:(i.d>=n&&i.d-n<.24&&di(i.x-t)<s&&(i.overflight=e),!0)}function my(i,e,t,n){const r=t-i.d,s=t-r*.78,o=i.x+Ke(7*Os(i.travel),-3,3);for(const a of[0,.9,-.9,1.8,-1.8,3,-3,4,-4])for(const c of[.126,.15,.097,.18,.21,.08])for(const l of[n,-n]){const f=l*c,u=o+a;let h=t+29;for(const d of e)if(!(d.d<s-1.6||d.d>h+2)&&(di(d.x-u-f*(d.d-t))<1.17&&(h=d.d-1.6),h<t+5))break;if(h>=t+5)return{kind:"skier",d:s,x:u+(s-t)*f,dx:f,end:h,age:0}}}function bh(i,e,t,n){const r=e-i.x,s=t-i.d,o=Os(i.travel),a=Il(i.travel),c=Math.max(0,di(r*o+s*a)-.38),l=r*a-s*o;return c*c+l*l<n*n}const Eh=i=>2.15+1.65*Ke((i-12)/9.5,0,1);function gy(i,e,t,n){const r=Ke(i.speed*Il(i.travel),6,21),s=i.x+Ke(7*Os(i.travel),-3,3),o=t==="hare",a=o?1.15:r*.55,c=o?r*.82+5.6:9.5,l=o?.84:c/(r-a),f=o?2.45:l+1;for(const u of[n,-n]){const h=u*(o?5.8:a*.35);for(const d of[0,1.8,-1.8,3.8,-3.8]){const p=s-h*l+(o?0:u*1.59),_=i.d+c+d;if(e.every(m=>{if(m.d<_-1||m.d>_+f*a+1)return!0;const y=Ke(((m.x-p)*h+(m.d-_)*a)/(h*h+a*a),0,f);return Wf(m.x-p-y*h,m.d-_-y*a)>(o?.65:1.04)}))return{kind:t,x:p,d:_,vx:h,vd:a,age:0,duration:f}}}}function _y(i=()=>{}){let e,t,n,r,s;function o(u){e=u,t=0,r=null,s=-1,n=null}function a(u,h){const d=Math.floor(t/3),p=t%3,_=d*mt,g=Math.imul(e+t,2654435761)>>>30&1?1:-1,m=_+(p===0?74:p===1?mt/2:Ll),y=m-u.d;if(!(y>(p===0?54:p===1?70:60))&&(t++,!(y<12||Pr(u.route,u.x,m,44))))if(p===1){const v=g*Eh(u.speed),x=y/Math.max(10,u.speed*.97);n={kind:"cat",x:u.x+Ke(9*Os(u.travel),-4,4)-v*x,d:m,vx:v,age:0,distance:0}}else if(p===2&&d%2===0)n={kind:"group",x:u.x+g*1.72,d:m,sign:g,call:0,age:0};else{const v=(Math.imul(e+t,1831565813)>>>29)-3.5;n=my(u,h,m+v,g)}}function c(u,h,d){const p=Math.floor(u.d/mt),_=u.d-p*mt,g=_>=308?2:_>=178?1:0,m=p*3+g;if(!u.fall&&m>s&&(g!==0||_>=4)){s=m;const y=Math.imul(e+m,2654435761)>>>0;(y>>>24)/256<(g===0?p===0?.34:0:p===0?1:g===1?.49:.56)&&!r&&Math.abs(u.travel)<.91&&!(g===2&&u.kicker)&&(r=gy(u,d,g===2?"ski":"hare",y&32768?1:-1))}r&&(r.x+=r.vx*h,r.d+=r.vd*h,r.age+=h,(r.age>=r.duration||r.d<u.d-2)&&(r=null))}function l(u,h,d){if(u.joined)return;if(u.onTrail||Pr(u.route,u.x,u.d,7)){n=r=null;return}u.fall||a(u,d),c(u,h,d);const p=n;if(p)if(p.age+=h,p.kind==="skier"){const _=(Nt(p.x-p.dx,p.d-1,e,u.route)-Nt(p.x+p.dx,p.d+1,e,u.route))*.5,g=.78*(u.fall?u.impact:u.speed)*h/Wf(1,_);if(p.x+=p.dx*g,p.d+=g,p.d>p.end||p.d<u.d-3){n=null;return}!u.fall&&bh(u,p.x,p.d,.62)&&!Ja(u,"skier",p.x,p.d,1.63,.49)&&Fs(u,p.x>u.x?-1:1,"skier")}else if(p.kind==="cat"){if(u.fall||(p.vx=Mn(p.vx,Math.sign(p.vx)*Eh(u.speed),.9,h)),p.distance+=h*di(p.vx),p.x+=h*p.vx,p.d<u.d-3){n=null;return}const _=di(u.x-p.x)<3.7+.34*di(Os(u.travel));!u.fall&&_&&di(p.d-u.d)<2.13+.34*Il(u.travel)&&!Ja(u,"cat",p.x,p.d,3.18,3.42)&&Fs(u,p.x>u.x?-1:1,"cat")}else{if(p.d<u.d-4){n=null;return}if(u.fall)return;const _=(p.d-u.d)/u.speed;_>0&&p.call<2&&_<(p.call===0?2.85:1.82)&&di(p.x-u.x)<16&&i(p.call++,p.x-u.x);for(const g of Qc){const m=p.x+p.sign*g.x,y=p.d+g.d;if(!(!bh(u,m,y,.71)||Ja(u,"group",m,y,1.77*g.size,.53))){u.joined=!0,u.reason="group",u.air=u.flight=u.vy=0,u.speed=u.edge=u.turnRate=0;return}}}}function f(u,h,d){l(u,h,d);const p=u.kicker;p?.walker&&p.fired&&!p.called&&!u.fall&&(p.called=!0,i(2+p.voice,p.walker.x-u.x)),u.overflight&&(!u.flight||u.joined)&&(!u.fall&&!u.joined&&(u.badge=u.overflight,u.badgeUntil=u.age+2.6),u.overflight="")}return{reset:o,update:f,get current(){return n},get detail(){return r}}}const{PI:Dl,sin:hs,cos:Xf}=Math;function fs(i,e){const t=[],n=[],r=[],s=new ke,o=12;for(const[l,f]of e)for(let u=0;u<f.length;u++){const[h,d,p,_,g]=f[u],m=t.length/3;s.setHex(g);for(let y=0;y<o;y++){const v=2*Dl*y/o;if(t.push(h,d+p*Xf(v),l+_*hs(v)),n.push(s.r,s.g,s.b),!u)continue;const x=m+y,E=m+(y+1)%o;r.push(x-o,E-o,x,x,E-o,E)}}const a=new Mt;a.setAttribute("position",new rt(t,3)),a.setAttribute("color",new rt(n,3)),a.setIndex(r),a.computeVertexNormals();const c=new ft(a,i);return c.castShadow=c.receiveShadow=!0,c}function vy(){const i=new Cn({vertexColors:!0,roughness:.94}),e=16118763,t=11777210,n=3156529,r=10064789,s=new tn,o=fs(i,[[0,[[-.47,.05,0,0,e],[-.42,.09,.062,.072,e],[-.34,.075,.05,.058,t],[-.31,.04,0,0,t]]],[0,[[-.4,.015,0,0,t],[-.36,.018,.112,.099,t],[-.25,.04,.176,.145,e],[-.11,.048,.174,.139,e],[.04,.024,.139,.118,t],[.16,.024,.124,.101,e],[.23,.082,.08,.08,t],[.28,.13,0,0,e]]],[0,[[.12,.12,0,0,t],[.17,.145,.096,.088,e],[.24,.15,.115,.099,e],[.3,.148,.093,.092,t],[.36,.12,.064,.071,e],[.406,.131,.028,.04,e],[.413,.134,.019,.025,n],[.42,.134,0,0,n]]],...[-.088,.088].map(c=>[c,[[.267,.17,0,0,n],[.287,.17,.021,.015,n],[.31,.17,0,0,n]]])]);s.add(o);const a=[];for(const c of[-1,1]){const l=fs(i,[[0,[[0,0,.032,.018,t],[.083,0,.044,.026,e],[.185,-.01,.035,.021,r],[.212,-.014,.028,.018,n],[.254,-.021,0,0,n]]]]);l.position.set(.204,.216,c*.044),l.rotation.y=c*.16;const f=fs(i,[[0,[[-.14,-.013,0,0,r],[-.095,-.023,.102,.049,e],[0,-.045,.123,.068,e],[.059,-.079,.062,.046,t],[.071,-.122,.05,.037,t],[.18,-.147,.031,.032,e],[.209,-.146,0,0,t]]]]);f.position.set(-.231,-.028,c*.091);const u=fs(i,[[0,[[-.049,-.037,0,0,r],[0,-.051,.081,.039,t],[.043,-.104,.047,.03,e],[.14,-.131,.024,.023,e],[.165,-.13,0,0,r]]]]);u.position.set(.131,-.065,c*.064),o.add(f,u,l),a.push({ear:l,rear:f,front:u,side:c})}return{root:s,hop(c){const l=c/.47%1,f=Dl*l;o.position.y=.211+1.01*l*(1-l),o.rotation.z=.24*Xf(f),o.scale.x=.94+.15*hs(f);for(const{ear:u,rear:h,front:d,side:p}of a)u.rotation.z=2.03+.51*hs(f)+.15*p,h.rotation.z=-1.42*hs(f*1.1)+.09*p,d.rotation.z=-.49+.66*hs(f)+.14*p}}}function xy(){const s=fs(new Cn({vertexColors:!0,roughness:.38}),[[0,[[-.92,.093,0,0,1515829],[-.89,.074,.009,.061,1515829],[-.8,.027,.014,.068,16722204],[-.63,.013,.012,.066,16722204],[-.62,.013,.012,.066,16764200],[-.48,.018,.015,.062,16764200],[-.47,.018,.015,.062,1515829],[-.21,.021,.016,.054,1515829],[0,.025,.018,.051,16722204],[.4,.016,.014,.058,16722204],[.68,.016,.012,.07,16722204],[.69,.019,.013,.07,13687520],[.73,.029,.012,.073,13687520],[.74,.031,.012,.073,16722204],[.85,.092,.01,.067,16722204],[.92,.145,0,0,1515829]]],[0,[[-.36,.04,0,0,3555416],[-.32,.049,.036,.048,3555416],[-.25,.059,.044,.044,1515829],[-.218,.085,.064,.05,1515829],[-.18,.087,.063,.049,16764200],[-.14,.074,.034,.045,1515829],[-.137,.071,0,0,1515829]]],[0,[[.077,.064,0,0,1515829],[.082,.071,.036,.043,1515829],[.119,.083,.05,.05,1515829],[.16,.064,.037,.048,13687520],[.237,.054,.03,.04,1515829],[.25,.042,0,0,1515829]]]]);s.rotation.y=Dl/2;const o=new tn;return o.add(s),o}const os=new D;function un(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;os.copy(e),os[n]=0,os.normalize();const l=.5*o/(o+a),f=1-os.angleTo(i)/c;return Math.sign(os[t])===1?f*l:a/(o+a)+l+l*(1-f)}class Ul extends yi{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,f=new D(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new D,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=f.x*Math.sign(c.x)+l.x*s,u[m+1]=f.y*Math.sign(c.y)+l.y*s,u[m+2]=f.z*Math.sign(c.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[y+0]=un(_,l,"z","y",s,n),d[y+1]=1-un(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),d[y+0]=1-un(_,l,"z","y",s,n),d[y+1]=1-un(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),d[y+0]=1-un(_,l,"x","z",s,e),d[y+1]=un(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[y+0]=1-un(_,l,"x","z",s,e),d[y+1]=1-un(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[y+0]=1-un(_,l,"x","y",s,e),d[y+1]=1-un(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),d[y+0]=un(_,l,"x","y",s,e),d[y+1]=1-un(_,l,"y","x",s,t);break}}static fromJSON(e){return new Ul(e.width,e.height,e.depth,e.segments,e.radius)}}function yy(){const i=document.createElement("canvas");i.width=1024,i.height=192;const e=i.getContext("2d");e.fillStyle="#ebf5ff",e.beginPath(),e.moveTo(0,40);for(let n=0;n<1024;n+=5)e.lineTo(n,33+Math.sin(n*.07)*5+Math.cos(n*.018)*19+Math.sin(n*3)*3);e.lineTo(1024,192),e.lineTo(0,192),e.fill(),e.fillStyle="#94b6e4",e.beginPath(),e.moveTo(6,180),e.lineTo(220,0),e.lineTo(428,180),e.lineTo(358,180),e.lineTo(217,68),e.lineTo(104,180),e.fill(),e.fillStyle="#321a56",e.font="italic 1000 88px sans-serif",e.fillText("ЙЕТИ ФРИРАЙД",258,149,742);const t=new Zo(i);return t.colorSpace=wt,t.anisotropy=4,t}function My(i){const e=new tn,t=[],n=[],r=yy(),s=7418285,o=5318787,a=1054503,c=5793924,l=10399427,f=1454930,u=16120319,{sin:h,cos:d,PI:p}=Math;function _(P,z,B=!1){const k=new ke(z),Z=P.attributes.position,J=[];for(let re=0;re<Z.count;re++){if(B){const de=(Z.getY(re)-1.75)/1.08;k.set(726574).lerp(new ke(7847145),Math.max(0,de)*.79)}J.push(k.r,k.g,k.b)}P.setAttribute("color",new rt(J,3)),P.deleteAttribute("uv"),(B?n:t).push(P.index?P.toNonIndexed():P)}function g(P,z,B,k,Z,J,ne,re=.04){const de=re>0?new Ul(Z,J,ne,1,re):new yi(Z,J,ne);_(de.translate(z,B,k),P)}function m(P,z,B,k=0,Z=.015){const J=new gf(z.map(re=>new be(...re))),ne=new yl(J,{depth:B,bevelEnabled:Z>0,bevelSize:Z,bevelThickness:Z,bevelSegments:1});_(ne.translate(0,0,k-B/2),P,P===f)}function y(P,z,B,k=.021){const Z=new D(...z),J=new D(...B),ne=new ff(Z,J);_(new Ml(ne,1,k,6,!1),P)}function v(P,z,B,k,Z,J){_(new ko(Z,Z,J,16).rotateX(p/2).translate(z,B,k),P)}g(a,-.24,.99,0,5.67,.43,2.54,.12),g(o,-1.47,1.96,0,3.26,1.86,2.44,.15),g(s,-1.47,2.8,0,3.29,.21,2.47,.095),g(u,-1.55,2.905,-.02,3.12,.128,2.35,.064),m(s,[[.25,1.09],[2.64,1.09],[2.8,1.37],[2.71,1.75],[2.17,2.76],[.24,2.76]],2.42,0,.074),m(a,[[2.16,2.72],[2.22,2.7],[2.74,1.7],[2.65,1.69]],2.32),m(f,[[2.21,2.65],[2.255,2.65],[2.717,1.79],[2.66,1.79]],2.19),g(s,1.21,2.79,0,2.19,.16,2.59,.07),g(u,1.16,2.877,.05,2.02,.11,2.4,.05),g(a,1.26,2.876,.05,.79,.095,1.15,.04);for(const P of[-1,1]){const z=P*1.25;g(s,-1.47,1.47,P*1.221,3.04,.71,.043,.018);for(let J=0;J<3;J++){const ne=-2.49+J*1.016;g(a,ne,2.273,P*1.218,.924,.78,.08,.04),m(f,[[ne-.413,1.948],[ne+.413,1.948],[ne+.413,2.593],[ne-.413,2.593]],.036,P*1.258),y(c,[ne-.41,2.405,z*1.04],[ne+.41,2.405,z*1.04],.012)}m(a,[[.47,1.87],[2.53,1.87],[2.106,2.65],[.47,2.65]],.045,z*1.03),m(f,[[.532,1.936],[2.43,1.936],[2.065,2.59],[.532,2.59]],.02,z*1.056,.008),y(a,[1.36,1.89,z*1.075],[1.24,2.634,z*1.075],.027),y(a,[2.734,1.745,P*.55],[2.512,2.207,P*.91],.019),y(a,[2.55,2.16,P*1.01],[2.397,2.439,P*.26],.015),y(a,[2,2.68,z],[2.11,2.63,z*1.31],.034),g(a,2.129,2.45,z*1.3,.163,.42,.18,.062),g(a,.646,1.776,z*1.037,.214,.051,.056,.02),g(c,.23,1.905,z*1.03,.044,1.618,.037,0),y(a,[-2.92,3.06,P*1.12],[-.07,3.06,P*1.12],.027);for(const J of[-2.92,-1.28,-.07])y(a,[J,2.86,P*1.12],[J,3.08,P*1.12],.024);g(16751115,2.76,1.49,.79*P,.093,.162,.52),g(16776652,2.789,1.49,.74*P,.083,.15,.29),g(16726048,-3.086,2.38,1.06*P,.1,.547,.121);for(let J=0;J<8;J++)g(a,-.64+.086*J,1.446,z,.049,.46,.075,0);g(c,-1.47,1.128,z,3.126,.074,.144,.016),g(c,1.389,1.117,z,2.284,.074,.143,.016);for(const J of[-2.982,-1.982,-.957,-.015]){g(3611485,J,1.503,z,.024,.65,.025,0);for(const ne of[1.32,1.71])g(l,J,ne,z*1.013,.064,.043,.039,0)}if(P>0)for(const J of[1.35,1.74,2.19,2.606])y(c,[-3.195,J,-.55],[-3.195,J,.12]);g(16751891,-2.889,1.21,z*1.03,.168,.06,.03,0),g(16751891,2.384,1.18,z*1.045,.169,.065,.044,0);const B=new ft(new Ki(2.27,.46),new Cn({map:r,alphaTest:.5}));B.position.set(1.466,1.42,P*1.293),B.rotation.y=P>0?0:p,e.add(B);const k=P*1.246,Z=[];for(let J=0;J<18;J++){const ne=J/18*p*2;Z.push([-.25+Math.sign(d(ne))*2.275+.464*d(ne),.487+.464*h(ne)])}m(a,Z,1.006,k,.016);for(const J of[.109,.86])g(c,-.25,J,1.756*P,4.52,.04,.034,0);for(let J=0;J<6;J++){const ne=-2.51+J*.901;for(const[re,de,Pe]of[[2372165,.355,1.766],[c,.252,1.785],[a,.202,1.812],[l,.094,1.838]])v(re,ne,.47,P*Pe,de,.042);for(let re=0;re<6;re++){const de=p*re/3;g(l,ne+.15*d(de),.47+.15*h(de),1.843*P,.029,.029,.019,0)}}y(c,[2.078,.72,P*.76],[3.22,.39,P*1.31],.089),y(l,[2.36,.975,P*.76],[3.23,.439,P*1.25],.045)}for(const P of[-.55,.12])y(c,[-3.195,1.125,P],[-3.195,2.813,P],.027);m(c,[[3.15,.097],[3.383,.097],[3.297,.312],[3.31,.66],[3.404,.87],[3.29,.87],[3.167,.68]],3.93),g(l,3.367,.884,0,.125,.065,3.987,.024),g(u,3.37,.136,0,.154,.172,3.9,.064),g(a,.591,2.934,0,.253,.14,.261,.034);const x=new ft(ch(t),new Cn({vertexColors:!0,roughness:.55,metalness:.09}));x.castShadow=x.receiveShadow=!0,e.add(x);const E=new ft(ch(n),new Cn({vertexColors:!0,roughness:.19,metalness:.18}));e.add(E);for(const P of[x,E]){const z=P===E;P.material.customProgramCacheKey=()=>z?"windshield":"coachwork",P.material.onBeforeCompile=B=>{B.uniforms.taiga={value:i},B.vertexShader=`varying vec3 localPos;
`+B.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;localPos=position;"),B.fragmentShader=`varying vec3 localPos; uniform sampler2D taiga;
`+B.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 uv=vec2(localPos.x+localPos.z,localPos.y);
          vec3 q=fract(vec3(floor(uv*149.),floor(uv.x*67.))*.1031);
          q+=dot(q,q.yzx+33.33);
          float grain=fract((q.x+q.y)*q.z);
          ${z?`
            vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            vec3 landscape=texture2D(taiga,vec2(.5+atan(ray.x,-ray.z)*.26,.66+ray.y)).rgb;
            outgoingLight=mix(outgoingLight,vec3(.16,.36,.66)*landscape,.52);
            outgoingLight+=.04*grain*grain;`:`
            float h=localPos.y;
            float snow=exp(-abs(h-1.11)*4.)+.4*exp(-abs(h-.09)*7.);
            outgoingLight*=.92+.19*grain;
            outgoingLight+=vec3(.52,.63,.74)*smoothstep(.97-.48*snow,1.,grain)*snow;
          `}
          #include <opaque_fragment>`)}}const T=new ft(new ko(.102,.132,.179,12),new Cn({color:16751380,emissive:16734208}));T.position.set(.591,3.085,0),e.add(T);const A=58,R=4.55,S=.49,b=p*S,L=2*(R+b),N=new Ko(new yi(.091,.067,1.148),new Cn({color:9939136,roughness:.53,metalness:.26}),2*A),O=new Xe;e.add(N);function U(P,z=0){T.material.emissiveIntensity=.33+4*Math.max(0,d(P*9))**6;for(let B=0;B<A;B++){const k=(B*L/A+z)%L,Z=k<R+b?1:-1,J=Z===1?k:k-R-b,ne=Math.max(0,(J-R)/S),re=-.25+Z*(Math.min(R,J)-R/2+S*h(ne)),de=.487+Z*S*d(ne);O.makeRotationZ(-ne),N.setMatrixAt(B,O.setPosition(re,de,1.246)),N.setMatrixAt(B+A,O.setPosition(re,de,-1.246))}N.instanceMatrix.needsUpdate=!0}return U(0),{root:e,animate:U}}const{PI:Qa,abs:Ii,sin:Gn}=Math,Th=new D,Sy=new D(0,1,0),Di=new D;function Ui(i,e){const t=new Set;return e.visible=!1,i.add(e),e.traverse(n=>{if(!n.material||t.has(n.material))return;n.isSkinnedMesh&&(n.material=n.material.clone());const r=n.material.onBeforeCompile;n.material.onBeforeCompile=s=>{r(s),s.fragmentShader=s.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if(opacity<1. && opacity<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
      `)},t.add(n.material)}),n=>{if(e.visible=n>0,e.visible)for(const r of t)r.opacity=n}}async function by(i,e,t,n,r){function s(O,U,P,z){O.position.set(U,r(U,P)+.006,-P),Th.set(r(U-.55,P)-r(U+.55,P),1.1,r(U,P+.55)-r(U,P-.55)).normalize(),O.quaternion.setFromUnitVectors(Sy,Th),O.rotateY(z)}const o=My(n),a=new tn,c=await Promise.all(Qc.map(async O=>{const U=await Ss({source:(O.board?e:t).asset,skier:!O.board,coat:O.coat});return U.setLite(!0),U.root.scale.setScalar(O.size),a.add(U.root),U})),l=Ui(i,a),f=Ui(i,t.root),u=Ui(i,o.root),h=await Ss({source:e.asset,hiking:!0,coat:16009497}),d=Ui(i,h.root);h.setLite(!0);function p(O){const U=O.kicker;if(!U?.walker){d(0);return}const P=O.age-U.born,{x:z,d:B}=U.walker,k=Math.hypot(O.x-z,O.d-B);if(d(Ke(Math.min((B-O.d+3)*.65,(66-k)*.07),0,1)),!h.root.visible)return;const Z=U.fired?Ke((O.age-U.fired)*8,0,1):0;s(h.root,z,B,-U.sign*.14),h.walk(P,Z,-U.sign*(.45+.91*Z))}const _=vy(),g=xy(),m=Ui(i,_.root),y=Ui(i,g),v=[16727333,309418,1926143,14239577,9643664,16746534,11918881],x=[],E=new $o,T=new Xe,A=new Tn(new D,1.72);async function R(O){const U=await Ss({source:(O.board?e:t).asset,skier:!O.board,coat:v[O.i%v.length]});U.setLite(!0),x[O.i]={actor:U,show:Ui(i,U.root)}}let S=0;function b(O,U,P,z){if(O.metres>1500&&S<U.length&&R(U[S++]),!!S){O.route&&(z.updateMatrixWorld(),E.setFromProjectionMatrix(T.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse)));for(const B of U){if(!x[B.i])continue;const{show:k,actor:Z}=x[B.i];if(!O.route||!B.active||!B.visible){k(0);continue}const J=Math.hypot(O.x-B.x,O.d-B.d);if(A.center.set(B.x,r(B.x,B.d)+.86,-B.d),J>90||J>15&&!E.intersectsSphere(A)){k(0);continue}const ne=O.age+B.phase;if(k(Ke(Math.min((90-J)/25,(B.d-O.d+2)*.7,(ht-9-B.z)/6),0,1)),s(Z.root,B.x,B.d,(B.board?0:Qa)-B.turn),B.board){const re=B.gettingUp?.63+.34*Gn(ne*2.7):B.rest?.97:0;Z.pose({time:ne,dt:P,speed:B.speed,sit:re,compression:B.rest?0:.45*Gn(ne*2.1),edge:B.rest?0:.43*Gn(ne*(B.speed<9?.77:1.04))})}else Z.skiPose(ne,!0,!1,.58*Gn(ne),.4*Gn(ne*1.43))}}}const L=document.getElementById("callout");function N(O,U,P,z){if(!L.hidden&&["uphill","jump"].includes(L.dataset.arrow))return;const B=L.lastElementChild;B.textContent!==O&&(B.textContent=O),L.dataset.arrow=z,L.hidden=!1;const k=Math.min(112,innerWidth*.5),Z=Ke(U,k,innerWidth-k);L.style.left=Z+"px",L.style.setProperty("--pointer",Ke(U-Z,-O.length*3.4,O.length*3.4)+"px"),L.style.top=Math.max(83,P)+"px"}return function(U,P,z,B,k,Z,J){p(U),b(U,Z,B,z);const ne=k?Ke(Math.min(k.age*4,(k.duration-k.age)*3,(k.d-U.d+2)*.7),0,1):0;if(m(k?.kind==="hare"?ne:0),y(k?.kind==="ski"?ne:0),k){const{x:W,d:Y,vx:ge,vd:ye,age:Se}=k;k.kind==="hare"?(s(_.root,W,Y,Math.atan2(ye,ge)),_.hop(Se)):(s(g,W,Y,-Math.atan2(ge,ye)+.047*Gn(7*Se)),g.position.y+=.014+.012*Gn(16*Se))}const re=P?P.d-U.d:0,de=P?Ke(P.age*2.7,0,1):0;u(P?.kind==="cat"?de*Ke(re+2.95,0,1):0),l(P?.kind==="group"?de*Ke((re+3.45)*.55,0,1):0),f(P?.kind==="skier"?Math.min(de,Ke((P.end-P.d)*.34,0,1),Ke((re+3)*.65,0,1)):0),L.hidden=!0;const Pe=U.kicker;if(Pe?.called&&U.age-Pe.fired<1.38)N(Bx[Pe.voice],innerWidth*.5,innerHeight*.19,"cheer");else if(Pe&&!Pe.fired&&Pe.d-U.d<45&&Pe.d-U.d>10&&Ii(Pe.x-U.x)<25&&!P){const W=Pe.x-U.x-(Pe.d-U.d)*Math.tan(U.travel);N("Кикер · "+Math.ceil(Pe.d-U.d)+" м",innerWidth*.5,innerHeight*.19,Ii(W)<2.55?"jump":W<0?"left":"right")}if(U.warning>0&&N("В гору? Ты же не ратрак!",innerWidth*.5,innerHeight*.19,"uphill"),J?.object){const Y=J.range/Math.max(1,U.speed)<(U.holding?.76:.6)?U.holding?"Отпусти!":"Прыгай!":Math.ceil(J.range)+" м";N(Ih[J.object.kind]+" · "+Y,innerWidth*.5,innerHeight*.19,"jump")}if(U.route){const W=U.d-U.route.d;if(W>-74&&W<19){const Y=nn(U.route,49)>U.x;N("Синяя трасса "+(Y?"справа":"слева"),innerWidth*.5,innerHeight*.19,Y?"right":"left")}}if(!P)return;const Me=P.age;if(U.holding&&U.charge>.74&&!U.flight&&re>0){const W=re/Math.max(1,U.speed*(P.kind==="skier"?.22:.97)),Y=P.x-U.x+(P.kind==="cat"?P.vx*W:P.kind==="skier"?P.dx*.78*U.speed*W:2*P.sign)-Gn(U.travel)*U.speed*W;W<(P.kind==="cat"?1.06:.93)&&W>.47&&Ii(Y)<(P.kind==="cat"?3.76:P.kind==="group"?2.78:.81)&&N("Отпусти оба!",innerWidth*.5,innerHeight*.19,"jump")}if(P.kind==="skier"){const W=P.x-U.x;Ii(W)<10&&re>U.speed*.27&&re<U.speed*.71&&Me>.46&&N(W<0?"Лыжник слева":"Лыжник справа",innerWidth*.5,innerHeight*.19,W<0?"left":"right"),t.setLite(re>7),s(t.root,P.x,P.d,Qa-Math.atan(P.dx));const Y=r(P.x,P.d+1.25)+r(P.x,P.d-1.25)-2*r(P.x,P.d);t.skiPose(Me,!0,!1,P.dx*1.6+.24*Gn(Me*2.1),Ke(Y*6,-1,1))}else P.kind==="cat"?(s(o.root,P.x,P.d,P.vx>0?0:Qa),o.animate(Me,P.distance),re<3.6*U.speed&&re>U.speed&&Ii(P.x-U.x)<18&&N(P.vx>0?"Ратрак едет вправо":"Ратрак едет влево",innerWidth*.5,innerHeight*.19,P.vx>0?"right":"left")):(c.forEach((W,Y)=>{const ge=Qc[Y];s(W.root,P.x+ge.x*P.sign,P.d+ge.d,ge.board?ge.turn:ge.turn*P.sign),ge.board?W.pose({time:Me+Y,dt:B,idle:!0}):W.skiPose(Me+Y,!1,Y===0)}),P.call&&re>-.5&&Ii(U.x-P.x)<16&&(z.updateMatrixWorld(),Di.copy(c[0].root.position),Di.y+=2.28,Di.project(z),Di.z<1&&Ii(Di.x)<1.17&&N(py[P.call-1],(.5+Di.x*.5)*innerWidth,(.5-Di.y*.5)*innerHeight-30,"guide")))}}var Ey={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};function Ty(i){const e=i.createBuffer(1,Math.ceil(i.sampleRate*4.7),i.sampleRate),t=e.getChannelData(0);let n=0,r=0;for(let s=0;s<t.length;s++){const o=Math.random()*2-1;r+=.12*(o-r),n=Math.max(n*.995,Math.random()<.0017?Math.random():0),t[s]=(.39*o+.75*r)*(.65+n)}return e}function wy(i){const e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);let n=0,r=0;for(let s=0;s<t.length;s++){const o=s/i.sampleRate,a=Math.random()*2-1;n+=.034*(a-n),r+=.31*(a-r);const l=(.43*Math.sin(2*Math.PI*(47*o+3*(1-Math.exp(-22*o))))+1.65*n)*Math.exp(-14*o),f=(.31*r+.6*n)*Math.exp(-5.4*o);t[s]=.74*(l+f)*Math.min(1,o*420)}return e}function Ay(i){const e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=Ty(i),n=wy(i),r=()=>i.createStereoPanner?.()??i.createGain(),s=r();s.connect(e);function o(y,v,x,E,T){const A=i.createBufferSource();A.buffer=t,A.loop=!0,A.playbackRate.value=x;const R=i.createBiquadFilter();R.type="bandpass",R.Q.value=T,R.frequency.value=E;const S=i.createGain();return S.gain.value=0,A.connect(R).connect(S).connect(y),A.start(0,v),{gain:S.gain,hz:R.frequency}}const a=[-1,1].map(y=>{const v=r();return v.pan&&(v.pan.value=y*.76),v.connect(e),o(v,1+y,.86+y*.05,380,.52)}),c=o(s,2.8,.97,260,.72),l=o(s,.4,1.07,2650,.66),f=r();f.connect(e);const u=o(f,1.8,.55,113,2),h=o(f,1.2,.65,478,1.4),d=[];let p;for(const[y,v]of["here","group","woo","yeah"].entries())fetch(Ey[v+".mp3"]).then(x=>x.arrayBuffer()).then(x=>i.decodeAudioData(x)).then(x=>{d[y]=x}).catch(()=>{});function _(){p?.stop(),p=null}function g(y,v){if(!d[y])return;_();const x=r();x.pan&&(x.pan.value=Math.tanh(v/8)*.72),p=i.createBufferSource(),p.buffer=d[y],p.connect(x).connect(e),p.start()}function m(y,v,x){const E=i.currentTime,T=(P,z,B=.065)=>P.setTargetAtTime(z,E,B),A=x?.kind==="cat",R=A?Math.hypot(y.x-x.x,y.d-x.d):100,S=Math.max(0,1-R/42)**2;f.pan&&T(f.pan,A?Math.tanh((x.x-y.x)/9):0),T(u.gain,S*(1.15+.16*Math.sin(E*21))),T(h.gain,S*(.26+.2*Math.sin(E*56)),.015);const b=Math.min(1.2,y.speed/21),L=Math.abs(y.edge),N=Math.max(0,1-y.fall*3)*Math.sqrt(b),O=1+.1*Math.sin(E*2.63)+.07*Math.sin(E*4.4);for(const P of a)T(P.gain,.26*N*b*O,.18),T(P.hz,220+400*b,.21);const U=y.flight?0:N;if(T(c.hz,180+200*b+140*L),T(c.gain,U*(.23+.41*L+.74*y.landing)*(.9+.36*y.depth)),T(l.hz,1950+1620*y.ice+1300*L+650*b-880*y.depth),T(l.gain,U*(.053+.17*y.ice+.25*L)*(1.1-.24*y.depth)),s.pan&&T(s.pan,-.41*y.edge-.12*Math.sin(y.heading),.1),v){const P=i.createBufferSource();P.buffer=n,P.connect(e),P.start()}}return{master:e.gain,ride:m,speak:g,quiet:_}}function Ry(){let i,e,t,n=-1,r=!1,s=!1,o=!1,a=!1;function c(f=!1){!e||!f&&o===(s&&!r)||(o=s&&!r,clearTimeout(t),e.master.setTargetAtTime(o?.8:0,i.currentTime,.027),o?!f&&i.state!=="running"&&i.resume().catch(()=>{}):(e.quiet(),t=setTimeout(()=>i.suspend().catch(()=>{}),280)))}function l(){clearTimeout(t),i?.close().catch(()=>{}),i=e=null,o=s=a=!1,n=-1}return{unlock(){const f=window.AudioContext||window.webkitAudioContext;if(f)try{i||(i=new f),i.state!=="running"&&i.resume().catch(()=>{}),e||(e=Ay(i)),c(!0)}catch{l()}},mute(f){r=f,c()},speak(f,u){o&&e.speak(f,u)},update(f,u,h){s=u,c();const d=!a&&f.fall>0;a=f.fall>0,!(!o||!d&&i.currentTime-n<1/36)&&(n=i.currentTime,e.ride(f,d,h))},dispose:l}}const wh=document.querySelector('meta[name="gesh-ranking"]').content,gt=i=>document.getElementById(i),Cy=i=>i.toLocaleString("ru-RU")+" м";function Py(i){const e=window.Telegram?.WebApp?.initData||new URLSearchParams(location.hash.slice(1)).get("tgWebAppData")||"",t=new URLSearchParams(e);t.delete("hash");const n="9167298627",r=["group","supergroup"].includes(t.get("chat_type"))&&t.has("chat_instance"),s=!!(r&&wh&&/^\d{1,16}$/.test(n)&&t.has("signature"));s&&(gt("standing").textContent="· Рейтинг чата");const o=gt("invite");o.hidden=!!r,o.onclick=E=>{c?.isVersionAtLeast("6.1")&&(E.preventDefault(),c.openTelegramLink(o.href))};const a=gt("leaders");let c,l="loading",f,u=Promise.resolve(),h=0,d=null;function p(){a.open?a.close():gt("instructions").open?gt("instructions").close():i()}function _(){c?.isVersionAtLeast("6.1")&&(a.open||gt("instructions").open||["run","pause","over"].includes(l)?c.BackButton.show():c.BackButton.hide())}function g(){const E=window.Telegram?.WebApp;!e||!E||c||(c=E,c.ready(),c.expand(),c.isVersionAtLeast("6.1")&&c.BackButton.onClick(p),c.isVersionAtLeast("6.9")&&c.setHeaderColor("#075eab"),c.isVersionAtLeast("7.7")&&c.disableVerticalSwipes(),c.isVersionAtLeast("8.0")&&(c.onEvent("deactivated",()=>{l==="run"&&i()}),c.onEvent("activated",()=>window.dispatchEvent(new Event("gesh:active")))),_())}document.querySelector('script[src*="telegram-web-app.js"]')?.addEventListener("load",g,{once:!0}),g(),gt("instructions").addEventListener("close",_),a.addEventListener("close",()=>{h++,_()});async function m(E,T={}){const A=new AbortController,R=setTimeout(()=>A.abort(),9e3);try{const S=await fetch(wh,{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({action:E,botId:n,initData:t.toString(),...T}),signal:A.signal,credentials:"omit",redirect:"error"});if(!S.ok)throw new Error(S.status===401?"expired":"unavailable");return await S.json()}finally{clearTimeout(R)}}function y(E){const T=gt("standings");T.replaceChildren();const A=E.find(R=>R.me);gt("standing").textContent=A?"· № "+A.place+" в чате":"· Рейтинг чата";for(const R of E){const S=document.createElement("li");R.me&&(S.className="mine");const b=document.createElement("span"),L=document.createElement("b"),N=document.createElement("strong");b.textContent=R.place,L.textContent=R.name+(R.me?" · Вы":""),N.textContent=Cy(R.metres),S.append(b,L,N),T.append(S)}gt("rankStatus").textContent=E.length?"Лучшие спуски в этой группе"+(E.length>=50?" · Топ-50":""):"Пока нет результатов. Заверши первый спуск в этой группе!"}async function v(E){const{rows:T}=await m("finish",E);d=null,y(T)}async function x(){const E=++h;if(gt("personal").querySelector("strong").textContent=gt("record").querySelector("b").textContent,gt("refresh").textContent=s?"Обновить":"Понятно",!s){gt("rankStatus").textContent=r?t.has("signature")?"Рейтинг ещё не подключён к боту. Рекорд сохранится на этом устройстве.":"Обнови Telegram и открой игру из группы заново.":"Чтобы соревноваться с друзьями, поделись игрой в группе Telegram и открой ссылку прямо из чата. У каждой группы свой рейтинг.";return}gt("refresh").disabled=!0,gt("rankStatus").textContent="Загружаем результаты…";try{if(await u,d&&await v(d),E!==h)return;const{rows:T}=await m("list");E===h&&y(T)}catch(T){E===h&&(gt("rankStatus").textContent=T.message==="expired"?"Открой игру заново по ссылке в группе, чтобы подтвердить вход.":"Нет связи с рейтингом. Личный рекорд хранится на этом устройстве.")}finally{E===h&&(gt("refresh").disabled=!1)}}return gt("ranking").onclick=gt("record").onclick=()=>{a.showModal(),_(),x()},gt("dismiss").onclick=()=>a.close(),gt("refresh").onclick=()=>s?x():a.close(),{navigation:_,change(E,T,A){if(l=E,_(),!!s&&(E==="run"&&T!=="pause"&&(f=u.then(async()=>(d&&await v(d).catch(()=>{}),d=null,m("start"))).catch(()=>null)),E==="over"&&A>0&&f)){const R=f;document.body.setAttribute("data-saving",""),gt("standing").textContent="· Сохранение…";const S=R.then(async b=>{if(!b)throw new Error("offline");const L={runId:b.runId,metres:A};d=L,await v(L)}).catch(()=>{gt("standing").textContent="· Локально"});u=S,S.then(()=>{u===S&&document.body.removeAttribute("data-saving")})}}}}var Ly={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};const tt=i=>document.getElementById(i),Ni=document.body,Wn=tt("mountain"),Mi={read(i){try{return localStorage.getItem("gesh-powder-"+i)}catch{return null}},set(i,e){try{localStorage.setItem("gesh-powder-"+i,e)}catch{}}};for(const i of["far","rate"])tt(i).checked=Mi.read(i)==="1",tt(i).onchange=()=>Mi.set(i,tt(i).checked?"1":"0");const ki=Ry();let vr=Number(Mi.read("best"))||0,mi=Mi.read("silent")==="1";function qf(){tt("sound").querySelector("use").setAttribute("href",mi?"#quiet":"#audio"),tt("sound").setAttribute("aria-label",mi?"Включить звук":"Выключить звук"),ki.mute(mi)}qf();tt("sound").onclick=()=>{mi=!mi,mi||ki.unlock(),Mi.set("silent",mi?"1":"0"),qf()};const Yf=()=>{tt("record").querySelector("b").textContent=vr.toLocaleString("ru-RU")+" м"};Yf();tt("back").onclick=tt("ok").onclick=()=>tt("instructions").close();const Iy={tree:["Ёлка была против","Обнял Сибирь","Опять эта ёлка","Ёлка не уступила","Шишки в подарок"],skier:["Лыжня занята","Разошлись во мнениях","Две лыжи и доска","Палки в крепления"],log:["Не взял бревно","На пути — валежник"],rock:["Камень оказался крепче","Скала на связи"],well:["По уши в пухляке","Проверил глубину"],ravine:["До берега был метр","Не долетел"],creek:["Промочил ботинки","Зимнее купание"],board:["Доска встретила доску","Не разъехались"],cat:["Ратрак не заметил","У него главная","Раскатали в вельвет","Ратрак вне конкурса"]};function Dy(i){if(i==="pass")return"Вы не купили единый скипасс";if(i==="group")return"Сбор группы";const e=Mi.read("quip"),t=Iy[i].filter(r=>r!==e),n=t[Math.floor(Math.random()*t.length)];return Mi.set("quip",n),n}async function Uy(){const i=new Nx({canvas:Wn,antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Nh;const e=new Np,t=new Ht(54,1,.065,370),n=new wf,[r,s,o,a,c,l,f]=await Promise.all([...["taiga.webp","firs.webp","branches.webp","spindrift.jpg","powder.webp"].map(Q=>n.loadAsync(Ly[Q])),Ss(),Ss({skier:!0})]);l.root.traverse(Q=>{Q.material?.name==="Lens"&&(Q.material.onBeforeCompile=me=>{me.uniforms.mountain={value:r},me.fragmentShader=`uniform sampler2D mountain;
`+me.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
          vec3 reflection=texture2D(mountain,vec2(.5+atan(ray.x,-ray.z)*.22,.55+ray.y)).rgb;
          vec3 tint=diffuseColor.rgb;
          outgoingLight+=tint*reflection*reflection*1.72+vec3(.11)*pow(reflection,vec3(3.));
          #include <opaque_fragment>`)})}),e.add(l.root);let u="loading",h=vh(),d=0,p=0,_=0;const g=(Q,me)=>Nt(Q,me,h.seed,h.route),m=(Q,me)=>Gi(h,Q,me),y=jx(e,g,a),v=_y(ki.speak),x=Xx(e,g),E=o1(e,g);let T=[],A=[],R;const S=await by(e,l,f,r,g),b=ey(e),L=iy(e,r,s),N=a1(e,L.weather),O=oy(e,a,c,r,L),U=ly(e,s,o,i.getContext().getContextAttributes().antialias,a,L.weather),P=dy(e,m),z=Py(()=>{u==="run"?M():(u==="pause"||u==="over")&&C(!0)});tt("how").onclick=()=>{tt("instructions").showModal(),z.navigation()};const B=new Map;let k=0,Z=0,J=0,ne=0,re=0;const de=new Set;let Pe=0,Me=!0,W=-1,Y=0,ge=0,ye=0,Se=0,Be=null,Ye=0,I=0,ie,K,j=0,ee=0,ae=!0;function he(){t.aspect=innerWidth/innerHeight,K=Math.min(devicePixelRatio,2.4,Math.sqrt(235e4/(innerWidth*innerHeight))),le(K)}function le(Q){ie=Q,i.setPixelRatio(Q),i.setSize(innerWidth,innerHeight,!1),ae=!0,j=ee=0}function Ve(Q){if(!(u!=="run"||h.age<.38)&&(I+=Q,Ye++,I>=.65&&(tt("fps").textContent=tt("rate").checked?Math.round(Ye/I)+" FPS":"",Ye=I=0),j++,ee+=Math.min(.2,Q),ee>1.8)){const me=j/ee,fe=Math.min(K,Math.max(.66,K*.53));me<43&&l.setLite(!0),me<48&&ie>fe?le(Math.max(fe,ie*.84)):me>58&&ie<K&&le(Math.min(K,ie*1.065)),j=ee=0}}he(),window.addEventListener("resize",he);function Ie(Q){const me=u;u=Ni.dataset.mode=Q,z.change(u,me,Math.floor(h.metres));const fe={menu:"Начать спуск",pause:"Продолжить",over:"Ещё раз"}[u];if(fe&&(tt("go").querySelector("span").textContent=fe,tt("go").querySelector("use").setAttribute("href",u==="over"?"#restart":"#play")),u==="pause"||u==="over"){const Ue=Math.floor(h.metres);tt("summary").textContent=u==="pause"?"Пауза":Dy(h.reason),tt("distance").textContent=Ue.toLocaleString("ru-RU");const F={...Ih,tree:"Ель",skier:"Лыжник",cat:"Ратрак",board:"Сноубордист"}[h.reason],ce=h.reason==="pass"?"Шерегеш · Нижняя станция":h.joined?"Ты остановился у гида":F+" · Макс. "+Math.round(Pe*3.6)+" км/ч",_e=Ue>vr?" · Новый рекорд":"";tt("details").textContent=u==="pause"?Ue+" м  ·  "+Math.round(h.speed*3.6)+" км/ч":ce+_e,u==="over"&&Ue>vr&&(vr=Ue,Mi.set("best",Ue),Yf())}Ni.classList.toggle("base",u==="over"&&h.reason==="pass"),u!=="run"&&(xi(h,!1,!0),h.chord=!1,k=0,B.clear(),de.clear(),Ni.classList.remove("hint")),u!=="run"&&u!=="fall"&&ki.update(h,!1),ae=!0,d=0}function C(Q){h=vh(u==="menu"?h.seed:Math.floor(2147483647*Math.random())),h.idle=Q,Be=null,Q&&(ge=ye=Se=0),W=-1,Ye=I=0,tt("fps").textContent="",Ni.classList.remove("ahead"),Y=Z=J=_=re=Pe=0,ne=m(0,0),T=$f(h.seed),R=null,A=x(h),v.reset(h.seed),P.reset(),U.refresh(h.x,h.d,h.seed),Ie(Q?"menu":"run"),Q&&l.setLite(!1),Q&&ie<K&&le(K),!Q&&Me&&Ni.classList.add("hint")}function M(){u==="run"&&Ie("pause")}function V(){mi||ki.unlock(),u==="pause"?Ie("run"):(u==="menu"||u==="over")&&C(!1),document.activeElement?.blur()}tt("go").onclick=V,tt("homeBtn").onclick=()=>C(!0),tt("stop").onclick=M,window.addEventListener("blur",M),document.addEventListener("visibilitychange",()=>{document.hidden&&(M(),ki.update(h,!1)),d=0}),Wn.addEventListener("contextmenu",Q=>Q.preventDefault()),Wn.addEventListener("pointerdown",Q=>{if(u==="menu"&&!Be){Wn.setPointerCapture(Q.pointerId),Be={x:Q.clientX,angle:ye,id:Q.pointerId};return}u!=="run"||Q.button!==0||(Wn.setPointerCapture(Q.pointerId),B.set(Q.pointerId,Q.clientX<innerWidth*.5?-1:1),q(Q),Me=!1)}),Wn.addEventListener("pointermove",Q=>{Be?.id===Q.pointerId&&(ye=Be.angle-(Q.clientX-Be.x)*6.28/Math.min(innerWidth,innerHeight*.9),Se=3.5),B.has(Q.pointerId)&&!h.chord&&(B.set(Q.pointerId,Q.clientX<innerWidth*.5?-1:1),q(Q))});for(const Q of["pointerup","pointercancel","lostpointercapture"])Wn.addEventListener(Q,me=>{Be?.id===me.pointerId&&(Be=null),B.delete(me.pointerId)&&q(me,Q!=="pointerup")});function q(Q,me=!1){if(u!=="run")return;const fe=de.has("ArrowLeft")||de.has("KeyA"),Ue=de.has("ArrowRight")||de.has("KeyD"),F=[...B.values()],ce=F.includes(-1)&&F.includes(1)||fe&&Ue||de.has("ArrowUp")||de.has("KeyW");k=$1(h,ce,F.length?F.at(-1):+Ue-+fe,Q.timeStamp,me),(k||ce)&&(Me=!1)}window.addEventListener("keydown",Q=>{if(!(tt("instructions").open||tt("leaders").open||Q.metaKey||Q.ctrlKey||Q.altKey))if(Q.code==="Escape"||Q.code==="Space"||Q.code==="Enter"){if(Q.target instanceof HTMLButtonElement&&Q.code!=="Escape"||(Q.preventDefault(),Q.repeat))return;u==="run"?M():(Q.code!=="Escape"||u==="pause")&&V()}else u==="run"&&(de.add(Q.code),q(Q))}),window.addEventListener("keyup",Q=>{de.delete(Q.code),q(Q)}),Wn.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),M()}),Wn.addEventListener("webglcontextrestored",()=>{ae=!0});const oe=new D,te=new D(0,1,0),Le=new Wt,ve=new rn(0,0,0,"YXZ"),{sin:Re,cos:Ce}=Math;function pe(Q){const{x:me,d:fe,edge:Ue,fall:F}=h,ce=m(me,fe),_e=h.kicker?g(me,fe):ce,Ee=h.idle?1:1-Tt.smoothstep(h.age,0,1.08);Be||(Se-=Q),(!h.idle||Se<=0)&&(ye=Math.round(ye/(Math.PI*2))*Math.PI*2),ge=Mn(ge,ye,Be?18:h.idle?3:6,Q);const ue=Tt.smoothstep(Y,0,.68),se=h.reason==="pass"?ue:0,Ne=se?1:h.joined?v.current?.sign||1:0,Ge=_n(_n(h.heading,Ne*1.41,ue),-.91+.038*Re(.42*p),Ee)+ge,st=h.kicker?.d,Je=h.flight&&h.kicker?.fired&&fe<st+2.6?Math.min(fe,st):fe;oe.set(m(me-.48,Je)-m(me+.48,Je),.96,Gi(h,me,Je+.48,Je<=st)-m(me,Je-.48)).normalize();const It=l.root;It.position.set(me,ce+h.air+.002,-fe),It.quaternion.setFromUnitVectors(te,oe),It.rotateY(-Ge);const Kt=h.vy+.256*h.planar*Ce(h.travel),Xr=Tt.smoothstep(-Kt,-6,6),on=Tt.smoothstep(h.flight,0,.135)*Tt.smoothstep(h.air,0,.39),Si=Tt.smoothstep(h.flight,.055,.32)*Tt.smoothstep(h.air,.12,.87+Math.max(0,-Kt)*.16);if(on&&!F){const H=Ke(Math.atan2(h.vy,h.planar)*.65+.08,-.39,.31);ve.set(H,-Ge+Si*(.46+.22*Math.sin(Math.PI*Xr)-.29*Ue),-.12*Si),It.quaternion.slerp(Le.setFromEuler(ve),on)}l.pose({time:p,dt:Q,tuck:Si,airborne:on,descent:Xr,landing:h.landing,charge:h.charge,edge:Ue*(1-.82*on),compression:h.compression,turn:h.turnRate,speed:h.speed,fall:F,side:h.side,idle:h.idle||h.joined});const $i=Ke((1.28-t.aspect)*1.5,0,1),bi=Ke((h.speed-6)/14,0,1);Z=Mn(Z,(.82+.13*$i)*h.travel,7,Q),J=Mn(J,Ue,4,Q);const ni=tt("far").checked?1:0,Zi=_n(4.72+ue*1.18+.48*bi+F*.55+ni*1.47,4.52,Ee),ii=_n(-.27-Ne*ue*1.65,-.28+.17*Re(p*.27),Ee),ks=-Re(Z)*Zi+Ce(Z)*ii,Hs=Ce(Z)*Zi+Re(Z)*ii,ta=_n(3.33+ue*.27+.56*bi-.68*F+ni*1.38,1.985,Ee),na=h.speed*.042*(1-Ee);ne=Mn(ne,_e+.69*(ce+h.air-_e)-na*.24,22,Q);const ia=_n(.332+.046*bi-.028*F+ni*.064,.186,Ee);if(re=Mn(re,Math.atan2(_e-g(me+Re(Z)*7,fe+Ce(Z)*7),7)-.25,4,Q),t.position.set(me+ks,ne+ta,-fe+Hs),t.fov=_n(51.5+9*$i+5*bi,48.5+2*$i,Ee),t.updateProjectionMatrix(),t.rotation.set(-ia-.25*re*(1-Ee),-Z-Math.atan2(-ii+J*.365,Zi),.022*J,"YXZ"),se){const H=nn(h.route,ht),X=Math.atan2(H-me,22);t.position.lerp(oe.set(me-8.6*Re(X),ce+4.86,-fe+8.6*Ce(X)),se),t.rotation.y=_n(t.rotation.y,-X,se),t.rotation.x=_n(t.rotation.x,-.245,se)}U.look(me,fe,se?-t.rotation.y:Z);const Vs=Y1(fe);N(h,p),L.update(It.position,Vs,-t.rotation.y),b(It.position,Vs,L.weather.value),S(h,v.current,t,Q,v.detail,T,R),E(h),y(h),O(It.position,Ge,v.current,h.seed,h.route,A,h.kicker);const Ji=tt("charge"),Qi=tt("trail"),w=tt("badge");if(w.hidden=h.age>=h.badgeUntil,!w.hidden&&w.lastElementChild.textContent!==Sh[h.badge]&&(w.querySelector("b").textContent="Перелёт · "+{skier:"Лыжник",cat:"Ратрак",group:"Группа"}[h.badge],w.lastElementChild.textContent=Sh[h.badge]),Ji.hidden=!h.holding,h.holding){Ji.style.setProperty("--held",h.charge);const H=h.charge===1?"Прыжок заряжен":"Отпусти оба для прыжка";Ji.firstElementChild.textContent!==H&&(Ji.firstElementChild.textContent=H)}if(Qi.hidden=!h.route||!h.onTrail||h.d<h.route.d+19,!Qi.hidden){const H=Math.ceil((ht-h.d+h.route.d)*1.055/10)*10,X="Синяя 1  ·  "+Math.max(0,H)+" м до посёлка";Qi.textContent!==X&&(Qi.textContent=X)}Q>0&&!h.idle&&P.update(Q,h,v.current,U.nearby),i.render(e,t),ae=!1}function we(Q){if(requestAnimationFrame(we),document.hidden)return;const me=d?(Q-d)*.001:.016,fe=u==="pause"||u==="over";if(fe&&!ae||u==="menu"&&!ae&&me<.032)return;d=Q;const Ue=fe?0:Math.min(me,.075);if(p+=Ue,u==="run"||u==="fall"){Ve(me),_+=Ue;const F=1/120;for(;_>=F;){const ce=U.refresh(h.x,h.d,h.seed,h.route,h.kicker);Z1(h,F,k,ce),A=x(h),R=od(h,A),R?.hit&&Fs(h,R.hit.x>h.x?-1:1,R.hit.kind);const _e=Zf(T,h,F);if(_e&&Fs(h,_e.x>h.x?-1:1,_e.board?"board":"skier"),v.update(h,F,U.trees),_-=F,Pe=Math.max(Pe,h.speed),h.joined)break;h.fall&&u==="run"&&(Ie("fall"),navigator.vibrate?.(42))}(h.age>3.9||!Me)&&Ni.classList.remove("hint"),vr>0&&W<0&&Math.floor(h.metres)>vr&&(W=h.age),Ni.classList.toggle("ahead",W>=0&&h.age-W<2.1),tt("metres").textContent=Math.floor(h.metres),tt("speed").textContent=Math.round(3.6*h.speed),ki.update(h,!h.joined,v.current),h.joined?Ie("gather"):h.fall>=1&&Ie("over")}else u==="gather"&&(Y+=Ue,Y>=.72&&Ie("over"));pe(Ue)}C(!0),pe(.016),requestAnimationFrame(we)}Uy().catch(i=>{console.error(i),tt("loading").textContent="Не удалось загрузить склон. Проверь подключение и поддержку WebGL 2.";const e=document.createElement("button");e.className="primary",e.textContent="Повторить",e.onclick=()=>location.reload(),tt("action").append(e)});
