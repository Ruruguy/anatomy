from pathlib import Path
import numpy as np,nibabel as nb,trimesh as tr,json,hashlib,sys
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter
scene=tr.Scene();report={}
colors=dict(liver='954748',pancreas='ecc184',colon='c67e60',small_bowel='efa594',duodenum='e5b071',gallbladder='679d79',esophagus='c98690',stomach='d77584',kidney='ae4551',urinary_bladder='e8ba85',gluteus_maximus='a94848',gluteus_medius='d46b59',gluteus_minimus='e89579',iliopsoas='c85b59',autochthon='9e454e')
for f in sorted(Path(sys.argv[1]).glob('*.nii.gz')):
 k=f.name.split('.')[0];im=nb.load(f);a=np.asarray(im.dataobj)>0
 assert im.shape==(155,155,209) and np.allclose(im.affine[:3,:3],np.eye(3)*1.5)
 v,t,*_=marching_cubes(gaussian_filter(np.pad(a,2).astype('f'),.55),.5,allow_degenerate=False,gradient_direction='ascent')
 v=(v-2-[77,77,104])[:,[0,2,1]]*[-1.5,1.5,1.5]
 m=tr.Trimesh(v,t,process=False)
 if m.volume<0:m.invert()
 if len(m.faces)>24000:m=m.simplify_quadric_decimation(face_count=max(24000,int(len(m.faces)*.38)))
 assert m.volume>0 and np.isfinite(m.vertices).all()
 col=colors[k.removesuffix('_left').removesuffix('_right')]
 m.visual=tr.visual.TextureVisuals(material=tr.visual.material.PBRMaterial(baseColorFactor=list(bytes.fromhex(col+'ff')),metallicFactor=0.,roughnessFactor=.75,doubleSided=True))
 name='CT_'+k
 scene.add_geometry(m,node_name=name,geom_name=name)
 report[k]=dict(maskSHA256=hashlib.sha256(f.read_bytes()).hexdigest(),voxels=int(a.sum()),faces=len(m.faces),boundary=bool(a[:,:,[0,-1]].any()))
out=Path(sys.argv[2]);scene.export(str(out));out.with_suffix('.json').write_text(json.dumps(report,indent=2))
print(len(report),sum(x['faces'] for x in report.values()),out.stat().st_size)
