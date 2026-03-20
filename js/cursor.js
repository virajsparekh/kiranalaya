// ==================== CURSOR GLOW ====================
const glow=document.getElementById('cursorGlow');
let mouseX=0,mouseY=0;
document.addEventListener('mousemove',e=>{mouseX=e.clientX;mouseY=e.clientY});
gsap.ticker.add(()=>{
  gsap.to(glow,{x:mouseX,y:mouseY,duration:.6,ease:'power2.out',xPercent:-50,yPercent:-50,overwrite:'auto'});
});
