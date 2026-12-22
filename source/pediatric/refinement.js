import * as T from 'three';
// One shared midpoint per edge. Preserve original vertices, boundaries and creases.
export function refine(g){
 const p=g.attributes.position, n=g.attributes.normal, idx=g.index.array;
 const xyz=Array.from(p.array), faces=[], edges=new Map();
 const v=i=>new T.Vector3().fromBufferAttribute(p,i);
 const key=(a,b)=>Math.min(a,b)*p.count+Math.max(a,b);
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2],normal=T.Triangle.getNormal(v(a),v(b),v(c),new T.Vector3());
  for(const [u,w] of [[a,b],[b,c],[c,a]]){
   const k=key(u,w),e=edges.get(k);
   if(!e)edges.set(k,{normal,count:1});
   else {e.count++;e.smooth=e.count===2&&normal.dot(e.normal)>.82}
  }
 }
 function mid(a,b){
  const e=edges.get(key(a,b));if(e.id!==undefined)return e.id;
  const d=v(b).sub(v(a)),m=v(a).lerp(v(b),.5);
  if(e.smooth){
   const x=new T.Vector3().fromBufferAttribute(n,a),y=new T.Vector3().fromBufferAttribute(n,b);
   if(x.dot(y)>.75&&Math.min(Math.abs(x.dot(e.normal)),Math.abs(y.dot(e.normal)))>.8){
    const offset=y.clone().multiplyScalar(d.dot(y)).addScaledVector(x,-d.dot(x)).multiplyScalar(.125);
    m.add(offset.clampLength(0,Math.min(.35,d.length()*.045)));
   }
  }
  e.id=xyz.length/3;xyz.push(m.x,m.y,m.z);return e.id;
 }
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2],u=mid(a,b),w=mid(b,c),z=mid(c,a);
  faces.push(a,u,z,u,b,w,z,w,c,u,w,z);
 }
 const out=new T.BufferGeometry();
 out.setAttribute('position',new T.Float32BufferAttribute(xyz,3));out.setIndex(faces);out.computeVertexNormals();return out;
}
