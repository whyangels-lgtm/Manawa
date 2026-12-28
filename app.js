(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const poses = window.MANAWA_POSES || [], sequences = window.MANAWA_SEQUENCES || [], yogaSequences = window.MANAWA_YOGA_SEQUENCES?.sequences || [];
const defaults = {feeling:"grounded", duration:15, intensity:"steady", props:["mat"], voice:false, reduceMotion:false, showRitual:true, favourites:[], excluded:[], history:[], feedback:[]};
let state = {...defaults, ...loadState()}, activeFilter="all", savedTab="favourites", currentPractice=[], currentSequence=null, currentPracticeSeconds=[], playerIndex=0, timerId=null, remaining=0, timerPaused=false, selectedFeeling="grounded", voiceSpeaking=false, voiceRun=0, activeUtterance=null;
function loadState(){try{return JSON.parse(localStorage.getItem("manawa-state")||"{}")}catch{return {}}}
function save(){localStorage.setItem("manawa-state",JSON.stringify(state))}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100)}
function showScreen(name){$$(".screen").forEach(x=>x.classList.toggle("active",x.id===name+"-screen"));$$(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.screen===name));$("#app").focus({preventScroll:true});if(name==="saved")renderSaved();if(name==="library")renderLibrary()}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.screen)));
function setChoices(container, attr, value){$$(container+" .choice").forEach(b=>b.classList.toggle("selected",b.dataset[attr]===value))}
function dateLabel(){const d=new Date();$("#today-date").textContent=d.toLocaleDateString("en-NZ",{weekday:"long",day:"numeric",month:"long"}).toUpperCase()}
const affirmations=["I can meet myself exactly where I am.","There is no perfect way to begin.","Small, kind movements are enough.","My body deserves patience, not pressure.","I can soften without needing to achieve.","I make room for the breath I have."];
function moonInfo(date=new Date()){const syn=29.530588853, known=Date.UTC(2000,0,6,18,14), days=(date.getTime()-known)/86400000, age=((days%syn)+syn)%syn, phase=age/syn;let name,icon;if(phase<.03||phase>.97){name="New moon";icon="●"}else if(phase<.22){name="Waxing crescent";icon="☽"}else if(phase<.28){name="First quarter";icon="◐"}else if(phase<.47){name="Waxing gibbous";icon="◕"}else if(phase<.53){name="Full moon";icon="○"}else if(phase<.72){name="Waning gibbous";icon="◕"}else if(phase<.78){name="Last quarter";icon="◑"}else{name="Waning crescent";icon="☾"}return {name,icon,illumination:Math.round((1-Math.cos(2*Math.PI*phase))/2*100)}}
function initToday(){dateLabel();const m=moonInfo();$("#moon-visual").innerHTML="<span>"+m.icon+"</span>";$("#moon-phase").textContent=m.name;$("#moon-illumination").textContent=m.illumination+"% illuminated";$("#today-duration").value=state.duration}
function svgFor(id){const p=poses.find(x=>x.id===id);return p?.illustration?`<img src="${p.illustration}" alt="${escapeHtml(p.alt||"Yoga pose illustration")}" loading="lazy">`:`<div class="pose-art-empty" aria-label="Illustration not yet matched">MANAWA</div>`}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function poseRow(p){return `<article class="pose-item pose-card" role="button" tabindex="0" data-card-open="${p.id}" aria-label="Open ${escapeHtml(p.name)}"><div class="pose-thumb">${svgFor(p.id)}</div><div class="pose-card-copy"><h3>${escapeHtml(p.name)}</h3><p class="pose-alt">${escapeHtml(p.sanskritName||p.alternateName||p.categoryLabel)}</p><p>${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.summary)}</p></div><button class="small-icon" data-fav="${p.id}" aria-label="Toggle favourite">${state.favourites.includes(p.id)?"♥":"♡"}</button></article>`}
function renderLibrary(){const q=($("#pose-search").value||"").toLowerCase();const list=poses.filter(p=>(activeFilter==="all"||p.category===activeFilter)&&(!q||(p.name+" "+p.summary+" "+p.categoryLabel+" "+(p.sanskritName||"")+" "+(p.alternateName||"")).toLowerCase().includes(q)));poseBrowseList=list.map(p=>p.id);$("#pose-list").innerHTML=list.length?list.map(poseRow).join(""):`<p class="empty-state">No poses found. Try another search.</p>`;bindPoseActions()}
function bindPoseActions(){ $$ ("[data-open]").forEach(b=>b.onclick=()=>openPose(b.dataset.open,poseBrowseList));$$("[data-card-open]").forEach(b=>{b.onclick=e=>{if(!e.target.closest("[data-fav]"))openPose(b.dataset.cardOpen,poseBrowseList)};b.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openPose(b.dataset.cardOpen,poseBrowseList)}}});$$ ("[data-fav]").forEach(b=>b.onclick=e=>{e.stopPropagation();toggleFav(b.dataset.fav)});}
$$(".filter[data-filter]").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;$$(".filter[data-filter]").forEach(x=>x.classList.toggle("active",x===b));renderLibrary()}));
$("#pose-search").addEventListener("input",renderLibrary);
function toggleFav(id){state.favourites=state.favourites.includes(id)?state.favourites.filter(x=>x!==id):[...state.favourites,id];save();renderLibrary();renderSaved();toast(state.favourites.includes(id)?"Added to favourites":"Removed from favourites")}
let poseBrowseList=poses.map(p=>p.id), poseBrowseIndex=0;
function openPose(id,list=null,index=null){const p=poses.find(x=>x.id===id);if(!p)return;if(list)poseBrowseList=list;poseBrowseIndex=index===null?Math.max(0,poseBrowseList.indexOf(id)):index;const label=p.sanskritName?`<p class="sanskrit-name">${escapeHtml(p.sanskritName)} <span>${escapeHtml(p.sanskritPronunciation||"")}</span></p>`:"";const alt=p.alternateName?`<p class="alternate-name">Also known as: ${escapeHtml(p.alternateName)}</p>`:"";const sections=[['About this pose',p.summary],['Benefits',p.benefits],['How to practise',p.steps],['Breathing',p.breathing],['Alignment cues',p.alignment],['Make it your own',p.modification],['Props',p.propOptions?.join(', ')||p.prop||'No props required'],['Suggested hold',p.recommendedHold],['Coming out of the pose',p.entryExit],['Safety and comfort',p.safety]];$('#pose-detail').innerHTML=`<p class="eyebrow">${escapeHtml(p.categoryLabel)}</p><h2>${escapeHtml(p.name)}</h2>${label}${alt}<div class="pose-art">${svgFor(id)}</div>${sections.map(([h,v])=>`<section class="pose-info"><h3>${h}</h3><p>${escapeHtml(v||'Not specified')}</p></section>`).join('')}<div class="detail-actions"><button class="secondary-btn" id="detail-fav">${state.favourites.includes(id)?'♥ Saved':'♡ Save pose'}</button><button class="secondary-btn" id="detail-exclude">${state.excluded.includes(id)?'Restore pose':'Exclude pose'}</button></div><div class="pose-browse-controls"><button class="secondary-btn" id="pose-prev" ${poseBrowseIndex<=0?'disabled':''}>← Previous pose</button><span>${poseBrowseIndex+1} / ${poseBrowseList.length}</span><button class="secondary-btn" id="pose-next" ${poseBrowseIndex>=poseBrowseList.length-1?'disabled':''}>Next pose →</button></div>`;$('#pose-dialog').showModal();$('#detail-fav').onclick=()=>{toggleFav(id);openPose(id,poseBrowseList)};$('#detail-exclude').onclick=()=>{state.excluded=state.excluded.includes(id)?state.excluded.filter(x=>x!==id):[...state.excluded,id];save();openPose(id,poseBrowseList);toast(state.excluded.includes(id)?'Pose excluded from future practices':'Pose restored')};$('#pose-prev').onclick=()=>openPose(poseBrowseList[poseBrowseIndex-1],poseBrowseList,poseBrowseIndex-1);$('#pose-next').onclick=()=>openPose(poseBrowseList[poseBrowseIndex+1],poseBrowseList,poseBrowseIndex+1)}
function stopVoice(){
 voiceRun++;
 if('speechSynthesis' in window){window.speechSynthesis.cancel();}
 activeUtterance=null;voiceSpeaking=false;
 const b=$('#speak-pose');if(b)b.textContent='Read instructions aloud';
}
$("#close-pose").addEventListener("click",e=>{e.preventDefault();$("#pose-dialog").close()});
$("#close-player").addEventListener("click",e=>{e.preventDefault();clearInterval(timerId);stopVoice();$("#player-dialog").close()});
["pose-dialog","player-dialog"].forEach(id=>{const dialog=$("#"+id);dialog.addEventListener("click",e=>{if(e.target===dialog){if(id==="player-dialog"){clearInterval(timerId);stopVoice()}dialog.close()}});if(id==="player-dialog")dialog.addEventListener("close",()=>{clearInterval(timerId);stopVoice()})});
$$("[data-feeling]").forEach(b=>b.addEventListener("click",()=>{selectedFeeling=b.dataset.feeling;setChoices("#feeling-choices","feeling",selectedFeeling);setChoices("#practice-feelings","feeling",selectedFeeling);state.feeling=selectedFeeling;save()}));
$("#today-duration").onchange=e=>{state.duration=+e.target.value;$("#practice-duration").value=e.target.value;save()};
$("#practice-duration").onchange=e=>{state.duration=+e.target.value;$("#today-duration").value=e.target.value;save()};
$("#practice-intensity").value=state.intensity;
$("#prop-choices").addEventListener("click",e=>{const b=e.target.closest("[data-prop]");if(!b)return;const p=b.dataset.prop;state.props=state.props.includes(p)?state.props.filter(x=>x!==p):[...state.props,p];b.classList.toggle("selected",state.props.includes(p));save()});
function generate(feeling,duration,intensity){
 const available=poses.filter(p=>!state.excluded.includes(p.id));
 const propFit=p=>!p.prop||p.prop==="mat"||state.props.includes(p.prop);
 const usable=available.filter(propFit);
 if(!usable.length)return [];
 const effortRank={gentle:0,steady:1,strong:2};
 const requested=effortRank[intensity]??1;
 const effortFit=p=>Math.abs((effortRank[p.effort]??1)-requested)<=1;
 const feelingOrder={
  grounded:["seated","floor","standing","restorative"],
  sleepy:["seated","restorative","floor","standing"],
  tender:["restorative","seated","floor","standing"],
  energised:["standing","floor","seated","restorative"],
  focused:["seated","standing","floor","restorative"],
  unsettled:["seated","floor","standing","restorative"]
 }[feeling]||["seated","floor","standing","restorative"];
 const candidates=sequences.filter(s=>s.feeling.includes(feeling)&&s.poses.some(id=>usable.some(p=>p.id===id)));
 const base=[...candidates].sort((a,b)=>Math.abs(a.minutes-duration)-Math.abs(b.minutes-duration))[0]||
   [...sequences].sort((a,b)=>Math.abs(a.minutes-duration)-Math.abs(b.minutes-duration))[0]||null;
 const targetCount=duration<=5?4:duration<=10?6:duration<=15?9:duration<=20?12:duration<=30?16:duration<=45?21:26;
 const chosen=[];
 const add=p=>{if(p&&!chosen.some(x=>x.id===p.id)&&chosen.length<targetCount)chosen.push(p)};
 // Preserve suitable poses from the closest curated sequence as the backbone.
 (base?.poses||[]).forEach(id=>add(usable.find(p=>p.id===id)));
 const pools={
  arrival:usable.filter(p=>["seated","restorative"].includes(p.category)),
  warm:usable.filter(p=>p.category==="floor"),
  main:usable.filter(p=>p.category==="standing"||p.category==="floor"),
  cool:usable.filter(p=>p.category==="seated"||p.category==="floor"),
  rest:usable.filter(p=>p.category==="restorative")
 };
 const sorted=list=>list.filter(effortFit).sort((a,b)=>a.name.localeCompare(b.name));
 // Select in a deliberate arc; use distinct poses and respect the selected intensity.
 const phases=[
  {pool:pools.arrival,count:Math.max(1,Math.round(targetCount*.17))},
  {pool:pools.warm,count:Math.max(1,Math.round(targetCount*.20))},
  {pool:pools.main,count:Math.max(2,Math.round(targetCount*.40))},
  {pool:pools.cool,count:Math.max(1,Math.round(targetCount*.13))},
  {pool:pools.rest,count:Math.max(1,targetCount)}
 ];
 for(const phase of phases){
  for(const p of sorted(phase.pool)){
   if(chosen.length>=targetCount)break;
   if(chosen.filter(x=>phase.pool.includes(x)).length<phase.count)add(p);
  }
 }
 // Fill any remaining places from the best matching category order, never by repeating a pose.
 for(const category of feelingOrder){
  for(const p of sorted(usable.filter(x=>x.category===category))){if(chosen.length>=targetCount)break;add(p)}
 }
 if(!chosen.length)return [];
 // Re-order the selected set into arrival → warm-up → main → cool-down → rest.
 const take=(cats)=>chosen.filter(p=>cats.includes(p.category));
 const used=new Set();
 const ordered=[];
 const append=list=>list.forEach(p=>{if(!used.has(p.id)){used.add(p.id);ordered.push(p)}});
 append(take(["seated","restorative"]).slice(0,Math.max(1,Math.round(targetCount*.17))));
 append(take(["floor"]).slice(0,Math.max(1,Math.round(targetCount*.20))));
 append(take(["standing","floor"]));
 append(take(["seated","floor"]));
 append(take(["restorative"]));
 append(chosen);
 currentSequence={id:"manawa-custom",title:"Your personalised MANAWA practice",description:"Built around your chosen mood, duration, intensity and available props.",minutes:duration,poses:ordered.map(p=>p.id),sequenceType:"dynamic_practice",sequenceStatus:"manawa_curated"};
 // Allocate the complete selected duration across the poses. More poses means shorter,
 // realistic holds; the first and final shapes are slightly longer for settling and rest.
 const total=duration*60;
 const weights=ordered.map((p,i)=>i===0?1.15:(i===ordered.length-1?1.35:(p.category==="restorative"?1.2:1)));
 const weightTotal=weights.reduce((a,b)=>a+b,0);
 currentPracticeSeconds=weights.map(w=>Math.floor(total*w/weightTotal));
 currentPracticeSeconds[currentPracticeSeconds.length-1]+=total-currentPracticeSeconds.reduce((a,b)=>a+b,0);
 return ordered;
}
function showGenerated(){const feeling=selectedFeeling,duration=+$("#practice-duration").value,intensity=$("#practice-intensity").value;state.duration=duration;state.intensity=intensity;state.feeling=feeling;save();currentSequence=null;currentPractice=generate(feeling,duration,intensity);const box=$("#practice-result");if(!currentPractice.length){box.hidden=false;box.innerHTML="<p>No suitable poses found with your current exclusions. Restore a pose in Saved to continue.</p>";return}box.hidden=false;box.innerHTML=`<p class="eyebrow">Your custom practice</p><h3>Your personalised MANAWA practice</h3><p>${currentPractice.length} pose steps · approximately ${Math.round(currentPracticeSeconds.reduce((a,b)=>a+b,0)/60)} minutes</p><p>${escapeHtml(currentPractice[0].summary)} Begin gently and adapt each shape to your body.</p><div class="result-actions"><button class="primary-btn" id="start-generated">Start practice ↗</button><button class="secondary-btn" id="save-sequence">Save</button></div>`;$("#start-generated").onclick=()=>startPlayer();$("#save-sequence").onclick=()=>{state.savedSequence=currentPractice.map(p=>p.id);save();toast("Practice saved on this device")};box.scrollIntoView({behavior:"smooth",block:"start"})}
 let practiceMode="dynamic", selectedCurated="morning";
$$('[data-practice-mode]').forEach(b=>b.addEventListener('click',()=>{
 practiceMode=b.dataset.practiceMode;
 $$('[data-practice-mode]').forEach(x=>x.classList.toggle('selected',x===b));
 $('#curated-practice-list').hidden=practiceMode!=='curated';
 $('#generate-practice').hidden=practiceMode==='curated';
 $('#practice-result').hidden=true;
 $('#practice-result').innerHTML='';
 currentSequence=null;currentPractice=[];currentPracticeSeconds=[];
}));
const curatedDefinitions={
 morning:{title:"Morning Wake-Up",flow:"sun-salutation-a-adapted",minutes:[15,20,30],feeling:"energised",intensity:"steady",extra:["warrior-ii","reverse-warrior","tree-pose","supported-savasana-with-bolster"]},
 evening:{title:"Evening Wind Down",minutes:[10,20,30],feeling:"sleepy",intensity:"gentle",extra:["cat-cow","thread-the-needle","reclined-figure-four","supine-twist","supported-savasana-with-bolster"]},
 sun:{title:"Sun Salutation — accessible adaptation",flow:"sun-salutation-a-adapted",minutes:[10,15,20],feeling:"energised",intensity:"steady",extra:[]},
 moon:{title:"Moon Salutation — inspired flow",flow:"moon-salutation-inspired",minutes:[10,15,20],feeling:"grounded",intensity:"gentle",extra:[]},
 vinyasa:{title:"Gentle Vinyasa Wave",flow:"gentle-vinyasa-wave",minutes:[15,20,30],feeling:"energised",intensity:"steady",extra:["warrior-ii","supported-savasana-with-bolster"]},
 restorative:{title:"Restorative Reset",minutes:[20,30],feeling:"tender",intensity:"gentle",extra:["constructive-rest-with-breath","reclined-butterfly-with-support","legs-on-chair-with-breath","supported-savasana-with-bolster"]}
};
function poseHoldSeconds(p, sequenceType){
 const raw=String(p.recommendedHold||"");
 const breathMatch=raw.match(/(\d+)\s*[–-]\s*(\d+)\s*(?:relaxed\s*)?breaths?/i)||raw.match(/(\d+)\s*(?:relaxed\s*)?breaths?/i);
 if(breathMatch){const lo=Number(breathMatch[1]),hi=Number(breathMatch[2]||breathMatch[1]);return Math.round(((lo+hi)/2)*5)}
 // Flowing and recognised sequences move with the breath; a hold is several
 // comfortable breaths, not a multi-minute static hold.
 if(sequenceType==="recognised_sequence")return 25;
 if(sequenceType==="flow_pattern")return 20;
 if(p.category==="restorative")return 120;
 if(p.category==="standing")return 25;
 return 20;
}
function buildCurated(key){
 const def=curatedDefinitions[key];if(!def)return;
 const duration=+$('#practice-duration').value;
 const available=poses.filter(p=>!state.excluded.includes(p.id)&&(!p.prop||p.prop==='mat'||state.props.includes(p.prop)));
 const byId=id=>available.find(p=>p.id===id);
 const flow=yogaSequences.find(x=>x.id===def.flow);
 let ids=flow?flow.poses.filter(id=>byId(id)):[];
 ids=ids.concat((def.extra||[]).filter(id=>byId(id)));
 if(!ids.length){toast('No suitable poses remain. Restore a pose or choose another practice.');return}
 const isRepeatable=!!flow?.repeatable;
 if(isRepeatable){
   // Repeat the complete authored flow in full rounds. The 30-second cue
   // gives each flowing shape time to settle without inventing new poses.
   const roundSeconds=ids.length*30;
   const rounds=Math.max(1,Math.round((duration*60)/roundSeconds));
   currentPractice=Array.from({length:rounds},()=>ids).flat().map(byId).filter(Boolean);
   currentPracticeSeconds=currentPractice.map(()=>30);
 }else{
   currentPractice=ids.map(byId).filter(Boolean);
   const total=duration*60;
   const weights=currentPractice.map((p,i)=>p.category==='restorative'?1.5:(i===0||i===currentPractice.length-1?1.2:1));
   const sum=weights.reduce((a,b)=>a+b,0);
   currentPracticeSeconds=weights.map(w=>Math.max(20,Math.round(total*w/sum)));
   currentPracticeSeconds[currentPracticeSeconds.length-1]+=total-currentPracticeSeconds.reduce((a,b)=>a+b,0);
 }
 currentSequence={id:'curated-'+key,title:def.title,minutes:duration,description:flow?.description||'A MANAWA curated practice.',sequenceType:flow?.type||'curated_class',sequenceStatus:flow?.status||'manawa_curated',tradition:flow?.tradition||null};
 currentSequence.minutes=Math.max(1,Math.round(currentPracticeSeconds.reduce((a,b)=>a+b,0)/60));
 showPracticeResult(flow);
}
function showPracticeResult(flow=null){
 const box=$('#practice-result');box.hidden=false;
 const label=currentSequence.sequenceStatus==='adapted'?'Accessible adaptation':currentSequence.sequenceStatus==='inspired_adaptation'?'Inspired variation':currentSequence.sequenceStatus==='manawa_curated'?'MANAWA-created flow':'Curated practice';
 const totalSeconds=currentPracticeSeconds.reduce((a,b)=>a+b,0);
 box.innerHTML=`<div class="sequence-preview-head"><p class="eyebrow">${label}</p><h3>${escapeHtml(currentSequence.title)}</h3><p>${escapeHtml(currentSequence.description||'A considered practice for today.')}</p><p class="sequence-total">${currentPractice.length} asana steps · about ${Math.max(1,Math.round(totalSeconds/60))} minutes at suggested holds</p></div><ol class="sequence-asana-list">${currentPractice.map((p,i)=>`<li><span class="sequence-asana-number">${i+1}</span><span class="sequence-asana-name">${escapeHtml(p.name)}<small>${escapeHtml(p.categoryLabel||'')}</small></span><span class="sequence-asana-time">${currentPracticeSeconds[i]} sec</span><button class="sequence-asana-open" type="button" data-preview-pose="${escapeHtml(p.id)}" aria-label="View ${escapeHtml(p.name)}">↗</button></li>`).join('')}</ol><div class="result-actions"><button class="primary-btn" id="start-generated">Start this sequence ↗</button><button class="secondary-btn" id="save-sequence">Save</button></div>`;
 box.querySelectorAll('[data-preview-pose]').forEach((b,i)=>b.onclick=()=>openPose(b.dataset.previewPose,currentPractice.map(p=>p.id),i));
 $('#start-generated').onclick=()=>startPlayer();$('#save-sequence').onclick=()=>{state.savedSequence=currentPractice.map(p=>p.id);save();toast('Practice saved on this device')};
 box.scrollIntoView({behavior:'smooth',block:'start'});
}
$$('[data-curated]').forEach(b=>b.addEventListener('click',()=>{selectedCurated=b.dataset.curated;buildCurated(selectedCurated)}));
$$('.sequence-card[data-sequence]').forEach(card=>{
 card.tabIndex=0;card.setAttribute('role','button');
 card.addEventListener('click',()=>{const key=card.dataset.sequence;selectedCurated=key;buildCurated(key)});
 card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const key=card.dataset.sequence;selectedCurated=key;buildCurated(key)}});
});
$("#generate-practice").onclick=showGenerated;$("#create-today").onclick=()=>{selectedFeeling=$(".choice.selected[data-feeling]")?.dataset.feeling||state.feeling;$("#practice-duration").value=$("#today-duration").value;showScreen("practice");showGenerated()};
 function startPlayer(){
 if(!Array.isArray(currentPractice)||currentPractice.length===0){toast('Choose or create a practice before starting.');return}
 playerIndex=0;renderPlayer();
 const dialog=$('#player-dialog');
 if(!$('#player-content').textContent.trim()){toast('Your practice could not be loaded. Please try again.');return}
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function renderPlayer(){
 stopVoice();
 const p=currentPractice[playerIndex];
 if(!p){$('#player-content').innerHTML='<p class="player-empty">Your practice has ended.</p>';return}
 remaining=Math.max(1,Number(currentPracticeSeconds[playerIndex])||30);timerPaused=false;
 $('#player-content').innerHTML=`<p class="eyebrow">Practice · ${playerIndex+1} of ${currentPractice.length}</p><div class="player-progress"><span style="width:${(playerIndex+1)/currentPractice.length*100}%"></span></div><h2>${escapeHtml(p.name)}</h2><div class="pose-art">${svgFor(p.id)}</div><p>${escapeHtml(p.steps||p.summary||'Move slowly and stay within a comfortable range.')}</p><p><strong>Try this:</strong> ${escapeHtml(p.modification||'Use a prop or reduce the range of movement as needed.')}</p><div class="timer" id="timer-display">${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}</div><button class="text-btn" id="pause-timer">Pause timer</button><div class="player-controls"><button class="secondary-btn" id="prev-pose" ${playerIndex===0?'disabled':''}>Back</button><button class="primary-btn" id="next-pose">${playerIndex===currentPractice.length-1?'Finish':'Next'} ↗</button></div><button class="text-btn" id="skip-pose">Skip this pose</button><button class="text-btn" id="speak-pose">${voiceSpeaking?'Stop voice':'Read instructions aloud'}</button>`;
 $('#prev-pose').onclick=()=>{if(playerIndex>0){clearInterval(timerId);playerIndex--;renderPlayer();$('#player-dialog').scrollTop=0}};
 $('#pause-timer').onclick=()=>{timerPaused=!timerPaused;$('#pause-timer').textContent=timerPaused?'Resume timer':'Pause timer'};
 $('#next-pose').onclick=nextPose;$('#skip-pose').onclick=nextPose;
 $('#speak-pose').onclick=()=>{if(voiceSpeaking)stopVoice();else speak(p.steps||p.summary||p.name)};
 startTimer();if(state.voice)speak(p.steps||p.summary||p.name);
}
function startTimer(){clearInterval(timerId);const display=$("#timer-display");timerId=setInterval(()=>{if(timerPaused)return;remaining=Math.max(0,remaining-1);if(display)display.textContent=String(Math.floor(remaining/60)).padStart(2,"0")+":"+String(remaining%60).padStart(2,"0");if(remaining===0)clearInterval(timerId)},1000)}
function nextPose(){clearInterval(timerId);stopVoice();if(playerIndex<currentPractice.length-1){playerIndex++;renderPlayer();$('#player-dialog').scrollTop=0}else finishPractice()}
function speak(text){
 if(!('speechSynthesis' in window)){toast("Voice guidance isn't supported in this browser");return}
 stopVoice();
 const run=voiceRun;
 const utterance=new SpeechSynthesisUtterance(String(text||''));
 activeUtterance=utterance;
 const finish=()=>{if(run!==voiceRun)return;voiceSpeaking=false;activeUtterance=null;const b=$('#speak-pose');if(b)b.textContent='Read instructions aloud'};
 utterance.onend=finish;utterance.onerror=finish;
 voiceSpeaking=true;const b=$('#speak-pose');if(b)b.textContent='Stop voice';
 window.speechSynthesis.speak(utterance);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&voiceSpeaking)stopVoice()});
window.addEventListener('pagehide',()=>{clearInterval(timerId);stopVoice()});
function finishPractice(){clearInterval(timerId);stopVoice();const completedMinutes=Math.max(1,Math.round(currentPracticeSeconds.reduce((a,b)=>a+b,0)/60));$('#player-dialog').close();state.history.unshift({date:new Date().toISOString(),poses:currentPractice.map(p=>p.id),minutes:completedMinutes,sequence:currentSequence?.id||null});state.history=state.history.slice(0,50);save();toast('Practice complete. Thank you for showing up.');showScreen('saved')}


$$(".filter[data-saved]").forEach(b=>b.onclick=()=>{savedTab=b.dataset.saved;$$(".filter[data-saved]").forEach(x=>x.classList.toggle("active",x===b));renderSaved()});
function renderSaved(){const box=$("#saved-list");if(savedTab==="history"){box.innerHTML=state.history.length?state.history.map(h=>`<article class="pose-item"><div class="pose-thumb">◌</div><div><h3>Practice completed</h3><p>${new Date(h.date).toLocaleDateString("en-NZ")} · ${h.minutes} minutes · ${h.poses.length} poses</p></div></article>`).join(""):`<p class="empty-state">Your completed practices will appear here.</p>`;return}const ids=savedTab==="favourites"?state.favourites:state.excluded;const list=ids.map(id=>poses.find(p=>p.id===id)).filter(Boolean);box.innerHTML=list.length?list.map(poseRow).join(""):`<p class="empty-state">${savedTab==="favourites"?"Save poses you love and they’ll live here.":"You haven't excluded any poses."}</p>`;bindPoseActions()}
$("#ritual-setting").checked=state.showRitual!==false;$("#ritual-setting").onchange=e=>{state.showRitual=e.target.checked;save()};
$("#voice-setting").checked=!!state.voice;$("#voice-setting").onchange=e=>{state.voice=e.target.checked;if(!state.voice)stopVoice();save()};$("#default-duration").value=state.duration;$("#default-duration").onchange=e=>{state.duration=+e.target.value;$("#today-duration").value=e.target.value;$("#practice-duration").value=e.target.value;save()};$("#motion-setting").checked=!!state.reduceMotion;$("#motion-setting").onchange=e=>{state.reduceMotion=e.target.checked;document.documentElement.style.scrollBehavior=e.target.checked?"auto":"smooth";save()};
$("#export-data").onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="manawa-backup.json";a.click();URL.revokeObjectURL(a.href)};
$("#import-data").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());state={...defaults,...d};save();toast("Backup restored");renderSaved()}catch{toast("That backup could not be read")}};
function online(){const el=$("#online-status");el.classList.toggle("offline",!navigator.onLine);el.title=navigator.onLine?"Online":"Offline — core app available"}window.addEventListener("online",online);window.addEventListener("offline",online);online();
let deferredInstall=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#install-btn").hidden=false});$("#install-btn").onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#install-btn").hidden=true}else toast("Use your browser's Add to Home Screen option")};
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("service-worker.js").catch(()=>{}));
initToday();renderLibrary();
const welcome=$("#welcome-dialog");
// Do not automatically open the welcome dialog: the app should land on Today.
// The ritual remains available for a future explicit welcome action.
if(welcome && welcome.open) welcome.close();
$("#enter-quietly").onclick=()=>{if($("#skip-ritual").checked){state.showRitual=false;save();$("#ritual-setting").checked=false;}welcome.close();};
$("#practice-duration").value=state.duration;$("#today-duration").value=state.duration;$("#practice-intensity").value=state.intensity;selectedFeeling=state.feeling;setChoices("#feeling-choices","feeling",selectedFeeling);setChoices("#practice-feelings","feeling",selectedFeeling);state.props.forEach(p=>{const b=$(`[data-prop="${p}"]`);if(b)b.classList.add("selected")});
})();
