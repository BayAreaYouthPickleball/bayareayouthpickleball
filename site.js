'use strict';
// Native <details> provides keyboard-accessible expand/collapse without custom controls.
const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node;};
const localToday=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dateOf=s=>new Date(s+'T12:00:00');
const fullDate=s=>dateOf(s).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
const sampleTag=()=>el('span','test-tag','Sample / filler — not real');
function renderEvent(e){
  const card=el('details','event');card.id=e.id;
  const summary=el('summary');const date=el('span','datebox');const dt=dateOf(e.date);
  date.append(el('span','month',dt.toLocaleDateString('en-US',{month:'short'})),el('span','day',String(dt.getDate())),el('span','year',String(dt.getFullYear())));date.setAttribute('aria-hidden','true');
  const content=el('span');if(e.sample)content.append(sampleTag());content.append(el('span','event-title',e.name),el('span','event-meta',fullDate(e.date)+' · '+e.location),el('span','event-description',e.blurb));
  const chevron=el('span','chevron');chevron.setAttribute('aria-hidden','true');summary.append(date,content,chevron);card.append(summary);
  const detail=el('div','event-detail');if(e.sample)detail.append(el('p','notice','TEST CONTENT: this listing and every detail below are fictional. Do not rely on it or attempt to register.'));
  if(e.prize){const prize=el('div','prize');prize.append(el('strong','',e.prize.amount),el('p','',e.prize.note));detail.append(prize);}
  if(e.facts?.length){const facts=el('dl','facts');e.facts.forEach(([key,value])=>{const f=el('div','fact');f.append(el('dt','',key),el('dd','',value));facts.append(f);});detail.append(facts);}
  detail.append(el('h3','',e.winners?'Event recap':'About the youth event'),el('p','',e.description));
  if(e.address)detail.append(el('h3','','Location'),el('p','',e.address));
  if(e.note)detail.append(el('p','notice',e.note));
  if(e.winners?.length){detail.append(el('h3','','Winners'));const winners=el('ul','winners');e.winners.forEach(([place,name])=>{const li=el('li');li.append(el('strong','',place),el('span','',name));winners.append(li);});detail.append(winners);}
  if(e.photos?.length){detail.append(el('h3','','Event photos'));const grid=el('div','photo-grid');e.photos.forEach(photo=>{const fig=el('figure');const img=el('img');img.src=photo.src;img.alt=photo.alt;img.loading='lazy';fig.append(img,el('figcaption','',photo.caption));grid.append(fig);});detail.append(grid);}
  if(e.links?.length){const actions=el('div','actions');e.links.forEach((link,i)=>{const a=el('a',i===0?'button':'',link.label+' ↗');a.href=link.url;actions.append(a);});detail.append(actions);}
  if(e.contact){const p=el('p','fine','Organizer contact: ');const a=el('a','',e.contact);a.href='mailto:'+e.contact;p.append(a);detail.append(p);}
  if(e.sourceNote)detail.append(el('p','fine',e.sourceNote));card.append(detail);return card;
}
function renderProgram(p){const article=el('article','program');if(p.sample)article.append(sampleTag());article.append(el('div','program-type',p.type),el('h2','',p.name),el('p','',p.location),el('p','',p.description));const dl=el('dl');[['Ages',p.ages],['Level',p.level],['Schedule',p.schedule],['Cost',p.cost]].forEach(([k,v])=>{const row=el('div');row.append(el('dt','',k),el('dd','',v));dl.append(row);});article.append(dl);return article;}
const today=localToday();
const page=document.body.dataset.page;
const list=document.querySelector('[data-event-list]');
if(list){let events=[];if(page==='home')events=EVENTS.filter(e=>e.featured&&e.date>=today);if(page==='upcoming')events=EVENTS.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date));if(page==='past')events=EVENTS.filter(e=>e.date<today).sort((a,b)=>b.date.localeCompare(a.date));if(events.length)events.forEach(e=>list.append(renderEvent(e)));else list.append(el('p','empty',page==='home'?'No featured event right now. See Upcoming Events for more opportunities.':'No events to show yet.'));}
const programs=document.querySelector('[data-program-list]');if(programs)PROGRAMS.forEach(p=>programs.append(renderProgram(p)));
