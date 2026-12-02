
document.addEventListener('DOMContentLoaded',()=>{
  const path=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.bottom-nav a').forEach(a=>{if(a.getAttribute('href')===path){a.setAttribute('aria-current','page')}});
  const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.primary-nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu'}))}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=`${(i%3)*75}ms`;observer.observe(el)});
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
  const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`};addEventListener('scroll',updateProgress,{passive:true});updateProgress();
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.service-card,.process-card,.package,.rate-card,.work-card,.demo-card,.audience-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--pointer-x',`${(x+.5)*100}%`);card.style.setProperty('--pointer-y',`${(y+.5)*100}%`);card.style.transform=`perspective(1100px) rotateX(${-y*2.3}deg) rotateY(${x*2.8}deg) translateY(-3px)`});card.addEventListener('pointerleave',()=>{card.style.removeProperty('transform');card.style.removeProperty('--pointer-x');card.style.removeProperty('--pointer-y')})})}
  const parallaxItems=[...document.querySelectorAll('[data-parallax]')];
  if(parallaxItems.length && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    let ticking=false;
    const paintParallax=()=>{parallaxItems.forEach(el=>{const r=el.getBoundingClientRect();const offset=(r.top-innerHeight/2)*-.10;el.style.setProperty('--parallax-y',`${Math.max(-65,Math.min(65,offset))}px`)});ticking=false};
    addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(paintParallax);ticking=true}},{passive:true});paintParallax();
  }
  const form=document.querySelector('#contactForm');
  if(form){
    const params=new URLSearchParams(location.search),requested=params.get('service');
    if(requested){const select=form.querySelector('[name="service"]');if(select){const option=[...select.options].find(o=>o.text.toLowerCase().includes(requested.toLowerCase()));if(option)select.value=option.value}}
    form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const message=`Hello Zapify Designs, I would like to make an enquiry.\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\nProject details: ${d.get('message')}`;window.open(`https://wa.me/27743899657?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer')});
  }
});
