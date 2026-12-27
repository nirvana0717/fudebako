# Blender（bpy）で 絵に する。 python yaku.py データ 出す先 はば サンプル [はじめ おわり]
import bpy,sys,json,numpy as np,math,time
from mathutils import Matrix,Vector
d,out,W,spp=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);J=json.load(open(d+'/scene.json'));B=open(d+'/mesh.bin','rb').read()
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';cy=S.cycles;cy.device='CPU';cy.samples=spp;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03
cy.max_bounces=5;cy.diffuse_bounces=3;cy.glossy_bounces=2;cy.transmission_bounces=2;cy.caustics_reflective=False;cy.caustics_refractive=False;S.render.use_persistent_data=True
S.render.resolution_x=W;S.render.resolution_y=round(W*874/402);S.view_settings.view_transform='Standard';S.render.image_settings.file_format='PNG'
C=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)));v3=lambda p:Vector((p[0],-p[2],p[1]))
m=bpy.data.materials.new('toy');m.use_nodes=True;nt=m.node_tree;p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');a=nt.nodes.new('ShaderNodeAttribute');a.attribute_name='col';b=nt.nodes.new('ShaderNodeAttribute');b.attribute_name='am';sp=nt.nodes.new('ShaderNodeSeparateXYZ')
nt.links.new(a.outputs['Color'],p.inputs['Base Color']);nt.links.new(b.outputs['Vector'],sp.inputs[0]);nt.links.new(sp.outputs[0],p.inputs['Roughness']);nt.links.new(sp.outputs[2],p.inputs['Metallic']);nt.links.new(a.outputs['Color'],p.inputs['Emission Color']);nt.links.new(sp.outputs[1],p.inputs['Emission Strength'])
try:p.inputs['Coat Weight'].default_value=.12
except Exception:pass
def arr(e,t):return np.frombuffer(B,dtype=t,count=e[1],offset=e[0])
M={}
for k,e in J['idx'].items():
    P=arr(e['p'],'f4').reshape(-1,3);N=arr(e['n'],'f4').reshape(-1,3);c=arr(e['c'],'f4').reshape(-1,3);am=arr(e['m'],'f4');I=arr(e['i'],'u4');q=bpy.data.meshes.new(k);nf=len(I)//3
    q.vertices.add(len(P));q.vertices.foreach_set('co',P.ravel());q.loops.add(len(I));q.loops.foreach_set('vertex_index',I.astype('i4'));q.polygons.add(nf);q.polygons.foreach_set('loop_start',np.arange(nf,dtype='i4')*3);q.polygons.foreach_set('use_smooth',np.ones(nf,dtype=bool));q.update()
    x=q.attributes.new('col','FLOAT_COLOR','POINT');x.data.foreach_set('color',np.hstack([c,np.ones((len(c),1),'f4')]).ravel());x=q.attributes.new('am','FLOAT_VECTOR','POINT');x.data.foreach_set('vector',am);q.normals_split_custom_set_from_vertices(N.tolist());q.materials.append(m);M[k]=q
pool={};cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));S.collection.objects.link(cam);S.camera=cam;cam.data.sensor_fit='VERTICAL';cam.data.sensor_height=24
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND')
li=J['frames'][0]['li'];s=li.get('sky',['#cfe4ff',.55]);h=lambda x:[((int(x[i:i+2],16)/255+.055)/1.055)**2.4 for i in(1,3,5)];bg.inputs[0].default_value=(*h(s[0]),1);bg.inputs[1].default_value=s[1]
for i,l in enumerate(li.get('l',[])):
    k=l['k'];D=bpy.data.lights.new('l%d'%i,k);D.energy=l['e'];D.color=h(l['c']);o=bpy.data.objects.new('l%d'%i,D);S.collection.objects.link(o);o.location=v3(l['p']);
    if 'to' in l:o.rotation_euler=(v3(l['to'])-o.location).to_track_quat('-Z','Y').to_euler()
    if k=='SUN':D.angle=l.get('s',.06)
    elif k=='AREA':D.size=l.get('s',4)
    else:D.shadow_soft_size=l.get('s',.3)
S.view_settings.exposure=li.get('ex',0);S.render.film_transparent=bool(li.get('clear'))
F=J['frames'];f0=int(sys.argv[5]) if len(sys.argv)>5 else 0;f1=int(sys.argv[6]) if len(sys.argv)>6 else len(F)
for fi in range(f0,f1):
    t=time.time();f=F[fi];n={}
    for k,e in f['o']:
        i=n.get(k,0);n[k]=i+1;L=pool.setdefault(k,[])
        if i>=len(L):o=bpy.data.objects.new(k,M[k]);S.collection.objects.link(o);L.append(o)
        o=L[i];o.hide_render=False;o.matrix_world=C@Matrix([[e[c*4+r] for c in range(4)] for r in range(4)])
    for k,L in pool.items():
        for o in L[n.get(k,0):]:o.hide_render=True
    c=f['cam'];cam.location=v3(c['p']);cam.rotation_euler=(v3(c['l'])-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=12/math.tan(math.radians(c['fov']/2));cam.data.clip_end=400
    if c.get('f'):cam.data.dof.use_dof=True;cam.data.dof.focus_distance=c['f'];cam.data.dof.aperture_fstop=c.get('fs',.1)
    S.render.filepath='%s_%03d.png'%(out,fi);bpy.ops.render.render(write_still=True);print('コマ',fi,round(time.time()-t,1),'びょう',flush=True)
