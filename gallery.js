import * as THREE from './vendor/three.js';
import {createEntrance} from './entrance.js';

export function mountGallery(host, works, onOpen, onMove, onDepart, onArrive) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#f4eddf');
  const renderer = new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
  host.append(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(53, 1, .06, 70);
  camera.rotation.order = 'YXZ';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hits = [];
  const ray = new THREE.Raycaster();
  const textureLoader = new THREE.TextureLoader();

  function texture(width, height, draw) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext('2d'), width, height);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return result;
  }

  // The path closes on itself. Arc-length sampling keeps speed consistent around each bend.
  const spine = new THREE.CatmullRomCurve3(
    [[0,11],[9,9],[15,3],[14,-6],[7,-11],[-2,-9],[-11,-10],[-16,-3],[-14,6],[-7,10]]
      .map(([x,z])=>new THREE.Vector3(x*.75,0,z*.75)),
    true
  );
  spine.arcLengthDivisions=1000;
  const wrap=value=>THREE.MathUtils.euclideanModulo(value,1);
  // Ease tight turns so the offset inner wall cannot fold back on itself.
  const knots=Array.from({length:60},(_,index)=>{
    const center=new THREE.Vector3();
    for(let step=-4;step<=4;step++){
      center.addScaledVector(spine.getPointAt(wrap(index/60+step*.035/4)),1/9);
    }
    return center;
  });
  const layout=new THREE.CatmullRomCurve3(knots,true);
  layout.arcLengthDivisions=1200;
  const samples=360;
  const halfWidth=2.95;
  const ceiling=4.70;
  const point=value=>layout.getPointAt(wrap(value));
  const nearEntry=.995;
  const gateStart=0, gateEnd=12, gateHeight=3.46;
  function section(t, offset, height) {
    const center=point(t);
    const tangent=layout.getTangentAt(wrap(t));
    return new THREE.Vector3(center.x-tangent.z*offset,height,center.z+tangent.x*offset);
  }
  function ribbon(first,second,color,map=null,start=0,end=samples) {
    const positions=[],uvs=[],indices=[];
    for(let i=start;i<=end;i++){
      const t=i/samples;
      positions.push(...section(t,...first),...section(t,...second));
      uvs.push(t,0,t,1);
      if(i>start){
        const n=(i-start)*2;
        indices.push(n-2,n-1,n,n,n-1,n+1);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color,map,side:THREE.DoubleSide}));
    scene.add(mesh);
    return mesh;
  }

  const placements = [
    [.065,1],[.119,1],[.174,1],[.299,-1],[.413,1],
    [.528,-1],[.642,1],[.756,-1],[.875,1],
    [.237,1],[.382,-1],[.502,1],[.622,-1],[.856,-1],
    [.056,-1],[.165,-1],[.327,1],[.479,-1],[.592,1],
    [.758,1],[.699,1],[.958,-1],[.969,1],
  ];
  function wallSurface(side) {
    return texture(3072,512,(ctx,w,h)=>{
      const gradient=ctx.createLinearGradient(0,0,0,h);
      const colors=side===1
        ?['#baa894','#efe1c6','#ead6ba','#a58b71']
        :['#a6604d','#d79276','#ca8068','#8b5040'];
      [0,.21,.61,1].forEach((stop,i)=>gradient.addColorStop(stop,colors[i]));
      ctx.fillStyle=gradient;
      ctx.fillRect(0,0,w,h);
      for(const [t,wallSide] of placements){
        if(wallSide!==side)continue;
        const x=t*w;
        const light=ctx.createRadialGradient(x,h*.51,14,x,h*.51,164);
        light.addColorStop(0,'#fff6dca0');
        light.addColorStop(.5,'#fff5db46');
        light.addColorStop(1,'#fff5db00');
        ctx.fillStyle=light;
        ctx.fillRect(x-166,0,332,h);
      }
      for(let i=0;i<14500;i++){
        const x=(i*197.503)%w,y=(i*397.117)%h;
        ctx.fillStyle=i%3?'#fdf4e90b':'#5227160c';
        ctx.fillRect(x,y,1+(i%3),1);
      }
    });
  }
  const walls=[];
  for(const side of [-1,1]){
    const offset=halfWidth*side;
    const finish=wallSurface(side);
    if(side===1){
      walls.push(ribbon([offset,0],[offset,ceiling],'white',finish,gateEnd));
      walls.push(ribbon([offset,gateHeight],[offset,ceiling],'#e7d3ba',null,gateStart,gateEnd));
    }else{
      walls.push(ribbon([offset,0],[offset,ceiling],'white',finish));
    }
    ribbon([offset-side*.025,0],[offset-side*.025,.096],'#6c5040',null,side===1?gateEnd:0);
    ribbon([offset-side*.095,ceiling-.32],[offset-side*.095,ceiling-.26],'#9a7760');
    ribbon([offset-side*.12,ceiling-.26],[offset-side*.12,ceiling-.22],'#fff0ca');
  }
  const entrance=createEntrance(
    scene,section(gateStart/samples,halfWidth,0),section(gateEnd/samples,halfWidth,0),
    gateHeight,texture,textureLoader,works,()=>{dirty=true;}
  );
  const floor=texture(3072,320,(ctx,w,h)=>{
    const gradient=ctx.createLinearGradient(0,0,0,h);
    for(const [p,c] of [[0,'#a48b77'],[.18,'#c7b29b'],[.48,'#dfcdb4'],[.77,'#cbb6a0'],[1,'#a58973']])gradient.addColorStop(p,c);
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<21000;i++){
      const x=(i*193.929)%w,y=(i*79.921)%h;
      ctx.fillStyle=['#71574633','#f7ecda64','#a4745936','#fcf2dc71'][i%4];
      ctx.fillRect(x,y,.7+i%4*.37,1+i%3*.6);
    }
    ctx.fillStyle='#624a3622';
    for(let x=0;x<w;x+=w/48)ctx.fillRect(x,0,1.3,h);
  });
  ribbon([-halfWidth,0],[halfWidth,0],'white',floor);
  ribbon([-halfWidth,ceiling],[halfWidth,ceiling],'#bbab94');
  for(const side of [-1,1]){
    ribbon([side*2.70,.008],[side*2.73,.008],'#8a6c4c');
    ribbon([side*1.40,ceiling-.055],[side*1.24,ceiling-.055],'#886c54');
    ribbon([side*1.24,ceiling-.056],[side*1.02,ceiling-.056],'#ded1b8');
  }
  const skylight=texture(2048,128,(ctx,w,h)=>{
    const glow=ctx.createLinearGradient(0,0,0,h);
    glow.addColorStop(0,'#e9d6ad');
    glow.addColorStop(.5,'#fff9e8');
    glow.addColorStop(1,'#e9d6ad');
    ctx.fillStyle=glow;
    ctx.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=w/40){
      ctx.fillStyle='#aa9071';
      ctx.fillRect(x,0,2.5,h);
    }
  });
  ribbon([-1.02,ceiling-.06],[1.02,ceiling-.06],'white',skylight);

  scene.add(new THREE.HemisphereLight('#fff4dc','#81614a',2.1));
  const key=new THREE.DirectionalLight('#fff1d6',2.4);
  key.position.set(2,8,3);
  scene.add(key);
  function sculpture(t,side,color) {
    const group=new THREE.Group();
    group.position.copy(section(t,side*2.55,0));
    group.rotation.y=layout.getTangentAt(t).angleTo(new THREE.Vector3(0,0,1));
    const stone=new THREE.MeshStandardMaterial({color:'#c1a890',roughness:.88});
    const base=new THREE.Mesh(new THREE.CylinderGeometry(.40,.47,.77,48),stone);
    base.position.y=.385;
    group.add(base);
    const loop=new THREE.Mesh(new THREE.TorusGeometry(.39,.09,20,64),new THREE.MeshStandardMaterial({color,metalness:.48,roughness:.39}));
    loop.position.y=1.31;
    loop.rotation.set(.24,.45,-.30);
    loop.scale.y=1.2;
    group.add(loop);
    scene.add(group);
  }
  sculpture(.032,-1,'#ad613d');
  sculpture(.249,1,'#71523a');
  sculpture(.946,1,'#ad613d');

  // Measure against the rendered wall, keeping frame widths consistent through bends.
  const wallPaths=new Map([-1,1].map(side=>{
    const vertices=Array.from({length:samples+1},(_,i)=>section(i/samples,halfWidth*side,0));
    const distances=[0];
    for(let i=1;i<vertices.length;i++){
      distances.push(distances[i-1]+vertices[i].distanceTo(vertices[i-1]));
    }
    return [side,{vertices,distances}];
  }));

  function wallMount(t, side, height) {
    const {vertices,distances}=wallPaths.get(side);
    const sample=Math.floor(t*samples);
    const center=THREE.MathUtils.lerp(distances[sample],distances[sample+1],t*samples-sample);
    return (x,y,depth)=>{
      const distance=THREE.MathUtils.euclideanModulo(center-x*side,distances[samples]);
      let from=0,to=samples;
      while(to-from>1){
        const middle=Math.floor((from+to)/2);
        if(distances[middle]<=distance)from=middle;
        else to=middle;
      }
      const fraction=(distance-distances[from])/(distances[to]-distances[from]);
      const p=vertices[from].clone().lerp(vertices[to],fraction);
      const tangent=layout.getTangentAt(wrap((from+fraction)/samples));
      p.setY(height+y);
      p.x+=tangent.z*side*depth;
      p.z-=tangent.x*side*depth;
      return p;
    };
  }

  function mountMesh(geometry, surface, x, y, depth, color, map=null) {
    const positions=geometry.getAttribute('position');
    for(let i=0;i<positions.count;i++){
      const p=surface(x+positions.getX(i),y+positions.getY(i),depth+positions.getZ(i));
      positions.setXYZ(i,p.x,p.y,p.z);
    }
    const mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color,map,side:THREE.DoubleSide}));
    scene.add(mesh);
    return mesh;
  }

  const shadow = texture(128,128,(ctx,w,h)=>{
    const glow=ctx.createRadialGradient(w*.49,h*.49,w*.18,w*.5,h*.49,w*.5);
    glow.addColorStop(0,'#5d3d2960');
    glow.addColorStop(1,'#5d3d2900');
    ctx.fillStyle=glow;
    ctx.fillRect(0,0,w,h);
  });
  works.forEach((work,index)=>{
    const [t,side]=placements[index];
    const surface=wallMount(t,side,2.48);
    const width=index===0?2.12:1.85;
    const height=width*4/3;
    const segments=36;
    const print=(w,h,x,y,depth,color,map)=>mountMesh(
      new THREE.PlaneGeometry(w,h,segments),surface,x,y,depth,color,map
    );
    const shade=print(width*1.18,height*1.16,.035,-.05,.004,'white',shadow);
    shade.material.transparent=true;
    shade.material.depthWrite=false;
    const frame=mountMesh(
      new THREE.BoxGeometry(width+.13,height+.13,.046,segments,1,1),
      surface,0,0,.016,'#60442c'
    );
    const mat=print(width+.06,height+.06,0,0,.041,'#f9f0df');
    const art=textureLoader.load(work.image,()=>{dirty=true});
    art.colorSpace=THREE.SRGBColorSpace;
    art.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    const artwork=print(width,height,0,0,.045,'white',art);
    const label = texture(384,100,(ctx,w,h)=>{
      ctx.fillStyle='#fffaed';
      ctx.fillRect(0,0,w,h);
      ctx.fillStyle='#32261b';
      ctx.font='bold 32px sans-serif';
      ctx.fillText(work.name,18,40);
      ctx.font='21px sans-serif';
      ctx.fillText('查看作品   ·   ¥'+work.price,18,76);
    });
    const plaque=print(.84,.219,-(width-.84)/2,-height/2-.24,.006,'white',label);
    for(const target of [frame,mat,artwork,plaque]){
      target.userData.workId=work.id;
      hits.push(target);
    }
  });

  let position=0, goal=0, yaw=0, yawGoal=0, pitch=0, pitchGoal=0, drag=null, dirty=true;
  const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
  const smooth=t=>t*t*(3-2*t);
  let arrival=null, within=false;
  function enter(){
    if(arrival!==null||within)return;
    onDepart();
    if(reducedMotion.matches){
      finishEntry();
      return;
    }
    arrival=performance.now();
    dirty=true;
  }
  function finishEntry(){
    entrance.open(1);
    within=true;
    arrival=null;
    position=goal=.052;
    onMove(5);
    onArrive();
    dirty=true;
  }
  function returnToDoor(){
    arrival=null;
    within=false;
    entrance.open(0);
    position=goal=0;
    yaw=yawGoal=pitch=pitchGoal=0;
    onMove(0);
    dirty=true;
  }
  function isDoor(event){
    const box=renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((event.clientX-box.left)/box.width*2-1,1-(event.clientY-box.top)/box.height*2),camera);
    return ray.intersectObjects(entrance.hits,false).length>0;
  }
  function move(progress, faceForward=false) {
    if(!within)return;
    const lap=Math.round(goal-progress/100);
    goal=lap+progress/100;
    if(faceForward){yawGoal=0;pitchGoal=0;}
    onMove(Math.round(wrap(goal)*100)%100);
    dirty=true;
  }
  function resize() {
    const {clientWidth:w,clientHeight:h}=host;
    if(!w||!h)return;
    camera.aspect=w/h;
    camera.fov=w/h<1?77:57;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    dirty=true;
  }
  new ResizeObserver(resize).observe(host);
  resize();

  renderer.domElement.addEventListener('wheel',event=>{
    event.preventDefault();
    const delta=event.deltaY*(event.deltaMode===1?18:event.deltaMode===2?host.clientHeight:1);
    move(goal*100+clamp(delta,-220,220)*.036);
  },{passive:false});
  renderer.domElement.addEventListener('pointerdown',event=>{
    if(!within||!event.isPrimary||event.button!==0)return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,yaw:yawGoal,pitch:pitchGoal,goal,moved:false,axis:null};
    renderer.domElement.setPointerCapture(event.pointerId);
  });
  renderer.domElement.addEventListener('pointermove',event=>{
    if(!within){
      if(event.pointerType==='mouse')renderer.domElement.style.cursor=arrival===null&&isDoor(event)?'pointer':'default';
      return;
    }
    if(!drag){
      if(event.pointerType==='mouse')renderer.domElement.style.cursor=pick(event)==null?'grab':'pointer';
      return;
    }
    if(event.pointerId!==drag.id)return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(Math.hypot(dx,dy)<5&&!drag.moved)return;
    drag.moved=true;
    drag.axis??=event.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)?'walk':'look';
    if(drag.axis==='walk')move(drag.goal*100-dy*.12);
    else{
      yawGoal=clamp(drag.yaw+dx*.005,-2.6,2.6);
      pitchGoal=clamp(drag.pitch+dy*.003,-.32,.32);
      dirty=true;
    }
  });
  renderer.domElement.addEventListener('pointerup',event=>{
    if(!within){
      if(event.isPrimary&&arrival===null&&isDoor(event))enter();
      return;
    }
    if(event.pointerId!==drag?.id)return;
    const selected=drag.moved?null:pick(event);
    drag=null;
    if(selected!=null)onOpen(selected);
  });
  renderer.domElement.addEventListener('lostpointercapture',event=>{
    if(event.pointerId===drag?.id)drag=null;
  });
  function pick(event) {
    const box=renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((event.clientX-box.left)/box.width*2-1,1-(event.clientY-box.top)/box.height*2),camera);
    return ray.intersectObjects([...walls,...hits],false)[0]?.object.userData.workId;
  }
  function galleryAim(t,lateral){
    const lookOffset=camera.aspect<1?.67:.15;
    return section(t+.046,lookOffset,2.04).sub(section(t,lateral,2.04)).normalize();
  }
  function renderFoyer(now){
    const mobile=camera.aspect<1;
    const start=entrance.at(mobile?-.22:-1.38,2.04,mobile?7.15:6.82);
    const target=entrance.at(mobile?0:-.69,2.04,-.25);
    const direction=target.sub(start).normalize();
    camera.position.copy(start);
    if(arrival!==null){
      const elapsed=now-arrival;
      const door=smooth(clamp(elapsed/740,0,1));
      entrance.open(door);
      const progress=smooth(clamp((elapsed-330)/2240,0,1));
      const end=nearEntry+.052;
      const entryPath=new THREE.CubicBezierCurve3(
        start,entrance.at(0,2.04,3.35),entrance.at(.08,2.04,-3.20),section(end,-.23,2.04)
      );
      camera.position.copy(entryPath.getPoint(progress));
      direction.lerp(galleryAim(end,-.23),smooth(clamp((progress-.55)/.45,0,1)));
      if(elapsed>=2570)finishEntry();
    }
    camera.rotation.set(-.06,Math.atan2(-direction.x,-direction.z),0);
    renderer.render(scene,camera);
    dirty=arrival!==null||within;
  }
  function render(now=performance.now()){
    requestAnimationFrame(render);
    if(!dirty||!host.clientWidth)return;
    if(!within){
      renderFoyer(now);
      return;
    }
    const ease=reducedMotion.matches?1:.13;
    position+=(goal-position)*ease;
    yaw+=(yawGoal-yaw)*ease;
    pitch+=(pitchGoal-pitch)*ease;
    const t=nearEntry+position;
    camera.position.copy(section(t,-.23,2.04));
    const direction=galleryAim(t,-.23);
    camera.rotation.set(pitch-.06,Math.atan2(-direction.x,-direction.z)+yaw,0);
    renderer.render(scene,camera);
    dirty=Math.abs(position-goal)+Math.abs(yaw-yawGoal)+Math.abs(pitch-pitchGoal)>.0001;
  }
  render();
  return {move,enter,returnToDoor};
}
