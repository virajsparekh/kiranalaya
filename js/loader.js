gsap.registerPlugin(ScrollTrigger);

// ==================== LOADER ====================
const loaderTl = gsap.timeline();
loaderTl
  .to('.loader-logo',{opacity:1,duration:.8,ease:'power3.out'})
  .to('.loader-sub',{opacity:1,duration:.6,ease:'power3.out'},'-=.3')
  .to('.loader',{opacity:0,duration:.8,ease:'power2.inOut',delay:1.5,onComplete:()=>{
    document.getElementById('loader').style.display='none';
    heroEntrance();
    ScrollTrigger.refresh();
  }});
