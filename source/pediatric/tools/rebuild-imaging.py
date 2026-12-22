import numpy as np,nibabel as nb,trimesh as tr,json,hashlib,sys
from pathlib import Path
from scipy.ndimage import gaussian_filter
from skimage.measure import marching_cubes
scene=tr.Scene();report={}
def add(k,a,color,cap,group):
 idx=np.flatnonzero(a.ravel(order='K'))
 if len(idx)<50:print('skip',k,len(idx));return
 q=np.array(np.unravel_index(idx,a.shape,order='F' if a.flags.f_contiguous else 'C'))
 lo=q.min(1);hi=q.max(1)
 crop=a[tuple(slice(i,j+1) for i,j in zip(lo,hi))]
 v,t,*_=marching_cubes(gaussian_filter(np.pad(crop,2).astype('f'),.48),.5,allow_degenerate=False,gradient_direction='ascent')
 v=(v-2+lo-np.array(a.shape)/2)[:,[0,2,1]]*[-1,1,1]*spacing
 m=tr.Trimesh(v,t,process=False)
 if m.volume<0:m.invert()
 if len(m.faces)>cap:m=m.simplify_quadric_decimation(face_count=cap)
 assert m.volume>0 and np.isfinite(m.vertices).all()
 m.visual=tr.visual.TextureVisuals(material=tr.visual.material.PBRMaterial(baseColorFactor=list(bytes.fromhex(color+'ff')),metallicFactor=0.,roughnessFactor=.75,doubleSided=True))
 name='IMG_'+group+'_'+k
 scene.add_geometry(m,node_name=name,geom_name=name)
 report[name]=dict(sha256=hashlib.sha256(f.read_bytes()).hexdigest(),voxels=len(idx),faces=len(m.faces),edge=bool((lo==0).any() or (hi==np.array(a.shape)-1).any()))
def save(name):
 scene.export(name+'.glb');Path(name+'.json').write_text(json.dumps(report,indent=2));print(name,len(report),sum(i['faces'] for i in report.values()),[k for k,v in report.items() if v['edge']],flush=True)
spacing=1
f=Path('unc.nii.gz');im=nb.load(f);assert np.allclose(im.affine[:3,:3],np.eye(3))
for val,k,c in [(150,'gray','d89e99'),(250,'white','f3ddbd'),(10,'csf','79b8cf')]:add(k,np.asarray(im.dataobj)==val,c,115000,'neuro')
save('unc-neonate')
scene=tr.Scene();report={};spacing=1.5
for f in sorted(Path('maskss2105').glob('*.nii.gz')):
 k=f.name.split('.')[0];cap=6000
 if k.startswith('lung_') or k=='trachea':group='resp';color={'upper':'d99098','middle':'e7b799','lower':'bc737f'}.get(k.split('_')[1] if '_' in k else '','9accc9');cap=18000
 elif k in ('heart','aorta','superior_vena_cava','inferior_vena_cava','pulmonary_vein','brachiocephalic_trunk') or k.startswith(('common_carotid','subclavian_artery','iliac_artery','iliac_vena','brachiocephalic_vein')):group='heart';color='6999c7' if 'vena' in k or 'brachiocephalic_vein' in k else 'b74a56' if k=='heart' else 'e17565';cap=24000 if k=='heart' else 8500
 elif k in ('brain','spinal_cord'):group='neuro';color='dca8a0' if k=='brain' else 'f9db95';cap=55000 if k=='brain' else 12000
 elif k=='spleen':group='immune';color='9c6287'
 elif k.startswith(('adrenal_gland','thyroid_gland')):group='endo';color='ecaf57'
 elif k.startswith(('rib_','vertebrae','scapula','clavicula','hip_','femur','humerus','sacrum','sternum','costal_cartilages')):group='bone';color='efd9b9' if k!='costal_cartilages' else '9ec3c0';cap=3000 if k.startswith(('rib','vertebrae')) else 9000
 else:continue
 if group=='heart' and k not in ('heart','aorta','superior_vena_cava','inferior_vena_cava'):continue
 im=nb.load(f);assert np.allclose(im.affine[:3,:3],np.eye(3)*spacing)
 add(k,np.asarray(im.dataobj),color,cap,group)
save('ct-trunk')
