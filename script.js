const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const band=$('#band');band.innerHTML+=band.innerHTML;
const say=$('#say');
if(!calm)say.innerHTML=say.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ');
const words=[...say.querySelectorAll('span')];
const onScroll=()=>{
const max=document.documentElement.scrollHeight-innerHeight;
$('header').classList.toggle('s',scrollY>10);
$('#bar').style.transform=`scaleX(${max>0?scrollY/max:0})`;
const r=say.getBoundingClientRect(),p=(innerHeight*.9-r.top)/(r.height+innerHeight*.2);
words.forEach((w,i)=>w.style.opacity=i<p*words.length?1:.16);
};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
if(!calm){
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')$('.mark').style.transform=`translate(${(e.clientX/innerWidth-.5)*24}px,${(e.clientY/innerHeight-.5)*24}px)`});
if(window.Lenis){
const lenis=new Lenis({lerp:.09});
const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lenis.scrollTo(a.getAttribute('href'),{offset:-76})}));
}
}
if('IntersectionObserver' in window){
document.documentElement.classList.add('js');
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>o.observe(el));
}
