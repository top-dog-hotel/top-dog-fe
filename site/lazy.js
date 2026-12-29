// Фоновые картинки грузятся, когда до них почти долистали. Вид страницы не меняется.
// Сборка заменяет в стилях url(...) на переменную --bg-N с прозрачной меткой 900NNpx;
// здесь метка находится в реально действующем стиле элемента и заменяется на картинку.
(() => {
'use strict';
const files=window.TopDogBackgrounds||[],page=document.documentElement,base=new URL(page.dataset.root||'',location.href);
const waiting=new Set(files.keys());
function load(n){if(waiting.delete(n))page.style.setProperty('--bg-'+n,'url("'+new URL(files[n],base).href+'")')}
const loadAll=()=>[...waiting].forEach(load);
if(!('IntersectionObserver'in window)){loadAll();return}
try{
 const hosts=new Set();
 (function walk(rules){for(const rule of rules){
  if(rule.selectorText&&/var\(--bg-\d+\)/.test(rule.cssText))for(const s of rule.selectorText.split(/,(?![^(]*\))/))hosts.add(s.replace(/::?(before|after)\s*$/,'').trim()||'*');
  if(rule.cssRules?.length)walk(rule.cssRules);
 }})([...document.styleSheets].find(s=>/styles\.css/.test(s.href||'')).cssRules);
 const selector=[...hosts].join(',');
 let observer,near=new Set(),seen=new WeakSet(),timer;
 function check(el){
  for(const pseudo of [null,'::before','::after'])
   for(const [,n] of getComputedStyle(el,pseudo).backgroundImage.matchAll(/\b900(\d\d)px/g))load(+n);
 }
 function scan(){
  timer=0;if(!waiting.size)return;
  document.querySelectorAll(selector).forEach(el=>{if(!seen.has(el)){seen.add(el);observer.observe(el)}});
  near.forEach(el=>el.isConnected?check(el):near.delete(el));
 }
 const later=()=>{if(!timer&&waiting.size)timer=setTimeout(scan,80)};
 function watch(margin){
  observer?.disconnect();seen=new WeakSet();near=new Set();
  observer=new IntersectionObserver(list=>{for(const e of list){if(e.isIntersecting){near.add(e.target);check(e.target)}else near.delete(e.target)}},{rootMargin:margin});
  scan();
 }
 watch('0px');
 // Сначала первый экран, потом запас на экран вниз.
 const ahead=()=>watch('50% 0px 100% 0px');
 if(document.readyState==='complete')ahead();else addEventListener('load',ahead,{once:true});
 new MutationObserver(later).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','open','data-suite','data-subject','data-room-view']});
 addEventListener('resize',later,{passive:true});
}catch(error){console.error(error);loadAll()}
})();
