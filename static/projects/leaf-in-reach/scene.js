import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
import {SoftwareRenderer} from './software-renderer.js?v=2';

const host=document.querySelector('#scene');
try {
  const scene=new THREE.Scene();scene.background=new THREE.Color('#0e1718');
  const camera=new THREE.PerspectiveCamera(39,1,.02,30);
  let renderer,software=false;
  const canvas=document.createElement('canvas');
  const forceSoftware=new URLSearchParams(location.search).get('renderer')==='software';
  const context=forceSoftware?null:canvas.getContext('webgl2',{antialias:true,powerPreference:'low-power'});
  if(context){try{renderer=new THREE.WebGLRenderer({canvas,context,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;}catch(error){console.warn(error);}}
  if(!renderer){software=true;renderer=new SoftwareRenderer();}
  renderer.domElement.classList.add('scene-surface');
  renderer.domElement.setAttribute('aria-label','Drag to rotate the lab illustration; scroll to zoom');
  renderer.domElement.tabIndex=0;host.replaceChildren(renderer.domElement);
  host.dataset.renderer=software?'software':'webgl';
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.minDistance=.15;controls.maxDistance=9;controls.maxPolarAngle=Math.PI/2-.025;
  scene.add(new THREE.AmbientLight(software?'#77857e':'#c6d1d1',.9));
  const key=new THREE.DirectionalLight('#fff0df',software?.65:2.5);key.position.set(2,6,3);scene.add(key);
  const fill=new THREE.DirectionalLight('#8bb4ca',software?.2:1.2);fill.position.set(-4,3,-2);scene.add(fill);
  const material=color=>new THREE.MeshStandardMaterial({color,roughness:.65});
  const mats={silver:material('#9da5a2'),black:material('#242b2c'),pot:material('#8b6950'),leaf:new THREE.MeshStandardMaterial({color:'#4c7531',roughness:1,side:THREE.DoubleSide}),arm:material('#e4f0ba'),camera:material('#a7e8f1')};
  const v=(x,y,z)=>new THREE.Vector3(x,y,z);
  const mesh=(g,m,parent=scene)=>{const o=new THREE.Mesh(g,m);parent.add(o);return o;};
  const box=(w,h,d,x,y,z,m=mats.black,parent=scene)=>{const o=mesh(new THREE.BoxGeometry(w,h,d),m,parent);o.position.set(x,y,z);return o;};
  const ball=(r,p,m,parent=scene)=>{const o=mesh(new THREE.SphereGeometry(r,8,5),m,parent);o.position.copy(p);return o;};
  const rod=(a,b,r,m=mats.black,parent=scene)=>{const delta=b.clone().sub(a);const o=mesh(new THREE.CylinderGeometry(r,r,delta.length(),6),m,parent);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(v(0,1,0),delta.normalize());return o;};
  const floor=mesh(new THREE.PlaneGeometry(12,12),material('#192322'));floor.rotation.x=-Math.PI/2;floor.renderOrder=-2;
  const grid=new THREE.GridHelper(8,24,'#45615a','#263c37');grid.position.y=.003;grid.renderOrder=-1;if(software){grid.material.color.set('#345046');grid.material.opacity=.35;grid.material.transparent=true;}scene.add(grid);

  // Lightweight illustrative hardware, restored from the first presentation.
  const robot=new THREE.Group();robot.position.x=.35;scene.add(robot);
  box(.60,.14,.30,0,.61,0,mats.silver,robot);box(.16,.13,.26,-.35,.595,0,mats.silver,robot);box(.015,.04,.20,-.435,.61,0,mats.black,robot);
  for(const x of [-.25,.25])for(const z of [-.22,.22]){
    ball(.075,v(x,.59,z),mats.silver,robot);rod(v(x,.57,z),v(x+.11,.29,z*1.35),.043,mats.silver,robot);
    ball(.055,v(x+.11,.29,z*1.35),mats.black,robot);rod(v(x+.11,.29,z*1.35),v(x-.03,.055,z*1.38),.029,mats.silver,robot);ball(.042,v(x-.03,.045,z*1.38),mats.black,robot);
  }
  box(.23,.07,.17,.04,.715,0,mats.black,robot);box(.30,.025,.18,.04,.755,0,mats.black,robot);box(.10,.03,.08,.105,.782,.035,mats.black,robot);rod(v(0,.77,0),v(0,.9,0),.075,mats.black,robot);
  const joints=[v(0,.9,0),v(-.06,1.14,0),v(-.31,1.24,0),v(-.5,1.13,0)];
  joints.forEach((p,i)=>{ball(.052,p,mats.black,robot);if(i)rod(joints[i-1],p,.036,mats.black,robot);});
  box(.10,.05,.07,-.54,1.13,0,mats.black,robot);for(const z of [-.045,.045])box(.105,.025,.018,-.63,1.13,z,mats.silver,robot);
  const camPos=v(-1.04,.92,.75);box(.09,.025,.025,camPos.x,camPos.y,camPos.z,mats.silver);
  for(const x of [-.033,.033])ball(.006,v(camPos.x+x,camPos.y,camPos.z-.013),mats.black);
  rod(v(camPos.x,.1,camPos.z),v(camPos.x,.902,camPos.z),.012);
  for(let i=0;i<3;i++){const a=i*Math.PI*2/3;rod(v(camPos.x,.45,camPos.z),v(camPos.x+Math.cos(a)*.3,.03,camPos.z+Math.sin(a)*.3),.012);}
  const plant=v(-.72,0,-.35),pot=mesh(new THREE.CylinderGeometry(.13,.095,.25,12),mats.pot);pot.position.set(plant.x,.125,plant.z);
  rod(v(plant.x,.22,plant.z),v(plant.x,1.23,plant.z),.019,material('#776a43'));
  for(let i=0;i<18;i++){
    const a=i*2.399,start=v(plant.x,.82+(i%6)*.075,plant.z),len=.35+(i%5)*.045,pts=[],idx=[];
    for(let j=0;j<=6;j++){const t=j/6,c=v(start.x+Math.cos(a)*len*t,start.y+Math.sin(t*2.7)*.23-(i%3)*.07*t,start.z+Math.sin(a)*len*t),w=Math.sin(Math.PI*t)*.025;pts.push(c.x+Math.sin(a)*w,c.y,c.z-Math.cos(a)*w,c.x-Math.sin(a)*w,c.y,c.z+Math.cos(a)*w);}
    for(let j=0;j<6;j++){const k=j*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,mats.leaf);
  }
  const armMarkers=new THREE.Group();robot.add(armMarkers);armMarkers.position.y=.77;
  const cameraMarkers=new THREE.Group();scene.add(cameraMarkers);
  const headMarkers=new THREE.Group();headMarkers.position.y=.61;robot.add(headMarkers);
  const headMaterial=material('#e5b570');
  const markerLabels=[];
  function markerLabel(name,point,object,dx,dy){const el=document.createElement('span');el.className='scene-label marker-label';el.textContent=name;el.style.display='none';host.append(el);markerLabels.push({point,el,object,dx,dy});}
  const armWorld=p=>v(.35-p[0],.77+p[2],p[1]);
  const headWorld=p=>v(.35-p[0],.61+p[2],p[1]);
  // Measured RX150 rigid-body marker geometry, with the same coordinate conversion as before.
  const armPoints=[[.069708,.028839,.02],[.027563,.070482,.02],[-.02727,.069679,.02],[-.065203,.039221,.049574],[-.135342,.03635,.050341]];
  for(const [index,[x,y,z]] of armPoints.entries()){
    rod(v(-x,0,y),v(-x,z-.007,y),.0025,mats.black,armMarkers);ball(.007,v(-x,z,y),mats.arm,armMarkers);markerLabel('arm'+(index+1),armWorld([x,y,z]),'arm',index%2?12:-52,index%2?-26:12);
  }
  // The lenses face the plant (-Z); marker supports sit on the back (+Z).
  const cameraLayout=[[v(-.035,.0125,.009),v(-.035,.026,.009)],[v(.035,.0125,.009),v(.035,.026,.009)],[v(-.030,-.007,.0125),v(-.030,-.007,.027)],[v(.030,-.007,.0125),v(.030,-.007,.027)]];
  for(const [index,[a,b]] of cameraLayout.entries()){
    rod(a.clone().add(camPos),b.clone().add(camPos),.002,mats.black,cameraMarkers);ball(.007,b.clone().add(camPos),mats.camera,cameraMarkers);
    markerLabel('C'+(index+1),b.clone().add(camPos),'realsense',index%2?12:-35,index<2?-25:12);
  }
  const headPoints=[[0.15600475358320728, 0.029525054471743806, 0.08574726325424639], [0.19574686051969525, -0.029119555724559584, 0.08995014364538338], [0.2941616991949653, 0.018919852546314633, 0.0777898950618341], [0.3065866867021328, -0.008825351293498259, 0.07581269803853463]];
  const headNames=["robothead3", "robothead4", "robothead2", "robothead1"];
  for(const [index,[x,y,z]] of headPoints.entries()){
    const point=v(-x,z,y),mount=v(-x,x>.30?.05:.07,y);
    rod(mount,point,.0025,mats.black,headMarkers);ball(.007,point,headMaterial,headMarkers);
    markerLabel(headNames[index].replace('robothead','H'),headWorld([x,y,z]),'robothead',index%2?14:-32,index<2?-32:14);
  }
  // Eight cameras around an illustrative perimeter. Their locations are not surveyed room coordinates.
  const captureCameras=new THREE.Group();captureCameras.name='Vicon cameras';scene.add(captureCameras);
  const cameraLocations=[[-2,-1.7],[0,-1.7],[2,-1.7],[2,0],[2,1.7],[0,1.7],[-2,1.7],[-2,0]];
  for(const [index,[x,z]] of cameraLocations.entries()){
    const cameraUnit=new THREE.Group();cameraUnit.name='Vicon camera '+(index+1);cameraUnit.position.set(x,2.1,z);cameraUnit.lookAt(v(0,.8,0));captureCameras.add(cameraUnit);
    box(.13,.08,.08,0,0,0,mats.black,cameraUnit);ball(.025,v(0,0,.052),material('#a890e9'),cameraUnit);
    rod(v(x,2.1,z),v(x,2.30,z),.012,mats.black,captureCameras);
  }
  const labels=[['arm · 5 markers',v(.48,.86,.10)],['realsense',v(-1.04,1.0,.75)],['RX150',v(.32,1.36,0)],['robothead · 4 markers',v(.13,.76,.04)]];
  for(const item of labels){const el=document.createElement('span');el.className='scene-label';el.textContent=item[0];host.append(el);item.push(el);}
  const views={all:[v(3.4,2.4,4.4),v(0,.65,0)],arm:[v(.78,1.10,.59),v(.39,.80,.04)],realsense:[v(-1.19,1.07,1.08),camPos],robothead:[v(-.12,1.0,.48),v(.12,.70,0)]};
  let dirty=true,visible=true,currentFocus='all',showMarkers=true;
  function focus(name){currentFocus=name;camera.position.copy(views[name][0]);controls.target.copy(views[name][1]);controls.update();dirty=true;}
  focus('all');
  document.querySelectorAll('[data-focus]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-focus]').forEach(other=>{other.classList.toggle('active',other===button);other.setAttribute('aria-pressed',String(other===button));});focus(button.dataset.focus);}));
  document.querySelector('#markers').addEventListener('change',event=>{showMarkers=event.target.checked;armMarkers.visible=showMarkers;cameraMarkers.visible=showMarkers;headMarkers.visible=showMarkers;dirty=true;});
  controls.addEventListener('change',()=>dirty=true);
  const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);dirty=true;};new ResizeObserver(resize).observe(host);resize();
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)dirty=true;}).observe(host);
  function render(){requestAnimationFrame(render);if(!visible||!dirty)return;dirty=false;renderer.render(scene,camera);for(const [,point,el] of labels){const p=point.clone().project(camera);el.style.left=((p.x*.5+.5)*host.clientWidth)+'px';el.style.top=((-p.y*.5+.5)*host.clientHeight)+'px';el.style.display=currentFocus!=='all'||Math.abs(p.x)>1||Math.abs(p.y)>1||p.z>1?'none':'block';}for(const label of markerLabels){const p=label.point.clone().project(camera);label.el.style.left=((p.x*.5+.5)*host.clientWidth+label.dx)+'px';label.el.style.top=((-p.y*.5+.5)*host.clientHeight+label.dy)+'px';label.el.style.display=showMarkers&&currentFocus===label.object&&Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z<1?'block':'none';}}
  window.leafViewerInteractive();host.dataset.modelSource='Lightweight lab illustration';host.dataset.viconCameras='8';host.dataset.markerCounts='robothead:4,arm:5,realsense:4';render();
} catch(error){window.leafViewerFallback(error);}
