import * as THREE from './vendor/three.js';

export function createEntrance(scene, left, right, openingHeight, texture, textureLoader, works, redraw) {
  const foyer = new THREE.Group();
  const across = right.clone().sub(left).normalize();
  const up = new THREE.Vector3(0,1,0);
  const outward = across.clone().cross(up);
  const width = left.distanceTo(right);
  const edge = width/2;
  foyer.position.copy(left).lerp(right,.5);
  foyer.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(across,up,outward));
  scene.add(foyer);

  const plaster=texture(512,512,(ctx,w,h)=>{
    const light=ctx.createLinearGradient(0,0,0,h);
    light.addColorStop(0,'#c5ae96');
    light.addColorStop(.37,'#ead4b8');
    light.addColorStop(1,'#aaa08c');
    ctx.fillStyle=light;
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<4800;i++){
      ctx.fillStyle=i%4?'#fae9cb16':'#4b2b2611';
      ctx.fillRect((i*119.13)%w,(i*69.54)%h,1,1);
    }
  });
  const wallHeight=4.70;

  function box(parent,w,h,d,x,y,z,color,map=null){
    const material=new THREE.MeshBasicMaterial({color,map});
    const object=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
    object.position.set(x,y,z);
    parent.add(object);
    return object;
  }

  box(foyer,10.2,.09,10.4,0,-.047,4.86,'#c6b297');
  box(foyer,10.2,.08,10.4,0,wallHeight+.017,4.95,'#b2a18c');
  for(const side of [-1,1]){
    box(foyer,.14,wallHeight,10.1,side*5.05,wallHeight/2,5.27,'#f9f0e4',plaster);
    box(foyer,.07,.11,9.75,side*4.95,.055,5.16,'#675247');
    const panelWidth=5.03-edge;
    box(foyer,panelWidth,wallHeight,.27,side*(edge+panelWidth/2),wallHeight/2,.45,'#faf1de',plaster);
    box(foyer,panelWidth,.12,.035,side*(edge+panelWidth/2),.06,.60,'#70564a');
    box(foyer,.13,openingHeight,.53,side*(edge+.049),openingHeight/2,.14,'#79604b');
    box(foyer,.041,openingHeight,.039,side*(edge-.008),openingHeight/2,.41,'#c69b63');
  }
  box(foyer,10.2,wallHeight,.14,0,wallHeight/2,10.07,'#9a826c');
  box(foyer,width+.20,wallHeight-openingHeight,.51,0,(wallHeight+openingHeight)/2,.16,'#dcc1a4',plaster);
  box(foyer,width+.22,.091,.55,0,openingHeight+.005,.15,'#826345');
  box(foyer,width,.015,.75,0,.008,.04,'#9c7955');
  box(foyer,width+1.14,.060,2.55,0,wallHeight-.05,1.81,'#726051');
  box(foyer,width+.94,.061,2.36,0,wallHeight-.081,1.81,'#fff2cf');
  for(const side of [-1,1]){
    box(foyer,.025,.018,5.4,side*(edge+.16),.01,3.25,'#9a7957');
  }

  const label=texture(768,144,(ctx,w,h)=>{
    ctx.fillStyle='#60392e';
    ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#bc946a';
    ctx.strokeRect(8,8,w-16,h-16);
    ctx.textAlign='center';
    ctx.fillStyle='#fae5bc';
    ctx.font='bold 50px serif';
    ctx.fillText('日 光 陈 列 室',w/2,68);
    ctx.font='21px Georgia';
    ctx.fillText('S U N R O O M',w/2,111);
  });
  box(foyer,width*.86,.44,.034,0,openingHeight+.52,.433,'white',label);

  for(const [index,side] of [[0,-1],[1,1]]){
    const photo=textureLoader.load(works[index].image,redraw);
    photo.colorSpace=THREE.SRGBColorSpace;
    const x=side*(edge+1.34);
    box(foyer,1.48,1.98,.095,x,2.18,.637,'#5c3d2f');
    box(foyer,1.40,1.90,.029,x,2.18,.688,'#f6e5c7');
    const picture=new THREE.Mesh(new THREE.PlaneGeometry(1.30,1.735),new THREE.MeshBasicMaterial({map:photo}));
    picture.position.set(x,2.18,.706);
    foyer.add(picture);
  }

  const doorWidth=edge-.023;
  const leaves=[-1,1].map(side=>{
    const leaf=new THREE.Group();
    const closed=side*(doorWidth/2+.016);
    leaf.position.set(closed,0,.138);
    foyer.add(leaf);
    const hit=box(leaf,doorWidth,openingHeight-.10,.115,0,openingHeight/2,.008,'#6d4031');
    box(leaf,doorWidth-.17,openingHeight-.46,.032,0,openingHeight/2,.081,'#855342');
    box(leaf,doorWidth-.28,openingHeight-.61,.025,0,openingHeight/2,.101,'#774535');
    for(let i=0;i<7;i++){
      const x=(i-3)*(doorWidth-.3)/7;
      box(leaf,.023,openingHeight-.67,.021,x,openingHeight/2,.122,i%2?'#6b3e33':'#90614d');
    }
    const handle=-side*doorWidth*.32;
    box(leaf,.078,.48,.079,handle,1.53,.153,'#c39967');
    box(leaf,.029,.54,.032,handle-.026,1.53,.202,'#f2c98b');
    return {leaf,side,closed,hit};
  });

  return {
    at(x,y,z){return foyer.localToWorld(new THREE.Vector3(x,y,z));},
    hits:leaves.map(({hit})=>hit),
    open(progress){
      for(const {leaf,side,closed} of leaves)leaf.position.x=closed+side*(doorWidth+.06)*progress;
    },
  };
}
