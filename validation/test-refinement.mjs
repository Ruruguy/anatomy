import fs from 'node:fs';
import assert from 'node:assert/strict';
import {parseModel,normalizeMetadata} from 'model-import';
import {referenceSystem,researchModels} from 'research-catalog';
import {refine} from 'refinement';
import * as T from 'three';
const ref=researchModels[0],raw=fs.readFileSync('source/pediatric/models/'+ref.file);
const parsed=await parseModel({entry:ref.file,files:[{name:ref.file,data:raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)}],metadata:normalizeMetadata(ref),labels:{}});
let total=0,flips=0,parts=0;
parsed.object.traverse(o=>{
 if(!o.isMesh||!['muscle','digest','urinary'].includes(referenceSystem(o.name)))return;
 const g=o.geometry;g.computeVertexNormals();const h=refine(g);parts++;
 assert.equal(h.index.count,4*g.index.count);
 assert.deepEqual(h.attributes.position.array.slice(0,g.attributes.position.array.length),g.attributes.position.array);
 assert(h.attributes.normal.array.every(Number.isFinite));
 function normal(geo,i){const v=k=>new T.Vector3().fromBufferAttribute(geo.attributes.position,geo.index.array[i+k]);return T.Triangle.getNormal(v(0),v(1),v(2),new T.Vector3())}
 for(let i=0;i<g.index.count;i+=3){const n=normal(g,i);total++;for(let j=0;j<12;j+=3)if(n.dot(normal(h,4*i+j))<0)flips++}
});
console.log({parts,total,flips});assert(parts>6);assert.equal(flips,0);
