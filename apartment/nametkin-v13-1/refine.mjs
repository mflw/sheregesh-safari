// Nametkin v13.1. All measurements below are in metres, in the V12 coordinate system.
const tile = 'К · Глазурованная керамика';
const joint = 'К · Швы плитки';

// Keep the original geometry. A joint is much narrower than a pixel in the
// album view. Its noisy, one-texel-wide shadow used to flash against the tiles.
// Use the ceramic's lighting path on both sides of the boundary, including the
// under-shelf light switch. The separate grout finish is applied below.
export function surface(data, materials) {
  const grout = data.room === 'kitchen' && data.material === joint;
  return { ...data, receiver: grout ? false : data.receiver,
    spec: materials[grout ? tile : data.material], splash: grout || data.material === tile };
}

// Rectangular islands only. Work on the second UV set. A band is described
// by its centre and the half length along its long axis. Never average across
// unrelated islands and never filter the albedo or the normal map.
function bands(mesh, name) {
  const geo = mesh.geometry, uv = geo.attributes.uv1, index = geo.index;
  if (!uv || !index) return false;
  if (geo.hasAttribute('lmBand')) return true;
  const wall = name.includes('Штукатурка');
  const limit = wall ? .0042 : .005;
  const data = new Float32Array(uv.count * 4);
  const hits = new Map();
  for (let t=0; t<index.count; t+=3) {
    const a=index.getX(t), b=index.getX(t+1), c=index.getX(t+2);
    const x=uv.getX(a), y=uv.getY(a), u=uv.getX(b), v=uv.getY(b), s=uv.getX(c), r=uv.getY(c);
    const xmin=Math.min(x,u,s), xmax=Math.max(x,u,s);
    const ymin=Math.min(y,v,r), ymax=Math.max(y,v,r);
    const w=xmax-xmin, h=ymax-ymin;
    if (Math.min(w,h)<.00034 || Math.min(w,h)>limit ||
        Math.max(w,h)<.008 || Math.max(w,h)<3*Math.min(w,h)) continue;
    if (Math.abs((u-x)*(r-y)-(v-y)*(s-x)) < .975*w*h) continue;
    const key=[xmin,ymin,xmax,ymax].map(k=>Math.round(k*65535)).join('/');
    const prev=hits.get(key);
    if (!prev) { hits.set(key,[a,b,c]); continue; }
    const ids=new Set([...prev,a,b,c]);
    if (ids.size!==4) continue;
    for (const id of ids) data.set([(xmin+xmax)/2,(ymin+ymax)/2,
      w>h ? w/2 : 0,h>w ? h/2 : 0],id*4);
    hits.delete(key);
  }
  if (!data.some(Boolean)) return false;
  const attr=new index.constructor(data,4);
  if (!(attr.array instanceof Float32Array)) return false;
  geo.setAttribute('lmBand',attr);
  return true;
}

const filterGLSL = `
varying vec4 vLmBand;
vec4 cleanBand(sampler2D atlas, vec2 uv) {
  vec4 original=texture2D(atlas,uv);
  vec2 halfSpan=vLmBand.zw;
  float radius=halfSpan.x+halfSpan.y;
  if (radius<.0039) return original;
  vec2 along=halfSpan/radius;
  float texel=1./float(textureSize(atlas,0).x);
  float limit=max(0.,radius-.75*texel);
  vec2 centre=vLmBand.xy;
  float dist=dot(uv-centre,along);
  float stepSize=min(radius*.12,.00116);
  vec4 sum=vec4(0.);
  for(int j=-4;j<=4;j++) {
    float offset=clamp(dist+float(j)*stepSize,-limit,limit);
    sum+=textureLod(atlas,centre+along*offset,0.)*(5.-abs(float(j)));
  }
  return mix(original,sum*.04,.91);
}
`;

// The cap of the office wall (98 mm) and its continuation are separate
// islands of the very same plaster plane. Continue the light gradient in Y
// from the immediately adjoining flat face. Do not copy its material texture.
const plasterGLSL = `
vec4 plasterLight(sampler2D atlas,vec2 uv) {
  vec4 base=cleanBand(atlas,uv);
  if (abs(vApartment.z-3.34)>.0017) return base;
  if (vApartment.x>3.294 && vApartment.x<3.46) {
    float height=clamp((vApartment.y-.0011)/3.0978,.007,.993);
    float x=mix(.714809,.632197,height);
    vec4 wall=textureLod(atlas,vec2(x,.4634),0.)*.5
             +textureLod(atlas,vec2(x,.4623),0.)*.25
             +textureLod(atlas,vec2(x,.4643),0.)*.25;
    base=mix(base,wall,.992*(1.-smoothstep(3.399,3.46,vApartment.x)));
  } else if(vApartment.x>4.302 && vApartment.x<5.969 && vApartment.y>2.529) {
    // Stay in the door header, including the shallow bevel at the lintel.
    vec2 p=clamp(vec2((vApartment.x-4.30514)/1.66072,(vApartment.y-2.53116)/.56774),
                 vec2(.021,.085),vec2(.979,.943));
    vec2 at=mix(vec2(.200534,.386374),vec2(.24477,.371115),p);
    vec4 soft=textureLod(atlas,at,0.)*.4
        +textureLod(atlas,at+vec2(.00085,0.),0.)*.3
        +textureLod(atlas,at-vec2(.00085,0.),0.)*.3;
    base=mix(base,soft,.88);
  }
  return base;
}
`;

// Two small cut tiles on the diagonal joint occupy a tiny, irregular part
// of the shell atlas. Carry the adjacent tile's broad lighting across them.
const floorGLSL = `
vec4 stoneLight(sampler2D atlas,vec2 uv){
  vec4 base=cleanBand(atlas,uv);
  vec2 p=vApartment.xz;
  if(p.y<4.26 || p.y>5.54 || p.x<3.006 || p.x>3.42 || vApartment.y<.0026) return base;
  float row=step(4.95,p.y);
  float h=clamp((p.y-4.35112-.6*row)/.59779,.06,.94);
  vec2 at=vec2(.2347+.03972*row-min(.004,(p.x-3.006)*.012),.390311+.01593*h);
  vec4 extension=textureLod(atlas,at,0.)*.5+
    textureLod(atlas,at-vec2(.00065,0.),0.)*.25+
    textureLod(atlas,at+vec2(.00065,0.),0.)*.25;
  return mix(base,extension,.964*(1.-smoothstep(4.94,5.54,p.y)));
}
`;

// Integrate the visible part of a 2.4 mm joint over the pixel footprint.
// Tangential coordinates come from the front plane of each wall run, so
// the course lines stay continuous across bevels and recessed grout.
const jointsGLSL = `
float lineArea(float dist,float width,float footprint){
  float w=max(footprint,.00008);
  float a=max(-.5*w,dist-.5*width);
  float b=min(.5*w,dist+.5*width);
  return max(0.,b-a)/w;
}
vec3 jointProfile(vec2 xy){
  vec2 period=vec2(.1824,.0608);
  vec2 px=max(fwidth(xy),vec2(.00005));
  float row=floor(xy.y/period.y);
  xy.x+=mod(row,2.)*.0912;
  vec2 d=(fract(xy/period+.5)-.5)*period;
  float grout=max(lineArea(d.x,.0024,px.x),lineArea(d.y,.0024,px.y));
  // Filter the small bevel highlight as well as the recessed centre.
  float lip=max(lineArea(d.x-.00185,.00115,px.x),lineArea(d.y+.00185,.00115,px.y));
  return vec3(grout,lip,max(px.x,px.y));
}
`;
const planeGLSL = `
  vec3 ray131=vApartment-cameraPosition;
  bool back131=vApartment.x<.125 && vApartment.z<7.202;
  float gap131=back131 ? .124-vApartment.x : 7.193-vApartment.z;
  float denom131=back131 ? ray131.x : ray131.z;
  vec3 hit131=vApartment+ray131*clamp(gap131/(abs(denom131)>.001?denom131:-.001),-.04,.04);
  vec2 at131=vec2(back131 ? hit131.z-4.302 : hit131.x-.124,hit131.y-.916);
  vec3 profile131=jointProfile(at131);
  vec3 facing131=back131 ? vec3(1.,0.,0.) : vec3(0.,0.,-1.);
  float far131=smoothstep(.0008,.0038,profile131.z);
  normal=normalize(mix(normal,mat3(viewMatrix)*facing131,.10+.88*far131));
  roughnessFactor=mix(roughnessFactor,.78,.85*profile131.x);
`;
const finishGLSL = `
  outgoingLight*=vec3(1.)-vec3(.39,.385,.37)*profile131.x
                    +vec3(.25,.232,.21)*profile131.y;
`;

// On the shelf lights the broad emitting underside is fine. Give only the
// horizontal diffuser rims a 3 mm section instead of the original 1 mm.
const diffuserGLSL = `
  vec3 shelfPoint=(modelMatrix*vec4(transformed,1.)).xyz;
  if ((abs(shelfPoint.z-5.968)<.007 ||
       (abs(shelfPoint.z-4.97)<.009 && shelfPoint.y>2.19))) {
    float centre=floor(shelfPoint.y*100.)*.01+.0055;
    float delta=shelfPoint.y-centre;
    if(abs(delta)<.0006) transformed.y+=2.*delta/max(.0001,modelMatrix[1].y);
  }
`;

export function refine(mat,mesh,quality) {
  const {room,material:name,receiver}=mesh.userData;
  const splash=room==='kitchen' && (name===tile || name===joint);
  const led=room==='closet' && name==='ГР · Опал · shelves';
  const plaster=room==='shell' && name.includes('Штукатурка • тёпло-серая');
  const stone=room==='shell' && name.includes('Минеральный камень');
  const strip=receiver && (plaster ||
    (room==='shell' && /Шпон • двери|Минеральный камень/.test(name)) ||
    (room==='kitchen' && /Шпон · орех|Столешницы · орех/.test(name)) ||
    (room==='closet' && name==='ГР · Дуб')) && bands(mesh,name);
  if (!(splash || strip || led)) return;
  const prev=mat.onBeforeCompile, key=mat.customProgramCacheKey();
  const kind=splash?'tile':led?'led':plaster?'plaster':stone?'stone':'band';
  mat.customProgramCacheKey=()=>key+'-131-'+kind+'-'+quality;
  mat.onBeforeCompile=function(shader,renderer) {
    prev.call(this,shader,renderer);
    let fs=shader.fragmentShader, vs=shader.vertexShader;
    if(strip) {
      vs='attribute vec4 lmBand; varying vec4 vLmBand;\n'+vs.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n vLmBand=lmBand;');
      const fn=plaster?'plasterLight':stone?'stoneLight':'cleanBand';
      fs=fs.replace('varying vec3 vApartment;', 'varying vec3 vApartment;\n'+filterGLSL+(plaster?plasterGLSL:stone?floorGLSL:''))
        .replaceAll('texture2D(lightMap,vLightMapUv)',fn+'(lightMap,vLightMapUv)')
        .replaceAll('texture2D(oldLight,vLightMapUv)',fn+'(oldLight,vLightMapUv)');
    }
    if(splash) {
      fs=jointsGLSL+fs.replace('#include <normal_fragment_maps>',
        '#include <normal_fragment_maps>\n'+planeGLSL)
        .replace('#include <opaque_fragment>',finishGLSL+'\n#include <opaque_fragment>');
    }
    if(led) vs=vs.replace('#include <project_vertex>',diffuserGLSL+'\n#include <project_vertex>');
    shader.fragmentShader=fs;shader.vertexShader=vs;
  };
}
