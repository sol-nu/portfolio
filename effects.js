'use strict';
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)');
let soundEnabled=false,audioContext=null,lastSound=0,observedScene=null;
const soundToggle=document.querySelector('#sound-toggle');
async function enableAudio(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;try{if(!audioContext)audioContext=new C();await audioContext.resume();return audioContext.state==='running'}catch{return false}}
function playTick(kind='click'){
 if(!soundEnabled||!audioContext||audioContext.state!=='running')return;
 const now=audioContext.currentTime;if(now-lastSound<.075)return;lastSound=now;
 const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();
 oscillator.type='sine';const hover=kind==='hover';oscillator.frequency.setValueAtTime(hover?740:520,now);oscillator.frequency.exponentialRampToValueAtTime(hover?500:250,now+.045);
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(hover?.03:.065,now+.004);gain.gain.exponentialRampToValueAtTime(.0001,now+.065);
 oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start(now);oscillator.stop(now+.07);
 oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()};
}
soundToggle.addEventListener('click',async()=>{
 const enabled=!soundEnabled;if(enabled&&!await enableAudio()){soundToggle.textContent='[sonido no disponible]';applyLanguage();return}
 soundEnabled=enabled;soundToggle.textContent=enabled?'[sonido: on]':'[sonido: off]';soundToggle.setAttribute('aria-pressed',String(enabled));soundToggle.setAttribute('aria-label',enabled?'Silenciar sonidos de interacción':'Activar sonidos de interacción');applyLanguage();if(enabled)playTick();
});
document.addEventListener('click',e=>{if(e.target.closest('a,button')&&!e.target.closest('#sound-toggle'))playTick()});
document.addEventListener('pointerover',e=>{if(!finePointer.matches)return;const control=e.target.closest('a,button');if(control&&!control.contains(e.relatedTarget))playTick('hover')});
function animatePhoto(image){if(!motionPreference.matches&&typeof image.animate==='function')image.animate([{opacity:.2},{opacity:1}],{duration:180,easing:'ease-out'})}
function setupScene(canvas,page){
 document.body.classList.toggle('dark-scene',page==='info');if(observedScene)observedScene.disconnect();
 if(motionPreference.matches)return;
 if(typeof canvas.animate==='function')canvas.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out'});
 const images=[...canvas.querySelectorAll('.gallery .image')];
 if('IntersectionObserver'in window){observedScene=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const image=entry.target;image.classList.add('in-view');observedScene.unobserve(image)}},{threshold:.08});images.forEach((image,i)=>{image.style.setProperty('--reveal-delay',Math.min(i%5*35,140)+'ms');image.classList.add('reveal-image');observedScene.observe(image)})}
 const face=canvas.querySelector('.face:not(.fixed-image)');if(face){face.classList.add('face-alive');if(finePointer.matches){canvas.addEventListener('pointermove',e=>{const rect=face.getBoundingClientRect();const delta=Math.max(-1,Math.min(1,(e.clientX-(rect.left+rect.width/2))/(window.innerWidth/2)));face.style.rotate=(delta*5)+'deg'});canvas.addEventListener('pointerleave',()=>{face.style.rotate='0deg'})}}
}
