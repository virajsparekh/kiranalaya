// ==================== TESTIMONIALS ====================
const testimonials=[
  {quote:"The quality and consistency of products from Kiranalaya is unmatched. They have been our most reliable supplier for over three years.",author:"Ahmad Al-Rashid",role:"Procurement Director — Gulf Foods Trading, UAE"},
  {quote:"Working with Kiranalaya has transformed our supply chain. Their attention to documentation and compliance makes international trade seamless.",author:"Elena Vogt",role:"Import Manager — EuroSpice GmbH, Germany"},
  {quote:"From the first inquiry to final delivery, the professionalism and dedication of the Kiranalaya team is truly world-class.",author:"James Okafor",role:"CEO — Pan-African Trade Solutions, Nigeria"}
];
let currentT=0;
function showTestimonial(i){
  if(i===currentT)return;currentT=i;
  document.querySelectorAll('.t-dot').forEach((d,idx)=>d.classList.toggle('active',idx===i));
  const card=document.getElementById('testimonialCard');
  gsap.to(card,{opacity:0,duration:.3,ease:'power2.in',onComplete:()=>{
    document.getElementById('tQuote').textContent=testimonials[i].quote;
    document.getElementById('tAuthor').textContent=testimonials[i].author;
    document.getElementById('tRole').textContent=testimonials[i].role;
    gsap.to(card,{opacity:1,duration:.5,ease:'power3.out'});
  }});
}
setInterval(()=>{showTestimonial((currentT+1)%testimonials.length)},6000);
