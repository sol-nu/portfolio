'use strict';
const contactEmail='snunez1512@gmail.com';
let copyNoticeTimer;
async function copyContact(){
 let copied=false;
 try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(contactEmail);copied=true}}catch{}
 if(!copied){
  const field=document.createElement('textarea');field.value=contactEmail;field.readOnly=true;field.style.cssText='position:fixed;left:-9999px;top:0;font-size:16px';document.body.append(field);
  const previous=document.activeElement;
  try{field.select();field.setSelectionRange(0,contactEmail.length);copied=document.execCommand('copy')===true}catch{}
  field.remove();if(previous&&previous.focus)previous.focus({preventScroll:true});
 }
 const notice=document.querySelector('#copy-status');clearTimeout(copyNoticeTimer);notice.textContent=copied?'mail copied':contactEmail;notice.hidden=false;
 if(copied)copyNoticeTimer=setTimeout(()=>{notice.hidden=true},2800);
}
