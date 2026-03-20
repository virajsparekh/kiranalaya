// ==================== PRODUCT FILTER ====================
function filterProducts(cat,btn){
  document.querySelectorAll('.cat-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product-card').forEach((card,i)=>{
    if(cat==='all'||card.dataset.category===cat){
      card.style.display='';
      gsap.fromTo(card,{opacity:0,y:30,scale:.95},{opacity:1,y:0,scale:1,duration:.5,delay:i*.05,ease:'power3.out'});
    }else{
      gsap.to(card,{opacity:0,scale:.95,duration:.25,onComplete:()=>{card.style.display='none'}});
    }
  });
}
