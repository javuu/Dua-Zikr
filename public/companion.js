/* Islamic Companion feature hub — offline-first, private local progress. */
(function(){
  const LANGS={
    en:{title:"Islamic Companion",sub:"A growing learning and worship space — free for everyone.",daily:"Daily Sunnah",planner:"Ibadah Planner",salah:"Salah Learning",quran:"Quran Centre",hadith:"Hadith Library",names:"99 Names of Allah",knowledge:"Islamic Knowledge",stories:"Prophets & Companions",quiz:"Knowledge Quiz",ramadan:"Ramadan Companion",hajj:"Hajj & Umrah",family:"Family Learning",community:"Community Services",saved:"Saved on this device",review:"Learning note: verify detailed rulings and translations with a qualified scholar. Differences of fiqh are acknowledged; this app does not issue fatwas.",done:"Completed",reset:"Reset today",open:"Open",source:"Trusted learning links",noaccount:"No account or cloud sync. Your checklist and notes stay in this browser."},
    te:{title:"ఇస్లామిక్ సహచరుడు",sub:"అందరికీ ఉచితంగా — ఇబాదత్ మరియు ఇస్లామిక్ జ్ఞాన వేదిక.",daily:"రోజువారీ సున్నత్",planner:"ఇబాదత్ ప్రణాళిక",salah:"నమాజ్ నేర్చుకోండి",quran:"ఖుర్ఆన్ కేంద్రం",hadith:"హదీస్ గ్రంథాలయం",names:"అల్లాహ్ 99 నామాలు",knowledge:"ఇస్లామిక్ జ్ఞానం",stories:"ప్రవక్తలు మరియు సహాబాలు",quiz:"జ్ఞాన క్విజ్",ramadan:"రమదాన్ సహచరుడు",hajj:"హజ్ మరియు ఉమ్రా",family:"కుటుంబ అభ్యాసం",community:"సమాజ సేవలు",saved:"ఈ పరికరంలో భద్రపరచబడింది",review:"గమనిక: వివరణాత్మక మతపరమైన తీర్పులు, అనువాదాలను అర్హత కలిగిన ఆలిమ్‌తో నిర్ధారించండి.",done:"పూర్తయింది",reset:"ఈరోజు రీసెట్",open:"తెరవండి",source:"విశ్వసనీయ అభ్యాస లింకులు",noaccount:"ఖాతా లేదా క్లౌడ్ సింక్ లేదు. మీ వివరాలు ఈ బ్రౌజర్‌లోనే ఉంటాయి."},
    hi:{title:"इस्लामी साथी",sub:"सभी के लिए निःशुल्क इबादत और इस्लामी ज्ञान मंच।",daily:"दैनिक सुन्नत",planner:"इबादत योजना",salah:"नमाज़ सीखें",quran:"क़ुरआन केंद्र",hadith:"हदीस पुस्तकालय",names:"अल्लाह के 99 नाम",knowledge:"इस्लामी ज्ञान",stories:"पैग़म्बर और सहाबा",quiz:"ज्ञान प्रश्नोत्तरी",ramadan:"रमज़ान साथी",hajj:"हज और उमरा",family:"पारिवारिक शिक्षा",community:"सामुदायिक सेवाएँ",saved:"इस डिवाइस पर सुरक्षित",review:"नोट: विस्तृत धार्मिक फैसलों और अनुवादों की पुष्टि योग्य विद्वान से करें।",done:"पूरा",reset:"आज रीसेट",open:"खोलें",source:"विश्वसनीय अध्ययन लिंक",noaccount:"कोई खाता या क्लाउड सिंक नहीं। आपकी जानकारी इसी ब्राउज़र में रहती है।"},
    ta:{title:"இஸ்லாமிய துணை",sub:"அனைவருக்கும் இலவசமான வழிபாடு மற்றும் அறிவுத் தளம்.",daily:"தினசரி சுன்னா",planner:"இபாதத் திட்டம்",salah:"தொழுகை கற்க",quran:"குர்ஆன் மையம்",hadith:"ஹதீஸ் நூலகம்",names:"அல்லாஹ்வின் 99 திருநாமங்கள்",knowledge:"இஸ்லாமிய அறிவு",stories:"நபிமார்கள் மற்றும் ஸஹாபாக்கள்",quiz:"அறிவு வினாடி வினா",ramadan:"ரமலான் துணை",hajj:"ஹஜ் மற்றும் உம்ரா",family:"குடும்பக் கல்வி",community:"சமூக சேவைகள்",saved:"இந்தச் சாதனத்தில் சேமிக்கப்பட்டது",open:"திற",reset:"இன்றையதை மீட்டமை",source:"நம்பகமான கற்றல் இணைப்புகள்",review:"குறிப்பு: விரிவான மார்க்கத் தீர்ப்புகளையும் மொழிபெயர்ப்புகளையும் தகுதியான அறிஞரிடம் சரிபார்க்கவும்.",noaccount:"கணக்கு அல்லது கிளவுட் ஒத்திசைவு இல்லை. உங்கள் தகவல் இந்த உலாவியில் மட்டுமே இருக்கும்."},
    kn:{title:"ಇಸ್ಲಾಮಿಕ್ ಸಹಚರ",sub:"ಎಲ್ಲರಿಗೂ ಉಚಿತ ಇಬಾದತ್ ಮತ್ತು ಇಸ್ಲಾಮಿಕ್ ಜ್ಞಾನ ವೇದಿಕೆ.",daily:"ದೈನಂದಿನ ಸುನ್ನತ್",planner:"ಇಬಾದತ್ ಯೋಜನೆ",salah:"ನಮಾಝ್ ಕಲಿಯಿರಿ",quran:"ಕುರ್‌ಆನ್ ಕೇಂದ್ರ",hadith:"ಹದೀಸ್ ಗ್ರಂಥಾಲಯ",names:"ಅಲ್ಲಾಹನ 99 ನಾಮಗಳು",knowledge:"ಇಸ್ಲಾಮಿಕ್ ಜ್ಞಾನ",stories:"ಪ್ರವಾದಿಗಳು ಮತ್ತು ಸಹಾಬಾಗಳು",quiz:"ಜ್ಞಾನ ರಸಪ್ರಶ್ನೆ",ramadan:"ರಮಝಾನ್ ಸಹಚರ",hajj:"ಹಜ್ ಮತ್ತು ಉಮ್ರಾ",family:"ಕುಟುಂಬ ಕಲಿಕೆ",community:"ಸಮುದಾಯ ಸೇವೆಗಳು",saved:"ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ",open:"ತೆರೆಯಿರಿ",reset:"ಇಂದಿನದನ್ನು ಮರುಹೊಂದಿಸಿ",source:"ವಿಶ್ವಾಸಾರ್ಹ ಕಲಿಕಾ ಕೊಂಡಿಗಳು",review:"ಸೂಚನೆ: ವಿವರವಾದ ಧಾರ್ಮಿಕ ತೀರ್ಪುಗಳು ಮತ್ತು ಅನುವಾದಗಳನ್ನು ಅರ್ಹ ವಿದ್ವಾಂಸರಿಂದ ಪರಿಶೀಲಿಸಿ.",noaccount:"ಖಾತೆ ಅಥವಾ ಕ್ಲೌಡ್ ಸಿಂಕ್ ಇಲ್ಲ. ನಿಮ್ಮ ಮಾಹಿತಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ."},
    ml:{title:"ഇസ്ലാമിക സഹായി",sub:"എല്ലാവർക്കും സൗജന്യമായ ആരാധനയും വിജ്ഞാന വേദിയും.",daily:"ദൈനംദിന സുന്നത്ത്",planner:"ഇബാദത്ത് പദ്ധതി",salah:"നമസ്കാരം പഠിക്കാം",quran:"ഖുർആൻ കേന്ദ്രം",hadith:"ഹദീസ് ലൈബ്രറി",names:"അല്ലാഹുവിന്റെ 99 നാമങ്ങൾ",knowledge:"ഇസ്ലാമിക വിജ്ഞാനം",stories:"പ്രവാചകരും സ്വഹാബികളും",quiz:"വിജ്ഞാന ക്വിസ്",ramadan:"റമദാൻ സഹായി",hajj:"ഹജ്ജും ഉംറയും",family:"കുടുംബ പഠനം",community:"സാമൂഹിക സേവനങ്ങൾ",saved:"ഈ ഉപകരണത്തിൽ സൂക്ഷിച്ചു",open:"തുറക്കുക",reset:"ഇന്നത്തേത് പുനഃസജ്ജമാക്കുക",source:"വിശ്വസനീയ പഠന ലിങ്കുകൾ",review:"കുറിപ്പ്: വിശദമായ മതവിധികളും വിവർത്തനങ്ങളും യോഗ്യനായ പണ്ഡിതനോട് പരിശോധിക്കുക.",noaccount:"അക്കൗണ്ടോ ക്ലൗഡ് സമന്വയമോ ഇല്ല. നിങ്ങളുടെ വിവരങ്ങൾ ഈ ബ്രൗസറിൽ മാത്രം."}
  };
  const sections=[
    ["daily","☀️","Daily worship","A gentle daily checklist inspired by established Sunnah practices. Tick only what you personally complete.",["Pray the five obligatory prayers","Morning adhkar","Evening adhkar","Read or listen to Quran","Make istighfar and send salawat","Be kind to family and neighbours"]],
    ["planner","🗓️","Personal Ibadah Planner","Set a realistic personal intention for today. Entries are stored only on this device.",["Fajr on time","Quran reading","Daily adhkar","Learn one Islamic topic","Charity or helpful act","Review and gratitude"]],
    ["salah","🕌","Salah Learning Centre","A structured learning path. Follow a trusted local teacher for practical demonstration and differences in details.",["Wudu: learn the obligations and Sunnah from a qualified teacher","Prayer times: confirm your local mosque timetable","Salah: learn each posture and recitation step by step","Understand the meaning of Al-Fatihah and common adhkar","Learn congregation, Friday prayer and travel concessions with a scholar","Ask about missed prayers and differences in fiqh rather than guessing"]],
    ["quran","📖","Quran Reading Centre","Read Arabic and compare reliable translations. Translation is an aid to understanding, not a replacement for the Arabic Quran.",["Start with a manageable daily portion","Read a translation in your strongest language","Reflect on the meaning and context","Keep a private note of questions for a teacher"],[["Tanzil — Quran text","https://tanzil.net"],["QuranEnc — translations","https://quranenc.com"],["Quran.com — reading and audio","https://quran.com"]]],
    ["hadith","📚","Hadith of the Day & Library","Study narrations with their collection, book/chapter and grading. Avoid sharing a narration when its source or authenticity is unclear.",["Read one narration with its surrounding chapter","Check the collection and reference","Check the grading and scholarly explanation","Apply the teaching with good character"],[["Sunnah.com — hadith collections","https://sunnah.com"],["Dorar — hadith research (Arabic)","https://dorar.net"]]],
    ["names","✨","99 Names of Allah","Learn the Names with sound explanations, meanings and evidence. Do not assume every popular list has identical ordering or wording.",["Learn a small number at a time","Understand the meaning from reliable scholarship","Make dua using Names appropriate to the request","Avoid inventing meanings or fixed rituals"],[["Quran.com — Quran study","https://quran.com"],["IslamQA — scholarly articles","https://islamqa.info"]]],
    ["knowledge","🧭","Islamic Knowledge Library","A guided index. Detailed rulings can differ between recognised schools and scholars; consult a trusted local scholar.",["Aqeedah: foundations of belief","Taharah: purification and cleanliness","Fiqh: worship and everyday rulings","Akhlaq: manners, honesty and rights","Family, neighbours and community responsibilities","Islamic history and the Prophets"]],
    ["stories","🌙","Prophets & Companions","Read sourced biographies with Quranic context and authenticated reports. Distinguish established evidence from later storytelling.",["Stories of the Prophets in the Quran","The Seerah of Prophet Muhammad ﷺ","The rightly guided Caliphs","The Companions and their service","Lessons: patience, justice, mercy and trustworthiness"]],
    ["quiz","🧠","Islamic Knowledge Quiz","A small starter quiz. Questions are basic learning prompts, not a test of faith or a source of religious rulings.",["Which month is obligatory fasting observed? — Ramadan","How many obligatory daily prayers are there? — Five","What is the direction Muslims face in prayer? — The Kaaba","Which is the first chapter of the Quran? — Al-Fatihah"]],
    ["ramadan","🌙","Ramadan Companion","Prepare with worship, health, family care and community support. Local moon-sighting and fiqh details should follow your community's scholars.",["Plan suhoor and iftar responsibly","Track fasting and prayers privately","Set a realistic Quran goal","Plan sadaqah and service","Prepare for the last ten nights","Learn zakat obligations with a qualified adviser"]],
    ["hajj","🕋","Hajj & Umrah Guide","A learning checklist only. Hajj rites, timing, health, travel and individual circumstances require an accredited guide and current official instructions.",["Understand Ihram and intention","Learn the sequence of rites from an accredited guide","Study restrictions and common mistakes","Prepare travel, health and required documents","Use official Saudi guidance for current requirements"],[["Nusuk — official Hajj and Umrah platform","https://www.nusuk.sa"],["Saudi Ministry of Hajj and Umrah","https://www.haj.gov.sa"]]],
    ["family","👨‍👩‍👧","Family & Children Learning","Build gentle, age-appropriate learning through example, kindness and short sessions. Never shame children for learning mistakes.",["Practise short daily duas together","Teach kindness, honesty and respect","Read age-appropriate Seerah stories","Make a family Quran reading habit","Invite questions and learn together"]],
    ["community","🤝","Ummah Community Services","A framework for future verified local listings. No unverified mosque, charity, job or emergency listings are presented as endorsed.",["Mosque and prayer-space directory — planned verified listings","Community events — organiser-verified listings","Charity directory — registration and transparency checks","Volunteering and food support — partner-verified","Employment and skills network — identity and opportunity checks"]]
  ];
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const day=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
  const read=k=>{try{return JSON.parse(localStorage.getItem("dz-companion-"+k)||"{}")}catch{return {}}};
  const write=(k,v)=>{try{localStorage.setItem("dz-companion-"+k,JSON.stringify(v))}catch{}};
  function render(lang){
    const t=LANGS[lang]||LANGS.en, state=read("checks-"+day()), plan=read("plan-"+day()), root=document.createElement("section");
    root.className="companion-hub";
    const heading=document.createElement("div");heading.className="companion-hero";
    heading.innerHTML="<span class='companion-kicker'>A COMPLETE ISLAMIC COMPANION</span><h2>"+esc(t.title)+"</h2><p>"+esc(t.sub)+"</p><p class='companion-private'>🔒 "+esc(t.noaccount)+"</p>";
    root.append(heading);
    const progress=document.createElement("div");progress.className="companion-progress";
    const all=sections.reduce((n,s)=>n+s[4].length,0),done=Object.values(state).filter(Boolean).length;
    progress.innerHTML="<strong>"+done+" / "+all+"</strong><span>"+esc(t.done)+" · "+esc(t.saved)+"</span><div class='companion-bar'><i style='width:"+Math.round(done/all*100)+"%'></i></div>";
    root.append(progress);
    const grid=document.createElement("div");grid.className="companion-grid";
    sections.forEach((s,i)=>{
      const card=document.createElement("article");card.className="companion-card";
      card.innerHTML="<div class='companion-icon'>"+s[1]+"</div><h3>"+esc(t[s[0]]||s[2])+"</h3><p>"+esc(s[3])+"</p><button type='button' class='companion-open' data-open='"+i+"'>"+esc(t.open)+" →</button>";
      grid.append(card);
    });
    root.append(grid);
    const panel=document.createElement("div");panel.className="companion-detail";panel.id="companion-detail";
    root.append(panel);
    const note=document.createElement("p");note.className="companion-review";note.textContent=t.review;root.append(note);
    grid.addEventListener("click",e=>{
      const b=e.target.closest("[data-open]");if(!b)return;
      const s=sections[Number(b.dataset.open)],key=s[0],latest=read("checks-"+day());
      panel.innerHTML="";
      const title=document.createElement("h3");title.textContent=s[1]+" "+(t[key]||s[2]);panel.append(title);
      const desc=document.createElement("p");desc.textContent=s[3];panel.append(desc);
      if(key==="planner"){
        const input=document.createElement("textarea");input.rows=3;input.placeholder="Write a personal intention or reminder…";input.value=plan.note||"";
        input.addEventListener("change",()=>{plan.note=input.value;write("plan-"+day(),plan)});panel.append(input);
      }
      if(key==="quiz"){
        const list=document.createElement("ol");s[4].forEach(q=>{const li=document.createElement("li");li.textContent=q;list.append(li)});panel.append(list);
      }else{
        const list=document.createElement("ul");list.className="companion-checklist";
        s[4].forEach((label,n)=>{
          const li=document.createElement("li"),id=key+"-"+n,cb=document.createElement("input");cb.type="checkbox";cb.checked=!!latest[id];
          cb.addEventListener("change",()=>{const st=read("checks-"+day());st[id]=cb.checked;write("checks-"+day(),st);renderIntoProgress(root,st)});
          const span=document.createElement("span");span.textContent=label;li.append(cb,span);list.append(li);
        });panel.append(list);
      }
      if(s[5]){
        const links=document.createElement("div");links.className="companion-links";const h=document.createElement("h4");h.textContent=t.source;links.append(h);
        s[5].forEach(([label,url])=>{const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;links.append(a)});panel.append(links);
      }
      const close=document.createElement("button");close.type="button";close.className="companion-close";close.textContent="Close";close.onclick=()=>panel.replaceChildren();panel.append(close);
      panel.scrollIntoView({behavior:"smooth",block:"start"});
    });
    return root;
  }
  function renderIntoProgress(root,state){
    const p=root.querySelector(".companion-progress");if(!p)return;
    const total=sections.reduce((n,s)=>n+s[4].length,0),done=Object.values(state).filter(Boolean).length;
    p.querySelector("strong").textContent=done+" / "+total;
    p.querySelector(".companion-bar i").style.width=Math.round(done/total*100)+"%";
  }
  window.renderIslamicCompanion=render;
})();