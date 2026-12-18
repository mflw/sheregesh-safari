(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const rc=2500,dt=1410,Or=20,{abs:Br,sin:Ri,min:Lr,max:hi,exp:nd}=Math,ha=(i,e,t)=>{const n=Lr(1,hi(0,(t-i)/(e-i)));return n*n*(3-2*n)};function id(i){if(i.metres>=i.nextGate-107){const e=(i.seed^Math.round(i.nextGate/rc))&1?1:-1;i.route={x:i.x+26*Ri(i.travel),d:i.d+99,sign:e},i.nextGate+=rc}i.route&&i.d>i.route.d+dt+170&&(i.route=null)}function un(i,e){return i.x+i.sign*(6+30*(1-nd(-hi(e,0)/90))+15*Ri(.018*e)+4*Ri(.031*e))}function sc(i,e,t){if(!i)return 1/0;const n=t-i.d;return n<-36||n>dt+70?1/0:Lr(Br(n)-18,Br(e-un(i,n))-Or+hi(0,-n))}function kr(i,e,t,n=0){if(!i)return!1;const r=t-i.d;return r>dt+69?!1:r>dt-7&&Br(e-un(i,dt))<78+n?!0:sc(i,e,t)<n}function Bl(i,e,t,n,r){if(!i)return n;const s=t-i.d;if(s<-36||s>dt+70)return n;const o=Br(e-un(i,s)),a=ha(dt-16,dt+12,s),c=(1-ha(0,16,Lr(Br(s)-18,o-Or+hi(0,-s)-a*65)))*(1-ha(dt+40,dt+70,s));return c<=0?n:n+c*(-.256*t+1.96*Ri(s*.039)+.48*Ri(s*.077)-n)}const Uh=`
  uniform vec3 piste;
  float trailX(float z){
    return piste.x+piste.z*(6.+30.*(1.-exp(-max(0.,z)/90.))+15.*sin(.018*z)+4.*sin(.031*z));
  }
  float roadEdge(vec2 p){
    float z=p.y-piste.y;
    return min(abs(z)-18.,abs(p.x-trailX(z))-${Or}.+max(0.,-z));
  }
  vec3 groomSnow(vec2 p,vec3 n){
    float z=p.y-piste.y;
    if(piste.z==0. || z< -36. || z>${dt+70}.)return n;
    float dx=p.x-trailX(z), k=clamp((z-${dt-16}.)/28.,0.,1.);
    float side=abs(dx)-${Or}.+max(0.,-z)-65.*k*k*(3.-2.*k), crossway=abs(z)-18.;
    float t=clamp(min(side,crossway)/16.,0.,1.);
    if(t>=1.)return n;
    float end=clamp((z-${dt+40}.)/30.,0.,1.);
    float slope=piste.z*((z>0. ? exp(-z/90.)/3. : 0.)+.27*cos(.018*z)+.124*cos(.031*z));
    vec2 grad=side<crossway ? vec2(sign(dx),-sign(dx)*slope-step(z,0.)-65.*6.*k*(1.-k)/28.) : vec2(0.,sign(z));
    float edge=1.-t*t*(3.-2.*t), stop=1.-end*end*(3.-2.*end);
    vec2 dw=-6.*t*(1.-t)*grad/16.*stop-vec2(0.,6.*end*(1.-end)*edge/30.);
    vec3 hill=vec3(1.96*sin(z*.039)+.48*sin(z*.077),0.,.07644*cos(z*.039)+.03696*cos(z*.077));
    return mix(n,hill,edge*stop)+vec3(0.,dw*(hill.x-n.x));
  }
`;function rd(i){const e=[];for(let t=0;t<14;t++){const n=t===3||t===9||t===12;e.push({i:t,board:n||t%3===1,rest:n,gettingUp:t===9,phase:i%97+t*2.39,speed:n?0:[6.5,12,16,10,9][t%5],side:t===9?-1:1,active:!1})}return e}function kl(i,e,t,n){const r=i.phase+n*(i.speed<9?.77:1.04);if(i.rest){i.x=un(e,t)+i.side*(Or-1.6)+.28*Ri(i.phase),i.d=e.d+t;return}const s=8.6*Ri(i.phase)+(i.speed<9?5.8:3.1)*Ri(r);i.x=un(e,hi(0,t))+s+e.sign*1.17*Lr(0,t),i.d=e.d+hi(0,t)+.13*Lr(0,t)-.14*s*hi(0,Lr(1,1-t/22))}function sd(i,e,t){const n=e.route;if(!n)return;const r=e.d-n.d;if(r<-119||r>dt+15||Br(e.x-un(n,r))>150){for(const s of i)s.active=!1;return}for(const s of i){(!s.active||s.z<r-14||!s.rest&&s.z>r+164)&&(s.z=s.active?s.z<r-14?s.z+158:r-12:(s.rest?hi(0,r-8):r-8)+s.i*10,s.active=!0,kl(s,n,s.z,e.age-t));const o=s.x,a=s.d;if(s.z+=t*s.speed,kl(s,n,s.z,e.age),s.visible=s.z>-98&&s.z<dt-9&&s.d-e.d<108&&s.d>e.d-2,!!s.visible&&(s.turn=s.rest?s.side*1.52:Math.atan2(s.x-o,hi(1e-4,s.d-a)),!e.fall&&!e.joined&&e.air<(s.rest?.8:1.6)&&Math.hypot(e.x-s.x,.76*(e.d-s.d))<(s.rest?.8:.66)))return s}}function Ln(i,e,t){let n=Math.imul(i,1597334677)^Math.imul(e,3812015801)^t;return()=>{n=n+1831565813|0;let r=Math.imul(n^n>>>15,1|n);return r^=r+Math.imul(r^r>>>7,61|r),((r^r>>>14)>>>0)/4294967296}}const gt=348,Li=.256,Ir=i=>i-gt*(Math.floor(i/gt)+.5),Qi=gt/2,{abs:Qo,cos:Nh,sin:ci,floor:il}=Math,zo=[[.76,-.09,.032],[.76,.052,.102],[.87,.12,.031],[.325,.114,.067],[.325,-.002,.111],[.15,.24,-.21],[.15,.24,.074],[.0475,.14,.55],[.0475,-.74,-.03],[.0165,.67,1.34],[.0165,1.37,-.34]];let $s;function ea(i=0){if($s?.seed===i)return $s;const e=Ln(901,73,i),t=()=>2*Math.PI*e(),n=(e()<.5?-1:1)*(.87+.26*e()),r=new Float32Array(4*zo.length);zo.forEach(([a,c,l],h)=>{const u=h<5?.84+.32*e():1,f=h<5?.8+.35*e():1;r.set([a*f,c*n,l*u,t()],4*h)});const s=new Float32Array([t(),t(),1.14+.27*e(),.93+.18*e()]),o=new Float32Array([t(),t(),(e()-.5)*.54,5.3+1.6*e()]);return $s={seed:i,waves:r,wind:s,ice:o},$s}function Fh(i,e){const t=ci(2.07*i+e[0]);return i===0?47+6*t:i*Qi+41+10*t}function od(i,e,t){const n=il(e/Qi),r=e-Fh(n,t);if(r<-14||r>8)return 0;const s=.127*i+2.17*n+t[1],o=(r-1.9*ci(s))/t[3],a=Math.max(0,1-Qo(o)/(o<0?10:4.7));return(t[2]+.35*Nh(1.43*s))*a*a*(3-2*a)}function ad(i,e,t){const{ice:n}=ea(t),r=il(e/Qi),s=e-r*Qi-116-13*ci(1.63*r+n[0]);if(Qo(s)>19)return 0;const o=i-12*ci(2.4*r+n[1])-n[2]*s,a=o-27*Math.round(o/27),c=a/n[3],l=(s+2*ci(.57*a))/11.5,h=c*c+l*l+.13*ci(.74*i+.92*e)+.09*Nh(1.82*i-.53*e),u=Math.min(1,Math.max(0,(1.12-h)*3));return u*u*(3-2*u)}function cd(i,e,t){if(e<1e3)return 0;const n=il(e/gt),r=e-n*gt-313;if(Qo(r)>9)return 0;const s=i-11*ci(1.73*n+t[1]),o=(s-22*Math.round(s/22))/4.3,a=(r+2*ci(.17*i+t[0]))/6.7;return t[2]*Math.max(0,1-o*o-a*a)**3}function Lt(i,e,t,n){const{waves:r,wind:s}=ea(t),o=Math.min(1,Math.max(0,(e-10)/60));let a=0;for(let f=0;f<r.length;f+=4)f===12&&(a*=o*o*(3-2*o)),a+=r[f]*ci(i*r[f+1]+e*r[f+2]+r[f+3]);a+=od(i,e,s)+cd(i,e,s);const c=Ir(e),l=Qo(c);if(l>=23)return Bl(n,i,e,-Li*e+a);const h=Math.min(1,Math.max(0,(l-4)/19)),u=Math.min(1,Math.max(0,(l-3.35)/8.65));return Bl(n,i,e,-Li*e+a*h*h*(3-2*h)+.145*c*(1-u*u*(3-2*u)))}function Oh(i){const e=i.uTerrainWaves={value:null},t=i.uWindLip={value:null},n=i.uIceField={value:null},r=i.piste={value:new Float32Array(3)};return(s,o)=>{o?r.value.set([o.x,o.d,o.sign]):r.value[2]=0;const a=ea(s);e.value=a.waves,t.value=a.wind,n.value=a.ice}}const Bh=`
  ${Uh}
  uniform vec4 uTerrainWaves[${zo.length}];
  uniform vec4 uWindLip;
  vec3 surface(vec2 p){
    vec3 n=vec3(0.);
    for(int i=0;i<${zo.length};i++){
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
    float kLip=floor(p.y/${Qi}.);
    float shift=sin(2.07*kLip+uWindLip.x);
    float z=p.y-(kLip==0. ? 47.+6.*shift : kLip*${Qi}.+41.+10.*shift);
    if(z > -14. && z < 8.){
      float phi=.127*p.x+2.17*kLip+uWindLip.y;
      float lip=z-1.9*sin(phi);
      float rate=(lip<0.?.1:-1./4.7)/uWindLip.w;
      float f=clamp(1.+lip*rate,0.,1.);
      float amp=uWindLip.z+.35*cos(1.43*phi);
      float shape=f*f*(3.-2.*f), slope=amp*rate*6.*f*(1.-f);
      n+=vec3(amp*shape,-.35*1.43*.127*sin(1.43*phi)*shape-1.9*.127*cos(phi)*slope,slope);
    }
    float pillowZ=mod(p.y,${gt}.)-313.;
    if(p.y>=1000. && abs(pillowZ)<9.){
      float a=.17*p.x+uWindLip.x;
      float c=11.*sin(1.73*floor(p.y/${gt}.)+uWindLip.y);
      float u=(mod(p.x-c+11.,22.)-11.)/4.3, v=(pillowZ+2.*sin(a))/6.7;
      float h=max(0.,1.-u*u-v*v);
      n+=uWindLip.z*h*h*vec3(h,-6.*(u/4.3+v*.34*cos(a)/6.7),-6.*v/6.7);
    }
    float q=mod(p.y,${gt}.)-${Qi}.;
    if(abs(q)<23.){
      float t=clamp((abs(q)-4.)/19.,0.,1.);
      float k=clamp((abs(q)-3.35)/8.65,0.,1.);
      float shelf=1.-k*k*(3.-2.*k);
      float correction=n.x*sign(q)*6.*t*(1.-t)/19.;
      n*=t*t*(3.-2.*t);
      n.x+=.145*q*shelf;
      n.z+=correction+.145*(shelf-abs(q)*6.*k*(1.-k)/8.65);
    }
    return groomSnow(p,n)+vec3(-${Li}*p.y,0.,-${Li});
  }
  float elevation(float x,float d){ return surface(vec2(x,d)).x; }
`,{abs:Ms,min:ld,max:Ho,sin:ud,cos:hd,floor:ns}=Math,fd=["log","well","rock","ravine","log","creek"],kh={log:"Бревно",well:"Колодец",rock:"Камень",ravine:"Овраг",creek:"Ручей"};function zh(i,e,t,n,r=80){const s=[];for(let o=Ho(3,ns((e-r)/gt));o<=ns((e+r+32)/gt);o++)for(const[a,c]of[10,123,238].entries()){const l=o*3+a,h=Ln(816,l,t),u=o*gt+c+5*(h()-.5);if(u<e-r||u>e+r+32)continue;const f=fd[(l+t%6)%6],d=f==="ravine"||f==="creek",p=d?32:21,v=h()*p;for(let g=ns((i-v-r)/p);g<=ns((i-v+r)/p);g++){const m=Ln(g,l,t^853),y=g*p+v+(m()-.5)*3,_=u+(m()-.5)*4,x=d?9+3*m():f==="log"?3.8+1.6*m():f==="well"?2.1:1.55;if(kr(n,y,_,x+7))continue;const E=d?1.55+m()*.63:f==="log"?.31:f==="well"?1.56:1.1,T=f==="rock"?.63+.27*m():f==="log"?.39+.12*m():0;s.push({kind:f,x:y,d:_,rx:x,rz:E,h:T,seed:ns(m()*1e8)})}}return s}function dd(i,e,t){const n=(e-i.x)/i.rx,r=(t-i.d)/i.rz;return i.kind==="log"?Ho(Ms(n),Ms(r)):n*n+r*r}function pd(i,e){if(i.fall||i.joined||i.onTrail)return;let t,n=1/0;const r=ud(i.travel),s=hd(i.travel);for(const o of e){const a=o.d-i.d,c=o.x-i.x;if(Ms(a)<3&&Ms(c)<o.rx+.3){const h=dd(o,i.x,i.d);if(h<1&&i.air<=o.h*(o.kind==="rock"?Math.sqrt(1-h):1)+.035)return{hit:o}}const l=a/Ho(.1,s);a<0||l>ld(n,Ho(15,i.speed*1.72))||Ms(c-l*r)>o.rx+1||(t=o,n=l)}if(t&&!i.flight)return{object:t,range:n}}const rl="180",md=0,zl=1,gd=2,Hh=1,Vh=2,si=3,di=0,tn=1,jt=2,Ci=0,Dr=1,Hl=2,Vl=3,Gl=4,vd=5,$i=100,_d=101,xd=102,yd=103,Md=104,Sd=200,bd=201,Ed=202,Td=203,oc=204,ac=205,wd=206,Ad=207,Rd=208,Cd=209,Pd=210,Ld=211,Id=212,Dd=213,Ud=214,cc=0,lc=1,uc=2,zr=3,hc=4,fc=5,dc=6,pc=7,sl=0,Nd=1,Fd=2,Pi=0,Od=1,Bd=2,kd=3,zd=4,Hd=5,Vd=6,Gd=7,Wl="attached",Wd="detached",Gh=300,Hr=301,Vr=302,mc=303,gc=304,ta=306,Gn=1e3,wi=1001,ir=1002,$t=1003,Wh=1004,ms=1005,Kt=1006,Po=1007,zn=1008,Wn=1009,Xh=1010,qh=1011,Ds=1012,ol=1013,rr=1014,Pn=1015,js=1016,al=1017,cl=1018,Us=1020,Yh=35902,jh=35899,Kh=1021,$h=1022,yn=1023,Ns=1026,Fs=1027,ll=1028,ul=1029,Zh=1030,hl=1031,fl=1033,Lo=33776,Io=33777,Do=33778,Uo=33779,vc=35840,_c=35841,xc=35842,yc=35843,Mc=36196,Sc=37492,bc=37496,Ec=37808,Tc=37809,wc=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Lc=37815,Ic=37816,Dc=37817,Uc=37818,Nc=37819,Fc=37820,Oc=37821,Bc=36492,kc=36494,zc=36495,Hc=36283,Vc=36284,Gc=36285,Wc=36286,Os=2300,Bs=2301,fa=2302,Xl=2400,ql=2401,Yl=2402,Xd=2500,qd=0,Jh=1,Xc=2,Yd=3200,Qh=3201,dl=0,jd=1,Ei="",Pt="srgb",Zt="srgb-linear",Vo="linear",ht="srgb",ur=7680,jl=519,Kd=512,$d=513,Zd=514,ef=515,Jd=516,Qd=517,ep=518,tp=519,qc=35044,pl=35048,Kl="300 es",Hn=2e3,Go=2001;class Kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $l=1234567;const Ss=Math.PI/180,Gr=180/Math.PI;function Mn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function ml(i,e){return(i%e+e)%e}function np(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ip(i,e,t){return i!==e?(t-i)/(e-i):0}function bs(i,e,t){return(1-t)*i+t*e}function rp(i,e,t,n){return bs(i,e,1-Math.exp(-t*n))}function sp(i,e=1){return e-Math.abs(ml(i,e*2)-e)}function op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ap(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lp(i,e){return i+Math.random()*(e-i)}function up(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&($l=i);let e=$l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fp(i){return i*Ss}function dp(i){return i*Gr}function pp(i){return(i&i-1)===0&&i!==0}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vp(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const At={DEG2RAD:Ss,RAD2DEG:Gr,generateUUID:Mn,clamp:Je,euclideanModulo:ml,mapLinear:np,inverseLerp:ip,lerp:bs,damp:rp,pingpong:sp,smoothstep:op,smootherstep:ap,randInt:cp,randFloat:lp,randFloatSpread:up,seededRandom:hp,degToRad:fp,radToDeg:dp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:vp,normalize:lt,denormalize:Rn};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3];const f=s[o+0],d=s[o+1],p=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-a;const m=c*f+l*d+h*p+u*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const E=Math.sqrt(_),T=Math.atan2(E,m*y);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const x=a*y;if(c=c*g+f*x,l=l*g+d*x,h=h*g+p*x,u=u*g+v*x,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new U,Zl=new Ot;class Ke{constructor(e,t,n,r,s,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=r[0],g=r[3],m=r[6],y=r[1],_=r[4],x=r[7],E=r[2],T=r[5],A=r[8];return s[0]=o*v+a*y+c*E,s[3]=o*g+a*_+c*T,s[6]=o*m+a*x+c*A,s[1]=l*v+h*y+u*E,s[4]=l*g+h*_+u*T,s[7]=l*m+h*x+u*A,s[2]=f*v+d*y+p*E,s[5]=f*g+d*_+p*T,s[8]=f*m+d*x+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,p=t*u+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pa.makeScale(e,t)),this}rotate(e){return this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new Ke;function tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){const i=ks("canvas");return i.style.display="block",i}const Jl={};function zs(i){i in Jl||(Jl[i]=!0,console.warn(i))}function xp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Ql=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){const i={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?Vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zt]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:Ql,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Ql,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const it=yp();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hr;class Mp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=ks("canvas")),hr.width=e.width,hr.height=e.height;const r=hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ks("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sp=0;class gl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ma(r[o].image)):s.push(ma(r[o]))}else s=ma(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bp=0;const ga=new U;class It extends Kr{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=wi,r=wi,s=Kt,o=zn,a=yn,c=Wn,l=It.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Mn(),this.name="",this.source=new gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Gh;It.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,r=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(d+1)/2,E=(m+1)/2,T=(h+f)/4,A=(u+v)/4,L=(p+g)/4;return _>x&&_>E?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=T/n,s=A/n):x>E?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=T/r,s=L/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=A/s,r=L/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ep extends Kr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new It(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new gl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends Ep{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nf extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tp extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(is),Js.subVectors(this.max,is),fr.subVectors(e.a,is),dr.subVectors(e.b,is),pr.subVectors(e.c,is),vi.subVectors(dr,fr),_i.subVectors(pr,dr),Fi.subVectors(fr,pr);let t=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!va(t,fr,dr,pr,Js)||(t=[1,0,0,0,1,0,0,0,1],!va(t,fr,dr,pr,Js))?!1:(Qs.crossVectors(vi,_i),t=[Qs.x,Qs.y,Qs.z],va(t,fr,dr,pr,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new U,new U,new U,new U,new U,new U,new U,new U],En=new U,Zs=new mi,fr=new U,dr=new U,pr=new U,vi=new U,_i=new U,Fi=new U,is=new U,Js=new U,Qs=new U,Oi=new U;function va(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Oi.fromArray(i,s);const a=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const wp=new mi,rs=new U,_a=new U;class Dn{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);const t=rs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(rs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(_a)),this.expandByPoint(rs.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const $n=new U,xa=new U,eo=new U,xi=new U,ya=new U,to=new U,Ma=new U;class na{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xa.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(xa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(eo),a=xi.dot(this.direction),c=-xi.dot(eo),l=xi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=s*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xa).addScaledVector(eo,f),d}intersectSphere(e,t){$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),r=$n.dot($n)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,r,s){ya.subVectors(t,e),to.subVectors(n,e),Ma.crossVectors(ya,to);let o=this.direction.dot(Ma),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,e);const c=a*this.direction.dot(to.crossVectors(xi,to));if(c<0)return null;const l=a*this.direction.dot(ya.cross(xi));if(l<0||c+l>o)return null;const h=-a*xi.dot(Ma);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,p,v,g){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,p,v,g)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),s=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,Rp)}lookAt(e,t,n){const r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),yi.crossVectors(n,on),yi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),yi.crossVectors(n,on)),yi.normalize(),no.crossVectors(on,yi),r[0]=yi.x,r[4]=no.x,r[8]=on.x,r[1]=yi.y,r[5]=no.y,r[9]=on.y,r[2]=yi.z,r[6]=no.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],E=n[15],T=r[0],A=r[4],L=r[8],S=r[12],M=r[1],C=r[5],F=r[9],O=r[13],N=r[2],I=r[6],B=r[10],k=r[14],H=r[3],$=r[7],j=r[11],ie=r[15];return s[0]=o*T+a*M+c*N+l*H,s[4]=o*A+a*C+c*I+l*$,s[8]=o*L+a*F+c*B+l*j,s[12]=o*S+a*O+c*k+l*ie,s[1]=h*T+u*M+f*N+d*H,s[5]=h*A+u*C+f*I+d*$,s[9]=h*L+u*F+f*B+d*j,s[13]=h*S+u*O+f*k+d*ie,s[2]=p*T+v*M+g*N+m*H,s[6]=p*A+v*C+g*I+m*$,s[10]=p*L+v*F+g*B+m*j,s[14]=p*S+v*O+g*k+m*ie,s[3]=y*T+_*M+x*N+E*H,s[7]=y*A+_*C+x*I+E*$,s[11]=y*L+_*F+x*B+E*j,s[15]=y*S+_*O+x*k+E*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+m*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=u*g*l-v*f*l+v*c*d-a*g*d-u*c*m+a*f*m,_=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,x=h*v*l-p*u*l+p*a*d-o*v*d-h*a*m+o*u*m,E=p*u*c-h*v*c-p*a*f+o*v*f+h*a*g-o*u*g,T=t*y+n*_+r*x+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=y*A,e[1]=(v*f*s-u*g*s-v*r*d+n*g*d+u*r*m-n*f*m)*A,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*m+n*c*m)*A,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*A,e[4]=_*A,e[5]=(h*g*s-p*f*s+p*r*d-t*g*d-h*r*m+t*f*m)*A,e[6]=(p*c*s-o*g*s-p*r*l+t*g*l+o*r*m-t*c*m)*A,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*A,e[8]=x*A,e[9]=(p*u*s-h*v*s-p*n*d+t*v*d+h*n*m-t*u*m)*A,e[10]=(o*v*s-p*a*s+p*n*l-t*v*l-o*n*m+t*a*m)*A,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=E*A,e[13]=(h*v*r-p*u*r+p*n*f-t*v*f-h*n*g+t*u*g)*A,e[14]=(p*a*r-o*v*r-p*n*c+t*v*c+o*n*g-t*a*g)*A,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,p=s*u,v=o*h,g=o*u,m=a*u,y=c*l,_=c*h,x=c*u,E=n.x,T=n.y,A=n.z;return r[0]=(1-(v+m))*E,r[1]=(d+x)*E,r[2]=(p-_)*E,r[3]=0,r[4]=(d-x)*T,r[5]=(1-(f+m))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(p+_)*A,r[9]=(g-y)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=mr.set(r[0],r[1],r[2]).length();const o=mr.set(r[4],r[5],r[6]).length(),a=mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Tn.copy(this);const l=1/s,h=1/o,u=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Hn,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let p,v;if(c)p=s/(o-s),v=o*s/(o-s);else if(a===Hn)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Go)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Hn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let p,v;if(c)p=1/(o-s),v=o/(o-s);else if(a===Hn)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===Go)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const mr=new U,Tn=new qe,Ap=new U(0,0,0),Rp=new U(1,1,1),yi=new U,no=new U,on=new U,tu=new qe,nu=new Ot;class hn{constructor(e=0,t=0,n=0,r=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class rf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cp=0;const iu=new U,gr=new Ot,Zn=new qe,io=new U,ss=new U,Pp=new U,Lp=new Ot,ru=new U(1,0,0),su=new U(0,1,0),ou=new U(0,0,1),au={type:"added"},Ip={type:"removed"},vr={type:"childadded",child:null},Sa={type:"childremoved",child:null};class _t extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new U,t=new hn,n=new Ot,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ss,io,this.up):Zn.lookAt(io,ss,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(Zn),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}_t.DEFAULT_UP=new U(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new U,Jn=new U,ba=new U,Qn=new U,_r=new U,xr=new U,cu=new U,Ea=new U,Ta=new U,wa=new U,Aa=new tt,Ra=new tt,Ca=new tt;class Cn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wn.subVectors(r,t),Jn.subVectors(n,t),ba.subVectors(e,t);const o=wn.dot(wn),a=wn.dot(Jn),c=wn.dot(ba),l=Jn.dot(Jn),h=Jn.dot(ba),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Aa,s.x),o.addScaledVector(Ra,s.y),o.addScaledVector(Ca,s.z),o}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),Jn.subVectors(e,t),wn.cross(Jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),wn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;_r.subVectors(r,n),xr.subVectors(s,n),Ea.subVectors(e,n);const c=_r.dot(Ea),l=xr.dot(Ea);if(c<=0&&l<=0)return t.copy(n);Ta.subVectors(e,r);const h=_r.dot(Ta),u=xr.dot(Ta);if(h>=0&&u<=h)return t.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(_r,o);wa.subVectors(e,s);const d=_r.dot(wa),p=xr.dot(wa);if(p>=0&&d<=p)return t.copy(s);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(xr,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return cu.subVectors(s,r),a=(u-h)/(u-h+(d-p)),t.copy(r).addScaledVector(cu,a);const m=1/(g+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(_r,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=ml(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Pa(o,s,e+1/3),this.g=Pa(o,s,e),this.b=Pa(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return it.workingToColorSpace(Gt.copy(this),e),Math.round(Je(Gt.r*255,0,255))*65536+Math.round(Je(Gt.g*255,0,255))*256+Math.round(Je(Gt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,r=Gt.g,s=Gt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Pt){it.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,r=Gt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(ro);const n=bs(Mi.h,ro.h,t),r=bs(Mi.s,ro.s,t),s=bs(Mi.l,ro.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new We;We.NAMES=sf;let Dp=0;class In extends Kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Dr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class li extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new U,so=new Me;let Up=0;class Bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qc&&(e.usage=this.usage),e}}class of extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class af extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Np=0;const gn=new qe,La=new _t,yr=new U,an=new mi,os=new mi,Ft=new U;class St extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?af:of)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];os.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(an.min,os.min),an.expandByPoint(Ft),Ft.addVectors(an.max,os.max),an.expandByPoint(Ft)):(an.expandByPoint(os.min),an.expandByPoint(os.max))}an.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ft));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ft.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(e,l),Ft.add(yr)),r=Math.max(r,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new U,c[L]=new U;const l=new U,h=new U,u=new U,f=new Me,d=new Me,p=new Me,v=new U,g=new U;function m(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,L),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),a[L].add(v),a[S].add(v),a[M].add(v),c[L].add(g),c[S].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,S=y.length;L<S;++L){const M=y[L],C=M.start,F=M.count;for(let O=C,N=C+F;O<N;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const _=new U,x=new U,E=new U,T=new U;function A(L){E.fromBufferAttribute(r,L),T.copy(E);const S=a[L];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(T,S);const C=x.dot(c[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,C)}for(let L=0,S=y.length;L<S;++L){const M=y[L],C=M.start,F=M.count;for(let O=C,N=C+F;O<N;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lu=new qe,Bi=new na,oo=new Dn,uu=new U,ao=new U,co=new U,lo=new U,Ia=new U,uo=new U,hu=new U,ho=new U;class pt extends _t{constructor(e=new St,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){uo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Ia.fromBufferAttribute(u,e),o?uo.addScaledVector(Ia,h):uo.addScaledVector(Ia.sub(t),h))}t.add(uo)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!(oo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(oo,uu)===null||Bi.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(lu.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){const T=a.getX(x),A=a.getX(x+1),L=a.getX(x+2);r=fo(this,m,e,n,l,h,u,T,A,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);r=fo(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,E=_;x<E;x+=3){const T=x,A=x+1,L=x+2;r=fo(this,m,e,n,l,h,u,T,A,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,_=g+1,x=g+2;r=fo(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Fp(i,e,t,n,r,s,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===di,a),c===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ho);return l<t.near||l>t.far?null:{distance:l,point:ho.clone(),object:i}}function fo(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,ao),i.getVertexPosition(c,co),i.getVertexPosition(l,lo);const h=Fp(i,e,t,n,ao,co,lo,hu);if(h){const u=new U;Cn.getBarycoord(hu,ao,co,lo,u),r&&(h.uv=Cn.getInterpolatedAttribute(r,a,c,l,u,new Me)),s&&(h.uv1=Cn.getInterpolatedAttribute(s,a,c,l,u,new Me)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};Cn.getNormal(ao,co,lo,f.normal),h.face=f,h.barycoord=u}return h}class Ii extends St{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function p(v,g,m,y,_,x,E,T,A,L,S){const M=x/A,C=E/L,F=x/2,O=E/2,N=T/2,I=A+1,B=L+1;let k=0,H=0;const $=new U;for(let j=0;j<B;j++){const ie=j*C-O;for(let de=0;de<I;de++){const Re=de*M-F;$[v]=Re*y,$[g]=ie*_,$[m]=N,l.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(de/A),u.push(1-j/L),k+=1}}for(let j=0;j<L;j++)for(let ie=0;ie<A;ie++){const de=f+ie+I*j,Re=f+ie+I*(j+1),ze=f+(ie+1)+I*(j+1),xe=f+(ie+1)+I*j;c.push(de,Re,xe),c.push(Re,ze,xe),H+=6}a.addGroup(d,H,S),d+=H,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=Wr(i[t]);for(const r in n)e[r]=n[r]}return e}function Op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const vl={clone:Wr,merge:qt};var Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class lf extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new U,fu=new Me,du=new Me;class Yt extends lf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,fu,du),t.subVectors(du,fu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mr=-90,Sr=1;class zp extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yt(Mr,Sr,e,t);r.layers=this.layers,this.add(r);const s=new Yt(Mr,Sr,e,t);s.layers=this.layers,this.add(s);const o=new Yt(Mr,Sr,e,t);o.layers=this.layers,this.add(o);const a=new Yt(Mr,Sr,e,t);a.layers=this.layers,this.add(a);const c=new Yt(Mr,Sr,e,t);c.layers=this.layers,this.add(c);const l=new Yt(Mr,Sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class uf extends It{constructor(e=[],t=Hr,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hp extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ci});s.uniforms.tEquirect.value=t;const o=new pt(r,s),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=Kt),new zp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class ln extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vp={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Gp extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class _l{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new U;class pi{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const pu=new U,mu=new tt,gu=new tt,Wp=new U,vu=new qe,po=new U,Ua=new Dn,_u=new qe,Na=new na;class Xp extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wl,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(r),e.ray.intersectsSphere(Ua)!==!1&&(_u.copy(r).invert(),Na.copy(e.ray).applyMatrix4(_u),!(this.boundingBox!==null&&Na.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Na)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;mu.fromBufferAttribute(r.attributes.skinIndex,e),gu.fromBufferAttribute(r.attributes.skinWeight,e),pu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=gu.getComponent(s);if(o!==0){const a=mu.getComponent(s);vu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Wp.copy(pu).applyMatrix4(vu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class hf extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ia extends It{constructor(e=null,t=1,n=1,r,s,o,a,c,l=$t,h=$t,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xu=new qe,qp=new qe;class xl{constructor(e=[],t=[]){this.uuid=Mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:qp;xu.multiplyMatrices(a,t[s]),xu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new xl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ia(t,e,e,yn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new hf),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class Yc extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const br=new qe,yu=new qe,mo=[],Mu=new mi,Yp=new qe,as=new pt,cs=new Dn;class ra extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Yp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),Mu.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(Mu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),cs.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,br),yu.multiplyMatrices(n,br),as.matrixWorld=yu,as.raycast(e,mo);for(let o=0,a=mo.length;o<a;o++){const c=mo[o];c.instanceId=s,c.object=this,t.push(c)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(r*this.count),r,this.count,ll,Pn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fa=new U,jp=new U,Kp=new Ke;class ji{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Fa.subVectors(n,t).cross(jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Kp.getNormalMatrix(e),r=this.coplanarPoint(Fa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new Dn,$p=new Me(.5,.5),go=new U;class sa{constructor(e=new ji,t=new ji,n=new ji,r=new ji,s=new ji,o=new ji){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],v=s[9],g=s[10],m=s[11],y=s[12],_=s[13],x=s[14],E=s[15];if(r[0].setComponents(l-o,d-h,m-p,E-y).normalize(),r[1].setComponents(l+o,d+h,m+p,E+y).normalize(),r[2].setComponents(l+a,d+u,m+v,E+_).normalize(),r[3].setComponents(l-a,d-u,m-v,E-_).normalize(),n)r[4].setComponents(c,f,g,x).normalize(),r[5].setComponents(l-c,d-f,m-g,E-x).normalize();else if(r[4].setComponents(l-c,d-f,m-g,E-x).normalize(),t===Hn)r[5].setComponents(l+c,d+f,m+g,E+x).normalize();else if(t===Go)r[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);const t=$p.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(go.x=r.normal.x>0?e.max.x:e.min.x,go.y=r.normal.y>0?e.max.y:e.min.y,go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ff extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wo=new U,Xo=new U,Su=new qe,ls=new na,vo=new Dn,Oa=new U,bu=new U;class yl extends _t{constructor(e=new St,t=new ff){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Wo.fromBufferAttribute(t,r-1),Xo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Wo.distanceTo(Xo);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;Su.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Su);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),y=h.getX(v+1),_=_o(this,e,ls,c,m,y,v);_&&t.push(_)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=_o(this,e,ls,c,v,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=_o(this,e,ls,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=_o(this,e,ls,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _o(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(Wo.fromBufferAttribute(a,r),Xo.fromBufferAttribute(a,s),t.distanceSqToSegment(Wo,Xo,Oa,bu)>n)return;Oa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Oa);if(!(l<e.near||l>e.far))return{distance:l,point:bu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Eu=new U,Tu=new U;class Zp extends yl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Eu.fromBufferAttribute(t,r),Tu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Eu.distanceTo(Tu);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jp extends yl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class df extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wu=new qe,jc=new na,xo=new Dn,yo=new U;class pf extends _t{constructor(e=new St,t=new df){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),xo.radius+=s,e.ray.intersectsSphere(xo)===!1)return;wu.copy(r).invert(),jc.copy(e.ray).applyMatrix4(wu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);yo.fromBufferAttribute(u,g),Au(yo,g,c,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)yo.fromBufferAttribute(u,p),Au(yo,p,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Au(i,e,t,n,r,s,o){const a=jc.distanceSqToPoint(i);if(a<t){const c=new U;jc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class oa extends It{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mf extends It{constructor(e,t,n=rr,r,s,o,a=$t,c=$t,l,h=Ns,u=1){if(h!==Ns&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class gf extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qo extends St{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function y(){const x=new U,E=new U;let T=0;const A=(t-e)/n;for(let L=0;L<=s;L++){const S=[],M=L/s,C=M*(t-e)+e;for(let F=0;F<=r;F++){const O=F/r,N=O*c+a,I=Math.sin(N),B=Math.cos(N);E.x=C*I,E.y=-M*n+g,E.z=C*B,u.push(E.x,E.y,E.z),x.set(I,A,B).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-M),S.push(p++)}v.push(S)}for(let L=0;L<r;L++)for(let S=0;S<s;S++){const M=v[S][L],C=v[S+1][L],F=v[S+1][L+1],O=v[S][L+1];(e>0||S!==0)&&(h.push(M,C,O),T+=3),(t>0||S!==s-1)&&(h.push(C,F,O),T+=3)}l.addGroup(m,T,0),m+=T}function _(x){const E=p,T=new Me,A=new U;let L=0;const S=x===!0?e:t,M=x===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;const C=p;for(let F=0;F<=r;F++){const N=F/r*c+a,I=Math.cos(N),B=Math.sin(N);A.x=S*B,A.y=g*M,A.z=S*I,u.push(A.x,A.y,A.z),f.push(0,M,0),T.x=I*.5+.5,T.y=B*.5*M+.5,d.push(T.x,T.y),p++}for(let F=0;F<r;F++){const O=E+F,N=C+F;x===!0?h.push(N,N+1,O):h.push(N+1,N,O),L+=3}l.addGroup(m,L,x===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Me:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,r=[],s=[],o=[],a=new U,c=new qe;for(let d=0;d<=e;d++){const p=d/e;r[d]=this.getTangentAt(p,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Je(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Je(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ml extends Xn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qp extends Ml{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Mo=new U,Ba=new Sl,ka=new Sl,za=new Sl;class em extends Xn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Mo.subVectors(r[0],r[1]).add(r[0]),l=Mo);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Mo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ba.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),ka.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),za.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ka.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),za.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ba.calc(c),ka.calc(c),za.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ru(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function tm(i,e){const t=1-i;return t*t*e}function nm(i,e){return 2*(1-i)*i*e}function im(i,e){return i*i*e}function Es(i,e,t,n){return tm(i,e)+nm(i,t)+im(i,n)}function rm(i,e){const t=1-i;return t*t*t*e}function sm(i,e){const t=1-i;return 3*t*t*i*e}function om(i,e){return 3*(1-i)*i*i*e}function am(i,e){return i*i*i*e}function Ts(i,e,t,n,r){return rm(i,e)+sm(i,t)+om(i,n)+am(i,r)}class vf extends Xn{constructor(e=new Me,t=new Me,n=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Me){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ts(e,r.x,s.x,o.x,a.x),Ts(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cm extends Xn{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ts(e,r.x,s.x,o.x,a.x),Ts(e,r.y,s.y,o.y,a.y),Ts(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _f extends Xn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xf extends Xn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yf extends Xn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Es(e,r.x,s.x,o.x),Es(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mf extends Xn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Es(e,r.x,s.x,o.x),Es(e,r.y,s.y,o.y),Es(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sf extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Ru(a,c.x,l.x,h.x,u.x),Ru(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Me().fromArray(r))}return this}}var Yo=Object.freeze({__proto__:null,ArcCurve:Qp,CatmullRomCurve3:em,CubicBezierCurve:vf,CubicBezierCurve3:cm,EllipseCurve:Ml,LineCurve:_f,LineCurve3:xf,QuadraticBezierCurve:yf,QuadraticBezierCurve3:Mf,SplineCurve:Sf});class lm extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Yo[r.type]().fromJSON(r))}return this}}class Cu extends lm{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new _f(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new yf(this.currentPoint.clone(),new Me(e,t),new Me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new vf(this.currentPoint.clone(),new Me(e,t),new Me(n,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Sf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new Ml(e,t,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class bf extends Cu{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Cu().fromJSON(r))}return this}}function um(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Ef(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=mm(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Hs(s,o,t,a,c,l,0),o}function Ef(i,e,t,n,r){let s;if(r===wm(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Pu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Pu(o/n|0,i[o],i[o+1],s);return s&&Xr(s,s.next)&&(Gs(s),s=s.next),s}function or(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&ym(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?fm(i,n,r,s):hm(i)){e.push(c.i,i.i,l.i),Gs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=dm(or(i),e),Hs(i,e,t,n,r,s,2)):o===2&&pm(i,e,t,n,r,s):Hs(or(i),e,t,n,r,s,1);break}}}function hm(i){const e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&gs(r,a,s,c,o,l,p.x,p.y)&&Mt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fm(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Mt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),v=Math.max(a,c,l),g=Math.max(h,u,f),m=Kc(d,p,e,t,n),y=Kc(v,g,e,t,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==r&&_!==o&&gs(a,h,c,u,l,f,_.x,_.y)&&Mt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==o&&gs(a,h,c,u,l,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==r&&_!==o&&gs(a,h,c,u,l,f,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==o&&gs(a,h,c,u,l,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function dm(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Xr(n,r)&&wf(n,t,t.next,r)&&Vs(n,r)&&Vs(r,n)&&(e.push(n.i,t.i,r.i),Gs(t),Gs(t.next),t=i=r),t=t.next}while(t!==i);return or(t)}function pm(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bm(o,a)){let c=Af(o,a);o=or(o,o.next),c=or(c,c.next),Hs(o,e,t,n,r,s,0),Hs(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function mm(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Ef(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Sm(l))}r.sort(gm);for(let s=0;s<r.length;s++)t=vm(r[s],t);return t}function gm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function vm(i,e){const t=_m(i,e);if(!t)return e;const n=Af(t,i);return or(n,n.next),or(t,t.next)}function _m(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Tf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);Vs(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&xm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function xm(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function ym(i,e,t,n){let r=i;do r.z===0&&(r.z=Kc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Mm(r)}function Mm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Kc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function gs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Tf(i,e,t,n,r,s,o,a)}function bm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Em(i,e)&&(Vs(i,e)&&Vs(e,i)&&Tm(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||Xr(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function wf(i,e,t,n){const r=bo(Mt(i,e,t)),s=bo(Mt(i,e,n)),o=bo(Mt(t,n,i)),a=bo(Mt(t,n,e));return!!(r!==s&&o!==a||r===0&&So(i,t,e)||s===0&&So(i,n,e)||o===0&&So(t,i,n)||a===0&&So(t,e,n))}function So(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bo(i){return i>0?1:i<0?-1:0}function Em(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vs(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function Tm(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Af(i,e){const t=$c(i.i,i.x,i.y),n=$c(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Pu(i,e,t,n){const r=$c(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Am{static triangulate(e,t,n=2){return um(e,t,n)}}class Rr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Rr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Lu(e),Iu(n,e);let o=e.length;t.forEach(Lu);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Iu(n,t[c]);const a=Am.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Lu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Iu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class bl extends St{constructor(e=new bf([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Rm;let _,x=!1,E,T,A,L;m&&(_=m.getSpacedPoints(h),x=!0,f=!1,E=m.computeFrenetFrames(h,!1),T=new U,A=new U,L=new U),f||(g=0,d=0,p=0,v=0);const S=a.extractPoints(l);let M=S.shape;const C=S.holes;if(!Rr.isClockWise(M)){M=M.reverse();for(let oe=0,te=C.length;oe<te;oe++){const ne=C[oe];Rr.isClockWise(ne)&&(C[oe]=ne.reverse())}}function O(oe){const ne=10000000000000001e-36;let Q=oe[0];for(let pe=1;pe<=oe.length;pe++){const re=pe%oe.length,le=oe[re],Fe=le.x-Q.x,ke=le.y-Q.y,R=Fe*Fe+ke*ke,b=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(Q.x),Math.abs(Q.y)),V=ne*b*b;if(R<=V){oe.splice(re,1),pe--;continue}Q=le}}O(M),C.forEach(O);const N=C.length,I=M;for(let oe=0;oe<N;oe++){const te=C[oe];M=M.concat(te)}function B(oe,te,ne){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(te,ne)}const k=M.length;function H(oe,te,ne){let Q,pe,re;const le=oe.x-te.x,Fe=oe.y-te.y,ke=ne.x-oe.x,R=ne.y-oe.y,b=le*le+Fe*Fe,V=le*R-Fe*ke;if(Math.abs(V)>Number.EPSILON){const Y=Math.sqrt(b),se=Math.sqrt(ke*ke+R*R),Z=te.x-Fe/Y,Ce=te.y+le/Y,me=ne.x-R/se,Te=ne.y+ke/se,Pe=((me-Z)*R-(Te-Ce)*ke)/(le*R-Fe*ke);Q=Z+le*Pe-oe.x,pe=Ce+Fe*Pe-oe.y;const ae=Q*Q+pe*pe;if(ae<=2)return new Me(Q,pe);re=Math.sqrt(ae/2)}else{let Y=!1;le>Number.EPSILON?ke>Number.EPSILON&&(Y=!0):le<-Number.EPSILON?ke<-Number.EPSILON&&(Y=!0):Math.sign(Fe)===Math.sign(R)&&(Y=!0),Y?(Q=-Fe,pe=le,re=Math.sqrt(b)):(Q=le,pe=Fe,re=Math.sqrt(b/2))}return new Me(Q/re,pe/re)}const $=[];for(let oe=0,te=I.length,ne=te-1,Q=oe+1;oe<te;oe++,ne++,Q++)ne===te&&(ne=0),Q===te&&(Q=0),$[oe]=H(I[oe],I[ne],I[Q]);const j=[];let ie,de=$.concat();for(let oe=0,te=N;oe<te;oe++){const ne=C[oe];ie=[];for(let Q=0,pe=ne.length,re=pe-1,le=Q+1;Q<pe;Q++,re++,le++)re===pe&&(re=0),le===pe&&(le=0),ie[Q]=H(ne[Q],ne[re],ne[le]);j.push(ie),de=de.concat(ie)}let Re;if(g===0)Re=Rr.triangulateShape(I,C);else{const oe=[],te=[];for(let ne=0;ne<g;ne++){const Q=ne/g,pe=d*Math.cos(Q*Math.PI/2),re=p*Math.sin(Q*Math.PI/2)+v;for(let le=0,Fe=I.length;le<Fe;le++){const ke=B(I[le],$[le],re);fe(ke.x,ke.y,-pe),Q===0&&oe.push(ke)}for(let le=0,Fe=N;le<Fe;le++){const ke=C[le];ie=j[le];const R=[];for(let b=0,V=ke.length;b<V;b++){const Y=B(ke[b],ie[b],re);fe(Y.x,Y.y,-pe),Q===0&&R.push(Y)}Q===0&&te.push(R)}}Re=Rr.triangulateShape(oe,te)}const ze=Re.length,xe=p+v;for(let oe=0;oe<k;oe++){const te=f?B(M[oe],de[oe],xe):M[oe];x?(A.copy(E.normals[0]).multiplyScalar(te.x),T.copy(E.binormals[0]).multiplyScalar(te.y),L.copy(_[0]).add(A).add(T),fe(L.x,L.y,L.z)):fe(te.x,te.y,0)}for(let oe=1;oe<=h;oe++)for(let te=0;te<k;te++){const ne=f?B(M[te],de[te],xe):M[te];x?(A.copy(E.normals[oe]).multiplyScalar(ne.x),T.copy(E.binormals[oe]).multiplyScalar(ne.y),L.copy(_[oe]).add(A).add(T),fe(L.x,L.y,L.z)):fe(ne.x,ne.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){const te=oe/g,ne=d*Math.cos(te*Math.PI/2),Q=p*Math.sin(te*Math.PI/2)+v;for(let pe=0,re=I.length;pe<re;pe++){const le=B(I[pe],$[pe],Q);fe(le.x,le.y,u+ne)}for(let pe=0,re=C.length;pe<re;pe++){const le=C[pe];ie=j[pe];for(let Fe=0,ke=le.length;Fe<ke;Fe++){const R=B(le[Fe],ie[Fe],Q);x?fe(R.x,R.y+_[h-1].y,_[h-1].x+ne):fe(R.x,R.y,u+ne)}}}z(),K();function z(){const oe=r.length/3;if(f){let te=0,ne=k*te;for(let Q=0;Q<ze;Q++){const pe=Re[Q];_e(pe[2]+ne,pe[1]+ne,pe[0]+ne)}te=h+g*2,ne=k*te;for(let Q=0;Q<ze;Q++){const pe=Re[Q];_e(pe[0]+ne,pe[1]+ne,pe[2]+ne)}}else{for(let te=0;te<ze;te++){const ne=Re[te];_e(ne[2],ne[1],ne[0])}for(let te=0;te<ze;te++){const ne=Re[te];_e(ne[0]+k*h,ne[1]+k*h,ne[2]+k*h)}}n.addGroup(oe,r.length/3-oe,0)}function K(){const oe=r.length/3;let te=0;ce(I,te),te+=I.length;for(let ne=0,Q=C.length;ne<Q;ne++){const pe=C[ne];ce(pe,te),te+=pe.length}n.addGroup(oe,r.length/3-oe,1)}function ce(oe,te){let ne=oe.length;for(;--ne>=0;){const Q=ne;let pe=ne-1;pe<0&&(pe=oe.length-1);for(let re=0,le=h+g*2;re<le;re++){const Fe=k*re,ke=k*(re+1),R=te+Q+Fe,b=te+pe+Fe,V=te+pe+ke,Y=te+Q+ke;Oe(R,b,V,Y)}}}function fe(oe,te,ne){c.push(oe),c.push(te),c.push(ne)}function _e(oe,te,ne){Ne(oe),Ne(te),Ne(ne);const Q=r.length/3,pe=y.generateTopUV(n,r,Q-3,Q-2,Q-1);D(pe[0]),D(pe[1]),D(pe[2])}function Oe(oe,te,ne,Q){Ne(oe),Ne(te),Ne(Q),Ne(te),Ne(ne),Ne(Q);const pe=r.length/3,re=y.generateSideWallUV(n,r,pe-6,pe-3,pe-2,pe-1);D(re[0]),D(re[1]),D(re[3]),D(re[1]),D(re[2]),D(re[3])}function Ne(oe){r.push(c[oe*3+0]),r.push(c[oe*3+1]),r.push(c[oe*3+2])}function D(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cm(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Yo[r.type]().fromJSON(r)),new bl(n,e.options)}}const Rm={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new Me(s,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],p=e[r*3+2],v=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(f,1-p),new Me(v,1-m)]:[new Me(a,1-c),new Me(h,1-u),new Me(d,1-p),new Me(g,1-m)]}};function Cm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ar extends St{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const y=m*f-o;for(let _=0;_<l;_++){const x=_*u-s;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const _=y+l*m,x=y+l*(m+1),E=y+1+l*(m+1),T=y+1+l*m;d.push(_,x,T),d.push(x,E,T)}this.setIndex(d),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.widthSegments,e.heightSegments)}}class El extends St{constructor(e=new Mf(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new Me;let h=new U;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function v(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),y(),m()}function g(_){h=e.getPointAt(_/t,h);const x=o.normals[_],E=o.binormals[_];for(let T=0;T<=r;T++){const A=T/r*Math.PI*2,L=Math.sin(A),S=-Math.cos(A);c.x=S*x.x+L*E.x,c.y=S*x.y+L*E.y,c.z=S*x.z+L*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){const E=(r+1)*(_-1)+(x-1),T=(r+1)*_+(x-1),A=(r+1)*_+x,L=(r+1)*(_-1)+x;p.push(E,T,L),p.push(T,A,L)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)l.x=_/t,l.y=x/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new El(new Yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class kn extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qn extends kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Rf extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cf extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pm extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Eo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Im(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Du(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function Pf(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class Ks{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Dm extends Ks{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ql:s=e,a=2*t-n;break;case Yl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:o=e,c=2*n-t;break;case Yl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let E=0;E!==a;++E)s[E]=m*o[h+E]+y*o[l+E]+_*o[c+E]+x*o[u+E];return s}}class Um extends Ks{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}}class Nm extends Ks{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Un{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case Bs:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Lm(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fa,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Bs;class $r extends Un{constructor(e,t,n){super(e,t,n)}}$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Os;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;class Lf extends Un{constructor(e,t,n,r){super(e,t,n,r)}}Lf.prototype.ValueTypeName="color";class qr extends Un{constructor(e,t,n,r){super(e,t,n,r)}}qr.prototype.ValueTypeName="number";class Fm extends Ks{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t);let l=e*a;for(let h=l+a;l!==h;l+=4)Ot.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Yr extends Un{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fm(this.times,this.values,this.getValueSize(),e)}}Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zr extends Un{constructor(e,t,n){super(e,t,n)}}Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Os;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class jr extends Un{constructor(e,t,n,r){super(e,t,n,r)}}jr.prototype.ValueTypeName="vector";class Om{constructor(e="",t=-1,n=[],r=Xd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(km(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Un.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Im(c);c=Du(c,1,h),l=Du(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new qr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let f=r[u];f||(r[u]=f=[]),f.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const g=[],m=[];Pf(d,g,m,p),g.length!==0&&v.push(new u(f,g,m))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const g=[],m=[];for(let y=0;y!==f[p].morphTargets.length;++y){const _=f[p];g.push(_.time),m.push(_.morphTarget===v?1:0)}r.push(new qr(".morphTargetInfluence["+v+"]",g,m))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(jr,d+".position",f,"pos",r),n(Yr,d+".quaternion",f,"rot",r),n(jr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Bm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qr;case"vector":case"vector2":case"vector3":case"vector4":return jr;case"color":return Lf;case"quaternion":return Yr;case"bool":case"boolean":return $r;case"string":return Zr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function km(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Bm(i.type);if(i.times===void 0){const t=[],n=[];Pf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class zm{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Hm=new zm;class Jr{constructor(e){this.manager=e!==void 0?e:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ei={};class Vm extends Error{constructor(e,t){super(e),this.response=t}}class If extends Jr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ui.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ei[e]!==void 0){ei[e].push({onLoad:t,onProgress:n,onError:r});return}ei[e]=[],ei[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ei[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const g=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{v+=x.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let T=0,A=h.length;T<A;T++){const L=h[T];L.onProgress&&L.onProgress(E)}m.enqueue(x),y()}},_=>{m.error(_)})}}});return new Response(g)}else throw new Vm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ui.add(`file:${e}`,l);const h=ei[e];delete ei[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=ei[e];if(h===void 0)throw this.manager.itemError(e),l;delete ei[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Er=new WeakMap;class Gm extends Jr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ui.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Er.get(o);u===void 0&&(u=[],Er.set(o,u)),u.push({onLoad:t,onError:r})}return o}const a=ks("img");function c(){h(),t&&t(this);const u=Er.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Er.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),ui.remove(`image:${e}`);const f=Er.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Er.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ui.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Df extends Jr{constructor(e){super(e)}load(e,t,n,r){const s=new It,o=new Gm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class aa extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Wm extends aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ha=new qe,Uu=new U,Nu=new U;class Tl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),Ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xm extends Tl{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Gr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class qm extends aa{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Xm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Fu=new qe,us=new U,Va=new U;class Ym extends Tl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),us.setFromMatrixPosition(e.matrixWorld),n.position.copy(us),Va.copy(n.position),Va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Va),n.updateMatrixWorld(),r.makeTranslation(-us.x,-us.y,-us.z),Fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu,n.coordinateSystem,n.reversedDepth)}}class jm extends aa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wl extends lf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Km extends Tl{constructor(){super(new wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uf extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Km}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ws{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Nf extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Ga=new WeakMap;class $m extends Jr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ui.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Ga.has(o)===!0)r&&r(Ga.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ui.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Ga.set(c,l),ui.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ui.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Zm extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Al="\\[\\]\\.:\\/",Jm=new RegExp("["+Al+"]","g"),Rl="[^"+Al+"]",Qm="[^"+Al.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",Rl),t0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),r0=new RegExp("^"+e0+t0+n0+i0+"$"),s0=["material","materials","bones","map"];class o0{constructor(e,t,n){const r=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){const t=r0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);s0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[r];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=o0;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ff extends _l{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}function Ou(i,e,t,n){const r=a0(n);switch(t){case Kh:return i*e;case ll:return i*e/r.components*r.byteLength;case ul:return i*e/r.components*r.byteLength;case Zh:return i*e*2/r.components*r.byteLength;case hl:return i*e*2/r.components*r.byteLength;case $h:return i*e*3/r.components*r.byteLength;case yn:return i*e*4/r.components*r.byteLength;case fl:return i*e*4/r.components*r.byteLength;case Lo:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:case yc:return Math.max(i,16)*Math.max(e,8)/4;case vc:case xc:return Math.max(i,8)*Math.max(e,8)/2;case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bc:case kc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a0(i){switch(i){case Wn:case Xh:return{byteLength:1,components:1};case Ds:case qh:case js:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case rr:case ol:case Pn:return{byteLength:4,components:1};case Yh:case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);function Of(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function c0(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,cg=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,vv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Uv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Fv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,kv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:l0,alphahash_pars_fragment:u0,alphamap_fragment:h0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:v0,batching_vertex:_0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:L0,common:I0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:j0,fog_pars_fragment:K0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Q0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:rg,lights_phong_pars_fragment:sg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:cg,lights_fragment_maps:lg,lights_fragment_end:ug,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:vg,map_particle_pars_fragment:_g,metalnessmap_fragment:xg,metalnessmap_pars_fragment:yg,morphinstance_vertex:Mg,morphcolor_vertex:Sg,morphnormal_vertex:bg,morphtarget_pars_vertex:Eg,morphtarget_vertex:Tg,normal_fragment_begin:wg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Ng,opaque_fragment:Fg,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:kg,dithering_fragment:zg,dithering_pars_fragment:Hg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:jg,skinning_pars_vertex:Kg,skinning_vertex:$g,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:Qg,tonemapping_fragment:ev,tonemapping_pars_fragment:tv,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:rv,uv_pars_vertex:sv,uv_vertex:ov,worldpos_vertex:av,background_vert:cv,background_frag:lv,backgroundCube_vert:uv,backgroundCube_frag:hv,cube_vert:fv,cube_frag:dv,depth_vert:pv,depth_frag:mv,distanceRGBA_vert:gv,distanceRGBA_frag:vv,equirect_vert:_v,equirect_frag:xv,linedashed_vert:yv,linedashed_frag:Mv,meshbasic_vert:Sv,meshbasic_frag:bv,meshlambert_vert:Ev,meshlambert_frag:Tv,meshmatcap_vert:wv,meshmatcap_frag:Av,meshnormal_vert:Rv,meshnormal_frag:Cv,meshphong_vert:Pv,meshphong_frag:Lv,meshphysical_vert:Iv,meshphysical_frag:Dv,meshtoon_vert:Uv,meshtoon_frag:Nv,points_vert:Fv,points_frag:Ov,shadow_vert:Bv,shadow_frag:kv,sprite_vert:zv,sprite_frag:Hv},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Bn={basic:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:qt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:qt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:qt([Ee.points,Ee.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:qt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:qt([Ee.common,Ee.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:qt([Ee.sprite,Ee.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:qt([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:qt([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Bn.physical={uniforms:qt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const To={r:0,b:0,g:0},zi=new hn,Vv=new qe;function Gv(i,e,t,n,r,s,o){const a=new We(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const E=p(_);E===null?m(a,c):E&&E.isColor&&(m(E,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){const E=p(x);E&&(E.isCubeTexture||E.mapping===ta)?(h===void 0&&(h=new pt(new Ii(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Wr(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),zi.copy(x.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(zi)),h.material.toneMapped=it.getTransfer(E.colorSpace)!==ht,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new pt(new ar(2,2),new fn({name:"BackgroundMaterial",uniforms:Wr(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=it.getTransfer(E.colorSpace)!==ht,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,x){_.getRGB(To,cf(i)),n.buffers.color.setClear(To.r,To.g,To.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:v,addToRenderList:g,dispose:y}}function Wv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(M,C,F,O,N){let I=!1;const B=u(O,F,C);s!==B&&(s=B,l(s.object)),I=d(M,O,F,N),I&&p(M,O,F,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,x(M,C,F,O),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,F){const O=F.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let I=N[C.id];I===void 0&&(I={},N[C.id]=I);let B=I[O];return B===void 0&&(B=f(c()),I[O]=B),B}function f(M){const C=[],F=[],O=[];for(let N=0;N<t;N++)C[N]=0,F[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,C,F,O){const N=s.attributes,I=C.attributes;let B=0;const k=F.getAttributes();for(const H in k)if(k[H].location>=0){const j=N[H];let ie=I[H];if(ie===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),j===void 0||j.attribute!==ie||ie&&j.data!==ie.data)return!0;B++}return s.attributesNum!==B||s.index!==O}function p(M,C,F,O){const N={},I=C.attributes;let B=0;const k=F.getAttributes();for(const H in k)if(k[H].location>=0){let j=I[H];j===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));const ie={};ie.attribute=j,j&&j.data&&(ie.data=j.data),N[H]=ie,B++}s.attributes=N,s.attributesNum=B,s.index=O}function v(){const M=s.newAttributes;for(let C=0,F=M.length;C<F;C++)M[C]=0}function g(M){m(M,0)}function m(M,C){const F=s.newAttributes,O=s.enabledAttributes,N=s.attributeDivisors;F[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),N[M]!==C&&(i.vertexAttribDivisor(M,C),N[M]=C)}function y(){const M=s.newAttributes,C=s.enabledAttributes;for(let F=0,O=C.length;F<O;F++)C[F]!==M[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function _(M,C,F,O,N,I,B){B===!0?i.vertexAttribIPointer(M,C,F,N,I):i.vertexAttribPointer(M,C,F,O,N,I)}function x(M,C,F,O){v();const N=O.attributes,I=F.getAttributes(),B=C.defaultAttributeValues;for(const k in I){const H=I[k];if(H.location>=0){let $=N[k];if($===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){const j=$.normalized,ie=$.itemSize,de=e.get($);if(de===void 0)continue;const Re=de.buffer,ze=de.type,xe=de.bytesPerElement,z=ze===i.INT||ze===i.UNSIGNED_INT||$.gpuType===ol;if($.isInterleavedBufferAttribute){const K=$.data,ce=K.stride,fe=$.offset;if(K.isInstancedInterleavedBuffer){for(let _e=0;_e<H.locationSize;_e++)m(H.location+_e,K.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<H.locationSize;_e++)g(H.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let _e=0;_e<H.locationSize;_e++)_(H.location+_e,ie/H.locationSize,ze,j,ce*xe,(fe+ie/H.locationSize*_e)*xe,z)}else{if($.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)m(H.location+K,$.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let K=0;K<H.locationSize;K++)g(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let K=0;K<H.locationSize;K++)_(H.location+K,ie/H.locationSize,ze,j,ie*xe,ie/H.locationSize*K*xe,z)}}else if(B!==void 0){const j=B[k];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}y()}function E(){L();for(const M in n){const C=n[M];for(const F in C){const O=C[F];for(const N in O)h(O[N].object),delete O[N];delete C[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const F in C){const O=C[F];for(const N in O)h(O[N].object),delete O[N];delete C[F]}delete n[M.id]}function A(M){for(const C in n){const F=n[C];if(F[M.id]===void 0)continue;const O=F[M.id];for(const N in O)h(O[N].object),delete O[N];delete F[M.id]}}function L(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Xv(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!L)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:T}}function Yv(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new ji,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):l();else{const y=s?0:n,_=y*4;let x=m.clippingState||null;c.value=x,x=h(p,f,_,d);for(let E=0;E!==_;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function jv(i){let e=new WeakMap;function t(o,a){return a===mc?o.mapping=Hr:a===gc&&(o.mapping=Vr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===mc||a===gc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Hp(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Cr=4,Bu=[.125,.215,.35,.446,.526,.582],Zi=20,Wa=new wl,ku=new We;let Xa=null,qa=0,Ya=0,ja=!1;const Ki=(1+Math.sqrt(5))/2,Tr=1/Ki,zu=[new U(-Ki,Tr,0),new U(Ki,Tr,0),new U(-Tr,0,Ki),new U(Tr,0,Ki),new U(0,Ki,-Tr),new U(0,Ki,Tr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Kv=new U;class Hu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Kv}=s;Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,qa,Ya),this._renderer.xr.enabled=ja,e.scissorTest=!1,wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:js,format:yn,colorSpace:Zt,depthBuffer:!1},r=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$v(s)),this._blurMaterial=Zv(s,e,t)}return r}_compileMaterial(e){const t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,n,r,s){const c=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ku),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new li({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new pt(new Ii,v);let m=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,m=!0):(v.color.copy(ku),m=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));const E=this._cubeSize;wo(r,x*E,_>2?E:0,E,E),u.setRenderTarget(r),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Hr||e.mapping===Vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;wo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zu[(r-s-1)%zu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):Zi;g>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zi}`);const m=[];let y=0;for(let A=0;A<Zi;++A){const L=A/v,S=Math.exp(-L*L/2);m.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;const x=this._sizeLods[r],E=3*x*(r>_-Cr?r-_+Cr:0),T=4*(this._cubeSize-x);wo(t,E,T,3*x,2*x),c.setRenderTarget(t),c.render(u,Wa)}}function $v(i){const e=[],t=[],n=[];let r=i;const s=i-Cr+1+Bu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Cr?c=Bu[o-i+Cr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),_=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,L=T>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(S,v*p*T),_.set(f,g*p*T);const M=[T,T,T,T,T,T];x.set(M,m*p*T)}const E=new St;E.setAttribute("position",new Bt(y,v)),E.setAttribute("uv",new Bt(_,g)),E.setAttribute("faceIndex",new Bt(x,m)),e.push(E),r>Cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vu(i,e,t){const n=new sr(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Zv(i,e,t){const n=new Float32Array(Zi),r=new U(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Gu(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Wu(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function Jv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===mc||c===gc,h=c===Hr||c===Vr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Hu(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Hu(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function e_(i,e,t,n){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const E=y[_+0],T=y[_+1],A=y[_+2];f.push(E,T,T,A,A,E)}}else if(p!==void 0){const y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const E=_+0,T=_+1,A=_+2;f.push(E,T,T,A,A,E)}}else return;const g=new(tf(f)?af:of)(f,1);g.version=v;const m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function t_(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,s,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function i_(i,e,t){const n=new WeakMap,r=new tt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*T*4*u),L=new nf(A,E,T,u);L.type=Pn,L.needsUpdate=!0;const S=x*4;for(let C=0;C<u;C++){const F=m[C],O=y[C],N=_[C],I=E*T*4*C;for(let B=0;B<F.count;B++){const k=B*S;p===!0&&(r.fromBufferAttribute(F,B),A[I+k+0]=r.x,A[I+k+1]=r.y,A[I+k+2]=r.z,A[I+k+3]=0),v===!0&&(r.fromBufferAttribute(O,B),A[I+k+4]=r.x,A[I+k+5]=r.y,A[I+k+6]=r.z,A[I+k+7]=0),g===!0&&(r.fromBufferAttribute(N,B),A[I+k+8]=r.x,A[I+k+9]=r.y,A[I+k+10]=r.z,A[I+k+11]=N.itemSize===4?r.w:1)}}f={count:u,texture:L,size:new Me(E,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function r_(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Bf=new It,Xu=new mf(1,1),kf=new nf,zf=new Tp,Hf=new uf,qu=[],Yu=[],ju=new Float32Array(16),Ku=new Float32Array(9),$u=new Float32Array(4);function Qr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=qu[r];if(s===void 0&&(s=new Float32Array(r),qu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ca(i,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function l_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Ut(t,n)}}function u_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),Ut(t,n)}}function h_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;ju.set(n),i.uniformMatrix4fv(this.addr,!1,ju),Ut(t,n)}}function f_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function d_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function p_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function m_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function g_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function v_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function __(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function x_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function y_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Xu.compareFunction=ef,s=Xu):s=Bf,t.setTexture2D(e||s,r)}function M_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||zf,r)}function S_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Hf,r)}function b_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||kf,r)}function E_(i){switch(i){case 5126:return s_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return u_;case 35676:return h_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return v_;case 36295:return __;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}function T_(i,e){i.uniform1fv(this.addr,e)}function w_(i,e){const t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function A_(i,e){const t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function R_(i,e){const t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function C_(i,e){const t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function P_(i,e){const t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L_(i,e){const t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I_(i,e){i.uniform1iv(this.addr,e)}function D_(i,e){i.uniform2iv(this.addr,e)}function U_(i,e){i.uniform3iv(this.addr,e)}function N_(i,e){i.uniform4iv(this.addr,e)}function F_(i,e){i.uniform1uiv(this.addr,e)}function O_(i,e){i.uniform2uiv(this.addr,e)}function B_(i,e){i.uniform3uiv(this.addr,e)}function k_(i,e){i.uniform4uiv(this.addr,e)}function z_(i,e,t){const n=this.cache,r=e.length,s=ca(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Bf,s[o])}function H_(i,e,t){const n=this.cache,r=e.length,s=ca(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||zf,s[o])}function V_(i,e,t){const n=this.cache,r=e.length,s=ca(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Hf,s[o])}function G_(i,e,t){const n=this.cache,r=e.length,s=ca(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||kf,s[o])}function W_(i){switch(i){case 5126:return T_;case 35664:return w_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return I_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}class X_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}}class q_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W_(t.type)}}class Y_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function Zu(i,e){i.seq.push(e),i.map[e.id]=e}function j_(i,e,t){const n=i.name,r=n.length;for(Ka.lastIndex=0;;){const s=Ka.exec(n),o=Ka.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Zu(t,l===void 0?new X_(a,i,e):new q_(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Y_(a),Zu(t,u)),t=u}}}class No{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);j_(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Ju(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const K_=37297;let $_=0;function Z_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Qu=new Ke;function J_(i){it._getMatrix(Qu,it.workingColorSpace,i);const e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Vo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Z_(i.getShaderSource(e),a)}else return s}function Q_(i,e){const t=J_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ex(i,e){let t;switch(e){case Od:t="Linear";break;case Bd:t="Reinhard";break;case kd:t="Cineon";break;case zd:t="ACESFilmic";break;case Vd:t="AgX";break;case Gd:t="Neutral";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ao=new U;function tx(){it.getLuminanceCoefficients(Ao);const i=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function ix(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vs(i){return i!==""}function th(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(sx,ax)}const ox=new Map;function ax(i,e){let t=$e[e];if(t===void 0){const n=ox.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zc(t)}const cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(cx,lx)}function lx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ux(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function hx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hr:case Vr:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vr&&(e="ENVMAP_MODE_REFRACTION"),e}function dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sl:e="ENVMAP_BLENDING_MULTIPLY";break;case Nd:e="ENVMAP_BLENDING_MIX";break;case Fd:e="ENVMAP_BLENDING_ADD";break}return e}function px(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function mx(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=ux(t),l=hx(t),h=fx(t),u=dx(t),f=px(t),d=nx(t),p=ix(s),v=r.createProgram();let g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vs).join(`
`),m.length>0&&(m+=`
`)):(g=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),m=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Pi?ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Q_("linearToOutputTexel",t.outputColorSpace),tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=Zc(o),o=th(o,t),o=nh(o,t),a=Zc(a),a=th(a,t),a=nh(a,t),o=ih(o),a=ih(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+g+o,x=y+m+a,E=Ju(r,r.VERTEX_SHADER,_),T=Ju(r,r.FRAGMENT_SHADER,x);r.attachShader(v,E),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(v)||"",O=r.getShaderInfoLog(E)||"",N=r.getShaderInfoLog(T)||"",I=F.trim(),B=O.trim(),k=N.trim();let H=!0,$=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,T);else{const j=eh(r,E,"vertex"),ie=eh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+j+`
`+ie)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(B===""||k==="")&&($=!1);$&&(C.diagnostics={runnable:H,programLog:I,vertexShader:{log:B,prefix:g},fragmentShader:{log:k,prefix:m}})}r.deleteShader(E),r.deleteShader(T),L=new No(r,v),S=rx(r,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,K_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let gx=0;class vx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _x(e),t.set(e,n)),n}}class _x{constructor(e){this.id=gx++,this.code=e,this.usedTimes=0}}function xx(i,e,t,n,r,s,o){const a=new rf,c=new vx,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,F,O){const N=F.fog,I=O.geometry,B=S.isMeshStandardMaterial?F.environment:null,k=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),H=k&&k.mapping===ta?k.image.height:null,$=p[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=j!==void 0?j.length:0;let de=0;I.morphAttributes.position!==void 0&&(de=1),I.morphAttributes.normal!==void 0&&(de=2),I.morphAttributes.color!==void 0&&(de=3);let Re,ze,xe,z;if($){const Ye=Bn[$];Re=Ye.vertexShader,ze=Ye.fragmentShader}else Re=S.vertexShader,ze=S.fragmentShader,c.update(S),xe=c.getVertexShaderID(S),z=c.getFragmentShaderID(S);const K=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),fe=O.isInstancedMesh===!0,_e=O.isBatchedMesh===!0,Oe=!!S.map,Ne=!!S.matcap,D=!!k,oe=!!S.aoMap,te=!!S.lightMap,ne=!!S.bumpMap,Q=!!S.normalMap,pe=!!S.displacementMap,re=!!S.emissiveMap,le=!!S.metalnessMap,Fe=!!S.roughnessMap,ke=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,V=S.iridescence>0,Y=S.sheen>0,se=S.transmission>0,Z=ke&&!!S.anisotropyMap,Ce=R&&!!S.clearcoatMap,me=R&&!!S.clearcoatNormalMap,Te=R&&!!S.clearcoatRoughnessMap,Pe=V&&!!S.iridescenceMap,ae=V&&!!S.iridescenceThicknessMap,be=Y&&!!S.sheenColorMap,De=Y&&!!S.sheenRoughnessMap,Se=!!S.specularMap,ye=!!S.specularColorMap,Ue=!!S.specularIntensityMap,P=se&&!!S.transmissionMap,J=se&&!!S.thicknessMap,ue=!!S.gradientMap,ge=!!S.alphaMap,he=S.alphaTest>0,ee=!!S.alphaHash,we=!!S.extensions;let Xe=Pi;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const ot={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:Re,fragmentShader:ze,defines:S.defines,customVertexShaderID:xe,customFragmentShaderID:z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:_e,batchingColor:_e&&O._colorsTexture!==null,instancing:fe,instancingColor:fe&&O.instanceColor!==null,instancingMorph:fe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Zt,alphaToCoverage:!!S.alphaToCoverage,map:Oe,matcap:Ne,envMap:D,envMapMode:D&&k.mapping,envMapCubeUVHeight:H,aoMap:oe,lightMap:te,bumpMap:ne,normalMap:Q,displacementMap:f&&pe,emissiveMap:re,normalMapObjectSpace:Q&&S.normalMapType===jd,normalMapTangentSpace:Q&&S.normalMapType===dl,metalnessMap:le,roughnessMap:Fe,anisotropy:ke,anisotropyMap:Z,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:me,clearcoatRoughnessMap:Te,dispersion:b,iridescence:V,iridescenceMap:Pe,iridescenceThicknessMap:ae,sheen:Y,sheenColorMap:be,sheenRoughnessMap:De,specularMap:Se,specularColorMap:ye,specularIntensityMap:Ue,transmission:se,transmissionMap:P,thicknessMap:J,gradientMap:ue,opaque:S.transparent===!1&&S.blending===Dr&&S.alphaToCoverage===!1,alphaMap:ge,alphaTest:he,alphaHash:ee,combine:S.combine,mapUv:Oe&&v(S.map.channel),aoMapUv:oe&&v(S.aoMap.channel),lightMapUv:te&&v(S.lightMap.channel),bumpMapUv:ne&&v(S.bumpMap.channel),normalMapUv:Q&&v(S.normalMap.channel),displacementMapUv:pe&&v(S.displacementMap.channel),emissiveMapUv:re&&v(S.emissiveMap.channel),metalnessMapUv:le&&v(S.metalnessMap.channel),roughnessMapUv:Fe&&v(S.roughnessMap.channel),anisotropyMapUv:Z&&v(S.anisotropyMap.channel),clearcoatMapUv:Ce&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(S.sheenRoughnessMap.channel),specularMapUv:Se&&v(S.specularMap.channel),specularColorMapUv:ye&&v(S.specularColorMap.channel),specularIntensityMapUv:Ue&&v(S.specularIntensityMap.channel),transmissionMapUv:P&&v(S.transmissionMap.channel),thicknessMapUv:J&&v(S.thicknessMap.channel),alphaMapUv:ge&&v(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Q||ke),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Oe||ge),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:de,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Oe&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ht,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===jt,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=p[S.type];let C;if(M){const F=Bn[M];C=vl.clone(F.uniforms)}else C=S.uniforms;return C}function E(S,M){let C;for(let F=0,O=h.length;F<O;F++){const N=h[F];if(N.cacheKey===M){C=N,++C.usedTimes;break}}return C===void 0&&(C=new mx(i,M,S,s),h.push(C)),C}function T(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function yx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function oh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,p,v,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),e++,m}function a(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function c(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||Mx),n.length>1&&n.sort(f||sh),r.length>1&&r.sort(f||sh)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Sx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new oh,i.set(n,[o])):r>=s.length?(o=new oh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function bx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new We};break;case"SpotLight":t={position:new U,direction:new U,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Ex(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Tx=0;function wx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ax(i){const e=new bx,t=Ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const r=new U,s=new qe,o=new qe;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,E=0,T=0,A=0;l.sort(wx);for(let S=0,M=l.length;S<M;S++){const C=l[S],F=C.color,O=C.intensity,N=C.distance,I=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*O,u+=F.g*O,f+=F.b*O;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],O);A++}else if(C.isDirectionalLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=B,d++}else if(C.isSpotLight){const B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(F).multiplyScalar(O),B.distance=N,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;const k=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,k.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=k.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=I,x++}v++}else if(C.isRectAreaLight){const B=e.get(C);B.color.copy(F).multiplyScalar(O),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=B,g++}else if(C.isPointLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const k=C.shadow,H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=I,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=B,p++}else if(C.isHemisphereLight){const B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(O),B.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==E||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=d,L.pointLength=p,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=E,L.numLightProbes=A,n.version=Tx++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const _=l[m];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function ah(i){const e=new Ax(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Rx(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ah(i),e.set(r,[a])):s>=o.length?(a=new ah(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
}`;function Lx(i,e,t){let n=new sa;const r=new Me,s=new Me,o=new tt,a=new Cf({depthPacking:Qh}),c=new Pm,l={},h=t.maxTextureSize,u={[di]:tn,[tn]:di,[jt]:jt},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Cx,fragmentShader:Px}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new St;p.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let m=this.type;this.render=function(T,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ci),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=m!==si&&this.type===si,N=m===si&&this.type!==si;for(let I=0,B=T.length;I<B;I++){const k=T[I],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const $=H.getFrameExtents();if(r.multiply($),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/$.x),r.x=s.x*$.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/$.y),r.y=s.y*$.y,H.mapSize.y=s.y)),H.map===null||O===!0||N===!0){const ie=this.type!==si?{minFilter:$t,magFilter:$t}:{};H.map!==null&&H.map.dispose(),H.map=new sr(r.x,r.y,ie),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const j=H.getViewportCount();for(let ie=0;ie<j;ie++){const de=H.getViewport(ie);o.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),F.viewport(o),H.updateMatrices(k,ie),n=H.getFrustum(),x(A,L,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===si&&y(H,L),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function y(T,A){const L=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new sr(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,d,v,null)}function _(T,A,L,S){let M=null;const C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=M.uuid,O=A.uuid;let N=l[F];N===void 0&&(N={},l[F]=N);let I=N[O];I===void 0&&(I=M.clone(),N[O]=I,A.addEventListener("dispose",E)),M=I}if(M.visible=A.visible,M.wireframe=A.wireframe,S===si?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=i.properties.get(M);F.light=L}return M}function x(T,A,L,S,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const O=e.update(T),N=T.material;if(Array.isArray(N)){const I=O.groups;for(let B=0,k=I.length;B<k;B++){const H=I[B],$=N[H.materialIndex];if($&&$.visible){const j=_(T,$,S,M);T.onBeforeShadow(i,T,A,L,O,j,H),i.renderBufferDirect(L,null,O,j,T,H),T.onAfterShadow(i,T,A,L,O,j,H)}}}else if(N.visible){const I=_(T,N,S,M);T.onBeforeShadow(i,T,A,L,O,I,null),i.renderBufferDirect(L,null,O,I,T,null),T.onAfterShadow(i,T,A,L,O,I,null)}}const F=T.children;for(let O=0,N=F.length;O<N;O++)x(F[O],A,L,S,M)}function E(T){T.target.removeEventListener("dispose",E);for(const L in l){const S=l[L],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Ix={[cc]:lc,[uc]:dc,[hc]:pc,[zr]:fc,[lc]:cc,[dc]:uc,[pc]:hc,[fc]:zr};function Dx(i,e){function t(){let P=!1;const J=new tt;let ue=null;const ge=new tt(0,0,0,0);return{setMask:function(he){ue!==he&&!P&&(i.colorMask(he,he,he,he),ue=he)},setLocked:function(he){P=he},setClear:function(he,ee,we,Xe,ot){ot===!0&&(he*=Xe,ee*=Xe,we*=Xe),J.set(he,ee,we,Xe),ge.equals(J)===!1&&(i.clearColor(he,ee,we,Xe),ge.copy(J))},reset:function(){P=!1,ue=null,ge.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,ue=null,ge=null,he=null;return{setReversed:function(ee){if(J!==ee){const we=e.get("EXT_clip_control");ee?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),J=ee;const Xe=he;he=null,this.setClear(Xe)}},getReversed:function(){return J},setTest:function(ee){ee?K(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ee){ue!==ee&&!P&&(i.depthMask(ee),ue=ee)},setFunc:function(ee){if(J&&(ee=Ix[ee]),ge!==ee){switch(ee){case cc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=ee}},setLocked:function(ee){P=ee},setClear:function(ee){he!==ee&&(J&&(ee=1-ee),i.clearDepth(ee),he=ee)},reset:function(){P=!1,ue=null,ge=null,he=null,J=!1}}}function r(){let P=!1,J=null,ue=null,ge=null,he=null,ee=null,we=null,Xe=null,ot=null;return{setTest:function(Ye){P||(Ye?K(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Ye){J!==Ye&&!P&&(i.stencilMask(Ye),J=Ye)},setFunc:function(Ye,kt,Rt){(ue!==Ye||ge!==kt||he!==Rt)&&(i.stencilFunc(Ye,kt,Rt),ue=Ye,ge=kt,he=Rt)},setOp:function(Ye,kt,Rt){(ee!==Ye||we!==kt||Xe!==Rt)&&(i.stencilOp(Ye,kt,Rt),ee=Ye,we=kt,Xe=Rt)},setLocked:function(Ye){P=Ye},setClear:function(Ye){ot!==Ye&&(i.clearStencil(Ye),ot=Ye)},reset:function(){P=!1,J=null,ue=null,ge=null,he=null,ee=null,we=null,Xe=null,ot=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,E=null,T=null,A=new We(0,0,0),L=0,S=!1,M=null,C=null,F=null,O=null,N=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,k=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=k>=2);let $=null,j={};const ie=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Re=new tt().fromArray(ie),ze=new tt().fromArray(de);function xe(P,J,ue,ge){const he=new Uint8Array(4),ee=i.createTexture();i.bindTexture(P,ee),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ue;we++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(J+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ee}const z={};z[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(zr),ne(!1),Q(zl),K(i.CULL_FACE),oe(Ci);function K(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ce(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function fe(P,J){return u[P]!==J?(i.bindFramebuffer(P,J),u[P]=J,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function _e(P,J){let ue=d,ge=!1;if(P){ue=f.get(J),ue===void 0&&(ue=[],f.set(J,ue));const he=P.textures;if(ue.length!==he.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,we=he.length;ee<we;ee++)ue[ee]=i.COLOR_ATTACHMENT0+ee;ue.length=he.length,ge=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ue)}function Oe(P){return p!==P?(i.useProgram(P),p=P,!0):!1}const Ne={[$i]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};Ne[yd]=i.MIN,Ne[Md]=i.MAX;const D={[Sd]:i.ZERO,[bd]:i.ONE,[Ed]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(P,J,ue,ge,he,ee,we,Xe,ot,Ye){if(P===Ci){v===!0&&(ce(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),P!==vd){if(P!==g||Ye!==S){if((m!==$i||x!==$i)&&(i.blendEquation(i.FUNC_ADD),m=$i,x=$i),Ye)switch(P){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}y=null,_=null,E=null,T=null,A.set(0,0,0),L=0,g=P,S=Ye}return}he=he||J,ee=ee||ue,we=we||ge,(J!==m||he!==x)&&(i.blendEquationSeparate(Ne[J],Ne[he]),m=J,x=he),(ue!==y||ge!==_||ee!==E||we!==T)&&(i.blendFuncSeparate(D[ue],D[ge],D[ee],D[we]),y=ue,_=ge,E=ee,T=we),(Xe.equals(A)===!1||ot!==L)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ot),A.copy(Xe),L=ot),g=P,S=!1}function te(P,J){P.side===jt?ce(i.CULL_FACE):K(i.CULL_FACE);let ue=P.side===tn;J&&(ue=!ue),ne(ue),P.blending===Dr&&P.transparent===!1?oe(Ci):oe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const ge=P.stencilWrite;a.setTest(ge),ge&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),re(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function Q(P){P!==md?(K(i.CULL_FACE),P!==C&&(P===zl?i.cullFace(i.BACK):P===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),C=P}function pe(P){P!==F&&(B&&i.lineWidth(P),F=P)}function re(P,J,ue){P?(K(i.POLYGON_OFFSET_FILL),(O!==J||N!==ue)&&(i.polygonOffset(J,ue),O=J,N=ue)):ce(i.POLYGON_OFFSET_FILL)}function le(P){P?K(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Fe(P){P===void 0&&(P=i.TEXTURE0+I-1),$!==P&&(i.activeTexture(P),$=P)}function ke(P,J,ue){ue===void 0&&($===null?ue=i.TEXTURE0+I-1:ue=$);let ge=j[ue];ge===void 0&&(ge={type:void 0,texture:void 0},j[ue]=ge),(ge.type!==P||ge.texture!==J)&&($!==ue&&(i.activeTexture(ue),$=ue),i.bindTexture(P,J||z[P]),ge.type=P,ge.texture=J)}function R(){const P=j[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function me(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Te(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pe(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ae(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function be(P){Re.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Re.copy(P))}function De(P){ze.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ze.copy(P))}function Se(P,J){let ue=l.get(J);ue===void 0&&(ue=new WeakMap,l.set(J,ue));let ge=ue.get(P);ge===void 0&&(ge=i.getUniformBlockIndex(J,P.name),ue.set(P,ge))}function ye(P,J){const ge=l.get(J).get(P);c.get(J)!==ge&&(i.uniformBlockBinding(J,ge,P.__bindingPointIndex),c.set(J,ge))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,j={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,E=null,T=null,A=new We(0,0,0),L=0,S=!1,M=null,C=null,F=null,O=null,N=null,Re.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ce,bindFramebuffer:fe,drawBuffers:_e,useProgram:Oe,setBlending:oe,setMaterial:te,setFlipSided:ne,setCullFace:Q,setLineWidth:pe,setPolygonOffset:re,setScissorTest:le,activeTexture:Fe,bindTexture:ke,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Pe,texImage3D:ae,updateUBOMapping:Se,uniformBlockBinding:ye,texStorage2D:me,texStorage3D:Te,texSubImage2D:Y,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ce,scissor:be,viewport:De,reset:Ue}}function Ux(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):ks("canvas")}function v(R,b,V){let Y=1;const se=ke(R);if((se.width>V||se.height>V)&&(Y=V/Math.max(se.width,se.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(Y*se.width),Ce=Math.floor(Y*se.height);u===void 0&&(u=p(Z,Ce));const me=b?p(Z,Ce):u;return me.width=Z,me.height=Ce,me.getContext("2d").drawImage(R,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Ce+")."),me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,b,V,Y,se=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=b;if(b===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){const Ce=se?Vo:it.getTransfer(Y);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Ce===ht?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,b){let V;return R?b===null||b===rr||b===Us?V=i.DEPTH24_STENCIL8:b===Pn?V=i.DEPTH32F_STENCIL8:b===Ds&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rr||b===Us?V=i.DEPTH_COMPONENT24:b===Pn?V=i.DEPTH_COMPONENT32F:b===Ds&&(V=i.DEPTH_COMPONENT16),V}function E(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==Kt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){const b=R.target;b.removeEventListener("dispose",T),L(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),M(b)}function L(R){const b=n.get(R);if(b.__webglInit===void 0)return;const V=R.source,Y=f.get(V);if(Y){const se=Y[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(R),Object.keys(Y).length===0&&f.delete(V)}n.remove(R)}function S(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const V=R.source,Y=f.get(V);delete Y[b.__cacheKey],o.memory.textures--}function M(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let se=0;se<b.__webglFramebuffer[Y].length;se++)i.deleteFramebuffer(b.__webglFramebuffer[Y][se]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=R.textures;for(let Y=0,se=V.length;Y<se;Y++){const Z=n.get(V[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[Y])}n.remove(R)}let C=0;function F(){C=0}function O(){const R=C;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function N(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function I(R,b){const V=n.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function B(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){z(V,R,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function k(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){z(V,R,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function H(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){K(V,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const $={[Gn]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},j={[$t]:i.NEAREST,[Wh]:i.NEAREST_MIPMAP_NEAREST,[ms]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},ie={[Kd]:i.NEVER,[tp]:i.ALWAYS,[$d]:i.LESS,[ef]:i.LEQUAL,[Zd]:i.EQUAL,[ep]:i.GEQUAL,[Jd]:i.GREATER,[Qd]:i.NOTEQUAL};function de(R,b){if(b.type===Pn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kt||b.magFilter===Po||b.magFilter===ms||b.magFilter===zn||b.minFilter===Kt||b.minFilter===Po||b.minFilter===ms||b.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,j[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$t||b.minFilter!==ms&&b.minFilter!==zn||b.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Re(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));const Y=b.source;let se=f.get(Y);se===void 0&&(se={},f.set(Y,se));const Z=N(b);if(Z!==R.__cacheKey){se[Z]===void 0&&(se[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[Z].usedTimes++;const Ce=se[R.__cacheKey];Ce!==void 0&&(se[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(b)),R.__cacheKey=Z,R.__webglTexture=se[Z].texture}return V}function ze(R,b,V){return Math.floor(Math.floor(R/V)/b)}function xe(R,b,V,Y){const Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,Y,b.data);else{Z.sort((ae,be)=>ae.start-be.start);let Ce=0;for(let ae=1;ae<Z.length;ae++){const be=Z[Ce],De=Z[ae],Se=be.start+be.count,ye=ze(De.start,b.width,4),Ue=ze(be.start,b.width,4);De.start<=Se+1&&ye===Ue&&ze(De.start+De.count-1,b.width,4)===ye?be.count=Math.max(be.count,De.start+De.count-be.start):(++Ce,Z[Ce]=De)}Z.length=Ce+1;const me=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ae=0,be=Z.length;ae<be;ae++){const De=Z[ae],Se=Math.floor(De.start/4),ye=Math.ceil(De.count/4),Ue=Se%b.width,P=Math.floor(Se/b.width),J=ye,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,Ue,P,J,ue,V,Y,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function z(R,b,V){let Y=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=i.TEXTURE_3D);const se=Re(R,b),Z=b.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+V);const Ce=n.get(Z);if(Z.version!==Ce.__version||se===!0){t.activeTexture(i.TEXTURE0+V);const me=it.getPrimaries(it.workingColorSpace),Te=b.colorSpace===Ei?null:it.getPrimaries(b.colorSpace),Pe=b.colorSpace===Ei||me===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ae=v(b.image,!1,r.maxTextureSize);ae=Fe(b,ae);const be=s.convert(b.format,b.colorSpace),De=s.convert(b.type);let Se=_(b.internalFormat,be,De,b.colorSpace,b.isVideoTexture);de(Y,b);let ye;const Ue=b.mipmaps,P=b.isVideoTexture!==!0,J=Ce.__version===void 0||se===!0,ue=Z.dataReady,ge=E(b,ae);if(b.isDepthTexture)Se=x(b.format===Fs,b.type),J&&(P?t.texStorage2D(i.TEXTURE_2D,1,Se,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Se,ae.width,ae.height,0,be,De,null));else if(b.isDataTexture)if(Ue.length>0){P&&J&&t.texStorage2D(i.TEXTURE_2D,ge,Se,Ue[0].width,Ue[0].height);for(let he=0,ee=Ue.length;he<ee;he++)ye=Ue[he],P?ue&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ye.width,ye.height,be,De,ye.data):t.texImage2D(i.TEXTURE_2D,he,Se,ye.width,ye.height,0,be,De,ye.data);b.generateMipmaps=!1}else P?(J&&t.texStorage2D(i.TEXTURE_2D,ge,Se,ae.width,ae.height),ue&&xe(b,ae,be,De)):t.texImage2D(i.TEXTURE_2D,0,Se,ae.width,ae.height,0,be,De,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){P&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Se,Ue[0].width,Ue[0].height,ae.depth);for(let he=0,ee=Ue.length;he<ee;he++)if(ye=Ue[he],b.format!==yn)if(be!==null)if(P){if(ue)if(b.layerUpdates.size>0){const we=Ou(ye.width,ye.height,b.format,b.type);for(const Xe of b.layerUpdates){const ot=ye.data.subarray(Xe*we/ye.data.BYTES_PER_ELEMENT,(Xe+1)*we/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Xe,ye.width,ye.height,1,be,ot)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ye.width,ye.height,ae.depth,be,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Se,ye.width,ye.height,ae.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ye.width,ye.height,ae.depth,be,De,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Se,ye.width,ye.height,ae.depth,0,be,De,ye.data)}else{P&&J&&t.texStorage2D(i.TEXTURE_2D,ge,Se,Ue[0].width,Ue[0].height);for(let he=0,ee=Ue.length;he<ee;he++)ye=Ue[he],b.format!==yn?be!==null?P?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ye.width,ye.height,be,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Se,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ue&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ye.width,ye.height,be,De,ye.data):t.texImage2D(i.TEXTURE_2D,he,Se,ye.width,ye.height,0,be,De,ye.data)}else if(b.isDataArrayTexture)if(P){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Se,ae.width,ae.height,ae.depth),ue)if(b.layerUpdates.size>0){const he=Ou(ae.width,ae.height,b.format,b.type);for(const ee of b.layerUpdates){const we=ae.data.subarray(ee*he/ae.data.BYTES_PER_ELEMENT,(ee+1)*he/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,be,De,we)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,De,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,ae.width,ae.height,ae.depth,0,be,De,ae.data);else if(b.isData3DTexture)P?(J&&t.texStorage3D(i.TEXTURE_3D,ge,Se,ae.width,ae.height,ae.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,De,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Se,ae.width,ae.height,ae.depth,0,be,De,ae.data);else if(b.isFramebufferTexture){if(J)if(P)t.texStorage2D(i.TEXTURE_2D,ge,Se,ae.width,ae.height);else{let he=ae.width,ee=ae.height;for(let we=0;we<ge;we++)t.texImage2D(i.TEXTURE_2D,we,Se,he,ee,0,be,De,null),he>>=1,ee>>=1}}else if(Ue.length>0){if(P&&J){const he=ke(Ue[0]);t.texStorage2D(i.TEXTURE_2D,ge,Se,he.width,he.height)}for(let he=0,ee=Ue.length;he<ee;he++)ye=Ue[he],P?ue&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,be,De,ye):t.texImage2D(i.TEXTURE_2D,he,Se,be,De,ye);b.generateMipmaps=!1}else if(P){if(J){const he=ke(ae);t.texStorage2D(i.TEXTURE_2D,ge,Se,he.width,he.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,De,ae)}else t.texImage2D(i.TEXTURE_2D,0,Se,be,De,ae);g(b)&&m(Y),Ce.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function K(R,b,V){if(b.image.length!==6)return;const Y=Re(R,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const Z=n.get(se);if(se.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);const Ce=it.getPrimaries(it.workingColorSpace),me=b.colorSpace===Ei?null:it.getPrimaries(b.colorSpace),Te=b.colorSpace===Ei||Ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,be=[];for(let ee=0;ee<6;ee++)!Pe&&!ae?be[ee]=v(b.image[ee],!0,r.maxCubemapSize):be[ee]=ae?b.image[ee].image:b.image[ee],be[ee]=Fe(b,be[ee]);const De=be[0],Se=s.convert(b.format,b.colorSpace),ye=s.convert(b.type),Ue=_(b.internalFormat,Se,ye,b.colorSpace),P=b.isVideoTexture!==!0,J=Z.__version===void 0||Y===!0,ue=se.dataReady;let ge=E(b,De);de(i.TEXTURE_CUBE_MAP,b);let he;if(Pe){P&&J&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ue,De.width,De.height);for(let ee=0;ee<6;ee++){he=be[ee].mipmaps;for(let we=0;we<he.length;we++){const Xe=he[we];b.format!==yn?Se!==null?P?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Xe.width,Xe.height,Se,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,Ue,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,Xe.width,Xe.height,Se,ye,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,Ue,Xe.width,Xe.height,0,Se,ye,Xe.data)}}}else{if(he=b.mipmaps,P&&J){he.length>0&&ge++;const ee=ke(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ue,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,be[ee].width,be[ee].height,Se,ye,be[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ue,be[ee].width,be[ee].height,0,Se,ye,be[ee].data);for(let we=0;we<he.length;we++){const ot=he[we].image[ee].image;P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,ot.width,ot.height,Se,ye,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,Ue,ot.width,ot.height,0,Se,ye,ot.data)}}else{P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Se,ye,be[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ue,Se,ye,be[ee]);for(let we=0;we<he.length;we++){const Xe=he[we];P?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,Se,ye,Xe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,Ue,Se,ye,Xe.image[ee])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),Z.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ce(R,b,V,Y,se,Z){const Ce=s.convert(V.format,V.colorSpace),me=s.convert(V.type),Te=_(V.internalFormat,Ce,me,V.colorSpace),Pe=n.get(b),ae=n.get(V);if(ae.__renderTarget=b,!Pe.__hasExternalTextures){const be=Math.max(1,b.width>>Z),De=Math.max(1,b.height>>Z);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,Te,be,De,b.depth,0,Ce,me,null):t.texImage2D(se,Z,Te,be,De,0,Ce,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),re(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,se,ae.__webglTexture,0,pe(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,se,ae.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const Y=b.depthTexture,se=Y&&Y.isDepthTexture?Y.type:null,Z=x(b.stencilBuffer,se),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=pe(b);re(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Z,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{const Y=b.textures;for(let se=0;se<Y.length;se++){const Z=Y[se],Ce=s.convert(Z.format,Z.colorSpace),me=s.convert(Z.type),Te=_(Z.internalFormat,Ce,me,Z.colorSpace),Pe=pe(b);V&&re(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Te,b.width,b.height):re(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I(b.depthTexture,0);const se=Y.__webglTexture,Z=pe(b);if(b.depthTexture.format===Ns)re(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(b.depthTexture.format===Fs)re(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Oe(R){const b=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",se)};Y.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=Y}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Y=R.texture.mipmaps;Y&&Y.length>0?_e(b.__webglFramebuffer[0],R):_e(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=i.createRenderbuffer(),fe(b.__webglDepthbuffer[Y],R,!1);else{const se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Z)}}else{const Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),fe(b.__webglDepthbuffer,R,!1);else{const se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(R,b,V){const Y=n.get(R);b!==void 0&&ce(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Oe(R)}function D(R){const b=R.texture,V=n.get(R),Y=n.get(b);R.addEventListener("dispose",A);const se=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=b.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[me]=[];for(let Te=0;Te<b.mipmaps.length;Te++)V.__webglFramebuffer[me][Te]=i.createFramebuffer()}else V.__webglFramebuffer[me]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)V.__webglFramebuffer[me]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let me=0,Te=se.length;me<Te;me++){const Pe=n.get(se[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&re(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const Te=se[me];V.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[me]);const Pe=s.convert(Te.format,Te.colorSpace),ae=s.convert(Te.type),be=_(Te.internalFormat,Pe,ae,Te.colorSpace,R.isXRRenderTarget===!0),De=pe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,be,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,V.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),de(i.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)ce(V.__webglFramebuffer[me][Te],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te);else ce(V.__webglFramebuffer[me],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let me=0,Te=se.length;me<Te;me++){const Pe=se[me],ae=n.get(Pe);let be=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ae.__webglTexture),de(be,Pe),ce(V.__webglFramebuffer,R,Pe,i.COLOR_ATTACHMENT0+me,be,0),g(Pe)&&m(be)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Y.__webglTexture),de(me,b),b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)ce(V.__webglFramebuffer[Te],R,b,i.COLOR_ATTACHMENT0,me,Te);else ce(V.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,me,0);g(b)&&m(me),t.unbindTexture()}R.depthBuffer&&Oe(R)}function oe(R){const b=R.textures;for(let V=0,Y=b.length;V<Y;V++){const se=b[V];if(g(se)){const Z=y(R),Ce=n.get(se).__webglTexture;t.bindTexture(Z,Ce),m(Z),t.unbindTexture()}}}const te=[],ne=[];function Q(R){if(R.samples>0){if(re(R)===!1){const b=R.textures,V=R.width,Y=R.height;let se=i.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),me=b.length>1;if(me)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Te=R.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);const ae=n.get(b[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,se,i.NEAREST),c===!0&&(te.length=0,ne.length=0,te.push(i.COLOR_ATTACHMENT0+Pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(te.push(Z),ne.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);const ae=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pe(R){return Math.min(r.maxSamples,R.samples)}function re(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function le(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Fe(R,b){const V=R.colorSpace,Y=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Zt&&V!==Ei&&(it.getTransfer(V)===ht?(Y!==yn||se!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=I,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=Ne,this.setupRenderTarget=D,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=re}function Nx(i,e){function t(n,r=Ei){let s;const o=it.getTransfer(r);if(n===Wn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===rr)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===$h)return i.RGB;if(n===yn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===Zh)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===Lo||n===Io||n===Do||n===Uo)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===_c||n===xc||n===yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===bc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Mc||n===Sc)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===bc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ec||n===Tc||n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ec)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===kc||n===zc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Bc)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`;class Bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fn({vertexShader:Fx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends Kr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Bx,m={},y=t.getContextAttributes();let _=null,x=null;const E=[],T=[],A=new Me;let L=null;const S=new Yt;S.viewport=new tt;const M=new Yt;M.viewport=new tt;const C=[S,M],F=new Zm;let O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=E[z];return K===void 0&&(K=new Da,E[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=E[z];return K===void 0&&(K=new Da,E[z]=K),K.getGripSpace()},this.getHand=function(z){let K=E[z];return K===void 0&&(K=new Da,E[z]=K),K.getHandSpace()};function I(z){const K=T.indexOf(z.inputSource);if(K===-1)return;const ce=E[K];ce!==void 0&&(ce.update(z.inputSource,z.frame,l||o),ce.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",k);for(let z=0;z<E.length;z++){const K=T[z];K!==null&&(T[z]=null,E[z].disconnect(K))}O=null,N=null,g.reset();for(const z in m)delete m[z];e.setRenderTarget(_),d=null,f=null,u=null,r=null,x=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",B),r.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,fe=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?Fs:Ns,fe=y.stencil?Us:rr);const Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Oe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new sr(f.textureWidth,f.textureHeight,{format:yn,type:Wn,depthTexture:new mf(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new sr(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(z){for(let K=0;K<z.removed.length;K++){const ce=z.removed[K],fe=T.indexOf(ce);fe>=0&&(T[fe]=null,E[fe].disconnect(ce))}for(let K=0;K<z.added.length;K++){const ce=z.added[K];let fe=T.indexOf(ce);if(fe===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=T.length){T.push(ce),fe=Oe;break}else if(T[Oe]===null){T[Oe]=ce,fe=Oe;break}if(fe===-1)break}const _e=E[fe];_e&&_e.connect(ce)}}const H=new U,$=new U;function j(z,K,ce){H.setFromMatrixPosition(K.matrixWorld),$.setFromMatrixPosition(ce.matrixWorld);const fe=H.distanceTo($),_e=K.projectionMatrix.elements,Oe=ce.projectionMatrix.elements,Ne=_e[14]/(_e[10]-1),D=_e[14]/(_e[10]+1),oe=(_e[9]+1)/_e[5],te=(_e[9]-1)/_e[5],ne=(_e[8]-1)/_e[0],Q=(Oe[8]+1)/Oe[0],pe=Ne*ne,re=Ne*Q,le=fe/(-ne+Q),Fe=le*-ne;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Fe),z.translateZ(le),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),_e[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const ke=Ne+le,R=D+le,b=pe-Fe,V=re+(fe-Fe),Y=oe*D/R*ke,se=te*D/R*ke;z.projectionMatrix.makePerspective(b,V,Y,se,ke,R),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ie(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let K=z.near,ce=z.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),F.near=M.near=S.near=K,F.far=M.far=S.far=ce,(O!==F.near||N!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,N=F.far),F.layers.mask=z.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;const fe=z.parent,_e=F.cameras;ie(F,fe);for(let Oe=0;Oe<_e.length;Oe++)ie(_e[Oe],fe);_e.length===2?j(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),de(z,F,fe)};function de(z,K,ce){ce===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(ce.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Gr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(z){return m[z]};let Re=null;function ze(z,K){if(h=K.getViewerPose(l||o),p=K,h!==null){const ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let fe=!1;ce.length!==F.cameras.length&&(F.cameras.length=0,fe=!0);for(let D=0;D<ce.length;D++){const oe=ce[D];let te=null;if(d!==null)te=d.getViewport(oe);else{const Q=u.getViewSubImage(f,oe);te=Q.viewport,D===0&&(e.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(x))}let ne=C[D];ne===void 0&&(ne=new Yt,ne.layers.enable(D),ne.viewport=new tt,C[D]=ne),ne.matrix.fromArray(oe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(oe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(te.x,te.y,te.width,te.height),D===0&&(F.matrix.copy(ne.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),fe===!0&&F.cameras.push(ne)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(ce[0]);D&&D.isValid&&D.texture&&g.init(D,r.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ce.length;D++){const oe=ce[D].camera;if(oe){let te=m[oe];te||(te=new gf,m[oe]=te);const ne=u.getCameraImage(oe);te.sourceTexture=ne}}}}for(let ce=0;ce<E.length;ce++){const fe=T[ce],_e=E[ce];fe!==null&&_e!==void 0&&_e.update(fe,K,l||o)}Re&&Re(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}const xe=new Of;xe.setAnimationLoop(ze),this.setAnimationLoop=function(z){Re=z},this.dispose=function(){}}}const Hi=new hn,zx=new qe;function Hx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,cf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Hi.copy(x),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(Hi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Vx(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=r[y.id];x===void 0&&(p(y),x=h(y),r[y.id]=x,y.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(y,E);const T=e.render.frame;s[y.id]!==T&&(f(y),s[y.id]=T)}function h(y){const _=u();y.__bindingPointIndex=_;const x=i.createBuffer(),E=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=r[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=x.length;T<A;T++){const L=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,M=L.length;S<M;S++){const C=L[S];if(d(C,T,S,E)===!0){const F=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let I=0;I<O.length;I++){const B=O[I],k=v(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,F+N,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,E){const T=y.value,A=_+"_"+x;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const L=E[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return E[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function p(y){const _=y.uniforms;let x=0;const E=16;for(let A=0,L=_.length;A<L;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,C=S.length;M<C;M++){const F=S[M],O=Array.isArray(F.value)?F.value:[F.value];for(let N=0,I=O.length;N<I;N++){const B=O[N],k=v(B),H=x%E,$=H%k.boundary,j=H+$;x+=$,j!==0&&E-j<k.storage&&(x+=E-j),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=k.storage}}}const T=x%E;return T>0&&(x+=E-T),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}class Gx{constructor(e={}){const{canvas:t=_p(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=Pt;let T=0,A=0,L=null,S=-1,M=null;const C=new tt,F=new tt;let O=null;const N=new We(0);let I=0,B=t.width,k=t.height,H=1,$=null,j=null;const ie=new tt(0,0,B,k),de=new tt(0,0,B,k);let Re=!1;const ze=new sa;let xe=!1,z=!1;const K=new qe,ce=new U,fe=new tt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function Ne(){return L===null?H:1}let D=n;function oe(w,G){return t.getContext(w,G)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rl}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){const G="webgl2";if(D=oe(G,w),D===null)throw oe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,ne,Q,pe,re,le,Fe,ke,R,b,V,Y,se,Z,Ce,me,Te,Pe,ae,be,De,Se,ye,Ue;function P(){te=new Qv(D),te.init(),Se=new Nx(D,te),ne=new qv(D,te,e,Se),Q=new Dx(D,te),ne.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),pe=new n_(D),re=new yx,le=new Ux(D,te,Q,re,ne,Se,pe),Fe=new jv(x),ke=new Jv(x),R=new c0(D),ye=new Wv(D,R),b=new e_(D,R,pe,ye),V=new r_(D,b,R,pe),ae=new i_(D,ne,le),me=new Yv(re),Y=new xx(x,Fe,ke,te,ne,ye,me),se=new Hx(x,re),Z=new Sx,Ce=new Rx(te),Pe=new Gv(x,Fe,ke,Q,V,d,c),Te=new Lx(x,V,ne),Ue=new Vx(D,pe,ne,Q),be=new Xv(D,te,pe),De=new t_(D,te,pe),pe.programs=Y.programs,x.capabilities=ne,x.extensions=te,x.properties=re,x.renderLists=Z,x.shadowMap=Te,x.state=Q,x.info=pe}P();const J=new kx(x,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(B,k,!1))},this.getSize=function(w){return w.set(B,k)},this.setSize=function(w,G,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,k=G,t.width=Math.floor(w*H),t.height=Math.floor(G*H),X===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(B*H,k*H).floor()},this.setDrawingBufferSize=function(w,G,X){B=w,k=G,H=X,t.width=Math.floor(w*X),t.height=Math.floor(G*X),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ie)},this.setViewport=function(w,G,X,q){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,G,X,q),Q.viewport(C.copy(ie).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(de)},this.setScissor=function(w,G,X,q){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,G,X,q),Q.scissor(F.copy(de).multiplyScalar(H).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(w){Q.setScissorTest(Re=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){j=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,X=!0){let q=0;if(w){let W=!1;if(L!==null){const ve=L.texture.format;W=ve===fl||ve===hl||ve===ul}if(W){const ve=L.texture.type,Ae=ve===Wn||ve===rr||ve===Ds||ve===Us||ve===al||ve===cl,Ie=Pe.getClearColor(),Le=Pe.getClearAlpha(),He=Ie.r,Ve=Ie.g,Be=Ie.b;Ae?(p[0]=He,p[1]=Ve,p[2]=Be,p[3]=Le,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=He,v[1]=Ve,v[2]=Be,v[3]=Le,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}G&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Pe.dispose(),Z.dispose(),Ce.dispose(),re.dispose(),Fe.dispose(),ke.dispose(),V.dispose(),ye.dispose(),Ue.dispose(),Y.dispose(),J.dispose(),J.removeEventListener("sessionstart",Rt),J.removeEventListener("sessionend",Sn),Nt.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=pe.autoReset,G=Te.enabled,X=Te.autoUpdate,q=Te.needsUpdate,W=Te.type;P(),pe.autoReset=w,Te.enabled=G,Te.autoUpdate=X,Te.needsUpdate=q,Te.type=W}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){const G=w.target;G.removeEventListener("dispose",ee),we(G)}function we(w){Xe(w),re.remove(w)}function Xe(w){const G=re.get(w).programs;G!==void 0&&(G.forEach(function(X){Y.releaseProgram(X)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,X,q,W,ve){G===null&&(G=_e);const Ae=W.isMesh&&W.matrixWorld.determinant()<0,Ie=cr(w,G,X,q,W);Q.setMaterial(q,Ae);let Le=X.index,He=1;if(q.wireframe===!0){if(Le=b.getWireframeAttribute(X),Le===void 0)return;He=2}const Ve=X.drawRange,Be=X.attributes.position;let je=Ve.start*He,Qe=(Ve.start+Ve.count)*He;ve!==null&&(je=Math.max(je,ve.start*He),Qe=Math.min(Qe,(ve.start+ve.count)*He)),Le!==null?(je=Math.max(je,0),Qe=Math.min(Qe,Le.count)):Be!=null&&(je=Math.max(je,0),Qe=Math.min(Qe,Be.count));const ct=Qe-je;if(ct<0||ct===1/0)return;ye.setup(W,q,Ie,X,Le);let mt,ft=be;if(Le!==null&&(mt=R.get(Le),ft=De,ft.setIndex(mt)),W.isMesh)q.wireframe===!0?(Q.setLineWidth(q.wireframeLinewidth*Ne()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(W.isLine){let Ge=q.linewidth;Ge===void 0&&(Ge=1),Q.setLineWidth(Ge*Ne()),W.isLineSegments?ft.setMode(D.LINES):W.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else W.isPoints?ft.setMode(D.POINTS):W.isSprite&&ft.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ft.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ge=W._multiDrawStarts,xt=W._multiDrawCounts,rt=W._multiDrawCount,rn=Le?R.get(Le).bytesPerElement:1,lr=re.get(q).currentProgram.getUniforms();for(let sn=0;sn<rt;sn++)lr.setValue(D,"_gl_DrawID",sn),ft.render(Ge[sn]/rn,xt[sn])}else if(W.isInstancedMesh)ft.renderInstances(je,ct,W.count);else if(X.isInstancedBufferGeometry){const Ge=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,xt=Math.min(X.instanceCount,Ge);ft.renderInstances(je,ct,xt)}else ft.render(je,ct)};function ot(w,G,X){w.transparent===!0&&w.side===jt&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,dn(w,G,X),w.side=di,w.needsUpdate=!0,dn(w,G,X),w.side=jt):dn(w,G,X)}this.compile=function(w,G,X=null){X===null&&(X=w),m=Ce.get(X),m.init(G),_.push(m),X.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),w!==X&&w.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const q=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ve=W.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){const Ie=ve[Ae];ot(Ie,X,W),q.add(Ie)}else ot(ve,X,W),q.add(ve)}),m=_.pop(),q},this.compileAsync=function(w,G,X=null){const q=this.compile(w,G,X);return new Promise(W=>{function ve(){if(q.forEach(function(Ae){re.get(Ae).currentProgram.isReady()&&q.delete(Ae)}),q.size===0){W(w);return}setTimeout(ve,10)}te.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Ye=null;function kt(w){Ye&&Ye(w)}function Rt(){Nt.stop()}function Sn(){Nt.start()}const Nt=new Of;Nt.setAnimationLoop(kt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(w){Ye=w,J.setAnimationLoop(w),w===null?Nt.stop():Nt.start()},J.addEventListener("sessionstart",Rt),J.addEventListener("sessionend",Sn),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,G,L),m=Ce.get(w,_.length),m.init(G),_.push(m),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ze.setFromProjectionMatrix(K,Hn,G.reversedDepth),z=this.localClippingEnabled,xe=me.init(this.clippingPlanes,z),g=Z.get(w,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){const ve=x.xr.getDepthSensingMesh();ve!==null&&Ht(ve,G,-1/0,x.sortObjects)}Ht(w,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort($,j),Oe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Oe&&Pe.addToRenderList(g,w),this.info.render.frame++,xe===!0&&me.beginShadows();const X=m.state.shadowsArray;Te.render(X,w,G),xe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,W=g.transmissive;if(m.setupLights(),G.isArrayCamera){const ve=G.cameras;if(W.length>0)for(let Ae=0,Ie=ve.length;Ae<Ie;Ae++){const Le=ve[Ae];gi(q,W,w,Le)}Oe&&Pe.render(w);for(let Ae=0,Ie=ve.length;Ae<Ie;Ae++){const Le=ve[Ae];bn(g,w,Le,Le.viewport)}}else W.length>0&&gi(q,W,w,G),Oe&&Pe.render(w),bn(g,w,G);L!==null&&A===0&&(le.updateMultisampleRenderTarget(L),le.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,G),ye.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],xe===!0&&me.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ht(w,G,X,q){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ze.intersectsSprite(w)){q&&fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);const Ae=V.update(w),Ie=w.material;Ie.visible&&g.push(w,Ae,Ie,X,fe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ze.intersectsObject(w))){const Ae=V.update(w),Ie=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),fe.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),fe.copy(Ae.boundingSphere.center)),fe.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(Ie)){const Le=Ae.groups;for(let He=0,Ve=Le.length;He<Ve;He++){const Be=Le[He],je=Ie[Be.materialIndex];je&&je.visible&&g.push(w,Ae,je,X,fe.z,Be)}}else Ie.visible&&g.push(w,Ae,Ie,X,fe.z,null)}}const ve=w.children;for(let Ae=0,Ie=ve.length;Ae<Ie;Ae++)Ht(ve[Ae],G,X,q)}function bn(w,G,X,q){const W=w.opaque,ve=w.transmissive,Ae=w.transparent;m.setupLightsView(X),xe===!0&&me.setGlobalState(x.clippingPlanes,X),q&&Q.viewport(C.copy(q)),W.length>0&&nn(W,G,X),ve.length>0&&nn(ve,G,X),Ae.length>0&&nn(Ae,G,X),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function gi(w,G,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new sr(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?js:Wn,minFilter:zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ve=m.state.transmissionRenderTarget[q.id],Ae=q.viewport||C;ve.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);const Ie=x.getRenderTarget(),Le=x.getActiveCubeFace(),He=x.getActiveMipmapLevel();x.setRenderTarget(ve),x.getClearColor(N),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Oe&&Pe.render(X);const Ve=x.toneMapping;x.toneMapping=Pi;const Be=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),xe===!0&&me.setGlobalState(x.clippingPlanes,q),nn(w,X,q),le.updateMultisampleRenderTarget(ve),le.updateRenderTargetMipmap(ve),te.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Qe=0,ct=G.length;Qe<ct;Qe++){const mt=G[Qe],ft=mt.object,Ge=mt.geometry,xt=mt.material,rt=mt.group;if(xt.side===jt&&ft.layers.test(q.layers)){const rn=xt.side;xt.side=tn,xt.needsUpdate=!0,Yn(ft,X,q,Ge,xt,rt),xt.side=rn,xt.needsUpdate=!0,je=!0}}je===!0&&(le.updateMultisampleRenderTarget(ve),le.updateRenderTargetMipmap(ve))}x.setRenderTarget(Ie,Le,He),x.setClearColor(N,I),Be!==void 0&&(q.viewport=Be),x.toneMapping=Ve}function nn(w,G,X){const q=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ve=w.length;W<ve;W++){const Ae=w[W],Ie=Ae.object,Le=Ae.geometry,He=Ae.group;let Ve=Ae.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),Ie.layers.test(X.layers)&&Yn(Ie,G,X,Le,Ve,He)}}function Yn(w,G,X,q,W,ve){w.onBeforeRender(x,G,X,q,W,ve),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(x,G,X,q,w,ve),W.transparent===!0&&W.side===jt&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,x.renderBufferDirect(X,G,q,W,w,ve),W.side=di,W.needsUpdate=!0,x.renderBufferDirect(X,G,q,W,w,ve),W.side=jt):x.renderBufferDirect(X,G,q,W,w,ve),w.onAfterRender(x,G,X,q,W,ve)}function dn(w,G,X){G.isScene!==!0&&(G=_e);const q=re.get(w),W=m.state.lights,ve=m.state.shadowsArray,Ae=W.state.version,Ie=Y.getParameters(w,W.state,ve,G,X),Le=Y.getProgramCacheKey(Ie);let He=q.programs;q.environment=w.isMeshStandardMaterial?G.environment:null,q.fog=G.fog,q.envMap=(w.isMeshStandardMaterial?ke:Fe).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",ee),He=new Map,q.programs=He);let Ve=He.get(Le);if(Ve!==void 0){if(q.currentProgram===Ve&&q.lightsStateVersion===Ae)return bt(w,Ie),Ve}else Ie.uniforms=Y.getUniforms(w),w.onBeforeCompile(Ie,x),Ve=Y.acquireProgram(Ie,Le),He.set(Le,Ve),q.uniforms=Ie.uniforms;const Be=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=me.uniform),bt(w,Ie),q.needsLights=Jt(w),q.lightsStateVersion=Ae,q.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.directionalShadowMap.value=W.state.directionalShadowMap,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotShadowMap.value=W.state.spotShadowMap,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMap.value=W.state.pointShadowMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=Ve,q.uniformsList=null,Ve}function at(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=No.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function bt(w,G){const X=re.get(w);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function cr(w,G,X,q,W){G.isScene!==!0&&(G=_e),le.resetTextureUnits();const ve=G.fog,Ae=q.isMeshStandardMaterial?G.environment:null,Ie=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Zt,Le=(q.isMeshStandardMaterial?ke:Fe).get(q.envMap||Ae),He=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ve=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,Qe=!!X.morphAttributes.color;let ct=Pi;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ct=x.toneMapping);const mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=mt!==void 0?mt.length:0,Ge=re.get(q),xt=m.state.lights;if(xe===!0&&(z===!0||w!==M)){const Wt=w===M&&q.id===S;me.setState(q,w,Wt)}let rt=!1;q.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==xt.state.version||Ge.outputColorSpace!==Ie||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Le||q.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==me.numPlanes||Ge.numIntersection!==me.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==Ve||Ge.morphTargets!==Be||Ge.morphNormals!==je||Ge.morphColors!==Qe||Ge.toneMapping!==ct||Ge.morphTargetsCount!==ft)&&(rt=!0):(rt=!0,Ge.__version=q.version);let rn=Ge.currentProgram;rt===!0&&(rn=dn(q,G,W));let lr=!1,sn=!1,ts=!1;const yt=rn.getUniforms(),pn=Ge.uniforms;if(Q.useProgram(rn.program)&&(lr=!0,sn=!0,ts=!0),q.id!==S&&(S=q.id,sn=!0),lr||M!==w){Q.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),yt.setValue(D,"projectionMatrix",w.projectionMatrix),yt.setValue(D,"viewMatrix",w.matrixWorldInverse);const Qt=yt.map.cameraPosition;Qt!==void 0&&Qt.setValue(D,ce.setFromMatrixPosition(w.matrixWorld)),ne.logarithmicDepthBuffer&&yt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&yt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,sn=!0,ts=!0)}if(W.isSkinnedMesh){yt.setOptional(D,W,"bindMatrix"),yt.setOptional(D,W,"bindMatrixInverse");const Wt=W.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),yt.setValue(D,"boneTexture",Wt.boneTexture,le))}W.isBatchedMesh&&(yt.setOptional(D,W,"batchingTexture"),yt.setValue(D,"batchingTexture",W._matricesTexture,le),yt.setOptional(D,W,"batchingIdTexture"),yt.setValue(D,"batchingIdTexture",W._indirectTexture,le),yt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&yt.setValue(D,"batchingColorTexture",W._colorsTexture,le));const mn=X.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ae.update(W,X,rn),(sn||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,yt.setValue(D,"receiveShadow",W.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(pn.envMap.value=Le,pn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&G.environment!==null&&(pn.envMapIntensity.value=G.environmentIntensity),sn&&(yt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&jn(pn,ts),ve&&q.fog===!0&&se.refreshFogUniforms(pn,ve),se.refreshMaterialUniforms(pn,q,H,k,m.state.transmissionRenderTarget[w.id]),No.upload(D,at(Ge),pn,le)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(No.upload(D,at(Ge),pn,le),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&yt.setValue(D,"center",W.center),yt.setValue(D,"modelViewMatrix",W.modelViewMatrix),yt.setValue(D,"normalMatrix",W.normalMatrix),yt.setValue(D,"modelMatrix",W.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Wt=q.uniformsGroups;for(let Qt=0,ua=Wt.length;Qt<ua;Qt++){const Ni=Wt[Qt];Ue.update(Ni,rn),Ue.bind(Ni,rn)}}return rn}function jn(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Jt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,G,X){const q=re.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=G,re.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){const X=re.get(w);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0};const Nn=D.createFramebuffer();this.setRenderTarget=function(w,G=0,X=0){L=w,T=G,A=X;let q=!0,W=null,ve=!1,Ae=!1;if(w){const Le=re.get(w);if(Le.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Le.__webglFramebuffer===void 0)le.setupRenderTarget(w);else if(Le.__hasExternalTextures)le.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Be=w.depthTexture;if(Le.__boundDepthTexture!==Be){if(Be!==null&&re.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(w)}}const He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ae=!0);const Ve=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?W=Ve[G][X]:W=Ve[G],ve=!0):w.samples>0&&le.useMultisampledRTT(w)===!1?W=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[X]:W=Ve,C.copy(w.viewport),F.copy(w.scissor),O=w.scissorTest}else C.copy(ie).multiplyScalar(H).floor(),F.copy(de).multiplyScalar(H).floor(),O=Re;if(X!==0&&(W=Nn),Q.bindFramebuffer(D.FRAMEBUFFER,W)&&q&&Q.drawBuffers(w,W),Q.viewport(C),Q.scissor(F),Q.setScissorTest(O),ve){const Le=re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,X)}else if(Ae){const Le=G;for(let He=0;He<w.textures.length;He++){const Ve=re.get(w.textures[He]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+He,Ve.__webglTexture,X,Le)}}else if(w!==null&&X!==0){const Le=re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Le.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(w,G,X,q,W,ve,Ae,Ie=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){Q.bindFramebuffer(D.FRAMEBUFFER,Le);try{const He=w.textures[Ie],Ve=He.format,Be=He.type;if(!ne.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-q&&X>=0&&X<=w.height-W&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(G,X,q,W,Se.convert(Ve),Se.convert(Be),ve))}finally{const He=L!==null?re.get(L).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,G,X,q,W,ve,Ae,Ie=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(G>=0&&G<=w.width-q&&X>=0&&X<=w.height-W){Q.bindFramebuffer(D.FRAMEBUFFER,Le);const He=w.textures[Ie],Ve=He.format,Be=He.type;if(!ne.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.bufferData(D.PIXEL_PACK_BUFFER,ve.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(G,X,q,W,Se.convert(Ve),Se.convert(Be),0);const Qe=L!==null?re.get(L).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Qe);const ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await xp(D,ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ve),D.deleteBuffer(je),D.deleteSync(ct),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,X=0){const q=Math.pow(2,-X),W=Math.floor(w.image.width*q),ve=Math.floor(w.image.height*q),Ae=G!==null?G.x:0,Ie=G!==null?G.y:0;le.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Ae,Ie,W,ve),Q.unbindTexture()};const es=D.createFramebuffer(),Ui=D.createFramebuffer();this.copyTextureToTexture=function(w,G,X=null,q=null,W=0,ve=null){ve===null&&(W!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=W,W=0):ve=0);let Ae,Ie,Le,He,Ve,Be,je,Qe,ct;const mt=w.isCompressedTexture?w.mipmaps[ve]:w.image;if(X!==null)Ae=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Le=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,Ve=X.min.y,Be=X.isBox3?X.min.z:0;else{const mn=Math.pow(2,-W);Ae=Math.floor(mt.width*mn),Ie=Math.floor(mt.height*mn),w.isDataArrayTexture?Le=mt.depth:w.isData3DTexture?Le=Math.floor(mt.depth*mn):Le=1,He=0,Ve=0,Be=0}q!==null?(je=q.x,Qe=q.y,ct=q.z):(je=0,Qe=0,ct=0);const ft=Se.convert(G.format),Ge=Se.convert(G.type);let xt;G.isData3DTexture?(le.setTexture3D(G,0),xt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(le.setTexture2DArray(G,0),xt=D.TEXTURE_2D_ARRAY):(le.setTexture2D(G,0),xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),lr=D.getParameter(D.UNPACK_SKIP_PIXELS),sn=D.getParameter(D.UNPACK_SKIP_ROWS),ts=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Be);const yt=w.isDataArrayTexture||w.isData3DTexture,pn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const mn=re.get(w),Wt=re.get(G),Qt=re.get(mn.__renderTarget),ua=re.get(Wt.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let Ni=0;Ni<Le;Ni++)yt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,re.get(w).__webglTexture,W,Be+Ni),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,re.get(G).__webglTexture,ve,ct+Ni)),D.blitFramebuffer(He,Ve,Ae,Ie,je,Qe,Ae,Ie,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||re.has(w)){const mn=re.get(w),Wt=re.get(G);Q.bindFramebuffer(D.READ_FRAMEBUFFER,es),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ui);for(let Qt=0;Qt<Le;Qt++)yt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mn.__webglTexture,W,Be+Qt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mn.__webglTexture,W),pn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wt.__webglTexture,ve,ct+Qt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wt.__webglTexture,ve),W!==0?D.blitFramebuffer(He,Ve,Ae,Ie,je,Qe,Ae,Ie,D.COLOR_BUFFER_BIT,D.NEAREST):pn?D.copyTexSubImage3D(xt,ve,je,Qe,ct+Qt,He,Ve,Ae,Ie):D.copyTexSubImage2D(xt,ve,je,Qe,He,Ve,Ae,Ie);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(xt,ve,je,Qe,ct,Ae,Ie,Le,ft,Ge,mt.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(xt,ve,je,Qe,ct,Ae,Ie,Le,ft,mt.data):D.texSubImage3D(xt,ve,je,Qe,ct,Ae,Ie,Le,ft,Ge,mt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ve,je,Qe,Ae,Ie,ft,Ge,mt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ve,je,Qe,mt.width,mt.height,ft,mt.data):D.texSubImage2D(D.TEXTURE_2D,ve,je,Qe,Ae,Ie,ft,Ge,mt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,lr),D.pixelStorei(D.UNPACK_SKIP_ROWS,sn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ts),ve===0&&G.generateMipmaps&&D.generateMipmap(xt),Q.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&le.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?le.setTextureCube(w,0):w.isData3DTexture?le.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?le.setTexture2DArray(w,0):le.setTexture2D(w,0),Q.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,Q.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function la(){const i=[],e=[],t=new We;function n(c,l,h,u,f=1){t.setHex(u).multiplyScalar(f),i.push(...c,...l,...h);for(let d=0;d<3;d++)e.push(t.r,t.g,t.b)}function r(c,l,h,u,f,d=1){n(c,l,h,f,d),n(c,h,u,f,d)}function s(c,l,h,u,f,d,p){const v=c-u*.5,g=v+u,m=l-f*.5,y=m+f,_=h+d*.5,x=_-d;r([v,m,_],[g,m,_],[g,y,_],[v,y,_],p),r([g,m,x],[v,m,x],[v,y,x],[g,y,x],p),r([v,y,_],[g,y,_],[g,y,x],[v,y,x],p),r([v,m,x],[g,m,x],[g,m,_],[v,m,_],p),r([g,m,_],[g,m,x],[g,y,x],[g,y,_],p),r([v,m,x],[v,m,_],[v,y,_],[v,y,x],p)}function o(c,l,h,u,f=h,d=6){const p=new U().fromArray(l).sub(new U().fromArray(c)).normalize(),v=new U(p.y,-p.x,0);v.length()<.001&&v.set(1,0,0),v.normalize();const g=p.clone().cross(v);function m(y,_,x){const E=x*Math.PI*2/d;return new U().fromArray(y).addScaledVector(v,Math.cos(E)*_).addScaledVector(g,Math.sin(E)*_).toArray()}for(let y=0;y<d;y++)r(m(c,h,y),m(c,h,y+1),m(l,f,y+1),m(l,f,y),u)}function a(){const c=new St;return c.setAttribute("position",new st(i,3)),c.setAttribute("color",new st(e,3)),c.computeVertexNormals(),c}return{tri:n,quad:r,box:s,pole:o,bake:a}}function Pl(){return new Rf({vertexColors:!0,side:jt})}const{abs:As,min:Wx,max:Jc,sin:Xx,floor:ch}=Math,er=8.6,zt=2.55,Fo=1.35,qx=["У-у-ху!","Йе-е-ей!"];function Yx(i){const e=i.kicker;e&&(i.d>e.d+83||kr(i.route,e.x,e.d,15)?i.kicker=null:e.walker&&(e.walker.d=e.d+20.2-.74*(i.age-e.born)));const t=ch(i.d/gt);if(t===i.siteRow||i.d-t*gt<184)return;i.siteRow=t;const n=ch((t+1)/3),r=Ln(479,n,i.seed);if(t!==0&&t!==n*3-(r()<.5?1:0))return;const s=t*gt+298+r()*5;if(s-i.d<45||i.nextGate-i.metres<188)return;const o=i.x+12*Xx(i.travel);let a,c=1/0;for(const f of[0,-3.6,3.6,-6.8,6.8]){const d=o+f+r()*2.6-1.3;if([s-10,s+12,s+38].some(m=>kr(i.route,d,m,27)))continue;const p=m=>Lt(d,s+m,i.seed,i.route),v=(p(11)-p(33))/22,g=As(v-.29)*4+As(p(11)+p(33)-2*p(22))*.17+As(f)*.034;g<c&&(c=g,a=d)}if(a===void 0)return;const l=1.55+r()*.24,h=r()<.5?1:-1,u=r()<.65?{x:a+h*4.36,d:s+20.2}:null;i.kicker={x:a,d:s,h:l,sign:h,walker:u,voice:r()<.5?0:1,born:i.age,fired:0,called:!1}}function Ll(i,e,t){return!!i&&((e-i.x)/22)**2+((t-i.d-10)/51)**2<1}function Il(i,e,t,n=!1){if(!i)return 0;const r=t-i.d;if(r<=-er||r>=1.55)return 0;const s=Jc(0,(As(e-i.x)-zt)/Fo);if(s>=1)return 0;const o=r<=0?(1+r/er)**2:n?1+2*r/er:1-r/1.55;return i.h*o*(1-s)}function tr(i,e,t,n=!1){return Lt(e,t,i.seed,i.route)+Il(i.kicker,e,t,n)}function jx(i,e,t,n,r){const s=i.kicker;if(!s||s.fired||i.flight||i.onTrail||n<.55||e<5)return!1;const o=s.d-i.d,a=o/(e*n);if(o<0||a>r+5e-4&&!(i.launch&&o<er*.65)||As(i.x-s.x)>zt+.1)return!1;const c=19,l=Lt(i.x,i.d,i.seed,i.route),h=(Lt(i.x+t*c,i.d+n*c,i.seed,i.route)-l)/c,u=Wx(7.25,2*s.h/er*e)+.52+(i.launch?.17*i.launch:.72*i.charge);i.vy=h*e+u;const f=tr(i,i.x+t*e*a,s.d)-tr(i,i.x,i.d);return a<=r+5e-4?i.air=Jc(0,f-i.vy*a+4.905*a**2+.002):i.vy=Jc(i.vy,f/a+4.905*a+.3),i.planar=e,s.fired=i.age,!0}const{PI:jo,cos:Rs,sin:Ti,abs:Kx}=Math,Ws=16120319;function $x(i,e,t,n){function o(c,l){const h=c/21,u=2*jo*l/20,f=e.x+e.rx*(2*h-1),d=Ti(u)>.63?.083+.036*Rs(c*.87):0,p=(e.h-.06)*(.59-.24*h)+.014*Ti(u*8+c*.3)+d;return[f,t(f,e.d)+.19+Ti(u)*p,-e.d+Rs(u)*p]}for(let c=0;c<21;c++){for(let l=0;l<20;l++){const h=Ti(jo*(l+.5)*2/20)>.59;i.quad(o(c,l),o(c+1,l),o(c+1,l+1),o(c,l+1),h?Ws:l%3===0?4599329:6833971,.8+.32*n())}if(n()<.43){const l=o(c,1),h=[l[0]+.25+n()*.37,l[1]+n()*.24,l[2]+.3+n()*.66];i.pole(l,h,.073,4468776,.021),i.pole(h,[h[0]+.27,h[1]+.07,h[2]+.26],.019,3744277,.003),n()>.4&&i.pole(h,[h[0]+.26,h[1]+.16,h[2]-.16],.021,5647120,.006),i.pole(h,[h[0]+.5,h[1]-.08,h[2]+.18],.021,4993057,.003),i.pole([l[0],l[1]+.06,l[2]],h,.047,Ws,.025)}}for(const c of[0,21]){const l=o(c,0)[0],h=[l,t(l,e.d)+.19,-e.d];for(let u=0;u<20;u++)i.tri(h,o(c,u),o(c,u+1),12354642)}const a=o(0,0);for(let c=0;c<7;c++){const l=n()*6.28;i.pole(a,[a[0]-.22,a[1]+.55*Kx(Ti(l)),a[2]+.72*Rs(l)],.108,5849131,.02)}}function Zx(i,e,t,n){let r;for(const[o,a]of[[-.48,1],[.32,.93],[.71,.69],[.85,.61],[1,.29],[1.04,0]]){const c=[];for(let l=0;l<12;l++){const h=l*jo*2/12,u=a*(.86+.21*n()),f=e.x+e.rx*u*Rs(h),d=e.d+e.rz*u*Ti(h);c.push([f,t(f,d)+e.h*(o+.17*a*n()),-d])}if(r)for(let l=0;l<12;l++){const h=(l+1)%12,u=o>.74?Ws:5395810;i.tri(r[l],r[h],c[l],u,.7+.39*n()),i.tri(r[h],c[h],c[l],u,.81+.32*n())}r=c}}function Jx(i,e,t,n){let r;const s=e.kind==="well"?36:84,o=e.kind==="creek",a=o?-.19:-1.84,c=Array.from({length:s},()=>n());for(const[l,h,u]of[[1.23,-.09,Ws],[1.12,.12,Ws],[.98,.14,14412538],[.95,-.04,7841238],[.91,a*.73,2639211],[.86,a,1583690],[0,a,o?1280934:859449]]){const f=[];for(let d=0;d<s;d++){const p=d*2*jo/s,v=l*(1+.061*(c[d]-.5)),g=e.x+e.rx*v*Rs(p),m=e.d+e.rz*v*Ti(p),y=t(g,m)+h+.093*v*(c[d]-.5)+.058*v*Ti(8*p);f.push([g,y,-m])}if(r)for(let d=0;d<s;d++){const p=(d+1)%s;if(i.quad(r[d],r[p],f[p],f[d],u,.8+.26*n()),h===-.04&&n()>.62){const v=r[d];i.pole(v,[v[0],v[1]-.33*n()-.11,v[2]],.047,11263743,.002,4)}}r=f}if(o)for(let l=0;l<38;l++){const h=e.x+(n()-.5)*e.rx*1.25,u=e.d+(n()-.5)*.84,f=t(h,u)+a+.039;i.quad([h,f,-u],[h+.43,f,-u],[h+.28,f,-u+.044],[h+.06,f,-u+.044],8577258)}}function Qx(i,e){const t=Pl(),n=new Map;let r,s,o,a,c,l=[];return h=>{const u=Math.floor(h.x/16),f=Math.floor(h.d/16);if(r===u&&s===f&&o===h.seed&&a===h.route&&c===h.kicker)return l;c=h.kicker,r=u,s=f,o=h.seed,a=h.route,l=zh(u*16,f*16,h.seed,h.route).filter(p=>!Ll(c,p.x,p.d));const d=new Set;for(const p of l){if(Math.abs(p.x-h.x)>62||p.d<h.d-25||p.d>h.d+90||(d.add(p.seed),n.has(p.seed)))continue;const v=la(),g=Ln(p.seed,87,h.seed);(p.kind==="log"?$x:p.kind==="rock"?Zx:Jx)(v,p,e,g);const y=new pt(v.bake(),t);y.castShadow=p.h>0,y.receiveShadow=!0,i.add(y),n.set(p.seed,y)}for(const[p,v]of n)d.has(p)||(v.removeFromParent(),v.geometry.dispose(),n.delete(p));return l}}function e1(i,e,t,n,r){const c=(l,h,u=0)=>[e+r*(l+.19*h),t+h,n+u+.08*h];for(let l=-4;l<4;l++){const h=(u,f)=>c(u*(f?.042:.048),f?.28-.004*u*u:-.08,.004*u*u+(f?0:.073));i.quad(h(l,!1),h(l+1,!1),h(l+1,!0),h(l,!0),16730898,1-.015*l*l),l%2===0&&i.pole(h(l,!1),h(l,!0),.008,16745508)}i.pole(c(0,.1,.036),c(0,.36),.042,1517111,.026),i.pole(c(0,.36),c(0,1.22),.021,11127001),i.pole(c(0,.79),c(0,1.13),.025,1517111);for(const l of[-1,1])i.pole(c(0,1.17),c(l*.106,1.36),.022,16730898);i.pole(c(-.116,1.36),c(.116,1.36),.032,1517111)}function t1(i,e,t){const n=la(),r=Ln(51,Math.floor(i.d),t),s=(u,f,d=0)=>[i.x+u,e(i.x+u,i.d+f)+Il(i,i.x+u,i.d+f)+d,-i.d-f],o=[-zt-Fo,-zt-.94,-zt-.53,-zt-.13];for(let u=0;u<=24;u++)o.push(zt*(u/12-1));o.push(zt+.13,zt+.53,zt+.94,zt+Fo);const a=Array.from({length:28},(u,f)=>er*(f/27-1)).concat([.19,.47,.77,1.1,1.55]),c=a.map(u=>o.map(f=>{const d=Math.abs(f)>zt||u>0,p=u===1.55||Math.abs(f)>=zt+Fo||u<=-er+.001;return s(f,u,p?-.06:d?.012+.093*(r()-.5):.009)}));for(let u=1;u<a.length;u++)for(let f=1;f<o.length;f++){const d=f<=4||f>28||a[u]>0,p=d?12705531:15923711,v=d?.82+.17*r():.975+.025*r();n.quad(c[u-1][f-1],c[u-1][f],c[u][f],c[u][f-1],p,v)}for(let u=0;u<42;u++){const f=(u/21-1)*zt,d=f+zt/21;n.quad(s(f,-.25-.09*r(),.023),s(d,-.28,.023),s(d,0,.023),s(f,0,.023),1673949,.77+.38*r())}for(const u of[-1,1]){for(let d=0;d<25;d++){const p=-.31*(d+1),v=u*(zt-.15);n.quad(s(v,p,.023),s(v+u*.115,p,.023),s(v+u*.115,p+.31,.023),s(v,p+.31,.023),5811179,.85+.3*r());const g=m=>u*(.54+.017*m*m+.09*Math.sin(m*.64+u));for(const[m,y,_]of[[.024,.095,12836591],[0,.024,10009820]])n.quad(s(g(p)+m,p,.018),s(g(p)+y,p,.018),s(g(p+.31)+y,p+.31,.018),s(g(p+.31)+m,p+.31,.018),_)}const f=(d,p=0)=>s(u*(zt-.04+p+.12*d),-.12,d+.08*d);n.pole(f(-.07),f(1.02),.018,1980245,.013),n.pole(f(.52),f(.67),.02,16741929),n.quad(f(.75),f(.98),f(1.02,.16),f(.77,.15),16732958),n.tri(f(1.02,.16),f(.84,.47),f(.77,.15),16738075)}const l=i.x-i.sign*4.18,h=i.d-2.23;return e1(n,l,e(l,h),-h,-i.sign),n.bake()}function n1(i,e,t){const n=Pl();n.onBeforeCompile=o=>{o.uniforms.grain={value:t},o.vertexShader=`varying vec2 faceUV;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
faceUV=position.xz;`),o.fragmentShader=`varying vec2 faceUV; uniform sampler2D grain;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 packedSnow=texture2D(grain,faceUV*.47).rg-.5;
      outgoingLight*=1.+.21*packedSnow.r+.17*packedSnow.g;
      #include <opaque_fragment>`)};let r,s;return o=>{r!==o.kicker&&(s&&(s.removeFromParent(),s.geometry.dispose(),s=null),r=o.kicker,r&&(s=new pt(t1(r,e,o.seed),n),s.castShadow=s.receiveShadow=!0,i.add(s))),s&&(s.visible=r.d>o.d-8)}}const{atan:lh,exp:i1,max:Ko,min:Cs,tanh:r1}=Math,$o=i=>{const e=Ko(0,Cs(1,i));return e*e*(3-2*e)};function Vf(){return{flex:0,velocity:0,pitch:0,impact:0,recovery:0,cushion:0,turn:0,rate:0,tap:0,until:0,yaw:0}}function s1(i,e,t,n,r,s,o,a){const c=i.stance;let l=0,h=0;if(!i.flight){const u=1.65+Cs(1.47,i.speed*.084),f=Lt(i.x+t*u,i.d+n*u,i.seed,i.route),d=Lt(i.x-t*u,i.d-n*u,i.seed,i.route),p=(f-d)/(2*u),v=(s-o)/1.7,g=r-a-(f+d)*.5,m=r-(s+o)*.5,y=$o(i.speed/11),_=.87*g-.24*m+.82*(v-p);l=y*(_>0?.12:.071)*r1(_/(_>0?.145:.11)),h=lh(v)-lh(.55*p-.45*Li*n)}if(c.velocity+=e*(324*(l-c.flex)-32*c.velocity),c.flex+=e*c.velocity,c.pitch+=(Ko(-.39,Cs(.39,h))-c.pitch)*(1-i1(-16*e)),c.impact){c.recovery+=e;const u=Cs(1,c.recovery/.13);c.cushion=c.impact*u*(2-u)*(1-$o((c.recovery-.13)/.29)),c.cushion||(c.impact=0)}}function o1(){const i=["x","d","air","flight","vy","heading","travel","speed","edge","turnRate","charge","skid"],e=["flex","velocity","pitch","yaw","cushion"],t={stance:{}},n={stance:{}};function r(o){for(const a of i)t[a]=o[a];for(const a of e)t.stance[a]=o.stance[a]}function s(o,a){for(const c of i)n[c]=t[c]+a*(o[c]-t[c]);for(const c of e)n.stance[c]=t.stance[c]+a*(o.stance[c]-t.stance[c]);return n}return{remember:r,sample:s}}function a1(i,e,t,n){const r=i.stance;if(!i.flight){r.turn=r.rate=r.tap=r.until=r.yaw=0;return}const s=e||(i.flight<r.until?r.tap:0),o=s?17:15,a=Ko(-1,Cs(1,s-r.turn));r.rate+=t*(o*o*a-2*o*r.rate),r.turn+=t*r.rate;const c=Ko(0,-i.vy-n*i.planar),l=$o(i.flight/.14)*$o(i.air/(.23+.24*c));r.yaw=.61*r.turn*l}const{min:c1,max:l1,abs:u1,cos:h1,sin:uh,PI:f1,floor:Ps}=Math,An=16251903,cn=3292497,Pr=9149361,Zo=1526662,Xs=16732695,Vn=60;function Gf(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));const r=new oa(n);return r.colorSpace=Pt,r.anisotropy=4,r}function d1(){const i=Gf(128,128,e=>{e.fillStyle="#ff331e2b",e.fillRect(0,0,128,128),e.strokeStyle="#fe2710",e.lineWidth=3;for(let t=0;t<=128;t+=16)e.beginPath(),e.moveTo(t,0),e.lineTo(t,128),e.moveTo(0,t),e.lineTo(128,t),e.stroke();e.fillStyle="#f22119",e.fillRect(0,0,128,9),e.fillRect(0,122,128,6)});return i.wrapS=Gn,new li({map:i,transparent:!0,side:jt,depthWrite:!1,forceSinglePass:!0})}function p1(i){const e={};return(t,n,r="#0762bc")=>{if(!e[t]){const s=Gf(640,144,o=>{o.fillStyle="#fff",o.fillRect(0,0,640,144),o.fillStyle=r,o.fillRect(6,6,628,132),o.fillStyle="white",o.font='900 62px "Onest Variable", sans-serif',o.textBaseline="middle",o.textAlign="center",o.fillText(n,320,75,582)});e[t]=new li({map:s}),e[t].onBeforeCompile=i}return e[t]}}function Qc(i,e,t,n,r,s,o=0){const a=new pt(new ar(s,s*.225),e);a.position.set(t,n,-r),a.rotation.y=o,i.add(a)}function m1(i,e,t,n,r,s,o,a){const c=[],l=[],h=[],u=(d,p)=>un(i,p)+d*(Or+.5);for(const d of[-1,1])for(let p=t;p<n;p+=3){if(p<33||p>dt-12||(p+(d>0?36:0))%90>=57)continue;const v=u(d,p),g=u(d,p+3),m=i.d+p,y=e(v,m),_=e(g,m+3),x=c.length/3;c.push(v,y+.11,-m,g,_+.11,-m-3,g,_+1.24,-m-3,v,y+1.24,-m),l.push(x,x+1,x+2,x,x+2,x+3),h.push(0,0,3,0,3,1,0,1),s.pole([v,y-.05,-m],[v+.09*d,y+1.46,-m],.04,Xs),(p+(d>0?36:0))%90===54&&s.pole([g,_-.05,-m-3],[g,_+1.46,-m-3],.04,Xs)}if(c.length){const d=new St;d.setAttribute("position",new st(c,3)),d.setAttribute("uv",new st(h,2)),d.setIndex(l),r.add(new pt(d,o))}const f=t/Vn;for(const d of[-1,1]){const p=t+12;if(p>dt-20||f>0&&f%2!==0)continue;const v=f===0?i.x+d*7:u(d,p),g=i.d+p,m=e(v,g),y=f===0?d===i.sign?a("entry"+d,d>0?"СИНЯЯ  1   ↗":"↖   СИНЯЯ  1"):a("woods","ПРЯМО  •  ЛЕС","#106456"):f%6===2?a("join","СЛИЯНИЕ ТРАСС","#cd3b1a"):a("blue","●   СИНЯЯ   1");s.pole([v,m-.15,-g],[v,m+2.7,-g],.065,Pr),s.box(v,m+.58,-g,.31,1.3,.31,Zo),Qc(r,y,v,m+2.55,g,3.8,-d*.22)}}function g1(){const i=la();i.pole([0,5.1,0],[0,2.1,0],.065,cn),i.box(0,5.1,0,.24,.14,.56,cn),i.box(0,2.1,0,2.6,.096,.096,Pr);for(const e of[-1,1])i.pole([e*1.25,2.1,0],[e*1.25,.04,0],.052,Pr),i.pole([e*1.25,.04,0],[e*1.25,.04,.45],.055,cn);i.box(0,.01,.15,2.56,.16,.73,cn),i.box(0,.43,-.14,2.58,.78,.13,Zo),i.box(0,.51,.55,2.6,.077,.085,Pr),i.box(0,.84,-.14,2.59,.083,.15,An);for(let e=-1;e<2;e++)i.box(e*.81,.095,.15,.77,.07,.6,3492968),i.pole([e*.81,.5,.55],[e*.81,-.65,.69],.033,Pr),i.box(e*.81,-.65,.69,.65,.063,.071,cn);return i.bake()}function v1(i,e,t,n){function r(u){const f=un(i,u)-i.sign*23.2,d=i.d+u;return[f,e(f,d)+11.4,-d]}const s=r(t),o=r(t+Vn),[a,c,l]=s;n.pole([a,c-12,l],s,.37,Pr,.23,10),n.box(a,c-10.63,l,1.2,2.38,1.2,Xs),n.box(a,c-.51,l,5.42,.4,.48,cn),n.box(a,c-.27,l,5.53,.1,.56,An);for(const u of[-1,1]){n.pole([a,c-2.8,l],[a+u*1.96,c-.5,l],.086,cn);for(let f=-1;f<=1;f++)n.pole([a+u*2-.21,c-.18,l+f*.43],[a+u*2+.21,c-.18,l+f*.43],.2,cn,.2,9)}function h(u,f){return[a+f*2+u*(o[0]-a),c+u*(o[1]-c)-5.9*u*(1-u),l-u*Vn]}for(const u of[-1,1])for(let f=0;f<10;f++)n.pole(h(f/10,u),h((f+1)/10,u),.034,cn,.034,4);return{cable:h,angle:Math.atan2(a-o[0],Vn)}}function hh(i,e,t,n,r,s,o,a,c){const l=r*.79,h=n+l/2,u=t+s+r*.24;i.box(e,t+s/2-1.6,n,r,s+3.2,l,o),i.box(e,t+1,n,r+.14,2.5,l+.15,cn),i.box(e,t+.9,h+.47,1.9,3.2,.35,4469551),i.box(e,t+.81,h+.66,1.45,3.1,.09,1385274),i.box(e,t+1.6,h+.75,1.1,1.09,.04,16763766),i.box(e,t+2.7,h+1.08,3.18,.25,2.35,a),i.box(e,t+2.88,h+1.08,3.26,.15,2.4,An);for(const d of[-1,1])i.box(e+d*1.35,t+.65,h+2,.16,4.14,.16,a);i.box(e,t+s-.23,n,r+.28,.5,l+.38,a),i.tri([e-r/2,t+s-.1,h],[e+r/2,t+s-.1,h],[e,u,h],a);for(const d of[-1,1]){const p=e+d*(r/2+.63);i.quad([p,t+s-.3,h+.8],[e,u,h+.8],[e,u,n-l/2-.8],[p,t+s-.3,n-l/2-.8],An),i.pole([p,t+s-.3,h+.8],[e,u,h+.8],.18,a,.18,4),i.box(e+d*(r/2-.12),t+s/2,h+.07,.28,s,.28,a);for(let v=1;v<s-1.6;v+=2.66){const g=Ps(l/3);for(let m=0;m<g;m++){const y=e+d*r/2,_=n+(m+.5-.5*g)*l/g;i.box(y,t+v+.34,_,.32,1.66,1.7,a),i.box(y+d*.15,t+v+.34,_,.09,1.41,1.42,2440536),i.box(y+d*.24,t+v-.48,_,.37,.09,1.78,An)}}}i.box(e+r*.29,u-.38,n-.4,1.03,3,.77,7421748),i.box(e+r*.29,u+1.12,n-.4,1.23,.23,.91,An);const f=Ps(r/2.5);for(let d=0;d<s-1.8;d+=2.66){for(let p=0;p<f;p++){const v=e+(p+.5-f/2)*r/f,g=t+d+1.34,m=(c+p+Ps(d))%3===0?16761456:2572640;i.box(v,g,h+.12,1.63,1.65,.15,a),i.box(v,g,h+.21,1.37,1.34,.045,m),i.box(v,g,h+.25,.085,1.43,.052,15129807),i.box(v,g+.37,h+.26,1.38,.074,.051,6572345),i.box(v,g-.8,h+.22,1.76,.12,.43,An)}if(d>0&&c%2===0){i.box(e,t+d+.19,h+.49,r*.96,.14,1.05,An),i.box(e,t+d+.64,h+1,r*.96,.096,.08,a);for(let p=0;p<r;p++)i.box(e+p-r*.45,t+d+.41,h+1,.057,.56,.05,a)}}}function _1(i,e,t,n,r){const s=un(i,dt),o=i.d+dt;e(s,o);const a=[13195060,13942433,10372138,14992006,7424054];for(let f=0;f<3;f++)for(let d=-3;d<=3;d++){if(f===0&&d===-i.sign)continue;const p=s+d*18+f%2*8,v=o+40+f*18+5*uh(d*8+f),g=d+3+f*8;hh(n,p,e(p,v),-v,12+3*uh(d*13+2*f),8+f*6+3*h1(d*4+f),a[g%5],g%2?5583401:2703181,g)}for(const f of[-1,1]){const d=s+f*6,p=e(d,o+22);n.box(d,p+3.46,-o-22,.74,7.2,.72,cn),n.box(d,p+1,-o-22,1.04,2.45,1.06,Xs);const v=s+f*39;hh(n,v,e(v,o+8),-o-8,12,8,13199921,4532776,4)}const c=e(s,o+22);n.box(s,c+6.6,-o-22,13.15,2.48,.65,Zo),n.box(s,c+7.92,-o-22,13.42,.19,.84,An),Qc(t,r("finish","Ш Е Р Е Г Е Ш","#0b407b"),s,c+6.62,o+21.6,10.6);const l=un(i,Vn*24)-i.sign*23.2,h=i.d+Vn*24,u=e(l,h);n.box(l,u+5.4,-h,6.6,12,8.4,cn),n.box(l,u+10.65,-h,11.4,3.37,13.6,12924962),n.box(l,u+12.46,-h,11.65,.35,13.9,An),n.box(l,u+8.77,-h,10.13,.97,12.2,2443623),Qc(t,r("lift","ПОДЪЁМНИК","#bc321e"),l,u+10.8,h-6.84,8.3);for(let f=-18;f<18;f++){const d=c+9.4+.008*f*f;n.pole([s+f,d,-o-20],[s+f+1,c+9.4+.008*(f+1)**2,-o-20],.021,cn,.021,3),n.tri([s+f,d,-o-20],[s+f+.72,d,-o-20],[s+f+.41,d-.72,-o-20],[Xs,An,Zo][(f+18)%3])}}function x1(i,e){const t=Pl(),n=d1(),r=new ra(g1(),t,48);r.frustumCulled=!1,r.count=0,i.add(r);const s=new Map,o=new qe;let a;const c={value:new U};for(const h of[t,n])h.onBeforeCompile=u=>{u.uniforms.boardAt=c,u.vertexShader=`varying vec3 vEquipment;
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
      `))};const l=p1(n.onBeforeCompile);return h=>{const u=h.route,f=u?h.d-u.d:-500,d=u&&u1(un(u,f)-h.x)<164;c.value.set(h.x,0,-h.d);const p=d?l1(0,Ps((f-46)/Vn)):1,v=d?c1(23,Ps((f+190)/Vn)):0;for(const[m,y]of s)u===a&&m>=p&&m<=v||(y.group.removeFromParent(),y.group.traverse(_=>_.geometry?.dispose()),s.delete(m));a=u;let g=0;for(let m=p;m<=v;m++){const y=m*Vn;if(!s.has(m)){const x=la(),E=new ln;m1(u,e,y,y+Vn,E,x,n,l);const T=v1(u,e,y,x);m===23&&_1(u,e,E,x,l);const A=new pt(x.bake(),t);A.castShadow=A.receiveShadow=!0,E.add(A),i.add(E),s.set(m,{group:E,lift:T})}const{lift:_}=s.get(m);for(const x of[-1,1])for(let E=0;E<3;E++){const T=(E+1+h.age*x*.17%1)%3/3,[A,L,S]=_.cable(T,x);o.makeRotationY(_.angle+(x>0?f1:0)).setPosition(A,L-5.1,S),r.setMatrixAt(g++,o)}}r.count=g,r.visible=!!g,g&&(r.instanceMatrix.needsUpdate=!0)}}function y1(i,e){const t=new Float32Array(4770);for(let a=0;a<t.length;a++)t[a]=Math.random();const n=new St;n.setAttribute("position",new Bt(t,3));const r={value:0},s={value:1},o=new pf(n,new fn({uniforms:{time:r,scale:s,weather:e},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return o.frustumCulled=!1,i.add(o),(a,c)=>{const l=At.smoothstep(a.d,1e3,1230),h=(a.d-1080)*.009+a.seed%19*.093,u=l*At.smoothstep(Math.sin(h),-.45,.85),f=l*At.smoothstep(-Math.sin(h),.05,.73),d=u*At.smoothstep(Math.sin(h-.73),-.45,.54);e.value.set(u*.83,f,d),r.value=c,s.value=innerHeight*Math.min(2,devicePixelRatio),o.visible=d>.01}}function M1(i){const e=new Map,t=new Map,n=i.clone();return Wf(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Wf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Wf(i.children[n],e.children[n],t)}function fh(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new St;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in s){const u=dh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=dh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function dh(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Bt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function ph(i,e){if(e===qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xc||e===Jh){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===Xc)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class S1 extends Jr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new A1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new B1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new z1(t)}),this.register(function(t){return new H1(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ws.extractUrlBase(e);o=ws.resolveURL(l,this.path)}else o=ws.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new If(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Xf){try{o[et.KHR_BINARY_GLTF]=new V1(e)}catch(u){r&&r(u);return}s=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ty(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new T1;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new G1(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new W1;break;case et.KHR_MESH_QUANTIZATION:o[u]=new X1;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function b1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class E1{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new We(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Zt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Uf(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jm(h),l.distance=u;break;case"spot":l=new qm(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class T1{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return li}extendParams(e,t,n){const r=[];e.color=new We(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Zt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Pt))}return Promise.all(r)}}class w1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class A1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(s)}}class R1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class C1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class P1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Zt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class L1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class I1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],Zt),Promise.all(s)}}class D1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class U1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],Zt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(s)}}class N1{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class F1{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class O1{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class B1{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class k1{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class z1{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=r.byteOffset||0,l=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}}class H1{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const l of r.primitives)if(l.mode!==_n.TRIANGLES&&l.mode!==_n.TRIANGLE_STRIP&&l.mode!==_n.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const v=new qe,g=new U,m=new Ot,y=new U(1,1,1),_=new ra(p.geometry,p.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,v.compose(g,m,y));for(const x in c)if(x==="_COLOR_0"){const E=c[x];_.instanceColor=new Yc(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,c[x]);_t.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Xf="glTF",hs=12,mh={JSON:1313821514,BIN:5130562};class V1{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,hs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-hs,s=new DataView(e,hs);let o=0;for(;o<r;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===mh.JSON){const l=new Uint8Array(e,hs+o,a);this.content=n.decode(l)}else if(c===mh.BIN){const l=hs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class G1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=el[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=el[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Nr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}u(d)},a,l,Zt,f)})})}}class W1{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class X1{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class qf extends Ks{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=r-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,v=p-l,g=-2*d+3*f,m=d-f,y=1-g,_=m-f+u;for(let x=0;x!==a;x++){const E=o[v+x+a],T=o[v+x+c]*h,A=o[p+x+a],L=o[p+x]*h;s[x]=y*E+_*T+g*A+m*L}return s}}const q1=new Ot;class Y1 extends qf{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return q1.fromArray(s).normalize().toArray(s),s}}const _n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gh={9728:$t,9729:Kt,9984:Wh,9985:Po,9986:ms,9987:zn},vh={33071:wi,33648:ir,10497:Gn},$a={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},el={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j1={CUBICSPLINE:void 0,LINEAR:Bs,STEP:Os},Za={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),i.DefaultMaterial}function Vi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $1(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(r){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Z1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J1(i){let e;const t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ja(t.attributes):e=i.indices+":"+Ja(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Ja(i.targets[n]);return e}function Ja(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function tl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ey=new qe;class ty{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Df(this.options.manager):this.textureLoader=new $m(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new If(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Vi(s,a,r),Fn(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(ws.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=$a[r.type],a=Nr[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Bt(l,o,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=$a[r.type],l=Nr[r.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0;let v,g;if(d&&d!==u){const m=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let _=t.cache.get(y);_||(v=new l(a,m*d,r.count*d/h),_=new _l(v,d/h),t.cache.add(y,_)),g=new pi(_,c,f%d/h,p)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),g=new Bt(v,c,p);if(r.sparse!==void 0){const m=$a.SCALAR,y=Nr[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,E=new y(o[1],_,r.sparse.count*m),T=new l(o[2],x,r.sparse.count*c);a!==null&&(g=new Bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,L=E.length;A<L;A++){const S=E[A];if(g.setX(S,T[A*c]),c>=2&&g.setY(S,T[A*c+1]),c>=3&&g.setZ(S,T[A*c+2]),c>=4&&g.setW(S,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=gh[f.magFilter]||Kt,h.minFilter=gh[f.minFilter]||zn,h.wrapS=vh[f.wrapS]||Gn,h.wrapT=vh[f.wrapT]||Gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==Kt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=r.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(v){const g=new It(v);g.needsUpdate=!0,f(g)}),t.load(ws.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Fn(u,o),u.userData.mimeType=o.mimeType||Q1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new df,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ff,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kn}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){const u=r[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Zt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=jt);const h=s.alphaMode||Za.OPAQUE;if(h===Za.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Za.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==li&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==li&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==li){const u=s.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],Zt)}return s.emissiveTexture!==void 0&&o!==li&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Pt)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Fn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Vi(r,u,s),u})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return _h(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=J1(l),u=r[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=_h(new St,l,t),r[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?K1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],g=o[d];let m;const y=l[d];if(g.mode===_n.TRIANGLES||g.mode===_n.TRIANGLE_STRIP||g.mode===_n.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new Xp(v,y):new pt(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===_n.TRIANGLE_STRIP?m.geometry=ph(m.geometry,Jh):g.mode===_n.TRIANGLE_FAN&&(m.geometry=ph(m.geometry,Xc));else if(g.mode===_n.LINES)m=new Zp(v,y);else if(g.mode===_n.LINE_STRIP)m=new yl(v,y);else if(g.mode===_n.LINE_LOOP)m=new Jp(v,y);else if(g.mode===_n.POINTS)m=new pf(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Z1(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Fn(m,s),g.extensions&&Vi(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Vi(r,u[0],s),u[0];const f=new ln;s.extensions&&Vi(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(At.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new wl(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new qe;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xl(a,c)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){const d=r.channels[u],p=r.samplers[d.sampler],v=d.target,g=v.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,y=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let _=0,x=f.length;_<x;_++){const E=f[_],T=d[_],A=p[_],L=v[_],S=g[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const M=n._createAnimationTracks(E,T,A,L,S);if(M)for(let C=0;C<M.length;C++)m.push(M[C])}const y=new Om(s,void 0,m);return Fn(y,r),y})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ey)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new hf:l.length>1?h=new ln:l.length===1?h=l[0]:h=new _t,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Fn(h,s),s.extensions&&Vi(n,h,s),s.matrix!==void 0){const u=new qe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new ln;n.name&&(s.name=r.createUniqueName(n.name)),Fn(s,n),n.extensions&&Vi(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of r.associations)(f instanceof In||f instanceof It)&&u.set(f,d);return h.traverse(f=>{const d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],a=e.name?e.name:e.uuid,c=[];bi[s.path]===bi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(bi[s.path]){case bi.weights:l=qr;break;case bi.rotation:l=Yr;break;case bi.translation:case bi.scale:l=jr;break;default:n.itemSize===1?l=qr:l=jr;break}const h=r.interpolation!==void 0?j1[r.interpolation]:Bs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+bi[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=tl(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof Yr?Y1:qf;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ny(i,e,t){const n=e.attributes,r=new mi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const h=tl(Nr[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new U,c=new U;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=tl(Nr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;const o=new Dn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function _h(i,e,t){const n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=el[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return it.workingColorSpace!==Zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Fn(i,e),ny(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?$1(i,e.targets,t):i})}var iy={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};const{sin:Et,abs:Ro,sqrt:ry}=Math,{clamp:ti,lerp:ni,smoothstep:Gi}=At;function xh(i,e,t){const n=e>0?"L":"R",r=i["Thigh"+n],s=i["Shin"+n],o=i["Foot"+n],a=r.position.clone().add(s.position).add(o.position).add(i.Hips.position),c=a.clone(),l=s.position.length(),h=o.position.length(),u=s.position.clone().normalize(),f=o.position.clone().normalize(),d=new U,p=new U,v=new U,g=new Ot,m=new Ot;return function(_,x,E,T=0,A){A!==void 0?a.set(.137*e,.08+.116*Math.max(0,-Et(A)),.242*Math.cos(A)):a.copy(c),d.copy(r.position).applyQuaternion(_.quaternion).add(_.position),p.subVectors(a,d);const L=Math.min(p.length(),l+h-1e-4);p.normalize();const S=(l*l-h*h+L*L)/(2*L),M=ry(Math.max(0,l*l-S*S));t||A!==void 0?v.set(e*.025-x*.27,0,1):v.set(e*(.27+.26*T)+.15+E*.08-x*.155,.04,1),v.addScaledVector(p,-p.dot(v)).normalize().multiplyScalar(M),v.addScaledVector(p,S),g.setFromUnitVectors(u,v.normalize()),m.setFromUnitVectors(f,p.multiplyScalar(L).addScaledVector(v,-l).normalize()),r.quaternion.copy(_.quaternion).invert().multiply(g),s.quaternion.copy(g).invert().multiply(m),o.quaternion.copy(m).invert(),o.position.subVectors(a,d).addScaledVector(v,-l).applyQuaternion(o.quaternion)}}function yh(i,e,t){const n=i["Shoulder"+e],r=i["Elbow"+e],s=i["Hand"+e],o=new U().crossVectors(r.position,s.position).normalize(),a=r.position.clone().normalize(),c=r.position.angleTo(s.position),l=new Ot,h=new Ot,u=new Ot;return{bend(f,d){n.rotateOnAxis(a,d),r.quaternion.setFromAxisAngle(o,f-c)},settle(f,d){const p=d?0:Math.exp(-t*f);n.quaternion.copy(l.slerp(n.quaternion,1-p)),r.quaternion.copy(h.slerp(r.quaternion,1-p**.74)),s.quaternion.copy(u.slerp(s.quaternion,1-p**.55))}}}function sy(i,e,t){const n=new St;n.userData=i.userData,n.setIndex(i.index);for(const[o,a]of Object.entries(i.attributes))n.setAttribute(o,a);const r=i.attributes.color.clone(),s=new We(e);for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o);if(t?a>c*1.35&&l>c*1.16&&a>l&&a<.06:a>c*1.6&&c>l*2){const h=t?a/.05286:a;r.setXYZ(o,s.r*h,s.g*h,s.b*h)}else t&&a>c*1.65&&c>l*1.85&&r.setXYZ(o,.08*a,.14*a,.26*a)}return n.setAttribute("color",r),n}async function Ls({skier:i=!1,source:e,coat:t,hiking:n=!1}={}){const r=e||await new S1().loadAsync(iy[i?"skier.glb":"rider.glb"]),s=e?M1(e.scene):r.scene,o=r.parser,a=new ln,c={},l=[];s.traverse(xe=>{if(xe.isBone&&(c[xe.name]=xe),xe.isSkinnedMesh){!e&&xe.material.name==="Dynamo"&&(xe.material.map.anisotropy=4),e&&(xe.geometry=sy(xe.geometry,t,i));const z=xe.geometry;if(z.userData.lite!==void 0){const K=z.index;l.push(o.getDependency("bufferView",z.userData.lite).then(ce=>{const fe=new Bt(new Uint16Array(ce),1);return _e=>z.setIndex(_e?fe:K)}))}xe.castShadow=!0,xe.receiveShadow=!0,xe.frustumCulled=!1}}),s.rotation.y=i||n?0:Math.PI/2,a.add(s);const{Board:h,Hips:u,Spine:f,Chest:d,Head:p}=c;n&&h.parent.add(u);const v=xh(c,1,i),g=xh(c,-1,i),m=new Ot,y=new Ot,_=new Ot,x=new hn(0,0,0,"ZXY"),E=c.ShoulderR,T=c.ShoulderL,A=!e&&!i,L=A&&yh(c,"L",18),S=A&&yh(c,"R",12),M=new Ot,C=(xe,z,K,ce,fe)=>{M.setFromEuler(x.set(K,ce,fe)),xe.quaternion.slerp(M,z)};let F=0,O=0,N=1,I=0,B=0,k=0,H=0,$=0,j=0;function ie(xe,z,K){const ce=xe*4.8,fe=Et(ce),_e=.022*Et(ce*2-.55);u.position.set(-.033*fe,.817+_e,-.06),u.rotation.set(.055,.105*fe,-.045*fe),v(u,0,0,0,ce),g(u,0,0,0,ce+Math.PI),f.rotation.set(.198-.11*z,-.17*fe,.03*fe),d.rotation.set(-.03,.04*fe,-.03),p.rotation.set(-.13-.23*z,K-.1*fe,.08*z),T.rotation.set(-.19-.36*Math.cos(ce),.12,-.14),E.rotation.set(-.17+.052*fe,-.16,.19),c.ElbowL.rotation.set(-.23,-.17,.085),c.ElbowR.rotation.set(-.29,.21,-.13),C(T,z,-.28,-.19,1.81+.22*Et(xe*9)),C(c.ElbowL,z,.32,-.06,.8+.32*Et(xe*9));const Oe=c.HandR;h.position.set(.13,-.099,.04);for(let Ne=Oe;Ne!==h.parent;Ne=Ne.parent)h.position.applyQuaternion(Ne.quaternion).add(Ne.position);h.rotation.set(-Math.PI/2,-.31+.054*fe,.26+.05*fe,"ZYX")}function de(xe,z,K,ce=0,fe=0){const _e=Et(2.6*xe),Oe=Et(3.2*xe),Ne=z?.077+.019*_e+fe*.038:.009*_e;u.position.set(-ce*.08,.868-Ne,-.089-.58*Ne),v(u,ce,0),g(u,ce,0),f.rotation.set((z?.24:.012)+.022*_e,.04*_e,.12*ce),d.rotation.set(.013*_e,-.058*Oe,.057*ce),p.rotation.set(z?-.22:-.03,(z?.26:.42)*Et(1.34*xe),-.08*ce),T.rotation.set(-.19+.09*Oe,.06,(z?.19:-.25)+.04*_e),E.rotation.set(-.15-.09*Oe,-.08,(z?-.21:.24)+.05*_e),c.ElbowL.rotation.set(-.12,-.17,.085),c.ElbowR.rotation.set(-.09,.21,-.08),K&&(E.rotation.set(-.41,.2,-1.62+.21*Oe),c.ElbowR.rotation.set(.67,.1,-.72+.35*Et(xe*6.4)))}function Re({time:xe=0,dt:z=0,edge:K=0,skid:ce=0,tuck:fe=0,airborne:_e=0,descent:Oe=0,charge:Ne=0,sit:D=0,cant:oe=0,stance:te,compression:ne=0,turn:Q=0,speed:pe=0,fall:re=0,side:le=1,idle:Fe=!1}){const ke=xe,R=Gi(re,0,.8),b=Et(Math.PI*re),V=Fe?0:Gi(pe,0,16);N=At.damp(N,Fe?1:0,7,z),B=Fe?B+z:0;const Y=B%10.8;I=Fe?Gi(Y,2.4,3.35)*(1-Gi(Y,4.32,5.08)):Math.max(0,I-z*2.7);const se=le>0;$=At.damp($,K,11,z),j=At.damp(j,Q,16,z),Q=j,F=At.damp(F,$,11,z);const Z=e||Fe||re?0:Gi(pe,1.5,10),Ce=Z*(1-_e),me=(te?.flex||0)*Ce,Te=te?.cushion||0,Pe=(te?.pitch||0)*Ce,ae=Fe?0:te?.yaw||0,be=ti(oe,-.32,.32)*Ce,De=te?me/.15:ti(ne,-1,1);O=At.damp(O,De,11,z);const Se=ni($,0,R),ye=Ro(Se),Ue=ni(F,0,R),P=Se-Ue,J=Et(ke*2.7+.3)+.27*Et(ke*4.85),ue=Ro(ce),ge=ni(.54*$+.055*K+.15*ce,le*(se?1.473:1.55),R)+le*.09*Et(re*5*Math.PI)*b,he=.29*ae,ee=ae*ae/.61,we=.11*ae+.09*ee;h.rotation.set(ge+we-.075*fe,-le*R*.55-ae,he,"YZX"),h.position.y=.097*Ro(Et(ge))+R*.066+_e*fe*(.183+.06*ee);const Xe=ti(Ro(Q)*pe/13,0,1);k=At.damp(k,Ne,Ne?14:19,z),Ne=k*(1-R);const ot=.026+.055*V+.04*Z+.032*ye+.046*Xe+.004*J+.03*b+.084*ue,Ye=fe*Et(Math.PI*Oe),kt=ni(ot+.16*Ne,.087+.208*fe+.032*Ye,_e);H=At.damp(H,kt,16,z);const Rt=ti(H+.109*Te*Ce+me*(1-.67*Ne-.8*Te),.018,.348),Sn=ti((Rt-.105)*5,-.4,1.2)*Ce,Nt=(te?.velocity||0)/Math.max(7,pe),Ht=ti(.7*.29/.115*Nt,-.09,.09)*Ce*(1-.7*Te-.45*Ne),bn=.38*Pe+.2*Ht-Ce*(.025*Xe+.045*Te+.026*De)-(.085-.074*Oe)*fe,gi=N*(.022*Et(ke*1.14)-.026*I);u.position.set(.03+.045*V-.038*Z-.042*ye+gi+bn+.28*ae,.866-Rt+.07*ee,ni(-.099-.64*Rt-.078*Se+.072*fe-.36*be-.045*ae,se?-.075:-.022,R)),u.rotation.set(-.087*Se-.185*ae-.9*be-.12*ce,.195+.033*V-.174*Ue+.08*fe+.22*ae+.16*ce,-.024*V+.082*Z*Q+(.16-.22*Oe)*fe-.07*Te-.93*Pe-Ht-he,"ZXY"),u.position.y-=D*.655,u.position.z-=D*.525,C(u,R,0,.027,-.04);const nn=Z*(.46*Sn+.28*Ne+.95*fe),Yn=.29*Q+1.23*Pe+.47*ae+.79*Ht;v(u,Se,V,nn+Yn),g(u,Se,V,nn-Yn),f.rotation.set(.064*V-.054*Ue-.045*O-.19*be,.199-.026*Ue,-.061-.05*V+.178*R+gi*.48+.86*Ht,"ZXY"),d.rotation.set(-.028*Ue-.031*V+.035*J+.12*R,.27-.116*Se-.42*P+.032*Et(ke*1.8),-.061*V+.024*O,"ZXY"),f.rotateX(.19*Ne+.25*D+.33*fe+.128*Ye+.105*Sn),f.rotateY(.39*ae+.21*ce),d.rotateZ(-.1*Ne-.18*fe-.055*Sn+.064*(De-O)),d.rotateY(-.15*fe+.12*Q+.53*ae+.24*ce),C(f,R,se?.035:-.064,.06,-.035),C(d,R,se?.093:-.039,.015,.03),m.copy(u.quaternion).multiply(f.quaternion).multiply(d.quaternion),y.copy(m).invert();const dn=.24*Ce*(K-Ue);if(_.setFromEuler(x.set(-.41*Ue+.083*R-.18*ae-.85*be,1.393-.295*Se-dn+ae+.96*ce+(Fe?.14:.042)*Et(ke*1.55),-.069-.07*V-.04*O+.153*R-Pe-he)),R&&_.slerp(M.setFromEuler(x.set(se?-.13:.31,se?.833:.52,.14)),R),p.quaternion.copy(y).multiply(_),A&&!Fe&&!re){const at=Se+.75*P,bt=ti(.65*De+.35*O+.65*Te,-.5,.85),cr=.115*Xe+.96*P*P+.28*_e+.16*Te+.12*ue,jn=.05*J+.62*Pe-.38*Ht;T.rotation.set(.29-.045*at+.09*bt,.73+.12*at+.16*Sn,.18+cr+.18*at+jn+.24*bt,"ZXY"),E.rotation.set(.34-.075*Ue-.25*bt,.47-.08*Ue+.19*P,-.24-cr+.1*Ue+jn-.38*bt,"ZXY");let Jt=.91+.18*at+.35*bt+.095*Q,Nn=.92-.24*Ue+.52*bt+.53*P-.08*J;Ne&&(C(T,Ne,.24,.14,-.12),C(E,Ne,.34,.57,-.2),Jt=ni(Jt,1.21,Ne),Nn=ni(Nn,1.12,Ne)),fe&&(C(E,fe,-.38+.39*Ye,.43-.18*Oe,-.48+.5*Ye-.3*Oe),C(T,fe,.22,.82,.83+.17*Ye-.31*Oe),Jt=ni(Jt,.77+.38*Ye+.18*ae,fe),Nn=ni(Nn,1.04-.37*Ye-.21*ae,fe)),ae&&(T.rotateZ(.44*ae),E.rotateZ(.67*ae),T.rotateX(-.21*ae),E.rotateX(.3*ae));const es=.12-.29*ye-.12*at-.34*P-.18*bt-.31*fe,Ui=-.32+.32*(Ue+ye)-.8*P+.34*bt-.1*fe-.48*ae;L.bend(ti(Jt,.47,1.43),es),S.bend(ti(Nn,.47,1.43),Ui),c.HandL.rotation.set(.22*(Jt-.8)-jn,.15-.19*at,.12+.17*P),c.HandR.rotation.set(.11+.32*(Nn-.8)+jn,-.16+.2*Ue,-.12+.19*P)}else{const at=.121*V+.253*ye+.52*b+.32*R,bt=.037*Et(ke*2.9)+.11*O+P*.34;T.rotation.set(.087-.23*Se+.27*R,.091+.51*Se,at+.29+Se*.155+bt,"ZXY"),E.rotation.set(.445+.071*Ue-.47*R,.353+.212*V,-.014-at+.135*Ue+bt,"ZXY"),c.ElbowL.rotation.set(-.11-.139*V-.27*Se+.21*R,-.298,-.021+P*.2),c.ElbowR.rotation.set(-.211+.19*V-.225*Se,.015-.16*Se,-.201-.081*Ue),c.HandL.rotation.set(.015-bt,.152,.113),c.HandR.rotation.set(.063+bt,-.162,-.115)}if(N>.001&&(C(T,N,.23+.06*Et(ke*1.41),.21,-.31+.054*J),C(E,N,.56,.27,.24-.043*J),C(c.ElbowL,N,.12,.19,.09),C(c.ElbowR,N,.082,-.11,-.11),I>.001)){const at=Et(10*ke)*I;C(E,I,-.08,0,-1.744+.02*at),C(c.ElbowR,Gi(I,.015,.68),.81,0,-1.99),C(c.HandR,I,.16,.08,-.5-.02*at),p.rotateX(.087*I)}if(D&&(C(T,D,.93,-.35,-.3),C(E,D,.92,.35,.3),C(c.ElbowL,D,-.28,0,0),C(c.ElbowR,D,-.28,0,0)),re>0){const at=Gi(re,.18,.64),bt=se?.12:.67;C(E,at,bt,se?-.184:-.14,-.78),C(T,at,bt,se?-.136:.033,.52),C(c.ElbowR,at,se?.27:.65,.019,-.95),C(c.ElbowL,at,se?.42:.5,.019,.61)}if(A){const at=Fe&&N>.999;L.settle(z,at),S.settle(z,at)}}i||Re({idle:!0});const ze=await Promise.all(l);return{root:a,asset:r,pose:Re,skiPose:de,walk:ie,setLite:xe=>ze.forEach(z=>z(xe))}}const{abs:Oo,sin:Bo,max:Mh,min:Yf,floor:Co}=Math,Qa=118,ec=43;function jf(i,e){const t=e-i.d;return i.x+t*i.drift+i.amp*Bo(i.phase+i.freq*t)}function Dl(i,e,t,n,r){const s=[],{wind:o}=ea(r);for(let a=Mh(0,Co(t/Qa)-1);a<=Co(n/Qa)+1;a++){const c=a===0?0:Ln(4027,a,r)()-.5;for(let l=Co(i/ec)-2;l<=Co(e/ec)+2;l++){const h=Ln(l,a,r^1171011194),u=a===0?53:(a+.5)*Qa+26*(h()-.5),f=Yf(1,Mh(0,(u-1190)/630)),d=f*f*(3-2*f),p=h();if(a===0?l!==0||p>.54:p>.27+.66*d)continue;const v=a===0?(h()-.5)*2.5:(l+c)*ec+(h()-.5)*15;if(Oo(v-(i+e)*.5)>(e-i)*.5+37||u<t-64||u>n+64)continue;const g=u>1e3&&p<.13,m=a===0?24:g?54:37+14*h(),y=p<(a===0?.54:.27+.13*d),_={x:v,d:u,half:m,marked:y,skis:h()<.38,phase:h()*Math.PI*2,drift:(h()-.5)*(a===0?.08:.34),amp:a===0?2.7:2.6+1.6*h(),freq:.061+.023*h(),width:(g?5.9:1.9)+d*(1.9+1.6*h()),basin:d*(10+h()*8),centre:(h()-.5)*m,extent:15+h()*13},x=Fh(Math.round((u-41)/(gt/2)),o);a>0&&y&&Math.abs(x+9-u)<m+12&&(_.phase=(_.phase<Math.PI?0:Math.PI)-(x+9-u)*_.freq),s.push(_)}}return s}function Kf(i,e,t){for(const n of i){const r=t-n.d,s=Oo(r)-n.half;if(s>12||Oo(e-n.x)>37)continue;const o=Oo(e-jf(n,t));if(o>23)continue;const a=(n.width+.52+.44*Bo(.26*r+n.phase))*Yf(1,(12-s)/7);if(o<a)return!0;if(n.basin>0){const c=(r-n.centre)/n.extent,l=o/n.basin;if(l*l+c*c<1+.12*Bo(e*.52+t*.23)+.09*Bo(t*.72))return!0}}return!1}const Ul=270,{sin:_s,cos:wr,abs:Ct,min:Jo,max:On,exp:Fr,hypot:fs}=Math,Ze=(i,e,t)=>Jo(t,On(e,i)),en=(i,e,t)=>i+(e-i)*t,xn=(i,e,t,n)=>en(i,e,1-Fr(-t*n));function oy(i){const e=Ze((i-40)/1060,0,1),t=e*e*(3-2*e);return t*(1.3-.3*t)}function Sh(i,e,t,n,r,s=.35,o=0,a){return{x:e,d:t,y:Lt(e,t,i,a),h:n,kind:r,w:s,lean:o,r:.288+.022*n}}const ay=[[-6.6,4.7,8.35,0],[6.8,5.9,8.8,2],[-3.35,9.7,4.5,2],[4.1,13.8,5.65,0],[-8.7,13.2,9.1,3],[9.4,16.3,9,1],[-5.7,20.6,7.4,0],[3.1,24.2,3.8,2],[13,7.5,11.1,0],[-13.5,8,10.6,2],[10.5,26,8.3,0],[-10,28,8.2,2],[-7.2,32,5.6,1],[6.66,35,6.6,3],[-7.4,43,5.1,0],[7.4,51,7.5,2],[.05,108,6.15,0]],wt=6;function cy(i,e,t,n,r){const s=zh(i*wt,e*wt,t,n,200),o=Dl((i-27)*wt,(i+27)*wt,(e-10)*wt,(e+32)*wt,t),a=[];if(e*wt<=120){const c=Ln(17,92,t);for(const[l,h,u,f]of ay){const d=h<90?Math.sign(l)*(c()*1.8-.45):0,p=h+(c()-.5)*Math.min(4,h*.4),v=u*(.84+.32*c());Ct(l+d-i*wt)<154&&p>=e*wt-24&&a.push(Sh(t,l+d,p,v,f))}}for(let c=e-10;c<=e+31;c++){const l=Ln(9217,c,t)()-.5,h=o.filter(f=>Ct(f.d-(c+.5)*wt)<=f.half+12+wt*.5),u=s.filter(f=>Ct(f.d-(c+.5)*wt)<18);for(let f=i-26;f<=i+26;f++){const d=Ln(f,c,t),p=(f+l+.13+.74*d())*wt,v=(c+.13+.74*d())*wt,g=Ir(v),m=v%(2*gt)-Ul;if(g>-27&&g<13||m>-17&&m<9||v<39&&Ct(p)<14||v<98&&Ct(p)<6||v<112&&Ct(p)<3)continue;const y=1-Fr(-On(0,v-50)/650),_=.52+.26*_s(p*.164+v*.109)+.22*wr(.082*v-.13*p),x=v<85&&Ct(p)>14?.37:0;if(d()>.135+.25*_+.405*y+x||v>90&&Kf(h,p,v)||kr(n,p,v,7)||Ll(r,p,v)||u.some(A=>Ct(A.x-p)<A.rx+2.6&&v>A.d-12&&v<A.d+8))continue;const E=1-Fr(-On(0,v-95)/510),T=(1.6+d()**.87*(5.95+3.46*_))*(1+.79*E);a.push(Sh(t,p,v,T,Math.floor(d()*4),(.273+.13*d())*(1-.23*E),.105*(d()-.5),n))}}return a}function bh(i=0){return{seed:i,x:0,d:0,metres:0,speed:6,edge:0,heading:0,travel:0,depth:.7,brake:null,skid:0,air:0,flight:0,vy:0,planar:0,landing:0,ice:0,stance:Vf(),charge:0,chord:!1,holding:!1,launch:0,release:null,route:null,nextGate:rc,onTrail:!1,overflight:"",badge:"",badgeUntil:0,kicker:null,siteRow:-1,compression:0,fall:0,side:1,idle:!1,age:0,impact:0,turnRate:0,uphill:0,warning:0,blocked:0,reason:"",joined:!1}}function nr(i,e,t=!1){i.release=null,e?!i.flight&&!i.fall&&!i.joined&&!i.onTrail&&!i.uphill&&(i.holding=!0):(i.holding&&!t&&!i.flight&&!i.onTrail&&(i.launch=4.16+2.94*i.charge),i.holding=!1,i.charge=0,t&&(i.launch=0))}function Eh(i,e,t,n,r=!1){return r||e?i.stance.until=0:i.flight&&t&&!i.chord&&(i.stance.tap=t,i.stance.until=i.flight+.115),r?nr(i,!1,!0):e&&!i.chord?nr(i,!0):!e&&i.chord?(nr(i,!1),t&&i.launch&&(i.release={side:t,until:n+85,pop:i.launch},i.launch=0)):i.release&&(t!==i.release.side||n>i.release.until)&&(!t&&n<=i.release.until&&(i.launch=i.release.pop),i.release=null),i.chord=e,e?0:t}function Th(i,e){return!e||i.brake||i.skid||i.flight||i.fall||i.joined||i.idle||i.holding||i.chord||i.release||i.launch||i.uphill?!1:(i.brake={side:Math.sign(e),time:0},!0)}function ly(i,e){if((i.flight||i.holding||i.uphill)&&(i.brake=null),!i.brake){i.skid=Ct(i.skid)<.002?0:xn(i.skid,0,17,e);return}const t=i.brake.time+=e,n=Ze(Jo(t/.235,(.76-t)/.36),0,1);i.skid=i.brake.side*n*n*(3-2*n),t>=.76&&(i.brake=null)}function qs(i,e,t){nr(i,!1,!0),i.heading+=i.skid,i.brake=null,i.skid=0,i.overflight="",i.side=e,i.reason=t,i.impact=i.speed,i.flight=0,i.stance=Vf(),i.fall=1e-4,i.speed*=.46}function uy(i,e,t,n){if(i.joined)return;if(i.age+=e,i.fall){i.vy-=9.81*e,i.air=On(0,i.air+i.vy*e),i.fall=Jo(1,i.fall+e/1.26),i.speed*=Fr(-5.3*e),i.x+=i.side*i.speed*.82*e,i.d+=i.speed*e*.36,i.heading+=i.side*e*2.65*Fr(-i.fall*3.4),i.edge=xn(i.edge,0,9,e);return}id(i),Yx(i);const{x:r,d:s,speed:o,travel:a,seed:c,route:l}=i;i.onTrail=sc(l,r,s)<=0,(i.onTrail||i.flight||i.uphill)&&nr(i,!1,!0),i.holding&&(i.charge=Jo(1,i.charge+e/.78)),i.landing=On(0,i.landing-3.1*e);const h=Il(i.kicker,r,s);i.ice=i.flight||i.onTrail||Ll(i.kicker,r,s)?0:ad(r,s,c);const u=Ze(.65+.2*_s(.21*r+.091*s)+.135*wr(.18*s-.08*r),.25,1);i.depth=i.onTrail||h?.12:u*(1-.98*i.ice)*Ze((Ct(Ir(s))-2.8)/1.8,.15,1);const f=_s(a),d=wr(a),p=h>0&&s<=i.kicker.d,v=tr(i,r+.85*f,s+.85*d,p),g=tr(i,r-.85*f,s-.85*d,p),m=(g-v)/1.7,y=Lt(r,s,c,l)+h;s1(i,e,f,d,y,v,g,h);const _=(v+g-2*y)*(o*o/9.81)/.72,x=i.flight?0:Ze(_*.4+i.landing*1.35,-.92,1);i.compression=xn(i.compression,x,12,e),i.warning=On(0,i.warning-e),Ct(a)>=Math.PI/2&&!i.uphill&&(i.uphill=Math.sign(a),i.blocked=i.uphill,i.warning=2.6),t!==i.blocked&&(i.blocked=0),(t===i.blocked||t===i.uphill)&&(t=0);const E=o/fs(1,m);if(jx(i,E,f,d,e))i.flight=e,nr(i,!1,!0);else if(i.launch){i.planar=E;const M=.38,C=E*M,F=(Lt(r+f*C,s+d*C,c,l)-y)/M,O=-m*E;i.vy=O+i.launch+Ze(F-O,0,2.25);const N=-Ir(s);if(N>4&&N<28&&d>.7&&i.launch>6){const B=8.93+(Lt(r+E*f*.89,s+.89*E*d,c,l)-y)/.89;i.vy=en(i.vy,B,Ze((i.launch-6)/1.1,0,1))}i.launch=0,i.flight=e}if(!h&&!i.onTrail&&!i.flight&&!i.landing&&E>7&&_<-.82){const C=Lt(r+f*1.65,s+d*1.65,c,l),F=Lt(r-f*1.65,s-d*1.65,c,l),O=(C+F-2*y)/(1.65*1.65);O<-.059&&O*E*E<-10.3&&Ct(Ir(s))>13&&i.ice<.2&&(i.planar=E,i.vy=E*(y-g)/.85,i.flight=e,nr(i,!1,!0))}ly(i,e);const T=i.brake?Ct(i.skid):0,A=en(t,i.brake?.side||0,T);if(i.edge=xn(i.edge,A,en(t?5.65:8,19,T),e),i.flight){i.turnRate=0,i.x+=f*i.planar*e,i.d+=d*i.planar*e;const M=(i.vy-4.905*e)*e;if(i.vy-=9.81*e,i.air+=y+M-tr(i,i.x,i.d),i.flight+=e,i.speed=fs(i.planar,i.vy),i.air<=0){const C=On(0,-i.vy-m*i.planar);i.speed=Ze((i.planar-m*i.vy)/fs(1,m),1.4,21.5),i.landing=Ze(C/4,.08,1),i.stance.impact=i.landing,i.stance.recovery=i.stance.cushion=0,i.flight=i.air=i.vy=0}a1(i,t,e,m)}else{const M=Ct(i.edge),C=Ze(1.23-.39*i.depth+.18*i.compression,.63,1.08)*(1-.59*i.ice),F=7.6+.032*o*o+5.9*(1-M),O=en(t?1:0,.46,T)*o/F*C*i.edge,N=Ze((Ct(a)-1.12)/.45,0,1)*Ze((8-o)/6,0,1),I=i.uphill?Ze((2.6-i.warning-.28)*2,0,1):0,B=Math.sign(a)*(i.uphill?1.12*I:.6*N);i.turnRate=xn(i.turnRate,O-B,t?12:17,e),i.heading=Ze(i.heading+i.turnRate*e,-1.84,1.84),i.uphill&&Ct(i.heading)<.85&&(i.uphill=0),i.travel=xn(a,i.heading,C*(9.4-.14*o)*(1-.68*i.ice),e);const k=.012-.0074*(1-Fr(-i.metres/650)),H=Ct(i.heading-i.travel),$=9.81*m/fs(1,m)-k*o*o-.36*i.depth-.037*o*M-.19*o*H,j=i.uphill&&d<.4?1.85*o:0,ie=T*On(0,o-2)*(.91+.24*i.depth)*(1-.69*i.ice),de=1.72*i.charge*On(0,d);i.speed=Ze(o+e*($+de-j-ie),1.4,21.5+1.5*i.charge);const Re=i.speed*e/fs(1,m);i.x+=_s(i.travel)*Re,i.d+=wr(i.travel)*Re}if(wr(i.travel)>0&&(i.metres+=i.speed*e),l){if(i.onTrail=sc(l,i.x,i.d)<=0,i.onTrail&&i.d>=l.d+dt&&s<l.d+dt){i.joined=!0,i.reason="pass",i.speed=i.edge=i.turnRate=0;return}if(i.onTrail)return}const L=i.skid?_s(i.travel+i.skid):f,S=i.skid?wr(i.travel+i.skid):d;for(const M of n){const C=M.d-i.d;if(Ct(C)>.92)continue;const F=M.x-i.x,O=F*L+C*S,N=F*S-C*L,I=On(0,Ct(O)-.34);if(I*I+N*N<M.r*M.r){if(i.air>0&&Lt(i.x,i.d,c,l)+i.air>M.y+M.h+.07)continue;qs(i,N>0?-1:1,"tree");return}}}const oi=384,ko=96,ds=oi/ko;function hy(i){const e=new Uint8Array(oi*oi*4),t=new ia(e,oi,oi);t.minFilter=t.magFilter=Kt;const n=new U;i.oldTracks={value:t},i.trackRegion={value:n};let r;return(s,o,a)=>{const c=12*Math.floor(s/12)-42,l=12*Math.floor(o/12)-42;if(c===n.x&&l===n.y&&r===a)return;r=a,n.set(c,l,0);const h=Dl(c,c+ko,l,l+ko,a);for(const u of h){if(!u.marked)continue;const f=Math.max(0,Math.floor((u.d-u.half-l)*ds)),d=Math.min(oi,Math.ceil((u.d+u.half-l)*ds));for(let p=f;p<d;p++){const v=l+(p+.5)/ds,g=v-u.d,m=Math.min(u.half-Math.abs(g),Math.abs(Ir(v))-3.9,Math.abs(v%(2*gt)-Ul)-6);if(m<=0)continue;const y=jf(u,v),_=Math.floor((y-c)*ds);if(_<-6||_>=oi+6)continue;n.z||(e.fill(0),n.z=1/ko);const x=u.phase+u.freq*g,E=u.drift+u.amp*u.freq*Math.cos(x),T=1/Math.hypot(1,E),A=Ze(m/7,0,1)*(.87+.13*Math.cos(g*.28+u.phase));for(let L=Math.max(0,_-6);L<=Math.min(oi-1,_+6);L++){const S=(c+(L+.5)/ds-y)*T,M=4*(p*oi+L);e[M+1]&&Math.abs(e[M]-128)<Math.abs(S)*88||(e[M]=Ze(Math.round(128+S*88),0,255),e[M+1]=Math.round(255*A*Ze((1.05-Math.abs(S))*3,0,1)),e[M+2]=u.skis?255:0,e[M+3]=Math.round(128+116*Math.sin(x)))}}}n.z&&(t.needsUpdate=!0)}}const fy=`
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
`,tc=new U(-.86,.68,.32).normalize();function dy(i){i.add(new Wm(13953023,13885690,1.66));const e=new Uf(16772819,2.52),t=36,n=matchMedia("(pointer:coarse)").matches?1024:1536;e.castShadow=!0,e.shadow.mapSize.set(n,n),Object.assign(e.shadow.camera,{left:-t/2,right:t/2,bottom:-t/2,top:t/2,near:.5,far:87}),e.shadow.bias=-17e-5,e.shadow.normalBias=.021,e.shadow.camera.updateProjectionMatrix(),i.add(e,e.target);const r=new U().crossVectors(tc,new U(0,1,0)).normalize(),s=new U().crossVectors(r,tc);return(o,a,c)=>{e.intensity=(2.52-.26*a)*(1-.32*c.x+.2*c.y);const l=e.target.position.copy(o);l.z-=8,l.y-=8*Li;for(const h of[r,s]){const u=l.dot(h)*n/t;l.addScaledVector(h,(Math.round(u)-u)*t/n)}e.position.copy(l).addScaledVector(tc,44)}}function py(i){const e=document.createElement("canvas"),t=e.getContext("2d"),n=2048,r=512;e.width=n,e.height=r;let s=4414;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=i.width/4;t.fillStyle="#36547a",t.fillRect(0,231,n,r);for(let l=0;l<6;l++)for(let h=0;h<82;h++){const u=n*(h+o())/82,f=Math.cos(10*Math.PI*u/n+.5*l),d=136+o()*111+22*f,p=d*(.237+o()*.125),v=275+l*86-d+o()*43+l*7*Math.sin(u*6*Math.PI/n+l),g=a*Math.floor(o()*4);t.globalAlpha=.9+o()*.1;for(const m of[u-p*.5,u-p*.5-n,u-p*.5+n])m<n&&m+p>0&&t.drawImage(i,g+2,0,a-4,i.height,m,v,p,d)}const c=new oa(e);return c.wrapS=Gn,c.premultiplyAlpha=!0,c}function my(i){return .38*i+.62*.42*Math.atan(i/.42)}function gy(i,e,t){e.wrapS=ir;const n={value:new tt},r={value:py(t.image)},s={value:0},o={value:new U},a=new fn({uniforms:{photo:{value:e},canopy:r,valley:n,turn:s,weather:o},vertexShader:`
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
    `,depthWrite:!1}),c=new pt(new ar(2,2),a);return c.frustumCulled=!1,c.renderOrder=10,i.add(c),{valley:n,canopy:r,weather:o,update(l,h,u){s.value=u-my(u),n.value.set(h,.3*l.x,-l.z*.0015,l.y-Li*l.z)}}}function vy(){const i=[],e=[],t=[],n=[];for(let o=-64;o<=64;o++){const a=Math.max(0,Math.ceil((Math.abs(o)-16)/8)),c=.25*2**a;n.push({offset:(o-Math.sign(o)*8*a)*c,step:c})}const r=n.length;for(let o=0;o<r;o++)for(let a=0;a<r;a++)if(i.push(n[a].offset,0,-n[o].offset),e.push(n[a].step,n[o].step),a<r-1&&o<r-1){const c=a+r*o,l=c+r;t.push(c,c+1,l,l,c+1,l+1)}const s=new St;return s.setAttribute("position",new st(i,3)),s.setAttribute("spacing",new st(e,2)),s.setIndex(t),s}function _y(){const i=document.createElement("canvas"),e=i.getContext("2d");i.width=i.height=768;let t=2178;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(o,a,c,l,h){e.beginPath(),e.moveTo(o,a);for(let u=0;u<l;u++){const f=n()*32+3;c+=(n()-.5)*.81,o+=Math.cos(c)*f,a+=Math.sin(c)*f,e.lineTo(o,a)}e.lineWidth=h,e.strokeStyle="white",e.stroke()}for(let o=0;o<19;o++){const a=n()*768,c=n()*768;for(let l=0;l<4;l++)r(a,c,n()*6.28,3+n()*12,.4+n()*1.14)}for(let o=0;o<980;o++)r(n()*768,n()*768,1.39+n()*.28,n()*3,.27);const s=new oa(i);return s.wrapS=s.wrapT=ir,s}function xy(i,e,t,n,r){e.wrapS=e.wrapT=Gn,e.anisotropy=1,t.anisotropy=2,t.wrapS=t.wrapT=ir;const s=vl.clone(Ee.lights),o=hy(s),a=Oh(s);s.frostMap={value:_y()},s.skyMap={value:n},s.valley=r.valley,s.weather=r.weather,s.holes={value:new Float32Array(32)},s.holeCount={value:0},s.canopy=r.canopy,s.grain={value:e},s.fluff={value:t},s.at={value:new Me},s.skis={value:new tt},s.glade={value:new tt},s.player={value:new tt};const c=new fn({lights:!0,uniforms:s,vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform vec2 at;
      attribute vec2 spacing;
      varying vec3 vSurface, vNormalSnow;
${Bh}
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
        float y=mix(sampleSnow.x,-${Li}*p.y-12.,horizon);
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
      ${Uh}
      ${fy}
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
        float cycle=floor(-uv.y/${gt/2}.);
        float along=-uv.y-cycle*${gt/2}.-116.-13.*sin(1.63*cycle+uIceField.x);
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
        float q=abs(mod(-uv.y,${gt}.)-${gt/2}.);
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
          if(z> -24. && z<${dt+46}.){
            float across=uv.x-trailX(z);
            float edge=roadEdge(vec2(uv.x,-uv.y))+.25*drift.r;
            float t=(1.-smoothstep(-.3,1.6,edge))*(1.-smoothstep(${dt+20}.,${dt+46}.,z));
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
    `}),l=new pt(vy(),c);return l.frustumCulled=!1,l.receiveShadow=!0,l.renderOrder=-5,i.add(l),(h,u,f,d,p,v,g)=>{a(d,p);const m=g?.walker;s.glade.value.set(g?.x||0,g?-g.d-10:1e3,m?.x??1e6,m?-m.d:-1e6);let y=0;for(const _ of v)if(!(_.h||Math.abs(_.x-h.x)>43||_.d+h.z>66||_.d+h.z<-8)&&(s.holes.value.set([_.x,-_.d,1/_.rx,1/_.rz],y*4),++y===8))break;s.holeCount.value=y,o(h.x,-h.z,d),f?.kind==="skier"?s.skis.value.set(f.x,f.d,f.dx,Math.min(1,f.age*2,(f.end-f.d)*.33)):s.skis.value.w=0,s.at.value.set(h.x,-h.z),s.player.value.set(h.x,h.y,u,h.z)}}function yy(i,e){let t=501;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=[],s=[],o=[];function a(d,p,v,g,m=!1){const y=r.length/3,_=p.clone().sub(d).normalize(),x=new U(_.y,-_.x,0).normalize(),E=x.clone().cross(_);for(const[T,A]of[[d,v],[p,g]])for(let L=0;L<4;L++){const S=L*Math.PI*.5,M=T.clone().addScaledVector(x,Math.cos(S)*A).addScaledVector(E,Math.sin(S)*A);r.push(M.x,M.y,M.z),m?s.push(.79,.88,1):s.push(.108,.076,.067)}for(let T=0;T<4;T++){const A=y+T,L=y+(T+1)%4;o.push(A,L,A+4,L,L+4,A+4)}}for(let d=0;d<11;d++){const p=2.4*d,v=.49+.61*n(),g=.29+n()*.54,m=new U(.13*Math.cos(p),-.13,.13*Math.sin(p)),y=new U(g*Math.cos(p)*.5,v*.54,g*Math.sin(p)*.5);a(m,y,.026,.014);for(let _=-1;_<2;_++){const x=p+_*.51,E=new U(g*Math.cos(x),v*(1-.23*n()),g*Math.sin(x));a(y,E,.015,.003);const T=y.clone().lerp(E,.58),A=T.clone().add(new U(.13*Math.cos(x+1.6),.21*n(),.13*Math.sin(x+1.6)));if(a(T,A,.008,.001),n()>.26){const L=y.clone().lerp(T,.3);L.y+=.023,a(L,T,.037+.019*n(),.019,!0),a(y,L,.016,.043,!0)}}}const c=new St;c.setAttribute("position",new st(r,3)),c.setAttribute("color",new st(s,3)),c.setIndex(o),c.computeVertexNormals();const l=new Rf({vertexColors:!0,side:jt});l.onBeforeCompile=d=>{d.uniforms.observer={value:e},d.vertexShader=`uniform vec4 observer;
`+d.vertexShader.replace("#include <begin_vertex>",`
      vec3 deltaBush=instanceMatrix[3].xyz-vec3(observer.x,0.,observer.y);
      float distBush=length(deltaBush.xz);
      float guard=smoothstep(-1.,1.,dot(deltaBush.xz,observer.zw));
      float emerge=(1.-smoothstep(16.,24.,distBush))*max(guard,smoothstep(2.,5.,distBush));
      vec3 transformed=position*emerge;
    `)};const h=new ra(c,l,64);h.frustumCulled=!1,h.receiveShadow=!0,i.add(h);const u=new qe,f=new U;return(d,p,v,g,m)=>{const y=Dl(p-34,p+34,v-34,v+34,g);let _=0;for(const x of d){if(x.d<100||Math.abs(x.x-p)>31||Math.abs(x.d-v)>31)continue;const E=Ze((x.d-100)/730,0,1);if(x.w*837%1>.78*E)continue;const T=x.h*7,A=x.x+Math.cos(T)*1.76,L=x.d+Math.sin(T)*1.76;if(Kf(y,A,L))continue;const S=(.57+.56*E)*(.69+.5*(x.h%1));if(u.makeRotationY(x.x).scale(f.set(S*1.22,S,S)),h.setMatrixAt(_++,u.setPosition(A,Lt(A,L,g,m),-L)),_===h.instanceMatrix.count)break}h.count=_,h.instanceMatrix.needsUpdate=!0}}function My(i,e){const t=new Nf,n=[],r=[],s=[],o=[];function a(u,f,d,p,v,g){const m=n.length/3;for(const y of[u,f,d,p])n.push(...y),o.push(g);r.push(...v),s.push(m,m+1,m+2,m,m+2,m+3)}if(i==="crown"){const f=(d,p)=>[d-.5,p-.027,.063*(1-(d*2-1)**2)*(1-p)];for(let d=0;d<6;++d){const p=d/6,v=(d+1)/6;a(f(p,0),f(v,0),f(v,1),f(p,1),[p,0,v,0,v,1,p,1],1)}}else if(i==="base"){let f=function(d,p){const[v,g]=u[p],m=d*Math.PI/6,y=v*(1+.09*Math.sin(5*m));return[Math.cos(m)*y,g*(1+.08*Math.cos(3*m)),Math.sin(m)*y]};var c=f;const u=[[0,.006],[.092,.023],[.166,.013],[.363,-.004]];for(let d=0;d<12;d++)for(let p=0;p<3;p++)a(f(d,p),f(d+1,p),f(d+1,p+1),f(d,p+1),[0,p,0,p,0,p+1,0,p+1],.72-.23*Math.cos((d+.5)*Math.PI/6))}else if(i==="shade")for(let u=0;u<6;u++){const f=u/6,d=(u+1)/6;a([-.5,f,0],[.5,f,0],[.5,d,0],[-.5,d,0],[0,f,1,f,1,d,0,d],1)}else if(i==="bark"){let u=function(f,d){const p=f*Math.PI*.2,v=(.047+.004*Math.cos(p*3))*(1-2.4*d);return[v*Math.cos(p),d,v*Math.sin(p)-.012-.25*d]};var l=u;for(let f=0;f<10;f++){const d=f/10,p=(f+1)/10;a(u(f,-.02),u(f+1,-.02),u(f+1,.31),u(f,.31),[d,0,p,0,p,1,d,1],.71-.19*Math.cos((f+.5)*Math.PI*.2))}}else{let f=function(){return u=Math.imul(u,1664525)+1013904223|0,(u>>>0)/4294967296};var h=f;let u=341+e*17;const d=[48,29,53,30][e];for(let p=0;p<d;p++){const v=p*2.39996+.87*f(),g=.136+.784*(p+f())/d,m=(1-g*.82)*(.391+f()*.238),y=Math.sign(Math.cos(v))*(.36+.64*Math.abs(Math.cos(v)))*m,_=Math.sin(v)*m*.92,x=e===2&&f()<.72?0:(e%2?1:0)+(f()>.5?2:0),E=.866-.15*y/m+.06*f(),T=.5*(x%2),A=.5*Math.floor(x/2),L=(S,M)=>[y*S,g+m*(.243*(M-.61)+.039*S*(1-S)),_*S+m*(M-.5)*.124];for(let S=0;S<2;S++){const M=S*.5,C=M+.5,F=T+M*.49+.005,O=T+C*.49+.005,N=A+.005,I=A+.495;a(L(M,0),L(C,0),L(C,1),L(M,1),[F,N,O,N,O,I,F,I],E)}}}return t.setAttribute("position",new st(n,3)),t.setAttribute("uv",new st(r,2)),t.setAttribute("lum",new st(o,1)),t.setIndex(s),t.instanceCount=0,t}function wh(i,e,t,n,r,s,o){const a=e==="base",c=e==="bough",l=e==="bark",h=e==="shade",u=My(e,t),f=new Ff(new Float32Array(7*(c?200:2250)),7).setUsage(pl);u.setAttribute("plant",new pi(f,4,0)),u.setAttribute("form",new pi(f,3,4));const d=new fn({uniforms:{atlas:{value:n},observer:{value:r},weather:o},side:jt,defines:{[e.toUpperCase()]:1,MSAA:s},transparent:h||a,depthWrite:!h&&!a,alphaToCoverage:s&&!h&&!a,vertexShader:`
      ${Bh}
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
    `}),p=new pt(u,d);if(p.frustumCulled=!1,a&&(p.renderOrder=1),e==="crown"){p.castShadow=!0,d.map=n;const g=p.customDepthMaterial=new Cf({depthPacking:Qh,map:n,alphaTest:.42,side:jt});g.onBeforeCompile=m=>{m.vertexShader=`attribute vec4 plant; attribute vec3 form;
`+m.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
          vMapUv.x=(form.y+mix(.004,.996,uv.x))*.25;`).replace("#include <begin_vertex>",`
          vec3 transformed=plant.xyz+
            vec3(position.y*form.z,position.y,0.)*plant.w+
            vec3(.348,0.,.937)*position.x*form.x*plant.w;`)}}i.add(p);const v=Oh(d.uniforms);return(g,m,y,_,x)=>{v(_,x);let E=0;for(const T of g){if(c&&(t!==T.kind||Math.abs(T.x-m)>39||Math.abs(T.d-y)>39)||(a||l)&&(Math.abs(T.x-m)>47||Math.abs(T.d-y)>47)||h&&(Math.abs(T.x-m)>104||Math.abs(T.d-y)>104))continue;const A=f.array;A[E++]=T.x,A[E++]=T.y,A[E++]=-T.d,A[E++]=T.h,A[E++]=T.w,A[E++]=T.kind,A[E++]=T.lean}f.clearUpdateRanges(),E&&(f.addUpdateRange(0,E),f.needsUpdate=!0),u.instanceCount=E/7}}function Sy(i,e,t,n,r,s){e.anisotropy=t.anisotropy=2;const o=new tt,a=["crown","bark","base","shade"].map(v=>wh(i,v,0,v==="crown"||v==="shade"?e:r,o,n,s));for(let v=0;v<4;v++)a.push(wh(i,"bough",v,t,o,n,s));a.push(yy(i,o));let c,l,h,u,f,d=[],p=[];return{get nearby(){return p},get trees(){return d},refresh(v,g,m,y,_){const x=Math.floor(v/wt),E=Math.floor(g/wt);if(x!==c||E!==l||m!==h||u!==y||f!==_){f=_,u=y,c=x,l=E,h=m,d=cy(x,E,m,y,_),p=d.filter(T=>Math.abs(T.x-x*wt)<14&&Math.abs(T.d-E*wt)<14);for(const T of a)T(d,x*wt,E*wt,m,y)}return p},look(v,g,m){o.set(v,-g,Math.sin(m),-Math.cos(m))}}}const $f=i=>Math.max(0,Math.min(1,i)),Is=(i,e,t)=>i+(e-i)*t;function by(){const e=new Uint8Array(65536),t=new Float32Array(16384);let n=92453;function r(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}for(let o=4;o<=128;o*=2){const a=Float32Array.from({length:o*o},r),c=(h,u)=>a[h%o+u%o*o],l=h=>h*h*(3-2*h);for(let h=0;h<128;h++)for(let u=0;u<128;u++){const f=u*o/128,d=h*o/128,p=Math.floor(f),v=Math.floor(d),g=l(f-p),m=l(d-v),y=u+h*128,_=Is(Is(c(p,v),c(p+1,v),g),Is(c(p,v+1),c(p+1,v+1),g),m);t[y]+=(_-.5)*Math.pow(4/o,.51),o===16&&(e[y*4+1]=255*_),o===128&&(e[y*4]=$f(.5+.61*t[y])*255,e[y*4+2]=255*_,e[y*4+3]=255)}}const s=new ia(e,128,128);return s.wrapS=s.wrapT=Gn,s.generateMipmaps=!0,s.minFilter=zn,s.magFilter=Kt,s.needsUpdate=!0,s}const Ey=`
  #include <common>
  #include <packing>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  uniform sampler2D noiseMap;
`;function Zf(i,e,t,n,r,s){const o=vl.clone(Ee.lights);o.noiseMap={value:t},o.cursor={value:0};const a=new fn({uniforms:o,lights:!0,transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform float cursor;
      ${n}
    `,fragmentShader:Ey+r}),c=new pt(e,a);return c.receiveShadow=!0,c.frustumCulled=!1,c.renderOrder=s,i.add(c),o.cursor}const Ah=[[-.33,0,.56,0],[-.241,.019,.98,.36],[-.186,.047,1.1,.95],[-.151,.058,1.1,1],[-.121,.045,.18,1],[-.102,.004,0,1],[-.087,.001,.03,.99],[-.052,0,.22,.97],[.037,0,.31,.94],[.086,0,.43,.95],[.099,.008,.93,1],[.132,.053,1.2,1],[.168,.061,1.1,.98],[.206,.039,.3,.95],[.245,.013,.12,.85],[.276,.005,.25,.6],[.346,0,.55,0]];function Ty(i,e,t){const r=Ah.length,s=7,o=.105,a=new St,c=new _l(new Float32Array(132*r*s),s);c.setUsage(pl),a.setAttribute("position",new pi(c,3,0)),a.setAttribute("profile",new pi(c,4,3));const l=[];for(let _=0;_<264;_++)for(let x=0;x<r-1;x++){const E=_%132*r+x,T=(_+1)%132*r+x;l.push(E,E+1,T,T,E+1,T+1)}a.setIndex(l),a.setDrawRange(0,0);const h=Zf(i,a,t,`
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
  `,2);let u,f,d,p,v;function g(){u=f=d=0,c.clearUpdateRanges(),a.setDrawRange(0,0)}function m(_,x,E,T,A,L,S){const M=Math.cos(E),C=-Math.sin(E),F=e(_,x),O=e(_+M*.4,x+C*.4)-F,N=e(_-M*.4,x-C*.4)-F,I=1-.24*Math.abs(T),B=.53+A*.77;let k=u*r*s;for(const[H,$,j,ie]of Ah){const de=(1-.37*Math.sign(H)*T)*B,Re=Math.random()-.5,ze=$*de*(1+Re*.56),xe=Math.sign(H)*Math.min(1,Math.abs(H)/.115)*.54*S,z=H*I+xe+Math.sign(H)*Math.max(0,Math.abs(H)-.1)*(de-.9+Re*.61)*.46,K=S?e(_+M*z,x+C*z)-F:Math.abs(z)*(z<0?N:O)/.4;c.array[k++]=_+M*z,c.array[k++]=F+K+.015+ze,c.array[k++]=-x-C*z,c.array[k++]=H+xe,c.array[k++]=d,c.array[k++]=j+Re*$*2.3,c.array[k++]=ie*L}c.addUpdateRange(u*r*s,r*s),p=_,v=x,u=(u+1)%132,f=Math.min(132,f+1)}function y(_){const x=Math.abs(_.skid),E=Is(_.heading,_.travel,x);(!f||Math.hypot(_.x-p,_.d-v)>10)&&(g(),m(_.x,_.d,E,_.edge,_.depth,_.flight?0:1-_.ice,x));let T=Math.hypot(_.x-p,_.d-v);if(T<o)return;const A=(_.x-p)*o/T,L=(_.d-v)*o/T;for(;T>=o;)d+=o,m(p+A,v+L,E,_.edge,_.depth,_.flight?0:1-_.ice,x),T-=o;c.needsUpdate=!0,h.value=d+T;const S=(r-1)*6;a.setDrawRange((f===132?u:0)*S,(f-1)*S)}return g(),{update:y,reset:g}}function Rh(i,e,t){const r=new Nf;r.setAttribute("position",new st([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new Ff(new Float32Array(15*960),15);s.setUsage(pl);for(const[y,_]of["birth","motion","shape"].entries())r.setAttribute(_,new pi(s,4,y*4));r.setAttribute("terrain",new pi(s,3,12));const o=Zf(i,r,e,`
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
  `,3);let a,c,l,h,u,f,d;const p=Math.random;function v(){o.value=0,a=c=l=0,h=u=null,f=d=0,s.clearUpdateRanges(),r.instanceCount=0}function g(y,_,x){const T=y.w*y.h*.39/Math.hypot(_,x),A=y.x-_*T,L=y.d-x*T,S=t(A,L),M=y.y+Math.min(4.4,.34*y.h);for(let C=0;C<104;C++){const F=C<14,O=a*15;s.array.set([A+(p()-.5)*.76,M+p()*.47,-L+(p()-.5)*.57,o.value+p()*(F?.34:.24),1.35*p()-.45,-p()*(F?2.45:3.1),p()-.5,F?1.48:1.04,F?.36+.56*p():-(.022+.121*p()**3),p()*6.28,p()*3,F?.24+.26*p():.74+p()*.26,-11,S,0],O),a=(a+1)%960}r.instanceCount=Math.min(960,r.instanceCount+104),s.addUpdateRange(0,960*15),s.needsUpdate=!0}function m(y,_){if(o.value+=y,_.idle)return;const x=_.x-(h??_.x),E=_.d-(u??_.d);h=_.x,u=_.d;const T=Math.abs(_.edge),A=$f(_.speed/18),L=(.24+.76*T)*(.5+.5*A)*(.63+.62*_.depth),S=_.fall>0&&f===0,M=_.fall>.5&&f===1,C=_.landing>.23&&!d;if(d=_.landing||0,_.flight)return;C&&(c+=17*_.landing,l+=98*_.landing);const F=S||M,O=Math.hypot(x,E)*(1-_.fall)*(1-(_.ice||0)*.96);if(O>10)return;const N=_.skid||0,I=Math.abs(N);if(c+=O*(4.5+6.3*L+7*I),l+=O*(25+40*L+14*I),F&&(c+=S?22:14,l+=S?150:95,f++),c<1&&l<1)return;const B=Math.sin(_.heading+N),k=Math.cos(_.heading+N),H=Math.sin(_.heading+.26*N),$=Math.cos(_.heading+.26*N),j=t(_.x,_.d),ie=t(_.x+1,_.d)-j,de=t(_.x,_.d+1)-j,Re=a;function ze(xe){const z=F||C?0:p(),K=p()*2<1+(F?0:.83*_.edge)?-1:1,ce=!F&&!C,fe=Is(ce&&xe?.46:M?-.41:.13,-.39,I)+p()*(.49+.66*I),_e=K*((ce?.137:.06)+p()*.073)+(M?.67*_.side:0),Oe=-B*fe+k*_e-x*z,Ne=-k*fe-B*_e-E*z,D=F?M?5:8:C?4:1.05+6.75*L+2.8*I,oe=K*D*(.31+p()*(xe?.7:1.04)),te=F?7*(p()-.3):_.speed*(.2+p()*.33),ne=(F?M?3.5:5.3:C?4:1.08+5.2*L)*(.36+.78*p())*(xe?.78:1),Q=H*te+$*oe,pe=$*te-H*oe;let re=a*15;const le=s.array;le[re++]=_.x+Oe,le[re++]=j+ie*Oe+de*Ne+.044,le[re++]=-_.d-Ne,le[re++]=o.value-y*z,le[re++]=Q,le[re++]=ne+ie*Q+de*pe,le[re++]=-pe,le[re++]=xe?.51+.45*p():.28+.49*p(),le[re++]=xe?(.48+.69*L+.23*F)*(.69+.7*p()):-(.008+.03*p()**3),le[re++]=p()*6.28,le[re++]=K*(1.7+3*p()),le[re++]=xe?.49+.34*p():.65+.35*p(),le[re++]=ne,le[re++]=ie,le[re++]=-de,a=(a+1)%960,r.instanceCount=Math.min(960,r.instanceCount+1)}for(;c>=1;)ze(!0),c--;for(;l>=1;)ze(!1),l--;a>Re?s.addUpdateRange(Re*15,(a-Re)*15):(s.addUpdateRange(Re*15,(960-Re)*15),a&&s.addUpdateRange(0,a*15)),s.needsUpdate=!0}return v(),{update:m,reset:v,shed:g}}function wy(i,e){const t=by(),n=Ty(i,e,t),r=Rh(i,t,e),s=Rh(i,t,e);let o=!1,a=0;return{reset(){a=0,n.reset(),r.reset(),s.reset()},update(c,l,h,u){if(!l.fall&&l.age>=a){const f=Math.sin(l.travel),d=Math.cos(l.travel);for(const p of u){const v=p.x-l.x,g=p.d-l.d,m=Math.abs(v*d-g*f),y=v*f+g*d;if(!(p.h<4||y<5.4||y>Math.min(11,l.speed*.66+3)||m<1||m>3.9)){r.shed(p,v,g),a=l.age+2.8+Math.random()*1.8;break}}}h?.kind==="skier"?(s.update(c,{...h,speed:(l.impact||l.speed)*.8,heading:Math.atan(h.dx),edge:h.dx,depth:.43,fall:0}),o=!0):o&&(s.reset(),o=!1),!l.idle&&!l.fall&&n.update(l),r.update(c,l)}}}const{abs:ai,cos:Nl,sin:Ys,hypot:Jf}=Math,nl=[{x:0,d:0,turn:.24,size:1.04,coat:16728369},{x:1.15,d:.91,turn:-1.24,size:.95,coat:1820074,board:!0},{x:2.29,d:1.13,turn:-.83,size:1.01,coat:16760862},{x:4.29,d:-.72,turn:-1.83,size:.92,coat:12770047,board:!0},{x:3.34,d:.44,turn:-1.31,size:.98,coat:2319048}],Ay=["Сюда!","Сбор группы здесь!"],Ch={skier:"Лыжня на втором этаже!",cat:"Ратрак? Брал и выше!",group:"Сбор группы? Я пролётом!"};function nc(i,e,t,n,r,s){return!i.flight||i.air+Lt(i.x,i.d,i.seed,i.route)-Lt(t,n,i.seed,i.route)<r?!1:(i.d>=n&&i.d-n<.24&&ai(i.x-t)<s&&(i.overflight=e),!0)}function Ry(i,e,t,n){const r=t-i.d,s=t-r*.78,o=i.x+Ze(7*Ys(i.travel),-3,3);for(const a of[0,.9,-.9,1.8,-1.8,3,-3,4,-4])for(const c of[.126,.15,.097,.18,.21,.08])for(const l of[n,-n]){const h=l*c,u=o+a;let f=t+29;for(const d of e)if(!(d.d<s-1.6||d.d>f+2)&&(ai(d.x-u-h*(d.d-t))<1.17&&(f=d.d-1.6),f<t+5))break;if(f>=t+5)return{kind:"skier",d:s,x:u+(s-t)*h,dx:h,end:f,age:0}}}function Ph(i,e,t,n){const r=e-i.x,s=t-i.d,o=Ys(i.travel+i.skid),a=Nl(i.travel+i.skid),c=Math.max(0,ai(r*o+s*a)-.38),l=r*a-s*o;return c*c+l*l<n*n}const Lh=i=>2.15+1.65*Ze((i-12)/9.5,0,1);function Cy(i,e,t,n){const r=Ze(i.speed*Nl(i.travel),6,21),s=i.x+Ze(7*Ys(i.travel),-3,3),o=t==="hare",a=o?1.15:r*.55,c=o?r*.82+5.6:9.5,l=o?.84:c/(r-a),h=o?2.45:l+1;for(const u of[n,-n]){const f=u*(o?5.8:a*.35);for(const d of[0,1.8,-1.8,3.8,-3.8]){const p=s-f*l+(o?0:u*1.59),v=i.d+c+d;if(e.every(m=>{if(m.d<v-1||m.d>v+h*a+1)return!0;const y=Ze(((m.x-p)*f+(m.d-v)*a)/(f*f+a*a),0,h);return Jf(m.x-p-y*f,m.d-v-y*a)>(o?.65:1.04)}))return{kind:t,x:p,d:v,vx:f,vd:a,age:0,duration:h}}}}function Py(i=()=>{}){let e,t,n,r,s;function o(u){e=u,t=0,r=null,s=-1,n=null}function a(u,f){const d=Math.floor(t/3),p=t%3,v=d*gt,g=Math.imul(e+t,2654435761)>>>30&1?1:-1,m=v+(p===0?74:p===1?gt/2:Ul),y=m-u.d;if(!(y>(p===0?54:p===1?70:60))&&(t++,!(y<12||kr(u.route,u.x,m,44))))if(p===1){const _=g*Lh(u.speed),x=y/Math.max(10,u.speed*.97);n={kind:"cat",x:u.x+Ze(9*Ys(u.travel),-4,4)-_*x,d:m,vx:_,age:0,distance:0}}else if(p===2&&d%2===0)n={kind:"group",x:u.x+g*1.72,d:m,sign:g,call:0,age:0};else{const _=(Math.imul(e+t,1831565813)>>>29)-3.5;n=Ry(u,f,m+_,g)}}function c(u,f,d){const p=Math.floor(u.d/gt),v=u.d-p*gt,g=v>=308?2:v>=178?1:0,m=p*3+g;if(!u.fall&&m>s&&(g!==0||v>=4)){s=m;const y=Math.imul(e+m,2654435761)>>>0;(y>>>24)/256<(g===0?p===0?.34:0:p===0?1:g===1?.49:.56)&&!r&&Math.abs(u.travel)<.91&&!(g===2&&u.kicker)&&(r=Cy(u,d,g===2?"ski":"hare",y&32768?1:-1))}r&&(r.x+=r.vx*f,r.d+=r.vd*f,r.age+=f,(r.age>=r.duration||r.d<u.d-2)&&(r=null))}function l(u,f,d){if(u.joined)return;if(u.onTrail||kr(u.route,u.x,u.d,7)){n=r=null;return}u.fall||a(u,d),c(u,f,d);const p=n;if(p)if(p.age+=f,p.kind==="skier"){const v=(Lt(p.x-p.dx,p.d-1,e,u.route)-Lt(p.x+p.dx,p.d+1,e,u.route))*.5,g=.78*(u.fall?u.impact:u.speed)*f/Jf(1,v);if(p.x+=p.dx*g,p.d+=g,p.d>p.end||p.d<u.d-3){n=null;return}!u.fall&&Ph(u,p.x,p.d,.62)&&!nc(u,"skier",p.x,p.d,1.63,.49)&&qs(u,p.x>u.x?-1:1,"skier")}else if(p.kind==="cat"){if(u.fall||(p.vx=xn(p.vx,Math.sign(p.vx)*Lh(u.speed),.9,f)),p.distance+=f*ai(p.vx),p.x+=f*p.vx,p.d<u.d-3){n=null;return}const v=ai(u.x-p.x)<3.7+.34*ai(Ys(u.travel+u.skid));!u.fall&&v&&ai(p.d-u.d)<2.13+.34*ai(Nl(u.travel+u.skid))&&!nc(u,"cat",p.x,p.d,3.18,3.42)&&qs(u,p.x>u.x?-1:1,"cat")}else{if(p.d<u.d-4){n=null;return}if(u.fall)return;const v=(p.d-u.d)/u.speed;v>0&&p.call<2&&v<(p.call===0?2.85:1.82)&&ai(p.x-u.x)<16&&i(p.call++,p.x-u.x);for(const g of nl){const m=p.x+p.sign*g.x,y=p.d+g.d;if(!(!Ph(u,m,y,.71)||nc(u,"group",m,y,1.77*g.size,.53))){u.joined=!0,u.reason="group",u.air=u.flight=u.vy=0,u.speed=u.edge=u.turnRate=0;return}}}}function h(u,f,d){l(u,f,d);const p=u.kicker;p?.walker&&p.fired&&!p.called&&!u.fall&&(p.called=!0,i(2+p.voice,p.walker.x-u.x)),u.overflight&&(!u.flight||u.joined)&&(!u.fall&&!u.joined&&(u.badge=u.overflight,u.badgeUntil=u.age+2.6),u.overflight="")}return{reset:o,update:h,get current(){return n},get detail(){return r}}}const{PI:Fl,sin:xs,cos:Qf}=Math;function ys(i,e){const t=[],n=[],r=[],s=new We,o=12;for(const[l,h]of e)for(let u=0;u<h.length;u++){const[f,d,p,v,g]=h[u],m=t.length/3;s.setHex(g);for(let y=0;y<o;y++){const _=2*Fl*y/o;if(t.push(f,d+p*Qf(_),l+v*xs(_)),n.push(s.r,s.g,s.b),!u)continue;const x=m+y,E=m+(y+1)%o;r.push(x-o,E-o,x,x,E-o,E)}}const a=new St;a.setAttribute("position",new st(t,3)),a.setAttribute("color",new st(n,3)),a.setIndex(r),a.computeVertexNormals();const c=new pt(a,i);return c.castShadow=c.receiveShadow=!0,c}function Ly(){const i=new kn({vertexColors:!0,roughness:.94}),e=16118763,t=11777210,n=3156529,r=10064789,s=new ln,o=ys(i,[[0,[[-.47,.05,0,0,e],[-.42,.09,.062,.072,e],[-.34,.075,.05,.058,t],[-.31,.04,0,0,t]]],[0,[[-.4,.015,0,0,t],[-.36,.018,.112,.099,t],[-.25,.04,.176,.145,e],[-.11,.048,.174,.139,e],[.04,.024,.139,.118,t],[.16,.024,.124,.101,e],[.23,.082,.08,.08,t],[.28,.13,0,0,e]]],[0,[[.12,.12,0,0,t],[.17,.145,.096,.088,e],[.24,.15,.115,.099,e],[.3,.148,.093,.092,t],[.36,.12,.064,.071,e],[.406,.131,.028,.04,e],[.413,.134,.019,.025,n],[.42,.134,0,0,n]]],...[-.088,.088].map(c=>[c,[[.267,.17,0,0,n],[.287,.17,.021,.015,n],[.31,.17,0,0,n]]])]);s.add(o);const a=[];for(const c of[-1,1]){const l=ys(i,[[0,[[0,0,.032,.018,t],[.083,0,.044,.026,e],[.185,-.01,.035,.021,r],[.212,-.014,.028,.018,n],[.254,-.021,0,0,n]]]]);l.position.set(.204,.216,c*.044),l.rotation.y=c*.16;const h=ys(i,[[0,[[-.14,-.013,0,0,r],[-.095,-.023,.102,.049,e],[0,-.045,.123,.068,e],[.059,-.079,.062,.046,t],[.071,-.122,.05,.037,t],[.18,-.147,.031,.032,e],[.209,-.146,0,0,t]]]]);h.position.set(-.231,-.028,c*.091);const u=ys(i,[[0,[[-.049,-.037,0,0,r],[0,-.051,.081,.039,t],[.043,-.104,.047,.03,e],[.14,-.131,.024,.023,e],[.165,-.13,0,0,r]]]]);u.position.set(.131,-.065,c*.064),o.add(h,u,l),a.push({ear:l,rear:h,front:u,side:c})}return{root:s,hop(c){const l=c/.47%1,h=Fl*l;o.position.y=.211+1.01*l*(1-l),o.rotation.z=.24*Qf(h),o.scale.x=.94+.15*xs(h);for(const{ear:u,rear:f,front:d,side:p}of a)u.rotation.z=2.03+.51*xs(h)+.15*p,f.rotation.z=-1.42*xs(h*1.1)+.09*p,d.rotation.z=-.49+.66*xs(h)+.14*p}}}function Iy(){const s=ys(new kn({vertexColors:!0,roughness:.38}),[[0,[[-.92,.093,0,0,1515829],[-.89,.074,.009,.061,1515829],[-.8,.027,.014,.068,16722204],[-.63,.013,.012,.066,16722204],[-.62,.013,.012,.066,16764200],[-.48,.018,.015,.062,16764200],[-.47,.018,.015,.062,1515829],[-.21,.021,.016,.054,1515829],[0,.025,.018,.051,16722204],[.4,.016,.014,.058,16722204],[.68,.016,.012,.07,16722204],[.69,.019,.013,.07,13687520],[.73,.029,.012,.073,13687520],[.74,.031,.012,.073,16722204],[.85,.092,.01,.067,16722204],[.92,.145,0,0,1515829]]],[0,[[-.36,.04,0,0,3555416],[-.32,.049,.036,.048,3555416],[-.25,.059,.044,.044,1515829],[-.218,.085,.064,.05,1515829],[-.18,.087,.063,.049,16764200],[-.14,.074,.034,.045,1515829],[-.137,.071,0,0,1515829]]],[0,[[.077,.064,0,0,1515829],[.082,.071,.036,.043,1515829],[.119,.083,.05,.05,1515829],[.16,.064,.037,.048,13687520],[.237,.054,.03,.04,1515829],[.25,.042,0,0,1515829]]]]);s.rotation.y=Fl/2;const o=new ln;return o.add(s),o}const ps=new U;function vn(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;ps.copy(e),ps[n]=0,ps.normalize();const l=.5*o/(o+a),h=1-ps.angleTo(i)/c;return Math.sign(ps[t])===1?h*l:a/(o+a)+l+l*(1-h)}class Ol extends Ii{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new U,l=new U,h=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new U,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*s,u[m+1]=h.y*Math.sign(c.y)+l.y*s,u[m+2]=h.z*Math.sign(c.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=vn(v,l,"z","y",s,n),d[y+1]=1-vn(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[y+0]=1-vn(v,l,"z","y",s,n),d[y+1]=1-vn(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[y+0]=1-vn(v,l,"x","z",s,e),d[y+1]=vn(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),d[y+0]=1-vn(v,l,"x","z",s,e),d[y+1]=1-vn(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),d[y+0]=1-vn(v,l,"x","y",s,e),d[y+1]=1-vn(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[y+0]=vn(v,l,"x","y",s,e),d[y+1]=1-vn(v,l,"y","x",s,t);break}}static fromJSON(e){return new Ol(e.width,e.height,e.depth,e.segments,e.radius)}}function Dy(){const i=document.createElement("canvas");i.width=1024,i.height=192;const e=i.getContext("2d");e.fillStyle="#ebf5ff",e.beginPath(),e.moveTo(0,40);for(let n=0;n<1024;n+=5)e.lineTo(n,33+Math.sin(n*.07)*5+Math.cos(n*.018)*19+Math.sin(n*3)*3);e.lineTo(1024,192),e.lineTo(0,192),e.fill(),e.fillStyle="#94b6e4",e.beginPath(),e.moveTo(6,180),e.lineTo(220,0),e.lineTo(428,180),e.lineTo(358,180),e.lineTo(217,68),e.lineTo(104,180),e.fill(),e.fillStyle="#321a56",e.font="italic 1000 88px sans-serif",e.fillText("ЙЕТИ ФРИРАЙД",258,149,742);const t=new oa(i);return t.colorSpace=Pt,t.anisotropy=4,t}function Uy(i){const e=new ln,t=[],n=[],r=Dy(),s=7418285,o=5318787,a=1054503,c=5793924,l=10399427,h=1454930,u=16120319,{sin:f,cos:d,PI:p}=Math;function v(I,B,k=!1){const H=new We(B),$=I.attributes.position,j=[];for(let de=0;de<$.count;de++){if(k){const Re=($.getY(de)-1.75)/1.08;H.set(726574).lerp(new We(7847145),Math.max(0,Re)*.79)}j.push(H.r,H.g,H.b)}I.setAttribute("color",new st(j,3)),I.deleteAttribute("uv"),(k?n:t).push(I.index?I.toNonIndexed():I)}function g(I,B,k,H,$,j,ie,de=.04){const Re=de>0?new Ol($,j,ie,1,de):new Ii($,j,ie);v(Re.translate(B,k,H),I)}function m(I,B,k,H=0,$=.015){const j=new bf(B.map(de=>new Me(...de))),ie=new bl(j,{depth:k,bevelEnabled:$>0,bevelSize:$,bevelThickness:$,bevelSegments:1});v(ie.translate(0,0,H-k/2),I,I===h)}function y(I,B,k,H=.021){const $=new U(...B),j=new U(...k),ie=new xf($,j);v(new El(ie,1,H,6,!1),I)}function _(I,B,k,H,$,j){v(new qo($,$,j,16).rotateX(p/2).translate(B,k,H),I)}g(a,-.24,.99,0,5.67,.43,2.54,.12),g(o,-1.47,1.96,0,3.26,1.86,2.44,.15),g(s,-1.47,2.8,0,3.29,.21,2.47,.095),g(u,-1.55,2.905,-.02,3.12,.128,2.35,.064),m(s,[[.25,1.09],[2.64,1.09],[2.8,1.37],[2.71,1.75],[2.17,2.76],[.24,2.76]],2.42,0,.074),m(a,[[2.16,2.72],[2.22,2.7],[2.74,1.7],[2.65,1.69]],2.32),m(h,[[2.21,2.65],[2.255,2.65],[2.717,1.79],[2.66,1.79]],2.19),g(s,1.21,2.79,0,2.19,.16,2.59,.07),g(u,1.16,2.877,.05,2.02,.11,2.4,.05),g(a,1.26,2.876,.05,.79,.095,1.15,.04);for(const I of[-1,1]){const B=I*1.25;g(s,-1.47,1.47,I*1.221,3.04,.71,.043,.018);for(let j=0;j<3;j++){const ie=-2.49+j*1.016;g(a,ie,2.273,I*1.218,.924,.78,.08,.04),m(h,[[ie-.413,1.948],[ie+.413,1.948],[ie+.413,2.593],[ie-.413,2.593]],.036,I*1.258),y(c,[ie-.41,2.405,B*1.04],[ie+.41,2.405,B*1.04],.012)}m(a,[[.47,1.87],[2.53,1.87],[2.106,2.65],[.47,2.65]],.045,B*1.03),m(h,[[.532,1.936],[2.43,1.936],[2.065,2.59],[.532,2.59]],.02,B*1.056,.008),y(a,[1.36,1.89,B*1.075],[1.24,2.634,B*1.075],.027),y(a,[2.734,1.745,I*.55],[2.512,2.207,I*.91],.019),y(a,[2.55,2.16,I*1.01],[2.397,2.439,I*.26],.015),y(a,[2,2.68,B],[2.11,2.63,B*1.31],.034),g(a,2.129,2.45,B*1.3,.163,.42,.18,.062),g(a,.646,1.776,B*1.037,.214,.051,.056,.02),g(c,.23,1.905,B*1.03,.044,1.618,.037,0),y(a,[-2.92,3.06,I*1.12],[-.07,3.06,I*1.12],.027);for(const j of[-2.92,-1.28,-.07])y(a,[j,2.86,I*1.12],[j,3.08,I*1.12],.024);g(16751115,2.76,1.49,.79*I,.093,.162,.52),g(16776652,2.789,1.49,.74*I,.083,.15,.29),g(16726048,-3.086,2.38,1.06*I,.1,.547,.121);for(let j=0;j<8;j++)g(a,-.64+.086*j,1.446,B,.049,.46,.075,0);g(c,-1.47,1.128,B,3.126,.074,.144,.016),g(c,1.389,1.117,B,2.284,.074,.143,.016);for(const j of[-2.982,-1.982,-.957,-.015]){g(3611485,j,1.503,B,.024,.65,.025,0);for(const ie of[1.32,1.71])g(l,j,ie,B*1.013,.064,.043,.039,0)}if(I>0)for(const j of[1.35,1.74,2.19,2.606])y(c,[-3.195,j,-.55],[-3.195,j,.12]);g(16751891,-2.889,1.21,B*1.03,.168,.06,.03,0),g(16751891,2.384,1.18,B*1.045,.169,.065,.044,0);const k=new pt(new ar(2.27,.46),new kn({map:r,alphaTest:.5}));k.position.set(1.466,1.42,I*1.293),k.rotation.y=I>0?0:p,e.add(k);const H=I*1.246,$=[];for(let j=0;j<18;j++){const ie=j/18*p*2;$.push([-.25+Math.sign(d(ie))*2.275+.464*d(ie),.487+.464*f(ie)])}m(a,$,1.006,H,.016);for(const j of[.109,.86])g(c,-.25,j,1.756*I,4.52,.04,.034,0);for(let j=0;j<6;j++){const ie=-2.51+j*.901;for(const[de,Re,ze]of[[2372165,.355,1.766],[c,.252,1.785],[a,.202,1.812],[l,.094,1.838]])_(de,ie,.47,I*ze,Re,.042);for(let de=0;de<6;de++){const Re=p*de/3;g(l,ie+.15*d(Re),.47+.15*f(Re),1.843*I,.029,.029,.019,0)}}y(c,[2.078,.72,I*.76],[3.22,.39,I*1.31],.089),y(l,[2.36,.975,I*.76],[3.23,.439,I*1.25],.045)}for(const I of[-.55,.12])y(c,[-3.195,1.125,I],[-3.195,2.813,I],.027);m(c,[[3.15,.097],[3.383,.097],[3.297,.312],[3.31,.66],[3.404,.87],[3.29,.87],[3.167,.68]],3.93),g(l,3.367,.884,0,.125,.065,3.987,.024),g(u,3.37,.136,0,.154,.172,3.9,.064),g(a,.591,2.934,0,.253,.14,.261,.034);const x=new pt(fh(t),new kn({vertexColors:!0,roughness:.55,metalness:.09}));x.castShadow=x.receiveShadow=!0,e.add(x);const E=new pt(fh(n),new kn({vertexColors:!0,roughness:.19,metalness:.18}));e.add(E);for(const I of[x,E]){const B=I===E;I.material.customProgramCacheKey=()=>B?"windshield":"coachwork",I.material.onBeforeCompile=k=>{k.uniforms.taiga={value:i},k.vertexShader=`varying vec3 localPos;
`+k.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;localPos=position;"),k.fragmentShader=`varying vec3 localPos; uniform sampler2D taiga;
`+k.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 uv=vec2(localPos.x+localPos.z,localPos.y);
          vec3 q=fract(vec3(floor(uv*149.),floor(uv.x*67.))*.1031);
          q+=dot(q,q.yzx+33.33);
          float grain=fract((q.x+q.y)*q.z);
          ${B?`
            vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            vec3 landscape=texture2D(taiga,vec2(.5+atan(ray.x,-ray.z)*.26,.66+ray.y)).rgb;
            outgoingLight=mix(outgoingLight,vec3(.16,.36,.66)*landscape,.52);
            outgoingLight+=.04*grain*grain;`:`
            float h=localPos.y;
            float snow=exp(-abs(h-1.11)*4.)+.4*exp(-abs(h-.09)*7.);
            outgoingLight*=.92+.19*grain;
            outgoingLight+=vec3(.52,.63,.74)*smoothstep(.97-.48*snow,1.,grain)*snow;
          `}
          #include <opaque_fragment>`)}}const T=new pt(new qo(.102,.132,.179,12),new kn({color:16751380,emissive:16734208}));T.position.set(.591,3.085,0),e.add(T);const A=58,L=4.55,S=.49,M=p*S,C=2*(L+M),F=new ra(new Ii(.091,.067,1.148),new kn({color:9939136,roughness:.53,metalness:.26}),2*A),O=new qe;e.add(F);function N(I,B=0){T.material.emissiveIntensity=.33+4*Math.max(0,d(I*9))**6;for(let k=0;k<A;k++){const H=(k*C/A+B)%C,$=H<L+M?1:-1,j=$===1?H:H-L-M,ie=Math.max(0,(j-L)/S),de=-.25+$*(Math.min(L,j)-L/2+S*f(ie)),Re=.487+$*S*d(ie);O.makeRotationZ(-ie),F.setMatrixAt(k,O.setPosition(de,Re,1.246)),F.setMatrixAt(k+A,O.setPosition(de,Re,-1.246))}F.instanceMatrix.needsUpdate=!0}return N(0),{root:e,animate:N}}const{PI:ic,abs:Wi,sin:ii}=Math,Ih=new U,Ny=new U(0,1,0),Xi=new U;function qi(i,e){const t=new Set;return e.visible=!1,i.add(e),e.traverse(n=>{if(!n.material||t.has(n.material))return;n.isSkinnedMesh&&(n.material=n.material.clone());const r=n.material.onBeforeCompile;n.material.onBeforeCompile=s=>{r(s),s.fragmentShader=s.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if(opacity<1. && opacity<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
      `)},t.add(n.material)}),n=>{if(e.visible=n>0,e.visible)for(const r of t)r.opacity=n}}async function Fy(i,e,t,n,r){function s(O,N,I,B){O.position.set(N,r(N,I)+.006,-I),Ih.set(r(N-.55,I)-r(N+.55,I),1.1,r(N,I+.55)-r(N,I-.55)).normalize(),O.quaternion.setFromUnitVectors(Ny,Ih),O.rotateY(B)}const o=Uy(n),a=new ln,c=await Promise.all(nl.map(async O=>{const N=await Ls({source:(O.board?e:t).asset,skier:!O.board,coat:O.coat});return N.setLite(!0),N.root.scale.setScalar(O.size),a.add(N.root),N})),l=qi(i,a),h=qi(i,t.root),u=qi(i,o.root),f=await Ls({source:e.asset,hiking:!0,coat:16009497}),d=qi(i,f.root);f.setLite(!0);function p(O){const N=O.kicker;if(!N?.walker){d(0);return}const I=O.age-N.born,{x:B,d:k}=N.walker,H=Math.hypot(O.x-B,O.d-k);if(d(Ze(Math.min((k-O.d+3)*.65,(66-H)*.07),0,1)),!f.root.visible)return;const $=N.fired?Ze((O.age-N.fired)*8,0,1):0;s(f.root,B,k,-N.sign*.14),f.walk(I,$,-N.sign*(.45+.91*$))}const v=Ly(),g=Iy(),m=qi(i,v.root),y=qi(i,g),_=[16727333,309418,1926143,14239577,9643664,16746534,11918881],x=[],E=new sa,T=new qe,A=new Dn(new U,1.72);async function L(O){const N=await Ls({source:(O.board?e:t).asset,skier:!O.board,coat:_[O.i%_.length]});N.setLite(!0),x[O.i]={actor:N,show:qi(i,N.root)}}let S=0;function M(O,N,I,B){if(O.metres>1500&&S<N.length&&L(N[S++]),!!S){O.route&&(B.updateMatrixWorld(),E.setFromProjectionMatrix(T.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)));for(const k of N){if(!x[k.i])continue;const{show:H,actor:$}=x[k.i];if(!O.route||!k.active||!k.visible){H(0);continue}const j=Math.hypot(O.x-k.x,O.d-k.d);if(A.center.set(k.x,r(k.x,k.d)+.86,-k.d),j>90||j>15&&!E.intersectsSphere(A)){H(0);continue}const ie=O.age+k.phase;if(H(Ze(Math.min((90-j)/25,(k.d-O.d+2)*.7,(dt-9-k.z)/6),0,1)),s($.root,k.x,k.d,(k.board?0:ic)-k.turn),k.board){const de=k.gettingUp?.63+.34*ii(ie*2.7):k.rest?.97:0;$.pose({time:ie,dt:I,speed:k.speed,sit:de,compression:k.rest?0:.45*ii(ie*2.1),edge:k.rest?0:.43*ii(ie*(k.speed<9?.77:1.04))})}else $.skiPose(ie,!0,!1,.58*ii(ie),.4*ii(ie*1.43))}}}const C=document.getElementById("callout");function F(O,N,I,B){if(!C.hidden&&["uphill","jump"].includes(C.dataset.arrow))return;const k=C.lastElementChild;k.textContent!==O&&(k.textContent=O),C.dataset.arrow=B,C.hidden=!1;const H=Math.min(112,innerWidth*.5),$=Ze(N,H,innerWidth-H);C.style.left=$+"px",C.style.setProperty("--pointer",Ze(N-$,-O.length*3.4,O.length*3.4)+"px"),C.style.top=Math.max(83,I)+"px"}return function(N,I,B,k,H,$,j){p(N),M(N,$,k,B);const ie=H?Ze(Math.min(H.age*4,(H.duration-H.age)*3,(H.d-N.d+2)*.7),0,1):0;if(m(H?.kind==="hare"?ie:0),y(H?.kind==="ski"?ie:0),H){const{x:z,d:K,vx:ce,vd:fe,age:_e}=H;H.kind==="hare"?(s(v.root,z,K,Math.atan2(fe,ce)),v.hop(_e)):(s(g,z,K,-Math.atan2(ce,fe)+.047*ii(7*_e)),g.position.y+=.014+.012*ii(16*_e))}const de=I?I.d-N.d:0,Re=I?Ze(I.age*2.7,0,1):0;u(I?.kind==="cat"?Re*Ze(de+2.95,0,1):0),l(I?.kind==="group"?Re*Ze((de+3.45)*.55,0,1):0),h(I?.kind==="skier"?Math.min(Re,Ze((I.end-I.d)*.34,0,1),Ze((de+3)*.65,0,1)):0),C.hidden=!0;const ze=N.kicker;if(ze?.called&&N.age-ze.fired<1.38)F(qx[ze.voice],innerWidth*.5,innerHeight*.19,"cheer");else if(ze&&!ze.fired&&ze.d-N.d<45&&ze.d-N.d>10&&Wi(ze.x-N.x)<25&&!I){const z=ze.x-N.x-(ze.d-N.d)*Math.tan(N.travel);F("Кикер · "+Math.ceil(ze.d-N.d)+" м",innerWidth*.5,innerHeight*.19,Wi(z)<2.55?"jump":z<0?"left":"right")}if(N.warning>0&&F("В гору? Ты же не ратрак!",innerWidth*.5,innerHeight*.19,"uphill"),j?.object){const K=j.range/Math.max(1,N.speed)<(N.holding?.76:.6)?N.holding?"Отпусти!":"Прыгай!":Math.ceil(j.range)+" м";F(kh[j.object.kind]+" · "+K,innerWidth*.5,innerHeight*.19,"jump")}if(N.route){const z=N.d-N.route.d;if(z>-74&&z<19){const K=un(N.route,49)>N.x;F("Синяя трасса "+(K?"справа":"слева"),innerWidth*.5,innerHeight*.19,K?"right":"left")}}if(!I)return;const xe=I.age;if(N.holding&&N.charge>.74&&!N.flight&&de>0){const z=de/Math.max(1,N.speed*(I.kind==="skier"?.22:.97)),K=I.x-N.x+(I.kind==="cat"?I.vx*z:I.kind==="skier"?I.dx*.78*N.speed*z:2*I.sign)-ii(N.travel)*N.speed*z;z<(I.kind==="cat"?1.06:.93)&&z>.47&&Wi(K)<(I.kind==="cat"?3.76:I.kind==="group"?2.78:.81)&&F("Отпусти оба!",innerWidth*.5,innerHeight*.19,"jump")}if(I.kind==="skier"){const z=I.x-N.x;Wi(z)<10&&de>N.speed*.27&&de<N.speed*.71&&xe>.46&&F(z<0?"Лыжник слева":"Лыжник справа",innerWidth*.5,innerHeight*.19,z<0?"left":"right"),t.setLite(de>7),s(t.root,I.x,I.d,ic-Math.atan(I.dx));const K=r(I.x,I.d+1.25)+r(I.x,I.d-1.25)-2*r(I.x,I.d);t.skiPose(xe,!0,!1,I.dx*1.6+.24*ii(xe*2.1),Ze(K*6,-1,1))}else I.kind==="cat"?(s(o.root,I.x,I.d,I.vx>0?0:ic),o.animate(xe,I.distance),de<3.6*N.speed&&de>N.speed&&Wi(I.x-N.x)<18&&F(I.vx>0?"Ратрак едет вправо":"Ратрак едет влево",innerWidth*.5,innerHeight*.19,I.vx>0?"right":"left")):(c.forEach((z,K)=>{const ce=nl[K];s(z.root,I.x+ce.x*I.sign,I.d+ce.d,ce.board?ce.turn:ce.turn*I.sign),ce.board?z.pose({time:xe+K,dt:k,idle:!0}):z.skiPose(xe+K,!1,K===0)}),I.call&&de>-.5&&Wi(N.x-I.x)<16&&(B.updateMatrixWorld(),Xi.copy(c[0].root.position),Xi.y+=2.28,Xi.project(B),Xi.z<1&&Wi(Xi.x)<1.17&&F(Ay[I.call-1],(.5+Xi.x*.5)*innerWidth,(.5-Xi.y*.5)*innerHeight-30,"guide")))}}var Oy={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};function By(i){const e=i.createBuffer(1,Math.ceil(i.sampleRate*4.7),i.sampleRate),t=e.getChannelData(0);let n=0,r=0;for(let s=0;s<t.length;s++){const o=Math.random()*2-1;r+=.12*(o-r),n=Math.max(n*.995,Math.random()<.0017?Math.random():0),t[s]=(.39*o+.75*r)*(.65+n)}return e}function ky(i){const e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);let n=0,r=0;for(let s=0;s<t.length;s++){const o=s/i.sampleRate,a=Math.random()*2-1;n+=.034*(a-n),r+=.31*(a-r);const l=(.43*Math.sin(2*Math.PI*(47*o+3*(1-Math.exp(-22*o))))+1.65*n)*Math.exp(-14*o),h=(.31*r+.6*n)*Math.exp(-5.4*o);t[s]=.74*(l+h)*Math.min(1,o*420)}return e}function zy(i){const e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=By(i),n=ky(i),r=()=>i.createStereoPanner?.()??i.createGain(),s=r();s.connect(e);function o(y,_,x,E,T){const A=i.createBufferSource();A.buffer=t,A.loop=!0,A.playbackRate.value=x;const L=i.createBiquadFilter();L.type="bandpass",L.Q.value=T,L.frequency.value=E;const S=i.createGain();return S.gain.value=0,A.connect(L).connect(S).connect(y),A.start(0,_),{gain:S.gain,hz:L.frequency}}const a=[-1,1].map(y=>{const _=r();return _.pan&&(_.pan.value=y*.76),_.connect(e),o(_,1+y,.86+y*.05,380,.52)}),c=o(s,2.8,.97,260,.72),l=o(s,.4,1.07,2650,.66),h=r();h.connect(e);const u=o(h,1.8,.55,113,2),f=o(h,1.2,.65,478,1.4),d=[];let p;for(const[y,_]of["here","group","woo","yeah"].entries())fetch(Oy[_+".mp3"]).then(x=>x.arrayBuffer()).then(x=>i.decodeAudioData(x)).then(x=>{d[y]=x}).catch(()=>{});function v(){p?.stop(),p=null}function g(y,_){if(!d[y])return;v();const x=r();x.pan&&(x.pan.value=Math.tanh(_/8)*.72),p=i.createBufferSource(),p.buffer=d[y],p.connect(x).connect(e),p.start()}function m(y,_,x){const E=i.currentTime,T=(B,k,H=.065)=>B.setTargetAtTime(k,E,H),A=x?.kind==="cat",L=A?Math.hypot(y.x-x.x,y.d-x.d):100,S=Math.max(0,1-L/42)**2;h.pan&&T(h.pan,A?Math.tanh((x.x-y.x)/9):0),T(u.gain,S*(1.15+.16*Math.sin(E*21))),T(f.gain,S*(.26+.2*Math.sin(E*56)),.015);const M=Math.min(1.2,y.speed/21),C=Math.abs(y.edge),F=Math.abs(y.skid),O=Math.max(0,1-y.fall*3)*Math.sqrt(M),N=1+.1*Math.sin(E*2.63)+.07*Math.sin(E*4.4);for(const B of a)T(B.gain,.26*O*M*N,.18),T(B.hz,220+400*M,.21);const I=y.flight?0:O;if(T(c.hz,180+200*M+140*C),T(c.gain,I*(.23+.41*C+.74*y.landing+.36*F)*(.9+.36*y.depth)),T(l.hz,1950+1620*y.ice+1300*C+650*M-880*y.depth),T(l.gain,I*(.053+.17*y.ice+.25*C+.28*F)*(1.1-.24*y.depth)),s.pan&&T(s.pan,-.41*y.edge-.12*Math.sin(y.heading),.1),_){const B=i.createBufferSource();B.buffer=n,B.connect(e),B.start()}}return{master:e.gain,ride:m,speak:g,quiet:v}}function Hy(){let i,e,t,n=-1,r=!1,s=!1,o=!1,a=!1;function c(h=!1){!e||!h&&o===(s&&!r)||(o=s&&!r,clearTimeout(t),e.master.setTargetAtTime(o?.8:0,i.currentTime,.027),o?!h&&i.state!=="running"&&i.resume().catch(()=>{}):(e.quiet(),t=setTimeout(()=>i.suspend().catch(()=>{}),280)))}function l(){clearTimeout(t),i?.close().catch(()=>{}),i=e=null,o=s=a=!1,n=-1}return{unlock(){const h=window.AudioContext||window.webkitAudioContext;if(h)try{i||(i=new h),i.state!=="running"&&i.resume().catch(()=>{}),e||(e=zy(i)),c(!0)}catch{l()}},mute(h){r=h,c()},speak(h,u){o&&e.speak(h,u)},update(h,u,f){s=u,c();const d=!a&&h.fall>0;a=h.fall>0,!(!o||!d&&i.currentTime-n<1/36)&&(n=i.currentTime,e.ride(h,d,f))},dispose:l}}const Dh=document.querySelector('meta[name="gesh-ranking"]').content,vt=i=>document.getElementById(i),Vy=i=>i.toLocaleString("ru-RU")+" м";function Gy(i){const e=window.Telegram?.WebApp?.initData||new URLSearchParams(location.hash.slice(1)).get("tgWebAppData")||"",t=new URLSearchParams(e);t.delete("hash");const n="9167298627",r=["group","supergroup"].includes(t.get("chat_type"))&&t.has("chat_instance"),s=!!(r&&Dh&&/^\d{1,16}$/.test(n)&&t.has("signature"));s&&(vt("standing").textContent="· Рейтинг чата");const o=vt("invite");o.hidden=!!r,o.onclick=E=>{c?.isVersionAtLeast("6.1")&&(E.preventDefault(),c.openTelegramLink(o.href))};const a=vt("leaders");let c,l="loading",h,u=Promise.resolve(),f=0,d=null;function p(){a.open?a.close():vt("instructions").open?vt("instructions").close():i()}function v(){c?.isVersionAtLeast("6.1")&&(a.open||vt("instructions").open||["run","pause","over"].includes(l)?c.BackButton.show():c.BackButton.hide())}function g(){const E=window.Telegram?.WebApp;!e||!E||c||(c=E,c.ready(),c.expand(),c.isVersionAtLeast("6.1")&&c.BackButton.onClick(p),c.isVersionAtLeast("6.9")&&c.setHeaderColor("#075eab"),c.isVersionAtLeast("7.7")&&c.disableVerticalSwipes(),c.isVersionAtLeast("8.0")&&(c.onEvent("deactivated",()=>{l==="run"&&i()}),c.onEvent("activated",()=>window.dispatchEvent(new Event("gesh:active")))),v())}document.querySelector('script[src*="telegram-web-app.js"]')?.addEventListener("load",g,{once:!0}),g(),vt("instructions").addEventListener("close",v),a.addEventListener("close",()=>{f++,v()});async function m(E,T={}){const A=new AbortController,L=setTimeout(()=>A.abort(),9e3);try{const S=await fetch(Dh,{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({action:E,botId:n,initData:t.toString(),...T}),signal:A.signal,credentials:"omit",redirect:"error"});if(!S.ok)throw new Error(S.status===401?"expired":"unavailable");return await S.json()}finally{clearTimeout(L)}}function y(E){const T=vt("standings");T.replaceChildren();const A=E.find(L=>L.me);vt("standing").textContent=A?"· № "+A.place+" в чате":"· Рейтинг чата";for(const L of E){const S=document.createElement("li");L.me&&(S.className="mine");const M=document.createElement("span"),C=document.createElement("b"),F=document.createElement("strong");M.textContent=L.place,C.textContent=L.name+(L.me?" · Вы":""),F.textContent=Vy(L.metres),S.append(M,C,F),T.append(S)}vt("rankStatus").textContent=E.length?"Лучшие спуски в этой группе"+(E.length>=50?" · Топ-50":""):"Пока нет результатов. Заверши первый спуск в этой группе!"}async function _(E){const{rows:T}=await m("finish",E);d=null,y(T)}async function x(){const E=++f;if(vt("personal").querySelector("strong").textContent=vt("record").querySelector("b").textContent,vt("refresh").textContent=s?"Обновить":"Понятно",!s){vt("rankStatus").textContent=r?t.has("signature")?"Рейтинг ещё не подключён к боту. Рекорд сохранится на этом устройстве.":"Обнови Telegram и открой игру из группы заново.":"Чтобы соревноваться с друзьями, поделись игрой в группе Telegram и открой ссылку прямо из чата. У каждой группы свой рейтинг.";return}vt("refresh").disabled=!0,vt("rankStatus").textContent="Загружаем результаты…";try{if(await u,d&&await _(d),E!==f)return;const{rows:T}=await m("list");E===f&&y(T)}catch(T){E===f&&(vt("rankStatus").textContent=T.message==="expired"?"Открой игру заново по ссылке в группе, чтобы подтвердить вход.":"Нет связи с рейтингом. Личный рекорд хранится на этом устройстве.")}finally{E===f&&(vt("refresh").disabled=!1)}}return vt("ranking").onclick=vt("record").onclick=()=>{a.showModal(),v(),x()},vt("dismiss").onclick=()=>a.close(),vt("refresh").onclick=()=>s?x():a.close(),{navigation:v,change(E,T,A){if(l=E,v(),!!s&&(E==="run"&&T!=="pause"&&(h=u.then(async()=>(d&&await _(d).catch(()=>{}),d=null,m("start"))).catch(()=>null)),E==="over"&&A>0&&h)){const L=h;document.body.setAttribute("data-saving",""),vt("standing").textContent="· Сохранение…";const S=L.then(async M=>{if(!M)throw new Error("offline");const C={runId:M.runId,metres:A};d=C,await _(C)}).catch(()=>{vt("standing").textContent="· Локально"});u=S,S.then(()=>{u===S&&document.body.removeAttribute("data-saving")})}}}}function Wy(i,e){const t=Math.min(76,Math.max(42,e*.13)),n=[i];return{side:0,read(r){if(this.side||r.pointerId!==i.pointerId)return 0;for(;n.length&&r.timeStamp-n[0].timeStamp>150;)n.shift();for(const s of n){const o=r.clientX-s.clientX,a=r.clientY-s.clientY;if(Math.abs(o)>=t&&Math.abs(o)>1.65*Math.abs(a))return this.side=Math.sign(o),this.side}return n.push(r),0}}}var Xy={"branches.webp":"./assets/branches.webp?v=8a54b28caa1c","firs.webp":"./assets/firs.webp?v=ba24ffff432e","group.mp3":"./assets/group.mp3?v=282649375865","here.mp3":"./assets/here.mp3?v=9d125f0c9705","powder.webp":"./assets/powder.webp?v=d72b7db2aa5e","rider.glb":"./assets/rider.glb?v=ec3c3f9b1954","skier.glb":"./assets/skier.glb?v=9c8bcc54f6f4","spindrift.jpg":"./assets/spindrift.jpg?v=bb3cdd04116e","taiga.webp":"./assets/taiga.webp?v=fb6dba9375eb","woo.mp3":"./assets/woo.mp3?v=0f15724e5c13","yeah.mp3":"./assets/yeah.mp3?v=4db0fc337b91"};const nt=i=>document.getElementById(i),Yi=document.body,ri=nt("mountain"),Di={read(i){try{return localStorage.getItem("gesh-powder-"+i)}catch{return null}},set(i,e){try{localStorage.setItem("gesh-powder-"+i,e)}catch{}}};for(const i of["far","rate"])nt(i).checked=Di.read(i)==="1",nt(i).onchange=()=>Di.set(i,nt(i).checked?"1":"0");const Ji=Hy();let Ar=Number(Di.read("best"))||0,Ai=Di.read("silent")==="1";function ed(){nt("sound").querySelector("use").setAttribute("href",Ai?"#quiet":"#audio"),nt("sound").setAttribute("aria-label",Ai?"Включить звук":"Выключить звук"),Ji.mute(Ai)}ed();nt("sound").onclick=()=>{Ai=!Ai,Ai||Ji.unlock(),Di.set("silent",Ai?"1":"0"),ed()};const td=()=>{nt("record").querySelector("b").textContent=Ar.toLocaleString("ru-RU")+" м"};td();nt("back").onclick=nt("ok").onclick=()=>nt("instructions").close();const qy={tree:["Ёлка была против","Обнял Сибирь","Опять эта ёлка","Ёлка не уступила","Шишки в подарок"],skier:["Лыжня занята","Разошлись во мнениях","Две лыжи и доска","Палки в крепления"],log:["Не взял бревно","На пути — валежник"],rock:["Камень оказался крепче","Скала на связи"],well:["По уши в пухляке","Проверил глубину"],ravine:["До берега был метр","Не долетел"],creek:["Промочил ботинки","Зимнее купание"],board:["Доска встретила доску","Не разъехались"],cat:["Ратрак не заметил","У него главная","Раскатали в вельвет","Ратрак вне конкурса"]};function Yy(i){if(i==="pass")return"Вы не купили единый скипасс";if(i==="group")return"Сбор группы";const e=Di.read("quip"),t=qy[i].filter(r=>r!==e),n=t[Math.floor(Math.random()*t.length)];return Di.set("quip",n),n}async function jy(){const i=new Gx({canvas:ri,antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Vh;const e=new Gp,t=new Yt(54,1,.065,370),n=new Df,[r,s,o,a,c,l,h]=await Promise.all([...["taiga.webp","firs.webp","branches.webp","spindrift.jpg","powder.webp"].map(P=>n.loadAsync(Xy[P])),Ls(),Ls({skier:!0})]);l.root.traverse(P=>{P.material?.name==="Lens"&&(P.material.onBeforeCompile=J=>{J.uniforms.mountain={value:r},J.fragmentShader=`uniform sampler2D mountain;
`+J.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
          vec3 reflection=texture2D(mountain,vec2(.5+atan(ray.x,-ray.z)*.22,.55+ray.y)).rgb;
          vec3 tint=diffuseColor.rgb;
          outgoingLight+=tint*reflection*reflection*1.72+vec3(.11)*pow(reflection,vec3(3.));
          #include <opaque_fragment>`)})}),e.add(l.root);let u="loading",f=bh(),d=0,p=0,v=0;const g=o1(),m=1/120,y=(P,J)=>Lt(P,J,f.seed,f.route),_=(P,J)=>tr(f,P,J),x=n1(e,y,a),E=Py(Ji.speak),T=Qx(e,y),A=x1(e,y);let L=[],S=[],M;const C=await Fy(e,l,h,r,y),F=dy(e),O=gy(e,r,s),N=y1(e,O.weather),I=xy(e,a,c,r,O),B=Sy(e,s,o,i.getContext().getContextAttributes().antialias,a,O.weather),k=wy(e,_),H=Gy(()=>{u==="run"?se():(u==="pause"||u==="over")&&Y(!0)});nt("how").onclick=()=>{nt("instructions").showModal(),H.navigation()};const $=new Map;let j=0,ie=null,de=0,Re=0,ze=0,xe=0;const z=new Set;let K=0,ce=!0,fe=-1,_e=0,Oe=0,Ne=0,D=0,oe=null,te=0,ne=0,Q,pe,re=0,le=0,Fe=!0;function ke(){t.aspect=innerWidth/innerHeight,pe=Math.min(devicePixelRatio,2.4,Math.sqrt(235e4/(innerWidth*innerHeight))),R(pe)}function R(P){Q=P,i.setPixelRatio(P),i.setSize(innerWidth,innerHeight,!1),Fe=!0,re=le=0}function b(P){if(!(u!=="run"||f.age<.38)&&(ne+=P,te++,ne>=.65&&(nt("fps").textContent=nt("rate").checked?Math.round(te/ne)+" FPS":"",te=ne=0),re++,le+=Math.min(.2,P),le>1.8)){const J=re/le,ue=Math.min(pe,Math.max(.66,pe*.53));J<43&&l.setLite(!0),J<48&&Q>ue?R(Math.max(ue,Q*.84)):J>58&&Q<pe&&R(Math.min(pe,Q*1.065)),re=le=0}}ke(),window.addEventListener("resize",ke);function V(P){const J=u;u=Yi.dataset.mode=P,H.change(u,J,Math.floor(f.metres));const ue={menu:"Начать спуск",pause:"Продолжить",over:"Ещё раз"}[u];if(ue&&(nt("go").querySelector("span").textContent=ue,nt("go").querySelector("use").setAttribute("href",u==="over"?"#restart":"#play")),u==="pause"||u==="over"){const ge=Math.floor(f.metres);nt("summary").textContent=u==="pause"?"Пауза":Yy(f.reason),nt("distance").textContent=ge.toLocaleString("ru-RU");const he={...kh,tree:"Ель",skier:"Лыжник",cat:"Ратрак",board:"Сноубордист"}[f.reason],ee=f.reason==="pass"?"Шерегеш · Нижняя станция":f.joined?"Ты остановился у гида":he+" · Макс. "+Math.round(K*3.6)+" км/ч",we=ge>Ar?" · Новый рекорд":"";nt("details").textContent=u==="pause"?ge+" м  ·  "+Math.round(f.speed*3.6)+" км/ч":ee+we,u==="over"&&ge>Ar&&(Ar=ge,Di.set("best",ge),td())}Yi.classList.toggle("base",u==="over"&&f.reason==="pass"),u!=="run"&&(Eh(f,!1,0,0,!0),j=0,ie=null,$.clear(),z.clear(),Yi.classList.remove("hint")),u!=="run"&&u!=="fall"&&Ji.update(f,!1),Fe=!0,d=0}function Y(P){f=bh(u==="menu"?f.seed:Math.floor(2147483647*Math.random())),f.idle=P,g.remember(f),oe=null,P&&(Oe=Ne=D=0),fe=-1,te=ne=0,nt("fps").textContent="",Yi.classList.remove("ahead"),_e=de=Re=v=xe=K=0,ze=_(0,0),L=rd(f.seed),M=null,S=T(f),E.reset(f.seed),k.reset(),B.refresh(f.x,f.d,f.seed),V(P?"menu":"run"),P&&l.setLite(!1),P&&Q<pe&&R(pe),!P&&ce&&Yi.classList.add("hint")}function se(){u==="run"&&V("pause")}function Z(){Ai||Ji.unlock(),u==="pause"?V("run"):(u==="menu"||u==="over")&&Y(!1),document.activeElement?.blur()}nt("go").onclick=Z,nt("homeBtn").onclick=()=>Y(!0),nt("stop").onclick=se,window.addEventListener("blur",se),document.addEventListener("visibilitychange",()=>{document.hidden&&(se(),Ji.update(f,!1)),d=0}),ri.addEventListener("contextmenu",P=>P.preventDefault());function Ce(P){const J=ie?.read(P);J&&!Th(f,J)&&(ie=null)}ri.addEventListener("pointerdown",P=>{if(u==="menu"&&!oe){ri.setPointerCapture(P.pointerId),oe={x:P.clientX,angle:Ne,id:P.pointerId};return}u!=="run"||P.button!==0||(ri.setPointerCapture(P.pointerId),$.set(P.pointerId,P.clientX<innerWidth*.5?-1:1),ie=$.size===1&&!f.flight?Wy(P,innerWidth):null,me(P),ce=!1)}),ri.addEventListener("pointermove",P=>{oe?.id===P.pointerId&&(Ne=oe.angle-(P.clientX-oe.x)*6.28/Math.min(innerWidth,innerHeight*.9),D=3.5),$.has(P.pointerId)&&!f.chord&&(Ce(P),$.set(P.pointerId,P.clientX<innerWidth*.5?-1:1),me(P))});for(const P of["pointerup","pointercancel","lostpointercapture"])ri.addEventListener(P,J=>{oe?.id===J.pointerId&&(oe=null),$.has(J.pointerId)&&(P==="pointerup"&&Ce(J),$.delete(J.pointerId),ie=null,me(J,P!=="pointerup"))});function me(P,J=!1){if(u!=="run")return;const ue=z.has("ArrowLeft")||z.has("KeyA"),ge=z.has("ArrowRight")||z.has("KeyD"),he=[...$.values()],ee=he.includes(-1)&&he.includes(1)||ue&&ge||z.has("ArrowUp")||z.has("KeyW"),we=he.length?ie?.side||he.at(-1):+ge-+ue;!J&&ee===f.chord&&j===(ee?0:we)||(j=Eh(f,ee,we,P.timeStamp,J),(j||ee)&&(ce=!1))}window.addEventListener("keydown",P=>{if(!(nt("instructions").open||nt("leaders").open||P.metaKey||P.ctrlKey||P.altKey))if(P.code==="Escape"||P.code==="Space"||P.code==="Enter"){if(P.target instanceof HTMLButtonElement&&P.code!=="Escape"||(P.preventDefault(),P.repeat))return;u==="run"?se():(P.code!=="Escape"||u==="pause")&&Z()}else u==="run"&&(P.code==="KeyQ"||P.code==="KeyE")?!P.repeat&&Th(f,P.code==="KeyQ"?-1:1)&&(ce=!1):u==="run"&&(z.add(P.code),me(P))}),window.addEventListener("keyup",P=>{z.delete(P.code),me(P)}),ri.addEventListener("webglcontextlost",P=>{P.preventDefault(),se()}),ri.addEventListener("webglcontextrestored",()=>{Fe=!0});const Te=new U,Pe=new U(0,1,0),ae=new Ot,be=new hn(0,0,0,"YXZ"),{sin:De,cos:Se}=Math;function ye(P,J=f){const{x:ue,d:ge,edge:he,air:ee,flight:we,vy:Xe,travel:ot,speed:Ye}=J,{fall:kt}=f,Rt=_(ue,ge),Sn=f.kicker?y(ue,ge):Rt,Nt=f.idle?1:1-At.smoothstep(f.age,0,1.08);oe||(D-=P),(!f.idle||D<=0)&&(Ne=Math.round(Ne/(Math.PI*2))*Math.PI*2),Oe=xn(Oe,Ne,oe?18:f.idle?3:6,P);const Ht=At.smoothstep(_e,0,.68),bn=f.reason==="pass"?Ht:0,gi=bn?1:f.joined?E.current?.sign||1:0,nn=en(en(J.heading+J.skid,gi*1.41,Ht),-.91+.038*De(.42*p),Nt)+Oe,Yn=f.kicker?.d,dn=we&&f.kicker?.fired&&ge<Yn+2.6?Math.min(ge,Yn):ge;Te.set(_(ue-.48,dn)-_(ue+.48,dn),.96,tr(f,ue,dn+.48,dn<=Yn)-_(ue,dn-.48)).normalize();const at=l.root;at.position.set(ue,Rt+ee+.002,-ge),at.quaternion.setFromUnitVectors(Pe,Te),at.rotateY(-nn);const bt=Xe+.256*f.planar*Se(ot),cr=At.smoothstep(-bt,-6,6),jn=Math.max(0,-bt),Jt=At.smoothstep(we,0,.185)*At.smoothstep(ee,0,.43+jn*.18),Nn=At.smoothstep(we,.035,.37)*At.smoothstep(ee,.055,1.05+jn*.19);if(Jt&&!kt){const Qe=Ze(Math.atan2(Xe,f.planar)*.65+.08,-.39,.31);be.set(Qe,-nn,0),at.quaternion.slerp(ae.setFromEuler(be),Jt)}const es=Math.atan2(Te.x*Se(nn)+Te.z*De(nn),Te.y);l.pose({time:p,dt:P,tuck:Nn,airborne:Jt,descent:cr,cant:es,stance:J.stance,skid:J.skid*(1-Ht),charge:J.charge,edge:he*(1-Jt),compression:f.compression,turn:J.turnRate,speed:Ye,fall:kt,side:f.side,idle:f.idle||f.joined});const Ui=Ze((1.28-t.aspect)*1.5,0,1),w=Ze((Ye-6)/14,0,1);de=xn(de,(.82+.13*Ui)*ot,7,P),Re=xn(Re,he*(1-Jt),4,P);const G=nt("far").checked?1:0,X=en(4.72+Ht*1.18+.48*w+kt*.55+G*1.47,4.52,Nt),q=en(-.27-gi*Ht*1.65,-.28+.17*De(p*.27),Nt),W=-De(de)*X+Se(de)*q,ve=Se(de)*X+De(de)*q,Ae=en(3.33+Ht*.27+.56*w-.68*kt+G*1.38,1.985,Nt),Ie=Ye*.042*(1-Nt);ze=xn(ze,Sn+.69*(Rt+ee-Sn)-Ie*.24,22,P);const Le=en(.332+.046*w-.028*kt+G*.064,.186,Nt);if(xe=xn(xe,Math.atan2(Sn-y(ue+De(de)*7,ge+Se(de)*7),7)-.25,4,P),t.position.set(ue+W,ze+Ae,-ge+ve),t.fov=en(51.5+9*Ui+5*w,48.5+2*Ui,Nt),t.updateProjectionMatrix(),t.rotation.set(-Le-.25*xe*(1-Nt),-de-Math.atan2(-q+Re*.365,X),.022*Re,"YXZ"),bn){const Qe=un(f.route,dt),ct=Math.atan2(Qe-ue,22);t.position.lerp(Te.set(ue-8.6*De(ct),Rt+4.86,-ge+8.6*Se(ct)),bn),t.rotation.y=en(t.rotation.y,-ct,bn),t.rotation.x=en(t.rotation.x,-.245,bn)}B.look(ue,ge,bn?-t.rotation.y:de);const He=oy(ge);N(f,p),O.update(at.position,He,-t.rotation.y),F(at.position,He,O.weather.value),C(f,E.current,t,P,E.detail,L,M),A(f),x(f),I(at.position,nn,E.current,f.seed,f.route,S,f.kicker);const Ve=nt("charge"),Be=nt("trail"),je=nt("badge");if(je.hidden=f.age>=f.badgeUntil,!je.hidden&&je.lastElementChild.textContent!==Ch[f.badge]&&(je.querySelector("b").textContent="Перелёт · "+{skier:"Лыжник",cat:"Ратрак",group:"Группа"}[f.badge],je.lastElementChild.textContent=Ch[f.badge]),Ve.hidden=!f.holding,f.holding){Ve.style.setProperty("--held",f.charge);const Qe=f.charge===1?"Прыжок заряжен":"Отпусти оба для прыжка";Ve.firstElementChild.textContent!==Qe&&(Ve.firstElementChild.textContent=Qe)}if(Be.hidden=!f.route||!f.onTrail||f.d<f.route.d+19,!Be.hidden){const Qe=Math.ceil((dt-f.d+f.route.d)*1.055/10)*10,ct="Синяя 1  ·  "+Math.max(0,Qe)+" м до посёлка";Be.textContent!==ct&&(Be.textContent=ct)}P>0&&!f.idle&&k.update(P,f,E.current,B.nearby),i.render(e,t),Fe=!1}function Ue(P){if(requestAnimationFrame(Ue),document.hidden)return;const J=d?(P-d)*.001:.016,ue=u==="pause"||u==="over";if(ue&&!Fe||u==="menu"&&!Fe&&J<.032)return;d=P;const ge=ue?0:Math.min(J,.075);if(p+=ge,u==="run"||u==="fall"){for(b(J),v+=ge;v>=m;){const ee=B.refresh(f.x,f.d,f.seed,f.route,f.kicker);g.remember(f),uy(f,m,j,ee),f.flight&&(ie=null),S=T(f),M=pd(f,S),M?.hit&&qs(f,M.hit.x>f.x?-1:1,M.hit.kind);const we=sd(L,f,m);if(we&&qs(f,we.x>f.x?-1:1,we.board?"board":"skier"),E.update(f,m,B.trees),v-=m,K=Math.max(K,f.speed),f.joined)break;f.fall&&u==="run"&&(V("fall"),navigator.vibrate?.(42))}(f.age>3.9||!ce)&&Yi.classList.remove("hint"),Ar>0&&fe<0&&Math.floor(f.metres)>Ar&&(fe=f.age),Yi.classList.toggle("ahead",fe>=0&&f.age-fe<2.1),nt("metres").textContent=Math.floor(f.metres),nt("speed").textContent=Math.round(3.6*f.speed),Ji.update(f,!f.joined,E.current),f.joined?V("gather"):f.fall>=1&&V("over")}else u==="gather"&&(_e+=ge,_e>=.72&&V("over"));ye(ge,u==="run"||u==="pause"?g.sample(f,v/m):f)}Y(!0),ye(.016),requestAnimationFrame(Ue)}jy().catch(i=>{console.error(i),nt("loading").textContent="Не удалось загрузить склон. Проверь подключение и поддержку WebGL 2.";const e=document.createElement("button");e.className="primary",e.textContent="Повторить",e.onclick=()=>location.reload(),nt("action").append(e)});
