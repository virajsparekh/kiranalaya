// ==================== SCROLL PROGRESS ====================
window.addEventListener('scroll',()=>{
  const h=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('scrollProg').style.width=(window.scrollY/h*100)+'%';
});

// ==================== NAV ====================
const navbar=document.getElementById('navbar');
const backToTop=document.getElementById('backToTop');
const sections=document.querySelectorAll('section[id]');
const navLinksAll=document.querySelectorAll('.nav-links a:not(.nav-cta)');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('scrolled',window.scrollY>80);
  backToTop.classList.toggle('visible',window.scrollY>600);
  let current='';
  sections.forEach(sec=>{if(window.scrollY>=sec.offsetTop-200)current=sec.getAttribute('id')});
  navLinksAll.forEach(a=>{a.classList.toggle('active',a.getAttribute('href')==='#'+current)});
});
function toggleMenu(){document.getElementById('hamburger').classList.toggle('open');document.getElementById('navLinks').classList.toggle('open')}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{document.getElementById('hamburger').classList.remove('open');document.getElementById('navLinks').classList.remove('open')}));
