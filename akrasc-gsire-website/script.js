
(() => {
 const header=document.querySelector('.site-header');
 const toggle=document.querySelector('.menu-toggle');
 const links=document.querySelector('.nav-links');
 const onScroll=()=>header?.classList.toggle('scrolled',window.scrollY>24);
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
 toggle?.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
 links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰'}));
 const revealEls=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});revealEls.forEach(el=>io.observe(el))}else revealEls.forEach(el=>el.classList.add('visible'));
 document.querySelectorAll('[data-countdown]').forEach(node=>{
  const target=new Date(node.dataset.countdown).getTime();
  const parts=['days','hours','minutes','seconds'];
  const render=()=>{
   const now=Date.now(),diff=target-now;
   if(diff<=0){node.innerHTML='<div class="countdown-message">'+(diff> -86400000?'The event is here!':'Thank you for being part of the event.')+'</div>';return}
   const values=[Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];
   node.innerHTML=values.map((v,i)=>`<div class="time-unit"><strong>${String(v).padStart(2,'0')}</strong><span>${parts[i].toUpperCase()}</span></div>`).join('');
  };render();const timer=setInterval(()=>{render();if(Date.now()>=target)clearInterval(timer)},1000);
 });
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 document.querySelectorAll('[data-back-top]').forEach(el=>el.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'})));
})();
