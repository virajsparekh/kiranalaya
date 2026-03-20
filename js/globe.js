// ==================== 3D GLOBE (Three.js) ====================
requestAnimationFrame(function(){(function(){
  const canvas=document.getElementById('globeCanvas');
  // Force layout calculation — fallback to 700x500 if CSS hasn't resolved yet
  let w=canvas.clientWidth||700,h=canvas.clientHeight||500;
  canvas.width=w;canvas.height=h;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(45,w/h,0.1,1000);
  camera.position.z=3;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setSize(w,h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));

  // Wireframe globe
  const globeGeo=new THREE.SphereGeometry(1,48,48);
  const globeMat=new THREE.MeshBasicMaterial({color:0xc9a84c,wireframe:true,transparent:true,opacity:0.13});
  const globe=new THREE.Mesh(globeGeo,globeMat);
  scene.add(globe);

  // Inner glow sphere
  const glowMat=new THREE.MeshBasicMaterial({color:0xc9a84c,transparent:true,opacity:0.04});
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.01,48,48),glowMat));

  // Lat/Lon to Vector3
  function ll2v(lat,lon,r){
    const phi=(90-lat)*Math.PI/180,theta=(lon+180)*Math.PI/180;
    return new THREE.Vector3(-r*Math.sin(phi)*Math.cos(theta),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(theta));
  }

  // India origin
  const india=ll2v(20.5,78.9,1.02);
  const dotGeo=new THREE.SphereGeometry(0.028,16,16);
  const dotMat=new THREE.MeshBasicMaterial({color:0xc9a84c});
  const indiaDot=new THREE.Mesh(dotGeo,dotMat);
  indiaDot.position.copy(india);
  scene.add(indiaDot);

  // India glow ring
  const ringGeo=new THREE.RingGeometry(0.04,0.06,32);
  const ringMat=new THREE.MeshBasicMaterial({color:0xc9a84c,transparent:true,opacity:0.4,side:THREE.DoubleSide});
  const ring=new THREE.Mesh(ringGeo,ringMat);
  ring.position.copy(india);
  ring.lookAt(new THREE.Vector3(0,0,0));
  scene.add(ring);

  // Destinations with trade routes
  const dests=[
    {lat:25.3,lon:51.2,name:'UAE'},
    {lat:51.5,lon:-0.1,name:'UK'},
    {lat:1.35,lon:103.8,name:'Singapore'},
    {lat:-1.3,lon:36.8,name:'Kenya'},
    {lat:40.7,lon:-74,name:'USA'},
    {lat:-33.9,lon:151.2,name:'Australia'},
    {lat:35.7,lon:139.7,name:'Japan'},
    {lat:55.7,lon:37.6,name:'Russia'}
  ];

  dests.forEach(d=>{
    const dest=ll2v(d.lat,d.lon,1.02);

    // Destination dot
    const dd=new THREE.Mesh(new THREE.SphereGeometry(0.018,12,12),new THREE.MeshBasicMaterial({color:0xc9a84c,transparent:true,opacity:0.6}));
    dd.position.copy(dest);
    scene.add(dd);

    // Arc trade route
    const mid=new THREE.Vector3().addVectors(india,dest).multiplyScalar(0.5).normalize().multiplyScalar(1.4);
    const curve=new THREE.QuadraticBezierCurve3(india,mid,dest);
    const pts=curve.getPoints(60);
    const geo=new THREE.BufferGeometry().setFromPoints(pts);
    const mat=new THREE.LineBasicMaterial({color:0xc9a84c,transparent:true,opacity:0.35});
    scene.add(new THREE.Line(geo,mat));
  });

  // Orbiting particles
  const partCount=150;
  const partGeo=new THREE.BufferGeometry();
  const positions=new Float32Array(partCount*3);
  for(let i=0;i<partCount;i++){
    const r=1.08+Math.random()*.25;
    const theta=Math.random()*Math.PI*2;
    const phi=Math.random()*Math.PI;
    positions[i*3]=r*Math.sin(phi)*Math.cos(theta);
    positions[i*3+1]=r*Math.cos(phi);
    positions[i*3+2]=r*Math.sin(phi)*Math.sin(theta);
  }
  partGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const partMat=new THREE.PointsMaterial({color:0xc9a84c,size:0.006,transparent:true,opacity:0.35});
  scene.add(new THREE.Points(partGeo,partMat));

  // Animate
  let globeRotation=0;
  function animate(){
    requestAnimationFrame(animate);
    globeRotation+=0.003;
    scene.rotation.y=globeRotation;

    // Pulse india ring
    const s=1+Math.sin(Date.now()*0.003)*0.15;
    ring.scale.set(s,s,s);
    ringMat.opacity=0.2+Math.sin(Date.now()*0.003)*0.2;

    renderer.render(scene,camera);
  }
  animate();

  // Resize handler
  window.addEventListener('resize',()=>{
    const nw=canvas.clientWidth||700,nh=canvas.clientHeight||500;
    camera.aspect=nw/nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw,nh);
  });
})()});
