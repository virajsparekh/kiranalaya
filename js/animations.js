// ==================== RICH SCROLL ANIMATIONS ====================

// --- ABOUT SECTION ---
// Visual box slides from left with rotation
gsap.fromTo('#about .about-visual',
  {x:-120,opacity:0,rotate:-3},
  {x:0,opacity:1,rotate:0,duration:1.4,ease:'power3.out',
  scrollTrigger:{trigger:'#about',start:'top 75%',toggleActions:'play none none none'}});

// About text elements stagger in
gsap.fromTo('#about .section-label',{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',
  scrollTrigger:{trigger:'#about',start:'top 72%',toggleActions:'play none none none'}});
gsap.fromTo('#about .section-title',{y:40,opacity:0},{y:0,opacity:1,duration:.9,delay:.1,ease:'power3.out',
  scrollTrigger:{trigger:'#about',start:'top 72%',toggleActions:'play none none none'}});
gsap.utils.toArray('#about .section-desc').forEach((p,i)=>{
  gsap.fromTo(p,{y:30,opacity:0},{y:0,opacity:1,duration:.8,delay:.2+i*.1,ease:'power3.out',
    scrollTrigger:{trigger:'#about',start:'top 72%',toggleActions:'play none none none'}});
});

// Gold lines grow elegantly
gsap.utils.toArray('.gold-line').forEach(line=>{
  gsap.fromTo(line,{scaleX:0},{scaleX:1,duration:1.4,ease:'power3.inOut',
    scrollTrigger:{trigger:line,start:'top 88%',toggleActions:'play none none none'}});
});

// Stats slide up with stagger
gsap.utils.toArray('.stat').forEach((s,i)=>{
  gsap.fromTo(s,{y:35,opacity:0},{y:0,opacity:1,duration:.7,delay:i*.12,ease:'power3.out',
    scrollTrigger:{trigger:'.about-stats',start:'top 85%',toggleActions:'play none none none'}});
});

// Counter animation — smooth counting
document.querySelectorAll('[data-count]').forEach(el=>{
  const t=parseInt(el.dataset.count),s=el.dataset.suffix||'',o={v:0};
  gsap.to(o,{v:t,duration:2.5,ease:'power2.out',
    scrollTrigger:{trigger:el,start:'top 82%',toggleActions:'play none none none'},
    onUpdate:()=>{el.textContent=Math.floor(o.v).toLocaleString()+s}});
});

// --- WHY US SECTION ---
// Header
gsap.fromTo('#why .section-label',{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',
  scrollTrigger:{trigger:'#why',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('#why .section-title',{y:40,opacity:0},{y:0,opacity:1,duration:.9,delay:.1,ease:'power3.out',
  scrollTrigger:{trigger:'#why',start:'top 78%',toggleActions:'play none none none'}});

// Why items — staggered cascade with bounce
gsap.utils.toArray('.why-item').forEach((item,i)=>{
  gsap.fromTo(item,
    {opacity:0,y:50,scale:.92},
    {opacity:1,y:0,scale:1,duration:.9,delay:i*.1,ease:'back.out(1.3)',
    scrollTrigger:{trigger:'.why-grid',start:'top 80%',toggleActions:'play none none none'}});
});

// --- PRODUCTS SECTION ---
// Header stagger
gsap.fromTo('.products-header .section-label',{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',
  scrollTrigger:{trigger:'#products',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('.products-header .section-title',{y:40,opacity:0},{y:0,opacity:1,duration:.9,delay:.1,ease:'power3.out',
  scrollTrigger:{trigger:'#products',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('.products-header .section-desc',{y:30,opacity:0},{y:0,opacity:1,duration:.8,delay:.2,ease:'power3.out',
  scrollTrigger:{trigger:'#products',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('.product-categories',{y:20,opacity:0},{y:0,opacity:1,duration:.6,delay:.3,ease:'power3.out',
  scrollTrigger:{trigger:'#products',start:'top 78%',toggleActions:'play none none none'}});

// Product cards — elegant staggered rise
gsap.utils.toArray('.product-card').forEach((card,i)=>{
  gsap.fromTo(card,
    {y:70,opacity:0,scale:.95},
    {y:0,opacity:1,scale:1,duration:1,delay:i*.09,ease:'power3.out',
    scrollTrigger:{trigger:'.products-grid',start:'top 85%',toggleActions:'play none none none'}});
});

// --- GLOBE SECTION ---
gsap.fromTo('.globe-section .section-label',{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',
  scrollTrigger:{trigger:'#global',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('.globe-section .section-title',{y:40,opacity:0},{y:0,opacity:1,duration:.9,delay:.1,ease:'power3.out',
  scrollTrigger:{trigger:'#global',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('.globe-section .section-desc',{y:30,opacity:0},{y:0,opacity:1,duration:.8,delay:.2,ease:'power3.out',
  scrollTrigger:{trigger:'#global',start:'top 78%',toggleActions:'play none none none'}});

// Globe canvas scales in
gsap.fromTo('#globeCanvas',{opacity:0,scale:.7},{opacity:1,scale:1,duration:1.5,ease:'power3.out',
  scrollTrigger:{trigger:'#globeCanvas',start:'top 82%',toggleActions:'play none none none'}});
gsap.fromTo('.globe-glow',{opacity:0,scale:.5},{opacity:1,scale:1,duration:1.8,ease:'power3.out',
  scrollTrigger:{trigger:'#globeCanvas',start:'top 82%',toggleActions:'play none none none'}});

// Globe stats stagger
gsap.utils.toArray('.globe-stats > div').forEach((s,i)=>{
  gsap.fromTo(s,{y:30,opacity:0},{y:0,opacity:1,duration:.7,delay:i*.12,ease:'power3.out',
    scrollTrigger:{trigger:'.globe-stats',start:'top 88%',toggleActions:'play none none none'}});
});

// Globe regions cascade
gsap.utils.toArray('.globe-region').forEach((r,i)=>{
  gsap.fromTo(r,
    {y:20,opacity:0,scale:.85},
    {y:0,opacity:1,scale:1,duration:.6,delay:i*.08,ease:'back.out(1.5)',
    scrollTrigger:{trigger:'.globe-regions',start:'top 90%',toggleActions:'play none none none'}});
});

// Globe legend
gsap.fromTo('.globe-legend',{y:20,opacity:0},{y:0,opacity:1,duration:.7,ease:'power3.out',
  scrollTrigger:{trigger:'.globe-legend',start:'top 90%',toggleActions:'play none none none'}});

// --- TESTIMONIALS SECTION ---
gsap.fromTo('#testimonials .section-label',{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',
  scrollTrigger:{trigger:'#testimonials',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('#testimonials .section-title',{y:40,opacity:0},{y:0,opacity:1,duration:.9,delay:.1,ease:'power3.out',
  scrollTrigger:{trigger:'#testimonials',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('.testimonials-wrapper',{y:40,opacity:0},{y:0,opacity:1,duration:1,delay:.2,ease:'power3.out',
  scrollTrigger:{trigger:'.testimonials-wrapper',start:'top 85%',toggleActions:'play none none none'}});

// --- CERTIFICATIONS SECTION ---
gsap.fromTo('#certifications .section-label',{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',
  scrollTrigger:{trigger:'#certifications',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('#certifications .section-title',{y:40,opacity:0},{y:0,opacity:1,duration:.9,delay:.1,ease:'power3.out',
  scrollTrigger:{trigger:'#certifications',start:'top 78%',toggleActions:'play none none none'}});
gsap.fromTo('#certifications .section-desc',{y:30,opacity:0},{y:0,opacity:1,duration:.8,delay:.2,ease:'power3.out',
  scrollTrigger:{trigger:'#certifications',start:'top 78%',toggleActions:'play none none none'}});

// Cert items — pop in with spring
gsap.utils.toArray('.cert-item').forEach((item,i)=>{
  gsap.fromTo(item,
    {y:40,opacity:0,scale:.7},
    {y:0,opacity:1,scale:1,duration:.8,delay:i*.12,ease:'back.out(1.8)',
    scrollTrigger:{trigger:'.cert-row',start:'top 85%',toggleActions:'play none none none'}});
});

// --- CONTACT SECTION ---
gsap.fromTo('.contact-left',
  {x:-90,opacity:0},
  {x:0,opacity:1,duration:1.3,ease:'power3.out',
  scrollTrigger:{trigger:'#contact',start:'top 75%',toggleActions:'play none none none'}});
gsap.fromTo('.contact-form',
  {x:90,opacity:0},
  {x:0,opacity:1,duration:1.3,ease:'power3.out',
  scrollTrigger:{trigger:'#contact',start:'top 75%',toggleActions:'play none none none'}});

// --- FOOTER ---
gsap.utils.toArray('.footer-grid > div').forEach((col,i)=>{
  gsap.fromTo(col,{y:35,opacity:0},{y:0,opacity:1,duration:.7,delay:i*.1,ease:'power3.out',
    scrollTrigger:{trigger:'.footer',start:'top 88%',toggleActions:'play none none none'}});
});

// --- SUBTLE PARALLAX on sections ---
gsap.utils.toArray('.about-visual').forEach(el=>{
  gsap.fromTo(el,{y:40},{y:-40,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:1.2}});
});
gsap.fromTo('.globe-canvas-wrap',{y:30},{y:-30,ease:'none',scrollTrigger:{trigger:'#global',start:'top bottom',end:'bottom top',scrub:1.2}});
gsap.fromTo('.testimonials-wrapper',{y:20},{y:-20,ease:'none',scrollTrigger:{trigger:'#testimonials',start:'top bottom',end:'bottom top',scrub:1.2}});
