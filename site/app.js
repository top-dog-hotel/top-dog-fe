(() => {
'use strict';
  const services = [
    {id:'training',name:'Дрессировка',short:'Понимать друг друга. Дома и в городе.',description:'От первых навыков щенка до коррекции поведения. Начнём с вашей задачи и подберём направление работы с кинологом.',points:['Воспитание щенков и социализация','Общий курс послушания и городская подготовка','Коррекция поведения и специализированные направления'],note:'Формат занятий и программу согласуем после знакомства с вашей ситуацией.',cta:'Обсудить занятия',placeholder:'Возраст собаки и что хотите изменить или освоить'},
    {id:'hotel',name:'Гостиница',short:'Место для собаки, пока вы в отъезде.',description:'Краткосрочное и длительное проживание в Top Dog. Расскажите о собаке и планах поездки — подберём вариант размещения.',points:['Три категории: Standard, Comfort и VIP','Обсуждение питания, привычек и особенностей ухода','Согласование дат, условий и необходимых документов'],note:'Бронирование согласуем с вами лично.',cta:'Обсудить проживание',placeholder:'Порода, возраст и важные особенности собаки'},
    {id:'daycare',name:'Детский сад',short:'Дневной уход, пока вы заняты.',description:'Дневное пребывание собаки в Top Dog. Обсудим ваш график и то, какой уход нужен собаке в течение дня.',points:['Уход в дневное время','Знакомство с привычками и потребностями собаки','Согласование графика посещений'],note:'Режим, условия приёма и подходящий формат уточняются индивидуально.',cta:'Подобрать дневной уход',placeholder:'Какая у вас собака и в какие дни нужен уход?'},
    {id:'grooming',name:'Груминг',short:'Купание и гигиенический уход.',description:'Уход за собакой с учётом её особенностей. Расскажите о породе, шерсти и о том, какая процедура нужна.',points:['Купание','Гигиенический уход','Согласование объёма процедур перед визитом'],note:'Уточним возможность нужной процедуры, стоимость и время записи.',cta:'Обсудить уход',placeholder:'Порода, размер собаки и желаемый уход'},
    {id:'education',name:'Учебный центр',short:'Для людей, которым интересна кинология.',description:'Обучающее направление Top Dog для людей, которые хотят больше знать о работе с собаками.',points:['Уточните интересующую тему и ваш опыт','Узнайте о программе и формате обучения','Обсудите условия участия с командой'],note:'Актуальные программы и даты уточняйте у команды учебного центра.',cta:'Узнать об обучении',placeholder:'Что хотите изучать и есть ли опыт работы с собаками?'},
    {id:'events',name:'Организация мероприятий',short:'Собираться вместе. На территории Top Dog.',description:'Обсудим вашу идею мероприятия и возможность проведения на территории Top Dog.',points:['Расскажите о событии и желаемом формате','Укажите дату и примерное число участников','Вместе обсудим площадку и организационные детали'],note:'Доступность территории, условия и состав услуг согласуются отдельно.',cta:'Обсудить мероприятие',placeholder:'Какое событие планируете, когда и на сколько человек?'},
    {id:'extras',name:'Дополнительные услуги',short:'Документы, профилактические процедуры, перевозка, помощь в уходе.',description:'Помощь с сопутствующими задачами владельца. Расскажите, что нужно организовать, и мы уточним возможный формат.',points:['Микрочипирование и ветеринарные документы','Вакцинация и обработки от паразитов','Перевозка и подготовка к поездке'],note:'Состав услуги, процедуры и документы согласуем под вашу задачу.',cta:'Обсудить задачу',placeholder:'Какая помощь нужна? Если речь о поездке — куда и когда?'},
    {id:'charity',name:'Благотворительность',short:'Забота, которой можно поделиться.',description:'Хотите помочь собакам или предложить сотрудничество? Расскажите команде Top Dog о вашей идее.',points:['Предложить помощь или совместную инициативу','Обсудить возможный формат участия','Уточнить организационные детали напрямую'],note:'Возможности участия обсудим лично с командой.',cta:'Обсудить участие',placeholder:'Расскажите, как хотели бы помочь или что предлагаете'}
  ];
  const visuals={training:'service-training.webp',hotel:'service-hotel.webp',daycare:'service-daycare.webp',extras:'service-extras-passport.webp',grooming:'service-grooming.webp',events:'service-events.webp',education:'service-education.webp',charity:'service-charity-real-v2.webp'};
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const meta=document.documentElement.dataset, standalone=meta.single==='1', root=meta.root;
const params=new URLSearchParams(location.search), routes=['','training','hotel','grooming','daycare','gallery','account'];
const current=standalone?params.get('page'):meta.route, page=routes.includes(current)?current:'';
const {t,setLanguage,apply}=TopDogI18n;
const image=file=>file.startsWith('blob:')?file:(window.embedded?.[file]||root+'assets/'+file);
const roomFiles=['room-standard.webp','room-comfort-approved.webp','room-vip-v2.webp'];
const arrow='<svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>';
const requestedRoom=['Standard','Comfort','VIP','Home'].indexOf(params.get('room'));
let lang=meta.langPath||TopDogI18n.language, data, room=requestedRoom>=0?requestedRoom:2, filter='', photoList=[], photoIndex=0;
// Only the standalone document needs to mount the hotel partial at runtime.
const hotelTemplate=$('#room-template');
if(hotelTemplate){
 if(page==='hotel')hotelTemplate.replaceWith(hotelTemplate.content);
 else hotelTemplate.remove();
}
function url(path,l=lang){
 if(standalone)return '?lang='+l+'&page='+path;
 return root+l+'/'+(path?path+'/':'');
}
function dialog(id){
 all('dialog[open]').forEach(d=>d.close());
 const d=$(id);d.showModal();d.scrollTop=0;
}
function press(sel,item){all(sel).forEach(el=>el.setAttribute('aria-pressed',String(el===item)))}
function route(){
 const sub=data.pages[page],main=!page;
 meta.route=page;
 document.body.classList.toggle('inner',!main);
 $('#home-top').hidden=$('#home-bottom').hidden=!main;
 $('#page-top').hidden=!sub;
 $('#photos').hidden=!main&&!['gallery','hotel','daycare'].includes(page);
 $('#account').hidden=page!=='account';
 $('#contact').hidden=page==='account';
 $('#filters').hidden=page!=='gallery';
 $('#photos a').hidden=page==='gallery';
 $('#inside').hidden=!sub;
 document.title=sub?.title||((page?t(page==='account'?'Кабинет':'Галерея')+' · Top Dog':t('Top Dog — всё для жизни с собакой')));
 $('meta[name=description]').content=window.TopDogMeta?.[lang]?.[page]?.description||sub?.lead||(page?document.title:t('Top Dog — дрессировка, гостиница, детский сад, груминг и другие направления. Выберите услугу и обсудите её с нашей командой.'));
 if(sub){
  const illustrated=page==='training'||page==='daycare';
  const [src,alt]=illustrated?sceneFor(walk.find(item=>item.id===page)):[visuals[page],sub.alt];
  $('#page-top').innerHTML=`<div class="wrap split"><div><a class="eyebrow" data-page="">${t('Главная')}</a><h1>${sub.name}</h1><h3>${sub.header}</h3><p>${sub.lead}</p><strong>${sub.rate}</strong><button class="gold" data-contact="${page}">${t(services.find(s=>s.id===page).cta)}</button></div><img src="${image(src)}" alt="${alt.replaceAll('"','&quot;')}"></div>`;
  $('#inside').innerHTML=sub.body;
  if(page==='daycare'){
   const view=yardScene();
   view.classList.add('service-landscape');
   $('#inside .section-head').after(view);
  }else if(page==='grooming'){
   const frame=document.createElement('div'),view=new Image(1536,1024);
   frame.className='service-landscape waterfall';
   view.alt=t('Иллюстрация прогулки у горного водопада');
   view.loading='lazy';
   view.src=image('walk/falls.webp');
   frame.append(view);
   $('#inside .section-head').after(frame);
   addCascade(view);
  }
 }
 if(page==='account')account();
 all('a[data-page]').forEach(a=>a.href=url(a.dataset.page));
 if(page)all('header nav a,#menu nav a,.login,footer a').forEach(a=>{
  if(['#directions','#hotel','#approach','#club','#contact'].includes(a.hash)){
   if(a.hash==='#hotel')a.href=url('hotel');
   else if(a.hash==='#contact'&&page!=='account')a.href='#contact';
   else a.href=url('')+a.hash;
  }
 });
}
function render(){
 setLanguage(lang);data=TopDogContent[lang];
 press('[data-lang]',$('[data-lang="'+lang+'"]'));
 $('.contact-address').textContent=data.address;
 if(!page)showServices();
 $('#service-select').innerHTML='<option value="general">'+t('Помогите выбрать услугу')+'</option>'+[...walk,...services.slice(4)].map((s,i)=>`<option value="${s.id}">${(data.pages[s.id]||data.extra[i-4]).name}</option>`).join('');
 if(page==='hotel')$('.rooms').innerHTML=data.rooms.map(([name,desc,price],i)=>`<button data-room="${i}" aria-controls="included"><strong>${name}</strong><span>${desc}</span><b>${price}</b></button>`).join('');
 route();pageCopy();selectRoom(room);gallery();filmstrip();fastLinks();followWalk();
 if(!page)connectBanks();
}
function saveRoom(){
 if(page!=='hotel'||location.protocol==='file:')return;
 const next=new URL(location.href);
 next.searchParams.set('room',data.rooms[room][0]);
 history.replaceState(history.state,'',next);
}
function selectRoom(i){
 if(!data.rooms[i])return;
 room=i;
 const [name,description,price]=data.rooms[i];
 $('#room-select').value=name;
 if(page==='hotel'){
  $('#hotel .request .gold').textContent=data.pages.hotel.reserve[i];
  press('[data-room]',$('[data-room="'+i+'"]'));
  $('#room-view').hidden=i===3;$('.home-art').hidden=i!==3;
  if(i<3)$('#room-view .caption').textContent=name+' · Top Dog';
  suite(i);
  $('#included').innerHTML=`<h3>${name} <small>${price}</small></h3><p class="room-description">${description}</p><ul>${data.pages.hotel.conditions[i].map(v=>'<li>'+v+'</li>').join('')}</ul>`;
  $('#hotel').dataset.roomView=i;
 }else if(!page){
  press('[data-stay]',$('[data-stay="'+i+'"]'));
  const stop=$('#walk-hotel'),img=stop.querySelector('.location');
  $('#rate-detail').textContent=description;
  $('[data-walk-reserve] span').textContent=data.pages.hotel.reserve[i];
  stop.dataset.suite=String(i);
  const [file,alt]=roomScene();
  if(img.classList.contains('trial'))img.dataset.base=image(file);
  else if(img.getAttribute('src')!==image(file)){
   const next=image(file);
   img.src=next;
   if(!reduced.matches)img.decode().then(()=>{
    if(img.getAttribute('src')!==next||img.matches('.trial'))return;
    img.getAnimations().forEach(anim=>anim.cancel());
    img.animate([{filter:'brightness(.75)'},{filter:getComputedStyle(img).filter}],{duration:320,easing:'ease-out'});
   }).catch(()=>{});
  }
  img.alt=alt;
  const stayLink=url('hotel')+(standalone?'&':'?')+'room='+encodeURIComponent(name);
  all('#walk-hotel a').forEach(a=>a.href=stayLink);
 }
}
function galleryItems(){
 const records=data.shots.map(([cat,file,label])=>[cat,'gallery/'+file,label]);
 if(!page)return data.galleryStrip.map(f=>records.find(x=>x[1]==='gallery/'+f));
 // Keep documentary originals in the gallery, separate from the walk illustrations.
 for(const entry of walk.filter(w=>w.real)){
  records.push([entry.id==='hotel'?'home':entry.id,'walk/'+entry.file+'.webp',t(entry.name)]);
 }
 const category=page==='gallery'?filter:page;
 return records.filter(([cat])=>!category||cat===category);
}
function gallery(){
 if($('#photos').hidden)return;
 const pics=galleryItems();
 press('[data-filter]',$('[data-filter="'+filter+'"]'));
 $('.photos').innerHTML=(page&&page!=='gallery'?pics.slice(0,3):pics).map(([,file,alt],i)=>`<button data-pic="${file.split('/').pop()}" data-slot="${i}" aria-haspopup="dialog"><img src="${image(file)}" alt="${alt.replaceAll('"','&quot;')}" loading="lazy"></button>`).join('');
}
// The frame and caption stay in place when adjacent photographs change shape.
function photo(step=0){
 photoIndex=(photoIndex+step+photoList.length)%photoList.length;
 const [file,alt]=photoList[photoIndex];
 const frame=$('#photo-dialog'),img=$('#photo-large'),title=$('#photo-title');
 const multi=photoList.length>1;
 $('#prev').hidden=$('#next').hidden=!multi;
 const yard=/^gallery\/dc-(6618|6619|6620)\.webp$/.test(file);
 $('.photo-window').classList.toggle('yard-detail',file==='gallery/dc-6618.webp');
 frame.classList.toggle('yard-source',yard);
 img.loading='eager';img.alt=alt;
 const src=image(file);
 img.src=src;
 frame.style.setProperty('--ambient','url('+JSON.stringify(img.src)+')');
 const pos=String(photoIndex+1).padStart(2,'0');
 title.textContent=alt;
 if(multi){
  const count=document.createElement('small');
  count.textContent=pos+' / '+String(photoList.length).padStart(2,'0');
  title.prepend(count);
 }
 if(!frame.open)dialog('#photo-dialog');
 if(step&&!reduced.matches){
  img.getAnimations().forEach(anim=>anim.cancel());
  img.animate([{opacity:.55},{opacity:1}],{duration:260,easing:'ease-out'});
 }
 // Warm the two neighbours only while the gallery is open.
 if(multi)for(const n of new Set([1,photoList.length-1])){
  const nearby=new Image();
  nearby.fetchPriority='low';
  nearby.src=image(photoList[(photoIndex+n)%photoList.length][0]);
 }
}
function details(id){
 const i=services.findIndex(s=>s.id===id),s=data.extra[i-4];
 $('#detail-dialog').dataset.service=id;
 $('#detail-image').src=image(visuals[id]);$('#detail-image').alt=t(s.name);
 $('#detail-number').textContent=t('НАПРАВЛЕНИЕ 0'+(i+1)+' / 08');
 $('#detail-title').textContent=t(s.name);$('#detail-description').textContent=s.desc;
 $('#detail-points').hidden=$('#detail-note').hidden=true;$('#detail-cta').textContent=s.action;
 $('#detail-cta').dataset.contact=id;dialog('#detail-dialog');
}
const service=$('#service-select'),arrival=$('#date-from'),departure=$('#date-to'),phone=$('#callback-phone');
function today(){const n=new Date();return new Date(+n-n.getTimezoneOffset()*60000).toISOString().slice(0,10)}
// Use the exact room selected in the estimator, independently of the tour.
const inquiry=$('#contact-dialog'),inquiryWide=matchMedia('(min-width:930px) and (min-height:620px)');
// Keep related fields together and the quote next to the action at every width.
const stayOptions=document.createElement('div'),category=document.createElement('div');
stayOptions.className='stay-options';
category.append($('label[for=room-select]'),$('#room-select'));
stayOptions.append(category,$('#estimate'));
$('#stay-fields').append(stayOptions);
$('#request-note').after($('#total'));
const scene=document.createElement('div');
scene.setAttribute('aria-hidden','true');scene.className='inquiry-scene';
scene.innerHTML='<img alt=""><div><strong></strong><span></span></div>';
inquiry.prepend(scene);
function showSelection(){
 if(!inquiryWide.matches)return;
 const hotel=service.value==='hotel';
 const idx=hotel?data.rooms.findIndex(r=>r[0]===$('#room-select').value):-1;
 const display=idx>=0?data.rooms[idx]:null;
 const file=display?(roomFiles[idx]||'walk/rest.webp'):({
  daycare:'walk/play.webp',training:'walk/field.webp',grooming:'walk/falls.webp'
 }[service.value]||'walk/night.webp');
 const picture=scene.querySelector('img');
 scene.querySelector('strong').textContent=display?display[0]:service.selectedOptions[0].textContent;
 scene.querySelector('span').textContent=display?display[2]:'';
 const src=image(file);
 if(picture.getAttribute('src')===src)return;
 scene.dataset.subject=display?'room':service.value;
 picture.src=src;
 scene.style.setProperty('--room-light','url('+JSON.stringify(picture.src)+')');
 if(!reduced.matches&&inquiry.open)picture.decode().then(()=>{
  if(picture.getAttribute('src')!==src)return;
  picture.getAnimations().forEach(a=>a.cancel());
  picture.animate([{opacity:.45},{opacity:1}],{duration:320,easing:'ease-out'});
 }).catch(()=>{});
}
inquiryWide.addEventListener('change',()=>{if(inquiry.open)showSelection()});
$('#room-select').addEventListener('change',showSelection);
function sync(){
 showSelection();
 const hotel=service.value==='hotel';$('#stay-fields').hidden=!hotel;
 arrival.disabled=departure.disabled=$('#room-select').disabled=!hotel;
 arrival.required=departure.required=false;
 $('#request-note').placeholder=data.form.notePlaceholder;
 total();
 arrival.min=today();departure.min=arrival.value&&arrival.value>=today()?new Date(+new Date(arrival.value)+86400000).toISOString().slice(0,10):today();
 $('#form-error').hidden=true;
}
function contact(id){
 $('#contact-form').reset();service.value=id;$('#room-select').value=id==='hotel'?data.rooms[room][0]:'any';
 sync();dialog('#contact-dialog');
 inquiry.querySelector('.dialog-inner').scrollTop=0;
}
function invalid(e,field,label,message){
 e.preventDefault();label.hidden=false;label.textContent=t(message);
 field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby',label.id);field.focus();
}
// Open WhatsApp with %20 spaces; if the pop-up is blocked, the form submits itself as before.
function send(e,method,topic){
 window.gtag?.('event','generate_lead',{method,service:topic});
 const text=e.target.querySelector('[name=text]').value;
 const tab=window.open(e.target.action+'?text='+encodeURIComponent(text),'_blank');
 if(!tab)return;
 tab.opener=null;e.preventDefault();
}
$('#contact-form').onsubmit=e=>{
 const msg=data.form.msg;
 const message=[msg.hello,service.value==='general'?msg.help:msg.interest+service.selectedOptions[0].textContent];
 if(service.value==='hotel'){
  const start=arrival.value,end=departure.value,err=$('#form-error');
  if(start&&start<today())return invalid(e,arrival,err,'Дата заезда уже прошла.');
  if(end&&end<today())return invalid(e,departure,err,'Дата выезда должна быть позже даты заезда.');
  if(start&&end&&end<=start)return invalid(e,departure,err,'Дата выезда должна быть позже даты заезда.');
  const fmt=v=>v.split('-').reverse().join('.');
  if(start)message.push(msg.from+fmt(start));
  if(end)message.push(msg.to+fmt(end));
  if($('#room-select').value!=='any')message.push(msg.room+$('#room-select').value);
  if($('#transfer').value!=='0')message.push(t('Трансфер по Еревану')+' · '+$('#transfer').selectedOptions[0].textContent);
 }
 const note=$('#request-note').value.trim();if(note)message.push('',note);
 $('#message-text').value=message.join('\n');
 send(e,'whatsapp_form',service.value);
};
$('#callback-form').onsubmit=e=>{
 const number=phone.value.trim(),time=$('#callback-time').value.trim(),msg=data.form.msg;
 if(!/^\+?[\d ().-]+$/.test(number)||!/^\d{7,15}$/.test(number.replace(/\D/g,'')))return invalid(e,phone,$('#phone-error'),msg.err_phone);
 $('#callback-message').value=[msg.hello,msg.callme,msg.phone+number,time?msg.time+time:''].filter(Boolean).join('\n');
 send(e,'callback','callback');
};
service.onchange=sync;arrival.onchange=sync;
for(const field of [arrival,departure,phone])field.oninput=()=>{field.removeAttribute('aria-invalid');$(field===phone?'#phone-error':'#form-error').hidden=true};
function toggleMenu(show){
 if(show)dialog('#menu');
 all('[aria-controls="menu"]').forEach(button=>button.setAttribute('aria-expanded',String(show)));
}
$('.toggle').onclick=()=>toggleMenu(true);
$('#menu').onclose=()=>toggleMenu(false);
$('#open-callback').onclick=()=>{$('#callback-form').reset();$('#phone-error').hidden=true;dialog('#callback-dialog')};

$('#prev').onclick=()=>photo(-1);$('#next').onclick=()=>photo(1);
let swipeStart;
const photoWindow=$('.photo-window');
photoWindow.addEventListener('touchstart',event=>{
 swipeStart=event.touches.length===1?event.touches[0]:null;
},{passive:true});
photoWindow.addEventListener('touchend',event=>{
 const start=swipeStart,end=event.changedTouches[0];swipeStart=null;
 if(!start||!end||event.touches.length||window.visualViewport?.scale>1.01)return;
 const dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
 if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.7))photo(dx>0?-1:1);
},{passive:true});
document.addEventListener('keydown',e=>{if($('#photo-dialog').open&&['ArrowLeft','ArrowRight'].includes(e.key))photo(e.key==='ArrowLeft'?-1:1)});
all('dialog').forEach(d=>{
 d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
 d.addEventListener('close',()=>{d.querySelector('form')?.reset();d.querySelectorAll('[aria-invalid]').forEach(i=>i.removeAttribute('aria-invalid'))});
});
document.addEventListener('click',e=>{
 const item=e.target.closest('button,a');if(!item)return;
 const a=item.dataset;
 if(item.closest('#menu'))$('#menu').close();
 if('close'in a)item.closest('dialog').close();
 if(a.lang){
  lang=a.lang;
  if(location.protocol!=='file:')history.replaceState({},'',(meta.langPath?url(page):'?lang='+lang+(standalone?'&page='+page:''))+location.hash);
  render();saveRoom();
 }
 if('recall'in a)$('#open-callback').click();
 if(a.detail)details(a.detail);
 if('quickMenu'in a)toggleMenu(true);
 if(a.contact){
  let id=a.contact;
  if(!page&&item.closest('.quick')){
   const target=all('.stop').find(element=>{
    const r=element.getBoundingClientRect(),y=innerHeight*.46;
    return r.top<=y&&r.bottom>y;
   });
   if(target)id=target.id.replace('walk-','');
  }
  contact(id);
 }
 if(a.room!==undefined){selectRoom(+a.room);saveRoom()}
 if(a.stay!==undefined)selectRoom(Number(a.stay));
 if('filter'in a){filter=a.filter;gallery()}
 if(a.pic){
  photoList=galleryItems().map(([,file,alt])=>[file,alt]);
  photoIndex=Number(a.slot);photo();
 }
});
function pageCopy(){
 const d=data,f=d.form,p=d.pages[page],home=!page;
 const section=(html,selector)=>$(selector).innerHTML=html;
 const links=[...walk.map(item=>item.id),'gallery'].map(id=>`<a href="${url(id)}">${d.pages[id]?.name||d.nav[4]}</a>`).join('');
 const contactLink=`<a href="${page==='account'?url(''):''}#contact">${d.nav[5]}</a>`;
 section(links+contactLink,'header nav');
 section(`<a href="${url('')}">${t('Главная')}</a>`+links+contactLink+`<a href="${url('account')}">Top Dog Club</a><a href="tel:+37493871010">+374 93 87 10 10</a><button class="gold" data-contact="general">${d.whatsapp}</button>`,'#menu nav');
 all('#menu nav a').find(link=>link.getAttribute('href')===url(page))?.setAttribute('aria-current','page');
 document.title=p?.title||(home?d.title:page==='gallery'?d.galleryPageTitle:'Top Dog Club · '+t('Демо'));
 if(home)$('meta[name=description]').content=window.TopDogMeta?.[lang]?.['']?.description||d.description;
 if(home){
  section(d.headline,'.copy h1');section(d.kicker,'.hero-label');section(d.intro,'.copy p');
  section(d.choose,'.actions .gold span');section(d.whatsapp,'.actions .outline');
  section(d.heading,'#directions h2');section(d.more,'#more');
  section(d.stepsTitle,'#approach h2');$('#approach .steps').outerHTML=d.steps;
  $('#why').innerHTML=d.why;
  showYard();
  $('#reviews').innerHTML=`<div><p class="eyebrow">${t('Отзывы')}</p><h2>${d.reviewTitle}</h2></div>`+d.reviews.map(([href,label],i)=>`<a href="${href}" rel="noopener noreferrer" target="_blank"><strong>${d.scores[i][0]}</strong><span>${d.scores[i][1]}</span><small>${label} ↗</small></a>`).join('');
  $('.faq').innerHTML=d.faq;
  const address=$('.faq details:nth-child(3) p');
  address.textContent=address.textContent.replace(/^.*?(?=По Еревану|Երևանում գործում|Transfer within)/,d.address+'. ');
 }else $('#why').hidden=true;
 if(p){
  section(p.name,'#page-top .eyebrow');$('#page-top .eyebrow').href=url('')+'#directions';
  section(p.subtitle,'#page-top h1');$('#page-top h3').hidden=true;
  section(p.cta,'#page-top button');
  $('#revisit').innerHTML=`<div class="wrap section"><p class="eyebrow">Top Dog</p><h2>${p.apply}</h2><p>${p.discuss}</p><div class="contact-actions"><button class="gold" data-contact="${page}">${d.whatsapp}</button><button class="outline" data-recall>${d.contactCB}</button></div><h3>${d.more}</h3><p>${p.other}</p><div class="service-grid">${walk.map(w=>w.id).filter(id=>id!==page).map(id=>serviceCard(services.findIndex(s=>s.id===id))).join('')}</div></div>`;
 }
 if(page==='hotel'){
  section(d.pages.hotel.roomtitle,'#hotel h2');section(d.hotelLead,'#hotel h2+p');
 }
 if(page==='gallery')$('[data-filter="training"]').textContent=d.pages.training.name;
 section(d.galleryName,'#photos .eyebrow');section(d.galleryTitle,'#photos h2');section(d.galleryLink,'#photos a');
 $('.gallery-intro').hidden=$('.gallery-end').hidden=page!=='gallery';
 section(d.galleryLead,'.gallery-intro');section(d.galleryCTA,'.gallery-end');
 if(page==='gallery')$('#photos h2').setAttribute('role','heading'),$('#photos h2').setAttribute('aria-level','1');
 section(d.contactTitle,'#contact h2');section(d.contactLabel,'#contact .eyebrow');section(d.contactText,'#contact h2+p');section(d.whatsapp,'#contact .contact-actions .gold');section(d.contactCB,'#open-callback');
 const phones='<a href="tel:+37493871010">+374 93 87 10 10</a><a href="tel:+37444871010">+374 44 87 10 10</a>';
 const instagram='<a href="https://www.instagram.com/top_dog.am/" target="_blank" rel="noopener">Instagram @top_dog.am</a>';
 const email='<a href="mailto:info@top-dog.am">info@top-dog.am</a>';
 const socials=$('.social-links').outerHTML;
 $('.contact-info').innerHTML=`<small>${d.labels[0]}</small><p class="contact-address" data-no-translate>${d.address}</p><small>${d.labels[1]}</small><div class="phones">${phones}</div><small>${d.labels[2]}</small>${email}<small>${d.labels[3]}</small>${instagram}${socials}`;
 $('#directory').innerHTML=`<div><a class="brand" href="${url('')}"><img src="${image('logo.webp')}" alt="Top Dog" loading="lazy"></a>${home?'':'<p>'+d.slogan+'</p>'}</div><div><b>${t('Направления')}</b>${links}</div><div><b>${d.more}</b>${d.extra.map((s,i)=>`<button data-detail="${services[i+4].id}">${s.name}</button>`).join('')}</div><div><b>${d.nav[5]}</b>${phones+email+instagram}<p>${d.address}</p></div>`;
 $('footer').innerHTML=`<span>${d.copyright}</span><a href="#top" aria-label="${t('Наверх')}">${arrow}</a>`;
 $('.quick').innerHTML=`<button type="button" data-quick-menu aria-controls="menu" aria-expanded="false" aria-label="${t('Открыть меню')}"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button><a href="tel:+37493871010">${d.call}</a><button class="gold" data-contact="${p?page:'general'}">${d.whatsapp}</button>`;
 section(f.title,'#contact-title');section(f.desc,'#contact-dialog .dialog-description');section(f.service,'label[for=service-select]');
 section(f.note+' <span>'+f.optional+'</span>','#note-label');section(f.submit,'#contact-form [type=submit]');section(f.hint,'#contact-form .form-note');section(f.orCall+': +374 93 87 10 10','.form-phone');
 section(f.cbTitle,'#callback-title');section(f.cbDesc,'#callback-dialog .dialog-description');section(f.cbPhone,'label[for=callback-phone]');section(f.cbTime+' '+f.optional,'label[for=callback-time]');section(f.cbSubmit,'#callback-form [type=submit]');section(f.cbHint,'#callback-form .form-note');
 $('#callback-time').placeholder=f.cbTimePlaceholder;
 for(const [key,sel] of [['from','date-from'],['to','date-to'],['room','room-select']])section(f[key],'label[for='+sel+']');
 $('#room-select option').textContent=f.roomAny;
}
const serviceScene={hotel:'service-hotel.webp',daycare:'walk/play.webp',training:'walk/field.webp',grooming:'walk/falls.webp'};
function serviceCard(i){
 const id=services[i].id,file=visuals[id],d=data.pages[id]||data.extra[i-4];
 const tag=i<4?'a':'button';
 const media=id==='daycare'
  ? `<span class="card-yard" role="img" aria-label="${t('Площадка Top Dog · визуализация будущей облицовки')}"></span>`
  : `<img class="scene-${id}" src="${image(serviceScene[id]||file)}" alt="" loading="lazy">`;
 return `<${tag} class="service-card" ${i<4?'href="'+url(id)+'"':'data-detail="'+id+'" aria-haspopup="dialog"'}><span class="card-media">${media}<span class="card-top">0${i<4?walk.findIndex(w=>w.id===id)+1:i+1}</span></span><span class="card-content"><span class="card-title">${d.name}</span><span class="card-description">${d.desc}</span><span class="card-bottom">${d.price?'<span class="price">'+d.price+'</span>':''}<span>${d.action||data.detail}${arrow}</span></span></span></${tag}>`;
}
function total(){
 const hotel=service.value==='hotel',r=$('#room-select').value;
 const nights=(departure.valueAsNumber-arrival.valueAsNumber)/86400000;
 const desc=data.rooms.find(v=>v[0]===r);
 $('#estimate').hidden=!hotel;
 const output=$('#total');output.textContent='';
 if(!hotel||!(nights>0)||!desc||arrival.value<today())return;
 const price=Number(desc[2].split('֏')[0].replace(/\D/g,''));
 const stay=price*nights,free=stay>=60000;
 const ride=free?0:Number($('#transfer').value)*5000;
 const fmt=n=>n.toLocaleString(lang==='en'?'en-US':'ru-RU')+' ֏';
 output.innerHTML=`<small>${t('Предварительная стоимость')}</small><strong>${fmt(stay+ride)}</strong><span>${fmt(price)} × ${nights}${ride?' + '+fmt(ride):''}</span>${free?'<p>'+t('Трансфер по Еревану в обе стороны — бесплатно.')+'</p>':''}`;
}
function fastLinks(){
 const moved=scrollY>innerHeight*.55;
 const quick=$('.quick'),hide=!moved||page==='account'||window.innerWidth>760;
 if(quick.hidden!==hide)quick.hidden=hide;
 const headerThreshold=page==='account'?Math.max(98,innerWidth*.085):Math.min(innerHeight*.9,650);
 document.body.classList.toggle('scrolled',scrollY>headerThreshold);
}
addEventListener('scroll',fastLinks,{passive:true});addEventListener('resize',fastLinks);fastLinks();
$('#contact-form').addEventListener('input',total);
function calculateStay(){contact('hotel');arrival.focus()}
if(page==='hotel')$('#calculate').onclick=calculateStay;
// Ephemeral preview only. No account records, session cookies or network calls.
const areas=[
 ['Карта и баллы'],['Профиль','Фото и кличка','Возраст и порода','Вес','Документы'],
 ['Здоровье','Вакцинации','Напоминания о прививках'],['Визиты','Предстоящие записи','История услуг и посещений'],
 ['Проживание','Номер и даты проживания','Фото и видео от команды'],
 ['Обучение','Занятия с кинологом','Прогресс по критериям программы','Рекомендации кинолога'],
 ['Оплаты','История платежей','Абонементы']
];
const rewards=[['Купание',200,'grooming'],['Групповое занятие',400,'training'],['День в детском саду',600,'daycare']];
let area=0,dog=1,affordable=false,pending=null,entries=[];
function balance(){return entries.reduce((v,e)=>v+e.amount,0)}
function account(){
 const n=balance(),name=t('Собака '+dog);
 $('#account').innerHTML=`
 <a class="eyebrow" href="${url('')}#club">← ${t('Назад к клубу')}</a>
 <h1>Top Dog Club <small>${t('Демо')}</small></h1>
 <p>${t('Предпросмотр будущего кабинета. Вход и сохранение данных пока недоступны.')}</p>
 <div class="dashboard"><div class="modules" role="group" aria-label="${t('Разделы кабинета')}">
 ${areas.map(([title],i)=>`<button data-area="${i}" aria-pressed="${i===area}">${t(title)}</button>`).join('')}</div>
 <div class="workspace">
 ${area===0?`
 <div class="wallet"><div class="card"><svg class="icon" aria-hidden="true"><use href="#mount"/></svg><img src="${image('logo.webp')}" alt="Top Dog"><svg class="icon" aria-hidden="true"><use href="#crown"/></svg>
 <span>${n} <small>${t('Баллы')}</small></span><small>${t('Демонстрационная карта')}</small></div>
 <div><h3>${t('Накопительная карта')}</h3><p>${t('Клубная карта общая для всех собак в аккаунте.')}</p>
 <p>${t('Все баллы и услуги в этом примере условны. Реального начисления, списания и записи нет.')}</p>
 <button class="gold" data-credit>${t('Добавить 100 демобаллов')}</button>
 <button class="link" data-reset>${t('Сбросить пример')}</button></div></div>
 <div class="gallery-title"><h3>${t('На что потратить баллы')}</h3><label><input type="checkbox" id="enough" ${affordable?'checked':''}> ${t('Хватает баллов')}</label></div>
 <div class="rewards">${rewards.map(([title,price,id],i)=>affordable&&n<price?'':`
 <article><img class="scene-${id}" src="${image(serviceScene[id])}" alt="" loading="lazy"><strong>${t(title)}</strong>
 <p>${t('Баллы')} · ${price}</p><progress aria-label="${t(title)} · ${t('Баллы')}" max="${price}" value="${Math.min(price,n)}"></progress><button class="outline" data-redeem="${i}" ${price>n?'disabled':''}>${t(price>n?'Не хватает баллов':'Выбрать')}</button></article>`).join('')}
 ${affordable&&n<200?'<p>'+t('Не хватает баллов')+'</p>':''}</div>
 <div class="ledger"><section><h3>${t('Демокупоны')}</h3>${entries.some(e=>e.amount<0)?entries.filter(e=>e.amount<0).map(e=>'<p class="voucher">'+t(e.title)+' · '+t('Демо')+'</p>').join(''):'<p>'+t('Выберите услугу в каталоге, чтобы увидеть здесь пример купона.')+'</p>'}</section>
 <section><h3>${t('История баллов')}</h3>${entries.map(e=>`<p><span>${t(e.title)}</span><b>${e.amount>0?'+':''}${e.amount}</b></p>`).join('')}</section></div>`
 :`<div class="dogs" role="group" aria-label="${t('Мои собаки')}">${[1,2].map(i=>`<button data-dog="${i}" aria-pressed="${dog===i}">${t('Собака '+i)}</button>`).join('')}</div>
 <section id="panel" aria-live="polite"><small>${name}</small><h3>${t(areas[area][0])}</h3>
 ${area===1?`<div class="avatar">${cameraIcon}${t('Фото собаки')}</div>`:''}
 <ul>${areas[area].slice(1).map(k=>'<li>'+t(k)+' <span>—</span></li>').join('')}</ul>
 <p>${t('Здесь появятся данные после запуска кабинета.')}</p></section>`}</div></div>`;
}
function reset(){entries=[{title:'Пример начисления',amount:300}];affordable=false}
reset();
function refresh(selector,notice=''){
 account();if(selector)$(selector)?.focus({preventScroll:true});
 $('#notice').textContent=notice+' '+t('Баланс')+' '+balance();
}
$('#account').addEventListener('click',e=>{
 const target=e.target.closest('button,input');if(!target)return;
 const a=target.dataset;
 if('area'in a){
  area=+a.area;
  refresh('[data-area="'+area+'"]');
  // A short profile can replace the long rewards list while the sidebar is pinned.
  const pane=$('#account .workspace'),board=$('#account .dashboard');
  const top=pane.getBoundingClientRect().top;
  const safeTop=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  if(top<safeTop||top>innerHeight*.61){
   const anchor=top-board.getBoundingClientRect().top>innerHeight*.47?pane:board;
   anchor.scrollIntoView({block:'start',behavior:top<safeTop?'instant':'auto'});
  }
 }
 if('dog'in a){dog=+a.dog;refresh('[data-dog="'+dog+'"]')}
 if('credit'in a){entries.unshift({title:'Пример начисления',amount:100});refresh('[data-credit]')}
 if('reset'in a){reset();refresh('[data-reset]')}
 if(target.id==='enough'){affordable=target.checked;refresh('#enough')}
 if('redeem'in a){
  pending=rewards[+a.redeem];
  $('#confirm h3').textContent=t(pending[0]);
  $('#confirm p').textContent=t('Баллы')+' −'+pending[1]+' · '+t('Останется баллов')+' '+(balance()-pending[1]);
  dialog('#confirm');
 }
});
$('#confirm-exchange').onclick=()=>{
 if(!pending||balance()<pending[1])return;
 entries.unshift({title:pending[0],amount:-pending[1]});pending=null;
 $('#confirm').close();refresh(null,t('Демокупон добавлен'));
 const coupon=$('.ledger .voucher');
 coupon.tabIndex=-1;
 coupon.focus({preventScroll:true});
 coupon.scrollIntoView({block:'center'});
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const glyphs=[
 '<path d="M4 23 32 10l28 13-28 13zM14 28v14q18 13 36 0V28M57 25v17m-2 7 2-7 2 7M32 23h1l24 2M20 37v6"/>',
 '<path d="M11 17h20l2 3 2-3h18v35H11zM11 26h42M21 12v9m22-9v9M27 39l4 4 8-9M8 7h8M12 3v8m41-6v6m-3-3h6"/>',
 '<rect x="14" y="9" width="35" height="46" rx="4"/><path d="M20 9v46m5-9h18M49 17h4v34q0 7-7 7H20"/><circle cx="34" cy="28" r="9"/><path d="M25 28h18M34 19q-8 9 0 18m0-18q8 9 0 18"/>',
 '<path d="M32 53 10 31C-4 16 17 1 32 18 47 1 68 16 54 31z"/><path d="M13 24c0-5 5-8 10-6m-9 11 3 3"/>'
];
function pager(){
 return '<button type="button" data-back aria-label="'+t('Назад')+'">'+arrow+'</button><button type="button" data-next aria-label="'+t('Вперёд')+'">'+arrow+'</button>';
}
// One itinerary drives the menu, service links, booking options and related services.
const walk = [
 {id:'hotel',file:'rest',name:'Собака отдыхает дома после прогулки',real:true},
 {id:'daycare',file:'friends',name:'Четыре собаки на площадке Top Dog',real:true},
 {id:'training',file:'school',name:'Две собаки на занятии в Top Dog',real:true},
 {id:'grooming',file:'falls',name:'Иллюстрация прогулки у горного водопада'}
];
// Narrative artwork is separate from documentary gallery photos.
function yardScene(){
 const figure=document.createElement('div');
 figure.className='grounds';
 const img=new Image(1536,1024);
 img.loading=location.hash==='#yard'||location.hash==='#why'?'eager':'lazy';
 img.addEventListener('load',()=>figure.classList.add('ready'),{once:true});
 img.alt=t('Площадка Top Dog · визуализация будущей облицовки');
 img.src=image('walk/tower.webp');
 figure.append(img);
 const apron=document.createElement('span');
 apron.className='apron';
 apron.setAttribute('aria-hidden','true');
 figure.append(apron);
 endPost(figure);

 return figure;
}
function showYard(){
 const figure=yardScene();
 figure.id='yard';
 $('#why .why-grid>div:first-child').append(figure);
}
function endPost(figure){
 const post=document.createElement('span');
 post.className='yard-post';
 post.setAttribute('aria-hidden','true');
 figure.append(post);
}
function roomScene(){
 return room===3?['walk/rest.webp',t(walk[0].name)]:[roomFiles[room],t('Номер '+data.rooms[room][0]+' в Top Dog')];
}
function sceneFor({id,file,name}){
 if(id==='hotel')return roomScene();
 if(id==='grooming')return ['walk/'+file+'.webp',t(name)];
 const subject=id==='training'?t(name):data.shots.find(x=>x[1]==='dc-6619.webp')[2];
 return [id==='training'?'walk/field.webp':'walk/play.webp',t('Иллюстрация по фотографии')+' · '+subject];
}
const cameraIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>';
// Room selection is shared by the walk, the detailed rates and the calculator.
function walkRates(){
 const rates=data.rooms.map(([name,,rate],i)=>`<button type="button" data-stay="${i}" aria-pressed="${room===i}" aria-controls="rate-detail"><b>${name}</b><span>${rate}</span></button>`).join('');
 return `<div class="walk-rates" role="group" aria-label="${data.form.room}">${rates}</div><div id="rate-detail" aria-live="polite"></div>`;
}
const serviceMarks={
 hotel:'<path d="m3 11 9-8 9 8M5 10v10h14V10M9 20v-6a3 3 0 0 1 6 0v6"/>',
 daycare:'<circle cx="12" cy="12" r="4.6"/><path d="M12 2v2m7 1-1.5 1.5M22 12h-2m-1 7-1.5-1.5M12 20v2m-7-3 1.5-1.5M2 12h2M5 5l1.5 1.5"/>',
 training:'<path d="m2 9 10-5 10 5-10 5zM5 11v5q7 6 14 0v-5M22 9v7"/>',
 grooming:'<path d="M12 2c-2 4-7 9-7 13a7 7 0 0 0 14 0c0-4-5-9-7-13ZM8.5 15q.5 3 3.5 3.5"/>'
};
let bankObserver,alignBanks;
// Lock the creek to the hotel sill and the start of the training track.
// These anchors move with translation length and tablet column widths.
function connectBanks(){
 const hotel=$('#walk-hotel .stop-visual'), day=$('#walk-daycare'),
       yard=day.querySelector('.stop-visual'), field=$('#walk-training .stop-visual');
 const position=()=>{
  const a=hotel.getBoundingClientRect(),b=yard.getBoundingClientRect(),
        c=field.getBoundingClientRect(),row=day.getBoundingClientRect();
  const start=a.top+.814*a.height, small=matchMedia('(max-width:700px)').matches;
  const end=small ? b.top+.042*b.height : c.top+.106*c.height;
  const height=(end-start)/.795;
  const width=small ? row.width*1.25 : (b.left-row.left+.205*b.width)/.85;
  day.style.setProperty("--ledge-left",(b.left-row.left)+"px");
  day.style.setProperty("--ledge-size",b.width+"px");
  day.style.setProperty("--ledge-top",(b.top-row.top+.658*b.height)+"px");
  hotel.parentElement.style.setProperty("--sill-top",(a.top-hotel.parentElement.getBoundingClientRect().top-.18*a.height)+"px");
  hotel.parentElement.style.setProperty("--sill-size",a.width+"px");
  const target=small ? hotel.parentElement : day;
  target.style.setProperty("--bank-start",(start-target.getBoundingClientRect().top-.105*height)+"px");
  target.style.setProperty('--bank-h',height+'px');
  target.style.setProperty('--bank-w',width+'px');
 };
 if(alignBanks)removeEventListener('resize',alignBanks);
 alignBanks=position;
 addEventListener('resize',alignBanks,{passive:true});
 document.fonts.ready.then(()=>{if(day.isConnected)position()});
 bankObserver?.disconnect();
 bankObserver=new ResizeObserver(position);
 for(const el of [hotel,hotel.parentElement,day,yard,field,field.parentElement])bankObserver.observe(el);
 position();
}

function showServices(){
 if(!$('.guide-view .headwater')){
  const water=document.createElement('span');
  const bend=document.createElement("span");
  water.className="headwater";bend.className="upper-bend";
  $(".guide-view").append(water,bend);
 }
 const stage=$('.main-services');
 $('#service-grid').innerHTML=walk.map(({id},i)=>{
  const d=data.pages[id];
  return `<a data-index="${i}" class="service-row" href="#walk-${id}"><small>0${i+1}</small><span>${d.name}</span><b>${d.price}</b>${arrow}</a>`;
 }).join('');
 $('#itinerary').innerHTML=walk.map(({id,file,name},i)=>{
  const d=data.pages[id],index=services.findIndex(s=>s.id===id);
  const [scene,alt]=sceneFor({id,file,name});
  const media=`<div class="vista"><img data-index="${index}" data-service="${id}" class="location" alt="${alt}" src="${image(scene)}" loading="lazy" decoding="async"></div>`;
  return `<article class="stop stop-${id}" id="walk-${id}" aria-labelledby="stop-${id}" data-no-translate>
    <div class="stop-visual">${media}</div>
    <div class="wrap stop-body"><div class="stop-copy">
     <div class="trail-number" aria-hidden="true"><i><svg viewBox="0 0 24 24">${serviceMarks[id]}</svg></i><b>0${i+1}</b><span></span>04</div>
     <h3 id="stop-${id}"><a href="${url(id)}">${d.name}</a></h3>
     <p>${d.desc}</p>
     ${id==='hotel'?walkRates():`<strong>${d.price}</strong>`}
     <div class="stop-actions">
      ${id==='hotel'?`<button type="button" data-walk-cost class="gold">${t('Рассчитать стоимость')}</button>
       <a class="outline service-card" href="${url(id)}" aria-label="${d.name} · ${data.detail}">${data.detail} ${arrow}</a>`:`
       <a class="gold service-card" href="${url(id)}" aria-label="${d.name} · ${data.detail}">${data.detail} ${arrow}</a>
       <button data-contact="${id}" class="outline">${data.whatsapp}</button>`}
     </div>
     ${id==='hotel'?`<button type="button" data-walk-reserve data-contact="hotel"><span></span>${arrow}</button>`:''}
    </div></div>
   </article>`;
 }).join('');
 for(const [id,cls] of [['hotel','stone-face'],['daycare','fence-fern']]){
  const layer=document.createElement('span');
  layer.className=cls;layer.setAttribute('aria-hidden','true');
  $('#walk-'+id).append(layer);
 }
 addCascade($('#walk-grooming .location'));
 // Start the selected view while the browser is still scrolling to it.
 function prepareStop(hash){
  const img=document.getElementById(hash.slice(1))?.querySelector('.location');
  if(!img)return;
  img.setAttribute('fetchpriority','high');
  img.loading='eager';
 }
 if(location.hash.startsWith('#walk-'))prepareStop(location.hash);
 all('#service-grid .service-row').forEach(link=>{
  const prepare=()=>prepareStop(link.hash);
  link.addEventListener('pointerdown',prepare,{once:true,passive:true});
  link.addEventListener('focus',prepare,{once:true});
 });
 $('[data-walk-cost]').onclick=calculateStay;
 $('#extra-grid').innerHTML=data.extra.map((s,i)=>`<button type="button" class="service-card extra" data-detail="${services[i+4].id}" aria-haspopup="dialog"><svg class="medal" aria-hidden="true" viewBox="0 0 64 64">${glyphs[i]}</svg><span>${s.name}</span><small>${s.action}${arrow}</small></button>`).join('');
}
function chooseSuitePhoto(i,j){
 const files=suiteFiles(i),shot=files[j];
 const img=$('#room-photo');
 img.alt=shot[1];img.src=image(shot[0]);
 if(!reduced.matches)img.animate([{opacity:.6,transform:'scale(1.04)'},{opacity:1,transform:'scale(1)'}],{duration:480,easing:'ease-out'});
 press('[data-suite]',$('[data-suite="'+j+'"]'));
}
function suiteFiles(i){
 const name=data.rooms[i][0],prefix=['std-','comfort-','vip-'][i];
 return [[roomFiles[i],t('Номер '+name+' в Top Dog')],...data.shots.filter(x=>x[1]===prefix+'2.webp').map(x=>['gallery/'+x[1],x[2]])];
}
function suite(i){
 const strip=$('.suite-photos');
 strip.hidden=i===3;
 if(i===3){strip.replaceChildren();return}
 strip.innerHTML=suiteFiles(i).map(([f,alt],j)=>`<button data-suite="${j}" aria-pressed="false" type="button"><img src="${image(f)}" alt="${alt.replaceAll('"','&quot;')}" loading="lazy"></button>`).join('');
 all('[data-suite]').forEach((btn,j)=>btn.onclick=()=>chooseSuitePhoto(i,j));
 chooseSuitePhoto(i,0);
}
function filmstrip(){
 const holder=$('#film-nav'),track=$('.photos');
 if(page)return;
 holder.hidden=false;
 holder.innerHTML='<span class="progress"><i></i></span><div class="pager">'+pager()+'</div>';
 function syncStrip(){
  const max=Math.max(track.scrollWidth-track.clientWidth,1);
  const ratio=Math.max(0,Math.min(1,track.scrollLeft/max));
  const bar=holder.querySelector('i');
  const visible=Math.min(1,track.clientWidth/Math.max(track.scrollWidth,1));
  bar.style.width=(visible*100)+'%';
  bar.style.transform='translateX('+ratio*(1-visible)/visible*100+'%)';
  holder.querySelector('[data-back]').disabled=track.scrollLeft<2;
  holder.querySelector('[data-next]').disabled=track.scrollLeft>=max-2;
 }
 const move=n=>{
  const max=track.scrollWidth-track.clientWidth;
  const cards=Array.from(track.children);
  const stops=cards.map(el=>Math.min(max,el.offsetLeft-cards[0].offsetLeft));
  const to=n>0?stops.find(x=>x>track.scrollLeft+3):stops.reverse().find(x=>x<track.scrollLeft-3);
  track.scrollTo({left:to??(n>0?max:0),behavior:reduced.matches?'instant':'smooth'});
 };
 holder.querySelector('[data-back]').onclick=()=>move(-1);
 holder.querySelector('[data-next]').onclick=()=>move(1);
 track.onscroll=syncStrip;
 if(!track.dataset.seen){new ResizeObserver(syncStrip).observe(track);track.dataset.seen='1'}
 requestAnimationFrame(syncStrip);
}
function metal(){
 const card=$('#club .card');
 if(reduced.matches||!matchMedia('(pointer:fine)').matches)return;
 card.addEventListener('pointermove',e=>{
  const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  card.style.setProperty('--tilt-x',(0.5-y)*14+'deg');
  card.style.setProperty('--tilt-y',(x-.5)*20+'deg');
  card.style.setProperty('--glow',Math.round(x*100)+'%');
 });
 card.addEventListener('pointerleave',()=>card.removeAttribute('style'));
}

// Project the trail details in the source photo's coordinate system.
// object-fit: cover crops a different part of each photo at every breakpoint.
function anchorToPhoto(layer,img){
 const update=()=>{
  if(!img.naturalWidth||!img.offsetHeight)return;
  const k=Math.max(img.offsetWidth/img.naturalWidth,img.offsetHeight/img.naturalHeight);
  const w=img.naturalWidth*k,h=img.naturalHeight*k;
  const [left,top]=getComputedStyle(img).objectPosition.split(' ').map(v=>parseFloat(v)/100);
  Object.assign(layer.style,{width:w+'px',height:h+'px',left:(img.offsetWidth-w)*left+'px',top:(img.offsetHeight-h)*top+'px'});
 };
 if('ResizeObserver' in window)new ResizeObserver(update).observe(img);
 else addEventListener('resize',update,{passive:true});
 img.addEventListener('load',update);update();
}
// Small streaks of light follow the two ledges and the main chute.
// Coordinates use a 768 × 512 grid over falls.webp, before object-fit crops it.
function addCascade(img){
 if(!('ResizeObserver' in window))return;
 const spray=document.createElement('div');
 spray.className='cascade';
 spray.setAttribute('aria-hidden','true');
 const ribbons=[
  // start x/y, end x/y, width, length, seconds
  [374,77,346,111,7,13,1.4], [367,83,339,130,10,19,1.73],
  [364,89,348,131,5,15,1.22], [337,102,324,140,5,17,1.92],
  [353,129,323,198,7,26,1.88], [342,131,309,222,12,33,2.27],
  [339,140,321,242,6,35,1.72], [334,146,300,295,9,39,2.32],
  [330,154,306,276,13,55,1.94], [321,180,306,256,7,24,1.47],
  [319,206,289,323,12,44,1.74], [310,213,294,312,7,36,2.1],
  [332,273,306,327,6,21,1.81]
 ];
 spray.innerHTML=ribbons.map(([x,y,u,v,w,h,s],i)=>{
  const angle=Math.atan2(x-u,v-y),travel=Math.hypot(u-x,v-y)/h;
  return `<i style="left:${x/7.68}%;top:${y/5.12}%;width:${w/7.68}%;height:${h/5.12}%;rotate:${angle}rad;--drop:${travel*100}%;animation-duration:${s}s;animation-delay:-${i*.81}s"></i>`;
 }).join('');
 img.after(spray);
 anchorToPhoto(spray,img);
}
function landscape(){
 const lake=document.createElement('div');
 lake.className='lake-light';
 // The sunset reflects in the pool just downstream of the last cascade.
 const glints=[[34.5,46.7,1.6],[36.1,47.6,1.2],[32.3,48.9,1.8],[38.7,51.5,2.8],[36.5,52.7,1.3],[49,55.4,1.9],[46.3,57.4,1.6],[55.6,81.8,2.5],[54,84.8,2.3],[56.9,86.3,2.2]];
 lake.innerHTML=glints.map(([x,y,w],i)=>`<i style="left:${x}%;top:${y}%;width:${w}%;animation-delay:-${(i*1.27)%4}s;animation-duration:${3.6+(i%4)*.54}s"></i>`).join('');
 $('.afterglow').append(lake);
 anchorToPhoto(lake,$('.afterglow>img'));
}

// Observe only the visible stop. Language changes rebuild the navigation
// and the four stops, so neither the observer nor its targets are cached in them.
let walkObserver,navObserver,sceneLoader;
function followWalk(){
 const nav=all('header nav a');
 const sections=page?[page]:[...walk.map(s=>s.id),'gallery','contact'];
 const links=new Map([...walk.map(s=>s.id),'gallery','contact'].map((id,i)=>[id,nav[i]]));
 let marked;
 function mark(id){
  const next=links.get(id);
  if(marked===next)return;
  marked?.removeAttribute('aria-current');
  next?.setAttribute('aria-current',page?'page':'location');marked=next;
 }
 walkObserver?.disconnect();navObserver?.disconnect();sceneLoader?.disconnect();
 if(page)mark(page);
 if(!('IntersectionObserver' in window))return;
 if(page&&page!=='grooming')return;
 walkObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)),{rootMargin:'0px 0px -8% 0px'});
 if(page==='grooming'){
  walkObserver.observe($('#inside .waterfall'));
  return;
 }
 // The overlapping banks enter the viewport before their section headings.
 // Allow for a fast swipe on tall pages. Only the first visible photo strip
 // shares the early loading window, the rest stay lazy until scrolled.
 if(!navigator.connection?.saveData){
  const lead=Math.ceil(innerHeight*(innerWidth<=1100 ? 2.8 : 1.6));
  sceneLoader=new IntersectionObserver((entries,observer)=>{
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    observer.unobserve(target);
    if(!target.complete)target.loading='eager';
   }
  },{rootMargin:'480px 0px '+lead+'px 0px'});
  all('.guide-view>img,.river-view>img,.location,#yard>img,.lesson>img,.afterglow>img,#photos [data-slot]:nth-child(-n+4) img')
   .filter(img=>img.loading==='lazy'&&!img.complete).forEach(img=>sceneLoader.observe(img));
 }
 all('.stop,.afterglow,#club .card').forEach(el=>walkObserver.observe(el));
 const targets=new Map(sections.map(id=>[$(id==='gallery'?'#photos':id==='contact'?'#contact':'#walk-'+id),id]));
 const visible=new Set();
 navObserver=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>isIntersecting?visible.add(target):visible.delete(target));
  mark(targets.get([...visible].at(-1)));
 },{rootMargin:'-38% 0px -52% 0px'});
 targets.forEach((id,el)=>navObserver.observe(el));
}

render();
// The footer is populated during rendering. Resolve its deep link only after
// the final font metrics are available, before the visitor starts scrolling.
if(location.hash==='#directory' && performance.getEntriesByType('navigation')[0]?.type==='navigate'){
 document.fonts.ready.then(()=>{
  if(location.hash==='#directory')$('#directory').scrollIntoView({behavior:'instant'});
 });
}
if(!page){
 metal();landscape();
 const legacyHotel=()=>{
  if(location.hash!=='#hotel')return;
  history.replaceState(history.state,'','#walk-hotel');
  $('#walk-hotel').scrollIntoView({behavior:'instant'});
 };
 legacyHotel();
 addEventListener('hashchange',legacyHotel);
}
})();
