// Rebuild next to the original GitHub Pages distribution with node build.mjs.
// The base application has only been published as bundled JavaScript.
// Keep all application edits here and in refine.mjs, never edit v13 in place.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const here = path => new URL(path,import.meta.url);
const read = path => readFileSync(here('../nametkin-v13/'+path),'utf8');
const write = (path,src) => writeFileSync(here(path),src);
function patch(text,changes) {
  for (const [needle,update,count=1] of changes) {
    if(text.split(needle).length!==count+1) throw Error('Unexpected base version: '+needle);
    text=text.replaceAll(needle,()=>update);
  }
  return text;
}
const oldIndex='index-Cn8SDJx4.js',oldTour='tour-DKmhCXXm.js';
const source=read('assets/'+oldIndex);
const session=[['resume-tour','resume-131-tour',3]];
const hash=createHash('sha256').update(readFileSync(here('refine.mjs'))).update(readFileSync(here('build.mjs'))).digest('hex').slice(0,10);
const app='app-'+hash+'.js', tour='tour-'+hash+'.js';
const a=patch(source,[
 ['>V13<','>V13.1<'],['nametkin.v13.1','nametkin.v13-1.settings',2],...session,
 ['assets13/','../nametkin-v13/assets13/',25],
 ['plan-D_dzzfrb.svg','../nametkin-v13/assets/plan-D_dzzfrb.svg'],
 [oldTour,tour],
 // Album cameras have much smaller viewports on phones; give these the spare pixel budget.
 ['s=Math.min(devicePixelRatio,a,Math.sqrt(o/(r*i)))*(e?1:this.resolution)',
  's=Math.min(devicePixelRatio,e?Math.min(3,a+1.25):(devicePixelRatio>1.5?a+.20:a),Math.sqrt(o/(r*i)))*(e?1:this.resolution)'],
 // Maintain a practical floor for thin edges. Adaptive tier fallback stays in place.
 ['Math.max(.58,this.resolution-.09)','Math.max(.70,this.resolution-.09)']
]);
const js=patch(read('assets/'+oldTour),[
 [oldIndex,app],['basis_transcoder-o4Hde_L7.js','../nametkin-v13/assets/basis_transcoder-o4Hde_L7.js'],
 ['basis_transcoder-VXdx5NbI.wasm','../nametkin-v13/assets/basis_transcoder-VXdx5NbI.wasm'],
 ['resume-room','resume-131-room',3],['resume-tour','resume-131-tour',2],
 ['antialias:n.quality!==`low`&&!matchMedia(`(pointer:coarse)`).matches','antialias:!0'],
 ['let{material:r,receiver:i,action:a}=e.userData,s=np.materials[r];',
  'let{material:r,receiver:i,action:a,spec:s,splash:wallTile}=surface131(e.userData,np.materials);'],
 ['b=/К · Глазурованная керамика/.test(r)','b=wallTile'],
 ['this.tint(C,l,t),C}', 'this.tint(C,l,t),refine131(C,e,this.quality),C}']
]);
const html=patch(read('index.html'),[
 ['<title>NAMETKIN ·','<title>NAMETKIN v13.1 ·'],
 ['./assets/'+oldIndex,'./'+app],
 ['./assets/index-n-lek793.css','../nametkin-v13/assets/index-n-lek793.css']
]);
write(app,a);
write(tour,'import {surface as surface131,refine as refine131} from "./refine.mjs?v='+hash+'";\n'+js);
write('index.html',html);
console.log(app,tour);
