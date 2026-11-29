const appTopics=[
  {id:'solar-system',name:'Solar System',category:'Planetary systems',description:'Eight planets orbit one star.',symbol:'☼',color:'#ffd875',href:'solar-system.html'},
  {id:'black-hole',name:'Black Holes',category:'Extreme gravity',description:'Where spacetime bends deeply.',symbol:'◉',color:'#d4a3ff',href:'black-hole.html'},
  {id:'supernova',name:'Supernovae',category:'Stellar evolution',description:'The spectacular end of a star.',symbol:'✦',color:'#ff9e71',href:'supernova.html'},
  {id:'pulsar',name:'Pulsars',category:'Neutron stars',description:'Cosmic lighthouses in rapid spin.',symbol:'✧',color:'#83d3ff',href:'pulsar.html'},
  {id:'galaxy',name:'Spiral Galaxies',category:'Galaxies',description:'Stars, dust, and arms in motion.',symbol:'✺',color:'#a9d7ff',href:'galaxy.html'},
  {id:'physics',name:'Physics & Maths',category:'The laws of nature',description:'Forces, particles, and unification.',symbol:'∑',color:'#8fe2d0',href:'physics.html'},
  {id:'skywatching',name:'Skywatching',category:'The night sky',description:'Planet lineups and star patterns.',symbol:'✶',color:'#a8e2e8',href:'skywatching.html'}
];

const storageKey='cosmicPhenomenaSavedTopics';
let savedTopics=readSavedTopics();

function readSavedTopics(){
  try{
    const value=JSON.parse(localStorage.getItem(storageKey)||'[]');
    return Array.isArray(value)?value.filter(id=>appTopics.some(topic=>topic.id===id)):[];
  }catch{return[];}
}

function writeSavedTopics(){
  try{localStorage.setItem(storageKey,JSON.stringify(savedTopics));}catch{/* The prototype still works when local storage is unavailable. */}
}

function topicCard(topic){
  const isSaved=savedTopics.includes(topic.id);
  return `<article class="topic-row" style="--topic-color:${topic.color}">
    <a class="topic-main" href="${topic.href}">
      <span class="topic-symbol" aria-hidden="true">${topic.symbol}</span>
      <span class="topic-copy"><strong>${topic.name}</strong><small>${topic.description}</small></span>
      <span class="topic-open" aria-hidden="true">↗</span>
    </a>
    <button class="topic-save" type="button" data-save-topic="${topic.id}" aria-label="${isSaved?'Remove':'Save'} ${topic.name}" aria-pressed="${isSaved}">${isSaved?'★':'☆'}</button>
  </article>`;
}

function renderExplore(query=''){
  const list=document.getElementById('topic-list');
  if(!list)return;
  const normalized=query.trim().toLowerCase();
  const matches=appTopics.filter(topic=>`${topic.name} ${topic.category} ${topic.description}`.toLowerCase().includes(normalized));
  list.innerHTML=matches.map(topicCard).join('');
  document.getElementById('topic-count').textContent=`${matches.length} ${matches.length===1?'topic':'topics'}`;
  document.getElementById('empty-search').hidden=matches.length>0;
}

function renderSaved(){
  const list=document.getElementById('saved-list');
  const empty=document.getElementById('saved-empty');
  if(!list||!empty)return;
  const matches=appTopics.filter(topic=>savedTopics.includes(topic.id));
  list.innerHTML=matches.map(topicCard).join('');
  list.hidden=matches.length===0;
  empty.hidden=matches.length>0;
}

function refreshTopicViews(){
  const search=document.getElementById('topic-search');
  renderExplore(search?.value||'');
  renderSaved();
}

function showView(name,focusHeading=false){
  const tabs=[...document.querySelectorAll('.app-tab')];
  const views=[...document.querySelectorAll('.app-view')];
  if(!views.some(view=>view.dataset.view===name))return;
  for(const view of views){
    const active=view.dataset.view===name;
    view.hidden=!active;
    view.classList.toggle('is-active',active);
    if(active)view.scrollTop=0;
  }
  for(const tab of tabs){
    const active=tab.dataset.tab===name;
    tab.classList.toggle('is-current',active);
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex=active?0:-1;
  }
  if(name==='saved')renderSaved();
  if(focusHeading)document.querySelector(`[data-view="${name}"] h2`)?.focus({preventScroll:true});
}

document.addEventListener('click',event=>{
  const tab=event.target.closest('[data-tab]');
  if(tab){showView(tab.dataset.tab);return;}

  const opener=event.target.closest('[data-open-view]');
  if(opener){showView(opener.dataset.openView);return;}

  const saveButton=event.target.closest('[data-save-topic]');
  if(saveButton){
    const id=saveButton.dataset.saveTopic;
    savedTopics=savedTopics.includes(id)?savedTopics.filter(saved=>saved!==id):[...savedTopics,id];
    writeSavedTopics();
    refreshTopicViews();
  }
});

document.getElementById('topic-search')?.addEventListener('input',event=>renderExplore(event.currentTarget.value));
document.addEventListener('keydown',event=>{
  const activeTab=event.target.closest?.('.app-tab');
  if(activeTab&&(event.key==='ArrowRight'||event.key==='ArrowLeft')){
    const tabs=[...document.querySelectorAll('.app-tab')];
    const step=event.key==='ArrowRight'?1:-1;
    const next=tabs[(tabs.indexOf(activeTab)+step+tabs.length)%tabs.length];
    event.preventDefault();
    showView(next.dataset.tab);
    next.focus();
    return;
  }
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
    const input=document.getElementById('topic-search');
    if(input){event.preventDefault();showView('explore');input.focus();}
  }
  if(event.key==='Escape'&&document.activeElement?.id==='topic-search'){
    document.getElementById('topic-search').blur();
  }
});

renderExplore();
renderSaved();
showView('discover');
