import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/controls/OrbitControls.js';
const canvas=document.querySelector('#scene');const scene=new THREE.Scene();scene.background=new THREE.Color('#071321');scene.fog=new THREE.Fog('#071321',9,24);
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(7.4,5.2,8.8);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.1,0);controls.enableDamping=true;controls.minDistance=4;controls.maxDistance=14;controls.maxPolarAngle=Math.PI*.48;
scene.add(new THREE.HemisphereLight(0x9dc9f2,0x152338,2));const key=new THREE.DirectionalLight(0xe8f4ff,3.2);key.position.set(5,9,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);const rim=new THREE.PointLight(0x2b9fff,35,12);rim.position.set(-4,3,1);scene.add(rim);const warm=new THREE.PointLight(0x48e0bd,20,8);warm.position.set(2,2,-4);scene.add(warm);
const mat=(color,metal=0,rough=.4)=>new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough});const blue=mat('#1556a0',.45,.28),blueLight=mat('#2876c6',.35,.3),dark=mat('#101b2b',.6,.28),steel=mat('#aab8c7',.75,.24),alum=mat('#78899b',.7,.3),black=mat('#182433',.25,.5),copper=mat('#c77b35',.65,.3),yellow=mat('#e8b53e',.35,.32),green=mat('#42d6ae',.15,.25),red=mat('#e74f68',.1,.3),white=mat('#dce9f4',.15,.25);
const lab=new THREE.Group();scene.add(lab);
function box(parent,name,size,pos,material,bevel=false){let g=new THREE.BoxGeometry(...size);let m=new THREE.Mesh(g,material);m.name=name;m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function cyl(parent,name,r1,r2,len,pos,material,axis='x',segments=48){let g=new THREE.CylinderGeometry(r1,r2,len,segments);let m=new THREE.Mesh(g,material);m.name=name;if(axis==='x')m.rotation.z=Math.PI/2;if(axis==='z')m.rotation.x=Math.PI/2;m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function labelTexture(text,sub){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#071a2c';x.fillRect(0,0,512,256);x.strokeStyle='#4fd7b7';x.lineWidth=8;x.strokeRect(12,12,488,232);x.fillStyle='#d7eafa';x.font='bold 46px Arial';x.fillText(text,30,100);x.fillStyle='#58d9b8';x.font='26px Arial';x.fillText(sub,30,155);x.fillStyle='#7f9bb3';x.font='20px Arial';x.fillText('HUEIC · ELECTRICAL DRIVES',30,205);return new THREE.CanvasTexture(c)}
// Studio platform, floor and technical grid
box(lab,'workbench top',[8.2,.22,4.4],[0,.45,0],mat('#1b3047',.45,.35));box(lab,'platform edge',[8.25,.08,4.45],[0,.31,0],dark);
for(let x of [-3.4,3.4])for(let z of [-1.7,1.7])box(lab,'bench leg',[.16,.65,.16],[x,.0,z],dark);
const grid=new THREE.GridHelper(24,48,0x25415b,0x14283d);grid.position.y=-.05;scene.add(grid);
// VFD enclosure: dimensional case, cooling fins, front bezel and controls
const vfd=new THREE.Group();vfd.position.set(-2.25,1.55,.15);vfd.rotation.y=.08;lab.add(vfd);
box(vfd,'VFD enclosure',[1.05,1.72,.58],[0,0,0],blue);box(vfd,'VFD front bezel',[.84,1.42,.06],[0,.03,.32],dark);box(vfd,'VFD faceplate',[.74,1.31,.035],[0,.03,.36],blueLight);
box(vfd,'LCD frame',[.55,.29,.045],[0,.48,.395],dark);box(vfd,'LCD screen',[.48,.21,.025],[0,.48,.425],mat('#153b43',.15,.2));
// LCD text surface
const lcd=document.createElement('canvas');lcd.width=512;lcd.height=220;let lc=lcd.getContext('2d');lc.fillStyle='#0b2930';lc.fillRect(0,0,512,220);lc.fillStyle='#57e4c1';lc.font='bold 110px monospace';lc.fillText('35.0',28,130);lc.font='38px monospace';lc.fillText('Hz  RUN',310,190);const lcdtex=new THREE.CanvasTexture(lcd);box(vfd,'VFD digital display',[.46,.18,.012],[0,.48,.444],new THREE.MeshBasicMaterial({map:lcdtex}));
for(let i=0;i<3;i++)cyl(vfd,'VFD keypad button',.055,.055,.045,[-.22+i*.22,.12,.42],i===0?green:steel,'z',24);
cyl(vfd,'VFD start button',.07,.07,.05,[-.18,-.18,.42],[green,red][0],'z',24);cyl(vfd,'VFD stop button',.07,.07,.05,[.18,-.18,.42],red,'z',24);box(vfd,'VFD terminal cover',[.7,.25,.04],[0,-.52,.34],dark);
for(let i=0;i<7;i++)box(vfd,'VFD ventilation slot',[.06,.06,.02],[-.27+i*.09,-.65,.38],black);
for(let i=0;i<5;i++)box(vfd,'VFD side cooling fin',[.08,1.3,.12],[.54,-.02,-.05-i*.09],blueLight);
box(vfd,'VFD mounting foot',[1.2,.12,.72],[0,-.93,0],dark);
// motor assembly horizontal shaft axis X; stator body and visible ribbed frame
const motor=new THREE.Group();motor.position.set(1.35,1.3,.15);lab.add(motor);
cyl(motor,'Motor stator housing',.62,.62,1.55,[0,0,0],blueLight,'x',64);cyl(motor,'Stator end shield drive',.58,.58,.22,[.82,0,0],alum,'x',64);cyl(motor,'Stator end shield fan',.58,.58,.22,[-.82,0,0],alum,'x',64);
// axial cooling ribs along the body
for(let i=0;i<20;i++){let a=i*Math.PI*2/20;let rib=box(motor,'Motor cooling rib',[1.25,.055,.075],[0,.62*Math.cos(a),.62*Math.sin(a)],steel);rib.rotation.x=a;}
// front fan shroud / rear fan cap
cyl(motor,'Fan cover',.5,.5,.28,[-1.02,0,0],dark,'x',48);cyl(motor,'Fan hub',.22,.22,.34,[-1.2,0,0],steel,'x',32);
for(let i=0;i<12;i++){let a=i*Math.PI*2/12;let fin=box(motor,'Fan grille bars',[.025,.68,.035],[-1.18,.34*Math.cos(a),.34*Math.sin(a)],alum);fin.rotation.x=a;}
// shaft extends toward user/right
cyl(motor,'Output shaft',.14,.14,.75,[1.15,0,0],steel,'x',40);cyl(motor,'Shaft shoulder',.22,.22,.13,[.94,0,0],alum,'x',40);box(motor,'Shaft key',[.06,.07,.36],[1.38,.16,0],yellow);
// terminal box mounted on top
box(motor,'Terminal box base',[.52,.18,.5],[0,.68,.03],dark);box(motor,'Motor terminal box',[.55,.42,.53],[0,.91,.03],blue);box(motor,'Terminal box lid',[.59,.08,.57],[0,1.16,.03],steel);box(motor,'Terminal box label',[.32,.16,.015],[0,.94,.31],dark);
// feet/base mounting
for(let x of [-.55,.55]){box(motor,'Motor mounting foot',[.48,.13,.68],[x,-.62,0],steel);box(motor,'Motor foot bolt', [.1,.1,.1],[x,-.54,.27],yellow)}
// subtle cutaway transparent window exposing stator and rotor
const cut=new THREE.Group();motor.add(cut);const transparent=new THREE.MeshStandardMaterial({color:'#50bde8',transparent:true,opacity:.22,metalness:.4,roughness:.25,side:THREE.DoubleSide});cyl(cut,'Cutaway stator window',.52,.52,.62,[.15,0,.25],transparent,'x',48);
const stator=new THREE.Group();motor.add(stator);for(let i=0;i<24;i++){let a=i*Math.PI*2/24;let coil=cyl(stator,'Copper stator winding',.045,.045,.62,[.1,.43*Math.cos(a),.43*Math.sin(a)],copper,'x',12);}
const rotor=new THREE.Group();rotor.position.x=.1;motor.add(rotor);cyl(rotor,'Rotor laminated core',.32,.32,.82,[0,0,0],alum,'x',48);cyl(rotor,'Rotor shaft inner',.12,.12,1.5,[0,0,0],steel,'x',32);for(let i=0;i<18;i++){let a=i*Math.PI*2/18;let bar=cyl(rotor,'Rotor cage bar',.025,.025,.75,[0,.27*Math.cos(a),.27*Math.sin(a)],yellow,'x',8);}
// Clearly visible rotating shaft marker and fan blade assemblies.
// The marker makes rotation perceptible even when the cylindrical shaft itself is symmetric.
const shaftSpin=new THREE.Group();shaftSpin.position.set(1.22,0,0);motor.add(shaftSpin);
cyl(shaftSpin,'Rotating shaft marker hub',.145,.145,.12,[0,0,0],yellow,'x',32);
box(shaftSpin,'Rotating shaft key marker',[.07,.07,.42],[0,.16,0],yellow);
const fanSpin=new THREE.Group();fanSpin.position.set(-1.18,0,0);motor.add(fanSpin);
cyl(fanSpin,'Cooling fan rotor hub',.20,.20,.10,[0,0,0],steel,'x',32);
for(let i=0;i<8;i++){let a=i*Math.PI*2/8;let blade=box(fanSpin,'Visible cooling fan blade',[.06,.30,.11],[0,.28*Math.cos(a),.28*Math.sin(a)],blueLight);blade.rotation.x=a;}

// label plate on motor visible side
box(motor,'Motor nameplate',[.42,.22,.025],[.35,.38,.63],dark);box(motor,'Nameplate highlight',[.35,.025,.012],[.35,.46,.65],white);
// floor rings, lighting accent and callout points
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.2,.012,8,96),new THREE.MeshBasicMaterial({color:0x2c8fbc}));ring.rotation.x=Math.PI/2;ring.position.set(1.35,.58,.15);lab.add(ring);
// clickable object raycast
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let selected=null;const info=document.querySelector('.device-tabs');canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width)*2-1;pointer.y=-((e.clientY-r.top)/r.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects([...vfd.children,...motor.children],true);if(hits.length){selected=hits[0].object;document.querySelector('.panel-title h2').textContent=selected.name||'Thiết bị';document.querySelector('.badge').textContent='SELECTED';document.querySelector('.badge').classList.add('running');}});
let freq=35,running=false,phase=0,expanded=false;const slider=document.querySelector('#frequency');function updateUI(){document.querySelector('#freqValue').textContent=freq.toFixed(1)+' Hz';document.querySelector('#displayHz').textContent=freq.toFixed(1).padStart(4,'0');document.querySelector('#displayRpm').textContent=Math.round(freq*29)+' RPM';document.querySelector('#rpm').textContent=running?Math.round(freq*29):0;document.querySelector('#amps').textContent=running?(1.2+freq*.035).toFixed(1):'0.0';document.querySelector('#volts').textContent=running?Math.round(freq*8):0;document.querySelector('#runBadge').textContent=running?'RUNNING':'STOPPED';document.querySelector('#runBadge').classList.toggle('running',running);}
slider.addEventListener('input',e=>{freq=+e.target.value;document.querySelectorAll('[data-hz]').forEach(b=>b.classList.toggle('selected',+b.dataset.hz===freq));updateUI()});document.querySelectorAll('[data-hz]').forEach(b=>b.addEventListener('click',()=>{freq=+b.dataset.hz;slider.value=freq;document.querySelectorAll('[data-hz]').forEach(x=>x.classList.toggle('selected',x===b));updateUI()}));document.querySelector('#start').addEventListener('click',()=>{running=true;updateUI()});document.querySelector('#stop').addEventListener('click',()=>{running=false;updateUI()});document.querySelector('#homeView').addEventListener('click',()=>{camera.position.set(7.4,5.2,8.8);controls.target.set(0,1.1,0);controls.update()});document.querySelector('#explode').addEventListener('click',()=>{expanded=!expanded;motor.position.x=expanded?2.05:1.35;stator.position.z=expanded?.35:0;rotor.position.x=expanded?.5:.1;cut.visible=!expanded;document.querySelector('#explode').textContent=expanded?'◈ Thu gọn cấu tạo':'◈ Khám phá cấu tạo'});
document.querySelectorAll('[data-device]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-device]').forEach(x=>x.classList.toggle('active',x===b));controls.target.copy(b.dataset.device==='vfd'?vfd.position:motor.position);controls.update();document.querySelector('.panel-title h2').textContent=b.dataset.device==='vfd'?'Biến tần VFD-01':'Động cơ M1';}));
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}window.addEventListener('resize',resize);resize();updateUI();document.querySelector('#loading').style.display='none';const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);let dt=clock.getDelta();controls.update();if(running){phase+=dt*(freq/50)*8;rotor.rotation.x=phase;shaftSpin.rotation.x=phase;fanSpin.rotation.x=phase;}renderer.render(scene,camera)}animate();
