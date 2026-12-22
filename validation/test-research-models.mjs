import fs from 'node:fs';import assert from 'node:assert/strict';import crypto from 'node:crypto';
import{parseModel,normalizeMetadata,disposeObject}from'model-import';
import{researchModels,referenceSystem,referenceVisible,referenceLabel}from'research-catalog';
import{ensureSurfaceNormals}from'medical-rendering';import*as T from'three';
const p='source/pediatric/models/',reports=[];
for(const ref of researchModels){const raw=fs.readFileSync(p+ref.file);const state={entry:ref.file,files:[{name:ref.file,data:raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)}],metadata:normalizeMetadata(ref),labels:{}};const parsed=await parseModel(state);const objects=[];parsed.object.traverse(o=>{if(o.isMesh)objects.push(o)});assert.equal(parsed.meshes,({piper6:286,ct6:21,ctbody:74,unc:3})[ref.id]);assert.equal(parsed.triangles,({piper6:456012,ct6:378004,ctbody:434362,unc:345000})[ref.id]);for(const mesh of objects){const before=crypto.createHash('sha256').update(Buffer.from(mesh.geometry.attributes.position.array.buffer)).digest('hex');ensureSurfaceNormals(mesh.geometry);assert(mesh.geometry.attributes.normal);assert.equal(crypto.createHash('sha256').update(Buffer.from(mesh.geometry.attributes.position.array.buffer)).digest('hex'),before)}if(['unc','ctbody'].includes(ref.id)){
 const names=objects.map(o=>o.name);
 for(const name of names)assert(!referenceLabel(name).includes('undefined'),name);
 for(const [system,n] of Object.entries(ref.id==='unc'?{neuro:2}:{neuro:2,resp:6,heart:4,immune:1,endo:2,bone:59}))assert.equal(names.filter(k=>referenceVisible(k,names,system)).length,n);
 if(ref.id==='ctbody'){
 const center=name=>new T.Box3().setFromObject(objects.find(o=>o.name===name)).getCenter(new T.Vector3());
 for(const key of ['resp_lung_upper_lobe','endo_adrenal_gland','bone_femur'])assert(center('IMG_'+key+'_left').x>center('IMG_'+key+'_right').x);
 assert(center('IMG_neuro_brain').y>center('IMG_heart_heart').y);
 }
}
if(ref.id==='ct6'){
 const names=objects.map(o=>o.name);
 for(const [system,n] of Object.entries({muscle:10,digest:8,urinary:3}))assert.equal(names.filter(name=>referenceVisible(name,names,system)).length,n);
 const center=name=>new T.Box3().setFromObject(objects.find(o=>o.name==='CT_'+name)).getCenter(new T.Vector3());
 for(const name of ['kidney','autochthon','iliopsoas','gluteus_maximus','gluteus_medius','gluteus_minimus'])assert(center(name+'_left').x>center(name+'_right').x);
 assert(center('urinary_bladder').y<center('kidney_right').y);
 assert(center('liver').x<center('stomach').x);
 for(const name of names)assert(!referenceLabel(name).includes('undefined'));
}const box=new T.Box3().setFromObject(parsed.object);assert(!box.isEmpty());if(ref.id==='piper6'){assert(box.getSize(new T.Vector3()).y>1000);const names=objects.map(o=>o.name);const visible=names.filter(n=>referenceVisible(n,names));assert(visible.length>50&&visible.length<names.length);assert(visible.some(n=>referenceSystem(n)==='resp'));assert(visible.some(n=>referenceSystem(n)==='heart'));assert(visible.some(n=>referenceSystem(n)==='bone'));assert(referenceLabel('AB_OR_L_Kidney_2D').startsWith('左腎臟'));}reports.push({id:ref.id,meshes:parsed.meshes,triangles:parsed.triangles,displayBounds:box.getSize(new T.Vector3()).toArray(),sourceSHA256:crypto.createHash('sha256').update(raw).digest('hex')});disposeObject(parsed.object)}
assert.deepEqual(researchModels.map(ref=>ref.id),['piper6','ct6','ctbody','unc']);
const web=fs.readFileSync('docs/pediatric/index.html','utf8');const assets=JSON.parse(web.match(/const researchAssets=(\{[^;]+\});/)[1]);for(const ref of researchModels){assert(assets[ref.id].startsWith('./models/'));assert(fs.readFileSync('docs/pediatric/models/'+ref.file).equals(fs.readFileSync(p+ref.file)))}assert(web.includes("loadReference('piper6')"));assert.deepEqual(Object.keys(assets),['piper6','ct6','ctbody','unc']);assert(!/data-reference="iba|6 個月嬰兒腦皮質|5 歲兒童腦皮質/.test(web));assert(!fs.readdirSync('docs/pediatric/models').some(file=>file.startsWith('iba-')));
const result={status:'passed',reports,sourcePositionsPreservedDuringNormalGeneration:true,webAssetsMatch:true,scope:'Source model parsing, normals and packaging; no GPU rendering or clinical precision validation.'};fs.writeFileSync('validation/research-models-result.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
