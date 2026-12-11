'use strict';
let language='es';try{language=localStorage.getItem('solnu-language')==='en'?'en':'es'}catch{}
const english={
 'Copiar mail':'Copy email',
 '[lo concreto]':'[the concrete]', '[lo sensible]':'[the expressive]', '[contacto]':'[contact]',
 '[historias ig]':'[ig stories]', '[portadas web]':'[web banners]',
 'al ritmo del cóctel — recetario':'al ritmo del cóctel — recipe book',
 'trabaja en diseño, comunicación y marketing, desarrollando proyectos de identidad visual, diseño editorial y contenido digital. Su práctica también incluye fotografía, animación y producción audiovisual, con interés en llevar las ideas desde el concepto hasta su realización.':'works in design, communication and marketing, developing visual identity, editorial design and digital content projects. Her practice also spans photography, animation and audiovisual production, with an interest in taking ideas from concept to completion.',
 'Ver video ↗':'Watch video ↗','[cerrar ×]':'[close ×]',
 'Volver al inicio':'Back to home','Ver proyecto':'View project','Fotografía de estudio':'Studio photography','Fotografía de viajes':'Travel photography',
 'Imagen ampliada':'Enlarged image','Cerrar imagen':'Close image','Imagen anterior':'Previous image','Imagen siguiente':'Next image',
 'Portfolio de Sol Nuñez Irigoyen':'Sol Nuñez Irigoyen’s portfolio','Activar sonidos de interacción':'Enable interaction sounds','Silenciar sonidos de interacción':'Mute interaction sounds',
 '[sonido: off]':'[sound: off]','[sonido: on]':'[sound: on]','[sonido no disponible]':'[sound unavailable]',
 'Inicio':'Home'
};
const originals=new WeakMap();
function applyLanguage(){
 document.documentElement.lang=language;
 document.querySelectorAll('.node.text,.video-label,#close,#sound-toggle').forEach(el=>{
  let source=originals.get(el);
  // Sound labels are updated independently by the audio control.
  if(el.id==='sound-toggle'){source=el.textContent;for(const[es,en]of Object.entries(english))if(source===en)source=es}
  else if(source===undefined){source=el.textContent;originals.set(el,source)}
  el.textContent=language==='en'?(english[source]||source):source;
 });
 document.querySelectorAll('[aria-label]').forEach(el=>{
  if(el.id==='language-toggle')return;
  let source=el.dataset.esLabel;
  if(!source||el.id==='sound-toggle'){source=el.getAttribute('aria-label');for(const[es,en]of Object.entries(english))if(source===en)source=es;el.dataset.esLabel=source}
  el.setAttribute('aria-label',language==='en'?(english[source]||(source.startsWith('Ampliar ')?'Enlarge '+source.slice(8):source)):source);
 });
 const toggle=document.querySelector('#language-toggle');toggle.textContent=language==='es'?'[ES / en]':'[es / EN]';toggle.setAttribute('aria-label',language==='es'?'Switch to English':'Cambiar a español');
 const description=document.querySelector('meta[name="description"]');description.content=language==='es'?'Portfolio de Sol Nuñez Irigoyen: diseño, comunicación, fotografía y audiovisual.':'Sol Nuñez Irigoyen’s portfolio: design, communication, photography and audiovisual work.';
}
document.querySelector('#language-toggle').addEventListener('click',()=>{language=language==='es'?'en':'es';try{localStorage.setItem('solnu-language',language)}catch{}applyLanguage()});
