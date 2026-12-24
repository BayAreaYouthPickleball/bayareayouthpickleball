'use strict';
// Native <details> provides keyboard-accessible expand/collapse without custom controls.
const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node;};
const localToday=(now=new Date())=>{
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const part=type=>parts.find(p=>p.type===type).value;
  return `${part('year')}-${part('month')}-${part('day')}`;
};
const dateOf=s=>new Date(s+'T12:00:00');
const fullDate=s=>dateOf(s).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
const eventEnd=e=>e.endDate||e.date;
const eventDate=e=>e.endDate&&e.endDate!==e.date?new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric'}).formatRange(dateOf(e.date),dateOf(e.endDate)):fullDate(e.date);
function renderEvent(e){
  const card=el('details','event');card.id=e.id;
  const summary=el('summary');const date=el('span','datebox');const dt=dateOf(e.date);
  const sameMonthRange=e.endDate&&e.endDate!==e.date&&e.date.slice(0,7)===e.endDate.slice(0,7);
  const day=sameMonthRange?dt.getDate()+'–'+dateOf(e.endDate).getDate():String(dt.getDate());
  date.append(el('span','month',dt.toLocaleDateString('en-US',{month:'short'})),el('span',sameMonthRange?'day day-range':'day',day),el('span','year',String(dt.getFullYear())));date.setAttribute('aria-hidden','true');
  const content=el('span');content.append(el('span','event-title',e.name),el('span','event-meta',eventDate(e)+' · '+e.location),el('span','event-description',e.blurb));
  const chevron=el('span','chevron');chevron.setAttribute('aria-hidden','true');summary.append(date,content,chevron);card.append(summary);
  const detail=el('div','event-detail');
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
function renderProgram(p){
  const card=el('details','event program-event');
  if(p.id)card.id=p.id;
  const summary=el('summary');
  const type=el('span','datebox program-typebox',p.type);
  const content=el('span');
  content.append(el('span','event-title',p.name),el('span','event-meta',p.location),el('span','event-description',p.blurb||p.description));
  const chevron=el('span','chevron');chevron.setAttribute('aria-hidden','true');
  summary.append(type,content,chevron);card.append(summary);
  const detail=el('div','event-detail');
  const facts=el('dl','facts');
  [['Program type',p.type],['Ages',p.ages],['Skill level',p.level],['Schedule',p.schedule],['Cost',p.cost],['Location',p.location]].filter(([,value])=>value).forEach(([key,value])=>{const f=el('div','fact');f.append(el('dt','',key),el('dd','',value));facts.append(f);});
  detail.append(facts);
  if(p.blurb&&p.description&&p.description!==p.blurb)detail.append(el('h3','','About the program'),el('p','',p.description));
  if(p.address)detail.append(el('h3','','Location'),el('p','',p.address));
  if(p.note)detail.append(el('p','notice',p.note));
  if(p.links?.length){const actions=el('div','actions');p.links.forEach((link,i)=>{const a=el('a',i===0?'button':'',link.label+' ↗');a.href=link.url;actions.append(a);});detail.append(actions);}
  if(p.contact){const contact=el('p','fine','Program contact: ');const a=el('a','',p.contact);a.href='mailto:'+p.contact;contact.append(a);detail.append(contact);}
  if(p.sourceNote)detail.append(el('p','fine',p.sourceNote));
  card.append(detail);return card;
}
const page=document.body.dataset.page;
const list=document.querySelector('[data-event-list]');
let renderedDate;

function refreshEvents(){
  const today=localToday();
  if(today===renderedDate)return;
  renderedDate=today;
  // Keep an event upcoming through its final date in the Bay Area.
  const upcoming=EVENTS.filter(e=>eventEnd(e)>=today).sort((a,b)=>a.date.localeCompare(b.date));
  const past=EVENTS.filter(e=>eventEnd(e)<today).sort((a,b)=>eventEnd(b).localeCompare(eventEnd(a)));
  document.querySelectorAll('[data-past-events]').forEach(link=>{
    if(past.length){
      link.setAttribute('href','past-events.html');
      ['aria-disabled','tabindex','title'].forEach(attr=>link.removeAttribute(attr));
      if(page==='past')link.setAttribute('aria-current','page');
    }else{
      link.removeAttribute('href');
      link.removeAttribute('aria-current');
      link.setAttribute('aria-disabled','true');
      link.setAttribute('tabindex','-1');
      link.setAttribute('title','Available after the first event has taken place');
    }
  });
  if(list){
    // featuredFrom (optional) delays an event's homepage feature until that Pacific date.
    const events=page==='home'?upcoming.filter(e=>e.featured&&(!e.featuredFrom||today>=e.featuredFrom)):page==='past'?past:upcoming;
    const expanded=new Set(Array.from(list.querySelectorAll('details[open]'),card=>card.id));
    list.replaceChildren();
    if(events.length){
      events.forEach(event=>{
        const card=renderEvent(event);
        card.open=expanded.has(event.id);
        list.append(card);
      });
    }else{
      const message=page==='home'?'No featured event right now. See Upcoming Events for more opportunities.':page==='past'?'No past events yet. Events will appear here after they take place.':'No upcoming events are listed right now.';
      list.append(el('p','empty',message));
    }
  }
}
refreshEvents();
// Refresh a page left open overnight, or restored after the browser was asleep.
setInterval(refreshEvents,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshEvents();});
window.addEventListener('pageshow',refreshEvents);
const programs=document.querySelector('[data-program-list]');
if(programs){
  if(PROGRAMS.length)PROGRAMS.forEach(p=>programs.append(renderProgram(p)));
  else programs.append(el('p','empty','No youth programs are listed yet.'));
}
