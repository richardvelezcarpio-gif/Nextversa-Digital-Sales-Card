const stage=document.querySelector('.stage'),cinema=document.querySelector('.cinema'),scenes=[...document.querySelectorAll('.scene')],buttons=[...document.querySelectorAll('.timeline button')],play=document.querySelector('#play'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let index=-1,paused=reduce,scrollQueued=false;
function change(n){n=Math.max(0,Math.min(scenes.length-1,n));if(n===index)return;index=n;stage.dataset.scene=index;scenes.forEach((scene,i)=>{scene.classList.toggle('active',i===index);scene.inert=i!==index});buttons.forEach((button,i)=>{button.classList.toggle('selected',i===index);button.classList.toggle('complete',i<index);button.setAttribute('aria-current',i===index?'step':'false')});}
function scrollMetrics(){const top=cinema.getBoundingClientRect().top+scrollY,range=Math.max(1,cinema.offsetHeight-stage.offsetHeight);return {top,range,step:range/scenes.length};}
function syncScroll(){const {top,step}=scrollMetrics();const position=Math.max(0,(scrollY-top)/step);change(Math.floor(position));const progress=Math.max(0,Math.min(1,position-index));stage.style.setProperty('--scene-progress',String(progress));}
function requestSync(){if(scrollQueued)return;scrollQueued=true;requestAnimationFrame(()=>{syncScroll();scrollQueued=false})}
buttons.forEach((button,i)=>button.addEventListener('click',()=>{const {top,step}=scrollMetrics();scrollTo({top:top+step*(i===0?0:i+.05),behavior:reduce?'instant':'smooth'})}));
function updatePause(){document.body.classList.toggle('paused',paused);play.textContent=paused?'Reanudar':'Pausar';play.setAttribute('aria-label',paused?'Reanudar movimiento':'Pausar movimiento')}
play.addEventListener('click',()=>{paused=!paused;updatePause()});updatePause();syncScroll();addEventListener('scroll',requestSync,{passive:true});addEventListener('resize',requestSync);addEventListener('pageshow',requestSync);
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.15});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
const canvas=document.querySelector('#stars'),ctx=canvas.getContext('2d');let width,height,particles=[];
function resize(){width=innerWidth;height=innerHeight;const ratio=Math.min(devicePixelRatio,2);canvas.width=width*ratio;canvas.height=height*ratio;canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(ratio,0,0,ratio,0,0);particles=Array.from({length:65},()=>({x:Math.random()*width,y:Math.random()*height,r:Math.random()*1.7+.3,s:Math.random()*.32+.12}))}resize();addEventListener('resize',resize);
function draw(t){ctx.clearRect(0,0,width,height);particles.forEach((p,i)=>{if(!paused&&!document.hidden){p.y-=p.s;if(p.y<0)p.y=height}ctx.globalAlpha=.25+(Math.sin(t/1100+i)+1)*.25;ctx.fillStyle=i%3?'#8ebdff':'#cd9aff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});if(!reduce)requestAnimationFrame(draw)}draw(0);
document.querySelector('#share').addEventListener('click',async()=>{try{if(navigator.share)await navigator.share({title:'Richard Vélez | NextVersa',url:location.href});else{await navigator.clipboard.writeText(location.href);notify('Enlace copiado')}}catch(e){if(e.name!=='AbortError')notify('Copia el enlace desde tu navegador')}});function notify(message){const t=document.querySelector('#toast');t.textContent=message;t.hidden=false;setTimeout(()=>t.hidden=true,3000)}

document.querySelector('#save-card').addEventListener('click', () => {
  const { userAgent, platform, maxTouchPoints } = navigator;
  const isAppleMobile = /iPhone|iPad|iPod/i.test(userAgent)
    || (platform === 'MacIntel' && maxTouchPoints > 1);
  let message = 'Presiona ⌘D en Mac o Ctrl+D en Windows para guardar en favoritos';
  if (isAppleMobile) {
    message = 'Abre esta página en Safari, pulsa Compartir y selecciona Añadir a pantalla de inicio';
  } else if (/Android/i.test(userAgent)) {
    message = 'Abre el menú de Chrome y selecciona Añadir a pantalla de inicio';
  }
  document.querySelector('#save-card-help').textContent = message;
});
