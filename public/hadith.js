/* Sahih al-Bukhari — Arabic, English, Urdu, Tamil, Bengali, French, Indonesian, Russian and Turkish editions, plus machine-assisted Hindi, Telugu, Kannada and Malayalam.
   Text editions are served by the Unlicense-licensed Fawaz Ahmed Hadith API dataset. */
(function(){
 const API='https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1';
 const INFO=API+'/info.min.json';
 const cache=new Map();
 const style=document.createElement('style');
 style.textContent=".bukhari-index{margin:16px 0 22px;padding:16px;border:1px solid var(--line);border-radius:18px;background:var(--panel)}.bukhari-index h3{margin:0 0 7px;color:var(--accent)}.bukhari-index p{line-height:1.6}.bukhari-index input{width:100%;box-sizing:border-box;margin:8px 0 12px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--ink)}.bukhari-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-height:560px;overflow:auto}.bukhari-book{display:flex;flex-direction:column;gap:5px;padding:11px;border:1px solid var(--line);border-radius:12px;background:var(--soft);color:var(--ink);text-decoration:none;min-width:0;text-align:left}.bukhari-book strong{font-size:.86rem;line-height:1.35}.bukhari-book small{color:var(--muted);line-height:1.35}.bukhari-number{font-size:.72rem;color:var(--accent);font-weight:700}.bukhari-lookup{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}.bukhari-lookup input{flex:1 1 190px;min-width:0;margin:0}.bukhari-lookup button,.bukhari-back{padding:11px 16px;border:0;border-radius:10px;background:var(--accent);color:white;font-weight:700}.bukhari-hadith{padding:14px 0;border-top:1px solid var(--line)}.bukhari-hadith .arabic{font-family:serif;font-size:1.35rem;line-height:2.1;text-align:right;direction:rtl;white-space:normal}.bukhari-translation{margin-top:12px;padding:12px;border-radius:12px;background:var(--soft);line-height:1.85;white-space:pre-wrap}.bukhari-translation[dir=rtl]{text-align:right;font-size:1.05rem}.bukhari-language{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}.bukhari-language select{flex:1;min-width:160px;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink)}.bukhari-hadith .ref{font-size:.78rem;color:var(--accent);font-weight:700;margin-bottom:8px}.bukhari-status{color:var(--muted);padding:12px 0}.bukhari-note{font-size:.78rem;color:var(--muted);line-height:1.6}@media(max-width:560px){.bukhari-grid{grid-template-columns:1fr}}";
 document.head.append(style);
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 async function json(url){if(cache.has(url))return cache.get(url);const p=fetch(url).then(r=>{if(!r.ok)throw new Error('Hadith data could not be loaded ('+r.status+').');return r.json()});cache.set(url,p);try{return await p}catch(e){cache.delete(url);throw e}}
 function render(host){
  host.replaceChildren();
  const root=el('section','hadith-shell'),hero=el('div','hadith-hero');
  hero.append(el('h2','','Hadith Library'),el('p','','Read Sahih al-Bukhari in Arabic, book by book, or find a narration by its Hadith number.'));
  root.append(hero);
  const section=el('section','bukhari-index');
  section.append(el('h3','','Sahih al-Bukhari — 97 Books'));
  section.append(el('p','hadith-source','7,563 numbered narrations · Original Arabic text · Read directly inside this app.'));
  const language=el('div','bukhari-language'),languageLabel=el('label','','Translation language'),languageSelect=el('select','');
  [['eng','English'],['urd','اردو (Urdu)'],['tam','தமிழ் (Tamil)'],['ben','বাংলা (Bengali)'],['fra','Français (French)'],['ind','Bahasa Indonesia'],['rus','Русский (Russian)'],['tur','Türkçe (Turkish)'],['hi','हिन्दी (Hindi · machine-assisted)'],['te','తెలుగు (Telugu · machine-assisted)'],['kn','ಕನ್ನಡ (Kannada · machine-assisted)'],['ml','മലയാളം (Malayalam · machine-assisted)']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;languageSelect.append(o)});
  languageSelect.value='eng';languageLabel.append(languageSelect);language.append(languageLabel);
  const lookup=el('form','bukhari-lookup'),input=el('input','');
  input.type='number';input.min='1';input.max='7563';input.step='1';input.placeholder='Enter Hadith number (1–7,563)';input.setAttribute('aria-label','Sahih al-Bukhari Hadith number');
  const find=el('button','','Find Hadith');find.type='submit';lookup.append(input,find);
  const status=el('div','bukhari-status','Loading the verified book index…');
  const grid=el('div','bukhari-grid'),reader=el('div','');
  const note=el('p','bukhari-note','Source: Fawaz Ahmed Hadith API dataset (Unlicense). Available editions: Arabic, English, Urdu, Tamil, Bengali, French, Indonesian, Russian and Turkish. Hindi, Telugu, Kannada and Malayalam are machine-assisted translations. Please verify religious wording with a qualified scholar. Translation text is displayed alongside the original Arabic. Online access is required the first time each book is opened; successfully loaded data is cached by your browser.');
  section.append(language,lookup,status,grid,reader,note);root.append(section);host.append(root);
  let meta=null,currentSectionId=null;
  function showBooks(){
   currentSectionId=null;reader.replaceChildren();grid.hidden=false;grid.replaceChildren();
   Object.entries(meta.sections).filter(([id])=>id!=='0').forEach(([id,name])=>{
    const detail=meta.section_details[id]||{},count=detail.hadithnumber_last-detail.hadithnumber_first+1;
    const b=el('button','bukhari-book');b.type='button';b.append(el('span','bukhari-number','Book '+id),el('strong','',name),el('small','',count+' narrations'));b.addEventListener('click',()=>openBook(id));grid.append(b);
   });
   status.textContent='Choose a book, or enter a Hadith number above.';
  }
  async function openBook(id,focusNumber){
   currentSectionId=id;grid.hidden=true;reader.replaceChildren();
   const back=el('button','bukhari-back','← All 97 books');back.type='button';back.addEventListener('click',showBooks);
   reader.append(back,el('h3','',meta.sections[id]||('Book '+id)));
   const loading=el('p','bukhari-status','Loading Arabic narrations…');reader.append(loading);
   try{
    const sectionUrl=encodeURIComponent(id)+'.json';
    const selectedLang=languageSelect.value;
    const selectedIsMachine=['te','hi','kn','ml'].includes(selectedLang);
    const [data,selectedEdition]=await Promise.all([
     json(API+'/editions/ara-bukhari/sections/'+sectionUrl),
     selectedIsMachine?Promise.resolve(null):json(API+'/editions/'+selectedLang+'-bukhari/sections/'+sectionUrl)
    ]);
    const hadiths=Array.isArray(data.hadiths)?data.hadiths:[];
    const editionMaps={};
    if(selectedEdition)editionMaps[selectedLang]=new Map((selectedEdition.hadiths||[]).map(h=>[h.hadithnumber,h.text]));
    window.__bukhariEditionMaps=editionMaps;
    window.__bukhariCurrentHadiths=hadiths;
    if(!hadiths.length)throw new Error('No narrations were returned for this book.');
    loading.remove();
    hadiths.forEach(h=>{
     const card=el('article','bukhari-hadith');
     card.id='bukhari-hadith-'+h.hadithnumber;
     card.append(el('div','ref','Sahih al-Bukhari · Book '+id+' · Hadith '+h.hadithnumber));
     card.append(el('div','arabic',h.text||'Arabic text unavailable'));
     const selectedMap=editionMaps[languageSelect.value];
     const translated=el('div','bukhari-translation',selectedMap?(selectedMap.get(h.hadithnumber)||'Translation not available for this narration.'):'Select a language to load its translation.');
     translated.dataset.hadithnumber=String(h.hadithnumber);translated.dir=['urd','ben'].includes(languageSelect.value)?'rtl':'ltr';
     card.append(translated);
     reader.append(card);
    });
    if(['te','hi','kn','ml'].includes(languageSelect.value))await showSelectedTranslation();
    if(focusNumber){const target=document.getElementById('bukhari-hadith-'+focusNumber);if(target)target.scrollIntoView({behavior:'smooth',block:'start'});}
   }catch(e){loading.textContent=e.message+' Please check your internet connection and try again.';}
  }
  let translationRequest=0,translationObserver=null,translationQueue=[],translationQueueRunning=false;
  const translationStoreKey='dz-bukhari-translations-v2';
  let savedTranslations={};
  try{savedTranslations=JSON.parse(localStorage.getItem(translationStoreKey)||'{}')||{};}catch(e){savedTranslations={};}
  function saveHadithTranslation(key,value){
   savedTranslations[key]=value;
   const keys=Object.keys(savedTranslations);
   if(keys.length>500)keys.slice(0,keys.length-500).forEach(k=>delete savedTranslations[k]);
   try{localStorage.setItem(translationStoreKey,JSON.stringify(savedTranslations));}catch(e){
    savedTranslations={};try{localStorage.setItem(translationStoreKey,JSON.stringify({[key]:value}));savedTranslations[key]=value;}catch(_){}
   }
  }
  function splitHadithText(value){
   const words=String(value||'').trim().split(/\s+/).filter(Boolean),parts=[];
   let part='';
   for(const word of words){
    if(part&&part.length+word.length+1>400){parts.push(part);part=word;}
    else part=part?part+' '+word:word;
   }
   if(part)parts.push(part);
   return parts.length?parts:[''];
  }
  async function translateOneHadith(node,lang,requestId){
   const number=node.dataset.hadithnumber,key=lang+':'+number;
   if(savedTranslations[key]){
    if(requestId===translationRequest&&lang===languageSelect.value)node.textContent=savedTranslations[key];
    return;
   }
   const item=(window.__bukhariCurrentHadiths||[]).find(x=>String(x.hadithnumber)===number);
   if(!item||!item.text){node.textContent='Original narration unavailable.';return;}
   const chunks=splitHadithText(item.text),translations=[];
   for(let i=0;i<chunks.length;i+=8){
    if(requestId!==translationRequest||lang!==languageSelect.value)return;
    const batch=chunks.slice(i,i+8);
    const response=await fetch('https://dua-zikr.nexora-javeed-081121.workers.dev/api/translate',{
     method:'POST',headers:{'Content-Type':'application/json'},
     body:JSON.stringify({target:lang,texts:batch})
    });
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(result.error||('Translation service returned HTTP '+response.status));
    if(!Array.isArray(result.translations)||result.translations.length!==batch.length)throw new Error('Translation service returned an incomplete response.');
    translations.push(...result.translations);
   }
   if(requestId!==translationRequest||lang!==languageSelect.value||!node.isConnected)return;
   const translated=translations.filter(Boolean).join(' ').trim();
   if(!translated)throw new Error('Translation unavailable for this narration.');
   saveHadithTranslation(key,translated);
   node.textContent=translated;
  }
  async function drainTranslationQueue(lang,requestId){
   if(translationQueueRunning)return;
   translationQueueRunning=true;
   try{
    while(translationQueue.length&&requestId===translationRequest&&lang===languageSelect.value){
     const batch=translationQueue.splice(0,4);
     await Promise.all(batch.map(async node=>{
      try{await translateOneHadith(node,lang,requestId);}
      catch(error){if(requestId===translationRequest&&lang===languageSelect.value&&node.isConnected)node.textContent='Translation failed: '+(error&&error.message?error.message:'Please try again.');}
     }));
    }
   }finally{
    translationQueueRunning=false;
    if(translationQueue.length&&['te','hi','kn','ml'].includes(languageSelect.value))drainTranslationQueue(languageSelect.value,translationRequest);
   }
  }
  async function showSelectedTranslation(){
   const lang=languageSelect.value,nodes=[...reader.querySelectorAll('.bukhari-translation')];
   const requestId=++translationRequest;
   if(translationObserver){translationObserver.disconnect();translationObserver=null;}
   translationQueue=[];
   nodes.forEach(node=>{node.dataset.translateQueued='';});
   let map=window.__bukhariEditionMaps&&window.__bukhariEditionMaps[lang];
   if(!map&&!['te','hi','kn','ml'].includes(lang)&&currentSectionId){
    nodes.forEach(node=>{node.textContent='Loading translation…';});
    try{
     const edition=await json(API+'/editions/'+lang+'-bukhari/sections/'+encodeURIComponent(currentSectionId)+'.json');
     if(requestId!==translationRequest||lang!==languageSelect.value)return;
     map=new Map((edition.hadiths||[]).map(h=>[h.hadithnumber,h.text]));
     window.__bukhariEditionMaps[lang]=map;
    }catch(error){
     if(requestId===translationRequest)nodes.forEach(node=>{node.textContent='Could not load this translation. Please try again.';});
     return;
    }
   }
   if(map){
    nodes.forEach(node=>{const number=Number(node.dataset.hadithnumber);node.textContent=map.get(number)||'Translation not available for this narration.';node.dir=['urd','ben'].includes(lang)?'rtl':'ltr';});
    return;
   }
   if(!['te','hi','kn','ml'].includes(lang))return;
   nodes.forEach(node=>{
    node.dir='ltr';
    const key=lang+':'+node.dataset.hadithnumber;
    node.textContent=savedTranslations[key]||'Scroll to translate…';
   });
   const enqueue=node=>{
    if(node.dataset.translateQueued==='yes'||savedTranslations[lang+':'+node.dataset.hadithnumber])return;
    node.dataset.translateQueued='yes';
    node.textContent='Translating…';
    translationQueue.push(node);
    drainTranslationQueue(lang,requestId);
   };
   if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
     entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);enqueue(entry.target);}});
    },{root:null,rootMargin:'650px 0px',threshold:0});
    translationObserver=observer;
    nodes.forEach(node=>{if(!savedTranslations[lang+':'+node.dataset.hadithnumber])observer.observe(node);});
   }else{
    nodes.slice(0,8).forEach(enqueue);
   }
  }
  languageSelect.addEventListener('change',showSelectedTranslation);
  lookup.addEventListener('submit',async e=>{
   e.preventDefault();const n=Number(input.value);
   if(!Number.isInteger(n)||n<1||n>7563){input.setCustomValidity('Enter a Hadith number from 1 to 7,563.');input.reportValidity();return}
   input.setCustomValidity('');
   if(!meta){status.textContent='The book index is still loading.';return}
   const entry=Object.entries(meta.section_details).find(([id,d])=>id!=='0'&&n>=d.hadithnumber_first&&n<=d.hadithnumber_last);
   if(entry)await openBook(entry[0],n);else status.textContent='That number is not mapped to a book in this edition.';
  });
  json(INFO).then(all=>{
   const b=all&&all.bukhari&&all.bukhari.metadata;
   if(!b||!b.sections||!b.section_details)throw new Error('The Bukhari index is incomplete.');
   meta=b;showBooks();
  }).catch(e=>{status.textContent=e.message+' Reload the app to try again.'});
 }
 window.renderHadithLibrary=()=>{const host=el('div');render(host);return [host]};
})();