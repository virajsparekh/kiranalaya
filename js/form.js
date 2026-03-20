// ==================== FORM ====================
function handleSubmit(e){
  e.preventDefault();
  const btn=e.target.querySelector('.form-submit');
  gsap.to(btn,{scale:.95,duration:.1,yoyo:true,repeat:1,onComplete:()=>{
    btn.textContent='Inquiry Sent ✓';btn.style.background='#2d5016';
    setTimeout(()=>{btn.textContent='Send Inquiry →';btn.style.background='';e.target.reset()},3000);
  }});
}
