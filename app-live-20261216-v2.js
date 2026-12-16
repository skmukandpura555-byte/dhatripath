/* DHATRIPATH — simple page routing, practice and mock-test demo */
const menuButton=document.getElementById('menuButton');
const sidebar=document.getElementById('sidebar');
const moduleView=document.getElementById('moduleView');
const pageNames={home:'Dashboard','daily-live-test':'Daily Live Test',courses:'My courses',classes:'Classes',tests:'Test series',norcet12:'NORCET-12 Test Series', 'norcet12-full-mock':'NORCET-12 Full Mock Tests','norcet12-mini':'NORCET-12 Mini Tests','norcet12-pyq':'NORCET-12 PYQ','norcet12-subject':'NORCET-12 Subject Tests','norcet12-special':'NORCET-12 Special Practice','norcet12-daily':'NORCET-12 Daily Challenge',pyqtests:'PYQ Test List',minitests:'Mini Test List',qbank:'Practice',pyq:'PYQ Exams',practicehub:'Practice Test',livehub:'Live Test',createhub:'Create Your Test',makeown:'Make Your Own Test',mypractice:'My Practice Test',dailyround:'Daily Round Test',dailyquiz:'Daily Quiz Test',assessment:'Subject Assessment Test',custommock:'Custom Mock Test',notes:'Notes & resources',exams:'All exams',updates:'Exam updates',help:'Help & support',about:'About Nursing Learning',settings:'Settings',profile:'My profile',notifications:'Notifications',admin:'Admin panel','pastehtmltest':'Paste HTML Test Code'};
const subjects=['All subjects',...["Anatomy & Physiology","Biochemistry","Nursing Foundation","Medical-Surgical Nursing","Community Health Nursing","Child Health Nursing","Obstetrics & Gynaecological Nursing","Midwifery","Mental Health Nursing","Microbiology","Pharmacology","Nutrition & Dietetics","Pathology & Genetics","Psychology","Sociology","Nursing Administration","Nursing Education","Nursing Research & Statistics","Critical Care & Emergency Nursing","Geriatric Nursing","Forensic Nursing","Nursing Informatics","Infection Prevention & Control","Environmental Hygiene","Other Speciality Nursing"].sort((a,b)=>a.localeCompare(b))];
const canonicalSubjectSet=new Set(subjects.filter(s=>s!=='All subjects'));
function normalizeNursingSubject(value){
 const raw=String(value||'').trim();if(!raw)return 'Other Speciality Nursing';
 const key=raw.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const aliases={
  'medical surgical nursing i':'Medical-Surgical Nursing','medical surgical nursing ii':'Medical-Surgical Nursing','adult health nursing':'Medical-Surgical Nursing',
  'community health nursing i':'Community Health Nursing','community health nursing ii':'Community Health Nursing','public health nursing':'Community Health Nursing',
  'obstetrics gynaecology nursing':'Obstetrics & Gynaecological Nursing','obstetrics and gynaecology nursing':'Obstetrics & Gynaecological Nursing','obstetrics gynecology nursing':'Obstetrics & Gynaecological Nursing','obstetrics and gynecology nursing':'Obstetrics & Gynaecological Nursing',
  'reproductive child health':'Child Health Nursing','reproductive and child health':'Child Health Nursing','r c h':'Child Health Nursing',
  'critical care nursing':'Critical Care & Emergency Nursing','emergency disaster nursing':'Critical Care & Emergency Nursing','emergency nursing':'Critical Care & Emergency Nursing','disaster nursing':'Critical Care & Emergency Nursing',
  'cardiovascular nursing':'Other Speciality Nursing','cardiac nursing':'Other Speciality Nursing','oncology nursing':'Other Speciality Nursing','orthopaedic nursing':'Other Speciality Nursing','orthopedic nursing':'Other Speciality Nursing','neurological nursing':'Other Speciality Nursing','nephrology urology nursing':'Other Speciality Nursing','nephrology and urology nursing':'Other Speciality Nursing','geriatric nursing':'Geriatric Nursing','palliative care nursing':'Other Speciality Nursing','general nursing':'Other Speciality Nursing','speciality nursing':'Other Speciality Nursing','specialty nursing':'Other Speciality Nursing'
 };
 if(aliases[key])return aliases[key];
 const exact=[...canonicalSubjectSet].find(x=>x.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()===key);
 if(exact)return exact;
 if(/midwifery/.test(key))return 'Midwifery';
 if(/obstetric|gynaec|gynecol|maternal/.test(key))return 'Obstetrics & Gynaecological Nursing';
 if(/child|paediatric|pediatric/.test(key))return 'Child Health Nursing';
 if(/medical surgical|med surg/.test(key))return 'Medical-Surgical Nursing';
 if(/community health|public health/.test(key))return 'Community Health Nursing';
 if(/critical care|intensive care|emergency|disaster/.test(key))return 'Critical Care & Emergency Nursing';
 return 'Other Speciality Nursing';
}
window.DHATRI_NORMALIZE_SUBJECT=normalizeNursingSubject;
const practiceQs=[];
let testQs=[];
let pIndex=0,pAnswers=[],testAnswers=[],testMarked=[],testIndex=0,testSeconds=300,testClock=null,testStarted=false,testSubmitted=false,testTitle='Nursing Mock Test',testCourseId='';
function setActive(key){document.getElementById('pageName').textContent=pageNames[key]||'Dashboard';document.querySelectorAll('[data-section]').forEach(el=>el.classList.toggle('active',el.dataset.section===key))}
function go(key){if(!pageNames[key]&&!key.startsWith('norcet12-subject-folder-')&&key!=='norcet12-subject')return;history.pushState(null,'','#'+key);render(key);window.scrollTo(0,0);sidebar?.classList.remove('open')}
function card(title,desc,href,tag='OPEN'){return '<a class="module-card" href="'+href+'"><span class="module-card-arrow">↗</span><span class="module-kicker">NURSING LEARNING</span><b>'+title+'</b><p>'+desc+'</p><span class="module-link">'+tag+' →</span></a>'}
function shell(kicker,title,desc,body){moduleView.innerHTML='<div class="module-hero"><span class="module-kicker">'+kicker+'</span><h1>'+title+'</h1><p>'+desc+'</p></div>'+body}
function dashboardPromoMarkup(){return `<section class="dh-home-banner" aria-label="DHATRIPATH Nursing Learning banner">
 <div class="dh-banner-copy"><span>YOUR NURSING JOURNEY STARTS HERE</span><h1>DHATRIPATH <b>NURSING LEARNING</b></h1><p>Aapki nursing journey, ek sahi raaste par</p><div class="dh-banner-points"><i>✓ Study Material</i><i>✓ MCQ Practice</i><i>✓ Test Series</i></div></div>
 <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85" alt="Nursing professional">
 <div class="dh-banner-stamp">CRACK<br>NORCET<br>& OTHER EXAMS</div>
 </section>
 <section class="dh-course-carousel-section"><div class="dh-course-heading"><div><span>YOUR LEARNING SPACE</span><h2>Our Courses & Test Series</h2></div><a href="#courses">Explore all →</a></div>
 <div class="dh-course-carousel"><button class="dh-course-arrow prev" type="button" aria-label="Previous courses">‹</button><div class="dh-course-track">
 <article class="dh-course-slide dh-norcet12"><span class="dh-course-tag">TEST SERIES</span><span class="dh-course-symbol">🎯</span><h3>NORCET 12</h3><h4>Test Series</h4><p>12 Test Series · Mock Tests · PYQ</p><a href="#norcet12">Start Now →</a></article>
 <article class="dh-course-slide dh-norcet13"><span class="dh-course-tag">TEST SERIES</span><span class="dh-course-symbol">🗓️</span><h3>NORCET 13</h3><h4>Test Series</h4><p>New test series is being prepared.</p><span class="dh-coming-soon">Coming Soon</span></article>
 <article class="dh-course-slide dh-lmr"><span class="dh-course-tag">COURSE</span><span class="dh-course-symbol">▶</span><h3>LMR Course</h3><h4>Complete Classes</h4><p>Lectures · Notes · Revision</p><span class="dh-coming-soon">Coming Soon</span></article>
 <article class="dh-course-slide dh-planc"><span class="dh-course-tag">PREMIUM</span><span class="dh-course-symbol">👑</span><h3>Plan C</h3><h4>Platinum</h4><p>Premium learning programme.</p><span class="dh-coming-soon">Coming Soon</span></article>
 </div><button class="dh-course-arrow next" type="button" aria-label="Next courses">›</button></div><div class="dh-course-dots" aria-hidden="true"><span class="active"></span><span></span><span></span><span></span></div></section><section id="dashboardN12Panel" class="dh-n12-inline-panel" hidden></section>`}
function initDashboardPromo(){const root=document.querySelector('#moduleView .dh-course-carousel');if(!root||root.dataset.ready)return;root.dataset.ready='1';const track=root.querySelector('.dh-course-track'),original=[...track.children],dots=[...document.querySelectorAll('.dh-course-dots span')];original.forEach(card=>track.appendChild(card.cloneNode(true)));let index=0,timer;function show(n){index=n;const width=original[0].getBoundingClientRect().width+12;track.style.transition='transform .65s cubic-bezier(.2,.75,.25,1)';track.style.transform='translateX(-'+(index*width)+'px)';dots.forEach((d,i)=>d.classList.toggle('active',i===index%original.length));if(index===original.length){window.setTimeout(()=>{track.style.transition='none';index=0;track.style.transform='translateX(0px)'},680)}}function restart(){clearInterval(timer);timer=setInterval(()=>show(index+1),4200)}root.querySelector('.prev').addEventListener('click',()=>{if(index===0){track.style.transition='none';index=original.length;track.style.transform='translateX(-'+(index*(original[0].getBoundingClientRect().width+12))+'px)'}show(Math.max(0,index-1));restart()});root.querySelector('.next').addEventListener('click',()=>{show(index+1);restart()});root.addEventListener('mouseenter',()=>clearInterval(timer));root.addEventListener('mouseleave',restart);root.addEventListener('touchstart',()=>clearInterval(timer),{passive:true});root.addEventListener('touchend',restart,{passive:true});window.addEventListener('resize',()=>{track.style.transition='none';index=0;track.style.transform='translateX(0px)'});show(0);restart()}function home(){
 const activity=(()=>{try{return JSON.parse(localStorage.getItem('dhatripath-activity-v1')||'{}')}catch(e){return {}}})();
 const reward=(()=>{try{return JSON.parse(localStorage.getItem('dhatripath-rewards-v1')||'{}')}catch(e){return {}}})();
 const days=Object.keys(activity).filter(d=>activity[d]).sort().reverse();
 let streak=0,cursor=new Date(new Date().toISOString().slice(0,10)+'T00:00:00');
 if(!activity[cursor.toISOString().slice(0,10)])cursor.setDate(cursor.getDate()-1);
 while(activity[cursor.toISOString().slice(0,10)]){streak++;cursor.setDate(cursor.getDate()-1)}
 const dashboard=dashboardPromoMarkup()+`
 <section class="dh-dashboard-bottom"><article class="dh-dashboard-panel" id="studentDashboardProgress"><b>My learning progress</b><p>Test results load ho rahe hain...</p></article>
 <article class="dh-dashboard-panel dh-streak-panel"><div class="eyebrow">YOUR DAILY MOMENTUM</div><h3>Study streak & rewards</h3><a href="#rewards" class="text-link">View rewards →</a><div style="display:flex;gap:22px;margin:16px 0"><div><strong>${streak}</strong><small style="display:block">Day streak</small></div><div><strong>${Number(reward.points)||0}</strong><small style="display:block">Learning points</small></div><div><strong>${days.length}</strong><small style="display:block">Active study days</small></div></div><p>${activity[new Date().toISOString().slice(0,10)]?'Aaj ki study activity record ho gayi. Great work!':'Aaj ek MCQ solve karke apni study activity record karein.'}</p></article>
 <article class="dh-dashboard-panel" id="studentPerformanceAnalysis"><b>Performance analysis</b><p>Practice data load ho raha hai...</p></article>
 <section class="dh-dashboard-panel dh-reviews-panel" aria-label="Student reviews"><div class="dh-reviews-heading"><div><span class="eyebrow">STUDENT REVIEWS</span><h3>Students kya kehte hain?</h3></div><span class="dh-review-stars" aria-label="5 stars">★★★★★</span></div><p class="dh-reviews-intro">DHATRIPATH ke saath apni nursing preparation ko behtar banayein.</p><div class="dh-review-list"><article class="dh-review-item"><div class="dh-review-top"><b>★★★★★</b><small>Sample review</small></div><p>Questions ki practice aur mock tests se preparation ko track karna easy ho gaya.</p><small class="dh-review-author">— DHATRIPATH Student</small></article><article class="dh-review-item"><div class="dh-review-top"><b>★★★★★</b><small>Sample review</small></div><p>Subject-wise tests se har subject ki practice karne mein help milti hai.</p><small class="dh-review-author">— DHATRIPATH Student</small></article></div><p class="dh-review-disclaimer">Sample reviews — real student feedback milne par update karein.</p></section>
 </section>`;
 moduleView.innerHTML='<section class="dh-red-dashboard-header"><div class="dh-welcome-word">WELCOME</div><a class="dh-live-test-box dh-live-test-only" id="dhDailyLiveTest" href="#tests"><span class="dh-live-pill"><i></i> LIVE TEST</span><b>Daily Live Test</b><p id="dhDailyLiveText">20 MCQ · 20 min</p><strong id="dhDailyLiveAction">START →</strong></a></section>'+dashboard;
 initDashboardPromo();
 initDailyLiveTest();
 renderStudentPerformanceAnalysis();
 loadStudentDashboardProgress();
}
let dailyLiveCountdownTimer=null;
async function initDailyLiveTest(){
 const card=document.getElementById('dhDailyLiveTest');if(!card)return;
 const copy=document.getElementById('dhDailyLiveText'),action=document.getElementById('dhDailyLiveAction');
 card.href='#daily-live-test';card.setAttribute('aria-label','Open daily live test');
 if(dailyLiveCountdownTimer)clearInterval(dailyLiveCountdownTimer);
 try{
  const live=await window.DHATRI_AUTH.listDailyLiveTest();
  if(!live){if(copy)copy.textContent='20 MCQ · 20 min';if(action)action.textContent='COMING SOON';return}
  const start=live.daily_live_starts_at?new Date(live.daily_live_starts_at).getTime():Date.now();
  const tick=()=>{const left=Math.max(0,start-Date.now());if(copy)copy.textContent=(live.questions||[]).length+' MCQ · '+Number(live.duration_minutes||20)+' min';if(action)action.textContent=left>0?'LIVE IN '+String(Math.floor(left/3600000)).padStart(2,'0')+':'+String(Math.floor(left%3600000/60000)).padStart(2,'0')+':'+String(Math.floor(left%60000/1000)).padStart(2,'0'):'START TEST →';card.classList.toggle('is-live-ready',left===0);};
  tick();dailyLiveCountdownTimer=setInterval(tick,1000);
 }catch(err){if(copy)copy.textContent='20 MCQ · 20 min';if(action)action.textContent='OPEN →'}
}


window.DHATRI_REFRESH_DASHBOARD=loadStudentDashboardProgress;
async function loadStudentDashboardProgress(){
 const target=document.getElementById('studentDashboardProgress');if(!target)return;
 const api=window.DHATRI_AUTH;
 if(!api?.getUser?.()){target.innerHTML='<b>My learning progress</b><p>Sign in karein, phir aapke saved mock test scores aur progress yahan dikhenge.</p>';return}
 target.innerHTML='<b>My learning progress</b><p>Aapke test results load ho rahe hain...</p>';
 try{
  const records=await api.getAttempts();
  if(!document.getElementById('studentDashboardProgress'))return;
  if(!records.length){target.innerHTML='<b>My learning progress</b><p>Abhi cloud par koi test save nahi hai. Test Series mein pehla mock test complete karein.</p><a href="#tests" class="text-button">Start a mock test →</a>';return}
  const average=Math.round(records.reduce((sum,item)=>sum+(Number(item.accuracy)||0),0)/records.length);
  const best=Math.max(...records.map(item=>Number(item.accuracy)||0));
  const latest=records[0];
  target.innerHTML='<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap"><b>My learning progress</b><small style="color:var(--muted)">Synced to your account</small></div><div class="test-intro-grid" style="margin-top:12px"><div class="test-info-card"><b>'+records.length+'</b><small>Tests completed</small></div><div class="test-info-card"><b>'+average+'%</b><small>Average accuracy</small></div><div class="test-info-card"><b>'+best+'%</b><small>Best accuracy</small></div></div><p style="margin:12px 0 4px"><b>Latest:</b> '+escapeHistoryText(latest.title)+' · '+Number(latest.score).toFixed(2)+' / '+latest.total+' · '+latest.accuracy+'% accuracy</p><small style="color:var(--muted)">'+new Date(latest.date).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</small><p style="margin:12px 0 0"><a href="#tests" class="text-button">View complete test history →</a></p>';
 }catch(error){target.innerHTML='<b>My learning progress</b><p>Progress load nahi ho saka. '+escapeHistoryText(error.message||'Please refresh and try again.')+'</p>'}
}
function renderStudentPerformanceAnalysis(){
 const target=document.getElementById('studentPerformanceAnalysis');if(!target)return;
 const progress=getPracticeProgress(),rows=subjects.filter(x=>x!=='All subjects').map(subject=>{const item=progress[subject]||{attempts:0,correct:0};const attempts=Number(item.attempts)||0,correct=Number(item.correct)||0;return {subject,attempts,correct,accuracy:attempts?Math.round(correct/attempts*100):0}}).filter(x=>x.attempts>0);
 if(!rows.length){target.innerHTML='<b>Performance analysis</b><p>Abhi practice data nahi hai. Question Bank mein questions solve karne ke baad subject-wise accuracy aur weak subject yahan dikhega.</p>';return}
 const weakest=[...rows].sort((a,b)=>a.accuracy-b.accuracy||b.attempts-a.attempts)[0],strongest=[...rows].sort((a,b)=>b.accuracy-a.accuracy||b.attempts-a.attempts)[0];
 const cards=rows.sort((a,b)=>a.accuracy-b.accuracy).map(x=>'<div class="subject-progress-row"><div><b>'+escapeHistoryText(x.subject)+'</b><small>'+x.correct+' correct / '+x.attempts+' attempted</small></div><div class="subject-progress-track"><span style="width:'+x.accuracy+'%"></span></div><strong>'+x.accuracy+'%</strong></div>').join('');
 target.innerHTML='<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><b>Performance analysis</b><small style="color:var(--muted)">Practice accuracy · This device</small></div><div class="test-intro-grid" style="margin:12px 0"><div class="test-info-card"><b>'+weakest.accuracy+'%</b><small>Focus subject · '+escapeHistoryText(weakest.subject)+'</small></div><div class="test-info-card"><b>'+strongest.accuracy+'%</b><small>Strong subject · '+escapeHistoryText(strongest.subject)+'</small></div><div class="test-info-card"><b>'+rows.reduce((n,x)=>n+x.attempts,0)+'</b><small>Practice attempts</small></div></div>'+cards+'<p style="margin:12px 0 0">Suggestion: '+escapeHistoryText(weakest.subject)+' ke topics par extra practice karein.</p>';
}
const PRACTICE_PROGRESS_KEY='dhatripath-practice-progress-v1';
function getPracticeProgress(){try{const data=JSON.parse(localStorage.getItem(PRACTICE_PROGRESS_KEY)||'{}');return data&&typeof data==='object'?data:{}}catch(e){return {}}}
let practicePool=practiceQs.slice(),practiceSubject='All subjects',practiceTopic='All topics',practiceSessionAnswers={};
function recordPracticeAnswer(q,answer){
 const key=q.subject+'|'+q.topic+'|'+q.q;const previous=practiceSessionAnswers[key];const wasCorrect=previous===undefined?false:previous===q.correct;const isCorrect=answer===q.correct;
 const progress=getPracticeProgress();const item=progress[q.subject]||{attempts:0,correct:0};
 if(previous===undefined)item.attempts++;
 if(previous!==undefined&&wasCorrect)item.correct--;
 if(isCorrect)item.correct++;
 progress[q.subject]=item;practiceSessionAnswers[key]=answer;
 try{localStorage.setItem(PRACTICE_PROGRESS_KEY,JSON.stringify(progress))}catch(e){}
}
function practice(){
 if(testClock){clearInterval(testClock);testClock=null}
 if(!approvedQuestionBankLoaded&&!approvedQuestionBankLoading){
  loadApprovedQuestionBank().then(()=>{if(location.hash==='#qbank'&&approvedQuestionBankLoaded)practice()});
 }
 const questionCount=practiceQs.length;
 const planNames=['NORCET 12','NORCET 13','LMR Series','Plan C Platinum'];
 const planBox='<section class="practice-plan-box"><div class="practice-section-icon">🎓</div><div><small>MY SELECTED PLAN</small><b>My learning plan</b><p>Apne enrolled course aur test package ko yahan se continue karein.</p><div class="practice-plan-pills">'+planNames.map(x=>'<span>'+x+'</span>').join('')+'</div></div><a href="#courses">View plan →</a></section>';
 const conceptual='<a class="practice-concept-card" href="#qbank"><span class="practice-concept-icon">🧠</span><span><small>CONCEPTUAL TEST PRACTICE</small><b>Conceptual Test Practice</b><em>'+questionCount+' questions available · Instant explanation</em></span><strong>Open →</strong></a>';
 const quickTiles=[['01','🌅','Daily Round Test','Roz ka mixed revision test · 20 MCQ','dailyround','tile-coral'],['02','⚡','Daily Quiz Test','Quick daily knowledge check · 20 MCQ','dailyquiz','tile-blue'],['03','📚','Subject Assessment Test','Subject choose karke assessment dein','assessment','tile-green'],['04','🏆','All PYQ Exams','AIIMS, ESIC, RRB aur anya nursing exams','pyq','tile-violet']];
 const quickPractice='<section class="practice-hub-section"><div class="practice-hub-heading"><h2>Quick Practice</h2><p>Seedha apna practice test choose karein.</p></div><div class="practice-page-grid">'+quickTiles.map(x=>'<a href="#'+x[4]+'" class="practice-page-tile '+x[5]+'"><span class="practice-tile-number">'+x[0]+'</span><i>'+x[1]+'</i><b>'+x[2]+'</b><small>'+x[3]+'</small><strong>Open page →</strong></a>').join('')+'</div></section>';
 const body=planBox+conceptual+'<section class="practice-hub-section"><div class="practice-hub-heading"><h2>Choose your practice mode</h2><p>Har option apne alag page par khulega.</p></div><div class="practice-mode-grid"><a href="#createhub" class="practice-mode-card practice-mode-self"><span>✍️</span><b>Create Your Test</b><small>Apna test banayein aur attempt karein</small><strong>Open page →</strong></a><a href="#livehub" class="practice-mode-card practice-mode-live"><span>🔴</span><b>Live Test</b><small>Scheduled aur published tests</small><strong>Open page →</strong></a></div></section>'+quickPractice;
 shell('PRACTICE CENTRE','Practice & Assessment','Apna plan dekhein aur practice ka section choose karein.',body);
}
function practiceSubpage(kicker,title,desc,content,back='qbank'){
 shell(kicker,title,desc,'<a class="practice-back-link" href="#'+back+'">← Back</a>'+content);
}
function practiceHubPage(){
 const content='<div class="practice-page-grid"><a href="#createhub" class="practice-page-tile tile-gold"><span>🛠️</span><b>Create Your Test</b><small>Apna test type aur questions select karein.</small><strong>Open page →</strong></a><a href="#mypractice" class="practice-page-tile tile-violet"><span>📊</span><b>My Practice Test</b><small>'+getTestHistory().length+' saved attempts · Score & progress.</small><strong>View history →</strong></a></div>';
 practiceSubpage('PRACTICE MODE','Practice Test','Apni preparation ke hisaab se naya test banayein ya purane results dekhein.',content);
}
function liveHubPage(){
 practiceSubpage('EXAM ARENA','Live Test','Admin ke published aur scheduled tests.', '<div id="practiceLiveTests" class="simple-published-list"><p>Live tests load ho rahe hain...</p></div>');
 loadPracticeLiveTests();
}
function createHubPage(){
 const tiles=[['01','✍️','Make Your Own Test','Apne subject, questions aur difficulty se khud ka test banayein','makeown','tile-gold'],['02','🎯','Custom Mock Test','Timed exam-style mock · 50 MCQ','custommock','tile-gold']];
 const content='<div class="practice-page-grid">'+tiles.map(x=>'<a href="#'+x[4]+'" class="practice-page-tile '+x[5]+'"><span class="practice-tile-number">'+x[0]+'</span><i>'+x[1]+'</i><b>'+x[2]+'</b><small>'+x[3]+'</small><strong>Open page →</strong></a>').join('')+'</div>';
 practiceSubpage('BUILD YOUR TEST','Create Your Test','Apna test format choose karein ya apna custom test banayein.',content,'practicehub');
}
const OWN_TESTS_KEY='nursing-learning-own-tests-v1';
const ownTestTags=['PYQ','Image Based','Case Based','Clinical Scenario','Drug Calculation','Concept Based','Nursing Procedure','All Questions'];
const ownTestSubjects=()=>subjects.filter(s=>s!=='All subjects');
function readOwnTests(){try{const x=JSON.parse(localStorage.getItem(OWN_TESTS_KEY)||'[]');return Array.isArray(x)?x:[]}catch(e){return []}}

let approvedQuestionBankLoaded=false,approvedQuestionBankLoading=false;
async function loadApprovedQuestionBank(){
 if(approvedQuestionBankLoaded||approvedQuestionBankLoading||!window.DHATRI_AUTH?.listQuestionBank)return;
 approvedQuestionBankLoading=true;
 try{
  const rows=await window.DHATRI_AUTH.listQuestionBank(false);
  const known=new Set(practiceQs.map(q=>q.questionCode).filter(Boolean));
  rows.forEach(row=>{
   if(known.has(row.question_code))return;
   const categories=Array.isArray(row.target_categories)?row.target_categories:[];
   const tags=ownTestTags.filter(tag=>tag==='All Questions'||categories.some(c=>String(c).toLowerCase().includes(tag.toLowerCase())));
   practiceQs.push({subject:normalizeNursingSubject(row.subject),topic:row.topic||'General',q:row.question,a:row.options||[],correct:Number(row.correct_index),why:row.rationale||'Explanation will be updated by the content team.',tags,categories,questionCode:row.question_code});
   known.add(row.question_code);
  });
  approvedQuestionBankLoaded=true;
 }catch(err){console.warn('Approved Question Bank could not be loaded:',err.message)}
 finally{approvedQuestionBankLoading=false}
}

function ownTestBuilderPage(){
 const tests=readOwnTests();
 if(!approvedQuestionBankLoaded&&!approvedQuestionBankLoading)loadApprovedQuestionBank().then(()=>{if(location.hash==='#makeown'&&approvedQuestionBankLoaded)ownTestBuilderPage()});
 const subjectOptions=ownTestSubjects().map(s=>'<option value="'+escapeHistoryText(s)+'">'+escapeHistoryText(s)+'</option>').join('');
 const categoryChoices=['All categories','General Question Bank','NORCET 12','NORCET 13','ESIC Nursing Officer','RRB Nursing','DSSSB Nursing','PYQ Practice','Daily Quiz','Subject Assessment','Grand Test'];
 const categoryOptions=categoryChoices.map(c=>'<option value="'+escapeHistoryText(c)+'">'+escapeHistoryText(c)+'</option>').join('');
 const tagOptions=ownTestTags.map(t=>'<label class="own-tag-option"><input type="checkbox" name="ownTags" value="'+escapeHistoryText(t)+'" '+(t==='All Questions'?'checked':'')+'><span>'+escapeHistoryText(t)+'</span></label>').join('');
 const saved=tests.length?tests.map(t=>'<article class="own-test-saved-card"><div><small>TEST ID · '+escapeHistoryText(t.id)+'</small><b>'+escapeHistoryText(t.name)+'</b><p>'+t.count+' MCQ · '+t.hours+' hr '+t.minutes+' min · '+escapeHistoryText(t.level)+' · '+escapeHistoryText(t.subject)+'</p></div><button type="button" class="own-test-attempt" data-own-attempt="'+escapeHistoryText(t.id)+'">Attempt Test →</button></article>').join(''):'<p class="own-empty-state">Abhi koi custom test nahi bana hai. Upar form fill karke pehla test banayein.</p>';
 const body='<a class="practice-back-link" href="#createhub">← Back to Create Your Test</a><form id="ownTestForm" class="own-test-form"><div class="own-test-form-head"><span>🛠️</span><div><h2>Make Your Own Test</h2><p>Apni preparation ke hisaab se test customize karein.</p></div></div><label class="own-field-label" for="ownTestName">Test name</label><input id="ownTestName" name="testName" class="own-test-input" maxlength="70" placeholder="Auto test name" value="Nursing Practice Test" required><div class="own-form-grid"><div><label class="own-field-label" for="ownQuestionCount">Total questions</label><select id="ownQuestionCount" name="count" class="own-test-input"><option>20</option><option>25</option><option>50</option><option>100</option><option>200</option></select></div><div><label class="own-field-label">Automatic test time</label><div class="own-time-fields"><input id="ownHours" name="hours" class="own-test-input" type="number" min="0" max="10" value="0"><span>hr</span><input id="ownMinutes" name="minutes" class="own-test-input" type="number" min="0" max="59" value="20"><span>min</span></div><small class="own-field-hint">Questions badalne par time automatic update hoga. Aap edit bhi kar sakte hain.</small></div></div><label class="own-field-label">Difficulty level</label><div class="own-level-grid">'+['Mild','Moderate','Difficult','Mixed'].map((v,i)=>'<label class="own-level-option"><input type="radio" name="level" value="'+v+'" '+(i===3?'checked':'')+'><span>'+['🌱','📘','🔥','⚖️'][i]+' '+v+'</span></label>').join('')+'</div><label class="own-field-label" for="ownSubject">Select subject</label><select id="ownSubject" name="subject" class="own-test-input"><option value="All subjects">All subjects</option>'+subjectOptions+'</select><label class="own-field-label" for="ownQbCategory">Question Bank / Test category</label><select id="ownQbCategory" name="category" class="own-test-input">'+categoryOptions+'</select><label class="own-field-label">Select question tags</label><div class="own-tag-grid">'+tagOptions+'</div><p class="own-field-hint">Tag-wise filtering tabhi hoga jab question bank mein us tag ka data available hoga. Abhi All Questions select karke available questions use kar sakte hain.</p><div id="ownQuestionAvailability" class="own-availability"></div><button class="own-create-button" type="submit">＋ Create Test</button></form><section class="own-saved-tests"><div class="own-saved-heading"><div><h2>My Own Tests</h2><p>'+tests.length+' test saved on this device</p></div><span>📋</span></div>'+saved+'</section>';
 practiceSubpage('CUSTOM TEST BUILDER','Make Your Own Test','Test set karein, save karein aur turant attempt karein.',body,'createhub');
 updateOwnTestTime();updateOwnQuestionAvailability();
}
function updateOwnTestTime(){
 const count=Number(document.getElementById('ownQuestionCount')?.value||20),mins=count===20?20:count===25?30:count===50?60:count===100?120:240;
 const h=document.getElementById('ownHours'),m=document.getElementById('ownMinutes');if(h&&m){h.value=Math.floor(mins/60);m.value=mins%60}
}
function selectedOwnTags(){return [...document.querySelectorAll('input[name="ownTags"]:checked')].map(x=>x.value)}
function ownQuestionPool(subject,tags,category='All categories'){
 let pool=practiceQs.filter(q=>subject==='All subjects'||normalizeNursingSubject(q.subject)===subject);
 if(category&&category!=='All categories')pool=pool.filter(q=>Array.isArray(q.categories)&&q.categories.some(c=>String(c).trim().toLowerCase()===category.trim().toLowerCase()));
 const active=tags.filter(t=>t!=='All Questions');
 if(active.length)pool=pool.filter(q=>Array.isArray(q.tags)&&active.some(t=>q.tags.some(tag=>String(tag).toLowerCase()===t.toLowerCase())));
 return pool;
}
function updateOwnQuestionAvailability(){
 const el=document.getElementById('ownQuestionAvailability');if(!el)return;
 const subject=document.getElementById('ownSubject')?.value||'All subjects',category=document.getElementById('ownQbCategory')?.value||'All categories',tags=selectedOwnTags(),pool=ownQuestionPool(subject,tags,category),count=Number(document.getElementById('ownQuestionCount')?.value||20);
 el.textContent='Available questions: '+pool.length+' · Selected: '+count+(pool.length<count?' · Selection badlein ya kam MCQs choose karein.':' · Test ready hai.');
}
async function createOwnTest(e){
 e.preventDefault();const form=e.currentTarget,button=form.querySelector('[type="submit"]'),status=document.getElementById('ownQuestionAvailability');
 if(button)button.disabled=true;
 try{
  if(!approvedQuestionBankLoaded&&typeof loadApprovedQuestionBank==='function')await loadApprovedQuestionBank();
  const fd=new FormData(form),count=Number(fd.get('count')),hours=Number(fd.get('hours')),minutes=Number(fd.get('minutes')),subject=String(fd.get('subject')||'All subjects'),category=String(fd.get('category')||'All categories'),tags=selectedOwnTags(),level=String(fd.get('level')||'Mixed'),pool=ownQuestionPool(subject,tags,category);
  if(!Number.isInteger(count)||count<1){alert('Question count sahi select karein.');return}
  if(!Number.isInteger(hours)||!Number.isInteger(minutes)||hours<0||minutes<0||minutes>59||hours*60+minutes<1){alert('Test time sahi enter karein.');return}
  if(pool.length<count){if(status)status.textContent='Is selection mein '+pool.length+' questions available hain, lekin '+count+' select kiye hain. All subjects / All categories / All Questions choose karein.';alert('Is selection mein abhi '+pool.length+' questions available hain. '+count+' questions ke liye subject, category ya tags badlein.');return}
  const name=String(fd.get('testName')||'').trim()||'Nursing Practice Test',id='NL-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  const tests=readOwnTests();tests.unshift({id,name,count,hours,minutes,subject,category,tags,level,createdAt:new Date().toISOString()});
  localStorage.setItem(OWN_TESTS_KEY,JSON.stringify(tests));ownTestBuilderPage();alert('Test created successfully! Unique Test ID: '+id);
 }catch(err){if(status)status.textContent='Test create nahi hua: '+(err.message||'Device storage error');alert('Test create nahi hua: '+(err.message||'Device storage check karein.'))}
 finally{if(button&&document.getElementById('ownTestForm'))button.disabled=false}
}
function startOwnTest(id){
 const config=readOwnTests().find(t=>t.id===id);if(!config){alert('Test nahi mila.');return}
 let pool=ownQuestionPool(config.subject,config.tags,config.category||'All categories');if(pool.length<config.count){alert('Is test ke liye question bank mein abhi sufficient questions nahi hain.');return}
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 testQs=pool.slice(0,config.count);testTitle=config.name+' · '+config.id;testCourseId='';
 testAnswers=Array(testQs.length).fill(null);testMarked=Array(testQs.length).fill(false);testIndex=0;testSeconds=(config.hours*60+config.minutes)*60;testStarted=true;testSubmitted=false;
 if(testClock)clearInterval(testClock);drawTest();
 testClock=setInterval(()=>{if(testSubmitted){clearInterval(testClock);testClock=null;return}testSeconds=Math.max(0,testSeconds-1);const el=document.getElementById('testTimer');if(el)el.textContent=formatTime(testSeconds);if(testSeconds<=0){clearInterval(testClock);testClock=null;submitTest(true)}},1000);
 window.scrollTo(0,0);
}
function myPracticePage(){
 const content=testHistoryMarkup()+'<div id="cloudTestHistory" class="module-notice"><b>Cloud test history</b><p>Loading...</p></div>';
 practiceSubpage('YOUR PERFORMANCE','My Practice Test','Aapke completed tests, scores aur progress.',content,'practicehub');
 loadCloudTestHistory();
}
function testTypePage(type){
 const cfg={
 dailyround:{k:'DAILY PRACTICE',t:'Daily Round Test',d:'Mixed nursing subjects ka daily revision round.',n:20,icon:'🌅',cls:'tile-coral'},
 dailyquiz:{k:'QUICK CHECK',t:'Daily Quiz Test',d:'Short daily quiz se apni preparation check karein.',n:20,icon:'⚡',cls:'tile-blue'},
 custommock:{k:'MOCK EXAM',t:'Custom Mock Test',d:'Timed mock test ke through exam readiness check karein.',n:50,icon:'🎯',cls:'tile-gold'}
 };
 const c=cfg[type];
 if(!c)return;
 const content='<div class="practice-detail-hero '+c.cls+'"><span>'+c.icon+'</span><small>TEST FORMAT</small><h2>'+c.t+'</h2><p>'+c.d+'</p><div class="practice-detail-meta"><b>'+c.n+' MCQ</b><b>Timed test</b><b>Instant result</b></div></div><div class="practice-start-panel"><h3>Ready to begin?</h3><p>Test start karne par timer chalega. Submit karne ke baad result aur answer review milega.</p><a class="practice-start-button" href="#start-'+c.n+'">Start '+c.t+' →</a></div>';
 practiceSubpage(c.k,c.t,c.d,content,'qbank');
}
function assessmentPage(){
 const content='<div class="practice-subject-grid">'+subjects.filter(x=>x!=='All subjects').map((x,i)=>'<a href="#subject-test-'+encodeURIComponent(x)+'" class="practice-subject-tile"><span>'+['🩺','🏥','🧬','🌍','💊'][i]+'</span><b>'+x+'</b><small>20 MCQ assessment</small><strong>Choose subject →</strong></a>').join('')+'</div>';
 practiceSubpage('SUBJECT WISE','Subject Assessment Test','Apna subject select karein. Har subject ka assessment alag se start hoga.',content,'qbank');
}
function pyqExamsPage(){
 const exams=[
 ['🏥','AIIMS NORCET','Nursing Officer Recruitment Common Eligibility Test'],
 ['🏥','ESIC Nursing Officer','Employees State Insurance Corporation'],
 ['🚆','RRB Nursing Superintendent','Railway Recruitment Board'],
 ['🏛️','DSSSB Nursing Officer','Delhi Subordinate Services Selection Board'],
 ['🏥','JIPMER Nursing Officer','Jawaharlal Institute of Postgraduate Medical Education & Research'],
 ['🏥','PGIMER Nursing Officer','Postgraduate Institute of Medical Education & Research'],
 ['🏥','KGMU Nursing Officer','King George’s Medical University'],
 ['🏥','State Staff Nurse Exams','State-level Staff Nurse / Nursing Officer recruitment'],
 ['🩺','Community Health Officer (CHO)','Central and State CHO recruitment exams'],
 ['🎓','GNM / ANM Exams','GNM and Auxiliary Nurse Midwife recruitment / entrance exams']
 ];
 const rows=exams.map((x,i)=>'<article class="admin-resource-row"><div><b>'+x[0]+' '+x[1]+'</b><small>'+x[2]+'</small></div><span>PYQ collection</span></article>').join('');
 shell('PREVIOUS YEAR QUESTIONS','PYQ Exam List','Apni target nursing exam choose karein. Exam-wise verified year papers aur questions yahan add kiye jayenge.','<a class="outline-button" href="#qbank">← Back to Practice</a><section class="practice-hub-section"><div class="practice-hub-heading"><h2>Choose Your Exam</h2><p>10 nursing exam categories</p></div><div class="pyq-exam-list">'+rows+'</div></section>');
}
async function loadPracticeLiveTests(){const el=document.getElementById('practiceLiveTests');if(!el)return;try{const rows=await window.DHATRI_AUTH.listAdminTests(false);if(!document.getElementById('practiceLiveTests'))return;el.innerHTML=rows.length?rows.map(t=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(t.title)+'</b><small>'+escapeHistoryText(t.subject)+' · '+t.questions.length+' MCQ · '+t.duration_minutes+' min</small></div><a class="primary-button" href="#custom-test-'+t.id+'">Join test →</a></article>').join(''):'<div class="module-notice"><b>Abhi koi live test scheduled nahi hai</b><p>Jab admin test publish karega, woh yahan dikh jayega.</p></div>'}catch(e){el.textContent=e.message}}

function renderPractice(){
const q=practicePool[pIndex];
const topicList=['All topics',...new Set(practiceQs.filter(x=>practiceSubject==='All subjects'||x.subject===practiceSubject).map(x=>x.topic))];
const body='<section id="studentDashboardProgress" class="dp-feature-panel practice-learning-progress"><b>My learning progress</b><p>Account progress load ho raha hai...</p></section><div class="practice-filters"><label>Subject<select id="practiceSubject">'+subjects.map(x=>'<option '+(x===practiceSubject?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label>Topic<select id="practiceTopic">'+topicList.map(x=>'<option '+(x===practiceTopic?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div>'+
'<div class="module-toolbar"><span>Question '+(pIndex+1)+' / '+practicePool.length+'</span><span>'+q.subject+' · '+q.topic+'</span></div>'+
'<section class="practice-question"><div class="test-progress"><span style="width:'+((pIndex+1)/practicePool.length*100)+'%"></span></div><h2>'+q.q+'</h2><div class="practice-options">'+q.a.map((v,i)=>'<button class="practice-option '+(pAnswers[pIndex]===i?'is-selected':'')+'" data-pick="'+i+'"><b>'+String.fromCharCode(65+i)+'</b>'+v+'</button>').join('')+'</div>'+
'<div id="practiceFeedback" class="practice-feedback" aria-live="polite">'+(pAnswers[pIndex]===undefined?'Select one answer to reveal the explanation.':(pAnswers[pIndex]===q.correct?'Correct! ':'Not quite. ')+q.why)+'</div>'+
'<div class="practice-actions"><button id="pPrev" class="outline-button" '+(pIndex===0?'disabled':'')+'>← Previous</button><span>Answered: '+pAnswers.filter(x=>x!==undefined).length+'/'+practicePool.length+'</span><button id="pSkip" class="skip-button">'+(pIndex===practicePool.length-1?'Skip & finish':'Skip →')+'</button><button id="pNext" class="primary-button">'+(pIndex===practicePool.length-1?'Finish':'Next →')+'</button></div></section>'+
'<div class="module-notice" style="margin-top:14px"><b>Learning mode</b><p>Answer select karte hi explanation dikhegi. Subject aur topic badalne par question set reset hoga.</p></div>';
shell('LEARN BY DOING','Practice Question Bank','Subject aur topic choose karke MCQs solve karein. Har answer ke saath explanation milegi.',body);
loadStudentDashboardProgress();
document.getElementById('practiceSubject').onchange=e=>{practiceSubject=e.target.value;practiceTopic='All topics';filterPractice()};
document.getElementById('practiceTopic').onchange=e=>{practiceTopic=e.target.value;filterPractice()};
moduleView.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{pAnswers[pIndex]=Number(b.dataset.pick);recordPracticeAnswer(q,pAnswers[pIndex]);renderPractice()});
document.getElementById('pPrev').onclick=()=>{if(pIndex>0){pIndex--;renderPractice()}};
document.getElementById('pNext').onclick=()=>{if(pAnswers[pIndex]===undefined){document.getElementById('practiceFeedback').textContent='Answer select karein ya Skip button dabayein.';return}if(pIndex<practicePool.length-1){pIndex++;renderPractice()}else finishPractice()};
document.getElementById('pSkip').onclick=()=>{if(pIndex<practicePool.length-1){pIndex++;renderPractice()}else finishPractice()};
}
function finishPractice(){const attempted=pAnswers.filter(x=>x!==undefined).length;const score=pAnswers.reduce((n,v,i)=>n+(v===practicePool[i].correct?1:0),0);const skipped=practicePool.length-attempted;shell('PRACTICE COMPLETE','Your score: '+score+' / '+practicePool.length,attempted+' questions attempted.','<section class="practice-question result-panel"><p>Correct: '+score+' · Incorrect: '+(attempted-score)+' · Skipped: '+skipped+'</p><button id="again" class="primary-button">Practise this set again →</button></section>');document.getElementById('again').onclick=()=>{pIndex=0;pAnswers=[];renderPractice()}}
function filterPractice(){practicePool=practiceQs.filter(q=>(practiceSubject==='All subjects'||q.subject===practiceSubject)&&(practiceTopic==='All topics'||q.topic===practiceTopic));pIndex=0;pAnswers=[];practiceSessionAnswers={};if(!practicePool.length){practicePool=practiceQs.slice()}renderPractice()}
const TEST_HISTORY_KEY='dhatripath-test-history-v1';
function getTestHistory(){
 try{const data=JSON.parse(localStorage.getItem(TEST_HISTORY_KEY)||'[]');return Array.isArray(data)?data:[]}catch(e){return []}
}
function saveTestHistory(record){
 try{
  const history=getTestHistory();history.unshift(record);
  localStorage.setItem(TEST_HISTORY_KEY,JSON.stringify(history.slice(0,50)));
  if(window.DHATRI_AUTH?.saveAttempt) window.DHATRI_AUTH.saveAttempt(record);
  return true
 }catch(e){return false}
}
function testHistoryMarkup(){
 const history=getTestHistory();
 if(!history.length)return '<section class="module-notice" style="margin-top:18px"><b>Test history</b><p>Abhi koi mock test attempt save nahi hua. Pehla test complete karne ke baad yahan aapka score dikhega.</p></section>';
 const average=Math.round(history.reduce((sum,item)=>sum+(Number(item.accuracy)||0),0)/history.length);
 const best=Math.max(...history.map(item=>Number(item.accuracy)||0));
 const rows=history.slice(0,8).map(item=>'<div class="history-row" style="display:flex;justify-content:space-between;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)"><div><b style="display:block;color:var(--ink);font-size:12px">'+item.title+'</b><small style="color:var(--muted)">'+new Date(item.date).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+' · '+item.correct+' correct, '+item.wrong+' wrong, '+item.skipped+' skipped</small></div><div style="text-align:right;white-space:nowrap"><b style="display:block;color:var(--teal)">'+Number(item.score).toFixed(2)+' / '+item.total+'</b><small style="color:var(--muted)">'+item.accuracy+'% accuracy</small></div></div>').join('');
 return '<section class="module-notice" style="margin-top:18px"><b>My test history</b><p>'+history.length+' saved attempts · Average accuracy: '+average+'% · Best accuracy: '+best+'%</p>'+rows+'<small style="display:block;margin-top:10px;color:var(--muted)">History is saved only in this browser on this device. Clearing browser data may remove it.</small></section>';
}
async function testCategoryListPage(kind){
 const isPyq=kind==='pyq',title=isPyq?'PYQ Tests':'Mini Tests',pattern=isPyq?/(\\bpyq\\b|previous year|past year)/i:/(\\bmini\\b|quick test|daily quiz)/i;
 const targetId='testCategoryList';
 practiceSubpage(isPyq?'PREVIOUS YEAR QUESTIONS':'QUICK PRACTICE',title,'Available tests ki list dekhein, phir apni pasand ka test choose karein.','<div id="'+targetId+'" class="simple-published-list"><p>Tests load ho rahe hain...</p></div>','tests');
 const el=document.getElementById(targetId);if(!el)return;
 try{
  const all=await window.DHATRI_AUTH.listAdminTests(false);
  if(!document.getElementById(targetId))return;
  const rows=all.filter(t=>pattern.test(String(t.title||'')+' '+String(t.subject||'')));
  el.innerHTML='<div class="module-notice"><b>'+rows.length+' '+(isPyq?'PYQ tests':'Mini tests')+' available</b><p>Test choose karke Start Test dabayein. Test khud se start nahi hoga.</p></div>'+(rows.length?rows.map((t,i)=>'<article class="admin-resource-row"><div><b>'+String(i+1).padStart(2,'0')+'. '+escapeHistoryText(t.title)+'</b><small>'+escapeHistoryText(t.subject||'General Nursing')+' · '+(t.questions||[]).length+' MCQ · '+Number(t.duration_minutes||0)+' min</small></div><a class="primary-button" href="#custom-test-'+encodeURIComponent(t.id)+'">Start Test →</a></article>').join(''):'<div class="module-notice"><b>Abhi koi '+(isPyq?'PYQ':'Mini')+' test publish nahi hua.</b><p>Admin Panel mein test title mein '+(isPyq?'"PYQ" ya "Previous Year"':'"Mini" ya "Quick Test"')+' likhkar publish karein. Publish hone par yahan list aur count automatically dikhenge.</p></div>');
 }catch(e){el.textContent='Test list load nahi hui: '+e.message}
}
function tests(){
 if(testClock){clearInterval(testClock);testClock=null}
 testStarted=false;testSubmitted=false;testCourseId='';
 const count=practiceQs.length;
 const subjectCards=subjects.filter(x=>x!=='All subjects').map(subject=>'<a class="simple-subject-card" href="#subject-test-'+encodeURIComponent(subject)+'"><span>'+escapeHistoryText(subject)+'</span><b>Start →</b></a>').join('');
 const categories=[
  {icon:'🏆',name:'PYQ Practice',desc:'Previous year question papers aur tests',meta:'View available PYQ tests',href:'#pyqtests',tone:'pyq'},
  {icon:'⚡',name:'Mini Test',desc:'Quick daily practice tests',meta:'View available mini tests',href:'#minitests',tone:'mini'},
  {icon:'📚',name:'Subject Wise',desc:'Nursing subjects alag-alag',meta:'Test 03 · Subject test',href:'#subject-test-Nursing%20Foundation',tone:'subject'},
  {icon:'🎯',name:'Grand Test',desc:'Full-length exam practice',meta:'Test 04 · 100 MCQ',href:'#start-100',tone:'grand'},
  {icon:'📝',name:'Mock Test',desc:'Exam jaisa timed test',meta:'Test 05 · 50 MCQ',href:'#start-50',tone:'mock'},
  {icon:'⏱️',name:'Speed Test',desc:'Time management practice',meta:'Test 06 · 20 MCQ',href:'#start-20',tone:'speed'},
  {icon:'🧠',name:'Question Bank',desc:'Available questions se practice',meta:'Test 07 · '+count+' questions',href:'#start-all',tone:'bank'},
  {icon:'📄',name:'Uploaded Tests',desc:'Admin ke published tests',meta:'Test 08 · View all',href:'#published-tests',tone:'upload'}
 ];
 const categoryCards=categories.map((c,i)=>'<a class="test-category-card test-tone-'+c.tone+'" href="'+c.href+'"><span class="test-category-number">'+String(i+1).padStart(2,'0')+'</span><span class="test-category-logo" aria-hidden="true">'+c.icon+'</span><b>'+c.name+'</b><small>'+c.desc+'</small><em>'+c.meta+'</em><strong>Open →</strong></a>').join('');
 const body=`
 <section class="simple-test-intro"><div><span>NURSING LEARNING • TEST SERIES</span><h2>Choose your test</h2><p>Apni preparation ke hisaab se category select karein.</p></div></section>
 <section class="simple-test-section"><div class="simple-test-heading"><h2>Test categories</h2><p>Har box mein test type aur number diya gaya hai.</p></div><div class="test-category-grid">${categoryCards}</div></section>
 <section class="simple-test-section"><div class="simple-test-heading"><h2>Test series packages</h2><p>Apne enrolled course ke tests dekhein</p></div><div class="simple-package-list">
 <a href="#norcet12"><b>NORCET 12</b><span>View tests →</span></a><a href="#courses"><b>NORCET 13</b><span>View tests →</span></a><a href="#courses"><b>LMR Series</b><span>View tests →</span></a><a href="#courses"><b>Plan C Platinum</b><span>View tests →</span></a>
 </div></section>
 <section class="simple-test-section"><div class="simple-test-heading"><h2>Subject-wise practice</h2><p>Apne weak subject ki practice karein</p></div><div class="simple-subject-list">${subjectCards}</div></section>


 <section class="simple-test-section"><div class="simple-test-heading"><h2>My test performance</h2><p>Apne previous results dekhein</p></div>${testHistoryMarkup()}<div id="cloudTestHistory" class="module-notice"><b>Cloud test history</b><p>Loading...</p></div></section>`;
 shell('TEST SERIES','Test Series','Apni taiyari ko regular practice se improve karein.',body);
 loadCloudTestHistory();
}


function norcet12CategoryPage(kind){
 const data={
 'full-mock':{title:'Full Mock Tests',meta:'Published test count · Test details are visible before unlocking'},
 mini:{title:'Mini Tests',meta:'Published test count · Actual MCQ count and duration shown below'},
 pyq:{title:'Previous Year Questions',meta:'Published PYQ sets · Open the folder to view available papers'},
 subject:{title:'Subject-wise Tests',meta:'Choose a subject folder to view its tests'},
 special:{title:'Special Practice',meta:'Published clinical and application-based tests'},
 daily:{title:'Daily Challenge',meta:'Published daily and weekly practice tests'}
 }[kind];
 if(!data){norcet12Page();return}
 const body='<section class="simple-test-section"><div class="simple-test-heading"><h2>'+(kind==='subject'?'Choose subject folder':'Available tests')+'</h2><p>'+(kind==='subject'?'Har subject ka apna folder hai. Folder kholkar us subject ke tests dekhein.':'Folder sabhi students dekh sakte hain. Har test alag se lock rahega jab tak course unlock na ho.')+'</p></div><div id="norcet12CategoryPublished" class="simple-published-list"><p>Tests load ho rahe hain...</p></div></section>';
 practiceSubpage('NORCET-12 TEST SERIES',data.title,data.meta,body,'norcet12');
 const el=document.getElementById('norcet12CategoryPublished');if(!el)return;
 (async()=>{
  const api=window.DHATRI_AUTH;
  const signedIn=!!api?.getUser?.();
  const admin=!!(signedIn&&await api.isAdmin());
  const paid=admin||(signedIn&&await api.hasCourseAccess('norcet12'));
  const rows=await api.listAdminTests(false);
  if(!document.getElementById('norcet12CategoryPublished'))return;
  const miniRx=/^NORCET 12 Mini Test\s+\d+/i;
  const rx=kind==='mini'?miniRx:kind==='subject'?null:kind==='full-mock'?/(full mock|grand test|mock test)/i:kind==='pyq'?/(pyq|previous year|past year|memory based)/i:kind==='special'?/(case study|clinical scenario|calculation test|ecg|lab values|emergency|priority nursing|image based)/i:/(daily challenge|revision challenge)/i;
  const found=rows.filter(t=>String(t.course_id||'').toLowerCase()==='norcet12'&&(kind==='subject'?!miniRx.test(String(t.title||'')):rx.test(String(t.title||'')))).sort((a,b)=>String(a.subject||'').localeCompare(String(b.subject||''),'en',{sensitivity:'base'})||String(a.title||'').localeCompare(String(b.title||''),'en',{numeric:true,sensitivity:'base'}));
  if(!found.length){el.innerHTML='<div class="module-notice"><b>Is folder mein abhi 0 published tests hain.</b><p>Admin Panel se test publish hote hi yahan count aur test list automatically update ho jayegi.</p></div>';return}
  const bySubject=new Map();found.forEach(t=>{const sub=t.subject||'General Nursing';if(!bySubject.has(sub))bySubject.set(sub,[]);bySubject.get(sub).push(t)});
  if(kind==='subject'){
   const allSubjects=subjects.filter(sub=>sub!=='All subjects').slice().sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'}));el.innerHTML='<div class="module-notice"><b>'+found.length+' subject tests · '+allSubjects.length+' subject folders</b><p>Sabhi nursing subjects ke folders ready hain. Jis subject mein test upload hoga, usi folder mein automatically dikhega.</p></div><div class="simple-subject-list">'+allSubjects.map(sub=>{const list=bySubject.get(sub)||[];return '<a class="simple-subject-card" href="#norcet12-subject-folder-'+encodeURIComponent(sub)+'"><span>📁 '+escapeHistoryText(sub)+'</span><b>'+list.length+' tests · Open →</b></a>'}).join('')+'</div>';
   return;
  }
  if(kind==='mini'){
   const ordered=found.slice().sort((a,b)=>{const na=Number((String(a.title).match(/Mini Test\s+(\d+)/i)||[])[1]||0),nb=Number((String(b.title).match(/Mini Test\s+(\d+)/i)||[])[1]||0);return na-nb});
   el.innerHTML='<div class="module-notice"><b>'+ordered.length+' Mini Tests available</b><p>Sabhi Mini Tests number ke order mein diye gaye hain.</p></div>'+ordered.map((t,i)=>{const num=String((String(t.title).match(/Mini Test\s+(\d+)/i)||[])[1]||i+1).padStart(2,'0');return '<article class="admin-resource-row"><div><b>'+num+'. NORCET 12 Mini Test '+num+'</b><small>'+(t.questions||[]).length+' MCQ · '+Number(t.duration_minutes||0)+' min</small></div>'+(paid?'<a class="primary-button" href="#custom-test-'+encodeURIComponent(t.id)+'">View / Start →</a>':'<a class="outline-button" href="#norcet12">🔒 Locked · Unlock course</a>')+'</article>'}).join('');
   return;
  }
  el.innerHTML='<div class="module-notice"><b>'+found.length+' tests available in this folder</b><p>'+(paid?'Admin / paid access active hai. Aap tests start kar sakte hain.':'Folder aur test details visible hain; individual tests 🔒 locked hain. Course purchase ke baad unlock honge.')+'</p></div>'+[...bySubject.entries()].map(([sub,tests])=>'<section style="margin:12px 0 20px"><h3 style="margin:8px 0;color:var(--text)">'+escapeHistoryText(sub)+' <small style="font-weight:500;color:var(--muted)">· '+tests.length+' tests</small></h3>'+tests.map((t,i)=>'<article class="admin-resource-row"><div><b>'+String(i+1).padStart(2,'0')+'. '+escapeHistoryText(t.title)+'</b><small>'+(t.questions||[]).length+' MCQ · '+Number(t.duration_minutes||0)+' min</small></div>'+(paid?'<a class="primary-button" href="#custom-test-'+encodeURIComponent(t.id)+'">View / Start →</a>':'<a class="outline-button" href="#norcet12">🔒 Locked · Unlock course</a>')+'</article>').join('')+'</section>').join('');
 })().catch(e=>{if(el)el.textContent='Tests load nahi ho paaye: '+e.message});
}
function norcet12SubjectFolderPage(subject){
  const body='<a class="outline-button" href="#norcet12-subject">← All subject folders</a><section class="simple-test-section"><div class="simple-test-heading"><h2>'+escapeHistoryText(subject)+'</h2><p>Is subject ke published tests</p></div><div id="norcet12SubjectFolderTests" class="simple-published-list"><p>Tests load ho rahe hain...</p></div></section>';
 practiceSubpage('NORCET-12 SUBJECT FOLDERS',subject+' Tests','Sirf '+escapeHistoryText(subject)+' ke tests.',''+body,'norcet12');
 const el=document.getElementById('norcet12SubjectFolderTests');if(!el)return;
 (async()=>{
  const api=window.DHATRI_AUTH, signedIn=!!api?.getUser?.(), admin=!!(signedIn&&await api.isAdmin()), paid=admin||(signedIn&&await api.hasCourseAccess('norcet12'));
  const rows=await api.listAdminTests(false);
  if(!document.getElementById('norcet12SubjectFolderTests'))return;
  const found=rows.filter(t=>String(t.course_id||'').toLowerCase()==='norcet12'&&!/^NORCET 12 Mini Test\s+\d+/i.test(String(t.title||''))&&String(t.subject||'General Nursing')===subject).sort((a,b)=>String(a.title||'').localeCompare(String(b.title||''),'en',{numeric:true,sensitivity:'base'}));
  el.innerHTML=found.length?'<div class="module-notice"><b>'+found.length+' tests available</b><p>'+(paid?'Course access active hai. Aap test start kar sakte hain.':'Test details visible hain; individual tests 🔒 locked rahenge jab tak NORCET 12 course unlock na ho.')+'</p></div>'+found.map((t,i)=>'<article class="admin-resource-row"><div><b>'+String(i+1).padStart(2,'0')+'. '+escapeHistoryText(t.title)+'</b><small>'+(t.questions||[]).length+' MCQ · '+Number(t.duration_minutes||0)+' min</small></div>'+(paid?'<a class="primary-button" href="#custom-test-'+encodeURIComponent(t.id)+'">View / Start →</a>':'<a class="outline-button" href="#norcet12">🔒 Locked · Unlock course</a>')+'</article>').join(''):'<div class="module-notice"><b>Is subject mein abhi koi test nahi hai.</b></div>';
 })().catch(e=>{if(el)el.textContent='Tests load nahi ho paaye: '+e.message});
}

function norcet12Page(){
 if(testClock){clearInterval(testClock);testClock=null}
 testStarted=false;testSubmitted=false;testCourseId='';
 // Open the same NORCET 12 course detail screen used by Courses > Explore course.
 // This keeps Description, locked Content, price and payment flow identical from both entry points.
 courses();
 Promise.resolve().then(()=>{
  const openButton=moduleView.querySelector('[data-course-open="norcet12"]');
  if(openButton)openButton.click();
 });
}

async function loadNorcet12Published(){
 const el=document.getElementById('norcet12Published');if(!el)return;
 try{const rows=await window.DHATRI_AUTH.listAdminTests(false);if(!document.getElementById('norcet12Published'))return;
 const tests=rows.filter(t=>String(t.course_id||'').toLowerCase()==='norcet12');
 el.innerHTML=tests.length?tests.map((t,i)=>'<article class="admin-resource-row"><div><b>'+String(i+1).padStart(2,'0')+'. '+escapeHistoryText(t.title)+'</b><small>'+escapeHistoryText(t.subject||'General Nursing')+' · '+(t.questions||[]).length+' MCQ · '+Number(t.duration_minutes||0)+' min</small></div><a class="primary-button" href="#custom-test-'+encodeURIComponent(t.id)+'">View instructions / Start →</a></article>').join(''):'<div class="module-notice"><b>Abhi NORCET-12 ke actual tests publish nahi hue hain.</b><p>Admin Panel mein Course = NORCET 12 select karke PDF se MCQ ya test create aur publish karein. Publish hone ke baad yahan automatically dikhenge.</p></div>';
 }catch(e){el.textContent='Tests load nahi ho paaye: '+e.message}
}

async function loadPublishedAdminTests(){const el=document.getElementById('publishedAdminTests');if(!el)return;try{const rows=(await window.DHATRI_AUTH.listAdminTests(false)).filter(t=>String(t.course_id||'').toLowerCase()==='norcet12');if(!document.getElementById('publishedAdminTests'))return;el.innerHTML=rows.length?rows.map(t=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(t.title)+'</b><small>NORCET 12 · '+escapeHistoryText(t.subject)+' · '+t.questions.length+' questions · '+t.duration_minutes+' min</small></div><a class="primary-button" href="#custom-test-'+t.id+'">Start test →</a></article>').join(''):'<p>No NORCET 12 tests published yet.</p>'}catch(e){el.textContent=e.message}}
async function loadPublishedSubjectTests(){const el=document.getElementById('publishedSubjectTests');if(!el)return;try{const rows=(await window.DHATRI_AUTH.listAdminTests(false)).filter(t=>String(t.course_id||'').toLowerCase()==='subject-wise'&&t.is_published);if(!document.getElementById('publishedSubjectTests'))return;const groups=new Map();rows.forEach(t=>{const subject=t.subject||'General Nursing';if(!groups.has(subject))groups.set(subject,[]);groups.get(subject).push(t)});el.innerHTML=rows.length?[...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([subject,tests])=>'<section style="margin:12px 0 20px"><h3 style="margin:8px 0;color:var(--text)">'+escapeHistoryText(subject)+' <small style="font-weight:500;color:var(--muted)">· '+tests.length+' tests</small></h3>'+tests.map((t,i)=>'<article class="admin-resource-row"><div><b>'+String(i+1).padStart(2,'0')+'. '+escapeHistoryText(t.title)+'</b><small>'+(t.questions||[]).length+' MCQ · '+Number(t.duration_minutes||0)+' min</small></div><a class="primary-button" href="#custom-test-'+encodeURIComponent(t.id)+'">View instructions / Start →</a></article>').join('')+'</section>').join(''):'<div class="module-notice"><b>Abhi subject-wise uploaded test nahi hai.</b><p>Admin ke published subject tests yahan dikhte hain.</p></div>'}catch(e){el.textContent=e.message}}
let pendingCustomTest=null;
async function startCustomTest(id){
 try{
  const api=window.DHATRI_AUTH;await api?.ready?.();
  const rows=await api.listAdminTests(false),r=rows.find(x=>String(x.id)===String(id));
  if(!r){alert('Test unavailable');return}if(r.is_daily_live&&r.daily_live_starts_at&&Date.now()<new Date(r.daily_live_starts_at).getTime()){alert('Daily Live Test abhi start nahi hua hai. Countdown khatam hone ke baad hi start hoga.');go('daily-live-test');return}
  if(r.course_id&&r.course_id!=='subject-wise'&&!(api.getUser?.()&&await api.isAdmin())&&!(await api.hasCourseAccess(r.course_id))){alert('Is course test ko start karne ke liye pehle course purchase karein.');go('courses');return}
  const questions=(r.questions||[]).map(q=>({subject:q.subject||r.subject||'General Nursing',topic:q.topic||'',q:q.question,a:q.options,correct:Number(q.correct),why:q.explanation||'Explanation not added.'}));
  if(!questions.length||questions.some(q=>!q.q||!Array.isArray(q.a)||q.a.length!==4||!Number.isInteger(q.correct)||q.correct<0||q.correct>3)){alert('Test data incomplete');return}
  pendingCustomTest={...r,questions};
  history.pushState({dhatripathTest:true},'','#custom-test-'+encodeURIComponent(id));
  showCustomTestInstructions(pendingCustomTest);
 }catch(e){alert(e.message)}
}
function showCustomTestInstructions(r){
 const n=r.questions.length,mins=Math.max(1,Number(r.duration_minutes)||20);
 const body='<section class="exam-instructions-wrap"><div class="exam-instructions-banner"><span class="exam-live-pill">TIMED EXAMINATION</span><h2>'+escapeHistoryText(r.title)+'</h2><p>Kripya test shuru karne se pehle sabhi instructions dhyan se padh lein.</p></div><div class="exam-info-grid"><div class="exam-info-tile"><small>TOTAL QUESTIONS</small><b>'+n+'</b></div><div class="exam-info-tile"><small>TIME LIMIT</small><b>'+mins+' min</b></div><div class="exam-info-tile"><small>MAXIMUM MARKS</small><b>'+n+'</b></div><div class="exam-info-tile"><small>QUESTION TYPE</small><b>Single choice</b></div></div><section class="exam-rule-card"><h3>Marking scheme</h3><div class="exam-rule-row"><span class="exam-rule-plus">+1</span><div><b>Correct answer</b><small>Har sahi jawab par 1 mark milega.</small></div></div><div class="exam-rule-row"><span class="exam-rule-minus">−⅓</span><div><b>Incorrect answer</b><small>Har galat jawab par ⅓ mark deduct hoga.</small></div></div><div class="exam-rule-row"><span class="exam-rule-zero">0</span><div><b>Unattempted question</b><small>Chhode gaye question par koi negative marking nahi.</small></div></div></section><section class="exam-rule-card"><h3>Important instructions</h3><ol class="exam-instruction-list"><li>Start Test dabate hi timer shuru ho jayega.</li><li>Har screen par ek question dikhega. Next aur Previous se move kar sakte hain.</li><li>Question palette se kisi bhi question par seedha ja sakte hain.</li><li>Mark for Review se question ko baad mein check karne ke liye flag kar sakte hain.</li><li>Skip karne par current question unanswered rahega; baad mein palette se wapas aa sakte hain.</li><li>Time khatam hone par test automatically submit ho jayega.</li><li>Submit ke baad score, right/wrong/skipped count aur answer explanations dikhenge.</li></ol></section><div class="exam-start-footer"><p>Ensure karein ki aapke paas '+mins+' minutes uninterrupted time available ho.</p><button id="beginCustomTest" class="primary-button">I understand — Start Test →</button><button id="cancelCustomTest" class="outline-button">← Back to test list</button></div></section>';
 shell('TEST INSTRUCTIONS','Before you begin','Exam rules aur marking scheme review karein.',body);
 document.getElementById('beginCustomTest').onclick=()=>beginCustomTest();
 document.getElementById('cancelCustomTest').onclick=()=>{pendingCustomTest=null;go('norcet12-full-mock')};
 window.scrollTo(0,0);
}
function beginCustomTest(){
 const r=pendingCustomTest;if(!r)return;
 testQs=r.questions;testTitle=r.title;testCourseId=r.course_id||'';
 testAnswers=Array(testQs.length).fill(null);testMarked=Array(testQs.length).fill(false);
 testIndex=0;testSeconds=Math.max(1,Number(r.duration_minutes)||20)*60;
 testStarted=true;testSubmitted=false;
 if(testClock)clearInterval(testClock);
 history.pushState({dhatripathTest:true},'','#exam-live-'+encodeURIComponent(r.id));
 drawTest();window.scrollTo(0,0);
 testClock=setInterval(()=>{
  if(testSubmitted){clearInterval(testClock);testClock=null;return}
  testSeconds=Math.max(0,testSeconds-1);
  const el=document.getElementById('testTimer');if(el)el.textContent=formatTime(testSeconds);
  if(testSeconds===0){clearInterval(testClock);testClock=null;submitTest(true)}
 },1000);
}
async function loadCloudTestHistory(){
 const target=document.getElementById('cloudTestHistory');if(!target)return;
 const authApi=window.DHATRI_AUTH;
 if(!authApi?.getUser?.()){target.innerHTML='<b>Cloud test history</b><p>Apne account mein sign in karein. Login ke baad yahan aapke cloud-saved attempts dikhenge.</p>';return}
 target.innerHTML='<b>Cloud test history</b><p>Cloud se aapke attempts load ho rahe hain...</p>';
 try{
  const records=await authApi.getAttempts();
  if(!document.getElementById('cloudTestHistory'))return;
  if(!records.length){target.innerHTML='<b>Cloud test history</b><p>Abhi account mein koi test attempt save nahi hai. Agla mock test complete karne par yahan dikhega.</p>';return}
  const average=Math.round(records.reduce((sum,item)=>sum+(Number(item.accuracy)||0),0)/records.length);
  const best=Math.max(...records.map(item=>Number(item.accuracy)||0));
  const rows=records.slice(0,20).map(item=>'<div class="history-row" style="display:flex;justify-content:space-between;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)"><div><b style="display:block;color:var(--ink);font-size:12px">'+escapeHistoryText(item.title)+'</b><small style="color:var(--muted)">'+new Date(item.date).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+' · '+item.correct+' correct, '+item.wrong+' wrong, '+item.skipped+' skipped</small></div><div style="text-align:right;white-space:nowrap"><b style="display:block;color:var(--teal)">'+Number(item.score).toFixed(2)+' / '+item.total+'</b><small style="color:var(--muted)">'+item.accuracy+'% accuracy</small></div></div>').join('');
  target.innerHTML='<b>My cloud test history</b><p>'+records.length+' saved attempts · Average accuracy: '+average+'% · Best accuracy: '+best+'%</p>'+rows+'<small style="display:block;margin-top:10px;color:var(--muted)">Ye results aapke signed-in account se Supabase par load hue hain.</small>';
 }catch(error){target.innerHTML='<b>Cloud test history</b><p>History load nahi ho saki. '+escapeHistoryText(error.message||'Please try again.')+'</p>'}
}
function escapeHistoryText(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
function startTest(count=20,subject='All subjects'){
 if(testClock){clearInterval(testClock);testClock=null}
 const pool=practiceQs.filter(q=>subject==='All subjects'||q.subject===subject);
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 const selectedCount=Math.min(Math.max(1,Number(count)||20),pool.length);
 testQs=pool.slice(0,selectedCount);
 testTitle=subject==='All subjects'?selectedCount+'-Question Nursing Mock Test':subject+' · '+selectedCount+'-Question Mock Test';
 testAnswers=Array(testQs.length).fill(null);testMarked=Array(testQs.length).fill(false);
 testIndex=0;testSeconds=selectedCount*60;testStarted=true;testSubmitted=false;
 drawTest();
 testClock=setInterval(()=>{
  if(testSubmitted){clearInterval(testClock);testClock=null;return}
  testSeconds=Math.max(0,testSeconds-1);
  const el=document.getElementById('testTimer');if(el)el.textContent=formatTime(testSeconds);
  if(testSeconds<=0){clearInterval(testClock);testClock=null;submitTest(true)}
 },1000)
}
function formatTime(s){return Math.floor(Math.max(0,s)/60).toString().padStart(2,'0')+':'+(Math.max(0,s)%60).toString().padStart(2,'0')}
function drawTest(){
 if(testSubmitted)return;
 const q=testQs[testIndex];
 const answered=testAnswers.filter(v=>v!==null).length;
 const marked=testMarked.filter(Boolean).length;
 const nav=testQs.map((_,i)=>{
  const cls=[i===testIndex?'current':'',testAnswers[i]!==null?'answered':'',testMarked[i]?'marked':''].filter(Boolean).join(' ');
  return '<button class="test-number '+cls+'" data-q="'+i+'" aria-label="Question '+(i+1)+'">'+(i+1)+(testMarked[i]?'<i>★</i>':'')+'</button>'
 }).join('');
 const body='<div class="test-topline test-topline-compact"><span class="test-position">QUESTION <b>'+(testIndex+1)+' / '+testQs.length+'</b></span><div class="test-timer-wrap"><small>TIME LEFT</small><b id="testTimer">'+formatTime(testSeconds)+'</b></div></div>'+
 '<div class="test-status-strip"><span>Answered <b>'+answered+'</b></span><span>Marked <b>'+marked+'</b></span><span>Remaining <b>'+(testQs.length-answered)+'</b></span></div>'+
 '<div class="test-number-strip" aria-label="Question navigation">'+nav+'</div><div class="test-layout"><section class="practice-question test-question-card"><div class="module-toolbar"><span>QUESTION '+String(testIndex+1).padStart(2,'0')+'</span><span>'+q.subject+'</span></div><div class="test-progress"><span style="width:'+((testIndex+1)/testQs.length*100)+'%"></span></div><h2>'+q.q+'</h2><div class="practice-options">'+q.a.map((v,i)=>'<button class="practice-option '+(testAnswers[testIndex]===i?'is-selected':'')+'" data-test-pick="'+i+'"><b>'+String.fromCharCode(65+i)+'</b>'+v+'</button>').join('')+'</div>'+
 '<div class="test-question-actions"><button id="markQuestion" class="outline-button '+(testMarked[testIndex]?'is-marked':'')+'">'+(testMarked[testIndex]?'★ Marked for Review':'☆ Mark for Review')+'</button><button id="clearAnswer" class="text-button" '+(testAnswers[testIndex]===null?'disabled':'')+'>Clear response</button></div>'+
 '<div class="practice-actions"><button id="testPrev" class="outline-button" '+(testIndex===0?'disabled':'')+'>← Previous</button><button id="skipQuestion" class="outline-button">Skip →</button><button id="testNext" class="primary-button">'+(testIndex===testQs.length-1?'Review & Submit':'Save & Next →')+'</button></div></section>'+
 '<div class="test-submit-row"><span>Answered: <b>'+answered+'</b> / '+testQs.length+'</span><button id="submitTest" class="primary-button submit-test-button">Submit test →</button></div>';
 moduleView.innerHTML=body;
 moduleView.querySelectorAll('[data-test-pick]').forEach(b=>b.onclick=()=>{testAnswers[testIndex]=Number(b.dataset.testPick);drawTest()});
 moduleView.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{testIndex=Number(b.dataset.q);drawTest()});
 document.getElementById('testPrev').onclick=()=>{if(testIndex>0){testIndex--;drawTest()}};
 document.getElementById('testNext').onclick=()=>{if(testIndex<testQs.length-1){testIndex++;drawTest()}else showSubmitReview()};
 document.getElementById('skipQuestion').onclick=()=>{if(testIndex<testQs.length-1){testIndex++;drawTest()}else showSubmitReview()};
 document.getElementById('markQuestion').onclick=()=>{testMarked[testIndex]=!testMarked[testIndex];drawTest()};
 document.getElementById('clearAnswer').onclick=()=>{testAnswers[testIndex]=null;drawTest()};
 document.getElementById('submitTest').onclick=showSubmitReview
}
function showSubmitReview(){
 const answered=testAnswers.filter(v=>v!==null).length,marked=testMarked.filter(Boolean).length,unanswered=testQs.length-answered;
 const body='<section class="submit-review-card"><div class="submit-review-icon">✓</div><span class="exam-live-pill">FINAL SUBMISSION</span><h2>Are you ready to submit?</h2><p>Submit karne se pehle apne attempt ka summary check kar lein. Submit ke baad answers edit nahi honge.</p><div class="submit-check-grid"><div><b>'+answered+'</b><small>Attempted</small></div><div><b>'+unanswered+'</b><small>Unanswered</small></div><div><b>'+marked+'</b><small>Marked for review</small></div></div>'+(unanswered?'<div class="submit-warning">⚠️ '+unanswered+' question(s) unanswered hain. Kya aap phir bhi submit karna chahte hain?</div>':'<div class="submit-success">✓ Sabhi questions attempt kiye gaye hain.</div>')+'<div class="submit-review-actions"><button id="backToTest" class="outline-button">← Return to test</button><button id="confirmSubmit" class="primary-button">Submit final test →</button></div></section>';
 shell('FINAL CHECK','Review your attempt','Ek aakhri nazar daal lein.',body);
 document.getElementById('backToTest').onclick=()=>drawTest();
 document.getElementById('confirmSubmit').onclick=()=>submitTest(false);
 window.scrollTo(0,0)
}
function submitTest(auto=false){
 if(testSubmitted)return;
 testSubmitted=true;
 if(testClock){clearInterval(testClock);testClock=null}
 const correct=testAnswers.reduce((n,v,i)=>n+(v===testQs[i].correct?1:0),0);
 const attempted=testAnswers.filter(v=>v!==null).length;
 const wrong=attempted-correct;
 const skipped=testQs.length-attempted;
 const score=correct-wrong/3;
 const accuracy=attempted?Math.round(correct/attempted*100):0;
 const topicStats={},subjectStats={};
 testQs.forEach((q,i)=>{const subject=q.subject||'General',topic=q.topic||'General';[[subjectStats,subject],[topicStats,subject+' · '+topic]].forEach(([group,key])=>{if(!group[key])group[key]={total:0,correct:0,wrong:0,skipped:0};group[key].total++;if(testAnswers[i]===null)group[key].skipped++;else if(testAnswers[i]===q.correct)group[key].correct++;else group[key].wrong++})});
 Object.values(topicStats).forEach(x=>x.accuracy=x.total?Math.round(x.correct/x.total*100):0);Object.values(subjectStats).forEach(x=>x.accuracy=x.total?Math.round(x.correct/x.total*100):0);
 saveTestHistory({date:new Date().toISOString(),title:testCourseId?'['+testCourseId+'] '+testTitle:testTitle,course_id:testCourseId||null,total:testQs.length,score:Number(score.toFixed(2)),correct,wrong,skipped,accuracy,topicStats,subjectStats});
 const rows=testQs.map((q,i)=>{
  const status=testAnswers[i]===null?'Not attempted':testAnswers[i]===q.correct?'Correct':'Incorrect';
  return '<article class="review-row '+(status==='Correct'?'review-correct':status==='Incorrect'?'review-wrong':'review-skipped')+'"><div class="review-row-top"><b>Q'+(i+1)+'. '+status+'</b>'+(testMarked[i]?'<span class="review-flag">★ Marked</span>':'')+'</div><p>'+q.q+'</p><p class="review-your-answer">Your answer: <strong>'+(testAnswers[i]===null?'Not attempted':String.fromCharCode(65+testAnswers[i])+'. '+q.a[testAnswers[i]])+'</strong></p><p class="review-correct-answer">Correct answer: <strong>'+String.fromCharCode(65+q.correct)+'. '+q.a[q.correct]+'</strong></p><small>'+q.why+'</small></article>'
 }).join('');
 const subjectRows=Object.entries(subjectStats).map(([name,x])=>'<div class="analysis-subject-row"><div><b>'+escapeHistoryText(name)+'</b><small>'+x.correct+' right · '+x.wrong+' wrong · '+x.skipped+' skipped</small></div><div class="analysis-subject-score"><b>'+x.accuracy+'%</b><span><i style="width:'+x.accuracy+'%"></i></span></div></div>').join('');
 const resultBody='<section class="result-summary-card"><div class="result-heading-line"><span class="exam-live-pill">TEST COMPLETED</span><small>'+new Date().toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+'</small></div><div class="result-score"><small>YOUR FINAL SCORE</small><b>'+score.toFixed(2)+' <span>/ '+testQs.length+'</span></b><em>'+accuracy+'% accuracy · '+(score>=0?'Positive score':'Negative score')+'</em></div><div class="result-stats"><div class="result-correct"><b>'+correct+'</b><small>Correct</small></div><div class="result-wrong"><b>'+wrong+'</b><small>Incorrect</small></div><div class="result-skipped"><b>'+skipped+'</b><small>Skipped</small></div></div><div class="result-extra"><span>Attempted <b>'+attempted+'/'+testQs.length+'</b></span><span>Negative marks <b>−'+(wrong/3).toFixed(2)+'</b></span><span>Marked for review <b>'+testMarked.filter(Boolean).length+'</b></span></div></section><section class="analysis-card"><h2>Performance analysis</h2><p>Subject-wise accuracy aur answer distribution.</p>'+subjectRows+'</section><section class="practice-question answer-review-section"><div class="answer-review-heading"><h2>Detailed answer review</h2><span>'+testQs.length+' questions</span></div><div class="review-filter-note">Har question ke saath aapka answer, correct answer aur available explanation di gayi hai.</div>'+rows+'<button id="retake" class="primary-button">Retake test →</button> <button id="resultBack" class="outline-button">Back to test series</button></section>';
 shell('TEST COMPLETED',auto?'Time is up!':'Test result',auto?'Time limit complete — test automatically submit ho gaya.':'Aapka detailed test analysis ready hai.',resultBody);
 document.getElementById('retake').onclick=()=>{if(pendingCustomTest)showCustomTestInstructions(pendingCustomTest);else tests()};document.getElementById('resultBack').onclick=()=>go('norcet12-full-mock')
}
function courses(){
 const catalog=[
  {id:'norcet12',name:'NORCET 12 Test Series',eyebrow:'AIIMS NURSING OFFICER',desc:'NORCET 12 ke liye structured practice aur exam preparation.',tone:'course-norcet',symbol:'✚',items:[['Study Material','Subject-wise PDF notes aur revision material.','notes'],['Subject-wise Practice','Nursing subjects ke topic-wise MCQs aur explanations.','qbank'],['Mock Test Series','20, 50 aur 100 MCQ practice tests.','tests'],['Previous Year Questions','PYQ practice section; verified questions admin add karega.','qbank'],['Performance & Results','Completed tests, marks aur accuracy tracking.','tests']]},
  {id:'norcet13',name:'NORCET 13 Test Series',eyebrow:'AIIMS NURSING OFFICER',desc:'NORCET 13 ki taiyari ke liye dedicated learning path.',tone:'course-norcet-alt',symbol:'▣',items:[['Study Material','Subject-wise PDF notes aur revision material.','notes'],['Subject-wise Practice','Topic-wise MCQs aur answer explanations.','qbank'],['Mock Test Series','20, 50 aur 100 MCQ practice tests.','tests'],['Previous Year Questions','PYQ practice section; verified questions admin add karega.','qbank'],['Performance & Results','Apne scores aur preparation progress dekhein.','tests']]},
  {id:'lmr',name:'LMR Course',eyebrow:'LEARNING PROGRAMME',desc:'LMR preparation ke liye organised study material aur practice.',tone:'course-lmr',symbol:'♡',items:[['Course Study Material','Admin dwara upload kiye gaye PDF notes.','notes'],['Topic-wise Learning','Topics ke hisaab se padhai aur revision.','qbank'],['Chapter-wise Tests','Har topic ke baad MCQ practice.','qbank'],['Mock Tests','Timed tests se apni preparation check karein.','tests'],['Progress Tracking','Test history aur performance review.','tests']]},
  {id:'plan-c-platinum',name:'Plan C Platinum',eyebrow:'PREMIUM LEARNING PATH',desc:'Platinum preparation ke liye ek jagah par study aur practice tools.',tone:'course-platinum',symbol:'✦',items:[['Premium Study Material','Admin ke published PDFs aur notes.','notes'],['Topic-wise Practice','Subject aur topic ke according MCQ practice.','qbank'],['Chapter-wise Tests','Topic complete karke apna test dein.','qbank'],['Full Mock Tests','20, 50 aur 100 MCQ timed tests.','tests'],['Performance & Results','Scores, accuracy aur test history.','tests']]}
 ];
 const cards=catalog.map(c=>'<article class="course-product-card '+c.tone+'"><div class="course-product-top"><span class="course-product-symbol">'+c.symbol+'</span><span class="course-product-label">'+c.eyebrow+'</span></div><h2>'+c.name+'</h2><p>'+c.desc+'</p><div class="course-product-meta"><span>▤ '+c.items.length+' learning features</span><span>↗ Structured course</span></div><button class="primary-button course-open-button" type="button" data-course-open="'+c.id+'">Explore course <span>→</span></button></article>').join('');
 shell('YOUR LEARNING PATHS','Courses & Test Series','Apna preparation programme chunein. Har course ke andar included study aur practice sections dekhein.','<div class="course-product-grid">'+cards+'</div><div class="module-notice course-note"><b>Course content</b><p>PDF notes aur additional questions Admin Panel se add hone par students ko yahin available honge.</p></div>');
 moduleView.querySelectorAll('[data-course-open]').forEach(button=>button.onclick=()=>courseDetails(button.dataset.courseOpen,catalog));
}
async function courseDetails(id,catalog,inline=false){
 const course=catalog.find(item=>item.id===id);if(!course)return courses();
 const labels={norcet12:'NORCET 12',norcet13:'NORCET 13',lmr:'LMR','plan-c-platinum':'Plan C Platinum'};
 if(inline){const target=document.getElementById('dashboardN12Panel');if(!target)return;target.hidden=false;target.innerHTML='<div class="n12-inline-heading"><div><span class="module-kicker">NORCET 12 TEST SERIES</span><h2>'+escapeHistoryText(course.name)+'</h2><p>'+escapeHistoryText(course.desc)+'</p></div><button type="button" class="outline-button" id="courseBack">✕ Close</button></div><div id="courseLiveContent" class="course-feature-list"><div class="module-notice">Course content load ho raha hai...</div></div>';target.scrollIntoView({behavior:'smooth',block:'start'});}else{shell(course.eyebrow,course.name,course.desc,'<button class="course-back-button" id="courseBack">← All courses</button><section class="course-detail-banner"><span class="course-detail-symbol">'+course.symbol+'</span><div><span class="module-kicker">WHAT IS INCLUDED</span><h2>'+course.name+'</h2><p>Is course ke liye admin dwara publish kiya gaya material aur tests.</p></div></section><div id="courseLiveContent" class="course-feature-list"><div class="module-notice">Course content load ho raha hai...</div></div>');}

 document.getElementById('courseBack').onclick=()=>{if(inline){const target=document.getElementById('dashboardN12Panel');if(target){target.hidden=true;target.innerHTML='';}}else courses();};
 try{
  const api=window.DHATRI_AUTH;
  await api?.ready?.();
  const adminUser=!!(api?.getUser?.()&&await api.isAdmin());
  if(!adminUser){
   const products=await api.listCourseProducts(false),product=products.find(p=>p.course_id===id);
   if(id==='norcet12'&&api.getUser?.()&&api.claimNorcet12LaunchFree){try{await api.claimNorcet12LaunchFree()}catch(freeOfferError){console.info('NORCET-12 launch free offer:',freeOfferError.message)}}
   const hasAccess=await api.hasCourseAccess(id);
   if(!hasAccess){
    let pending=[];if(api.getUser?.())pending=(await api.listCourseOrders(false)).filter(o=>o.course_id===id&&o.status==='pending');
    const activeOffer=!!(product?.offer_price&&(!product.offer_starts_at||new Date(product.offer_starts_at)<=new Date())&&(!product.offer_ends_at||new Date(product.offer_ends_at)>new Date()));
    const payable=product?Number(activeOffer?product.offer_price:product.price):null;
    const lockedContent=['Full Mock Tests','Mini Tests','Previous Year Questions (PYQ)','Subject-wise Tests','Special Practice','Daily Challenge'];
    const contentItems=lockedContent.map((item,i)=>'<div class="n12-content-row"><span class="n12-content-num">'+String(i+1).padStart(2,'0')+'</span><b style="flex:1">'+escapeHistoryText(item)+'</b><span class="n12-lock">🔒</span></div>').join('');
    const descriptionItems=course.items.map(item=>'<li><b>'+escapeHistoryText(item[0])+'</b><span>'+escapeHistoryText(item[1])+'</span></li>').join('');
    const purchaseBody=!api.getUser?.()?'<div class="module-notice"><b>Sign in required</b><p>Course purchase ke liye pehle apne student account mein sign in karein.</p><button class="primary-button" id="paidSignIn">Sign in →</button></div>':!product?'<div class="module-notice"><b>Course abhi purchase ke liye available nahi hai</b><p>Admin se price aur UPI details publish karwane ke baad yahan purchase option dikhega.</p></div>':pending.length?'<div class="module-notice"><b>Payment request pending hai</b><p>UTR: '+escapeHistoryText(pending[0].utr)+' · Admin payment verify kar raha hai. Approval ke baad course unlock hoga.</p></div>':'<section class="course-dashboard-panel"><h3>Complete your purchase</h3><div class="course-progress-strip"><div><b>₹'+payable.toFixed(0)+'</b><small>Payable before coupon</small></div><div><b>'+product.validity_days+'</b><small>Access days</small></div><div><b>UPI</b><small>Manual payment</small></div></div>'+(activeOffer?'<p class="module-notice">Limited-time offer: ₹'+payable.toFixed(0)+'</p>':'')+'<p>UPI ID: <b>'+escapeHistoryText(product.upi_id||'Admin se contact karein')+'</b></p>'+(product.qr_image_url?'<img src="'+escapeHistoryText(product.qr_image_url)+'" alt="UPI payment QR" style="display:block;width:min(220px,100%);margin:12px auto;border:1px solid var(--line);border-radius:12px">':'')+'<p class="course-empty-note">UPI app mein amount pay karein. Coupon/referral discount server-side calculate hoga; admin UTR verify karke course unlock karega.</p><form id="coursePurchaseForm" class="admin-resource-form"><label>Coupon code (optional)<input id="courseCouponCode" maxlength="30" placeholder="e.g. DHATRI10"></label><label>Referral code (optional)<input id="courseReferralCode" maxlength="30" placeholder="Friend referral code"></label><button type="button" class="outline-button" id="quoteCoursePrice">Calculate final payable amount</button><div id="coursePriceQuote" class="resource-status">Coupon/referral discount calculate karne ke liye button dabayein.</div><label>Payment kis naam se ki? (Payer name)<input id="coursePayerName" required maxlength="100"></label><label>UTR / Transaction ID<input id="courseUtr" required maxlength="80" placeholder="12 digit UTR / transaction reference"></label><div id="coursePurchaseStatus" class="resource-status"></div><button class="primary-button" type="submit">Submit payment request →</button></form></section>';
    const target=document.getElementById('courseLiveContent');
    if(target)target.innerHTML='<section class="n12-detail-card"><div class="n12-tabs" role="tablist"><button type="button" class="n12-tab active" data-n12-tab="description">Description</button><button type="button" class="n12-tab" data-n12-tab="content">Content 🔒</button></div><div class="n12-tab-panel" data-n12-panel="description"><h3>What you will get</h3><p class="n12-intro">'+escapeHistoryText(course.desc)+'</p><ul class="n12-description-list">'+descriptionItems+'</ul></div><div class="n12-tab-panel" data-n12-panel="content" hidden>'+contentItems+'</div></section><section class="n12-buy-panel"><div><small>COURSE ACCESS</small><h3>'+(product?'NORCET 12 – Full Package':'NORCET 12 – Full Package')+'</h3><p>'+(product?'First 5 verified students get 90 days FREE. Uske baad paid access.':'Price abhi admin settings mein publish nahi hai.')+'</p></div><div class="n12-buy-action">'+(product?'<strong>₹'+payable.toFixed(0)+'</strong>'+(activeOffer?'<small><s>₹'+Number(product.price).toFixed(0)+'</s> · 70% OFF</small>':''):'<strong>Price unavailable</strong>')+'<button type="button" class="primary-button" id="n12BuyNow" '+(!product||pending.length?'disabled':'')+'>'+(pending.length?'Payment Pending':'BUY NOW →')+'</button></div></section><div id="n12PaymentArea" hidden>'+purchaseBody+'</div>';
    target?.querySelectorAll('[data-n12-tab]').forEach(btn=>btn.addEventListener('click',()=>{target.querySelectorAll('[data-n12-tab]').forEach(x=>x.classList.toggle('active',x===btn));target.querySelectorAll('[data-n12-panel]').forEach(panel=>panel.hidden=panel.dataset.n12Panel!==btn.dataset.n12Tab)}));
    document.getElementById('n12BuyNow')?.addEventListener('click',()=>{const area=document.getElementById('n12PaymentArea');if(area){area.hidden=false;area.scrollIntoView({behavior:'smooth',block:'start'})}});
    document.getElementById('paidSignIn')?.addEventListener('click',()=>api.open());
    document.getElementById('quoteCoursePrice')?.addEventListener('click',async()=>{const b=document.getElementById('quoteCoursePrice'),out=document.getElementById('coursePriceQuote');b.disabled=true;try{const q=await api.quoteCoursePurchase(id,document.getElementById('courseCouponCode').value,document.getElementById('courseReferralCode').value);out.textContent='Base ₹'+Number(q.base_amount).toFixed(2)+' · Discount ₹'+Number(q.discount_amount).toFixed(2)+' · Final payable ₹'+Number(q.final_amount).toFixed(2)+'. UPI mein exact final amount pay karein.'}catch(err){out.textContent=err.message}finally{b.disabled=false}});
    document.getElementById('coursePurchaseForm')?.addEventListener('submit',async e=>{e.preventDefault();const btn=e.currentTarget.querySelector('[type=submit]'),status=document.getElementById('coursePurchaseStatus');btn.disabled=true;try{await api.createCourseOrder({course_id:id,payer_name:document.getElementById('coursePayerName').value,utr:document.getElementById('courseUtr').value,coupon_code:document.getElementById('courseCouponCode')?.value,referral_code:document.getElementById('courseReferralCode')?.value});status.textContent='Request submit ho gayi. Admin verification ke baad access milega.';e.currentTarget.reset()}catch(err){status.textContent=err.message}finally{btn.disabled=false}});
    return;
   }
  }

  const [resources,tests]=await Promise.all([api.listResources(false),api.listAdminTests(false)]);
  const pdfs=resources.filter(r=>r.course_id===id);
  const courseTests=tests.filter(t=>t.course_id===id);
  const categoryRows=id==='norcet12'?[
   ['Full Mock Tests','','norcet12-full-mock'],
   ['Mini Tests','','norcet12-mini'],
   ['Previous Year Questions (PYQ)','','norcet12-pyq'],
   ['Subject-wise Tests','Subject aur topic ke hisaab se practice','norcet12-subject'],
   ['Special Practice','','norcet12-special'],
   ['Daily Challenge','','norcet12-daily']
  ]:[];
  const categoryKinds=['full-mock','mini','pyq','subject','special','daily'];const categoryRx=[/(full mock|grand test|mock test)/i,/^NORCET 12 Mini Test\s+\d+/i,/(pyq|previous year|past year|memory based)/i,/(subject test|nursing foundation test|medical surgical test|child health test|midwifery test|obg test|community health test|pharmacology test|mental health test|anatomy test|research test|education test)/i,/(case study|clinical scenario|calculation test|ecg|lab values|emergency|priority nursing|image based)/i,/(daily challenge|revision challenge)/i];const miniRxCount=/^NORCET 12 Mini Test\s+\d+/i,fullRxCount=/(full mock|grand test|mock test)/i,pyqRxCount=/(pyq|previous year|past year|memory based)/i,specialRxCount=/(case study|clinical scenario|calculation test|ecg|lab values|emergency|priority nursing|image based)/i,dailyRxCount=/(daily challenge|revision challenge)/i;
  const categoryCountFor=i=>courseTests.filter(t=>{const title=String(t.title||'');if(i===0)return fullRxCount.test(title);if(i===1)return miniRxCount.test(title);if(i===2)return pyqRxCount.test(title);if(i===3)return !miniRxCount.test(title)&&!fullRxCount.test(title)&&!pyqRxCount.test(title)&&!specialRxCount.test(title)&&!dailyRxCount.test(title);if(i===4)return specialRxCount.test(title);return dailyRxCount.test(title)}).length;
  const categoryHtml=categoryRows.length?'<h3>Test Series Content</h3><div class="course-detail-category-list">'+categoryRows.map((x,i)=>'<a class="test-category-card course-detail-category-card" href="#'+x[2]+'"><span class="course-category-number">'+(i+1)+'</span><span class="test-category-logo">'+['🏆','⚡','📚','🩺','🎯','📅'][i]+'</span><span class="course-category-copy"><b>'+x[0]+'</b></span><span class="course-category-count">'+categoryCountFor(i)+'</span><span class="course-category-arrow">›</span></a>').join('')+'</div>':''; 
  const pdfHtml=pdfs.length?pdfs.map(r=>'<a class="admin-resource-row" href="'+escapeHistoryText(r.file_url||'#')+'" target="_blank" rel="noopener"><div><b>'+escapeHistoryText(r.title)+'</b><small>'+escapeHistoryText(r.subject||'')+' · '+escapeHistoryText(r.topic||'')+'</small></div></a>').join(''):'<p class="course-empty-note">Abhi koi PDF content publish nahi hua.</p>';
  const descriptionItems=(course.items||[]).map(item=>'<li><b>'+escapeHistoryText(item[0])+'</b><span>'+escapeHistoryText(item[1])+'</span></li>').join('');
  const target=document.getElementById('courseLiveContent');
  if(target){
   target.innerHTML='<section class="n12-detail-card"><div class="n12-tabs" role="tablist"><button type="button" class="n12-tab active" data-n12-tab="description">Description</button><button type="button" class="n12-tab" data-n12-tab="content">Content</button></div><div class="n12-tab-panel" data-n12-panel="description"><h3>What you will get</h3><p class="n12-intro">'+escapeHistoryText(course.desc)+'</p><ul class="n12-description-list">'+descriptionItems+'</ul></div><div class="n12-tab-panel" data-n12-panel="content" hidden>'+categoryHtml+'<h3>Study Material</h3><div class="simple-published-list">'+pdfHtml+'</div></div></section>';
   target.querySelectorAll('[data-n12-tab]').forEach(btn=>btn.addEventListener('click',()=>{target.querySelectorAll('[data-n12-tab]').forEach(x=>x.classList.toggle('active',x===btn));target.querySelectorAll('[data-n12-panel]').forEach(panel=>panel.hidden=panel.dataset.n12Panel!==btn.dataset.n12Tab)}));
  }
 }catch(err){const target=document.getElementById('courseLiveContent');if(target)target.innerHTML='<div class="module-notice">Course content load nahi hua: '+escapeHistoryText(err.message)+'</div>'}
}
async function notes(){
 try{
  let rows=await window.DHATRI_AUTH.listResources(false);
  const noteApi=window.DHATRI_AUTH,noteAdmin=!!(noteApi.getUser?.()&&await noteApi.isAdmin());
  if(!noteAdmin){const ids=[...new Set(rows.map(r=>r.course_id).filter(Boolean))],access=await Promise.all(ids.map(async id=>[id,await noteApi.hasCourseAccess(id)])),allowed=new Set(access.filter(x=>x[1]).map(x=>x[0]));rows=rows.filter(r=>allowed.has(r.course_id))}
  rows.forEach(r=>{r.subject=normalizeNursingSubject(r.subject)});
  const subjectOptions=subjects;
  const topicOptions=['All topics',...new Set(rows.map(r=>r.topic).filter(Boolean))];
  const body='<section class="practice-filters"><label>Subject<select id="notesSubject">'+subjectOptions.map(x=>'<option>'+escapeHistoryText(x)+'</option>').join('')+'</select></label><label>Topic<select id="notesTopic">'+topicOptions.map(x=>'<option>'+escapeHistoryText(x)+'</option>').join('')+'</select></label></section><label class="notes-search-label">Search notes<input id="notesSearch" type="search" placeholder="Title, topic ya description search karein..."></label><div id="notesResults"></div>';
  shell('STUDY LIBRARY','Notes & Resources','Subject aur topic ke hisaab se PDF notes filter karein. Search se apna study material jaldi dhoondhein.',body);
  const subject=document.getElementById('notesSubject'),topic=document.getElementById('notesTopic'),search=document.getElementById('notesSearch'),target=document.getElementById('notesResults');
  function drawNotes(){
   const chosenSubject=subject.value,chosenTopic=topic.value,term=search.value.trim().toLowerCase();
   const filtered=rows.filter(r=>(chosenSubject==='All subjects'||r.subject===chosenSubject)&&(chosenTopic==='All topics'||r.topic===chosenTopic)&&(!term||[r.title,r.topic,r.description,r.subject,r.file_name].some(v=>String(v||'').toLowerCase().includes(term))));
   target.innerHTML=filtered.length?Object.entries(filtered.reduce((g,r)=>{(g[r.subject]||(g[r.subject]=[])).push(r);return g},{})).map(([name,items])=>'<section class="resource-subject"><h2>'+escapeHistoryText(name)+'</h2><div class="resource-list">'+items.map(r=>'<article class="resource-card"><div class="resource-file-icon">PDF</div><div class="resource-card-copy"><b>'+escapeHistoryText(r.title)+'</b><small>'+escapeHistoryText(r.topic)+' · '+escapeHistoryText(r.file_name||'Study material')+'</small><p>'+escapeHistoryText(r.description||'')+'</p></div><a class="primary-button" href="'+escapeHistoryText(r.file_url||'#')+'" target="_blank" rel="noopener">View PDF ↗</a></article>').join('')+'</div></section>').join(''):'<div class="module-notice"><b>Koi matching PDF nahi mili</b><p>Subject, topic ya search text badal kar dekhein.</p></div>';
  }
  subject.onchange=()=>{const selected=subject.value,topics=['All topics',...new Set(rows.filter(r=>selected==='All subjects'||r.subject===selected).map(r=>r.topic).filter(Boolean))];topic.innerHTML=topics.map(x=>'<option>'+escapeHistoryText(x)+'</option>').join('');drawNotes()};
  topic.onchange=drawNotes;search.oninput=drawNotes;drawNotes();
 }catch(e){shell('STUDY LIBRARY','Notes & Resources','Notes load nahi ho paaye.','<div class="module-notice">'+escapeHistoryText(e.message)+'</div>')}
}
async function admin(){
 await window.DHATRI_AUTH?.ready?.();
 const allowed=await window.DHATRI_AUTH?.isAdmin?.();
 if(!window.DHATRI_AUTH?.getUser?.()){
  shell('ADMINISTRATION','Admin panel','Admin access ke liye pehle sign in karein.','<div class="module-notice"><b>Sign in required</b><p>Profile par tap karke authorised admin account se login karein.</p><button class="primary-button" id="adminLogin">Sign in →</button></div>');
  document.getElementById('adminLogin').onclick=()=>window.DHATRI_AUTH.open();return;
 }
 if(!allowed){shell('SECURE AREA','Admin access required','Is account ko Admin permission nahi di gayi hai.','<div class="module-notice"><b>Access restricted</b><p>Supabase ke admin_users table mein authorised user ID add karne ke baad hi Admin Panel khulega.</p></div>');return}
 const opts=subjects.filter(x=>x!=='All subjects').map(x=>'<option>'+escapeHistoryText(x)+'</option>').join('');
 const courseOpts='<option value="norcet12">NORCET 12 Test Series</option><option value="norcet13">NORCET 13 Test Series</option><option value="lmr">LMR Course</option><option value="plan-c-platinum">Plan C Platinum</option>';
 let records=[];
 async function draw(){
  records=await window.DHATRI_AUTH.listResources(true);
  const rows=records.map(r=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(r.title)+'</b><small>'+escapeHistoryText(({norcet12:'NORCET 12',norcet13:'NORCET 13',lmr:'LMR','plan-c-platinum':'Plan C Platinum'})[r.course_id]||'Unassigned')+' · '+escapeHistoryText(r.subject)+' · '+escapeHistoryText(r.topic)+' · '+(r.is_published?'Published':'Draft')+'</small></div><div class="admin-row-actions"><button class="outline-button" data-edit="'+r.id+'">Edit</button><button class="outline-button" data-toggle-resource="'+r.id+'">'+(r.is_published?'Unpublish':'Publish')+'</button><button class="admin-delete" data-delete="'+r.id+'">Delete</button></div></article>').join('');
  const list=document.getElementById('adminResourceList');if(list)list.innerHTML=rows||'<p class="muted">Abhi koi resource nahi hai.</p>';
  list?.querySelectorAll('[data-edit]').forEach(btn=>btn.onclick=()=>{
   const r=records.find(x=>x.id===btn.dataset.edit);
   document.getElementById('resourceId').value=r.id;document.getElementById('resourceCourse').value=r.course_id||'norcet12';document.getElementById('resourceSubject').value=r.subject;
   document.getElementById('resourceTopic').value=r.topic;document.getElementById('resourceTitle').value=r.title;
   document.getElementById('resourceDescription').value=r.description||'';document.getElementById('resourcePublished').checked=!!r.is_published;
   document.getElementById('resourceFile').required=false;document.getElementById('resourceFormTitle').textContent='Edit study material';
   document.getElementById('resourceStatus').textContent='Existing PDF: '+(r.file_name||'attached');window.scrollTo(0,0)
  });
  list?.querySelectorAll('[data-toggle-resource]').forEach(btn=>btn.onclick=async()=>{const r=records.find(x=>x.id===btn.dataset.toggleResource);if(!r)return;try{await window.DHATRI_AUTH.setResourcePublished(r.id,!r.is_published);await draw()}catch(e){alert(e.message)}});
  list?.querySelectorAll('[data-delete]').forEach(btn=>btn.onclick=async()=>{
   if(!confirm('Is study material ko delete karein?'))return;
   try{await window.DHATRI_AUTH.deleteResource(btn.dataset.delete);await draw()}catch(e){alert(e.message)}
  });
 }
 const markup='<section class="admin-form-card"><div class="admin-form-heading"><div><span class="module-kicker">STUDY LIBRARY</span><h2 id="resourceFormTitle">Add study material</h2></div><span class="admin-secure">Admin only</span></div><form id="resourceForm" class="admin-resource-form"><input id="resourceId" type="hidden"><label>Course<select id="resourceCourse" required>'+courseOpts+'</select></label><label>Subject<select id="resourceSubject" required>'+opts+'</select></label><label>Topic<input id="resourceTopic" required maxlength="100" placeholder="e.g. Vital signs"></label><label>Resource title<input id="resourceTitle" required maxlength="120" placeholder="e.g. Vital Signs - Quick Revision"></label><label>Description<textarea id="resourceDescription" rows="3" maxlength="500" placeholder="Short description for students"></textarea></label><label>PDF file (max 20 MB)<input id="resourceFile" type="file" accept="application/pdf" required></label><button type="button" class="outline-button" id="useResourcePdfForMcq" disabled>Isi PDF se MCQ test bhi banayein ↓</button><small class="muted">Ek hi PDF se notes upload aur MCQ test dono bana sakte hain.</small><label class="admin-publish-check"><input id="resourcePublished" type="checkbox" checked> Publish for students</label><div id="resourceStatus" class="resource-status" role="status"></div><div class="admin-form-actions"><button type="submit" class="primary-button">Save resource →</button><button type="button" class="outline-button" id="resourceReset">Clear form</button></div></form></section><section class="admin-list-card"><div class="section-heading"><div><span class="module-kicker">CONTENT LIBRARY</span><h2>Uploaded resources</h2></div></div><div id="adminResourceList">Loading...</div></section>';
 shell('CONTENT MANAGEMENT','Admin panel','PDF notes upload karein aur students ke liye publish/manage karein.',markup);
 moduleView.querySelector('.module-hero')?.remove();
 const testBuilder=document.createElement('section');testBuilder.className='admin-form-card';testBuilder.innerHTML='<span class="module-kicker">TEST BUILDER</span><h2>Create MCQ Test</h2><form id="adminTestForm" class="admin-resource-form"><input id="adminTestId" type="hidden"><label>Course<select id="adminTestCourse" required>'+courseOpts+'</select></label><label>Test title<input id="adminTestTitle" required placeholder="e.g. Nursing Foundation Test"></label><label>Subject<select id="adminTestSubject" required>'+opts+'</select></label><label>Duration (minutes)<input id="adminTestDuration" type="number" min="1" max="600" value="20" required></label><label>Question<input id="newQuestion" required placeholder="Type your question"></label><label>Option A<input id="newOption0" required></label><label>Option B<input id="newOption1" required></label><label>Option C<input id="newOption2" required></label><label>Option D<input id="newOption3" required></label><label>Correct answer<select id="newCorrect"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></label><label>Explanation<textarea id="newExplanation" rows="2" placeholder="Why is this answer correct?"></textarea></label><button type="button" id="addNewQuestion" class="outline-button">Add question to test</button><div id="newQuestionStatus" class="resource-status">0 questions added</div><div id="newQuestionList"></div><label class="admin-publish-check"><input id="adminTestPublished" type="checkbox" checked> Publish for students</label><label class="admin-publish-check"><input id="adminTestDailyLive" type="checkbox"> Set as Daily Live Test (free on dashboard)</label><div id="adminTestStatus" class="resource-status"></div><button class="primary-button" type="submit">Save test →</button></form><h2>Created tests</h2><div id="adminTestList">Loading...</div>';

 moduleView.appendChild(testBuilder);

 const htmlImport=document.createElement('section');htmlImport.id='htmlTestImporter';htmlImport.className='admin-form-card';
 htmlImport.innerHTML='<span class="module-kicker">DIRECT TEST IMPORT</span><h2>Import Test HTML</h2><p class="muted">HTML file upload karein ya HTML code paste karke save karein. Questions, answers, explanations aur images extract honge; subject-wise Question Bank mein bhi save honge.</p><form id="htmlImportForm" class="admin-resource-form"><label>Test HTML file<input id="htmlImportFile" type="file" accept=".html,.htm,text/html"></label><label>Ya HTML code yahan paste karein<textarea id="htmlImportPasteCode" rows="10" spellcheck="false" placeholder="Complete NNL Offline Test HTML code paste karein..."></textarea></label><button type="button" class="outline-button" id="saveInlinePastedHtml">Save pasted HTML code</button><small class="muted">File upload ya pasted code — dono mein se koi ek use karein.</small><label>Course category<select id="htmlImportCourse"><option value="norcet12">NORCET 12 Test Series</option><option value="norcet13">NORCET 13 Test Series</option><option value="lmr">LMR Course</option><option value="plan-c-platinum">Plan C Platinum</option></select></label><label>Test category<select id="htmlImportCategory"><option value="full-mock">🏆 Full Mock Tests</option><option value="mini">⚡ Mini Tests</option><option value="pyq">📚 Previous Year Questions (PYQ)</option><option value="subject">🩺 Subject-wise Tests</option><option value="special">🎯 Special Practice</option><option value="daily">📅 Daily Challenge</option></select></label><label>Test number<input id="htmlImportNumber" type="number" min="1" max="999" value="1" required></label><label>Original test title<input id="htmlImportTitle" required maxlength="140"></label><label>Duration (minutes)<input id="htmlImportDuration" type="number" min="1" max="600" value="18" required></label><div id="htmlImportPreview" class="resource-status">HTML file select karne par preview yahan dikhega.</div><button type="button" class="outline-button" id="htmlImportPreviewBtn">Read & Preview Test</button><label class="admin-publish-check"><input id="htmlImportPublish" type="checkbox"> Save and publish immediately</label><div id="htmlImportStatus" class="resource-status" role="status"></div><button type="submit" class="primary-button" id="htmlImportSave" disabled>Save test + Question Bank →</button></form>';
 moduleView.appendChild(htmlImport);
 document.getElementById('saveInlinePastedHtml').onclick=()=>{const code=document.getElementById('htmlImportPasteCode').value.trim(),status=document.getElementById('htmlImportStatus');if(!code){status.textContent='Pehle HTML code paste karein.';return}if(!/<html|<!doctype|openSeal\s*\(/i.test(code)){status.textContent='Complete supported HTML source code paste karein.';return}try{localStorage.setItem('dhatripath-pasted-test-html-v1',code);document.getElementById('htmlImportFile').value='';status.textContent='HTML code save ho gaya. Ab Read & Preview Test dabayein.'}catch(e){status.textContent='Code save nahi hua. Code bahut bada ho sakta hai; HTML file upload karein.'}};
 let importedHtmlQuestions=[];
 let importedHtmlFile=null;
 function detectImportedSubject(question,options,explanation){
  const text=[question,...(options||[]),explanation].join(' ').toLowerCase().replace(/<[^>]*>/g,' ').replace(/[^a-z0-9]+/g,' ');
  const rules=[
   ['Obstetrics & Gynaecological Nursing',['pregnan','antenatal','postnatal','puerper','labour','partograph','placenta','preeclampsia','eclampsia','uterus','menstrual','contraception','gynaec','gynecol','obstetric']],
   ['Midwifery',['midwife','midwifery','fetal lie','fetal presentation','delivery mechanism']],
   ['Child Health Nursing',['neonat','newborn','infant','child','paediatric','pediatric','vaccination schedule','growth chart','apgar','breastfeeding']],
   ['Community Health Nursing',['community health','public health','epidemiology','immunization','national health programme','health education','primary health centre','phc','anganwadi','asha worker','sanitation','surveillance']],
   ['Medical-Surgical Nursing',['myocardial','infarction','hypertension','diabetes mellitus','renal failure','copd','pneumonia','stroke','cirrhosis','hepatitis','ulcer','fracture','burn','shock','cardiac','respiratory','neurological','surgical']],
   ['Pharmacology',['drug','medication','pharmacology','antibiotic','adverse effect','contraindication','insulin','heparin','warfarin','atropine','morphine','dose','half life']],
   ['Mental Health Nursing',['schizophrenia','psychosis','depression','bipolar','mania','psychiatric','mental health','anxiety disorder','delusion','hallucination']],
   ['Anatomy & Physiology',['anatomy','physiology','organ','artery','vein','nerve','hormone','gland','nephron','alveoli','cranial nerve','muscle','bone']],
   ['Microbiology',['bacteria','virus','fungus','microbiology','culture media','sterilization','organism','pathogen','gram positive','gram negative']],
   ['Nursing Foundation',['nursing process','vital sign','bed making','nursing diagnosis','catheterization','injection','wound dressing','hand hygiene','infection control','pressure sore','patient safety','positioning','oxygen therapy','cannula']],
   ['Nutrition & Dietetics',['nutrition','diet therapy','vitamin deficiency','protein energy malnutrition','balanced diet','calorie','nutrient']],
   ['Psychology',['psychology','memory','learning theory','personality','intelligence','motivation','behavior']],
   ['Sociology',['sociology','social group','socialization','culture','family structure','social stratification']],
   ['Nursing Administration',['nursing administration','management','delegation','staffing','supervision','budgeting','leadership']],
   ['Nursing Education',['teaching method','lesson plan','curriculum','nursing education','evaluation method']],
   ['Nursing Research & Statistics',['research','sampling','hypothesis','standard deviation','mean median','p value','research design','statistics']],
   ['Critical Care & Emergency Nursing',['cpr','cardiopulmonary resuscitation','icu','intensive care','ventilator','ecg','emergency','triage','defibrillation','arterial blood gas','abg']]
  ];
  let best='Other Speciality Nursing',score=0;
  for(const [subject,terms] of rules){let points=0;for(const term of terms){const count=text.split(term).length-1;if(count)points+=count*(term.includes(' ')?2:1)}if(points>score){score=points;best=subject}}
  return {subject:best,topic:best==='Other Speciality Nursing'?'General Nursing':best};
 }
 function decodeUtf8Base64(value){const bin=atob(value),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new TextDecoder().decode(bytes)}
 function parsePastedMcqText(source){
  const doc=new DOMParser().parseFromString(String(source||''),'text/html');
  let plain=(doc.body&&doc.body.innerText)||String(source||'').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi,' ').replace(/<\/(p|div|li|tr|h[1-6])\s*>/gi,'\n').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,' ');
  plain=plain.replace(/&nbsp;/gi,' ').replace(/&amp;/gi,'&').replace(/&#39;|&apos;/gi,"'").replace(/&quot;/gi,'"').replace(/\r/g,'\n');
  const lines=plain.split('\n').map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);
  const starts=[];for(let i=0;i<lines.length;i++)if(/^(?:Q(?:uestion)?\s*)?\d{1,4}\s*[.)\-:]\s*\S/i.test(lines[i]))starts.push(i);
  if(!starts.length)throw new Error('Text format samajh nahi aaya. Har question ko 1. se start karein aur options A) B) C) D) aur Answer: B likhein.');
  const questions=[];
  for(let n=0;n<starts.length;n++){
   const block=lines.slice(starts[n],starts[n+1]??lines.length);let qText=block[0].replace(/^(?:Q(?:uestion)?\s*)?\d{1,4}\s*[.)\-:]\s*/i,'').trim();
   const opts=['A','B','C','D'].map(letter=>{const re=new RegExp('^'+letter+'\\s*[).:-]\\s*(.*)
 function htmlPreviewText(value){const box=document.createElement('div');box.innerHTML=String(value||'');return (box.textContent||box.innerText||'').replace(/\s+/g,' ').trim()}
 function drawHtmlImportPreview(data){
  const preview=document.getElementById('htmlImportPreview');
  const subjectSummary=Object.entries(importedHtmlQuestions.reduce((acc,q)=>{acc[q.subject]=(acc[q.subject]||0)+1;return acc},{})).sort((a,b)=>b[1]-a[1]).map(([name,count])=>'<span style="display:inline-block;padding:5px 9px;margin:3px;border-radius:8px;background:#f2f4f8">'+escapeHistoryText(name)+' · '+count+'</span>').join('');
  preview.innerHTML='<b>'+data.questions.length+' MCQs detected</b><p>'+escapeHistoryText(data.title||'Imported test')+' · '+Number(data.durationMinutes||18)+' minutes</p><b>Auto-detected subjects</b><div style="margin:6px 0 10px">'+subjectSummary+'</div>'+data.questions.slice(0,4).map((q,i)=>'<div style="padding:8px 0;border-top:1px solid #e7eaf2"><b>Q'+(i+1)+'.</b> '+escapeHistoryText(htmlPreviewText(q.questionText||q.question||q.title).slice(0,220))+'<small style="display:block;color:var(--muted)">Subject: '+escapeHistoryText(importedHtmlQuestions[i]?.subject||'Not identified')+'</small></div>').join('')+(data.questions.length>4?'<small>+ '+(data.questions.length-4)+' more questions</small>':'')+'<p>Correct answers: '+importedHtmlQuestions.filter(q=>q.correct>=0).length+' · Explanations: '+importedHtmlQuestions.filter(q=>q.explanation).length+'</p>';
 }
 async function moveInlineTestImages(html){
  let output=String(html||'');const matches=[...output.matchAll(/data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=]+)/g)];
  const unique=[...new Map(matches.map(m=>[m[0],m])).values()];
  for(let i=0;i<unique.length;i++){
   const m=unique[i],mime='image/'+m[1],bin=atob(m[2]),bytes=new Uint8Array(bin.length);
   for(let j=0;j<bin.length;j++)bytes[j]=bin.charCodeAt(j);
   const ext=m[1]==='jpeg'?'jpg':m[1],file=new File([bytes],'imported-test-image-'+(i+1)+'.'+ext,{type:mime});
   const url=await window.DHATRI_AUTH.uploadTestMedia(file);output=output.split(m[0]).join(url);
  }
  return output;
 }
 document.getElementById('htmlImportPreviewBtn').onclick=async()=>{
  const selectedFile=document.getElementById('htmlImportFile').files[0],pastedCode=(()=>{try{return localStorage.getItem('dhatripath-pasted-test-html-v1')||''}catch(e){return ''}})(),file=selectedFile|| (pastedCode?new File([pastedCode],'pasted-test.html',{type:'text/html'}):null),status=document.getElementById('htmlImportStatus'),btn=document.getElementById('htmlImportPreviewBtn');
  if(!file){status.textContent='HTML file upload karein ya Paste HTML Code option use karein.';return}
  btn.disabled=true;status.textContent='HTML source read ho raha hai...';
  try{
   const data=await unpackNnlHtml(file);importedHtmlFile=file;
   importedHtmlQuestions=data.questions.map((q,i)=>{
    const options=(q.options||[]).map(o=>typeof o==='string'?o:String(o.text||o.label||o.option||''));
    const correct=(q.options||[]).findIndex(o=>o&&(o.correct===true||o.correct==='true'||o.correct===1||o.correct==='1'));
    const question=String(q.questionText||q.question||q.title||''),explanation=String(q.explanation||q.Rationals||q.solution||''),detected=detectImportedSubject(htmlPreviewText(question),options.map(htmlPreviewText),htmlPreviewText(explanation));
    return {question,options,correct,explanation,subject:detected.subject,topic:detected.topic};
   });
   if(importedHtmlQuestions.some(q=>!htmlPreviewText(q.question)||q.options.length!==4||q.correct<0))throw new Error('Kuch MCQs mein question, 4 options ya correct answer missing hai. File ko publish nahi kiya.');
   document.getElementById('htmlImportTitle').value=data.title||file.name.replace(/\.(html?|HTML?)$/,'');
   document.getElementById('htmlImportDuration').value=Number(data.durationMinutes)||18;
   drawHtmlImportPreview(data);document.getElementById('htmlImportSave').disabled=false;status.textContent='Preview ready. '+importedHtmlQuestions.length+' MCQs verify ho gaye.';
  }catch(err){importedHtmlQuestions=[];document.getElementById('htmlImportSave').disabled=true;status.textContent=err.message||String(err)}
  finally{btn.disabled=false}
 };
 document.getElementById('htmlImportForm').onsubmit=async e=>{
  e.preventDefault();const status=document.getElementById('htmlImportStatus'),btn=document.getElementById('htmlImportSave');
  if(!importedHtmlQuestions.length||!importedHtmlFile){status.textContent='Pehle HTML file ka preview complete karein.';return}
  btn.disabled=true;status.textContent='Images ko secure storage mein upload kar rahe hain...';
  try{
   const questions=[];
   for(let i=0;i<importedHtmlQuestions.length;i++){
    const q=importedHtmlQuestions[i];status.textContent='Question '+(i+1)+'/'+importedHtmlQuestions.length+' process ho raha hai...';
    questions.push({question:await moveInlineTestImages(q.question),options:await Promise.all(q.options.map(x=>moveInlineTestImages(x))),correct:q.correct,explanation:await moveInlineTestImages(q.explanation)});
   }
   const courseSelect=document.getElementById('htmlImportCourse'),courseId=courseSelect.value,courseName=courseSelect.options[courseSelect.selectedIndex].text.replace(/ Test Series$/,'');
   const category=document.getElementById('htmlImportCategory').value,categoryNames={'full-mock':'Full Mock Test',mini:'Mini Test',pyq:'PYQ',subject:'Subject Test',special:'Special Practice',daily:'Daily Challenge'},categoryName=categoryNames[category]||'Mini Test',number=String(Number(document.getElementById('htmlImportNumber').value)).padStart(2,'0');
   const subjectCounts={};importedHtmlQuestions.forEach(q=>subjectCounts[q.subject]=(subjectCounts[q.subject]||0)+1);
   const mainSubject=Object.entries(subjectCounts).sort((a,b)=>b[1]-a[1])[0]?.[0]||'Other Speciality Nursing';
   const prefix=courseId==='norcet12'?'NORCET 12':courseName;
   const testTitle=prefix+' '+categoryName+' '+number;
   const bankRecords=importedHtmlQuestions.map((q,i)=>({course_id:courseId,subject:q.subject,topic:q.topic,question:questions[i].question,options:questions[i].options,correct_index:questions[i].correct,rationale:questions[i].explanation,difficulty:'moderate',target_categories:[prefix,categoryName],source_file_name:importedHtmlFile.name}));
   status.textContent='Secure admin connection se test aur Question Bank ek saath save ho rahe hain...';
   const importResult=await window.DHATRI_AUTH.importAdminTestPackage({course_id:courseId,title:testTitle,subject:mainSubject,duration_minutes:Number(document.getElementById('htmlImportDuration').value),questions,is_published:document.getElementById('htmlImportPublish').checked,is_daily_live:false},bankRecords);
   status.textContent='Done! '+importResult.questions_in_test+' MCQs test mein save hue. Question Bank: '+importResult.question_bank_saved+' naye MCQs save, '+importResult.question_bank_duplicates+' duplicate skip. Subject-wise classification complete.';
   importedHtmlQuestions=[];importedHtmlFile=null;try{localStorage.removeItem('dhatripath-pasted-test-html-v1')}catch(e){}document.getElementById('htmlImportForm').reset();document.getElementById('htmlImportSave').disabled=true;document.getElementById('htmlImportDuration').value=18;document.getElementById('htmlImportNumber').value=1;await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent='Import complete nahi hua: '+(err.message||String(err))}
  finally{btn.disabled=false}
 };


 const paidAdmin=document.createElement('section');paidAdmin.className='admin-form-card';paidAdmin.innerHTML='<span class="module-kicker">PAID COURSES</span><h2>Course pricing & UPI settings</h2><p class="muted">Har course ka price, access validity aur UPI details yahan set karein.</p><form id="paidCourseForm" class="admin-resource-form"><label>Course<select id="paidCourseId"><option value="norcet12">NORCET 12 Test Series</option><option value="norcet13">NORCET 13 Test Series</option><option value="lmr">LMR Course</option><option value="plan-c-platinum">Plan C Platinum</option></select></label><label>Price (₹)<input id="paidCoursePrice" type="number" min="1" step="1" required placeholder="e.g. 499"></label><label>Validity (days)<input id="paidCourseDays" type="number" min="1" max="3650" required value="90"></label><label>UPI ID<input id="paidCourseUpi" required placeholder="yourname@upi"></label><label>QR image URL<input id="paidCourseQr" type="url" placeholder="Optional public image URL"></label><label>Referral discount (%)<input id="paidCourseReferralDiscount" type="number" min="0" max="90" value="0"></label><label>Limited-time offer price (₹)<input id="paidCourseOfferPrice" type="number" min="1" step="1" placeholder="Optional"></label><label>Offer starts (date/time)<input id="paidCourseOfferStart" type="datetime-local"></label><label>Offer ends (date/time)<input id="paidCourseOfferEnd" type="datetime-local"></label><label class="admin-publish-check"><input id="paidCourseDemo" type="checkbox"> Enable free demo</label><label>Demo validity (days)<input id="paidCourseDemoDays" type="number" min="1" max="30" value="3"></label><label class="admin-publish-check"><input id="paidCourseActive" type="checkbox" checked> Course available for purchase</label><div id="paidCourseStatus" class="resource-status"></div><button class="primary-button" type="submit">Save course pricing →</button></form><div id="paidCourseRows">Loading course settings...</div><h2 style="margin-top:24px">Payment requests</h2><div id="paidOrderRows">Loading payment requests...</div>';
 moduleView.appendChild(paidAdmin);
 const paidNames={norcet12:'NORCET 12 Test Series',norcet13:'NORCET 13 Test Series',lmr:'LMR Course','plan-c-platinum':'Plan C Platinum'};
 let paidProducts=[];
 async function drawPaidProducts(){
  paidProducts=await window.DHATRI_AUTH.listCourseProducts(true);
  const list=document.getElementById('paidCourseRows');if(!list)return;
  list.innerHTML=paidProducts.length?paidProducts.map(p=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(p.title||paidNames[p.course_id]||p.course_id)+'</b><small>₹'+Number(p.price).toFixed(0)+' · '+p.validity_days+' days · '+(p.is_active?'Available':'Hidden')+' · '+(p.demo_enabled?'Demo '+p.demo_days+' days':'No demo')+' · '+(p.offer_price?'Offer ₹'+Number(p.offer_price).toFixed(0):'No offer')+' · '+escapeHistoryText(p.upi_id||'UPI not set')+'</small></div><button type="button" class="outline-button" data-edit-paid="'+p.course_id+'">Edit</button></article>').join(''):'<p>Abhi course pricing set nahi hai.</p>';
  list.querySelectorAll('[data-edit-paid]').forEach(btn=>btn.onclick=()=>{const p=paidProducts.find(x=>x.course_id===btn.dataset.editPaid);if(!p)return;document.getElementById('paidCourseId').value=p.course_id;document.getElementById('paidCoursePrice').value=p.price;document.getElementById('paidCourseDays').value=p.validity_days;document.getElementById('paidCourseUpi').value=p.upi_id||'';document.getElementById('paidCourseQr').value=p.qr_image_url||'';document.getElementById('paidCourseReferralDiscount').value=p.referral_discount_percent||0;document.getElementById('paidCourseOfferPrice').value=p.offer_price||'';document.getElementById('paidCourseOfferStart').value=p.offer_starts_at?new Date(p.offer_starts_at).toISOString().slice(0,16):'';document.getElementById('paidCourseOfferEnd').value=p.offer_ends_at?new Date(p.offer_ends_at).toISOString().slice(0,16):'';document.getElementById('paidCourseDemo').checked=!!p.demo_enabled;document.getElementById('paidCourseDemoDays').value=p.demo_days||3;document.getElementById('paidCourseActive').checked=!!p.is_active;window.scrollTo({top:0,behavior:'smooth'})});
 }
 document.getElementById('paidCourseForm').onsubmit=async e=>{e.preventDefault();const status=document.getElementById('paidCourseStatus'),btn=e.currentTarget.querySelector('[type=submit]');btn.disabled=true;try{const id=document.getElementById('paidCourseId').value;await window.DHATRI_AUTH.saveCourseProduct({course_id:id,title:paidNames[id],price:document.getElementById('paidCoursePrice').value,validity_days:document.getElementById('paidCourseDays').value,upi_id:document.getElementById('paidCourseUpi').value.trim(),qr_image_url:document.getElementById('paidCourseQr').value.trim(),referral_discount_percent:document.getElementById('paidCourseReferralDiscount').value,offer_price:document.getElementById('paidCourseOfferPrice').value,offer_starts_at:document.getElementById('paidCourseOfferStart').value?new Date(document.getElementById('paidCourseOfferStart').value).toISOString():null,offer_ends_at:document.getElementById('paidCourseOfferEnd').value?new Date(document.getElementById('paidCourseOfferEnd').value).toISOString():null,demo_enabled:document.getElementById('paidCourseDemo').checked,demo_days:document.getElementById('paidCourseDemoDays').value,is_active:document.getElementById('paidCourseActive').checked});status.textContent='Course pricing save ho gayi.';await drawPaidProducts()}catch(err){status.textContent=err.message}finally{btn.disabled=false}};
 async function drawPaidOrders(){
  const list=document.getElementById('paidOrderRows');if(!list)return;
  try{const orders=await window.DHATRI_AUTH.listCourseOrders(true);list.innerHTML=orders.length?orders.map(o=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(paidNames[o.course_id]||o.course_id)+' · ₹'+Number(o.amount).toFixed(0)+'</b><small>'+escapeHistoryText(o.payer_name)+' · UTR: '+escapeHistoryText(o.utr)+' · Student ID: '+escapeHistoryText(o.user_id)+' · '+new Date(o.created_at).toLocaleString('en-IN')+'</small><small>Base ₹'+Number(o.base_amount||o.amount).toFixed(0)+' · Discount ₹'+Number(o.discount_amount||0).toFixed(0)+' · Coupon '+escapeHistoryText(o.coupon_code||'-')+' · Status: '+escapeHistoryText(o.status)+(o.expires_at?' · Expires: '+new Date(o.expires_at).toLocaleDateString('en-IN'):'')+' · Refund: '+escapeHistoryText(o.refund_status||'not_requested')+'</small></div><div class="admin-row-actions">'+(o.status==='pending'?'<button type="button" class="outline-button" data-approve-paid="'+o.id+'">Approve</button><button type="button" class="admin-delete" data-reject-paid="'+o.id+'">Reject</button>':'')+(o.refund_status==='requested'?'<button type="button" class="outline-button" data-refund-approve="'+o.id+'">Approve refund</button><button type="button" class="admin-delete" data-refund-reject="'+o.id+'">Reject refund</button>':'')+(o.refund_status==='approved'?'<button type="button" class="outline-button" data-refund-process="'+o.id+'">Mark processed</button>':'')+'</div></article>').join(''):'<p>Abhi koi payment request nahi hai.</p>'}catch(err){list.textContent=err.message}
 }
 document.getElementById('paidOrderRows').onclick=async e=>{const approve=e.target.closest('[data-approve-paid]'),reject=e.target.closest('[data-reject-paid]'),ra=e.target.closest('[data-refund-approve]'),rr=e.target.closest('[data-refund-reject]'),rp=e.target.closest('[data-refund-process]');try{if(approve||reject){const status=approve?'approved':'rejected';if(!confirm(status==='approved'?'Payment verify ho gayi hai? Course access activate hoga.':'Is payment request ko reject karein?'))return;await window.DHATRI_AUTH.reviewCourseOrder((approve||reject).dataset[approve?'approvePaid':'rejectPaid'],status)}else if(ra||rr||rp){const b=ra||rr||rp,status=ra?'approved':rr?'rejected':'processed';if(!confirm('Refund status '+status+' set karein?'))return;await window.DHATRI_AUTH.setCourseRefundStatus(b.dataset[ra?'refundApprove':rr?'refundReject':'refundProcess'],status,'Admin updated refund status')}else return;await drawPaidOrders()}catch(err){alert(err.message)}};
 drawPaidProducts().catch(err=>{document.getElementById('paidCourseRows').textContent=err.message});drawPaidOrders();

 const commerceAdmin=document.createElement('section');commerceAdmin.className='admin-form-card';
 commerceAdmin.innerHTML='<span class="module-kicker">ADVANCED COMMERCE</span><h2>Coupons & referral offers</h2><p class="muted">Coupon discount, validity aur redemption limit manage karein. Discount server-side order trigger calculate karega.</p><form id="courseCouponForm" class="admin-resource-form"><label>Coupon code<input id="couponCode" required maxlength="30" placeholder="DHATRI10"></label><label>Discount type<select id="couponType"><option value="percent">Percentage (%)</option><option value="fixed">Fixed amount (₹)</option></select></label><label>Discount value<input id="couponValue" type="number" min="1" step="0.01" required></label><label>Course restriction<select id="couponCourse"><option value="">All courses</option>'+courseOpts+'</select></label><label>Maximum redemptions (blank = unlimited)<input id="couponLimit" type="number" min="1"></label><label>Starts at<input id="couponStart" type="datetime-local"></label><label>Ends at<input id="couponEnd" type="datetime-local"></label><label class="admin-publish-check"><input id="couponActive" type="checkbox" checked> Coupon active</label><div id="couponStatus" class="resource-status"></div><button class="primary-button" type="submit">Save coupon →</button></form><div id="courseCouponRows">Loading coupons...</div><h2 style="margin-top:24px">Student-wise purchase & refund report</h2><p class="muted">Har purchase ka user ID, amount, discount, UTR, expiry aur refund status yahan dikhega.</p><div id="commercePurchaseReport">See payment requests above.</div>';
 moduleView.appendChild(commerceAdmin);
 async function drawCourseCoupons(){const el=document.getElementById('courseCouponRows');try{const rows=await window.DHATRI_AUTH.listCourseCoupons();el.innerHTML=rows.length?rows.map(c=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(c.code)+'</b><small>'+escapeHistoryText(c.discount_type)+' · '+Number(c.discount_value)+' · '+Number(c.redemption_count)+' / '+(c.max_redemptions||'∞')+' uses · '+(c.is_active?'Active':'Inactive')+'</small></div><button class="outline-button" data-toggle-coupon="'+escapeHistoryText(c.code)+'">'+(c.is_active?'Disable':'Enable')+'</button></article>').join(''):'<p>No coupons created yet.</p>'}catch(err){el.textContent=err.message}}
 document.getElementById('courseCouponForm').onsubmit=async e=>{e.preventDefault();const status=document.getElementById('couponStatus'),btn=e.currentTarget.querySelector('[type=submit]');btn.disabled=true;try{await window.DHATRI_AUTH.saveCourseCoupon({code:document.getElementById('couponCode').value,discount_type:document.getElementById('couponType').value,discount_value:document.getElementById('couponValue').value,course_id:document.getElementById('couponCourse').value||null,max_redemptions:document.getElementById('couponLimit').value,starts_at:document.getElementById('couponStart').value?new Date(document.getElementById('couponStart').value).toISOString():null,ends_at:document.getElementById('couponEnd').value?new Date(document.getElementById('couponEnd').value).toISOString():null,is_active:document.getElementById('couponActive').checked});status.textContent='Coupon save ho gaya.';await drawCourseCoupons()}catch(err){status.textContent=err.message}finally{btn.disabled=false}};
 document.getElementById('courseCouponRows').onclick=async e=>{const b=e.target.closest('[data-toggle-coupon]');if(!b)return;try{const rows=await window.DHATRI_AUTH.listCourseCoupons(),c=rows.find(x=>x.code===b.dataset.toggleCoupon);if(c){await window.DHATRI_AUTH.setCourseCouponActive(c.code,!c.is_active);await drawCourseCoupons()}}catch(err){alert(err.message)}};
 drawCourseCoupons();

 const tf=document.getElementById('adminTestForm'),pendingQuestions=[];
 const drawQuestionList=()=>{document.getElementById('newQuestionStatus').textContent=pendingQuestions.length+' questions added';document.getElementById('newQuestionList').innerHTML=pendingQuestions.map((q,i)=>'<div class="admin-resource-row"><b>Q'+(i+1)+'. '+escapeHistoryText(q.question)+'</b><button type="button" class="text-button" data-remove-new-question="'+i+'">Remove</button></div>').join('')};
 document.getElementById('addNewQuestion').onclick=()=>{const question=document.getElementById('newQuestion').value.trim(),options=[0,1,2,3].map(i=>document.getElementById('newOption'+i).value.trim());if(!question||options.some(v=>!v)){document.getElementById('adminTestStatus').textContent='Question aur chaaro options bharna zaroori hai.';return}if(pendingQuestions.length>=500){document.getElementById('adminTestStatus').textContent='Ek test mein maximum 500 MCQs add kar sakte hain. Zyada MCQs ke liye PDF Batch Test use karein.';return}pendingQuestions.push({question,options,correct:Number(document.getElementById('newCorrect').value),explanation:document.getElementById('newExplanation').value.trim()});['newQuestion','newOption0','newOption1','newOption2','newOption3','newExplanation'].forEach(id=>document.getElementById(id).value='');drawQuestionList();document.getElementById('adminTestStatus').textContent='Question add ho gaya.'};
 document.getElementById('newQuestionList').onclick=e=>{const btn=e.target.closest('[data-remove-new-question]');if(btn){pendingQuestions.splice(Number(btn.dataset.removeNewQuestion),1);drawQuestionList()}};
 tf.onsubmit=async e=>{e.preventDefault();const status=document.getElementById('adminTestStatus'),btn=tf.querySelector('[type=submit]');if(!pendingQuestions.length){status.textContent='Pehle kam se kam ek question add karein.';return}btn.disabled=true;try{await window.DHATRI_AUTH.saveAdminTest({id:document.getElementById('adminTestId').value||undefined,course_id:document.getElementById('adminTestCourse').value,title:document.getElementById('adminTestTitle').value.trim(),subject:document.getElementById('adminTestSubject').value,duration_minutes:Number(document.getElementById('adminTestDuration').value),questions:pendingQuestions.slice(),is_published:document.getElementById('adminTestPublished').checked,is_daily_live:document.getElementById('adminTestDailyLive').checked});tf.reset();document.getElementById('adminTestId').value='';pendingQuestions.length=0;document.getElementById('adminTestDuration').value=20;tf.querySelector('[type=submit]').textContent='Save test →';drawQuestionList();status.textContent='Test successfully saved.';await drawAdminTests();refreshAdminInsights()}catch(err){status.textContent=err.message}finally{btn.disabled=false}};
 drawQuestionList();
 async function drawAdminTests(){const el=document.getElementById('adminTestList');try{const rows=await window.DHATRI_AUTH.listAdminTests(true);el.innerHTML=rows.length?rows.map(t=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(t.title)+'</b><small>'+(/^NORCET 12 Mini Test\s+\d+/i.test(String(t.title||''))?'':escapeHistoryText(t.subject)+' · ')+t.questions.length+' questions · '+t.duration_minutes+' min · '+(t.is_published?'Published':'Draft')+(t.is_daily_live?' · DAILY LIVE':'')+'</small></div><div class="admin-row-actions"><button type="button" class="outline-button" data-edit-test="'+t.id+'">Edit</button><button type="button" class="outline-button" data-toggle-test="'+t.id+'">'+(t.is_published?'Unpublish':'Publish')+'</button><button type="button" class="admin-delete" data-delete-test="'+t.id+'">Delete</button></div></article>').join(''):'<p>No tests created yet.</p>'}catch(err){el.textContent=err.message}}
 document.getElementById('adminTestList').onclick=async e=>{const edit=e.target.closest('[data-edit-test]');if(edit){try{const rows=await window.DHATRI_AUTH.listAdminTests(true),item=rows.find(x=>x.id===edit.dataset.editTest);if(!item)throw new Error('Test list mein nahi mila. Refresh karke dobara try karein.');document.getElementById('adminTestId').value=item.id;document.getElementById('adminTestCourse').value=item.course_id||'norcet12';document.getElementById('adminTestTitle').value=item.title;document.getElementById('adminTestSubject').value=item.subject;document.getElementById('adminTestDuration').value=item.duration_minutes;document.getElementById('adminTestPublished').checked=!!item.is_published;document.getElementById('adminTestDailyLive').checked=!!item.is_daily_live;pendingQuestions.splice(0,pendingQuestions.length,...(item.questions||[]).map(q=>({...q,options:[...(q.options||[])]})));drawQuestionList();tf.querySelector('[type=submit]').textContent='Update test →';document.getElementById('adminTestStatus').textContent='Test edit mode mein hai. Changes save karne ke liye Update test dabayein.';tf.scrollIntoView({behavior:'smooth',block:'start'});}catch(err){alert('Test open nahi hua: '+(err.message||err))}return}const toggle=e.target.closest('[data-toggle-test]');if(toggle){toggle.disabled=true;try{const rows=await window.DHATRI_AUTH.listAdminTests(true),item=rows.find(x=>x.id===toggle.dataset.toggleTest);if(!item)throw new Error('Test record nahi mila. List refresh karein.');await window.DHATRI_AUTH.setAdminTestPublished(item.id,!item.is_published);await drawAdminTests()}catch(err){alert('Publish status change nahi hua: '+(err.message||err));toggle.disabled=false}return}const btn=e.target.closest('[data-delete-test]');if(!btn)return;if(!confirm('Is test ko permanently delete karein?'))return;btn.disabled=true;try{await window.DHATRI_AUTH.deleteAdminTest(btn.dataset.deleteTest);await drawAdminTests()}catch(err){alert('Test delete nahi hua: '+(err.message||err));btn.disabled=false}};drawAdminTests();

 const pdfBuilder=document.createElement('section');pdfBuilder.id='pdfBuilder';pdfBuilder.className='admin-form-card';pdfBuilder.innerHTML=`
<style>
#pdfBuilder{padding:0!important;overflow:hidden;border:1px solid #e7eaf2!important;border-radius:18px!important;background:#fff}
#pdfBuilder .pdf-head{padding:20px 22px;background:linear-gradient(110deg,#fff1f3,#f4f1ff);border-bottom:1px solid #f0e7ed}
#pdfBuilder .pdf-head h2{margin:5px 0 4px;font-size:clamp(21px,3vw,28px);color:#172033}
#pdfBuilder .pdf-head p{margin:0;color:#64748b;font-size:13px}
#pdfBuilder .pdf-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:14px 18px;background:#fbfcff;border-bottom:1px solid #edf0f5}
#pdfBuilder .pdf-step{display:flex;align-items:center;gap:8px;color:#64748b;font-size:12px;font-weight:700}
#pdfBuilder .pdf-step b{width:27px;height:27px;display:grid;place-items:center;border-radius:50%;background:#e9edf5;color:#52617a;flex:none}
#pdfBuilder .pdf-step:first-child b{background:#e51d3e;color:#fff}
#pdfBuilder .pdf-body{padding:18px;display:grid;gap:16px}
#pdfBuilder .pdf-card{border:1px solid #e8ebf2;border-radius:14px;padding:16px;background:#fff;min-width:0}
#pdfBuilder .pdf-card h3{font-size:16px;margin:0 0 5px;color:#202a40}
#pdfBuilder .pdf-help{font-size:12px;color:#748096;margin:0 0 13px;line-height:1.5}
#pdfBuilder .pdf-upload{border:2px dashed #d5d9e8;border-radius:13px;background:#fafaff;padding:22px 14px;text-align:center}
#pdfBuilder .pdf-upload .pdf-cloud{font-size:34px;margin-bottom:7px}
#pdfBuilder .pdf-upload input{display:block;width:100%;max-width:340px;margin:12px auto 0;font-size:13px}
#pdfBuilder .pdf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#pdfBuilder label{display:block;font-size:12px;font-weight:700;color:#38445a}
#pdfBuilder label input:not([type=checkbox]),#pdfBuilder label select,#pdfBuilder label textarea{display:block;width:100%;margin-top:6px;min-height:42px;border:1px solid #dfe4ee;border-radius:9px;padding:9px 11px;background:#fff;color:#202a40;font:inherit;font-size:13px}
#pdfBuilder .pdf-action{width:100%;min-height:44px;border:0;border-radius:10px;background:#e51d3e;color:#fff;font-weight:800;font-size:14px;cursor:pointer;margin-top:12px}
#pdfBuilder .pdf-action:disabled{opacity:.55;cursor:not-allowed}
#pdfBuilder .pdf-count{display:flex;gap:9px;flex-wrap:wrap;margin:12px 0}
#pdfBuilder .pdf-count span{padding:8px 11px;border-radius:9px;background:#f1f5ff;color:#34415c;font-size:12px}
#pdfBuilder .pdf-review-title{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#pdfBuilder .pdf-review-title small{color:#68758c}
#pdfBuilder #pdfQuestionReview{display:grid;gap:10px;margin-top:12px}
#pdfBuilder #pdfQuestionReview .admin-resource-row{border:1px solid #e5e9f1!important;border-radius:12px!important;background:#fbfcff;padding:13px!important}
#pdfBuilder #pdfQuestionReview .admin-resource-row> b{display:inline-block;padding:5px 9px;border-radius:20px;background:#e9f0ff;color:#3c5791;font-size:11px;margin-bottom:8px}
#pdfBuilder .pdf-bottom{display:grid;grid-template-columns:1fr 1fr;gap:14px}
#pdfBuilder .pdf-bottom .pdf-card{background:#fbfcff}
#pdfBuilder .pdf-publish{display:flex!important;align-items:center;gap:9px;padding:12px;background:#f0faf4;border:1px solid #d7efdf;border-radius:10px;margin:12px 0}
#pdfBuilder .pdf-publish input{width:18px;height:18px}
#pdfBuilder .pdf-status{font-size:12px;line-height:1.5;color:#43516a;margin-top:10px}
#pdfBuilder details{margin-top:10px}
#pdfBuilder summary{cursor:pointer;font-size:12px;font-weight:700;color:#475569;padding:8px 0}
@media(max-width:650px){#pdfBuilder .pdf-head{padding:17px}#pdfBuilder .pdf-steps{grid-template-columns:repeat(2,1fr);gap:12px}#pdfBuilder .pdf-body{padding:12px}#pdfBuilder .pdf-grid,#pdfBuilder .pdf-bottom{grid-template-columns:1fr}#pdfBuilder .pdf-card{padding:13px}#pdfBuilder .pdf-upload{padding:17px 10px}}
</style>
<div class="pdf-head"><span class="module-kicker">SMART PDF IMPORT</span><h2>PDF se MCQ Test banayein</h2><p>Ek PDF upload karein, questions check karein aur test publish karein.</p></div>
<div class="pdf-steps"><div class="pdf-step"><b>1</b> Upload PDF</div><div class="pdf-step"><b>2</b> Extract MCQs</div><div class="pdf-step"><b>3</b> Review & Edit</div><div class="pdf-step"><b>4</b> Create Test</div></div>
<form id="pdfMcqForm" class="pdf-body">
 <section class="pdf-card"><h3>1. PDF Upload</h3><p class="pdf-help">MCQ aur answer key wali PDF select karein. Maximum file size 20 MB.</p><div class="pdf-upload"><div class="pdf-cloud">📄</div><b>Apni Nursing PDF select karein</b><div class="pdf-help">PDF format · Max 20 MB</div><input id="mcqPdfFile" type="file" accept="application/pdf" required><div id="pdfFileInfo" class="pdf-status">Abhi koi PDF select nahi hai.</div></div><button type="button" class="pdf-action" id="parseMcqPdf">PDF se MCQs nikalein</button><div id="pdfImportStatus" class="pdf-status" role="status"></div></section>
 <section class="pdf-card"><div class="pdf-review-title"><div><h3>2. Extracted Questions</h3><p class="pdf-help">Extract hone ke baad yahan questions ki list dikhegi.</p></div><small id="pdfExtractCount">0 MCQs found</small></div><div id="pdfExtractStats" class="pdf-count"><span>📘 PDF se questions extract karein</span></div><div id="pdfQuestionReview"><p class="pdf-help">Abhi questions load nahi hue hain.</p></div></section>
 <section class="pdf-card"><h3>3. Test Settings</h3><p class="pdf-help">Test ka naam, subject, question count aur time set karein.</p><div class="pdf-grid"><label>Course<select id="pdfTestCourse" required>${courseOpts}</select></label><label>Subject<select id="pdfTestSubject" required>${opts}</select></label><label>Test Category<select id="pdfTestCategory" required><option value="subject">Subject Test</option><option value="full-mock">Full Mock Test</option><option value="mini">Mini Test</option><option value="pyq">PYQ Test</option><option value="special">Special Practice</option><option value="daily">Daily Challenge</option></select></label><label>Test Name<input id="pdfTestTitle" required placeholder="e.g. Fundamentals Test 01"></label><label>MCQ Count<select id="pdfTestSize" disabled><option value="20">20 MCQ</option><option value="25">25 MCQ</option><option value="30">30 MCQ</option><option value="50">50 MCQ</option><option value="100">100 MCQ</option><option value="200">200 MCQ</option><option value="all">All extracted MCQs</option></select></label><label>Time Duration (minutes)<input id="pdfTestDuration" type="number" min="1" max="600" value="20" required></label><label>Question Bank Category<select id="pdfQbCategory"><option>General Question Bank</option><option>NORCET 12</option><option>NORCET 13</option><option>ESIC Nursing Officer</option><option>RRB Nursing</option><option>DSSSB Nursing</option><option>PYQ Practice</option><option>Daily Quiz</option><option>Subject Assessment</option><option>Grand Test</option></select></label></div>
 <label class="pdf-publish"><input id="pdfTestPublished" type="checkbox"> Publish for students immediately</label><div id="pdfTestStatus" class="pdf-status"></div><button class="pdf-action" type="submit">✓ Create One Test</button><button type="button" class="outline-button" id="createPdfBatchTests" style="width:100%;margin-top:10px">Create multiple tests using selected MCQ count</button><div id="pdfBatchStatus" class="pdf-status">Example: 200 MCQs + 50 select karne par 4 tests banenge. Extra MCQs bach sakte hain.</div></section>
 <section class="pdf-card"><h3>Private Admin MCQ Library</h3><p class="pdf-help">Original MCQs aur answer key sirf Admin ke liye rahenge. Students ko sirf published tests attempt karne ke liye milenge. Duplicate MCQs automatically skip honge.</p><button type="button" class="outline-button" id="savePdfToQuestionBank">Save all MCQs to Admin Library</button><div id="pdfBankStatus" class="pdf-status"></div></section>
 <div hidden><button type="button" id="autoCreateMiniTests"></button><div id="autoMiniTestStatus"></div><div id="pdfSubjectGroups"></div><button type="button" id="createSubjectWiseTests"></button><div id="subjectTestStatus"></div></div>
</form>`;
 moduleView.appendChild(pdfBuilder);

 const adminInsights=document.createElement('section');adminInsights.className='module-notice';adminInsights.id='adminInsights';adminInsights.innerHTML='<b>Admin content analytics</b><p>Resources aur tests ka overview load ho raha hai...</p>';moduleView.appendChild(adminInsights);
 async function refreshAdminInsights(){const box=document.getElementById('adminInsights');if(!box)return;try{const [resources,tests,attempts]=await Promise.all([window.DHATRI_AUTH.listResources(true),window.DHATRI_AUTH.listAdminTests(true),window.DHATRI_AUTH.getAdminAttemptAnalytics()]);if(!document.getElementById('adminInsights'))return;const publishedResources=resources.filter(x=>x.is_published).length,publishedTests=tests.filter(x=>x.is_published).length,totalAttempts=attempts.reduce((n,x)=>n+Number(x.attempts||0),0),avg=totalAttempts?Math.round(attempts.reduce((n,x)=>n+Number(x.average_accuracy||0)*Number(x.attempts||0),0)/totalAttempts):0,board=attempts.slice(0,10).map((x,i)=>'<div class="history-row" style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><div><b>'+String(i+1)+'. '+escapeHistoryText(x.student_label)+'</b><small style="display:block;color:var(--muted)">'+Number(x.attempts)+' tests · '+Number(x.correct_answers)+' correct answers</small></div><div style="text-align:right"><b>'+Math.round(Number(x.average_accuracy)||0)+'%</b><small style="display:block;color:var(--muted)">Best '+Math.round(Number(x.best_accuracy)||0)+'%</small></div></div>').join('');box.innerHTML='<b>Admin content analytics</b><p>Published learning materials aur sabhi students ke cloud test results ka overview.</p><div class="test-intro-grid" style="margin-top:12px"><div class="test-info-card"><b>'+resources.length+'</b><small>Total PDF resources</small></div><div class="test-info-card"><b>'+publishedResources+'</b><small>Published PDFs</small></div><div class="test-info-card"><b>'+tests.length+'</b><small>Created tests</small></div><div class="test-info-card"><b>'+publishedTests+'</b><small>Published tests</small></div><div class="test-info-card"><b>'+attempts.length+'</b><small>Students attempted</small></div><div class="test-info-card"><b>'+totalAttempts+'</b><small>Total test attempts</small></div><div class="test-info-card"><b>'+avg+'%</b><small>Weighted average accuracy</small></div></div><h3 style="margin:18px 0 6px">Student leaderboard · Top 10</h3>'+(board||'<p>Abhi kisi student ka cloud test attempt nahi mila.</p>')+'<small style="color:var(--muted)">Leaderboard anonymous hai: student ke naam/email show nahi hote. Ranking average accuracy, phir attempts ke basis par hai.</small>'}catch(err){box.innerHTML='<b>Admin content analytics</b><p>'+escapeHistoryText(err.message||'Analytics load nahi ho paaya.')+'</p><small>Supabase mein secure analytics SQL function create karna zaroori hai.</small>'}}
 refreshAdminInsights();
 const studentFolder=document.createElement('section');studentFolder.id='studentManagementFolder';studentFolder.className='admin-form-card';studentFolder.innerHTML='<span class="module-kicker">STUDENT MANAGEMENT</span><h2>Students folder</h2><p class="muted">Registered students ki private list. Number aur Unique ID ke saath profile, state, login aur purchase status.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0"><input id="studentDirectorySearch" placeholder="Naam, email, mobile ya Student ID search karein" style="flex:1;min-width:200px"><button type="button" class="outline-button" id="refreshStudentDirectory">Refresh list</button></div><div id="studentDirectoryCount" class="muted">Students load ho rahe hain...</div><div id="studentDirectoryRows"></div><div id="studentProfileDetail" hidden></div>';
 moduleView.appendChild(studentFolder);
 let studentDirectory=[],studentReminders={};
 const studentRows=document.getElementById('studentDirectoryRows');
 function drawStudentDirectory(){
  const q=(document.getElementById('studentDirectorySearch').value||'').trim().toLowerCase();
  const rows=studentDirectory.filter(x=>[x.full_name,x.email,x.mobile,x.state,x.student_id].some(v=>String(v||'').toLowerCase().includes(q)));
  document.getElementById('studentDirectoryCount').textContent=rows.length+' / '+studentDirectory.length+' students';
  studentRows.innerHTML=rows.length?rows.map(x=>'<article class="admin-resource-row"><div><b>'+Number(x.student_number)+'. '+escapeHistoryText(x.full_name)+'</b><small>Unique ID: '+escapeHistoryText(x.student_id)+' · '+escapeHistoryText(x.state||'State not added')+'</small><small>'+escapeHistoryText(x.email||'No email')+' · '+escapeHistoryText(x.mobile||'No mobile')+'</small><small>Purchase: '+(x.purchases||[]).map(p=>escapeHistoryText(p.course_id)+' ('+escapeHistoryText(p.status)+')').join(', ')+' · '+(x.has_norcet12_access?'NORCET-12 access active':'No active NORCET-12 access')+'</small><small>Reminder: '+(studentReminders[x.student_id]?escapeHistoryText(studentReminders[x.student_id].reminder_date)+' · '+(studentReminders[x.student_id].status==='done'?'Completed':'Pending'):'Not set')+'</small></div><button type="button" class="outline-button" data-student-view="'+escapeHistoryText(x.student_id)+'">View / Seen</button></article>').join(''):'<p class="muted">Koi student nahi mila.</p>';
  studentRows.querySelectorAll('[data-student-view]').forEach(btn=>btn.onclick=()=>showStudentProfile(btn.dataset.studentView));
 }
 function showStudentProfile(id){
  const x=studentDirectory.find(v=>v.student_id===id);if(!x)return;
  const detail=document.getElementById('studentProfileDetail');detail.hidden=false;
  const reminder=studentReminders[id]||null;
  const datePlusFive=()=>{const d=new Date();d.setDate(d.getDate()+5);return d.toISOString().slice(0,10)};
  const purchaseHtml=(x.purchases||[]).map(p=>'<div class="module-notice"><b>'+escapeHistoryText(p.course_id)+'</b><p>Status: '+escapeHistoryText(p.status)+' · Amount: ₹'+Number(p.amount||0).toFixed(0)+'</p><small>Order: '+new Date(p.created_at).toLocaleString('en-IN')+' · Valid till: '+(p.expires_at?new Date(p.expires_at).toLocaleDateString('en-IN'):'Not set')+'</small></div>').join('')||'<p>No purchase record.</p>';
  const rawPhone=String(x.mobile||'').replace(/[^0-9]/g,'');
  const phone=rawPhone.length===10?'91'+rawPhone:rawPhone;
  const msg='Namaste '+x.full_name+' ji! 👋\n\nAapne DHATRIPATH par apna student account banaya hai. Aapki nursing exam preparation mein hum kaise help kar sakte hain?\n\nDHATRIPATH par NORCET-12 Test Series mein Subject-wise Tests, PYQ, Mini Tests aur Grand Mock Tests available hain.\n\nWebsite: https://skmukandpura555-byte.github.io/dhatripath/\n\nTeam DHATRIPATH';
  const reminderLabel=reminder?'Reminder: '+reminder.reminder_date+' · '+(reminder.status==='done'?'Completed':'Pending'):'Abhi koi reminder set nahi hai.';
  detail.innerHTML='<div class="module-notice" style="margin-top:14px"><div style="display:flex;justify-content:space-between;gap:10px"><b>Student profile</b><button type="button" class="outline-button" id="closeStudentProfile">Close</button></div><h3>'+escapeHistoryText(x.full_name)+'</h3><p><b>Student number:</b> '+x.student_number+'<br><b>Unique ID:</b> '+escapeHistoryText(x.student_id)+'<br><b>Email:</b> '+escapeHistoryText(x.email||'-')+'<br><b>Mobile:</b> '+escapeHistoryText(x.mobile||'-')+'<br><b>State:</b> '+escapeHistoryText(x.state||'-')+'<br><b>DOB:</b> '+escapeHistoryText(x.dob||'-')+'<br><b>Qualification:</b> '+escapeHistoryText(x.qualification||'-')+'<br><b>Target exam:</b> '+escapeHistoryText(x.target_exam||'-')+'<br><b>Registered:</b> '+new Date(x.registered_at).toLocaleString('en-IN')+'<br><b>Last login:</b> '+(x.last_login_at?new Date(x.last_login_at).toLocaleString('en-IN'):'Not logged in')+'<br><b>Email verified:</b> '+(x.email_verified?'Yes':'No')+'<br><b>WhatsApp marketing permission:</b> '+(x.whatsapp_opt_in?'Yes':'Not given')+'</p><h4>Purchase history</h4>'+purchaseHtml+'<h4 style="margin-top:18px">Manual reminder</h4><p id="studentReminderStatus">'+escapeHistoryText(reminderLabel)+'</p><label style="display:block;margin:8px 0">Reminder date<input id="studentReminderDate" type="date" value="'+escapeHistoryText(reminder?.reminder_date||datePlusFive())+'" style="display:block;width:100%;margin-top:5px"></label><label style="display:block;margin:8px 0">Note (optional)<input id="studentReminderNote" type="text" maxlength="250" value="'+escapeHistoryText(reminder?.note||'WhatsApp follow-up')+'" placeholder="Reminder note" style="display:block;width:100%;margin-top:5px"></label><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="primary-button" id="saveStudentReminder">Save reminder</button><button type="button" class="outline-button" id="completeStudentReminder">Mark completed</button></div>'+(x.whatsapp_opt_in&&phone?'<h4 style="margin-top:18px">WhatsApp message (editable)</h4><textarea id="studentWhatsAppMessage" rows="7" style="width:100%;margin:8px 0;padding:10px;border:1px solid var(--line);border-radius:10px">'+escapeHistoryText(msg)+'</textarea><a id="studentWhatsAppDraft" class="primary-button" style="display:inline-block;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/'+phone+'?text='+encodeURIComponent(msg)+'">Open WhatsApp to send</a><small style="display:block;margin-top:6px;color:var(--muted)">Message aap khud check/edit karke Send karenge. Koi automatic message nahi jayega.</small>':'<p class="muted">WhatsApp message available nahi: student ne permission nahi di ya mobile number available nahi hai.</p>')+'</div>';
  detail.scrollIntoView({behavior:'smooth',block:'start'});
  document.getElementById('closeStudentProfile').onclick=()=>{detail.hidden=true;detail.innerHTML=''};
  document.getElementById('saveStudentReminder').onclick=async()=>{const date=document.getElementById('studentReminderDate').value;if(!date){alert('Reminder date select karein.');return}try{const saved=await window.DHATRI_AUTH.saveStudentReminder(id,date,'pending',document.getElementById('studentReminderNote').value);studentReminders[id]=saved;document.getElementById('studentReminderStatus').textContent='Reminder: '+saved.reminder_date+' · Pending';drawStudentDirectory()}catch(err){alert('Reminder save nahi hua: '+err.message)}};
  document.getElementById('completeStudentReminder').onclick=async()=>{const date=document.getElementById('studentReminderDate').value||datePlusFive();try{const saved=await window.DHATRI_AUTH.saveStudentReminder(id,date,'done',document.getElementById('studentReminderNote').value);studentReminders[id]=saved;document.getElementById('studentReminderStatus').textContent='Reminder: '+saved.reminder_date+' · Completed';drawStudentDirectory()}catch(err){alert('Status update nahi hua: '+err.message)}};
  const msgBox=document.getElementById('studentWhatsAppMessage'),waLink=document.getElementById('studentWhatsAppDraft');
  if(msgBox&&waLink)msgBox.oninput=()=>{waLink.href='https://wa.me/'+phone+'?text='+encodeURIComponent(msgBox.value)};
 }
 async function loadStudentDirectory(){
  studentRows.textContent='Students load ho rahe hain...';
  try{const [students,reminders]=await Promise.all([window.DHATRI_AUTH.listAdminStudents(),window.DHATRI_AUTH.listStudentReminders()]);studentDirectory=students;studentReminders=Object.fromEntries(reminders.map(r=>[r.student_id,r]));drawStudentDirectory()}catch(err){studentRows.textContent=err.message}
 }
 document.getElementById('studentDirectorySearch').oninput=drawStudentDirectory;
 document.getElementById('refreshStudentDirectory').onclick=loadStudentDirectory;
 loadStudentDirectory();

 const pdfForm=document.getElementById('pdfMcqForm'),pdfQuestions=[];
 const pdfFileInput=document.getElementById('mcqPdfFile');
 pdfFileInput.addEventListener('change',()=>{const f=pdfFileInput.files?.[0];document.getElementById('pdfFileInfo').textContent=f?f.name+' · '+(f.size/1024/1024).toFixed(2)+' MB':'Abhi koi PDF select nahi hai.';});
 function renderSubjectGroups(){
  const groups=new Map();pdfQuestions.forEach(q=>{const name=q.subject||document.getElementById('pdfTestSubject').value;if(!groups.has(name))groups.set(name,[]);groups.get(name).push(q)});
  const box=document.getElementById('pdfSubjectGroups'),button=document.getElementById('createSubjectWiseTests');if(!box||!button)return;
  box.innerHTML=[...groups.entries()].map(([name,rows])=>'<div><b>'+escapeHistoryText(name)+'</b> · '+rows.length+' MCQs · '+Math.floor(rows.length/30)+' test(s) of 30'+(rows.length%30?' · '+(rows.length%30)+' extra':'')+'</div>').join('');
  button.disabled=![...groups.values()].some(rows=>rows.length>=30);
 }
 document.getElementById('createSubjectWiseTests').onclick=async()=>{
  const button=document.getElementById('createSubjectWiseTests'),status=document.getElementById('subjectTestStatus');
  const groups=new Map();pdfQuestions.forEach(q=>{const name=q.subject||document.getElementById('pdfTestSubject').value;if(!groups.has(name))groups.set(name,[]);groups.get(name).push(q)});
  const eligible=[...groups.entries()].filter(([,rows])=>rows.length>=30);
  if(!eligible.length){status.textContent='Kisi bhi subject mein 30 MCQ complete nahi hain.';return}
  if(eligible.some(([,rows])=>rows.slice(0,Math.floor(rows.length/30)*30).some(q=>q.correct<0))){status.textContent='Pehle sabhi selected MCQs ke correct answers verify karein.';return}
  button.disabled=true;let made=0;
  try{
   for(const [subject,rows] of eligible){
    const sets=Math.floor(rows.length/30);
    for(let n=0;n<sets;n++){
     const batch=rows.slice(n*30,(n+1)*30);
     await window.DHATRI_AUTH.saveAdminTest({course_id:document.getElementById('pdfTestCourse').value,title:subject+' - 30 MCQ Test'+(sets>1?' '+(n+1):''),subject,duration_minutes:30,questions:batch.map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:false});
     made++;
    }
   }
   status.textContent=made+' subject-wise tests (30 MCQs each) saved as Draft. Admin can review and publish from Test Management.';
   await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent='Kuch tests save hue ('+made+'). Error: '+err.message}
  finally{button.disabled=false}
 };
 async function getPdfJs(){if(window.pdfjsLib)return window.pdfjsLib;await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('PDF reader load nahi hua. Internet check karein.'));document.head.appendChild(script)});if(!window.pdfjsLib)throw new Error('PDF reader start nahi hua.');window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';return window.pdfjsLib}
 async function getOcr(){if(window.Tesseract)return window.Tesseract;await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('OCR library load nahi hui. Internet check karein.'));document.head.appendChild(script)});return window.Tesseract}
 function extractPdfQuestions(raw){
  // Restore boundaries when PDF extraction flattens MCQs into a single line.
  const prepared=String(raw||'').replace(/\u00a0/g,' ').replace(/\s+(?=(?:Q(?:uestion)?\s*\d{1,3}\s*[.)\-:]|[A-D]\s*[.)\-:]|Rationale\s*(?:\/\s*Explanation)?\s*:|Correct\s+answer))/gi,'\n');
  const lines=prepared.split(/\r?\n/).map(x=>x.replace(/\s+/g,' ').trim().replace(/^\*+|\*+$/g,'')).filter(Boolean),items=[];
  let q=null,optionIndex=-1,inExplanation=false,currentSubject=normalizeNursingSubject(document.getElementById('pdfTestSubject')?.value||'Nursing Foundation');
  const normalize=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const subjectOptions=[...(document.getElementById('pdfTestSubject')?.options||[])].map(o=>({value:o.value||o.textContent.trim(),label:o.textContent.trim()}));
  const aliases=[
   ['Nursing Foundation',/nursing foundation|fundamentals? of nursing|fundamental nursing|first aid/i],
   ['Anatomy & Physiology',/anatomy.*physiology|human anatomy/i],
   ['Biochemistry',/biochemistry/i],
   ['Nutrition & Dietetics',/nutrition|dietetics/i],
   ['Psychology',/psychology/i],
   ['Sociology',/sociology/i],
   ['Microbiology',/microbiology/i],
   ['Pathology & Genetics',/pathology|genetics/i],
   ['Pharmacology',/pharmacology|drug study/i],
   ['Medical-Surgical Nursing I',/medical surgical.*(?:i|1)|adult health nursing/i],
   ['Medical-Surgical Nursing II',/medical surgical.*(?:ii|2)/i],
   ['Child Health Nursing',/child health|paediatric nursing|pediatric nursing/i],
   ['Obstetrics & Gynaecology Nursing',/obstetric.*nursing|gynaecology nursing|gynecology nursing|maternal health|midwifery/i],
   ['Community Health Nursing I',/community health.*(?:i|1)|public health nursing/i],
   ['Community Health Nursing II',/community health.*(?:ii|2)/i],
   ['Mental Health Nursing',/mental health nursing|psychiatric nursing/i],
   ['Nursing Research & Statistics',/nursing research|research methodology|statistics/i],
   ['Nursing Education',/nursing education/i],
   ['Nursing Administration',/nursing administration|nursing management/i],
   ['Critical Care Nursing',/critical care|intensive care/i],
   ['Emergency & Disaster Nursing',/emergency nursing|disaster management/i],
   ['Oncology Nursing',/oncology nursing/i],
   ['Orthopaedic Nursing',/orthopaedic nursing|orthopedic nursing/i],
   ['Neurological Nursing',/neurological nursing|neuro nursing/i],
   ['Cardiovascular Nursing',/cardiovascular nursing|cardiac nursing/i],
   ['Nephrology & Urology Nursing',/nephrology nursing|urology nursing|renal nursing/i],
   ['Geriatric Nursing',/geriatric nursing/i],
   ['Palliative Care Nursing',/palliative care/i],
   ['Forensic Nursing',/forensic nursing/i],
   ['Nursing Informatics',/nursing informatics/i],
   ['Infection Prevention & Control',/infection prevention|infection control/i],
   ['Reproductive & Child Health',/reproductive.*child health|r c h/i],
   ['Environmental Hygiene',/environmental hygiene|environmental health/i]

  ];
  for(const line of lines){
   if(/^page\s+\d+(?:\s+of\s+\d+)?$/i.test(line))continue;
   const qm=line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,3})\s*[.)\-:]\s*(.+)$/i);
   const isOption=/^\(?[A-D]\)?\s*[.)\-:]/i.test(line),isMarker=/^(?:rationale|correct\s+answer|answer\s*key)/i.test(line);
   if(!qm&&!isOption&&!isMarker){
    const heading=subjectOptions.find(o=>normalize(line)===normalize(o.label)||normalize(line)===normalize(o.value));
    const alias=aliases.find(x=>normalize(line)===normalize(x[0])||x[1].test(line));
    if(heading){currentSubject=heading.value;continue}
    if(alias){const matched=subjectOptions.find(o=>normalize(o.label)===normalize(alias[0])||normalize(o.value)===normalize(alias[0]));currentSubject=matched?.value||normalizeNursingSubject(alias[0]);continue}
   }
   if(qm){q={number:+qm[1],question:qm[2],options:[],correct:-1,explanation:'',subject:currentSubject};items.push(q);optionIndex=-1;inExplanation=false;continue}
   if(!q)continue;
   const rationale=line.match(/^rationale(?:\s*\/\s*explanation|\s+and\s+explanation)?\s*[:\-]?\s*(.*)$/i);
   if(rationale){inExplanation=true;optionIndex=-1;if(rationale[1])q.explanation=(q.explanation+' '+rationale[1]).trim();continue}
   const am=line.match(/(?:correct\s+answer|answer\s*key|answer|ans\.?)\s*[:.)\-]?\s*\(?([A-D])\)?\b/i);
   if(am){q.correct='ABCD'.indexOf(am[1].toUpperCase());continue}
  if(/^correct\s+answer\s*(?:select\s+answer)?\s*(?:[A-D]\s*){0,4}$/i.test(line))continue;
   if(inExplanation){q.explanation=(q.explanation+' '+line).trim();continue}
   const om=line.match(/^\(?([A-D])\)?\s*[.)\-:]\s*(.+)$/i);
   if(om){const letter='ABCD'.indexOf(om[1].toUpperCase());if(letter<4){q.options[letter]=om[2];optionIndex=letter}continue}
   if(optionIndex>=0&&optionIndex<4)q.options[optionIndex]=(q.options[optionIndex]+' '+line).trim();
   else q.question=(q.question+' '+line).trim();
  }
  const key=new Map();
  for(const line of lines){
   let m;const re=/(?:^|[,;|\s])(?:Q\s*)?(\d{1,3})\s*[-:.)]\s*\(?([A-D])\)?(?=$|[,;|\s])/gi;
   while((m=re.exec(line)))key.set(+m[1],'ABCD'.indexOf(m[2].toUpperCase()));
   const compact=line.match(/^\s*(?:answer\s*key|answers?)\s*[:\-]\s*(.+)$/i);
   if(compact){const pairs=compact[1].matchAll(/(\d{1,3})\s*[:.)\-]?\s*([A-D])/gi);for(const p of pairs)key.set(+p[1],'ABCD'.indexOf(p[2].toUpperCase()))}
  }
  return items.filter(x=>x.question&&x.options.filter(Boolean).length===4).map(x=>({...x,options:x.options.slice(0,4),correct:x.correct>=0?x.correct:(key.has(x.number)?key.get(x.number):-1)}));
 }
 async function readPdfText(file,status){
  const lib=await getPdfJs(),pdf=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise,all=[];
  for(let n=1;n<=pdf.numPages;n++){status.textContent='PDF text read ho raha hai: page '+n+'/'+pdf.numPages;const page=await pdf.getPage(n),data=await page.getTextContent(),rows=new Map();for(const item of data.items){if(!item.str?.trim())continue;const y=Math.round(item.transform[5]/3)*3;rows.set(y,(rows.get(y)||'')+' '+item.str)}all.push(...[...rows.entries()].sort((a,b)=>b[0]-a[0]).map(x=>x[1].trim()))}
  let text=all.join('\n');
  if(text.replace(/\s/g,'').length<80){
   status.textContent='Scanned PDF mili. OCR chal raha hai...';
   const T=await getOcr(),worker=await T.createWorker('eng');
   try{for(let n=1;n<=pdf.numPages;n++){status.textContent='OCR chal raha hai: page '+n+'/'+pdf.numPages;const page=await pdf.getPage(n),viewport=page.getViewport({scale:1.6}),canvas=document.createElement('canvas');canvas.width=viewport.width;canvas.height=viewport.height;await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;const result=await worker.recognize(canvas);all.push(result.data.text);canvas.width=canvas.height=0}}finally{await worker.terminate()}
   text=all.join('\n');
  }
  return text;
 }
 document.getElementById('parseMcqPdf').onclick=async()=>{
  const file=document.getElementById('mcqPdfFile').files[0],status=document.getElementById('pdfImportStatus'),btn=document.getElementById('parseMcqPdf');pdfQuestions.length=0;document.getElementById('pdfQuestionReview').innerHTML='';
  if(!file){status.textContent='Pehle PDF select karein.';return}
  if(file.type!=='application/pdf'||file.size>20*1024*1024){status.textContent='PDF 20 MB se chhoti honi chahiye.';return}
  btn.disabled=true;status.textContent='PDF prepare ho rahi hai...';
  try{
   const raw=await readPdfText(file,status),found=extractPdfQuestions(raw);pdfQuestions.push(...found.slice(0,200));renderSubjectGroups();
   if(!pdfQuestions.length){status.textContent='Questions detect nahi hue. PDF mein numbered questions aur A-D options hone chahiye. OCR bhi har scan ko sahi read nahi kar pata; clearer PDF try karein.';return}
   const keyed=pdfQuestions.filter(q=>q.correct>=0).length;
   status.textContent=found.length+' MCQs mile ('+keyed+' answers answer-key se match hue). Sab answers verify karein.';
   document.getElementById('pdfExtractCount').textContent=pdfQuestions.length+' MCQs found';
   document.getElementById('pdfExtractStats').innerHTML='<span>📄 '+escapeHistoryText(file.name)+'</span><span>📝 '+pdfQuestions.length+' MCQs</span><span>✓ '+keyed+' answers detected</span>';
   document.getElementById('pdfQuestionReview').innerHTML=pdfQuestions.map((q,i)=>'<article class="admin-resource-row" style="display:block;margin:10px 0;padding:14px"><b>MCQ '+(i+1)+'</b><label>Question<textarea data-pdf-question="'+i+'" rows="3">'+escapeHistoryText(q.question)+'</textarea></label>'+q.options.map((o,j)=>'<label>Option '+String.fromCharCode(65+j)+'<input data-pdf-option="'+i+'-'+j+'" value="'+escapeHistoryText(o)+'"></label>').join('')+'<label>Correct answer<select data-pdf-answer="'+i+'"><option value="-1" '+(q.correct<0?'selected':'')+'>Select answer</option><option value="0" '+(q.correct===0?'selected':'')+'>A</option><option value="1" '+(q.correct===1?'selected':'')+'>B</option><option value="2" '+(q.correct===2?'selected':'')+'>C</option><option value="3" '+(q.correct===3?'selected':'')+'>D</option></select></label><label>Rationale / explanation<textarea data-pdf-rationale="'+i+'" rows="2" placeholder="Add or verify why this answer is correct">'+escapeHistoryText(q.explanation||'')+'</textarea></label></article>').join('');
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-question]').forEach(el=>el.oninput=()=>pdfQuestions[+el.dataset.pdfQuestion].question=el.value.trim());
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-option]').forEach(el=>el.oninput=()=>{const [qi,oi]=el.dataset.pdfOption.split('-').map(Number);pdfQuestions[qi].options[oi]=el.value.trim()});
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-answer]').forEach(el=>el.onchange=()=>pdfQuestions[+el.dataset.pdfAnswer].correct=+el.value);
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-rationale]').forEach(el=>el.oninput=()=>pdfQuestions[+el.dataset.pdfRationale].explanation=el.value);
   document.getElementById('pdfTestTitle').value=document.getElementById('pdfTestTitle').value||file.name.replace(/\.pdf$/i,'');
   document.getElementById('pdfTestSize').innerHTML='<option value="20">20 MCQ</option><option value="25">25 MCQ</option><option value="30">30 MCQ</option><option value="50">50 MCQ</option><option value="100">100 MCQ</option><option value="200">200 MCQ</option><option value="all">PDF ke saare '+pdfQuestions.length+' MCQ</option>';
   document.getElementById('pdfTestSize').disabled=false;
  }catch(err){status.textContent='PDF read nahi hui: '+err.message}finally{btn.disabled=false}
 };

 const reusePdfButton=document.getElementById('useResourcePdfForMcq');
 const resourcePdfInput=document.getElementById('resourceFile');
 let selectedResourcePdf=null;
 resourcePdfInput.addEventListener('change',()=>{selectedResourcePdf=resourcePdfInput.files?.[0]||null;reusePdfButton.disabled=!selectedResourcePdf;});
 reusePdfButton.onclick=()=>{
  const file=resourcePdfInput.files?.[0]||selectedResourcePdf;
  if(!file){document.getElementById('resourceStatus').textContent='Pehle PDF select karein.';return}
  if(file.type!=='application/pdf'||file.size>20*1024*1024){document.getElementById('resourceStatus').textContent='PDF format aur 20 MB limit check karein.';return}
  const transfer=new DataTransfer();transfer.items.add(file);document.getElementById('mcqPdfFile').files=transfer.files;
  document.getElementById('pdfTestCourse').value=document.getElementById('resourceCourse').value;
  document.getElementById('pdfTestSubject').value=document.getElementById('resourceSubject').value;
  document.getElementById('pdfTestTitle').value=document.getElementById('resourceTitle').value.trim()||file.name.replace(/\\.pdf$/i,'');
  document.getElementById('pdfBuilder')?.scrollIntoView({behavior:'smooth',block:'start'});
  document.getElementById('parseMcqPdf').click();
 };
 document.getElementById('createPdfBatchTests').onclick=async()=>{
  const button=document.getElementById('createPdfBatchTests'),status=document.getElementById('pdfBatchStatus');
  if(!pdfQuestions.length){status.textContent='Pehle PDF upload karke MCQs extract karein.';return}
  const choice=document.getElementById('pdfTestSize').value,requested=choice==='all'?pdfQuestions.length:Number(choice);
  if(!requested||pdfQuestions.length<requested){status.textContent='Selected '+requested+' MCQs ka test banane ke liye PDF mein itne MCQs nahi hain.';return}
  if(pdfQuestions.some(q=>q.correct<0)){status.textContent='Pehle sabhi selected MCQs ke correct answers verify karein.';return}
  const selected=pdfQuestions.slice(0,requested),batchSize=choice==='all'?500:requested,batches=[];
  for(let i=0;i<selected.length;i+=batchSize)batches.push(selected.slice(i,i+batchSize));
  const category=document.getElementById('pdfTestCategory').value;
  const prefix=({subject:'Subject Test','full-mock':'Full Mock Test',mini:'Mini Test',pyq:'PYQ Test',special:'Special Practice',daily:'Daily Challenge'})[category]||'Subject Test';
  const course=document.getElementById('pdfTestCourse').value,subject=normalizeNursingSubject(document.getElementById('pdfTestSubject').value);
  const base=(document.getElementById('pdfTestTitle').value.trim()||subject+' Practice').replace(/\s+/g,' ');
  const suffix=batches.length>1?' (maximum 500 MCQs per test)':'';
  if(!confirm(batches.length+' '+prefix+' create honge, har ek mein maximum '+batchSize+' MCQs'+suffix+'. Continue?'))return;
  button.disabled=true;let made=0;status.textContent='Tests create ho rahe hain...';
  try{
   for(let i=0;i<batches.length;i++){
    const title=prefix+' - '+base+(batches.length>1?' '+String(i+1).padStart(2,'0'):'');
    await window.DHATRI_AUTH.saveAdminTest({course_id:course,title,subject,duration_minutes:+document.getElementById('pdfTestDuration').value,questions:batches[i].map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:document.getElementById('pdfTestPublished').checked});
    made++;status.textContent=made+'/'+batches.length+' tests saved...';
   }
   const used=batches.reduce((n,b)=>n+b.length,0),remainder=pdfQuestions.length-used;
   status.textContent='Done: '+made+' tests create hue ('+used+' MCQs saved). '+remainder+' MCQs select nahi hue / extra bach gaye.';
   await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent=made+' tests save hue; baaki mein error: '+(err.message||'Unknown error');await drawAdminTests()}
  finally{button.disabled=false}
 };
 document.getElementById('savePdfToQuestionBank').onclick=async()=>{
  const status=document.getElementById('pdfBankStatus'),btn=document.getElementById('savePdfToQuestionBank');
  if(!pdfQuestions.length){status.textContent='Pehle PDF read karke MCQs extract karein.';return}
  if(pdfQuestions.some(q=>q.correct<0)){status.textContent='Pehle har MCQ ka correct answer select karein.';return}
  btn.disabled=true;status.textContent='Saare MCQs Question Bank mein save ho rahe hain...';
  try{const result=await window.DHATRI_AUTH.saveQuestionBankBatch(pdfQuestions.map(q=>({course_id:document.getElementById('pdfTestCourse').value,subject:normalizeNursingSubject(q.subject||document.getElementById('pdfTestSubject').value),topic:'PDF Import',question:q.question,options:q.options,correct_index:q.correct,rationale:q.explanation||'',difficulty:'moderate',target_categories:[document.getElementById('pdfQbCategory').value],source_file_name:document.getElementById('mcqPdfFile').files[0]?.name||null})));
   status.textContent=result.saved+' MCQs saved; '+result.duplicates+' duplicate(s) skipped. Ab sabhi saved MCQs Public Library mein available hain. Unique code auto-generate hoga.';
   await drawMcqUploadSummary();
  }catch(err){status.textContent=err.message}finally{btn.disabled=false}
 };

 pdfForm.onsubmit=async e=>{
  e.preventDefault();const status=document.getElementById('pdfTestStatus'),btn=pdfForm.querySelector('[type=submit]');
  if(!pdfQuestions.length){status.textContent='Pehle PDF read karein.';return}
  const choice=document.getElementById('pdfTestSize').value,limit=choice==='all'?pdfQuestions.length:Number(choice);
  if(!limit||pdfQuestions.length<limit){status.textContent='Selected MCQ count ke liye PDF mein questions kam hain.';return}
  const selected=pdfQuestions.slice(0,limit);
  if(selected.some(q=>q.correct<0)){status.textContent='Selected questions mein har correct answer verify/select karein.';return}
  const published=document.getElementById('pdfTestPublished').checked;
  const category=document.getElementById('pdfTestCategory').value,categoryPrefix=({subject:'Subject Test','full-mock':'Full Mock Test',mini:'Mini Test',pyq:'PYQ Test',special:'Special Practice',daily:'Daily Challenge'})[category]||'Subject Test';
  const rawTitle=document.getElementById('pdfTestTitle').value.trim()||'Nursing Practice';
  const baseTitle=rawTitle.toLowerCase().startsWith(categoryPrefix.toLowerCase())?rawTitle:categoryPrefix+' - '+rawTitle;
  const batches=[];for(let i=0;i<selected.length;i+=500)batches.push(selected.slice(i,i+500));
  btn.disabled=true;let made=0;
  try{
   for(let i=0;i<batches.length;i++){
    const title=batches.length>1?baseTitle+' '+String(i+1).padStart(2,'0'):baseTitle;
    await window.DHATRI_AUTH.saveAdminTest({course_id:document.getElementById('pdfTestCourse').value,title,subject:normalizeNursingSubject(document.getElementById('pdfTestSubject').value),duration_minutes:+document.getElementById('pdfTestDuration').value,questions:batches[i].map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:document.getElementById('pdfTestPublished').checked});
    made++;status.textContent=made+'/'+batches.length+' test save ho gaye...';
   }
   const total=selected.length;pdfForm.reset();pdfQuestions.length=0;document.getElementById('pdfQuestionReview').innerHTML='<p class="pdf-help">Abhi questions load nahi hue hain.</p>';document.getElementById('pdfFileInfo').textContent='Abhi koi PDF select nahi hai.';document.getElementById('pdfExtractCount').textContent='0 MCQs found';document.getElementById('pdfExtractStats').innerHTML='<span>📘 PDF se questions extract karein</span>';document.getElementById('pdfImportStatus').textContent='';document.getElementById('pdfTestSize').disabled=true;document.getElementById('pdfTestDuration').value=20;
   status.textContent=total+' MCQs se '+made+' test(s) successfully create hue. '+(published?'Students ke liye publish hue.':'Draft status mein save hue.');
   await drawAdminTests();refreshAdminInsights()
  }catch(err){status.textContent=made+' test(s) save hue; baaki create nahi hue: '+(err.message||'Unknown error');await drawAdminTests()}
  finally{btn.disabled=false}
 };
 document.getElementById('autoCreateMiniTests').onclick=async()=>{
  const button=document.getElementById('autoCreateMiniTests'),status=document.getElementById('autoMiniTestStatus');
  if(!pdfQuestions.length){status.textContent='Pehle PDF select karke MCQs extract karein.';return}
  if(pdfQuestions.some(q=>q.correct<0)){status.textContent='Pehle sabhi '+pdfQuestions.length+' MCQs ke correct answers verify/select karein.';return}
  const batches=[];for(let i=0;i<pdfQuestions.length;i+=20)batches.push(pdfQuestions.slice(i,i+20));
  if(batches.length===1&&batches[0].length<20){status.textContent='Mini Test banane ke liye kam se kam 20 MCQs chahiye.';return}
  if(!confirm(pdfQuestions.length+' MCQs se '+batches.length+' Mini Tests (20 MCQ per test) NORCET-12 course mein banayein?'))return;
  button.disabled=true;status.textContent='Mini Tests save ho rahe hain...';let made=0;
  try{
   const subject=document.getElementById('pdfTestSubject').value,publish=document.getElementById('pdfTestPublished').checked;
   for(let i=0;i<batches.length;i++){
    const batch=batches[i];
    await window.DHATRI_AUTH.saveAdminTest({course_id:'norcet12',title:'NORCET 12 Mini Test '+String(i+1).padStart(2,'0'),subject,duration_minutes:20,questions:batch.map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:publish});
    made++;status.textContent=made+'/'+batches.length+' Mini Tests save ho gaye...';
   }
   status.textContent='Success! '+pdfQuestions.length+' MCQs se '+made+' Mini Tests NORCET-12 course mein save ho gaye. '+(publish?'Students ke liye published.':'Draft mein saved; Test Management se publish karein.');
   await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent=made+' Mini Tests save hue; baaki mein error: '+err.message}
  finally{button.disabled=false}
 };
 const form=document.getElementById('resourceForm'),status=document.getElementById('resourceStatus');
 document.getElementById('resourceReset').onclick=()=>{form.reset();selectedResourcePdf=null;reusePdfButton.disabled=true;document.getElementById('resourceId').value='';document.getElementById('resourceFile').required=true;document.getElementById('resourceFormTitle').textContent='Add study material';status.textContent=''};
 form.onsubmit=async e=>{
  e.preventDefault();const save=form.querySelector('[type=submit]');save.disabled=true;status.textContent='Saving...';
  try{
   const file=document.getElementById('resourceFile').files[0];let uploaded=null;
   if(file)uploaded=await window.DHATRI_AUTH.uploadResource(file);
   const id=document.getElementById('resourceId').value,old=records.find(x=>x.id===id);
   await window.DHATRI_AUTH.saveResource({id:id||undefined,course_id:document.getElementById('resourceCourse').value,subject:document.getElementById('resourceSubject').value,topic:document.getElementById('resourceTopic').value.trim(),title:document.getElementById('resourceTitle').value.trim(),description:document.getElementById('resourceDescription').value.trim(),file_url:uploaded?.url||old?.file_url,file_name:uploaded?.name||old?.file_name,is_published:document.getElementById('resourcePublished').checked});
   form.reset();document.getElementById('resourceId').value='';document.getElementById('resourceFile').required=true;document.getElementById('resourceFormTitle').textContent='Add study material';status.textContent='Resource successfully saved.';await draw();
  }catch(err){status.textContent=err.message}finally{save.disabled=false}
 };
 // Subject folders > uploaded tests > individual MCQs.
 const mcqInventory=document.createElement('section');mcqInventory.className='admin-list-card';
 mcqInventory.innerHTML='<div style="background:linear-gradient(135deg,#eef4ff,#f5f0ff);border:1px solid #dce6fb;border-radius:18px;padding:18px;margin-bottom:16px"><span class="module-kicker">CONTENT LIBRARY</span><h2 style="margin:6px 0;color:#172554">MCQ Folder Library</h2><p style="margin:0;color:#526078">Subject folder kholo → PDF/test folder chuno → saare MCQs aur explanations dekho. Saved MCQs students ke liye seedhe available hain.</p><div id="mcqLibStats" style="display:flex;gap:9px;flex-wrap:wrap;margin-top:14px"></div></div><input id="mcqLibSearch" type="search" placeholder="Folder, test ya question search karein..." style="width:100%;box-sizing:border-box;padding:13px 15px;border:1px solid #d8dfeb;border-radius:12px;margin:0 0 14px;font:inherit"><div id="mcqUploadSummary">MCQ library load ho rahi hai...</div><button type="button" id="refreshMcqUploadSummary" class="outline-button" style="margin-top:14px">↻ Refresh Library</button>';
 moduleView.appendChild(mcqInventory);
 let mcqLibraryRows=[];
 const libEsc=v=>escapeHistoryText(String(v??''));
 function drawMcqLibrary(filter=''){
   const box=document.getElementById('mcqUploadSummary'),stats=document.getElementById('mcqLibStats');if(!box)return;
   const query=filter.trim().toLowerCase(),subjectMap=new Map();
   mcqLibraryRows.forEach(q=>{const subject=normalizeNursingSubject(q.subject);if(!subjectMap.has(subject))subjectMap.set(subject,[]);subjectMap.get(subject).push(q)});
   const folders=[...subjectMap.entries()].map(([subject,items])=>({subject,items,tests:(()=>{const m=new Map();items.forEach(q=>{const name=q.source_file_name||q.topic||'General MCQ Test';if(!m.has(name))m.set(name,[]);m.get(name).push(q)});return [...m.entries()].map(([name,qs])=>({name,qs}))})()})).filter(f=>!query||f.subject.toLowerCase().includes(query)||f.tests.some(t=>t.name.toLowerCase().includes(query)||t.qs.some(q=>(q.question||'').toLowerCase().includes(query))));
   const total=mcqLibraryRows.length,testCount=folders.reduce((n,f)=>n+f.tests.length,0);
   stats.innerHTML='<span style="background:#fff;border:1px solid #dbe5f5;border-radius:11px;padding:8px 12px;font-size:13px">📁 <b>'+folders.length+'</b> Subjects</span><span style="background:#fff;border:1px solid #dbe5f5;border-radius:11px;padding:8px 12px;font-size:13px">📝 <b>'+testCount+'</b> Folders</span><span style="background:#fff;border:1px solid #dbe5f5;border-radius:11px;padding:8px 12px;font-size:13px">❓ <b>'+total+'</b> MCQs</span>';
   if(!total){box.innerHTML='<div style="padding:24px;text-align:center;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:15px"><div style="font-size:30px">📂</div><b>Library abhi empty hai</b><p style="color:#64748b;margin-bottom:0">PDF se MCQs import karke Public Library mein save karein.</p></div>';return}
   if(!folders.length){box.innerHTML='<p style="padding:18px;text-align:center">Is search se koi folder ya MCQ nahi mila.</p>';return}
   box.innerHTML=folders.map((folder,fi)=>{
    const colors=['#fff7e8','#edf5ff','#f2edff','#eaf9f1','#fff0f2'];
    return '<details class="mcq-lib-folder" open style="border:1px solid #e1e7f0;border-radius:16px;margin:10px 0;overflow:hidden;background:#fff"><summary style="list-style:none;cursor:pointer;padding:15px;background:'+colors[fi%colors.length]+';display:flex;align-items:center;gap:12px"><span style="width:43px;height:43px;border-radius:13px;background:#fff;display:grid;place-items:center;font-size:23px">📁</span><span style="flex:1;min-width:0"><b style="display:block;color:#1e293b;font-size:15px">'+libEsc(folder.subject)+'</b><small style="color:#64748b">'+folder.tests.length+' folders · '+folder.items.length+' MCQs</small></span><b style="background:#fff;border-radius:10px;padding:7px 10px;color:#334155">'+folder.items.length+'</b><span style="color:#64748b">⌄</span></summary><div style="padding:8px 10px">'+folder.tests.map((test,ti)=>{
     const matched=test.qs.filter(q=>!query||test.name.toLowerCase().includes(query)||folder.subject.toLowerCase().includes(query)||(q.question||'').toLowerCase().includes(query));
     if(query&&!matched.length)return '';
     return '<details class="mcq-lib-test" '+(query?'open':'')+' style="border:1px solid #e7ebf2;border-radius:12px;margin:8px 0;overflow:hidden"><summary style="list-style:none;cursor:pointer;padding:12px;display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:#edf4ff;color:#2862b5;display:grid;place-items:center;font-weight:800">'+(ti+1)+'</span><span style="flex:1;min-width:0"><b style="display:block;font-size:14px;color:#263449;overflow-wrap:anywhere">'+libEsc(test.name)+'</b><small style="color:#738096">'+test.qs.length+' MCQs · Public library</small></span><span style="font-size:12px;font-weight:800;color:#166534;background:#e8f8ee;padding:6px 9px;border-radius:9px">'+test.qs.length+'</span></summary><div style="padding:0 12px 12px;background:#fbfcfe">'+matched.map((q,qi)=>{
      const opts=Array.isArray(q.options)?q.options:[],ci=Number(q.correct_index);
      return '<details style="border-top:1px solid #e8edf4;padding:10px 0"><summary style="cursor:pointer;display:flex;gap:9px;align-items:flex-start;list-style:none"><b style="color:#64748b;min-width:34px">'+libEsc(q.question_code||('Q'+(qi+1)))+'</b><span style="flex:1;font-size:13px;line-height:1.5;color:#263449">'+libEsc(q.question||'Question text unavailable')+'</span></summary><div style="padding:10px 0 2px 42px;font-size:12px;color:#526078">'+opts.map((o,oi)=>'<div style="padding:5px 8px;margin:4px 0;border-radius:7px;background:'+(oi===ci?'#e8f8ee':'#f1f5f9')+';color:'+(oi===ci?'#166534':'#475569')+'">'+String.fromCharCode(65+oi)+'. '+libEsc(o)+(oi===ci?' ✓ Correct':'')+'</div>').join('')+'<p style="margin:8px 0 0"><b>Explanation:</b> '+libEsc(q.rationale||'Not added')+'</p></div></details>';
     }).join('')+'</div></details>';
    }).join('')+'</div></details>';
   }).join('');
  }
  async function drawMcqUploadSummary(){
  const box=document.getElementById('mcqUploadSummary');if(!box)return;box.textContent='MCQ library load ho rahi hai...';
  try{mcqLibraryRows=await window.DHATRI_AUTH.listQuestionBankUploads();drawMcqLibrary(document.getElementById('mcqLibSearch')?.value||'')}
  catch(e){box.innerHTML='<p>Library load nahi hui: '+libEsc(e.message)+'</p>'}
 }
 document.getElementById('refreshMcqUploadSummary').onclick=drawMcqUploadSummary;
 document.getElementById('mcqLibSearch').addEventListener('input',e=>drawMcqLibrary(e.target.value));
 let mcqLibrarySendTargets=[];
 drawMcqUploadSummary();
 // Admin navigation: open one section at a time, like separate pages.
 const controlMenu=document.createElement('section');
 controlMenu.className='admin-control-list';
 controlMenu.innerHTML='';
 const adminSections=[...moduleView.children].filter(el=>!el.classList.contains('module-hero')&&el!==controlMenu);
 const sectionMeta=[
  ['PDF Upload','Study notes ki PDF upload karein aur students ke liye publish karein.','↑'],
  ['Uploaded PDFs','Pehle upload ki hui PDFs dekhein, edit karein ya publish karein.','▤'],
  ['Manual Test Builder','Khud questions add karke MCQ test banayein.','☷'],
  ['HTML Test Import','NNL Offline Test HTML se questions, answers aur images import karein.','⇩'],
  ['Course Price & Payments','Course price, validity, UPI aur payment requests manage karein.','₹'],
  ['Coupons & Offers','Discount coupons aur referral offers manage karein.','％'],
  ['PDF to MCQ Test','PDF se 20, 50, 100 ya saare MCQs ka test banayein.','⇧'],
    ['Student Performance','Students ke test attempts aur learning report dekhein.','▥'],
  ['Students Folder','Registered students, profile, purchase status aur manual reminders dekhein.','👥'],
  ['MCQ Folder Library','Subject → PDF/Test → har MCQ ki list dekhein.','📁']
 ];
 const backButton=document.createElement('button');backButton.type='button';backButton.className='outline-button';backButton.textContent='← Back to Admin Panel';backButton.style.cssText='width:100%;margin:0 0 14px';
 function showAdminMenu(){
  controlMenu.style.display='';
  backButton.remove();
  adminSections.forEach(card=>{card.hidden=true;card.style.setProperty('display','none','important')});
  controlMenu.querySelectorAll('[data-admin-open]').forEach(btn=>btn.setAttribute('aria-expanded','false'));
  window.scrollTo({top:0,behavior:'smooth'});
 }
 backButton.addEventListener('click',showAdminMenu);
 adminSections.forEach((card,index)=>{
  card.hidden=true;card.style.setProperty('display','none','important');
  const meta=sectionMeta[index]||[card.querySelector('h2,h3,b')?.textContent?.trim()||('Admin section '+(index+1)),'Manage this section.','⚙'];
  const item=document.createElement('button');item.type='button';item.className='admin-accordion-trigger';item.dataset.adminOpen=String(index);item.style.cssText='width:100%;text-align:left;margin:7px 0;cursor:pointer';
  item.innerHTML='<span class="admin-accordion-icon">'+meta[2]+'</span><span class="admin-accordion-copy"><b>'+meta[0]+'</b></span><span class="admin-accordion-arrow" aria-hidden="true">→</span>';
  item.addEventListener('click',()=>{
   controlMenu.style.display='none';
   adminSections.forEach(section=>{const active=section===card;section.hidden=!active;if(active)section.style.removeProperty('display');else section.style.setProperty('display','none','important')});
   card.insertBefore(backButton,card.firstChild);item.setAttribute('aria-expanded','true');
   window.scrollTo({top:0,behavior:'smooth'});
  });
  controlMenu.appendChild(item);
 });
 moduleView.insertBefore(controlMenu,moduleView.children[1]||null);
 showAdminMenu();
}

function helpPage(){
 shell('HELP CENTRE','Help & support','Nursing Learning use karne mein madad aur common questions.','<div class="account-page-grid"><section class="account-panel"><span class="module-kicker">GETTING STARTED</span><h2>How can we help?</h2><div class="account-faq"><b>1. Course kaise open karein?</b><p>My Courses mein jaakar apna course select karein. Paid course ke liye approved access zaroori hai.</p></div><div class="account-faq"><b>2. Test kaise dein?</b><p>Test Series kholein, available test choose karein aur Start Test par tap karein.</p></div><div class="account-faq"><b>3. PDF notes kahan milenge?</b><p>Notes & Resources ya apne enrolled course ke Study Material section mein dekhein.</p></div><div class="account-faq"><b>4. Progress save nahi ho rahi?</b><p>Account mein sign in karein aur internet connection check karke page refresh karein.</p></div></section><section class="account-panel"><span class="module-kicker">ACCOUNT HELP</span><h2>Login support</h2><p class="muted">Login ya account check karne ke liye neeche button use karein.</p><button class="primary-button" id="helpAccountBtn">Open my account →</button><p class="account-note">Apna password kisi ke saath share na karein.</p></section></div>');
 document.getElementById('helpAccountBtn').onclick=()=>window.DHATRI_AUTH?.open?.();
}
function aboutPage(){
 shell('ABOUT US','About Nursing Learning','Aapki nursing journey, ek sahi raaste par.','<section class="account-panel about-panel"><div class="about-brand-mark">D<span>+</span></div><span class="module-kicker">NURSING LEARNING PLATFORM</span><h2>Nursing Learning</h2><p>Indian nursing students aur nursing officer aspirants ke liye learning, practice aur exam preparation platform.</p><div class="about-feature-grid"><div><b>Learn</b><small>Subject-wise notes aur study resources</small></div><div><b>Practice</b><small>MCQs aur explanations</small></div><div><b>Prepare</b><small>Mock tests aur exam-focused learning</small></div></div><p class="account-note">Version 1.0 · © 2026</p></section>');
}
function settingsPage(){
 const key='dhatripath-user-settings-v1';let prefs={dailyGoal:20,studyReminders:true};try{prefs={...prefs,...JSON.parse(localStorage.getItem(key)||'{}')}}catch(e){}
 shell('PREFERENCES','Settings','Apni study preferences yahan manage karein.','<section class="account-panel settings-panel"><span class="module-kicker">STUDY PREFERENCES</span><h2>Learning goals</h2><label class="account-field">Daily question goal<select id="settingDailyGoal"><option value="10">10 questions</option><option value="20">20 questions</option><option value="30">30 questions</option><option value="50">50 questions</option><option value="100">100 questions</option></select></label><label class="account-setting-row"><span><b>Study reminders</b><small>Reminder preference save karein (in-app preference).</small></span><input id="settingReminders" type="checkbox"></label><div id="settingsStatus" class="resource-status"></div><button class="primary-button" id="saveSettings">Save settings →</button><p class="account-note">Ye preferences is device/browser mein save hoti hain. Browser data clear karne par reset ho sakti hain.</p></section>');
 document.getElementById('settingDailyGoal').value=String(prefs.dailyGoal);document.getElementById('settingReminders').checked=!!prefs.studyReminders;
 document.getElementById('saveSettings').onclick=()=>{const next={dailyGoal:Number(document.getElementById('settingDailyGoal').value),studyReminders:document.getElementById('settingReminders').checked};try{localStorage.setItem(key,JSON.stringify(next));document.getElementById('settingsStatus').textContent='Settings successfully saved.'}catch(e){document.getElementById('settingsStatus').textContent='Settings save nahi ho paayi.'}};
}
function profilePage(){
 const user=window.DHATRI_AUTH?.getUser?.();const meta=user?.user_metadata||{};const email=user?.email||'Not signed in';const name=meta.full_name||meta.name||'Nursing Student';
 shell('MY ACCOUNT','My profile','Apni profile details update karein.','<section class="account-panel profile-panel"><div class="profile-large-avatar">'+(user?'✓':'S')+'</div><span class="module-kicker">STUDENT PROFILE</span><h2>'+escapeHistoryText(name)+'</h2><p class="profile-email">'+escapeHistoryText(email)+'</p><form id="profileEditForm" class="profile-edit-form"><label class="account-field">Full name<input id="profileName" type="text" maxlength="80" value="'+escapeHistoryText(meta.full_name||meta.name||'')+'" placeholder="Apna naam"></label><label class="account-field">State<input id="profileState" type="text" maxlength="60" value="'+escapeHistoryText(meta.state||'')+'" placeholder="Your state"></label><label class="account-field">Mobile number<input id="profileMobile" type="tel" maxlength="15" value="'+escapeHistoryText(meta.mobile||'')+'" placeholder="Mobile number"></label><div id="profileEditStatus" class="resource-status" aria-live="polite"></div><button class="primary-button" type="submit" '+(!user?'disabled':'')+'>Save profile →</button></form><div class="profile-detail-row"><span>Account status</span><b>'+(user?'Signed in':'Guest user')+'</b></div><p class="account-note">Email change aur OTP verification abhi is form ka hissa nahi hain. Profile details aapke account metadata mein save hongi.</p><button class="outline-button" id="profileAccountBtn">'+(user?'Manage account':'Sign in / Create account')+' →</button></section>');
 document.getElementById('profileAccountBtn').onclick=()=>window.DHATRI_AUTH?.open?.();
 document.getElementById('profileEditForm').onsubmit=async e=>{e.preventDefault();const status=document.getElementById('profileEditStatus');const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;status.textContent='Saving...';try{await window.DHATRI_AUTH.updateProfile({full_name:document.getElementById('profileName').value.trim(),state:document.getElementById('profileState').value.trim(),mobile:document.getElementById('profileMobile').value.trim()});status.textContent='Profile successfully update ho gayi.';profilePage()}catch(err){status.textContent=err.message||'Profile save nahi ho paayi.';button.disabled=false}};
}
async function notificationsPage(){
 shell('MY ACCOUNT','Notifications','Course updates aur expiry reminders yahan dekhein.','<section class="account-panel"><div class="notification-list" id="studentNotificationList"><p class="account-note">Notifications load ho rahi hain...</p></div></section>');
 const list=document.getElementById('studentNotificationList');
 try{const items=await window.DHATRI_AUTH?.getCourseNotifications?.()||[];if(!items.length){list.innerHTML='<p class="account-note">Abhi koi notification nahi hai.</p>';return}list.innerHTML=items.map(n=>'<article class="student-notification '+(n.read_at?'is-read':'is-unread')+'"><div class="notification-item-top"><b>'+escapeHistoryText(n.title||'Course update')+'</b><small>'+new Date(n.created_at).toLocaleString()+'</small></div><p>'+escapeHistoryText(n.message||'')+'</p>'+(n.read_at?'':'<button class="outline-button notification-read-btn" data-notification-id="'+escapeHistoryText(n.id)+'">Mark as read</button>')+'</article>').join('');list.querySelectorAll('.notification-read-btn').forEach(btn=>btn.onclick=async()=>{btn.disabled=true;try{await window.DHATRI_AUTH.markCourseNotificationRead(btn.dataset.notificationId);notificationsPage()}catch(err){btn.disabled=false;alert(err.message||'Could not update notification')}})}catch(err){list.innerHTML='<p class="account-note">Notifications load nahi ho paayi: '+escapeHistoryText(err.message||'Please try again.')+'</p>'}
}

function classesPage(){
 const body='<div class="class-category-grid">'+
 '<a class="class-category-card live" href="#courses"><span>🔴</span><b>Live Classes</b><small>Live batch aur scheduled lectures</small><em>Explore batches →</em></a>'+
 '<a class="class-category-card recorded" href="#courses"><span>🎥</span><b>Recorded Classes</b><small>Apne time par lectures dekhein</small><em>View courses →</em></a>'+
 '<a class="class-category-card revision" href="#courses"><span>📖</span><b>Revision Classes</b><small>Important topics ka quick revision</small><em>Explore →</em></a>'+
 '<a class="class-category-card schedule" href="#courses"><span>🗓️</span><b>Class Schedule</b><small>Batch-wise class details</small><em>View schedule →</em></a></div>'+
 '<div class="module-notice"><b>Classes update</b><p>Class videos aur timetable admin ke dwara add hone par yahan available honge.</p></div>';
 shell('LEARN WITH FACULTY','Classes','Live, recorded aur revision classes ek jagah par.',body);
}
function generic(key){const data={exams:['YOUR CAREER PATH','Exam Preparation','Apne target exam ke hisaab se preparation organise karein.',['AIIMS NORCET','ESIC Nursing Officer','RRB Nursing','State Staff Nurse','Community Health Officer (CHO)','GNM / ANM']],notes:['STUDY LIBRARY','Notes & Resources','Revision notes aur learning resources ke liye dedicated jagah.',['Quick revision notes','Clinical procedures','Important definitions','Previous year questions']],updates:['STAY INFORMED','Exam Updates','Official recruitment notices aur important dates yahan organise honge.',['Recruitment notifications','Admit cards & results','Syllabus & exam pattern']]}[key];shell(data[0],data[1],data[2],'<div class="module-grid">'+data[3].map(x=>card(x,'Learning content is being prepared and verified.','#qbank','PRACTICE')).join('')+'</div><div class="module-notice"><b>Content status</b><p>Is section ka structure taiyar hai. Verified study material aur official links agle phase mein add honge.</p></div>')}
async function dailyLiveTestPage(){
 moduleView.innerHTML='<div class="daily-live-page"><h1 class="daily-live-heading">Daily Live Test</h1><p class="daily-live-subheading">Free daily practice · 20 MCQ</p><div id="dailyLiveTestContent"><p class="daily-live-loading">Test load ho raha hai...</p></div></div>';
 const el=document.getElementById('dailyLiveTestContent');
 try{
  const live=await window.DHATRI_AUTH.listDailyLiveTest();
  if(!el)return;
  if(!live){el.innerHTML='<p class="daily-live-empty">Abhi koi Daily Live Test available nahi hai.</p>';return}
  const start=live.daily_live_starts_at?new Date(live.daily_live_starts_at).getTime():Date.now();
  const ready=Date.now()>=start;
  el.innerHTML='<article class="daily-live-published"><div class="daily-live-status">'+(ready?'● LIVE NOW':'● UPCOMING LIVE TEST')+'</div><h2>'+escapeHistoryText(live.title)+'</h2><p>'+escapeHistoryText(live.subject)+' · '+(live.questions||[]).length+' MCQ · '+Number(live.duration_minutes||20)+' min</p><div class="daily-live-countdown" id="dailyLiveCountdown"></div><button type="button" class="primary-button" id="startDailyLiveUploaded" '+(ready?'':'disabled')+'>'+(ready?'Start Test →':'Start Test · '+new Date(start).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})+' par')+'</button></article>';
  const button=document.getElementById('startDailyLiveUploaded'),countdown=document.getElementById('dailyLiveCountdown');
  const tick=()=>{const left=Math.max(0,start-Date.now());if(left>0){if(countdown)countdown.textContent='LIVE HONE MEIN '+String(Math.floor(left/3600000)).padStart(2,'0')+':'+String(Math.floor(left%3600000/60000)).padStart(2,'0')+':'+String(Math.floor(left%60000/1000)).padStart(2,'0')+' BAAKI';if(button){button.disabled=true;button.textContent='Test 12:00 AM par live hoga'}}else{if(countdown)countdown.textContent='TEST IS LIVE';if(button){button.disabled=false;button.textContent='Start Daily Live Test →';}}};
  tick();let timer=null;if(Date.now()<start){timer=setInterval(()=>{if(!document.getElementById('dailyLiveTestContent')){clearInterval(timer);return}tick();if(Date.now()>=start)clearInterval(timer)},1000)}
  button?.addEventListener('click',()=>{if(Date.now()>=start)startCustomTest(live.id)});
 }catch(err){if(el)el.innerHTML='<div class="module-notice">Daily Live Test load nahi hua: '+escapeHistoryText(err.message)+'</div>'}
}
function render(key){if(key.startsWith('norcet12-subject-folder-')){setActive('norcet12');moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);norcet12SubjectFolderPage(decodeURIComponent(key.slice('norcet12-subject-folder-'.length)));return}if(key==='norcet12-subject'){key='norcet12';setActive(key);moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);norcet12CategoryPage('subject');return}if(!pageNames[key])key='home';setActive(key);moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);if(key==='home')home();else if(key==='daily-live-test')dailyLiveTestPage();else if(key==='qbank')practice();else if(key==='pyq')pyqExamsPage();else if(key==='practicehub')practiceHubPage();else if(key==='livehub')liveHubPage();else if(key==='createhub')createHubPage();else if(key==='makeown')ownTestBuilderPage();else if(key==='mypractice')myPracticePage();else if(key==='dailyround'||key==='dailyquiz'||key==='custommock')testTypePage(key);else if(key==='assessment')assessmentPage();else if(key==='tests')tests();else if(key==='norcet12')norcet12Page();else if(key.startsWith('norcet12-'))norcet12CategoryPage(key.slice(9));else if(key==='pyqtests')testCategoryListPage('pyq');else if(key==='minitests')testCategoryListPage('mini');else if(key==='courses')courses();else if(key==='classes')classesPage();else if(key==='notes')notes();else if(key==='admin')admin();else if(key==='help')helpPage();else if(key==='about')aboutPage();else if(key==='settings')settingsPage();else if(key==='profile')profilePage();else if(key==='notifications')notificationsPage();else generic(key)}
function navigateFromHash(){render((location.hash||'#home').slice(1))}
document.addEventListener('submit',e=>{if(e.target?.id==='ownTestForm'){e.preventDefault();createOwnTest(e)}});
document.addEventListener('change',e=>{if(e.target?.id==='ownQuestionCount')updateOwnTestTime();if(e.target?.name==='ownTags'||e.target?.id==='ownSubject'||e.target?.id==='ownQbCategory')updateOwnQuestionAvailability()});
document.addEventListener('click',e=>{const own=e.target.closest('[data-own-attempt]');if(own){e.preventDefault();startOwnTest(own.dataset.ownAttempt);return}});
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;const key=link.getAttribute('href').slice(1);if(pageNames[key]||key==='norcet12-subject'||key.startsWith('norcet12-subject-folder-')){e.preventDefault();go(key)}else if(['start-20','start-50','start-100'].includes(key)){e.preventDefault();startTest(Number(key.split('-')[1]));window.scrollTo(0,0)}else if(key==='start-all'||key==='start-40'){e.preventDefault();startTest(9999);window.scrollTo(0,0)}else if(key==='start-norcet'){e.preventDefault();startTest(20);window.scrollTo(0,0)}else if(key.startsWith('subject-test-')){e.preventDefault();startTest(20,decodeURIComponent(key.slice(13)));window.scrollTo(0,0)}else if(key.startsWith('custom-test-')){e.preventDefault();startCustomTest(key.slice(12));window.scrollTo(0,0)}});
document.querySelectorAll('[data-section]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();go(el.dataset.section)}));
window.addEventListener('popstate',navigateFromHash);window.addEventListener('hashchange',navigateFromHash);
menuButton?.addEventListener('click',()=>sidebar.classList.toggle('open'));
document.addEventListener('click',e=>{if(window.innerWidth<=760&&sidebar?.classList.contains('open')&&!sidebar.contains(e.target)&&!menuButton?.contains(e.target))sidebar.classList.remove('open')});
const search=document.getElementById('globalSearch');search?.addEventListener('keydown',e=>{if(e.key==='Enter'){const q=search.value.toLowerCase();const target=q.includes('test')?'tests':q.includes('exam')?'exams':q.includes('note')?'notes':q.includes('course')?'courses':'qbank';go(target)}});
window.DHATRI_GO=go;
navigateFromHash();
if(window.DHATRI_AUTH?.getUser?.())dpSyncLearningState();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js?v=99',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));


/* DHATRIPATH 1-7 feature pack: planner, rewards, library bookmarks and tutor workspace */
pageNames.planner='Study Planner';
pageNames.rewards='Rewards & Leaderboard';
pageNames.tutor='Nursing Tutor';

const DP_ACTIVITY_KEY='dhatripath-activity-v1';
const DP_REWARDS_KEY='dhatripath-rewards-v1';
const DP_PLAN_KEY='dhatripath-study-plan-v1';
const DP_BOOKMARK_KEY='dhatripath-bookmarks-v1';
function dpRead(key,fallback){try{const v=JSON.parse(localStorage.getItem(key)||'null');return v??fallback}catch(e){return fallback}}
function dpWrite(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}}
function dpToday(){return new Date().toISOString().slice(0,10)}
let dpSyncBusy=false,dpSyncQueued=false;
function dpLocalLearningState(){
 return {activity:dpRead(DP_ACTIVITY_KEY,{}),rewards:dpRead(DP_REWARDS_KEY,{points:0,earned:[],events:[]}),plan:dpRead(DP_PLAN_KEY,{goal:20,tasks:[]}),bookmarks:dpRead(DP_BOOKMARK_KEY,[]),practiceProgress:dpRead(PRACTICE_PROGRESS_KEY,{})};
}
function dpMergeLearningState(cloud,local){
 const c=cloud&&typeof cloud==='object'?cloud:{};
 const activity={...(c.activity||{}),...(local.activity||{})};
 const cr=c.rewards||{},lr=local.rewards||{},earned=[...new Set([...(cr.earned||[]),...(lr.earned||[])])];
 const eventsMap=new Map();[...(cr.events||[]),...(lr.events||[])].forEach(e=>{const k=[e.kind,e.reference,e.date].join('|');eventsMap.set(k,e)});
 const events=[...eventsMap.values()].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).slice(0,100);
 const rewards={points:earned.reduce((sum,id)=>sum+(id.startsWith('practice:')?2:id.startsWith('test:')?10:1),0),earned,events};
 const plan=(c.plan&&Array.isArray(c.plan.tasks)&&c.plan.tasks.length)?c.plan:(local.plan||{goal:20,tasks:[]});
 const bookmarks=[...new Set([...(c.bookmarks||[]),...(local.bookmarks||[])])];
 const practiceProgress={...(c.practiceProgress||{})};Object.entries(local.practiceProgress||{}).forEach(([subject,item])=>{const old=practiceProgress[subject]||{};practiceProgress[subject]={attempts:Math.max(Number(old.attempts)||0,Number(item.attempts)||0),correct:Math.max(Number(old.correct)||0,Number(item.correct)||0)}});
 return {activity,rewards,plan,bookmarks,practiceProgress};
}
async function dpSyncLearningState(){
 const api=window.DHATRI_AUTH;if(dpSyncBusy||!api?.getUser?.()||!api?.getStudentLearningState||!api?.saveStudentLearningState)return;
 dpSyncBusy=true;
 try{
  const row=await api.getStudentLearningState(),local=dpLocalLearningState();
  const merged=dpMergeLearningState(row?.state,local);
  dpWrite(DP_ACTIVITY_KEY,merged.activity);dpWrite(DP_REWARDS_KEY,merged.rewards);dpWrite(DP_PLAN_KEY,merged.plan);dpWrite(DP_BOOKMARK_KEY,merged.bookmarks);dpWrite(PRACTICE_PROGRESS_KEY,merged.practiceProgress||{});
  await api.saveStudentLearningState(merged);
  window.dispatchEvent(new CustomEvent('dhatripath:learning-synced'));renderStudentPerformanceAnalysis();
 }catch(e){console.warn('DHATRIPATH cloud sync:',e.message||e)}
 finally{dpSyncBusy=false;if(dpSyncQueued){dpSyncQueued=false;dpSyncLearningState()}}
}
function dpQueueCloudSync(){if(!window.DHATRI_AUTH?.getUser?.())return;if(dpSyncBusy){dpSyncQueued=true;return}dpSyncLearningState()}
window.DHATRI_REFRESH_DASHBOARD=()=>{dpSyncLearningState().then(()=>{if((location.hash||'#home')==='#home')home()})};

function dpAward(kind,reference){
 const state=dpRead(DP_REWARDS_KEY,{points:0,earned:[],events:[]});
 const id=kind+':'+reference;
 if(state.earned.includes(id))return state;
 const points=kind==='practice'?2:kind==='test'?10:1;
 state.points=(Number(state.points)||0)+points;state.earned.push(id);
 state.events.unshift({kind,reference,points,date:dpToday()});state.events=state.events.slice(0,100);
 dpWrite(DP_REWARDS_KEY,state);dpQueueCloudSync();return state;
}
function dpActivity(){
 const activity=dpRead(DP_ACTIVITY_KEY,{});
 const days=Object.keys(activity).filter(d=>activity[d]).sort().reverse();
 let streak=0, cursor=new Date(dpToday()+'T00:00:00');
 if(!activity[dpToday()])cursor.setDate(cursor.getDate()-1);
 while(activity[cursor.toISOString().slice(0,10)]){streak++;cursor.setDate(cursor.getDate()-1)}
 return {days,streak,today:!!activity[dpToday()]};
}
const dpOriginalRecordPracticeAnswer=recordPracticeAnswer;
recordPracticeAnswer=function(q,answer){
 dpOriginalRecordPracticeAnswer(q,answer);
 const activity=dpRead(DP_ACTIVITY_KEY,{});activity[dpToday()]=true;dpWrite(DP_ACTIVITY_KEY,activity);dpQueueCloudSync();
 dpAward('practice',q.subject+'|'+q.topic+'|'+q.q);
};
const dpOriginalSaveTestHistory=saveTestHistory;
saveTestHistory=function(record){
 const result=dpOriginalSaveTestHistory(record);
 const activity=dpRead(DP_ACTIVITY_KEY,{});activity[dpToday()]=true;dpWrite(DP_ACTIVITY_KEY,activity);
 dpAward('test',record.title+'|'+record.date);
 return result;
};
const dpOriginalHome=home;
home=function(){dpOriginalHome();};

async function libraryPage(){
 shell('SMART STUDY LIBRARY','Notes, PDFs & Bookmarks','Apne course ke available PDFs dekhein aur important resources bookmark karein.','<section class="dp-feature-panel"><div class="dp-panel-heading"><div><span class="module-kicker">MY LIBRARY</span><h2>Saved resources</h2></div></div><div id="dpSavedResources" class="dp-muted">Library load ho rahi hai...</div></section><section class="dp-feature-panel"><div class="dp-panel-heading"><div><span class="module-kicker">ALL MATERIAL</span><h2>Study resources</h2></div></div><div id="dpLibraryResources" class="dp-muted">Resources load ho rahe hain...</div></section>');
 const saved=document.getElementById('dpSavedResources'),target=document.getElementById('dpLibraryResources');
 try{
  const api=window.DHATRI_AUTH;if(!api?.getUser?.()){target.innerHTML='PDF resources dekhne ke liye sign in karein.';saved.textContent='Sign in ke baad bookmarks yahan dikhenge.';return}
  let rows=await api.listResources(false);
  const ids=[...new Set(rows.map(x=>x.course_id).filter(Boolean))];
  const access=await Promise.all(ids.map(async id=>[id,await api.hasCourseAccess(id)]));
  const allowed=new Set(access.filter(x=>x[1]).map(x=>x[0]));
  rows=rows.filter(x=>!x.course_id||allowed.has(x.course_id));
  const marks=dpRead(DP_BOOKMARK_KEY,[]);
  const renderRows=(items,empty)=>items.length?items.map(x=>'<article class="dp-resource-row"><div><b>'+escapeHistoryText(x.title)+'</b><small>'+escapeHistoryText(x.subject||'')+' · '+escapeHistoryText(x.topic||'')+'</small></div><div class="dp-resource-actions"><a class="outline-button" href="'+escapeHistoryText(x.file_url||'#')+'" target="_blank" rel="noopener">Open PDF ↗</a><button class="outline-button" data-bookmark="'+escapeHistoryText(x.id)+'">'+(marks.includes(x.id)?'★ Saved':'☆ Bookmark')+'</button></div></article>').join(''):('<p class="dp-muted">'+empty+'</p>');
  saved.innerHTML=renderRows(rows.filter(x=>marks.includes(x.id)),'Abhi koi bookmark nahi hai.');
  target.innerHTML=renderRows(rows,'Abhi koi published resource available nahi hai.');
  moduleView.querySelectorAll('[data-bookmark]').forEach(btn=>btn.onclick=()=>{const id=btn.dataset.bookmark,now=dpRead(DP_BOOKMARK_KEY,[]),next=now.includes(id)?now.filter(x=>x!==id):[...now,id];dpWrite(DP_BOOKMARK_KEY,next);dpQueueCloudSync();libraryPage()});
 }catch(e){target.textContent='Library load nahi hui: '+(e.message||'Please try again.')}
}
function plannerPage(){
 const plan=dpRead(DP_PLAN_KEY,{goal:20,tasks:[]});
 const tasks=plan.tasks.length?plan.tasks:[{id:'revise',title:'Revise today’s nursing topic',done:false},{id:'mcq',title:'Solve daily MCQ target',done:false},{id:'review',title:'Review incorrect answers',done:false}];
 shell('PLAN YOUR PREPARATION','Study Planner','Daily target set karein, tasks complete karein aur apni study routine track karein.','<section class="dp-feature-panel"><span class="module-kicker">DAILY GOAL</span><h2>Today\'s study plan</h2><label class="dp-goal-field">Daily MCQ target <select id="dpGoal"><option>10</option><option>20</option><option>30</option><option>50</option><option>100</option></select></label><form id="dpAddTask" class="dp-add-task"><input id="dpTaskTitle" maxlength="100" placeholder="Add a study task..." required><button class="primary-button" type="submit">Add task</button></form><div id="dpTasks" class="dp-task-list"></div><div class="dp-progress-track"><span id="dpTaskProgress"></span></div><p id="dpTaskSummary" class="dp-muted"></p><button id="dpSavePlan" class="primary-button">Save today\'s plan →</button><p class="dp-muted">Login ke baad plan account ke saath cloud mein sync hota hai. Automatic push reminder abhi available nahi hai.</p></section>');
 const goal=document.getElementById('dpGoal'),list=document.getElementById('dpTasks');goal.value=String(plan.goal||20);
 function draw(){list.innerHTML=tasks.map(t=>'<label class="dp-task"><input type="checkbox" data-task="'+escapeHistoryText(t.id)+'" '+(t.done?'checked':'')+'><span>'+escapeHistoryText(t.title)+'</span></label>').join('');const done=tasks.filter(t=>t.done).length,pct=tasks.length?Math.round(done/tasks.length*100):0;document.getElementById('dpTaskProgress').style.width=pct+'%';document.getElementById('dpTaskSummary').textContent=done+' of '+tasks.length+' tasks completed · Goal: '+goal.value+' MCQs';list.querySelectorAll('input').forEach(c=>c.onchange=()=>{const t=tasks.find(x=>x.id===c.dataset.task);if(t)t.done=c.checked;draw()})}
 draw();
 document.getElementById('dpAddTask').onsubmit=e=>{e.preventDefault();const title=document.getElementById('dpTaskTitle').value.trim();if(!title)return;tasks.push({id:'task-'+Date.now(),title,done:false});document.getElementById('dpTaskTitle').value='';draw()};
 document.getElementById('dpSavePlan').onclick=()=>{dpWrite(DP_PLAN_KEY,{goal:Number(goal.value),tasks});document.getElementById('dpTaskSummary').textContent='Plan saved on this device. '+tasks.filter(t=>t.done).length+'/'+tasks.length+' completed.'};
}
function rewardsPage(){
 const r=dpRead(DP_REWARDS_KEY,{points:0,earned:[],events:[]}),a=dpActivity();
 const badges=[{name:'First Step',need:1,desc:'First learning activity'},{name:'MCQ Explorer',need:20,desc:'20 learning points'},{name:'Consistent Learner',need:50,desc:'50 learning points'},{name:'Nursing Champion',need:100,desc:'100 learning points'}];
 const earned=badges.filter(b=>r.points>=b.need);
 const history=(r.events||[]).slice(0,12).map(e=>'<article class="dp-resource-row"><div><b>'+escapeHistoryText(e.kind==='test'?'Mock test completed':'MCQ practice')+'</b><small>'+escapeHistoryText(e.date)+'</small></div><b>+'+e.points+' pts</b></article>').join('');
 shell('LEARN & EARN','Rewards & Leaderboard','Practice aur tests complete karke learning points aur badges earn karein.','<div class="dp-metric-grid dp-feature-panel"><div><b>'+r.points+'</b><small>Total points</small></div><div><b>'+earned.length+'</b><small>Badges earned</small></div><div><b>'+a.streak+'</b><small>Current streak</small></div></div><section class="dp-feature-panel"><span class="module-kicker">ACHIEVEMENTS</span><h2>Your badges</h2><div class="dp-badge-grid">'+badges.map(b=>'<article class="dp-badge '+(r.points>=b.need?'is-earned':'')+'"><b>'+(r.points>=b.need?'★':'☆')+' '+b.name+'</b><small>'+b.desc+'</small></article>').join('')+'</div></section><section class="dp-feature-panel"><span class="module-kicker">RECENT ACTIVITY</span><h2>Points history</h2>'+(history||'<p class="dp-muted">MCQs aur mock tests complete karne par points yahan dikhenge.</p>')+'</section><section class="dp-feature-panel"><span class="module-kicker">CLASS LEADERBOARD</span><h2>Student rankings</h2><p class="dp-muted">Global student ranking ke liye secure server-side leaderboard table aur student opt-in setup abhi pending hai. Abhi yahan sirf aapke personal points aur badges track ho rahe hain; fake ranking nahi dikhayi ja rahi.</p></section>');
}
function tutorPage(){
 shell('NURSING LEARNING ASSISTANT','Nursing Tutor','Nursing concepts samajhne, revision plan banane aur MCQ explanations review karne ke liye workspace.','<section class="dp-feature-panel"><span class="module-kicker">ASK A QUESTION</span><h2>What do you want to learn today?</h2><textarea id="dpTutorQuestion" rows="4" placeholder="Example: Explain the difference between hypoxia and hypoxemia..."></textarea><button class="primary-button" id="dpTutorAsk">Get study guidance →</button><div id="dpTutorAnswer" class="dp-tutor-answer" aria-live="polite">Secure AI connection configure hone ke baad yahan personalised AI explanations milengi.</div><p class="dp-muted">AI model/API abhi connect nahi hai. Isliye ye page AI answer ka natak nahi karega aur API key browser mein expose nahi hogi. Clinical decisions ke liye approved textbook, protocol aur qualified faculty se verify karein.</p></section><section class="dp-feature-panel"><span class="module-kicker">QUICK LEARNING</span><h2>Practice-based explanations</h2><p class="dp-muted">Question Bank mein answer select karte hi verified learning explanation dekhein.</p><a class="primary-button" href="#qbank">Open Question Bank →</a></section>');
 document.getElementById('dpTutorAsk').onclick=()=>{const q=document.getElementById('dpTutorQuestion').value.trim();const out=document.getElementById('dpTutorAnswer');out.textContent=q?'AI service abhi connect nahi hai. Aap is question ko Question Bank / Help section mein revise kar sakte hain. AI backend setup ke liye server-side API key aur Edge Function deploy karna hoga.':'Pehle apna nursing question likhein.'};
}
const dpOriginalRender=render;
render=function(key){
 if(key==='notes'){setActive('notes');moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);libraryPage();return}
 if(['planner','rewards','tutor'].includes(key)){setActive(key);moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);if(key==='planner')plannerPage();else if(key==='rewards')rewardsPage();else tutorPage();return}
 dpOriginalRender(key);
};

navigateFromHash();
,'i');const line=block.find(x=>re.test(x));return line?line.replace(re,'$1').trim():''});
   const ansLine=block.find(x=>/^(?:correct\s*answer|answer|ans)\s*[:\-]/i.test(x));
   const ans=ansLine?ansLine.match(/(?:correct\s*answer|answer|ans)\s*[:\-]\s*([A-D1-4])/i)?.[1]?.toUpperCase():'';
   const expIndex=block.findIndex(x=>/^explanation\s*[:\-]/i.test(x));
   const explanation=expIndex>=0?block.slice(expIndex).join(' ').replace(/^explanation\s*[:\-]\s*/i,''):'';
   if(qText&&opts.every(Boolean)&&ans){questions.push({questionText:qText,options:opts.map((text,i)=>({text,correct:'ABCD'[i]===ans||String(i+1)===ans})),explanation})}
  }
  if(!questions.length)throw new Error('MCQs detect nahi hue. Format rakhein: 1. Question / A) option / B) option / C) option / D) option / Answer: B / Explanation: ...');
  return {title:(doc.title||'Pasted Test').trim(),durationMinutes:18,questions};
 }
 async function unpackNnlHtml(file){
  const outer=typeof file==='string'?file:await file.text();const seal=outer.match(/openSeal\s*\(\s*\[([\s\S]*?)\]\s*,\s*(\d+)\s*\)/);
  if(!seal)return parsePastedMcqText(outer);
  const chunks=[...seal[1].matchAll(/"([^"]*)"/g)].map(x=>x[1]);if(!chunks.length)throw new Error('Encrypted test data nahi mila.');
  const bin=atob(chunks.join('')),bytes=new Uint8Array(bin.length),key=Number(seal[2]);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i)^key;
  if(!('DecompressionStream'in window))throw new Error('Chrome ka latest version use karein; gzip decoder support nahi hai.');
  const inner=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const encoded=inner.match(/let\s+rawEncoded\s*=\s*"([^"]+)"/);if(!encoded)throw new Error('Embedded question data nahi mila.');
  let payload=decodeURIComponent(encoded[1]);if(payload.startsWith('__ENCRYPTED__:'))payload=payload.slice('__ENCRYPTED__:'.length);
  const data=JSON.parse(decodeUtf8Base64(payload));if(!Array.isArray(data.questions)||!data.questions.length)throw new Error('Is file mein MCQs nahi mile.');
  return data;
 }
 function htmlPreviewText(value){const box=document.createElement('div');box.innerHTML=String(value||'');return (box.textContent||box.innerText||'').replace(/\s+/g,' ').trim()}
 function drawHtmlImportPreview(data){
  const preview=document.getElementById('htmlImportPreview');
  const subjectSummary=Object.entries(importedHtmlQuestions.reduce((acc,q)=>{acc[q.subject]=(acc[q.subject]||0)+1;return acc},{})).sort((a,b)=>b[1]-a[1]).map(([name,count])=>'<span style="display:inline-block;padding:5px 9px;margin:3px;border-radius:8px;background:#f2f4f8">'+escapeHistoryText(name)+' · '+count+'</span>').join('');
  preview.innerHTML='<b>'+data.questions.length+' MCQs detected</b><p>'+escapeHistoryText(data.title||'Imported test')+' · '+Number(data.durationMinutes||18)+' minutes</p><b>Auto-detected subjects</b><div style="margin:6px 0 10px">'+subjectSummary+'</div>'+data.questions.slice(0,4).map((q,i)=>'<div style="padding:8px 0;border-top:1px solid #e7eaf2"><b>Q'+(i+1)+'.</b> '+escapeHistoryText(htmlPreviewText(q.questionText||q.question||q.title).slice(0,220))+'<small style="display:block;color:var(--muted)">Subject: '+escapeHistoryText(importedHtmlQuestions[i]?.subject||'Not identified')+'</small></div>').join('')+(data.questions.length>4?'<small>+ '+(data.questions.length-4)+' more questions</small>':'')+'<p>Correct answers: '+importedHtmlQuestions.filter(q=>q.correct>=0).length+' · Explanations: '+importedHtmlQuestions.filter(q=>q.explanation).length+'</p>';
 }
 async function moveInlineTestImages(html){
  let output=String(html||'');const matches=[...output.matchAll(/data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=]+)/g)];
  const unique=[...new Map(matches.map(m=>[m[0],m])).values()];
  for(let i=0;i<unique.length;i++){
   const m=unique[i],mime='image/'+m[1],bin=atob(m[2]),bytes=new Uint8Array(bin.length);
   for(let j=0;j<bin.length;j++)bytes[j]=bin.charCodeAt(j);
   const ext=m[1]==='jpeg'?'jpg':m[1],file=new File([bytes],'imported-test-image-'+(i+1)+'.'+ext,{type:mime});
   const url=await window.DHATRI_AUTH.uploadTestMedia(file);output=output.split(m[0]).join(url);
  }
  return output;
 }
 document.getElementById('htmlImportPreviewBtn').onclick=async()=>{
  const selectedFile=document.getElementById('htmlImportFile').files[0],pastedCode=(()=>{try{return localStorage.getItem('dhatripath-pasted-test-html-v1')||''}catch(e){return ''}})(),file=selectedFile|| (pastedCode?new File([pastedCode],'pasted-test.html',{type:'text/html'}):null),status=document.getElementById('htmlImportStatus'),btn=document.getElementById('htmlImportPreviewBtn');
  if(!file){status.textContent='HTML file upload karein ya Paste HTML Code option use karein.';return}
  btn.disabled=true;status.textContent='HTML source read ho raha hai...';
  try{
   const data=await unpackNnlHtml(file);importedHtmlFile=file;
   importedHtmlQuestions=data.questions.map((q,i)=>{
    const options=(q.options||[]).map(o=>typeof o==='string'?o:String(o.text||o.label||o.option||''));
    const correct=(q.options||[]).findIndex(o=>o&&(o.correct===true||o.correct==='true'||o.correct===1||o.correct==='1'));
    const question=String(q.questionText||q.question||q.title||''),explanation=String(q.explanation||q.Rationals||q.solution||''),detected=detectImportedSubject(htmlPreviewText(question),options.map(htmlPreviewText),htmlPreviewText(explanation));
    return {question,options,correct,explanation,subject:detected.subject,topic:detected.topic};
   });
   if(importedHtmlQuestions.some(q=>!htmlPreviewText(q.question)||q.options.length!==4||q.correct<0))throw new Error('Kuch MCQs mein question, 4 options ya correct answer missing hai. File ko publish nahi kiya.');
   document.getElementById('htmlImportTitle').value=data.title||file.name.replace(/\.(html?|HTML?)$/,'');
   document.getElementById('htmlImportDuration').value=Number(data.durationMinutes)||18;
   drawHtmlImportPreview(data);document.getElementById('htmlImportSave').disabled=false;status.textContent='Preview ready. '+importedHtmlQuestions.length+' MCQs verify ho gaye.';
  }catch(err){importedHtmlQuestions=[];document.getElementById('htmlImportSave').disabled=true;status.textContent=err.message||String(err)}
  finally{btn.disabled=false}
 };
 document.getElementById('htmlImportForm').onsubmit=async e=>{
  e.preventDefault();const status=document.getElementById('htmlImportStatus'),btn=document.getElementById('htmlImportSave');
  if(!importedHtmlQuestions.length||!importedHtmlFile){status.textContent='Pehle HTML file ka preview complete karein.';return}
  btn.disabled=true;status.textContent='Images ko secure storage mein upload kar rahe hain...';
  try{
   const questions=[];
   for(let i=0;i<importedHtmlQuestions.length;i++){
    const q=importedHtmlQuestions[i];status.textContent='Question '+(i+1)+'/'+importedHtmlQuestions.length+' process ho raha hai...';
    questions.push({question:await moveInlineTestImages(q.question),options:await Promise.all(q.options.map(x=>moveInlineTestImages(x))),correct:q.correct,explanation:await moveInlineTestImages(q.explanation)});
   }
   const courseSelect=document.getElementById('htmlImportCourse'),courseId=courseSelect.value,courseName=courseSelect.options[courseSelect.selectedIndex].text.replace(/ Test Series$/,'');
   const category=document.getElementById('htmlImportCategory').value,categoryNames={'full-mock':'Full Mock Test',mini:'Mini Test',pyq:'PYQ',subject:'Subject Test',special:'Special Practice',daily:'Daily Challenge'},categoryName=categoryNames[category]||'Mini Test',number=String(Number(document.getElementById('htmlImportNumber').value)).padStart(2,'0');
   const subjectCounts={};importedHtmlQuestions.forEach(q=>subjectCounts[q.subject]=(subjectCounts[q.subject]||0)+1);
   const mainSubject=Object.entries(subjectCounts).sort((a,b)=>b[1]-a[1])[0]?.[0]||'Other Speciality Nursing';
   const prefix=courseId==='norcet12'?'NORCET 12':courseName;
   const testTitle=prefix+' '+categoryName+' '+number;
   const bankRecords=importedHtmlQuestions.map((q,i)=>({course_id:courseId,subject:q.subject,topic:q.topic,question:questions[i].question,options:questions[i].options,correct_index:questions[i].correct,rationale:questions[i].explanation,difficulty:'moderate',target_categories:[prefix,categoryName],source_file_name:importedHtmlFile.name}));
   status.textContent='Secure admin connection se test aur Question Bank ek saath save ho rahe hain...';
   const importResult=await window.DHATRI_AUTH.importAdminTestPackage({course_id:courseId,title:testTitle,subject:mainSubject,duration_minutes:Number(document.getElementById('htmlImportDuration').value),questions,is_published:document.getElementById('htmlImportPublish').checked,is_daily_live:false},bankRecords);
   status.textContent='Done! '+importResult.questions_in_test+' MCQs test mein save hue. Question Bank: '+importResult.question_bank_saved+' naye MCQs save, '+importResult.question_bank_duplicates+' duplicate skip. Subject-wise classification complete.';
   importedHtmlQuestions=[];importedHtmlFile=null;try{localStorage.removeItem('dhatripath-pasted-test-html-v1')}catch(e){}document.getElementById('htmlImportForm').reset();document.getElementById('htmlImportSave').disabled=true;document.getElementById('htmlImportDuration').value=18;document.getElementById('htmlImportNumber').value=1;await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent='Import complete nahi hua: '+(err.message||String(err))}
  finally{btn.disabled=false}
 };


 const paidAdmin=document.createElement('section');paidAdmin.className='admin-form-card';paidAdmin.innerHTML='<span class="module-kicker">PAID COURSES</span><h2>Course pricing & UPI settings</h2><p class="muted">Har course ka price, access validity aur UPI details yahan set karein.</p><form id="paidCourseForm" class="admin-resource-form"><label>Course<select id="paidCourseId"><option value="norcet12">NORCET 12 Test Series</option><option value="norcet13">NORCET 13 Test Series</option><option value="lmr">LMR Course</option><option value="plan-c-platinum">Plan C Platinum</option></select></label><label>Price (₹)<input id="paidCoursePrice" type="number" min="1" step="1" required placeholder="e.g. 499"></label><label>Validity (days)<input id="paidCourseDays" type="number" min="1" max="3650" required value="90"></label><label>UPI ID<input id="paidCourseUpi" required placeholder="yourname@upi"></label><label>QR image URL<input id="paidCourseQr" type="url" placeholder="Optional public image URL"></label><label>Referral discount (%)<input id="paidCourseReferralDiscount" type="number" min="0" max="90" value="0"></label><label>Limited-time offer price (₹)<input id="paidCourseOfferPrice" type="number" min="1" step="1" placeholder="Optional"></label><label>Offer starts (date/time)<input id="paidCourseOfferStart" type="datetime-local"></label><label>Offer ends (date/time)<input id="paidCourseOfferEnd" type="datetime-local"></label><label class="admin-publish-check"><input id="paidCourseDemo" type="checkbox"> Enable free demo</label><label>Demo validity (days)<input id="paidCourseDemoDays" type="number" min="1" max="30" value="3"></label><label class="admin-publish-check"><input id="paidCourseActive" type="checkbox" checked> Course available for purchase</label><div id="paidCourseStatus" class="resource-status"></div><button class="primary-button" type="submit">Save course pricing →</button></form><div id="paidCourseRows">Loading course settings...</div><h2 style="margin-top:24px">Payment requests</h2><div id="paidOrderRows">Loading payment requests...</div>';
 moduleView.appendChild(paidAdmin);
 const paidNames={norcet12:'NORCET 12 Test Series',norcet13:'NORCET 13 Test Series',lmr:'LMR Course','plan-c-platinum':'Plan C Platinum'};
 let paidProducts=[];
 async function drawPaidProducts(){
  paidProducts=await window.DHATRI_AUTH.listCourseProducts(true);
  const list=document.getElementById('paidCourseRows');if(!list)return;
  list.innerHTML=paidProducts.length?paidProducts.map(p=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(p.title||paidNames[p.course_id]||p.course_id)+'</b><small>₹'+Number(p.price).toFixed(0)+' · '+p.validity_days+' days · '+(p.is_active?'Available':'Hidden')+' · '+(p.demo_enabled?'Demo '+p.demo_days+' days':'No demo')+' · '+(p.offer_price?'Offer ₹'+Number(p.offer_price).toFixed(0):'No offer')+' · '+escapeHistoryText(p.upi_id||'UPI not set')+'</small></div><button type="button" class="outline-button" data-edit-paid="'+p.course_id+'">Edit</button></article>').join(''):'<p>Abhi course pricing set nahi hai.</p>';
  list.querySelectorAll('[data-edit-paid]').forEach(btn=>btn.onclick=()=>{const p=paidProducts.find(x=>x.course_id===btn.dataset.editPaid);if(!p)return;document.getElementById('paidCourseId').value=p.course_id;document.getElementById('paidCoursePrice').value=p.price;document.getElementById('paidCourseDays').value=p.validity_days;document.getElementById('paidCourseUpi').value=p.upi_id||'';document.getElementById('paidCourseQr').value=p.qr_image_url||'';document.getElementById('paidCourseReferralDiscount').value=p.referral_discount_percent||0;document.getElementById('paidCourseOfferPrice').value=p.offer_price||'';document.getElementById('paidCourseOfferStart').value=p.offer_starts_at?new Date(p.offer_starts_at).toISOString().slice(0,16):'';document.getElementById('paidCourseOfferEnd').value=p.offer_ends_at?new Date(p.offer_ends_at).toISOString().slice(0,16):'';document.getElementById('paidCourseDemo').checked=!!p.demo_enabled;document.getElementById('paidCourseDemoDays').value=p.demo_days||3;document.getElementById('paidCourseActive').checked=!!p.is_active;window.scrollTo({top:0,behavior:'smooth'})});
 }
 document.getElementById('paidCourseForm').onsubmit=async e=>{e.preventDefault();const status=document.getElementById('paidCourseStatus'),btn=e.currentTarget.querySelector('[type=submit]');btn.disabled=true;try{const id=document.getElementById('paidCourseId').value;await window.DHATRI_AUTH.saveCourseProduct({course_id:id,title:paidNames[id],price:document.getElementById('paidCoursePrice').value,validity_days:document.getElementById('paidCourseDays').value,upi_id:document.getElementById('paidCourseUpi').value.trim(),qr_image_url:document.getElementById('paidCourseQr').value.trim(),referral_discount_percent:document.getElementById('paidCourseReferralDiscount').value,offer_price:document.getElementById('paidCourseOfferPrice').value,offer_starts_at:document.getElementById('paidCourseOfferStart').value?new Date(document.getElementById('paidCourseOfferStart').value).toISOString():null,offer_ends_at:document.getElementById('paidCourseOfferEnd').value?new Date(document.getElementById('paidCourseOfferEnd').value).toISOString():null,demo_enabled:document.getElementById('paidCourseDemo').checked,demo_days:document.getElementById('paidCourseDemoDays').value,is_active:document.getElementById('paidCourseActive').checked});status.textContent='Course pricing save ho gayi.';await drawPaidProducts()}catch(err){status.textContent=err.message}finally{btn.disabled=false}};
 async function drawPaidOrders(){
  const list=document.getElementById('paidOrderRows');if(!list)return;
  try{const orders=await window.DHATRI_AUTH.listCourseOrders(true);list.innerHTML=orders.length?orders.map(o=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(paidNames[o.course_id]||o.course_id)+' · ₹'+Number(o.amount).toFixed(0)+'</b><small>'+escapeHistoryText(o.payer_name)+' · UTR: '+escapeHistoryText(o.utr)+' · Student ID: '+escapeHistoryText(o.user_id)+' · '+new Date(o.created_at).toLocaleString('en-IN')+'</small><small>Base ₹'+Number(o.base_amount||o.amount).toFixed(0)+' · Discount ₹'+Number(o.discount_amount||0).toFixed(0)+' · Coupon '+escapeHistoryText(o.coupon_code||'-')+' · Status: '+escapeHistoryText(o.status)+(o.expires_at?' · Expires: '+new Date(o.expires_at).toLocaleDateString('en-IN'):'')+' · Refund: '+escapeHistoryText(o.refund_status||'not_requested')+'</small></div><div class="admin-row-actions">'+(o.status==='pending'?'<button type="button" class="outline-button" data-approve-paid="'+o.id+'">Approve</button><button type="button" class="admin-delete" data-reject-paid="'+o.id+'">Reject</button>':'')+(o.refund_status==='requested'?'<button type="button" class="outline-button" data-refund-approve="'+o.id+'">Approve refund</button><button type="button" class="admin-delete" data-refund-reject="'+o.id+'">Reject refund</button>':'')+(o.refund_status==='approved'?'<button type="button" class="outline-button" data-refund-process="'+o.id+'">Mark processed</button>':'')+'</div></article>').join(''):'<p>Abhi koi payment request nahi hai.</p>'}catch(err){list.textContent=err.message}
 }
 document.getElementById('paidOrderRows').onclick=async e=>{const approve=e.target.closest('[data-approve-paid]'),reject=e.target.closest('[data-reject-paid]'),ra=e.target.closest('[data-refund-approve]'),rr=e.target.closest('[data-refund-reject]'),rp=e.target.closest('[data-refund-process]');try{if(approve||reject){const status=approve?'approved':'rejected';if(!confirm(status==='approved'?'Payment verify ho gayi hai? Course access activate hoga.':'Is payment request ko reject karein?'))return;await window.DHATRI_AUTH.reviewCourseOrder((approve||reject).dataset[approve?'approvePaid':'rejectPaid'],status)}else if(ra||rr||rp){const b=ra||rr||rp,status=ra?'approved':rr?'rejected':'processed';if(!confirm('Refund status '+status+' set karein?'))return;await window.DHATRI_AUTH.setCourseRefundStatus(b.dataset[ra?'refundApprove':rr?'refundReject':'refundProcess'],status,'Admin updated refund status')}else return;await drawPaidOrders()}catch(err){alert(err.message)}};
 drawPaidProducts().catch(err=>{document.getElementById('paidCourseRows').textContent=err.message});drawPaidOrders();

 const commerceAdmin=document.createElement('section');commerceAdmin.className='admin-form-card';
 commerceAdmin.innerHTML='<span class="module-kicker">ADVANCED COMMERCE</span><h2>Coupons & referral offers</h2><p class="muted">Coupon discount, validity aur redemption limit manage karein. Discount server-side order trigger calculate karega.</p><form id="courseCouponForm" class="admin-resource-form"><label>Coupon code<input id="couponCode" required maxlength="30" placeholder="DHATRI10"></label><label>Discount type<select id="couponType"><option value="percent">Percentage (%)</option><option value="fixed">Fixed amount (₹)</option></select></label><label>Discount value<input id="couponValue" type="number" min="1" step="0.01" required></label><label>Course restriction<select id="couponCourse"><option value="">All courses</option>'+courseOpts+'</select></label><label>Maximum redemptions (blank = unlimited)<input id="couponLimit" type="number" min="1"></label><label>Starts at<input id="couponStart" type="datetime-local"></label><label>Ends at<input id="couponEnd" type="datetime-local"></label><label class="admin-publish-check"><input id="couponActive" type="checkbox" checked> Coupon active</label><div id="couponStatus" class="resource-status"></div><button class="primary-button" type="submit">Save coupon →</button></form><div id="courseCouponRows">Loading coupons...</div><h2 style="margin-top:24px">Student-wise purchase & refund report</h2><p class="muted">Har purchase ka user ID, amount, discount, UTR, expiry aur refund status yahan dikhega.</p><div id="commercePurchaseReport">See payment requests above.</div>';
 moduleView.appendChild(commerceAdmin);
 async function drawCourseCoupons(){const el=document.getElementById('courseCouponRows');try{const rows=await window.DHATRI_AUTH.listCourseCoupons();el.innerHTML=rows.length?rows.map(c=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(c.code)+'</b><small>'+escapeHistoryText(c.discount_type)+' · '+Number(c.discount_value)+' · '+Number(c.redemption_count)+' / '+(c.max_redemptions||'∞')+' uses · '+(c.is_active?'Active':'Inactive')+'</small></div><button class="outline-button" data-toggle-coupon="'+escapeHistoryText(c.code)+'">'+(c.is_active?'Disable':'Enable')+'</button></article>').join(''):'<p>No coupons created yet.</p>'}catch(err){el.textContent=err.message}}
 document.getElementById('courseCouponForm').onsubmit=async e=>{e.preventDefault();const status=document.getElementById('couponStatus'),btn=e.currentTarget.querySelector('[type=submit]');btn.disabled=true;try{await window.DHATRI_AUTH.saveCourseCoupon({code:document.getElementById('couponCode').value,discount_type:document.getElementById('couponType').value,discount_value:document.getElementById('couponValue').value,course_id:document.getElementById('couponCourse').value||null,max_redemptions:document.getElementById('couponLimit').value,starts_at:document.getElementById('couponStart').value?new Date(document.getElementById('couponStart').value).toISOString():null,ends_at:document.getElementById('couponEnd').value?new Date(document.getElementById('couponEnd').value).toISOString():null,is_active:document.getElementById('couponActive').checked});status.textContent='Coupon save ho gaya.';await drawCourseCoupons()}catch(err){status.textContent=err.message}finally{btn.disabled=false}};
 document.getElementById('courseCouponRows').onclick=async e=>{const b=e.target.closest('[data-toggle-coupon]');if(!b)return;try{const rows=await window.DHATRI_AUTH.listCourseCoupons(),c=rows.find(x=>x.code===b.dataset.toggleCoupon);if(c){await window.DHATRI_AUTH.setCourseCouponActive(c.code,!c.is_active);await drawCourseCoupons()}}catch(err){alert(err.message)}};
 drawCourseCoupons();

 const tf=document.getElementById('adminTestForm'),pendingQuestions=[];
 const drawQuestionList=()=>{document.getElementById('newQuestionStatus').textContent=pendingQuestions.length+' questions added';document.getElementById('newQuestionList').innerHTML=pendingQuestions.map((q,i)=>'<div class="admin-resource-row"><b>Q'+(i+1)+'. '+escapeHistoryText(q.question)+'</b><button type="button" class="text-button" data-remove-new-question="'+i+'">Remove</button></div>').join('')};
 document.getElementById('addNewQuestion').onclick=()=>{const question=document.getElementById('newQuestion').value.trim(),options=[0,1,2,3].map(i=>document.getElementById('newOption'+i).value.trim());if(!question||options.some(v=>!v)){document.getElementById('adminTestStatus').textContent='Question aur chaaro options bharna zaroori hai.';return}if(pendingQuestions.length>=500){document.getElementById('adminTestStatus').textContent='Ek test mein maximum 500 MCQs add kar sakte hain. Zyada MCQs ke liye PDF Batch Test use karein.';return}pendingQuestions.push({question,options,correct:Number(document.getElementById('newCorrect').value),explanation:document.getElementById('newExplanation').value.trim()});['newQuestion','newOption0','newOption1','newOption2','newOption3','newExplanation'].forEach(id=>document.getElementById(id).value='');drawQuestionList();document.getElementById('adminTestStatus').textContent='Question add ho gaya.'};
 document.getElementById('newQuestionList').onclick=e=>{const btn=e.target.closest('[data-remove-new-question]');if(btn){pendingQuestions.splice(Number(btn.dataset.removeNewQuestion),1);drawQuestionList()}};
 tf.onsubmit=async e=>{e.preventDefault();const status=document.getElementById('adminTestStatus'),btn=tf.querySelector('[type=submit]');if(!pendingQuestions.length){status.textContent='Pehle kam se kam ek question add karein.';return}btn.disabled=true;try{await window.DHATRI_AUTH.saveAdminTest({id:document.getElementById('adminTestId').value||undefined,course_id:document.getElementById('adminTestCourse').value,title:document.getElementById('adminTestTitle').value.trim(),subject:document.getElementById('adminTestSubject').value,duration_minutes:Number(document.getElementById('adminTestDuration').value),questions:pendingQuestions.slice(),is_published:document.getElementById('adminTestPublished').checked,is_daily_live:document.getElementById('adminTestDailyLive').checked});tf.reset();document.getElementById('adminTestId').value='';pendingQuestions.length=0;document.getElementById('adminTestDuration').value=20;tf.querySelector('[type=submit]').textContent='Save test →';drawQuestionList();status.textContent='Test successfully saved.';await drawAdminTests();refreshAdminInsights()}catch(err){status.textContent=err.message}finally{btn.disabled=false}};
 drawQuestionList();
 async function drawAdminTests(){const el=document.getElementById('adminTestList');try{const rows=await window.DHATRI_AUTH.listAdminTests(true);el.innerHTML=rows.length?rows.map(t=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(t.title)+'</b><small>'+(/^NORCET 12 Mini Test\s+\d+/i.test(String(t.title||''))?'':escapeHistoryText(t.subject)+' · ')+t.questions.length+' questions · '+t.duration_minutes+' min · '+(t.is_published?'Published':'Draft')+(t.is_daily_live?' · DAILY LIVE':'')+'</small></div><div class="admin-row-actions"><button type="button" class="outline-button" data-edit-test="'+t.id+'">Edit</button><button type="button" class="outline-button" data-toggle-test="'+t.id+'">'+(t.is_published?'Unpublish':'Publish')+'</button><button type="button" class="admin-delete" data-delete-test="'+t.id+'">Delete</button></div></article>').join(''):'<p>No tests created yet.</p>'}catch(err){el.textContent=err.message}}
 document.getElementById('adminTestList').onclick=async e=>{const edit=e.target.closest('[data-edit-test]');if(edit){try{const rows=await window.DHATRI_AUTH.listAdminTests(true),item=rows.find(x=>x.id===edit.dataset.editTest);if(!item)throw new Error('Test list mein nahi mila. Refresh karke dobara try karein.');document.getElementById('adminTestId').value=item.id;document.getElementById('adminTestCourse').value=item.course_id||'norcet12';document.getElementById('adminTestTitle').value=item.title;document.getElementById('adminTestSubject').value=item.subject;document.getElementById('adminTestDuration').value=item.duration_minutes;document.getElementById('adminTestPublished').checked=!!item.is_published;document.getElementById('adminTestDailyLive').checked=!!item.is_daily_live;pendingQuestions.splice(0,pendingQuestions.length,...(item.questions||[]).map(q=>({...q,options:[...(q.options||[])]})));drawQuestionList();tf.querySelector('[type=submit]').textContent='Update test →';document.getElementById('adminTestStatus').textContent='Test edit mode mein hai. Changes save karne ke liye Update test dabayein.';tf.scrollIntoView({behavior:'smooth',block:'start'});}catch(err){alert('Test open nahi hua: '+(err.message||err))}return}const toggle=e.target.closest('[data-toggle-test]');if(toggle){toggle.disabled=true;try{const rows=await window.DHATRI_AUTH.listAdminTests(true),item=rows.find(x=>x.id===toggle.dataset.toggleTest);if(!item)throw new Error('Test record nahi mila. List refresh karein.');await window.DHATRI_AUTH.setAdminTestPublished(item.id,!item.is_published);await drawAdminTests()}catch(err){alert('Publish status change nahi hua: '+(err.message||err));toggle.disabled=false}return}const btn=e.target.closest('[data-delete-test]');if(!btn)return;if(!confirm('Is test ko permanently delete karein?'))return;btn.disabled=true;try{await window.DHATRI_AUTH.deleteAdminTest(btn.dataset.deleteTest);await drawAdminTests()}catch(err){alert('Test delete nahi hua: '+(err.message||err));btn.disabled=false}};drawAdminTests();

 const pdfBuilder=document.createElement('section');pdfBuilder.id='pdfBuilder';pdfBuilder.className='admin-form-card';pdfBuilder.innerHTML=`
<style>
#pdfBuilder{padding:0!important;overflow:hidden;border:1px solid #e7eaf2!important;border-radius:18px!important;background:#fff}
#pdfBuilder .pdf-head{padding:20px 22px;background:linear-gradient(110deg,#fff1f3,#f4f1ff);border-bottom:1px solid #f0e7ed}
#pdfBuilder .pdf-head h2{margin:5px 0 4px;font-size:clamp(21px,3vw,28px);color:#172033}
#pdfBuilder .pdf-head p{margin:0;color:#64748b;font-size:13px}
#pdfBuilder .pdf-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:14px 18px;background:#fbfcff;border-bottom:1px solid #edf0f5}
#pdfBuilder .pdf-step{display:flex;align-items:center;gap:8px;color:#64748b;font-size:12px;font-weight:700}
#pdfBuilder .pdf-step b{width:27px;height:27px;display:grid;place-items:center;border-radius:50%;background:#e9edf5;color:#52617a;flex:none}
#pdfBuilder .pdf-step:first-child b{background:#e51d3e;color:#fff}
#pdfBuilder .pdf-body{padding:18px;display:grid;gap:16px}
#pdfBuilder .pdf-card{border:1px solid #e8ebf2;border-radius:14px;padding:16px;background:#fff;min-width:0}
#pdfBuilder .pdf-card h3{font-size:16px;margin:0 0 5px;color:#202a40}
#pdfBuilder .pdf-help{font-size:12px;color:#748096;margin:0 0 13px;line-height:1.5}
#pdfBuilder .pdf-upload{border:2px dashed #d5d9e8;border-radius:13px;background:#fafaff;padding:22px 14px;text-align:center}
#pdfBuilder .pdf-upload .pdf-cloud{font-size:34px;margin-bottom:7px}
#pdfBuilder .pdf-upload input{display:block;width:100%;max-width:340px;margin:12px auto 0;font-size:13px}
#pdfBuilder .pdf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#pdfBuilder label{display:block;font-size:12px;font-weight:700;color:#38445a}
#pdfBuilder label input:not([type=checkbox]),#pdfBuilder label select,#pdfBuilder label textarea{display:block;width:100%;margin-top:6px;min-height:42px;border:1px solid #dfe4ee;border-radius:9px;padding:9px 11px;background:#fff;color:#202a40;font:inherit;font-size:13px}
#pdfBuilder .pdf-action{width:100%;min-height:44px;border:0;border-radius:10px;background:#e51d3e;color:#fff;font-weight:800;font-size:14px;cursor:pointer;margin-top:12px}
#pdfBuilder .pdf-action:disabled{opacity:.55;cursor:not-allowed}
#pdfBuilder .pdf-count{display:flex;gap:9px;flex-wrap:wrap;margin:12px 0}
#pdfBuilder .pdf-count span{padding:8px 11px;border-radius:9px;background:#f1f5ff;color:#34415c;font-size:12px}
#pdfBuilder .pdf-review-title{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#pdfBuilder .pdf-review-title small{color:#68758c}
#pdfBuilder #pdfQuestionReview{display:grid;gap:10px;margin-top:12px}
#pdfBuilder #pdfQuestionReview .admin-resource-row{border:1px solid #e5e9f1!important;border-radius:12px!important;background:#fbfcff;padding:13px!important}
#pdfBuilder #pdfQuestionReview .admin-resource-row> b{display:inline-block;padding:5px 9px;border-radius:20px;background:#e9f0ff;color:#3c5791;font-size:11px;margin-bottom:8px}
#pdfBuilder .pdf-bottom{display:grid;grid-template-columns:1fr 1fr;gap:14px}
#pdfBuilder .pdf-bottom .pdf-card{background:#fbfcff}
#pdfBuilder .pdf-publish{display:flex!important;align-items:center;gap:9px;padding:12px;background:#f0faf4;border:1px solid #d7efdf;border-radius:10px;margin:12px 0}
#pdfBuilder .pdf-publish input{width:18px;height:18px}
#pdfBuilder .pdf-status{font-size:12px;line-height:1.5;color:#43516a;margin-top:10px}
#pdfBuilder details{margin-top:10px}
#pdfBuilder summary{cursor:pointer;font-size:12px;font-weight:700;color:#475569;padding:8px 0}
@media(max-width:650px){#pdfBuilder .pdf-head{padding:17px}#pdfBuilder .pdf-steps{grid-template-columns:repeat(2,1fr);gap:12px}#pdfBuilder .pdf-body{padding:12px}#pdfBuilder .pdf-grid,#pdfBuilder .pdf-bottom{grid-template-columns:1fr}#pdfBuilder .pdf-card{padding:13px}#pdfBuilder .pdf-upload{padding:17px 10px}}
</style>
<div class="pdf-head"><span class="module-kicker">SMART PDF IMPORT</span><h2>PDF se MCQ Test banayein</h2><p>Ek PDF upload karein, questions check karein aur test publish karein.</p></div>
<div class="pdf-steps"><div class="pdf-step"><b>1</b> Upload PDF</div><div class="pdf-step"><b>2</b> Extract MCQs</div><div class="pdf-step"><b>3</b> Review & Edit</div><div class="pdf-step"><b>4</b> Create Test</div></div>
<form id="pdfMcqForm" class="pdf-body">
 <section class="pdf-card"><h3>1. PDF Upload</h3><p class="pdf-help">MCQ aur answer key wali PDF select karein. Maximum file size 20 MB.</p><div class="pdf-upload"><div class="pdf-cloud">📄</div><b>Apni Nursing PDF select karein</b><div class="pdf-help">PDF format · Max 20 MB</div><input id="mcqPdfFile" type="file" accept="application/pdf" required><div id="pdfFileInfo" class="pdf-status">Abhi koi PDF select nahi hai.</div></div><button type="button" class="pdf-action" id="parseMcqPdf">PDF se MCQs nikalein</button><div id="pdfImportStatus" class="pdf-status" role="status"></div></section>
 <section class="pdf-card"><div class="pdf-review-title"><div><h3>2. Extracted Questions</h3><p class="pdf-help">Extract hone ke baad yahan questions ki list dikhegi.</p></div><small id="pdfExtractCount">0 MCQs found</small></div><div id="pdfExtractStats" class="pdf-count"><span>📘 PDF se questions extract karein</span></div><div id="pdfQuestionReview"><p class="pdf-help">Abhi questions load nahi hue hain.</p></div></section>
 <section class="pdf-card"><h3>3. Test Settings</h3><p class="pdf-help">Test ka naam, subject, question count aur time set karein.</p><div class="pdf-grid"><label>Course<select id="pdfTestCourse" required>${courseOpts}</select></label><label>Subject<select id="pdfTestSubject" required>${opts}</select></label><label>Test Category<select id="pdfTestCategory" required><option value="subject">Subject Test</option><option value="full-mock">Full Mock Test</option><option value="mini">Mini Test</option><option value="pyq">PYQ Test</option><option value="special">Special Practice</option><option value="daily">Daily Challenge</option></select></label><label>Test Name<input id="pdfTestTitle" required placeholder="e.g. Fundamentals Test 01"></label><label>MCQ Count<select id="pdfTestSize" disabled><option value="20">20 MCQ</option><option value="25">25 MCQ</option><option value="30">30 MCQ</option><option value="50">50 MCQ</option><option value="100">100 MCQ</option><option value="200">200 MCQ</option><option value="all">All extracted MCQs</option></select></label><label>Time Duration (minutes)<input id="pdfTestDuration" type="number" min="1" max="600" value="20" required></label><label>Question Bank Category<select id="pdfQbCategory"><option>General Question Bank</option><option>NORCET 12</option><option>NORCET 13</option><option>ESIC Nursing Officer</option><option>RRB Nursing</option><option>DSSSB Nursing</option><option>PYQ Practice</option><option>Daily Quiz</option><option>Subject Assessment</option><option>Grand Test</option></select></label></div>
 <label class="pdf-publish"><input id="pdfTestPublished" type="checkbox"> Publish for students immediately</label><div id="pdfTestStatus" class="pdf-status"></div><button class="pdf-action" type="submit">✓ Create One Test</button><button type="button" class="outline-button" id="createPdfBatchTests" style="width:100%;margin-top:10px">Create multiple tests using selected MCQ count</button><div id="pdfBatchStatus" class="pdf-status">Example: 200 MCQs + 50 select karne par 4 tests banenge. Extra MCQs bach sakte hain.</div></section>
 <section class="pdf-card"><h3>Private Admin MCQ Library</h3><p class="pdf-help">Original MCQs aur answer key sirf Admin ke liye rahenge. Students ko sirf published tests attempt karne ke liye milenge. Duplicate MCQs automatically skip honge.</p><button type="button" class="outline-button" id="savePdfToQuestionBank">Save all MCQs to Admin Library</button><div id="pdfBankStatus" class="pdf-status"></div></section>
 <div hidden><button type="button" id="autoCreateMiniTests"></button><div id="autoMiniTestStatus"></div><div id="pdfSubjectGroups"></div><button type="button" id="createSubjectWiseTests"></button><div id="subjectTestStatus"></div></div>
</form>`;
 moduleView.appendChild(pdfBuilder);

 const adminInsights=document.createElement('section');adminInsights.className='module-notice';adminInsights.id='adminInsights';adminInsights.innerHTML='<b>Admin content analytics</b><p>Resources aur tests ka overview load ho raha hai...</p>';moduleView.appendChild(adminInsights);
 async function refreshAdminInsights(){const box=document.getElementById('adminInsights');if(!box)return;try{const [resources,tests,attempts]=await Promise.all([window.DHATRI_AUTH.listResources(true),window.DHATRI_AUTH.listAdminTests(true),window.DHATRI_AUTH.getAdminAttemptAnalytics()]);if(!document.getElementById('adminInsights'))return;const publishedResources=resources.filter(x=>x.is_published).length,publishedTests=tests.filter(x=>x.is_published).length,totalAttempts=attempts.reduce((n,x)=>n+Number(x.attempts||0),0),avg=totalAttempts?Math.round(attempts.reduce((n,x)=>n+Number(x.average_accuracy||0)*Number(x.attempts||0),0)/totalAttempts):0,board=attempts.slice(0,10).map((x,i)=>'<div class="history-row" style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><div><b>'+String(i+1)+'. '+escapeHistoryText(x.student_label)+'</b><small style="display:block;color:var(--muted)">'+Number(x.attempts)+' tests · '+Number(x.correct_answers)+' correct answers</small></div><div style="text-align:right"><b>'+Math.round(Number(x.average_accuracy)||0)+'%</b><small style="display:block;color:var(--muted)">Best '+Math.round(Number(x.best_accuracy)||0)+'%</small></div></div>').join('');box.innerHTML='<b>Admin content analytics</b><p>Published learning materials aur sabhi students ke cloud test results ka overview.</p><div class="test-intro-grid" style="margin-top:12px"><div class="test-info-card"><b>'+resources.length+'</b><small>Total PDF resources</small></div><div class="test-info-card"><b>'+publishedResources+'</b><small>Published PDFs</small></div><div class="test-info-card"><b>'+tests.length+'</b><small>Created tests</small></div><div class="test-info-card"><b>'+publishedTests+'</b><small>Published tests</small></div><div class="test-info-card"><b>'+attempts.length+'</b><small>Students attempted</small></div><div class="test-info-card"><b>'+totalAttempts+'</b><small>Total test attempts</small></div><div class="test-info-card"><b>'+avg+'%</b><small>Weighted average accuracy</small></div></div><h3 style="margin:18px 0 6px">Student leaderboard · Top 10</h3>'+(board||'<p>Abhi kisi student ka cloud test attempt nahi mila.</p>')+'<small style="color:var(--muted)">Leaderboard anonymous hai: student ke naam/email show nahi hote. Ranking average accuracy, phir attempts ke basis par hai.</small>'}catch(err){box.innerHTML='<b>Admin content analytics</b><p>'+escapeHistoryText(err.message||'Analytics load nahi ho paaya.')+'</p><small>Supabase mein secure analytics SQL function create karna zaroori hai.</small>'}}
 refreshAdminInsights();
 const studentFolder=document.createElement('section');studentFolder.id='studentManagementFolder';studentFolder.className='admin-form-card';studentFolder.innerHTML='<span class="module-kicker">STUDENT MANAGEMENT</span><h2>Students folder</h2><p class="muted">Registered students ki private list. Number aur Unique ID ke saath profile, state, login aur purchase status.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0"><input id="studentDirectorySearch" placeholder="Naam, email, mobile ya Student ID search karein" style="flex:1;min-width:200px"><button type="button" class="outline-button" id="refreshStudentDirectory">Refresh list</button></div><div id="studentDirectoryCount" class="muted">Students load ho rahe hain...</div><div id="studentDirectoryRows"></div><div id="studentProfileDetail" hidden></div>';
 moduleView.appendChild(studentFolder);
 let studentDirectory=[],studentReminders={};
 const studentRows=document.getElementById('studentDirectoryRows');
 function drawStudentDirectory(){
  const q=(document.getElementById('studentDirectorySearch').value||'').trim().toLowerCase();
  const rows=studentDirectory.filter(x=>[x.full_name,x.email,x.mobile,x.state,x.student_id].some(v=>String(v||'').toLowerCase().includes(q)));
  document.getElementById('studentDirectoryCount').textContent=rows.length+' / '+studentDirectory.length+' students';
  studentRows.innerHTML=rows.length?rows.map(x=>'<article class="admin-resource-row"><div><b>'+Number(x.student_number)+'. '+escapeHistoryText(x.full_name)+'</b><small>Unique ID: '+escapeHistoryText(x.student_id)+' · '+escapeHistoryText(x.state||'State not added')+'</small><small>'+escapeHistoryText(x.email||'No email')+' · '+escapeHistoryText(x.mobile||'No mobile')+'</small><small>Purchase: '+(x.purchases||[]).map(p=>escapeHistoryText(p.course_id)+' ('+escapeHistoryText(p.status)+')').join(', ')+' · '+(x.has_norcet12_access?'NORCET-12 access active':'No active NORCET-12 access')+'</small><small>Reminder: '+(studentReminders[x.student_id]?escapeHistoryText(studentReminders[x.student_id].reminder_date)+' · '+(studentReminders[x.student_id].status==='done'?'Completed':'Pending'):'Not set')+'</small></div><button type="button" class="outline-button" data-student-view="'+escapeHistoryText(x.student_id)+'">View / Seen</button></article>').join(''):'<p class="muted">Koi student nahi mila.</p>';
  studentRows.querySelectorAll('[data-student-view]').forEach(btn=>btn.onclick=()=>showStudentProfile(btn.dataset.studentView));
 }
 function showStudentProfile(id){
  const x=studentDirectory.find(v=>v.student_id===id);if(!x)return;
  const detail=document.getElementById('studentProfileDetail');detail.hidden=false;
  const reminder=studentReminders[id]||null;
  const datePlusFive=()=>{const d=new Date();d.setDate(d.getDate()+5);return d.toISOString().slice(0,10)};
  const purchaseHtml=(x.purchases||[]).map(p=>'<div class="module-notice"><b>'+escapeHistoryText(p.course_id)+'</b><p>Status: '+escapeHistoryText(p.status)+' · Amount: ₹'+Number(p.amount||0).toFixed(0)+'</p><small>Order: '+new Date(p.created_at).toLocaleString('en-IN')+' · Valid till: '+(p.expires_at?new Date(p.expires_at).toLocaleDateString('en-IN'):'Not set')+'</small></div>').join('')||'<p>No purchase record.</p>';
  const rawPhone=String(x.mobile||'').replace(/[^0-9]/g,'');
  const phone=rawPhone.length===10?'91'+rawPhone:rawPhone;
  const msg='Namaste '+x.full_name+' ji! 👋\n\nAapne DHATRIPATH par apna student account banaya hai. Aapki nursing exam preparation mein hum kaise help kar sakte hain?\n\nDHATRIPATH par NORCET-12 Test Series mein Subject-wise Tests, PYQ, Mini Tests aur Grand Mock Tests available hain.\n\nWebsite: https://skmukandpura555-byte.github.io/dhatripath/\n\nTeam DHATRIPATH';
  const reminderLabel=reminder?'Reminder: '+reminder.reminder_date+' · '+(reminder.status==='done'?'Completed':'Pending'):'Abhi koi reminder set nahi hai.';
  detail.innerHTML='<div class="module-notice" style="margin-top:14px"><div style="display:flex;justify-content:space-between;gap:10px"><b>Student profile</b><button type="button" class="outline-button" id="closeStudentProfile">Close</button></div><h3>'+escapeHistoryText(x.full_name)+'</h3><p><b>Student number:</b> '+x.student_number+'<br><b>Unique ID:</b> '+escapeHistoryText(x.student_id)+'<br><b>Email:</b> '+escapeHistoryText(x.email||'-')+'<br><b>Mobile:</b> '+escapeHistoryText(x.mobile||'-')+'<br><b>State:</b> '+escapeHistoryText(x.state||'-')+'<br><b>DOB:</b> '+escapeHistoryText(x.dob||'-')+'<br><b>Qualification:</b> '+escapeHistoryText(x.qualification||'-')+'<br><b>Target exam:</b> '+escapeHistoryText(x.target_exam||'-')+'<br><b>Registered:</b> '+new Date(x.registered_at).toLocaleString('en-IN')+'<br><b>Last login:</b> '+(x.last_login_at?new Date(x.last_login_at).toLocaleString('en-IN'):'Not logged in')+'<br><b>Email verified:</b> '+(x.email_verified?'Yes':'No')+'<br><b>WhatsApp marketing permission:</b> '+(x.whatsapp_opt_in?'Yes':'Not given')+'</p><h4>Purchase history</h4>'+purchaseHtml+'<h4 style="margin-top:18px">Manual reminder</h4><p id="studentReminderStatus">'+escapeHistoryText(reminderLabel)+'</p><label style="display:block;margin:8px 0">Reminder date<input id="studentReminderDate" type="date" value="'+escapeHistoryText(reminder?.reminder_date||datePlusFive())+'" style="display:block;width:100%;margin-top:5px"></label><label style="display:block;margin:8px 0">Note (optional)<input id="studentReminderNote" type="text" maxlength="250" value="'+escapeHistoryText(reminder?.note||'WhatsApp follow-up')+'" placeholder="Reminder note" style="display:block;width:100%;margin-top:5px"></label><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="primary-button" id="saveStudentReminder">Save reminder</button><button type="button" class="outline-button" id="completeStudentReminder">Mark completed</button></div>'+(x.whatsapp_opt_in&&phone?'<h4 style="margin-top:18px">WhatsApp message (editable)</h4><textarea id="studentWhatsAppMessage" rows="7" style="width:100%;margin:8px 0;padding:10px;border:1px solid var(--line);border-radius:10px">'+escapeHistoryText(msg)+'</textarea><a id="studentWhatsAppDraft" class="primary-button" style="display:inline-block;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/'+phone+'?text='+encodeURIComponent(msg)+'">Open WhatsApp to send</a><small style="display:block;margin-top:6px;color:var(--muted)">Message aap khud check/edit karke Send karenge. Koi automatic message nahi jayega.</small>':'<p class="muted">WhatsApp message available nahi: student ne permission nahi di ya mobile number available nahi hai.</p>')+'</div>';
  detail.scrollIntoView({behavior:'smooth',block:'start'});
  document.getElementById('closeStudentProfile').onclick=()=>{detail.hidden=true;detail.innerHTML=''};
  document.getElementById('saveStudentReminder').onclick=async()=>{const date=document.getElementById('studentReminderDate').value;if(!date){alert('Reminder date select karein.');return}try{const saved=await window.DHATRI_AUTH.saveStudentReminder(id,date,'pending',document.getElementById('studentReminderNote').value);studentReminders[id]=saved;document.getElementById('studentReminderStatus').textContent='Reminder: '+saved.reminder_date+' · Pending';drawStudentDirectory()}catch(err){alert('Reminder save nahi hua: '+err.message)}};
  document.getElementById('completeStudentReminder').onclick=async()=>{const date=document.getElementById('studentReminderDate').value||datePlusFive();try{const saved=await window.DHATRI_AUTH.saveStudentReminder(id,date,'done',document.getElementById('studentReminderNote').value);studentReminders[id]=saved;document.getElementById('studentReminderStatus').textContent='Reminder: '+saved.reminder_date+' · Completed';drawStudentDirectory()}catch(err){alert('Status update nahi hua: '+err.message)}};
  const msgBox=document.getElementById('studentWhatsAppMessage'),waLink=document.getElementById('studentWhatsAppDraft');
  if(msgBox&&waLink)msgBox.oninput=()=>{waLink.href='https://wa.me/'+phone+'?text='+encodeURIComponent(msgBox.value)};
 }
 async function loadStudentDirectory(){
  studentRows.textContent='Students load ho rahe hain...';
  try{const [students,reminders]=await Promise.all([window.DHATRI_AUTH.listAdminStudents(),window.DHATRI_AUTH.listStudentReminders()]);studentDirectory=students;studentReminders=Object.fromEntries(reminders.map(r=>[r.student_id,r]));drawStudentDirectory()}catch(err){studentRows.textContent=err.message}
 }
 document.getElementById('studentDirectorySearch').oninput=drawStudentDirectory;
 document.getElementById('refreshStudentDirectory').onclick=loadStudentDirectory;
 loadStudentDirectory();

 const pdfForm=document.getElementById('pdfMcqForm'),pdfQuestions=[];
 const pdfFileInput=document.getElementById('mcqPdfFile');
 pdfFileInput.addEventListener('change',()=>{const f=pdfFileInput.files?.[0];document.getElementById('pdfFileInfo').textContent=f?f.name+' · '+(f.size/1024/1024).toFixed(2)+' MB':'Abhi koi PDF select nahi hai.';});
 function renderSubjectGroups(){
  const groups=new Map();pdfQuestions.forEach(q=>{const name=q.subject||document.getElementById('pdfTestSubject').value;if(!groups.has(name))groups.set(name,[]);groups.get(name).push(q)});
  const box=document.getElementById('pdfSubjectGroups'),button=document.getElementById('createSubjectWiseTests');if(!box||!button)return;
  box.innerHTML=[...groups.entries()].map(([name,rows])=>'<div><b>'+escapeHistoryText(name)+'</b> · '+rows.length+' MCQs · '+Math.floor(rows.length/30)+' test(s) of 30'+(rows.length%30?' · '+(rows.length%30)+' extra':'')+'</div>').join('');
  button.disabled=![...groups.values()].some(rows=>rows.length>=30);
 }
 document.getElementById('createSubjectWiseTests').onclick=async()=>{
  const button=document.getElementById('createSubjectWiseTests'),status=document.getElementById('subjectTestStatus');
  const groups=new Map();pdfQuestions.forEach(q=>{const name=q.subject||document.getElementById('pdfTestSubject').value;if(!groups.has(name))groups.set(name,[]);groups.get(name).push(q)});
  const eligible=[...groups.entries()].filter(([,rows])=>rows.length>=30);
  if(!eligible.length){status.textContent='Kisi bhi subject mein 30 MCQ complete nahi hain.';return}
  if(eligible.some(([,rows])=>rows.slice(0,Math.floor(rows.length/30)*30).some(q=>q.correct<0))){status.textContent='Pehle sabhi selected MCQs ke correct answers verify karein.';return}
  button.disabled=true;let made=0;
  try{
   for(const [subject,rows] of eligible){
    const sets=Math.floor(rows.length/30);
    for(let n=0;n<sets;n++){
     const batch=rows.slice(n*30,(n+1)*30);
     await window.DHATRI_AUTH.saveAdminTest({course_id:document.getElementById('pdfTestCourse').value,title:subject+' - 30 MCQ Test'+(sets>1?' '+(n+1):''),subject,duration_minutes:30,questions:batch.map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:false});
     made++;
    }
   }
   status.textContent=made+' subject-wise tests (30 MCQs each) saved as Draft. Admin can review and publish from Test Management.';
   await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent='Kuch tests save hue ('+made+'). Error: '+err.message}
  finally{button.disabled=false}
 };
 async function getPdfJs(){if(window.pdfjsLib)return window.pdfjsLib;await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('PDF reader load nahi hua. Internet check karein.'));document.head.appendChild(script)});if(!window.pdfjsLib)throw new Error('PDF reader start nahi hua.');window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';return window.pdfjsLib}
 async function getOcr(){if(window.Tesseract)return window.Tesseract;await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('OCR library load nahi hui. Internet check karein.'));document.head.appendChild(script)});return window.Tesseract}
 function extractPdfQuestions(raw){
  // Restore boundaries when PDF extraction flattens MCQs into a single line.
  const prepared=String(raw||'').replace(/\u00a0/g,' ').replace(/\s+(?=(?:Q(?:uestion)?\s*\d{1,3}\s*[.)\-:]|[A-D]\s*[.)\-:]|Rationale\s*(?:\/\s*Explanation)?\s*:|Correct\s+answer))/gi,'\n');
  const lines=prepared.split(/\r?\n/).map(x=>x.replace(/\s+/g,' ').trim().replace(/^\*+|\*+$/g,'')).filter(Boolean),items=[];
  let q=null,optionIndex=-1,inExplanation=false,currentSubject=normalizeNursingSubject(document.getElementById('pdfTestSubject')?.value||'Nursing Foundation');
  const normalize=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const subjectOptions=[...(document.getElementById('pdfTestSubject')?.options||[])].map(o=>({value:o.value||o.textContent.trim(),label:o.textContent.trim()}));
  const aliases=[
   ['Nursing Foundation',/nursing foundation|fundamentals? of nursing|fundamental nursing|first aid/i],
   ['Anatomy & Physiology',/anatomy.*physiology|human anatomy/i],
   ['Biochemistry',/biochemistry/i],
   ['Nutrition & Dietetics',/nutrition|dietetics/i],
   ['Psychology',/psychology/i],
   ['Sociology',/sociology/i],
   ['Microbiology',/microbiology/i],
   ['Pathology & Genetics',/pathology|genetics/i],
   ['Pharmacology',/pharmacology|drug study/i],
   ['Medical-Surgical Nursing I',/medical surgical.*(?:i|1)|adult health nursing/i],
   ['Medical-Surgical Nursing II',/medical surgical.*(?:ii|2)/i],
   ['Child Health Nursing',/child health|paediatric nursing|pediatric nursing/i],
   ['Obstetrics & Gynaecology Nursing',/obstetric.*nursing|gynaecology nursing|gynecology nursing|maternal health|midwifery/i],
   ['Community Health Nursing I',/community health.*(?:i|1)|public health nursing/i],
   ['Community Health Nursing II',/community health.*(?:ii|2)/i],
   ['Mental Health Nursing',/mental health nursing|psychiatric nursing/i],
   ['Nursing Research & Statistics',/nursing research|research methodology|statistics/i],
   ['Nursing Education',/nursing education/i],
   ['Nursing Administration',/nursing administration|nursing management/i],
   ['Critical Care Nursing',/critical care|intensive care/i],
   ['Emergency & Disaster Nursing',/emergency nursing|disaster management/i],
   ['Oncology Nursing',/oncology nursing/i],
   ['Orthopaedic Nursing',/orthopaedic nursing|orthopedic nursing/i],
   ['Neurological Nursing',/neurological nursing|neuro nursing/i],
   ['Cardiovascular Nursing',/cardiovascular nursing|cardiac nursing/i],
   ['Nephrology & Urology Nursing',/nephrology nursing|urology nursing|renal nursing/i],
   ['Geriatric Nursing',/geriatric nursing/i],
   ['Palliative Care Nursing',/palliative care/i],
   ['Forensic Nursing',/forensic nursing/i],
   ['Nursing Informatics',/nursing informatics/i],
   ['Infection Prevention & Control',/infection prevention|infection control/i],
   ['Reproductive & Child Health',/reproductive.*child health|r c h/i],
   ['Environmental Hygiene',/environmental hygiene|environmental health/i]

  ];
  for(const line of lines){
   if(/^page\s+\d+(?:\s+of\s+\d+)?$/i.test(line))continue;
   const qm=line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,3})\s*[.)\-:]\s*(.+)$/i);
   const isOption=/^\(?[A-D]\)?\s*[.)\-:]/i.test(line),isMarker=/^(?:rationale|correct\s+answer|answer\s*key)/i.test(line);
   if(!qm&&!isOption&&!isMarker){
    const heading=subjectOptions.find(o=>normalize(line)===normalize(o.label)||normalize(line)===normalize(o.value));
    const alias=aliases.find(x=>normalize(line)===normalize(x[0])||x[1].test(line));
    if(heading){currentSubject=heading.value;continue}
    if(alias){const matched=subjectOptions.find(o=>normalize(o.label)===normalize(alias[0])||normalize(o.value)===normalize(alias[0]));currentSubject=matched?.value||normalizeNursingSubject(alias[0]);continue}
   }
   if(qm){q={number:+qm[1],question:qm[2],options:[],correct:-1,explanation:'',subject:currentSubject};items.push(q);optionIndex=-1;inExplanation=false;continue}
   if(!q)continue;
   const rationale=line.match(/^rationale(?:\s*\/\s*explanation|\s+and\s+explanation)?\s*[:\-]?\s*(.*)$/i);
   if(rationale){inExplanation=true;optionIndex=-1;if(rationale[1])q.explanation=(q.explanation+' '+rationale[1]).trim();continue}
   const am=line.match(/(?:correct\s+answer|answer\s*key|answer|ans\.?)\s*[:.)\-]?\s*\(?([A-D])\)?\b/i);
   if(am){q.correct='ABCD'.indexOf(am[1].toUpperCase());continue}
  if(/^correct\s+answer\s*(?:select\s+answer)?\s*(?:[A-D]\s*){0,4}$/i.test(line))continue;
   if(inExplanation){q.explanation=(q.explanation+' '+line).trim();continue}
   const om=line.match(/^\(?([A-D])\)?\s*[.)\-:]\s*(.+)$/i);
   if(om){const letter='ABCD'.indexOf(om[1].toUpperCase());if(letter<4){q.options[letter]=om[2];optionIndex=letter}continue}
   if(optionIndex>=0&&optionIndex<4)q.options[optionIndex]=(q.options[optionIndex]+' '+line).trim();
   else q.question=(q.question+' '+line).trim();
  }
  const key=new Map();
  for(const line of lines){
   let m;const re=/(?:^|[,;|\s])(?:Q\s*)?(\d{1,3})\s*[-:.)]\s*\(?([A-D])\)?(?=$|[,;|\s])/gi;
   while((m=re.exec(line)))key.set(+m[1],'ABCD'.indexOf(m[2].toUpperCase()));
   const compact=line.match(/^\s*(?:answer\s*key|answers?)\s*[:\-]\s*(.+)$/i);
   if(compact){const pairs=compact[1].matchAll(/(\d{1,3})\s*[:.)\-]?\s*([A-D])/gi);for(const p of pairs)key.set(+p[1],'ABCD'.indexOf(p[2].toUpperCase()))}
  }
  return items.filter(x=>x.question&&x.options.filter(Boolean).length===4).map(x=>({...x,options:x.options.slice(0,4),correct:x.correct>=0?x.correct:(key.has(x.number)?key.get(x.number):-1)}));
 }
 async function readPdfText(file,status){
  const lib=await getPdfJs(),pdf=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise,all=[];
  for(let n=1;n<=pdf.numPages;n++){status.textContent='PDF text read ho raha hai: page '+n+'/'+pdf.numPages;const page=await pdf.getPage(n),data=await page.getTextContent(),rows=new Map();for(const item of data.items){if(!item.str?.trim())continue;const y=Math.round(item.transform[5]/3)*3;rows.set(y,(rows.get(y)||'')+' '+item.str)}all.push(...[...rows.entries()].sort((a,b)=>b[0]-a[0]).map(x=>x[1].trim()))}
  let text=all.join('\n');
  if(text.replace(/\s/g,'').length<80){
   status.textContent='Scanned PDF mili. OCR chal raha hai...';
   const T=await getOcr(),worker=await T.createWorker('eng');
   try{for(let n=1;n<=pdf.numPages;n++){status.textContent='OCR chal raha hai: page '+n+'/'+pdf.numPages;const page=await pdf.getPage(n),viewport=page.getViewport({scale:1.6}),canvas=document.createElement('canvas');canvas.width=viewport.width;canvas.height=viewport.height;await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;const result=await worker.recognize(canvas);all.push(result.data.text);canvas.width=canvas.height=0}}finally{await worker.terminate()}
   text=all.join('\n');
  }
  return text;
 }
 document.getElementById('parseMcqPdf').onclick=async()=>{
  const file=document.getElementById('mcqPdfFile').files[0],status=document.getElementById('pdfImportStatus'),btn=document.getElementById('parseMcqPdf');pdfQuestions.length=0;document.getElementById('pdfQuestionReview').innerHTML='';
  if(!file){status.textContent='Pehle PDF select karein.';return}
  if(file.type!=='application/pdf'||file.size>20*1024*1024){status.textContent='PDF 20 MB se chhoti honi chahiye.';return}
  btn.disabled=true;status.textContent='PDF prepare ho rahi hai...';
  try{
   const raw=await readPdfText(file,status),found=extractPdfQuestions(raw);pdfQuestions.push(...found.slice(0,200));renderSubjectGroups();
   if(!pdfQuestions.length){status.textContent='Questions detect nahi hue. PDF mein numbered questions aur A-D options hone chahiye. OCR bhi har scan ko sahi read nahi kar pata; clearer PDF try karein.';return}
   const keyed=pdfQuestions.filter(q=>q.correct>=0).length;
   status.textContent=found.length+' MCQs mile ('+keyed+' answers answer-key se match hue). Sab answers verify karein.';
   document.getElementById('pdfExtractCount').textContent=pdfQuestions.length+' MCQs found';
   document.getElementById('pdfExtractStats').innerHTML='<span>📄 '+escapeHistoryText(file.name)+'</span><span>📝 '+pdfQuestions.length+' MCQs</span><span>✓ '+keyed+' answers detected</span>';
   document.getElementById('pdfQuestionReview').innerHTML=pdfQuestions.map((q,i)=>'<article class="admin-resource-row" style="display:block;margin:10px 0;padding:14px"><b>MCQ '+(i+1)+'</b><label>Question<textarea data-pdf-question="'+i+'" rows="3">'+escapeHistoryText(q.question)+'</textarea></label>'+q.options.map((o,j)=>'<label>Option '+String.fromCharCode(65+j)+'<input data-pdf-option="'+i+'-'+j+'" value="'+escapeHistoryText(o)+'"></label>').join('')+'<label>Correct answer<select data-pdf-answer="'+i+'"><option value="-1" '+(q.correct<0?'selected':'')+'>Select answer</option><option value="0" '+(q.correct===0?'selected':'')+'>A</option><option value="1" '+(q.correct===1?'selected':'')+'>B</option><option value="2" '+(q.correct===2?'selected':'')+'>C</option><option value="3" '+(q.correct===3?'selected':'')+'>D</option></select></label><label>Rationale / explanation<textarea data-pdf-rationale="'+i+'" rows="2" placeholder="Add or verify why this answer is correct">'+escapeHistoryText(q.explanation||'')+'</textarea></label></article>').join('');
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-question]').forEach(el=>el.oninput=()=>pdfQuestions[+el.dataset.pdfQuestion].question=el.value.trim());
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-option]').forEach(el=>el.oninput=()=>{const [qi,oi]=el.dataset.pdfOption.split('-').map(Number);pdfQuestions[qi].options[oi]=el.value.trim()});
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-answer]').forEach(el=>el.onchange=()=>pdfQuestions[+el.dataset.pdfAnswer].correct=+el.value);
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-rationale]').forEach(el=>el.oninput=()=>pdfQuestions[+el.dataset.pdfRationale].explanation=el.value);
   document.getElementById('pdfTestTitle').value=document.getElementById('pdfTestTitle').value||file.name.replace(/\.pdf$/i,'');
   document.getElementById('pdfTestSize').innerHTML='<option value="20">20 MCQ</option><option value="25">25 MCQ</option><option value="30">30 MCQ</option><option value="50">50 MCQ</option><option value="100">100 MCQ</option><option value="200">200 MCQ</option><option value="all">PDF ke saare '+pdfQuestions.length+' MCQ</option>';
   document.getElementById('pdfTestSize').disabled=false;
  }catch(err){status.textContent='PDF read nahi hui: '+err.message}finally{btn.disabled=false}
 };

 const reusePdfButton=document.getElementById('useResourcePdfForMcq');
 const resourcePdfInput=document.getElementById('resourceFile');
 let selectedResourcePdf=null;
 resourcePdfInput.addEventListener('change',()=>{selectedResourcePdf=resourcePdfInput.files?.[0]||null;reusePdfButton.disabled=!selectedResourcePdf;});
 reusePdfButton.onclick=()=>{
  const file=resourcePdfInput.files?.[0]||selectedResourcePdf;
  if(!file){document.getElementById('resourceStatus').textContent='Pehle PDF select karein.';return}
  if(file.type!=='application/pdf'||file.size>20*1024*1024){document.getElementById('resourceStatus').textContent='PDF format aur 20 MB limit check karein.';return}
  const transfer=new DataTransfer();transfer.items.add(file);document.getElementById('mcqPdfFile').files=transfer.files;
  document.getElementById('pdfTestCourse').value=document.getElementById('resourceCourse').value;
  document.getElementById('pdfTestSubject').value=document.getElementById('resourceSubject').value;
  document.getElementById('pdfTestTitle').value=document.getElementById('resourceTitle').value.trim()||file.name.replace(/\\.pdf$/i,'');
  document.getElementById('pdfBuilder')?.scrollIntoView({behavior:'smooth',block:'start'});
  document.getElementById('parseMcqPdf').click();
 };
 document.getElementById('createPdfBatchTests').onclick=async()=>{
  const button=document.getElementById('createPdfBatchTests'),status=document.getElementById('pdfBatchStatus');
  if(!pdfQuestions.length){status.textContent='Pehle PDF upload karke MCQs extract karein.';return}
  const choice=document.getElementById('pdfTestSize').value,requested=choice==='all'?pdfQuestions.length:Number(choice);
  if(!requested||pdfQuestions.length<requested){status.textContent='Selected '+requested+' MCQs ka test banane ke liye PDF mein itne MCQs nahi hain.';return}
  if(pdfQuestions.some(q=>q.correct<0)){status.textContent='Pehle sabhi selected MCQs ke correct answers verify karein.';return}
  const selected=pdfQuestions.slice(0,requested),batchSize=choice==='all'?500:requested,batches=[];
  for(let i=0;i<selected.length;i+=batchSize)batches.push(selected.slice(i,i+batchSize));
  const category=document.getElementById('pdfTestCategory').value;
  const prefix=({subject:'Subject Test','full-mock':'Full Mock Test',mini:'Mini Test',pyq:'PYQ Test',special:'Special Practice',daily:'Daily Challenge'})[category]||'Subject Test';
  const course=document.getElementById('pdfTestCourse').value,subject=normalizeNursingSubject(document.getElementById('pdfTestSubject').value);
  const base=(document.getElementById('pdfTestTitle').value.trim()||subject+' Practice').replace(/\s+/g,' ');
  const suffix=batches.length>1?' (maximum 500 MCQs per test)':'';
  if(!confirm(batches.length+' '+prefix+' create honge, har ek mein maximum '+batchSize+' MCQs'+suffix+'. Continue?'))return;
  button.disabled=true;let made=0;status.textContent='Tests create ho rahe hain...';
  try{
   for(let i=0;i<batches.length;i++){
    const title=prefix+' - '+base+(batches.length>1?' '+String(i+1).padStart(2,'0'):'');
    await window.DHATRI_AUTH.saveAdminTest({course_id:course,title,subject,duration_minutes:+document.getElementById('pdfTestDuration').value,questions:batches[i].map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:document.getElementById('pdfTestPublished').checked});
    made++;status.textContent=made+'/'+batches.length+' tests saved...';
   }
   const used=batches.reduce((n,b)=>n+b.length,0),remainder=pdfQuestions.length-used;
   status.textContent='Done: '+made+' tests create hue ('+used+' MCQs saved). '+remainder+' MCQs select nahi hue / extra bach gaye.';
   await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent=made+' tests save hue; baaki mein error: '+(err.message||'Unknown error');await drawAdminTests()}
  finally{button.disabled=false}
 };
 document.getElementById('savePdfToQuestionBank').onclick=async()=>{
  const status=document.getElementById('pdfBankStatus'),btn=document.getElementById('savePdfToQuestionBank');
  if(!pdfQuestions.length){status.textContent='Pehle PDF read karke MCQs extract karein.';return}
  if(pdfQuestions.some(q=>q.correct<0)){status.textContent='Pehle har MCQ ka correct answer select karein.';return}
  btn.disabled=true;status.textContent='Saare MCQs Question Bank mein save ho rahe hain...';
  try{const result=await window.DHATRI_AUTH.saveQuestionBankBatch(pdfQuestions.map(q=>({course_id:document.getElementById('pdfTestCourse').value,subject:normalizeNursingSubject(q.subject||document.getElementById('pdfTestSubject').value),topic:'PDF Import',question:q.question,options:q.options,correct_index:q.correct,rationale:q.explanation||'',difficulty:'moderate',target_categories:[document.getElementById('pdfQbCategory').value],source_file_name:document.getElementById('mcqPdfFile').files[0]?.name||null})));
   status.textContent=result.saved+' MCQs saved; '+result.duplicates+' duplicate(s) skipped. Ab sabhi saved MCQs Public Library mein available hain. Unique code auto-generate hoga.';
   await drawMcqUploadSummary();
  }catch(err){status.textContent=err.message}finally{btn.disabled=false}
 };

 pdfForm.onsubmit=async e=>{
  e.preventDefault();const status=document.getElementById('pdfTestStatus'),btn=pdfForm.querySelector('[type=submit]');
  if(!pdfQuestions.length){status.textContent='Pehle PDF read karein.';return}
  const choice=document.getElementById('pdfTestSize').value,limit=choice==='all'?pdfQuestions.length:Number(choice);
  if(!limit||pdfQuestions.length<limit){status.textContent='Selected MCQ count ke liye PDF mein questions kam hain.';return}
  const selected=pdfQuestions.slice(0,limit);
  if(selected.some(q=>q.correct<0)){status.textContent='Selected questions mein har correct answer verify/select karein.';return}
  const published=document.getElementById('pdfTestPublished').checked;
  const category=document.getElementById('pdfTestCategory').value,categoryPrefix=({subject:'Subject Test','full-mock':'Full Mock Test',mini:'Mini Test',pyq:'PYQ Test',special:'Special Practice',daily:'Daily Challenge'})[category]||'Subject Test';
  const rawTitle=document.getElementById('pdfTestTitle').value.trim()||'Nursing Practice';
  const baseTitle=rawTitle.toLowerCase().startsWith(categoryPrefix.toLowerCase())?rawTitle:categoryPrefix+' - '+rawTitle;
  const batches=[];for(let i=0;i<selected.length;i+=500)batches.push(selected.slice(i,i+500));
  btn.disabled=true;let made=0;
  try{
   for(let i=0;i<batches.length;i++){
    const title=batches.length>1?baseTitle+' '+String(i+1).padStart(2,'0'):baseTitle;
    await window.DHATRI_AUTH.saveAdminTest({course_id:document.getElementById('pdfTestCourse').value,title,subject:normalizeNursingSubject(document.getElementById('pdfTestSubject').value),duration_minutes:+document.getElementById('pdfTestDuration').value,questions:batches[i].map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:document.getElementById('pdfTestPublished').checked});
    made++;status.textContent=made+'/'+batches.length+' test save ho gaye...';
   }
   const total=selected.length;pdfForm.reset();pdfQuestions.length=0;document.getElementById('pdfQuestionReview').innerHTML='<p class="pdf-help">Abhi questions load nahi hue hain.</p>';document.getElementById('pdfFileInfo').textContent='Abhi koi PDF select nahi hai.';document.getElementById('pdfExtractCount').textContent='0 MCQs found';document.getElementById('pdfExtractStats').innerHTML='<span>📘 PDF se questions extract karein</span>';document.getElementById('pdfImportStatus').textContent='';document.getElementById('pdfTestSize').disabled=true;document.getElementById('pdfTestDuration').value=20;
   status.textContent=total+' MCQs se '+made+' test(s) successfully create hue. '+(published?'Students ke liye publish hue.':'Draft status mein save hue.');
   await drawAdminTests();refreshAdminInsights()
  }catch(err){status.textContent=made+' test(s) save hue; baaki create nahi hue: '+(err.message||'Unknown error');await drawAdminTests()}
  finally{btn.disabled=false}
 };
 document.getElementById('autoCreateMiniTests').onclick=async()=>{
  const button=document.getElementById('autoCreateMiniTests'),status=document.getElementById('autoMiniTestStatus');
  if(!pdfQuestions.length){status.textContent='Pehle PDF select karke MCQs extract karein.';return}
  if(pdfQuestions.some(q=>q.correct<0)){status.textContent='Pehle sabhi '+pdfQuestions.length+' MCQs ke correct answers verify/select karein.';return}
  const batches=[];for(let i=0;i<pdfQuestions.length;i+=20)batches.push(pdfQuestions.slice(i,i+20));
  if(batches.length===1&&batches[0].length<20){status.textContent='Mini Test banane ke liye kam se kam 20 MCQs chahiye.';return}
  if(!confirm(pdfQuestions.length+' MCQs se '+batches.length+' Mini Tests (20 MCQ per test) NORCET-12 course mein banayein?'))return;
  button.disabled=true;status.textContent='Mini Tests save ho rahe hain...';let made=0;
  try{
   const subject=document.getElementById('pdfTestSubject').value,publish=document.getElementById('pdfTestPublished').checked;
   for(let i=0;i<batches.length;i++){
    const batch=batches[i];
    await window.DHATRI_AUTH.saveAdminTest({course_id:'norcet12',title:'NORCET 12 Mini Test '+String(i+1).padStart(2,'0'),subject,duration_minutes:20,questions:batch.map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:publish});
    made++;status.textContent=made+'/'+batches.length+' Mini Tests save ho gaye...';
   }
   status.textContent='Success! '+pdfQuestions.length+' MCQs se '+made+' Mini Tests NORCET-12 course mein save ho gaye. '+(publish?'Students ke liye published.':'Draft mein saved; Test Management se publish karein.');
   await drawAdminTests();refreshAdminInsights();
  }catch(err){status.textContent=made+' Mini Tests save hue; baaki mein error: '+err.message}
  finally{button.disabled=false}
 };
 const form=document.getElementById('resourceForm'),status=document.getElementById('resourceStatus');
 document.getElementById('resourceReset').onclick=()=>{form.reset();selectedResourcePdf=null;reusePdfButton.disabled=true;document.getElementById('resourceId').value='';document.getElementById('resourceFile').required=true;document.getElementById('resourceFormTitle').textContent='Add study material';status.textContent=''};
 form.onsubmit=async e=>{
  e.preventDefault();const save=form.querySelector('[type=submit]');save.disabled=true;status.textContent='Saving...';
  try{
   const file=document.getElementById('resourceFile').files[0];let uploaded=null;
   if(file)uploaded=await window.DHATRI_AUTH.uploadResource(file);
   const id=document.getElementById('resourceId').value,old=records.find(x=>x.id===id);
   await window.DHATRI_AUTH.saveResource({id:id||undefined,course_id:document.getElementById('resourceCourse').value,subject:document.getElementById('resourceSubject').value,topic:document.getElementById('resourceTopic').value.trim(),title:document.getElementById('resourceTitle').value.trim(),description:document.getElementById('resourceDescription').value.trim(),file_url:uploaded?.url||old?.file_url,file_name:uploaded?.name||old?.file_name,is_published:document.getElementById('resourcePublished').checked});
   form.reset();document.getElementById('resourceId').value='';document.getElementById('resourceFile').required=true;document.getElementById('resourceFormTitle').textContent='Add study material';status.textContent='Resource successfully saved.';await draw();
  }catch(err){status.textContent=err.message}finally{save.disabled=false}
 };
 // Subject folders > uploaded tests > individual MCQs.
 const mcqInventory=document.createElement('section');mcqInventory.className='admin-list-card';
 mcqInventory.innerHTML='<div style="background:linear-gradient(135deg,#eef4ff,#f5f0ff);border:1px solid #dce6fb;border-radius:18px;padding:18px;margin-bottom:16px"><span class="module-kicker">CONTENT LIBRARY</span><h2 style="margin:6px 0;color:#172554">MCQ Folder Library</h2><p style="margin:0;color:#526078">Subject folder kholo → PDF/test folder chuno → saare MCQs aur explanations dekho. Saved MCQs students ke liye seedhe available hain.</p><div id="mcqLibStats" style="display:flex;gap:9px;flex-wrap:wrap;margin-top:14px"></div></div><input id="mcqLibSearch" type="search" placeholder="Folder, test ya question search karein..." style="width:100%;box-sizing:border-box;padding:13px 15px;border:1px solid #d8dfeb;border-radius:12px;margin:0 0 14px;font:inherit"><div id="mcqUploadSummary">MCQ library load ho rahi hai...</div><button type="button" id="refreshMcqUploadSummary" class="outline-button" style="margin-top:14px">↻ Refresh Library</button>';
 moduleView.appendChild(mcqInventory);
 let mcqLibraryRows=[];
 const libEsc=v=>escapeHistoryText(String(v??''));
 function drawMcqLibrary(filter=''){
   const box=document.getElementById('mcqUploadSummary'),stats=document.getElementById('mcqLibStats');if(!box)return;
   const query=filter.trim().toLowerCase(),subjectMap=new Map();
   mcqLibraryRows.forEach(q=>{const subject=normalizeNursingSubject(q.subject);if(!subjectMap.has(subject))subjectMap.set(subject,[]);subjectMap.get(subject).push(q)});
   const folders=[...subjectMap.entries()].map(([subject,items])=>({subject,items,tests:(()=>{const m=new Map();items.forEach(q=>{const name=q.source_file_name||q.topic||'General MCQ Test';if(!m.has(name))m.set(name,[]);m.get(name).push(q)});return [...m.entries()].map(([name,qs])=>({name,qs}))})()})).filter(f=>!query||f.subject.toLowerCase().includes(query)||f.tests.some(t=>t.name.toLowerCase().includes(query)||t.qs.some(q=>(q.question||'').toLowerCase().includes(query))));
   const total=mcqLibraryRows.length,testCount=folders.reduce((n,f)=>n+f.tests.length,0);
   stats.innerHTML='<span style="background:#fff;border:1px solid #dbe5f5;border-radius:11px;padding:8px 12px;font-size:13px">📁 <b>'+folders.length+'</b> Subjects</span><span style="background:#fff;border:1px solid #dbe5f5;border-radius:11px;padding:8px 12px;font-size:13px">📝 <b>'+testCount+'</b> Folders</span><span style="background:#fff;border:1px solid #dbe5f5;border-radius:11px;padding:8px 12px;font-size:13px">❓ <b>'+total+'</b> MCQs</span>';
   if(!total){box.innerHTML='<div style="padding:24px;text-align:center;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:15px"><div style="font-size:30px">📂</div><b>Library abhi empty hai</b><p style="color:#64748b;margin-bottom:0">PDF se MCQs import karke Public Library mein save karein.</p></div>';return}
   if(!folders.length){box.innerHTML='<p style="padding:18px;text-align:center">Is search se koi folder ya MCQ nahi mila.</p>';return}
   box.innerHTML=folders.map((folder,fi)=>{
    const colors=['#fff7e8','#edf5ff','#f2edff','#eaf9f1','#fff0f2'];
    return '<details class="mcq-lib-folder" open style="border:1px solid #e1e7f0;border-radius:16px;margin:10px 0;overflow:hidden;background:#fff"><summary style="list-style:none;cursor:pointer;padding:15px;background:'+colors[fi%colors.length]+';display:flex;align-items:center;gap:12px"><span style="width:43px;height:43px;border-radius:13px;background:#fff;display:grid;place-items:center;font-size:23px">📁</span><span style="flex:1;min-width:0"><b style="display:block;color:#1e293b;font-size:15px">'+libEsc(folder.subject)+'</b><small style="color:#64748b">'+folder.tests.length+' folders · '+folder.items.length+' MCQs</small></span><b style="background:#fff;border-radius:10px;padding:7px 10px;color:#334155">'+folder.items.length+'</b><span style="color:#64748b">⌄</span></summary><div style="padding:8px 10px">'+folder.tests.map((test,ti)=>{
     const matched=test.qs.filter(q=>!query||test.name.toLowerCase().includes(query)||folder.subject.toLowerCase().includes(query)||(q.question||'').toLowerCase().includes(query));
     if(query&&!matched.length)return '';
     return '<details class="mcq-lib-test" '+(query?'open':'')+' style="border:1px solid #e7ebf2;border-radius:12px;margin:8px 0;overflow:hidden"><summary style="list-style:none;cursor:pointer;padding:12px;display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:#edf4ff;color:#2862b5;display:grid;place-items:center;font-weight:800">'+(ti+1)+'</span><span style="flex:1;min-width:0"><b style="display:block;font-size:14px;color:#263449;overflow-wrap:anywhere">'+libEsc(test.name)+'</b><small style="color:#738096">'+test.qs.length+' MCQs · Public library</small></span><span style="font-size:12px;font-weight:800;color:#166534;background:#e8f8ee;padding:6px 9px;border-radius:9px">'+test.qs.length+'</span></summary><div style="padding:0 12px 12px;background:#fbfcfe">'+matched.map((q,qi)=>{
      const opts=Array.isArray(q.options)?q.options:[],ci=Number(q.correct_index);
      return '<details style="border-top:1px solid #e8edf4;padding:10px 0"><summary style="cursor:pointer;display:flex;gap:9px;align-items:flex-start;list-style:none"><b style="color:#64748b;min-width:34px">'+libEsc(q.question_code||('Q'+(qi+1)))+'</b><span style="flex:1;font-size:13px;line-height:1.5;color:#263449">'+libEsc(q.question||'Question text unavailable')+'</span></summary><div style="padding:10px 0 2px 42px;font-size:12px;color:#526078">'+opts.map((o,oi)=>'<div style="padding:5px 8px;margin:4px 0;border-radius:7px;background:'+(oi===ci?'#e8f8ee':'#f1f5f9')+';color:'+(oi===ci?'#166534':'#475569')+'">'+String.fromCharCode(65+oi)+'. '+libEsc(o)+(oi===ci?' ✓ Correct':'')+'</div>').join('')+'<p style="margin:8px 0 0"><b>Explanation:</b> '+libEsc(q.rationale||'Not added')+'</p></div></details>';
     }).join('')+'</div></details>';
    }).join('')+'</div></details>';
   }).join('');
  }
  async function drawMcqUploadSummary(){
  const box=document.getElementById('mcqUploadSummary');if(!box)return;box.textContent='MCQ library load ho rahi hai...';
  try{mcqLibraryRows=await window.DHATRI_AUTH.listQuestionBankUploads();drawMcqLibrary(document.getElementById('mcqLibSearch')?.value||'')}
  catch(e){box.innerHTML='<p>Library load nahi hui: '+libEsc(e.message)+'</p>'}
 }
 document.getElementById('refreshMcqUploadSummary').onclick=drawMcqUploadSummary;
 document.getElementById('mcqLibSearch').addEventListener('input',e=>drawMcqLibrary(e.target.value));
 let mcqLibrarySendTargets=[];
 drawMcqUploadSummary();
 // Admin navigation: open one section at a time, like separate pages.
 const controlMenu=document.createElement('section');
 controlMenu.className='admin-control-list';
 controlMenu.innerHTML='';
 const adminSections=[...moduleView.children].filter(el=>!el.classList.contains('module-hero')&&el!==controlMenu);
 const sectionMeta=[
  ['PDF Upload','Study notes ki PDF upload karein aur students ke liye publish karein.','↑'],
  ['Uploaded PDFs','Pehle upload ki hui PDFs dekhein, edit karein ya publish karein.','▤'],
  ['Manual Test Builder','Khud questions add karke MCQ test banayein.','☷'],
  ['HTML Test Import','NNL Offline Test HTML se questions, answers aur images import karein.','⇩'],
  ['Course Price & Payments','Course price, validity, UPI aur payment requests manage karein.','₹'],
  ['Coupons & Offers','Discount coupons aur referral offers manage karein.','％'],
  ['PDF to MCQ Test','PDF se 20, 50, 100 ya saare MCQs ka test banayein.','⇧'],
    ['Student Performance','Students ke test attempts aur learning report dekhein.','▥'],
  ['Students Folder','Registered students, profile, purchase status aur manual reminders dekhein.','👥'],
  ['MCQ Folder Library','Subject → PDF/Test → har MCQ ki list dekhein.','📁']
 ];
 const backButton=document.createElement('button');backButton.type='button';backButton.className='outline-button';backButton.textContent='← Back to Admin Panel';backButton.style.cssText='width:100%;margin:0 0 14px';
 function showAdminMenu(){
  controlMenu.style.display='';
  backButton.remove();
  adminSections.forEach(card=>{card.hidden=true;card.style.setProperty('display','none','important')});
  controlMenu.querySelectorAll('[data-admin-open]').forEach(btn=>btn.setAttribute('aria-expanded','false'));
  window.scrollTo({top:0,behavior:'smooth'});
 }
 backButton.addEventListener('click',showAdminMenu);
 adminSections.forEach((card,index)=>{
  card.hidden=true;card.style.setProperty('display','none','important');
  const meta=sectionMeta[index]||[card.querySelector('h2,h3,b')?.textContent?.trim()||('Admin section '+(index+1)),'Manage this section.','⚙'];
  const item=document.createElement('button');item.type='button';item.className='admin-accordion-trigger';item.dataset.adminOpen=String(index);item.style.cssText='width:100%;text-align:left;margin:7px 0;cursor:pointer';
  item.innerHTML='<span class="admin-accordion-icon">'+meta[2]+'</span><span class="admin-accordion-copy"><b>'+meta[0]+'</b></span><span class="admin-accordion-arrow" aria-hidden="true">→</span>';
  item.addEventListener('click',()=>{
   controlMenu.style.display='none';
   adminSections.forEach(section=>{const active=section===card;section.hidden=!active;if(active)section.style.removeProperty('display');else section.style.setProperty('display','none','important')});
   card.insertBefore(backButton,card.firstChild);item.setAttribute('aria-expanded','true');
   window.scrollTo({top:0,behavior:'smooth'});
  });
  controlMenu.appendChild(item);
 });
 moduleView.insertBefore(controlMenu,moduleView.children[1]||null);
 showAdminMenu();
}

function helpPage(){
 shell('HELP CENTRE','Help & support','Nursing Learning use karne mein madad aur common questions.','<div class="account-page-grid"><section class="account-panel"><span class="module-kicker">GETTING STARTED</span><h2>How can we help?</h2><div class="account-faq"><b>1. Course kaise open karein?</b><p>My Courses mein jaakar apna course select karein. Paid course ke liye approved access zaroori hai.</p></div><div class="account-faq"><b>2. Test kaise dein?</b><p>Test Series kholein, available test choose karein aur Start Test par tap karein.</p></div><div class="account-faq"><b>3. PDF notes kahan milenge?</b><p>Notes & Resources ya apne enrolled course ke Study Material section mein dekhein.</p></div><div class="account-faq"><b>4. Progress save nahi ho rahi?</b><p>Account mein sign in karein aur internet connection check karke page refresh karein.</p></div></section><section class="account-panel"><span class="module-kicker">ACCOUNT HELP</span><h2>Login support</h2><p class="muted">Login ya account check karne ke liye neeche button use karein.</p><button class="primary-button" id="helpAccountBtn">Open my account →</button><p class="account-note">Apna password kisi ke saath share na karein.</p></section></div>');
 document.getElementById('helpAccountBtn').onclick=()=>window.DHATRI_AUTH?.open?.();
}
function aboutPage(){
 shell('ABOUT US','About Nursing Learning','Aapki nursing journey, ek sahi raaste par.','<section class="account-panel about-panel"><div class="about-brand-mark">D<span>+</span></div><span class="module-kicker">NURSING LEARNING PLATFORM</span><h2>Nursing Learning</h2><p>Indian nursing students aur nursing officer aspirants ke liye learning, practice aur exam preparation platform.</p><div class="about-feature-grid"><div><b>Learn</b><small>Subject-wise notes aur study resources</small></div><div><b>Practice</b><small>MCQs aur explanations</small></div><div><b>Prepare</b><small>Mock tests aur exam-focused learning</small></div></div><p class="account-note">Version 1.0 · © 2026</p></section>');
}
function settingsPage(){
 const key='dhatripath-user-settings-v1';let prefs={dailyGoal:20,studyReminders:true};try{prefs={...prefs,...JSON.parse(localStorage.getItem(key)||'{}')}}catch(e){}
 shell('PREFERENCES','Settings','Apni study preferences yahan manage karein.','<section class="account-panel settings-panel"><span class="module-kicker">STUDY PREFERENCES</span><h2>Learning goals</h2><label class="account-field">Daily question goal<select id="settingDailyGoal"><option value="10">10 questions</option><option value="20">20 questions</option><option value="30">30 questions</option><option value="50">50 questions</option><option value="100">100 questions</option></select></label><label class="account-setting-row"><span><b>Study reminders</b><small>Reminder preference save karein (in-app preference).</small></span><input id="settingReminders" type="checkbox"></label><div id="settingsStatus" class="resource-status"></div><button class="primary-button" id="saveSettings">Save settings →</button><p class="account-note">Ye preferences is device/browser mein save hoti hain. Browser data clear karne par reset ho sakti hain.</p></section>');
 document.getElementById('settingDailyGoal').value=String(prefs.dailyGoal);document.getElementById('settingReminders').checked=!!prefs.studyReminders;
 document.getElementById('saveSettings').onclick=()=>{const next={dailyGoal:Number(document.getElementById('settingDailyGoal').value),studyReminders:document.getElementById('settingReminders').checked};try{localStorage.setItem(key,JSON.stringify(next));document.getElementById('settingsStatus').textContent='Settings successfully saved.'}catch(e){document.getElementById('settingsStatus').textContent='Settings save nahi ho paayi.'}};
}
function profilePage(){
 const user=window.DHATRI_AUTH?.getUser?.();const meta=user?.user_metadata||{};const email=user?.email||'Not signed in';const name=meta.full_name||meta.name||'Nursing Student';
 shell('MY ACCOUNT','My profile','Apni profile details update karein.','<section class="account-panel profile-panel"><div class="profile-large-avatar">'+(user?'✓':'S')+'</div><span class="module-kicker">STUDENT PROFILE</span><h2>'+escapeHistoryText(name)+'</h2><p class="profile-email">'+escapeHistoryText(email)+'</p><form id="profileEditForm" class="profile-edit-form"><label class="account-field">Full name<input id="profileName" type="text" maxlength="80" value="'+escapeHistoryText(meta.full_name||meta.name||'')+'" placeholder="Apna naam"></label><label class="account-field">State<input id="profileState" type="text" maxlength="60" value="'+escapeHistoryText(meta.state||'')+'" placeholder="Your state"></label><label class="account-field">Mobile number<input id="profileMobile" type="tel" maxlength="15" value="'+escapeHistoryText(meta.mobile||'')+'" placeholder="Mobile number"></label><div id="profileEditStatus" class="resource-status" aria-live="polite"></div><button class="primary-button" type="submit" '+(!user?'disabled':'')+'>Save profile →</button></form><div class="profile-detail-row"><span>Account status</span><b>'+(user?'Signed in':'Guest user')+'</b></div><p class="account-note">Email change aur OTP verification abhi is form ka hissa nahi hain. Profile details aapke account metadata mein save hongi.</p><button class="outline-button" id="profileAccountBtn">'+(user?'Manage account':'Sign in / Create account')+' →</button></section>');
 document.getElementById('profileAccountBtn').onclick=()=>window.DHATRI_AUTH?.open?.();
 document.getElementById('profileEditForm').onsubmit=async e=>{e.preventDefault();const status=document.getElementById('profileEditStatus');const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;status.textContent='Saving...';try{await window.DHATRI_AUTH.updateProfile({full_name:document.getElementById('profileName').value.trim(),state:document.getElementById('profileState').value.trim(),mobile:document.getElementById('profileMobile').value.trim()});status.textContent='Profile successfully update ho gayi.';profilePage()}catch(err){status.textContent=err.message||'Profile save nahi ho paayi.';button.disabled=false}};
}
async function notificationsPage(){
 shell('MY ACCOUNT','Notifications','Course updates aur expiry reminders yahan dekhein.','<section class="account-panel"><div class="notification-list" id="studentNotificationList"><p class="account-note">Notifications load ho rahi hain...</p></div></section>');
 const list=document.getElementById('studentNotificationList');
 try{const items=await window.DHATRI_AUTH?.getCourseNotifications?.()||[];if(!items.length){list.innerHTML='<p class="account-note">Abhi koi notification nahi hai.</p>';return}list.innerHTML=items.map(n=>'<article class="student-notification '+(n.read_at?'is-read':'is-unread')+'"><div class="notification-item-top"><b>'+escapeHistoryText(n.title||'Course update')+'</b><small>'+new Date(n.created_at).toLocaleString()+'</small></div><p>'+escapeHistoryText(n.message||'')+'</p>'+(n.read_at?'':'<button class="outline-button notification-read-btn" data-notification-id="'+escapeHistoryText(n.id)+'">Mark as read</button>')+'</article>').join('');list.querySelectorAll('.notification-read-btn').forEach(btn=>btn.onclick=async()=>{btn.disabled=true;try{await window.DHATRI_AUTH.markCourseNotificationRead(btn.dataset.notificationId);notificationsPage()}catch(err){btn.disabled=false;alert(err.message||'Could not update notification')}})}catch(err){list.innerHTML='<p class="account-note">Notifications load nahi ho paayi: '+escapeHistoryText(err.message||'Please try again.')+'</p>'}
}

function classesPage(){
 const body='<div class="class-category-grid">'+
 '<a class="class-category-card live" href="#courses"><span>🔴</span><b>Live Classes</b><small>Live batch aur scheduled lectures</small><em>Explore batches →</em></a>'+
 '<a class="class-category-card recorded" href="#courses"><span>🎥</span><b>Recorded Classes</b><small>Apne time par lectures dekhein</small><em>View courses →</em></a>'+
 '<a class="class-category-card revision" href="#courses"><span>📖</span><b>Revision Classes</b><small>Important topics ka quick revision</small><em>Explore →</em></a>'+
 '<a class="class-category-card schedule" href="#courses"><span>🗓️</span><b>Class Schedule</b><small>Batch-wise class details</small><em>View schedule →</em></a></div>'+
 '<div class="module-notice"><b>Classes update</b><p>Class videos aur timetable admin ke dwara add hone par yahan available honge.</p></div>';
 shell('LEARN WITH FACULTY','Classes','Live, recorded aur revision classes ek jagah par.',body);
}
function generic(key){const data={exams:['YOUR CAREER PATH','Exam Preparation','Apne target exam ke hisaab se preparation organise karein.',['AIIMS NORCET','ESIC Nursing Officer','RRB Nursing','State Staff Nurse','Community Health Officer (CHO)','GNM / ANM']],notes:['STUDY LIBRARY','Notes & Resources','Revision notes aur learning resources ke liye dedicated jagah.',['Quick revision notes','Clinical procedures','Important definitions','Previous year questions']],updates:['STAY INFORMED','Exam Updates','Official recruitment notices aur important dates yahan organise honge.',['Recruitment notifications','Admit cards & results','Syllabus & exam pattern']]}[key];shell(data[0],data[1],data[2],'<div class="module-grid">'+data[3].map(x=>card(x,'Learning content is being prepared and verified.','#qbank','PRACTICE')).join('')+'</div><div class="module-notice"><b>Content status</b><p>Is section ka structure taiyar hai. Verified study material aur official links agle phase mein add honge.</p></div>')}
async function dailyLiveTestPage(){
 moduleView.innerHTML='<div class="daily-live-page"><h1 class="daily-live-heading">Daily Live Test</h1><p class="daily-live-subheading">Free daily practice · 20 MCQ</p><div id="dailyLiveTestContent"><p class="daily-live-loading">Test load ho raha hai...</p></div></div>';
 const el=document.getElementById('dailyLiveTestContent');
 try{
  const live=await window.DHATRI_AUTH.listDailyLiveTest();
  if(!el)return;
  if(!live){el.innerHTML='<p class="daily-live-empty">Abhi koi Daily Live Test available nahi hai.</p>';return}
  const start=live.daily_live_starts_at?new Date(live.daily_live_starts_at).getTime():Date.now();
  const ready=Date.now()>=start;
  el.innerHTML='<article class="daily-live-published"><div class="daily-live-status">'+(ready?'● LIVE NOW':'● UPCOMING LIVE TEST')+'</div><h2>'+escapeHistoryText(live.title)+'</h2><p>'+escapeHistoryText(live.subject)+' · '+(live.questions||[]).length+' MCQ · '+Number(live.duration_minutes||20)+' min</p><div class="daily-live-countdown" id="dailyLiveCountdown"></div><button type="button" class="primary-button" id="startDailyLiveUploaded" '+(ready?'':'disabled')+'>'+(ready?'Start Test →':'Start Test · '+new Date(start).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})+' par')+'</button></article>';
  const button=document.getElementById('startDailyLiveUploaded'),countdown=document.getElementById('dailyLiveCountdown');
  const tick=()=>{const left=Math.max(0,start-Date.now());if(left>0){if(countdown)countdown.textContent='LIVE HONE MEIN '+String(Math.floor(left/3600000)).padStart(2,'0')+':'+String(Math.floor(left%3600000/60000)).padStart(2,'0')+':'+String(Math.floor(left%60000/1000)).padStart(2,'0')+' BAAKI';if(button){button.disabled=true;button.textContent='Test 12:00 AM par live hoga'}}else{if(countdown)countdown.textContent='TEST IS LIVE';if(button){button.disabled=false;button.textContent='Start Daily Live Test →';}}};
  tick();let timer=null;if(Date.now()<start){timer=setInterval(()=>{if(!document.getElementById('dailyLiveTestContent')){clearInterval(timer);return}tick();if(Date.now()>=start)clearInterval(timer)},1000)}
  button?.addEventListener('click',()=>{if(Date.now()>=start)startCustomTest(live.id)});
 }catch(err){if(el)el.innerHTML='<div class="module-notice">Daily Live Test load nahi hua: '+escapeHistoryText(err.message)+'</div>'}
}
function render(key){if(key.startsWith('norcet12-subject-folder-')){setActive('norcet12');moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);norcet12SubjectFolderPage(decodeURIComponent(key.slice('norcet12-subject-folder-'.length)));return}if(key==='norcet12-subject'){key='norcet12';setActive(key);moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);norcet12CategoryPage('subject');return}if(!pageNames[key])key='home';setActive(key);moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);if(key==='home')home();else if(key==='daily-live-test')dailyLiveTestPage();else if(key==='qbank')practice();else if(key==='pyq')pyqExamsPage();else if(key==='practicehub')practiceHubPage();else if(key==='livehub')liveHubPage();else if(key==='createhub')createHubPage();else if(key==='makeown')ownTestBuilderPage();else if(key==='mypractice')myPracticePage();else if(key==='dailyround'||key==='dailyquiz'||key==='custommock')testTypePage(key);else if(key==='assessment')assessmentPage();else if(key==='tests')tests();else if(key==='norcet12')norcet12Page();else if(key.startsWith('norcet12-'))norcet12CategoryPage(key.slice(9));else if(key==='pyqtests')testCategoryListPage('pyq');else if(key==='minitests')testCategoryListPage('mini');else if(key==='courses')courses();else if(key==='classes')classesPage();else if(key==='notes')notes();else if(key==='admin')admin();else if(key==='help')helpPage();else if(key==='about')aboutPage();else if(key==='settings')settingsPage();else if(key==='profile')profilePage();else if(key==='notifications')notificationsPage();else generic(key)}
function navigateFromHash(){render((location.hash||'#home').slice(1))}
document.addEventListener('submit',e=>{if(e.target?.id==='ownTestForm'){e.preventDefault();createOwnTest(e)}});
document.addEventListener('change',e=>{if(e.target?.id==='ownQuestionCount')updateOwnTestTime();if(e.target?.name==='ownTags'||e.target?.id==='ownSubject'||e.target?.id==='ownQbCategory')updateOwnQuestionAvailability()});
document.addEventListener('click',e=>{const own=e.target.closest('[data-own-attempt]');if(own){e.preventDefault();startOwnTest(own.dataset.ownAttempt);return}});
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;const key=link.getAttribute('href').slice(1);if(pageNames[key]||key==='norcet12-subject'||key.startsWith('norcet12-subject-folder-')){e.preventDefault();go(key)}else if(['start-20','start-50','start-100'].includes(key)){e.preventDefault();startTest(Number(key.split('-')[1]));window.scrollTo(0,0)}else if(key==='start-all'||key==='start-40'){e.preventDefault();startTest(9999);window.scrollTo(0,0)}else if(key==='start-norcet'){e.preventDefault();startTest(20);window.scrollTo(0,0)}else if(key.startsWith('subject-test-')){e.preventDefault();startTest(20,decodeURIComponent(key.slice(13)));window.scrollTo(0,0)}else if(key.startsWith('custom-test-')){e.preventDefault();startCustomTest(key.slice(12));window.scrollTo(0,0)}});
document.querySelectorAll('[data-section]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();go(el.dataset.section)}));
window.addEventListener('popstate',navigateFromHash);window.addEventListener('hashchange',navigateFromHash);
menuButton?.addEventListener('click',()=>sidebar.classList.toggle('open'));
document.addEventListener('click',e=>{if(window.innerWidth<=760&&sidebar?.classList.contains('open')&&!sidebar.contains(e.target)&&!menuButton?.contains(e.target))sidebar.classList.remove('open')});
const search=document.getElementById('globalSearch');search?.addEventListener('keydown',e=>{if(e.key==='Enter'){const q=search.value.toLowerCase();const target=q.includes('test')?'tests':q.includes('exam')?'exams':q.includes('note')?'notes':q.includes('course')?'courses':'qbank';go(target)}});
window.DHATRI_GO=go;
navigateFromHash();
if(window.DHATRI_AUTH?.getUser?.())dpSyncLearningState();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js?v=99',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));


/* DHATRIPATH 1-7 feature pack: planner, rewards, library bookmarks and tutor workspace */
pageNames.planner='Study Planner';
pageNames.rewards='Rewards & Leaderboard';
pageNames.tutor='Nursing Tutor';

const DP_ACTIVITY_KEY='dhatripath-activity-v1';
const DP_REWARDS_KEY='dhatripath-rewards-v1';
const DP_PLAN_KEY='dhatripath-study-plan-v1';
const DP_BOOKMARK_KEY='dhatripath-bookmarks-v1';
function dpRead(key,fallback){try{const v=JSON.parse(localStorage.getItem(key)||'null');return v??fallback}catch(e){return fallback}}
function dpWrite(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}}
function dpToday(){return new Date().toISOString().slice(0,10)}
let dpSyncBusy=false,dpSyncQueued=false;
function dpLocalLearningState(){
 return {activity:dpRead(DP_ACTIVITY_KEY,{}),rewards:dpRead(DP_REWARDS_KEY,{points:0,earned:[],events:[]}),plan:dpRead(DP_PLAN_KEY,{goal:20,tasks:[]}),bookmarks:dpRead(DP_BOOKMARK_KEY,[]),practiceProgress:dpRead(PRACTICE_PROGRESS_KEY,{})};
}
function dpMergeLearningState(cloud,local){
 const c=cloud&&typeof cloud==='object'?cloud:{};
 const activity={...(c.activity||{}),...(local.activity||{})};
 const cr=c.rewards||{},lr=local.rewards||{},earned=[...new Set([...(cr.earned||[]),...(lr.earned||[])])];
 const eventsMap=new Map();[...(cr.events||[]),...(lr.events||[])].forEach(e=>{const k=[e.kind,e.reference,e.date].join('|');eventsMap.set(k,e)});
 const events=[...eventsMap.values()].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).slice(0,100);
 const rewards={points:earned.reduce((sum,id)=>sum+(id.startsWith('practice:')?2:id.startsWith('test:')?10:1),0),earned,events};
 const plan=(c.plan&&Array.isArray(c.plan.tasks)&&c.plan.tasks.length)?c.plan:(local.plan||{goal:20,tasks:[]});
 const bookmarks=[...new Set([...(c.bookmarks||[]),...(local.bookmarks||[])])];
 const practiceProgress={...(c.practiceProgress||{})};Object.entries(local.practiceProgress||{}).forEach(([subject,item])=>{const old=practiceProgress[subject]||{};practiceProgress[subject]={attempts:Math.max(Number(old.attempts)||0,Number(item.attempts)||0),correct:Math.max(Number(old.correct)||0,Number(item.correct)||0)}});
 return {activity,rewards,plan,bookmarks,practiceProgress};
}
async function dpSyncLearningState(){
 const api=window.DHATRI_AUTH;if(dpSyncBusy||!api?.getUser?.()||!api?.getStudentLearningState||!api?.saveStudentLearningState)return;
 dpSyncBusy=true;
 try{
  const row=await api.getStudentLearningState(),local=dpLocalLearningState();
  const merged=dpMergeLearningState(row?.state,local);
  dpWrite(DP_ACTIVITY_KEY,merged.activity);dpWrite(DP_REWARDS_KEY,merged.rewards);dpWrite(DP_PLAN_KEY,merged.plan);dpWrite(DP_BOOKMARK_KEY,merged.bookmarks);dpWrite(PRACTICE_PROGRESS_KEY,merged.practiceProgress||{});
  await api.saveStudentLearningState(merged);
  window.dispatchEvent(new CustomEvent('dhatripath:learning-synced'));renderStudentPerformanceAnalysis();
 }catch(e){console.warn('DHATRIPATH cloud sync:',e.message||e)}
 finally{dpSyncBusy=false;if(dpSyncQueued){dpSyncQueued=false;dpSyncLearningState()}}
}
function dpQueueCloudSync(){if(!window.DHATRI_AUTH?.getUser?.())return;if(dpSyncBusy){dpSyncQueued=true;return}dpSyncLearningState()}
window.DHATRI_REFRESH_DASHBOARD=()=>{dpSyncLearningState().then(()=>{if((location.hash||'#home')==='#home')home()})};

function dpAward(kind,reference){
 const state=dpRead(DP_REWARDS_KEY,{points:0,earned:[],events:[]});
 const id=kind+':'+reference;
 if(state.earned.includes(id))return state;
 const points=kind==='practice'?2:kind==='test'?10:1;
 state.points=(Number(state.points)||0)+points;state.earned.push(id);
 state.events.unshift({kind,reference,points,date:dpToday()});state.events=state.events.slice(0,100);
 dpWrite(DP_REWARDS_KEY,state);dpQueueCloudSync();return state;
}
function dpActivity(){
 const activity=dpRead(DP_ACTIVITY_KEY,{});
 const days=Object.keys(activity).filter(d=>activity[d]).sort().reverse();
 let streak=0, cursor=new Date(dpToday()+'T00:00:00');
 if(!activity[dpToday()])cursor.setDate(cursor.getDate()-1);
 while(activity[cursor.toISOString().slice(0,10)]){streak++;cursor.setDate(cursor.getDate()-1)}
 return {days,streak,today:!!activity[dpToday()]};
}
const dpOriginalRecordPracticeAnswer=recordPracticeAnswer;
recordPracticeAnswer=function(q,answer){
 dpOriginalRecordPracticeAnswer(q,answer);
 const activity=dpRead(DP_ACTIVITY_KEY,{});activity[dpToday()]=true;dpWrite(DP_ACTIVITY_KEY,activity);dpQueueCloudSync();
 dpAward('practice',q.subject+'|'+q.topic+'|'+q.q);
};
const dpOriginalSaveTestHistory=saveTestHistory;
saveTestHistory=function(record){
 const result=dpOriginalSaveTestHistory(record);
 const activity=dpRead(DP_ACTIVITY_KEY,{});activity[dpToday()]=true;dpWrite(DP_ACTIVITY_KEY,activity);
 dpAward('test',record.title+'|'+record.date);
 return result;
};
const dpOriginalHome=home;
home=function(){dpOriginalHome();};

async function libraryPage(){
 shell('SMART STUDY LIBRARY','Notes, PDFs & Bookmarks','Apne course ke available PDFs dekhein aur important resources bookmark karein.','<section class="dp-feature-panel"><div class="dp-panel-heading"><div><span class="module-kicker">MY LIBRARY</span><h2>Saved resources</h2></div></div><div id="dpSavedResources" class="dp-muted">Library load ho rahi hai...</div></section><section class="dp-feature-panel"><div class="dp-panel-heading"><div><span class="module-kicker">ALL MATERIAL</span><h2>Study resources</h2></div></div><div id="dpLibraryResources" class="dp-muted">Resources load ho rahe hain...</div></section>');
 const saved=document.getElementById('dpSavedResources'),target=document.getElementById('dpLibraryResources');
 try{
  const api=window.DHATRI_AUTH;if(!api?.getUser?.()){target.innerHTML='PDF resources dekhne ke liye sign in karein.';saved.textContent='Sign in ke baad bookmarks yahan dikhenge.';return}
  let rows=await api.listResources(false);
  const ids=[...new Set(rows.map(x=>x.course_id).filter(Boolean))];
  const access=await Promise.all(ids.map(async id=>[id,await api.hasCourseAccess(id)]));
  const allowed=new Set(access.filter(x=>x[1]).map(x=>x[0]));
  rows=rows.filter(x=>!x.course_id||allowed.has(x.course_id));
  const marks=dpRead(DP_BOOKMARK_KEY,[]);
  const renderRows=(items,empty)=>items.length?items.map(x=>'<article class="dp-resource-row"><div><b>'+escapeHistoryText(x.title)+'</b><small>'+escapeHistoryText(x.subject||'')+' · '+escapeHistoryText(x.topic||'')+'</small></div><div class="dp-resource-actions"><a class="outline-button" href="'+escapeHistoryText(x.file_url||'#')+'" target="_blank" rel="noopener">Open PDF ↗</a><button class="outline-button" data-bookmark="'+escapeHistoryText(x.id)+'">'+(marks.includes(x.id)?'★ Saved':'☆ Bookmark')+'</button></div></article>').join(''):('<p class="dp-muted">'+empty+'</p>');
  saved.innerHTML=renderRows(rows.filter(x=>marks.includes(x.id)),'Abhi koi bookmark nahi hai.');
  target.innerHTML=renderRows(rows,'Abhi koi published resource available nahi hai.');
  moduleView.querySelectorAll('[data-bookmark]').forEach(btn=>btn.onclick=()=>{const id=btn.dataset.bookmark,now=dpRead(DP_BOOKMARK_KEY,[]),next=now.includes(id)?now.filter(x=>x!==id):[...now,id];dpWrite(DP_BOOKMARK_KEY,next);dpQueueCloudSync();libraryPage()});
 }catch(e){target.textContent='Library load nahi hui: '+(e.message||'Please try again.')}
}
function plannerPage(){
 const plan=dpRead(DP_PLAN_KEY,{goal:20,tasks:[]});
 const tasks=plan.tasks.length?plan.tasks:[{id:'revise',title:'Revise today’s nursing topic',done:false},{id:'mcq',title:'Solve daily MCQ target',done:false},{id:'review',title:'Review incorrect answers',done:false}];
 shell('PLAN YOUR PREPARATION','Study Planner','Daily target set karein, tasks complete karein aur apni study routine track karein.','<section class="dp-feature-panel"><span class="module-kicker">DAILY GOAL</span><h2>Today\'s study plan</h2><label class="dp-goal-field">Daily MCQ target <select id="dpGoal"><option>10</option><option>20</option><option>30</option><option>50</option><option>100</option></select></label><form id="dpAddTask" class="dp-add-task"><input id="dpTaskTitle" maxlength="100" placeholder="Add a study task..." required><button class="primary-button" type="submit">Add task</button></form><div id="dpTasks" class="dp-task-list"></div><div class="dp-progress-track"><span id="dpTaskProgress"></span></div><p id="dpTaskSummary" class="dp-muted"></p><button id="dpSavePlan" class="primary-button">Save today\'s plan →</button><p class="dp-muted">Login ke baad plan account ke saath cloud mein sync hota hai. Automatic push reminder abhi available nahi hai.</p></section>');
 const goal=document.getElementById('dpGoal'),list=document.getElementById('dpTasks');goal.value=String(plan.goal||20);
 function draw(){list.innerHTML=tasks.map(t=>'<label class="dp-task"><input type="checkbox" data-task="'+escapeHistoryText(t.id)+'" '+(t.done?'checked':'')+'><span>'+escapeHistoryText(t.title)+'</span></label>').join('');const done=tasks.filter(t=>t.done).length,pct=tasks.length?Math.round(done/tasks.length*100):0;document.getElementById('dpTaskProgress').style.width=pct+'%';document.getElementById('dpTaskSummary').textContent=done+' of '+tasks.length+' tasks completed · Goal: '+goal.value+' MCQs';list.querySelectorAll('input').forEach(c=>c.onchange=()=>{const t=tasks.find(x=>x.id===c.dataset.task);if(t)t.done=c.checked;draw()})}
 draw();
 document.getElementById('dpAddTask').onsubmit=e=>{e.preventDefault();const title=document.getElementById('dpTaskTitle').value.trim();if(!title)return;tasks.push({id:'task-'+Date.now(),title,done:false});document.getElementById('dpTaskTitle').value='';draw()};
 document.getElementById('dpSavePlan').onclick=()=>{dpWrite(DP_PLAN_KEY,{goal:Number(goal.value),tasks});document.getElementById('dpTaskSummary').textContent='Plan saved on this device. '+tasks.filter(t=>t.done).length+'/'+tasks.length+' completed.'};
}
function rewardsPage(){
 const r=dpRead(DP_REWARDS_KEY,{points:0,earned:[],events:[]}),a=dpActivity();
 const badges=[{name:'First Step',need:1,desc:'First learning activity'},{name:'MCQ Explorer',need:20,desc:'20 learning points'},{name:'Consistent Learner',need:50,desc:'50 learning points'},{name:'Nursing Champion',need:100,desc:'100 learning points'}];
 const earned=badges.filter(b=>r.points>=b.need);
 const history=(r.events||[]).slice(0,12).map(e=>'<article class="dp-resource-row"><div><b>'+escapeHistoryText(e.kind==='test'?'Mock test completed':'MCQ practice')+'</b><small>'+escapeHistoryText(e.date)+'</small></div><b>+'+e.points+' pts</b></article>').join('');
 shell('LEARN & EARN','Rewards & Leaderboard','Practice aur tests complete karke learning points aur badges earn karein.','<div class="dp-metric-grid dp-feature-panel"><div><b>'+r.points+'</b><small>Total points</small></div><div><b>'+earned.length+'</b><small>Badges earned</small></div><div><b>'+a.streak+'</b><small>Current streak</small></div></div><section class="dp-feature-panel"><span class="module-kicker">ACHIEVEMENTS</span><h2>Your badges</h2><div class="dp-badge-grid">'+badges.map(b=>'<article class="dp-badge '+(r.points>=b.need?'is-earned':'')+'"><b>'+(r.points>=b.need?'★':'☆')+' '+b.name+'</b><small>'+b.desc+'</small></article>').join('')+'</div></section><section class="dp-feature-panel"><span class="module-kicker">RECENT ACTIVITY</span><h2>Points history</h2>'+(history||'<p class="dp-muted">MCQs aur mock tests complete karne par points yahan dikhenge.</p>')+'</section><section class="dp-feature-panel"><span class="module-kicker">CLASS LEADERBOARD</span><h2>Student rankings</h2><p class="dp-muted">Global student ranking ke liye secure server-side leaderboard table aur student opt-in setup abhi pending hai. Abhi yahan sirf aapke personal points aur badges track ho rahe hain; fake ranking nahi dikhayi ja rahi.</p></section>');
}
function tutorPage(){
 shell('NURSING LEARNING ASSISTANT','Nursing Tutor','Nursing concepts samajhne, revision plan banane aur MCQ explanations review karne ke liye workspace.','<section class="dp-feature-panel"><span class="module-kicker">ASK A QUESTION</span><h2>What do you want to learn today?</h2><textarea id="dpTutorQuestion" rows="4" placeholder="Example: Explain the difference between hypoxia and hypoxemia..."></textarea><button class="primary-button" id="dpTutorAsk">Get study guidance →</button><div id="dpTutorAnswer" class="dp-tutor-answer" aria-live="polite">Secure AI connection configure hone ke baad yahan personalised AI explanations milengi.</div><p class="dp-muted">AI model/API abhi connect nahi hai. Isliye ye page AI answer ka natak nahi karega aur API key browser mein expose nahi hogi. Clinical decisions ke liye approved textbook, protocol aur qualified faculty se verify karein.</p></section><section class="dp-feature-panel"><span class="module-kicker">QUICK LEARNING</span><h2>Practice-based explanations</h2><p class="dp-muted">Question Bank mein answer select karte hi verified learning explanation dekhein.</p><a class="primary-button" href="#qbank">Open Question Bank →</a></section>');
 document.getElementById('dpTutorAsk').onclick=()=>{const q=document.getElementById('dpTutorQuestion').value.trim();const out=document.getElementById('dpTutorAnswer');out.textContent=q?'AI service abhi connect nahi hai. Aap is question ko Question Bank / Help section mein revise kar sakte hain. AI backend setup ke liye server-side API key aur Edge Function deploy karna hoga.':'Pehle apna nursing question likhein.'};
}
const dpOriginalRender=render;
render=function(key){
 if(key==='notes'){setActive('notes');moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);libraryPage();return}
 if(['planner','rewards','tutor'].includes(key)){setActive(key);moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);if(key==='planner')plannerPage();else if(key==='rewards')rewardsPage();else tutorPage();return}
 dpOriginalRender(key);
};

navigateFromHash();
