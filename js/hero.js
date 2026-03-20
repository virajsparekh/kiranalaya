// ==================== HERO ====================
function heroEntrance(){
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to('.hero-label',{opacity:1,y:0,duration:1})
    .to('.hero-title',{opacity:1,y:0,duration:1.2},'-=.6')
    .to('.hero-divider',{opacity:1,scaleX:1,duration:.8},'-=.6')
    .to('.hero-subtitle',{opacity:1,y:0,duration:1},'-=.5')
    .to('.hero-buttons',{opacity:1,y:0,duration:.8},'-=.5')
    .to('.hero-scroll',{opacity:1,y:0,duration:.6},'-=.3');
}

// Hero parallax
gsap.to('.hero-content',{y:-100,opacity:.3,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero-bg',{scale:1.15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
