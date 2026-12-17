(()=>{
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const api=()=>{try{return parent.DHATRI_AUTH||null}catch(e){return null}};
const selectedCourse=()=>$('uploadCourse')?.value||'norcet12';
const norcetFolders=['Grand Test','Mini Tests','Subject Tests','Previous Year Questions (PYQ)','Special Practice','Daily Challenge'];
const norcetSubjects=['Anatomy & Physiology','Biochemistry','Child Health Nursing','Community Health Nursing','Critical Care & Emergency Nursing','Environmental Hygiene','Forensic Nursing','Geriatric Nursing','Infection Prevention & Control','Medical-Surgical Nursing','Mental Health Nursing','Microbiology','Midwifery','Nursing Administration','Nursing Education','Nursing Foundation','Nursing Informatics','Nursing Research & Statistics','Nutrition & Dietetics','Obstetrics & Gynaecological Nursing','Other Speciality Nursing','Pathology & Genetics','Pharmacology','Psychology','Sociology'];
let categories=[],files=[],scanned=[],selected=null;
const subjectPrefix='Subject Tests / ';
let folderLevel='root',chosenFolder='',chosenSubject='',chosenCategoryId='';
const folderIcons={'Grand Test':'▤','Mini Tests':'▣','Subject Tests':'▦','Previous Year Questions (PYQ)':'▤','Special Practice':'◎','Daily Challenge':'◷'};
function displayFolderName(name){return name==='Grand Test'?'Full Mock Tests':name}
function categoryForFolder(name){return categories.find(c=>c.name===name&&c.course_id==='norcet12')||null}
function categoryForSubject(name){return categories.find(c=>c.name===subjectPrefix+name&&c.course_id==='norcet12')||null}
function folderTestsHtml(category){
 const tests=category?.tests||[];
 return '<div class="folder-test-list">'+(tests.length?tests.map(t=>'<div class="folder-test-item"><b>'+esc(t.title)+'</b><small>'+(t.questions||[]).length+' MCQs · '+(t.is_published?'Published':'Draft')+'</small></div>').join(''):'')+'</div>';
}
function drawFolderBrowser(){
 const host=$('norcetFolderBrowser');if(!host)return;
 if(selectedCourse()!=='norcet12'){host.hidden=true;return}
 host.hidden=false;$('otherCategoryWrap').hidden=true;
 let title='NORCET 12 Content',crumb='NORCET 12',body='';
 if(folderLevel==='root'){
  body=norcetFolders.map((name,index)=>{const category=categoryForFolder(name),count=(category?.tests||[]).length;return '<button type="button" class="folder-card" data-folder="'+esc(name)+'"><span class="folder-icon">'+(index+1)+'.</span><span class="folder-copy"><b>'+esc(displayFolderName(name))+'</b><small>'+(name==='Subject Tests'?'25 Subject Folders':count+' Tests')+'</small></span><span class="folder-arrow">›</span></button>'}).join('');
 }else if(folderLevel==='subjects'){
  title='Subject Tests';crumb='NORCET 12 / Subject Tests';
  body=norcetSubjects.map((name,index)=>{const category=categoryForSubject(name);return '<button type="button" class="folder-card" data-subject="'+esc(name)+'"><span class="folder-icon">'+(index+1)+'.</span><span class="folder-copy"><b>'+esc(name)+'</b><small>'+(category?.tests||[]).length+' Tests</small></span><span class="folder-arrow">›</span></button>'}).join('');
 }else{
  const category=folderLevel==='subject'?categoryForSubject(chosenSubject):categoryForFolder(chosenFolder);
  title=folderLevel==='subject'?chosenSubject:displayFolderName(chosenFolder);
  crumb=folderLevel==='subject'?'NORCET 12 / Subject Tests / '+chosenSubject:'NORCET 12 / '+displayFolderName(chosenFolder);
  body='<div class="folder-open-head"><div><b>'+esc(title)+'</b></div><span class="pill">'+((category?.tests||[]).length)+' Tests</span></div>'+folderTestsHtml(category);
 }
 host.innerHTML='<div class="folder-breadcrumb">'+esc(crumb)+'</div><div class="folder-browser-head"><div><small>FOLDER LIBRARY</small><h3>'+esc(title)+'</h3></div>'+(folderLevel!=='root'?'<button type="button" class="secondary" data-folder-back="1">← Back</button>':'')+'</div><div class="folder-grid '+(folderLevel==='root'||folderLevel==='subjects'?'folder-grid-cards':'folder-grid-open')+'">'+body+'</div>';
}
async function ensureNorcetFolders(a){
 let rows=await a.listTestCategories(true),names=new Set(rows.filter(x=>x.course_id==='norcet12').map(x=>x.name));
 for(let i=0;i<norcetFolders.length;i++){const name=norcetFolders[i];if(!names.has(name)){await a.saveTestCategory({course_id:'norcet12',name,description:'NORCET12_FOLDER',status:'Draft',sort_order:100+i});names.add(name)}}
 for(let i=0;i<norcetSubjects.length;i++){const name=subjectPrefix+norcetSubjects[i];if(!names.has(name)){await a.saveTestCategory({course_id:'norcet12',name,description:'NORCET12_SUBJECT',status:'Draft',sort_order:200+i});names.add(name)}}
 return await a.listTestCategories(true);
}
function selectedUploadCategoryId(){return selectedCourse()==='norcet12'?chosenCategoryId:$('uploadCategory').value}
const status=(message)=>{$('uploadStatus').textContent=message};
function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name.replace(/[\\/:*?"<>|]/g,'_');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function selectedCategory(){return categories.find(c=>c.id===selected)||null}
function drawOptions(){
 const course=selectedCourse();
 if(course==='norcet12'){
  $('otherCategoryWrap').hidden=true;
  $('norcetFolderBrowser').hidden=false;
  drawFolderBrowser();
  return;
 }
 $('norcetFolderBrowser').hidden=true;
 $('otherCategoryWrap').hidden=false;
 const active=categories.filter(x=>x.status!=='Archived'&&(x.course_id||'general')===course);
 const current=$('uploadCategory').value;
 $('uploadCategory').innerHTML=active.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('');
 if(active.some(x=>x.id===current))$('uploadCategory').value=current;
 else if(active.length)$('uploadCategory').selectedIndex=0;
}
function updateStats(){const tests=categories.flatMap(c=>c.tests||[]);if($('totalCategories'))$('totalCategories').textContent=categories.filter(c=>c.status!=='Archived').length;if($('totalTests'))$('totalTests').textContent=tests.length;if($('publishedTests'))$('publishedTests').textContent=tests.filter(t=>t.is_published).length;if($('questionTotal'))$('questionTotal').textContent=tests.reduce((n,t)=>n+(t.questions||[]).length,0)}
function draw(){
 updateStats();drawOptions();
 const q=$('searchCategory').value.toLowerCase(),filter=$('filterCategory').value;
 const list=categories.filter(c=>(c.name+' '+c.description+' '+(c.tests||[]).map(t=>t.title).join(' ')).toLowerCase().includes(q)&&(filter==='all'||c.status===filter));
 $('categoryList').innerHTML=list.map(c=>'<div class="category-row '+(c.id===selected?'active':'')+'" data-category="'+esc(c.id)+'"><div><b>'+esc(c.name)+'</b><small>'+esc(c.description||'')+' · '+(c.tests||[]).length+' tests</small></div><div class="row-actions"><span class="status">'+esc(c.status)+'</span><button class="secondary" data-action="rename" data-id="'+esc(c.id)+'">Rename</button><button class="secondary" data-action="up" data-id="'+esc(c.id)+'">↑</button><button class="secondary" data-action="down" data-id="'+esc(c.id)+'">↓</button><button class="secondary" data-action="publish-category" data-id="'+esc(c.id)+'">'+(c.status==='Published'?'Unpublish':'Publish')+'</button><button class="secondary" data-action="archive" data-id="'+esc(c.id)+'">'+(c.status==='Archived'?'Restore':'Archive')+'</button><button class="secondary" data-action="export-category" data-id="'+esc(c.id)+'">Export</button><button class="secondary" data-action="delete-category" data-id="'+esc(c.id)+'">Delete</button></div></div>').join('')||'<p class="empty">No categories match.</p>';
 $('categoryList').querySelectorAll('[data-category]').forEach(el=>el.onclick=e=>{if(e.target.closest('button'))return;selected=el.dataset.category;draw()});
 drawTests();
}
function drawTests(){
 const c=selectedCategory();
 $('testList').innerHTML=c?((c.tests||[]).length?c.tests.map((t,i)=>'<div class="test-row"><div><b>'+esc(t.title)+'</b><small>'+(t.questions||[]).length+' questions · '+(t.is_published?'Published':'Draft')+' · '+Math.round(((t.questions||[]).length)*0.9)+' min</small></div><div class="row-actions"><button class="secondary" data-test-action="preview" data-index="'+i+'">Preview</button><button class="secondary" data-test-action="move" data-index="'+i+'">Move</button><button class="secondary" data-test-action="duplicate" data-index="'+i+'">Duplicate</button><button class="secondary" data-test-action="publish" data-index="'+i+'">'+(t.is_published?'Unpublish':'Publish')+'</button><button class="secondary" data-test-action="export" data-index="'+i+'">Export JSON</button><button class="secondary" data-test-action="delete" data-index="'+i+'">Delete</button></div></div>').join(''):'<div class="empty">'+esc(c.name)+' mein abhi koi test nahi hai.</div>') :'';
}
function preview(html,name){const view=$('studentView'),frame=$('studentPreview');if(!view||!frame)throw new Error('Preview panel load nahi hua. Page refresh karke dobara try karein.');view.hidden=false;view.style.display='block';frame.srcdoc=html;$('previewTitle').textContent=name||'HTML test preview';view.scrollIntoView({behavior:'smooth',block:'start'});}
function updateImportButton(){$('uploadFiles').disabled=!files.length||!selectedUploadCategoryId()}function setFiles(list){files=[...list];scanned=[];$('fileList').innerHTML=files.length?files.map(f=>'<div class="file-row"><span>'+esc(f.name)+'</span><span class="status">'+Math.ceil(f.size/1024)+' KB</span></div>').join(''):'No files selected.';updateImportButton()}
function mapQuestions(data,fileName){
 const source=Array.isArray(data?.questions)?data.questions:[];
 if(!source.length)throw new Error('No MCQs were found in this HTML file.');
 if(source.length>500)throw new Error('This file contains '+source.length+' MCQs. One test can contain at most 500; split it into smaller HTML files.');
 const detect=parent.detectImportedSubject;
 return source.map((q,i)=>{
  const rawOptions=Array.isArray(q.options)?q.options:[];
  const options=rawOptions.map(o=>typeof o==='string'?o:String(o?.text||o?.label||o?.option||'').trim());
  let correct=-1;
  const flag=rawOptions.findIndex(o=>o&&(o.correct===true||o.isCorrect===true||String(o.correct).toLowerCase()==='true'||String(o.correct)==='1'));
  if(flag>=0)correct=flag;
  const raw=q.correct_index??q.correctIndex??q.correct;
  if(correct<0&&raw!==undefined&&raw!==null&&raw!==''&&Number.isInteger(Number(raw))&&Number(raw)>=0&&Number(raw)<=3)correct=Number(raw);
  if(correct<0&&/^[A-D]$/i.test(String(raw||'')))correct=String(raw).toUpperCase().charCodeAt(0)-65;
  const question=String(q.questionText||q.question||q.title||'').trim();
  const explanation=String(q.explanation||q.Rationals||q.rationale||q.solution||'').trim();
  if(!question)throw new Error('Question '+(i+1)+' has no question text.');
  if(options.length!==4||options.some(x=>!x.trim()))throw new Error('Question '+(i+1)+' must have exactly four non-empty options.');
  if(correct<0||correct>3)throw new Error('Question '+(i+1)+' has no recognised correct answer. Please review this file in the existing HTML importer before publishing.');
  const subjectInfo=typeof detect==='function'?detect(question,options,explanation):{subject:'Nursing Foundation',topic:'General'};
  return {question,options,correct,explanation,subject:subjectInfo.subject||'Nursing Foundation',topic:subjectInfo.topic||'General',source_file_name:fileName};
 });
}
let importerRequestNumber=0;
async function requestExistingImporter(file){
 if(typeof parent.unpackNnlHtml==='function')return await parent.unpackNnlHtml(file);
 return await new Promise((resolve,reject)=>{
  const requestId='html-import-'+(++importerRequestNumber)+'-'+Date.now();
  const timeout=setTimeout(()=>{window.removeEventListener('message',receive);reject(new Error('Main DHATRIPATH importer se response nahi mila. Admin Panel ko main app ke andar se open karein.'))},30000);
  function receive(event){
   if(event.source!==window.parent||event.origin!==location.origin||event.data?.type!=='dhatripath-import-result'||event.data.requestId!==requestId)return;
   clearTimeout(timeout);window.removeEventListener('message',receive);
   if(event.data.ok)resolve(event.data.data);else reject(new Error(event.data.error||'HTML importer failed'));
  }
  window.addEventListener('message',receive);
  window.parent.postMessage({type:'dhatripath-import-request',requestId,file},location.origin);
 });
}
async function scan(){
 if(!files.length){status('Pehle HTML files select karein.');return}
 scanned=[];$('validationResults').textContent='Existing DHATRIPATH importer se files check ho rahi hain...';
 for(const file of files){
  try{
   const html=await file.text(),data=await requestExistingImporter(file),questions=mapQuestions(data,file.name);
   const missingRationales=questions.filter(q=>!q.explanation).length;
   scanned.push({file,html,data,questions,error:'',missingRationales});
  }catch(error){
   scanned.push({file,html:await file.text(),data:null,questions:[],error:error.message||String(error),missingRationales:0});
  }
 }
 const passed=scanned.filter(x=>!x.error).length;
 $('validationCount').textContent=passed+' / '+scanned.length+' parsed';
 $('validationResults').innerHTML=scanned.map(x=>'<div class="file-row"><div><b>'+esc(x.file.name)+'</b><small>'+(x.error?esc(x.error):x.questions.length+' MCQs parsed · '+x.questions.filter(q=>q.correct>=0).length+' answer keys found · '+x.missingRationales+' rationales blank')+'</small></div><span class="status">'+(x.error?'Needs correction':x.missingRationales?'Review rationales':'Ready to import')+'</span></div>').join('');
 status(passed+' file(s) parsed. Correct answers were checked; please review the rationales and preview before importing.');
 updateImportButton();
}
async function refresh(){
 const a=api();if(!a)throw new Error('DHATRI_AUTH connection is unavailable.');
 await a.ready();if(!(await a.isAdmin()))throw new Error('Admin sign-in required. Sign in with the authorised DHATRIPATH admin account.');
 categories=selectedCourse()==='norcet12'?await ensureNorcetFolders(a):await a.listTestCategories(true);if(!categories.length)throw new Error('Category list empty. Refresh the module after checking Supabase connection.');
 if(!selected||!categories.some(c=>c.id===selected))selected=categories[0].id;
 draw();
}
async function categoryAction(action,id){
 const a=api(),c=categories.find(x=>x.id===id);if(!c)return;
 if(action==='rename'){const name=prompt('Category name',c.name);if(name?.trim())await a.saveTestCategory({...c,name:name.trim()})}
 if(action==='up'||action==='down'){const i=categories.findIndex(x=>x.id===id),j=i+(action==='up'?-1:1);if(j<0||j>=categories.length)return;const first=categories[i],second=categories[j];await a.saveTestCategory({...first,sort_order:second.sort_order});await a.saveTestCategory({...second,sort_order:first.sort_order})}
 if(action==='publish-category')await a.setTestCategoryStatus(id,c.status==='Published'?'Draft':'Published');
 if(action==='archive')await a.setTestCategoryStatus(id,c.status==='Archived'?'Draft':'Archived');
 if(action==='export-category')download(c.name+'.json',JSON.stringify(c,null,2),'application/json');
 if(action==='delete-category'){if(!confirm('Category delete hogi. Iske tests Test Series se delete nahi honge; sirf category links hatenge. Continue?'))return;await a.deleteTestCategory(id);selected=null}
 await refresh();
}
async function testAction(action,index){
 const a=api(),c=selectedCategory(),t=c?.tests?.[index];if(!c||!t)return;
 if(action==='preview'){const source=files.find(f=>f.name===t.source_file_name);if(source)preview(await source.text(),t.title);else if(t.questions?.length){const html='<main style="font:16px Arial;padding:20px;max-width:760px;margin:auto"><h2>'+esc(t.title)+'</h2>'+t.questions.map((q,i)=>'<section style="padding:14px 0;border-bottom:1px solid #ddd"><b>Q'+(i+1)+'. '+esc(q.question)+'</b><ol>'+q.options.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ol><p><b>Correct:</b> '+esc(q.options[q.correct]||'')+'</p><p>'+esc(q.explanation||'Rationale not provided')+'</p></section>').join('')+'</main>';preview(html,t.title)}return}
 if(action==='move'){const choices=categories.filter(x=>x.id!==c.id&&x.status!=='Archived');if(!choices.length){alert('Pehle doosri category banayein.');return}const answer=prompt('Move to category number:\
'+choices.map((x,i)=>(i+1)+'. '+x.name).join('\
'),'1'),dest=choices[Number(answer)-1];if(dest){await a.linkTestToCategory(dest.id,t.id,0);await a.unlinkTestFromCategory(c.id,t.id)}}
 if(action==='duplicate'){if(!confirm('Is test ki copy Draft status mein banayein?'))return;const before=await a.listAdminTests(true),ids=new Set(before.map(x=>x.id));await a.saveAdminTest({course_id:t.course_id,title:t.title+' (Copy)',subject:t.subject,questions:t.questions,is_published:false,is_daily_live:false});const rows=await a.listAdminTests(true),copy=rows.find(x=>!ids.has(x.id));if(!copy)throw new Error('Copy saved, but new test record could not be located.');await a.linkTestToCategory(c.id,copy.id,0)}
 if(action==='publish'){await a.setAdminTestPublished(t.id,!t.is_published)}
 if(action==='export')download(t.title+'.json',JSON.stringify(t,null,2),'application/json');
 if(action==='delete'){if(!confirm('Test permanently delete hoga aur student Test Series se bhi hat jayega. Continue?'))return;await a.deleteAdminTest(t.id)}
 await refresh();
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
 const tab=b.dataset.tab;
 $('bulk').hidden=tab!=='bulk';
 $('categoryPanel').hidden=tab!=='category';
 document.querySelectorAll('[data-tab]').forEach(x=>{
  const active=x===b;
  x.classList.toggle('active',active);
  x.setAttribute('aria-selected',active?'true':'false');
 });
 window.scrollTo({top:0,behavior:'smooth'});
});
$('uploadCourse').onchange=async()=>{try{folderLevel='root';chosenFolder='';chosenSubject='';chosenCategoryId='';const a=api();await refresh();drawOptions()}catch(err){status(err.message||String(err))}};
$('norcetFolderBrowser').onclick=e=>{
 const folder=e.target.closest('[data-folder]')?.dataset.folder;
 const subject=e.target.closest('[data-subject]')?.dataset.subject;
 if(e.target.closest('[data-folder-back]')){
  folderLevel=folderLevel==='subject'?'subjects':'root';chosenSubject='';chosenCategoryId='';drawFolderBrowser();return;
 }
 if(folder){
  chosenFolder=folder;chosenSubject='';chosenCategoryId='';
  folderLevel=folder==='Subject Tests'?'subjects':'folder';
  if(folderLevel==='folder')chosenCategoryId=categoryForFolder(folder)?.id||'';
  selected=chosenCategoryId||selected;drawFolderBrowser();updateImportButton();return;
 }
 if(subject){
  chosenSubject=subject;folderLevel='subject';chosenCategoryId=categoryForSubject(subject)?.id||'';
  selected=chosenCategoryId||selected;drawFolderBrowser();updateImportButton();return;
 }
};
$('uploadCategory').onchange=()=>{selected=$('uploadCategory').value;updateImportButton()};
$('htmlFiles').onchange=e=>setFiles(e.target.files);
$('previewFirst').onclick=async()=>{try{if(!files.length){status('Preview ke liye pehle HTML file select karein.');return}status('Opening preview: '+files[0].name);preview(await files[0].text(),files[0].name);status('Preview ready: '+files[0].name)}catch(error){status('Preview error: '+(error.message||String(error)));console.error('DHATRIPATH preview failed:',error)}};
$('uploadFiles').onclick=async()=>{
 const a=api(),categoryId=selectedUploadCategoryId(),category=categories.find(c=>c.id===categoryId),courseId=selectedCourse();
 if(!category||!files.length){status('Pehle course folder aur HTML files select karein.');return}
 if(courseId==='norcet12'&&category.course_id!=='norcet12'){status('Selected folder NORCET 12 course ka nahi hai.');return}
 if(courseId!=='norcet12'&&(category.course_id||'general')!==courseId){status('Selected category aur course match nahi karte.');return}
 const button=$('uploadFiles');button.disabled=true;
 let saved=0,skipped=0,bankSaved=0,bankFailed=0,currentFile='',failedFiles=[];
 const sameQuestions=(left,right)=>{
  if(!Array.isArray(left)||!Array.isArray(right)||left.length!==right.length)return false;
  return left.every((q,i)=>{const r=right[i]||{};return String(q.question||'').trim()===String(r.question||'').trim()&&JSON.stringify(q.options||[])===JSON.stringify(r.options||[])&&Number(q.correct??q.correct_index)===Number(r.correct??r.correct_index)&&String(q.explanation||q.rationale||'').trim()===String(r.explanation||r.rationale||'').trim()});
 };
 try{
  await a.ready();if(!(await a.isAdmin()))throw new Error('Admin access required.');
  status('Step 1/3: '+files.length+' HTML files aur MCQs check ho rahe hain...');
  const prepared=[];
  for(let n=0;n<files.length;n++){
   const file=files[n];currentFile=file.name;status('Checking '+(n+1)+'/'+files.length+': '+file.name);
   try{const data=await requestExistingImporter(file);prepared.push({file,questions:mapQuestions(data,file.name),title:file.name.replace(/\.html?$/i,'').replace(/[_-]+/g,' ').trim()||file.name})}
   catch(fileError){failedFiles.push({name:file.name,error:fileError.message||String(fileError)});console.warn('Skipping unsupported HTML file '+file.name,fileError)}
  }
  if(!prepared.length){const details=failedFiles.map(x=>x.name+': '+x.error).join(' | ');throw new Error('Koi bhi HTML file parse nahi hui. Har file ka asli error: '+details);}
  status('Step 2/3: '+prepared.length+' valid files; '+failedFiles.length+' unsupported files alag rakhi gayi hain. Existing tests aur duplicates check ho rahe hain...');
  const existing=await a.listAdminTests(true),courseKey=courseId==='general'?null:courseId,byTitle=new Map();
  for(const test of existing){if((test.course_id??null)!==courseKey)continue;const key=String(test.title||'').trim().toLowerCase();if(!byTitle.has(key))byTitle.set(key,[]);byTitle.get(key).push(test)}
  const ready=[],reused=[];
  for(const item of prepared){const key=item.title.toLowerCase(),matches=byTitle.get(key)||[],same=matches.find(test=>sameQuestions(item.questions,test.questions));if(same){skipped++;if(same.id)reused.push(same);continue}if(matches.length)throw new Error('Title conflict: "'+item.title+'" naam ka test pehle se hai lekin MCQs alag hain. Is file ka naam badal kar dobara upload karein. Abhi koi naya test save nahi hua.');ready.push(item);byTitle.set(key,[{title:item.title,questions:item.questions}])}
  if(!ready.length){await refresh();status('Koi naya test upload nahi hua. '+skipped+' test(s) pehle se same title aur MCQs ke saath maujood the; duplicate nahi banaye.');return}
  status('Step 3/3: '+ready.length+' naye tests upload ho rahe hain. Existing '+skipped+' duplicate tests skip hue.');
  await a.setTestCategoryStatus(categoryId,'Published');
  for(let i=0;i<reused.length;i++)await a.linkTestToCategory(categoryId,reused[i].id,i);
  for(let n=0;n<ready.length;n++){
   const item=ready[n];currentFile=item.file.name;let finalQuestions=item.questions;
   if(typeof parent.moveInlineTestImages==='function'){
    const imageProcessed=[],imageUrlCache=new Map();
    const processImageText=async(value)=>{let output=String(value||'');const matches=[...new Set(output.match(/data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+/g)||[])];for(const dataUri of matches){let hosted=imageUrlCache.get(dataUri);if(!hosted){hosted=await parent.moveInlineTestImages(dataUri);imageUrlCache.set(dataUri,hosted)}output=output.split(dataUri).join(hosted)}return output};
    for(let i=0;i<item.questions.length;i++){const q=item.questions[i];status('Uploading '+(n+1)+'/'+ready.length+': '+item.file.name+' · Images/MCQ '+(i+1)+'/'+item.questions.length);imageProcessed.push({question:await processImageText(q.question),options:await Promise.all(q.options.map(processImageText)),correct:q.correct,explanation:await processImageText(q.explanation),subject:q.subject,topic:q.topic,source_file_name:q.source_file_name})}
    finalQuestions=imageProcessed;
   }
   const counts={};finalQuestions.forEach(q=>counts[q.subject]=(counts[q.subject]||0)+1);
   const subject=Object.entries(counts).sort((x,y)=>y[1]-x[1])[0]?.[0]||'Nursing Foundation';
   status('Saving '+(n+1)+'/'+ready.length+': '+item.file.name);
   const record=await a.saveAdminTest({course_id:courseKey,title:item.title,subject,questions:finalQuestions.map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation})),is_published:true,is_daily_live:false,returnRecord:true});
   if(!record?.id)throw new Error('Test database se ID return nahi hui: '+item.file.name);
   saved++;
   await a.linkTestToCategory(categoryId,record.id,n);
   const bankRecords=finalQuestions.map(q=>({course_id:courseKey,subject:q.subject,topic:q.topic,question:q.question,options:q.options,correct_index:q.correct,rationale:q.explanation,difficulty:'moderate',target_categories:[category.name],source_file_name:item.file.name}));
   try{const result=await a.saveQuestionBankBatch(bankRecords);bankSaved+=Number(result.saved)||0}catch(bankError){bankFailed++;console.warn('Question Bank import warning for '+item.file.name+':',bankError.message||bankError)}
  }
  await refresh();$('library').scrollIntoView({behavior:'smooth'});
  status(saved+' naye test Published upload hue · '+skipped+' duplicate skip hue · Question Bank mein '+bankSaved+' naye MCQs add hue'+(bankFailed?' · '+bankFailed+' file(s) ke Question Bank MCQs save nahi hue; tests upload ho gaye.':' · Sabhi Question Bank batches save hue.')+(failedFiles.length?' · '+failedFiles.length+' file(s) format issue ki wajah se skip hui: '+failedFiles.map(x=>x.name+' ('+x.error+')').join(' | '):' · Sabhi selected files process hui.')+' Students ke liye available hain.');
 }catch(error){status('Upload ruk gaya. '+saved+' naye test save hue, '+skipped+' duplicate skip hue. Ruki hui file: '+(currentFile||'unknown')+'. Error: '+(error.message||String(error))+'. Dobara upload karne par same title + same MCQs wale tests skip honge.');console.error('DHATRIPATH HTML bulk upload failed:',error);await refresh().catch(()=>{})}
 finally{button.disabled=false}
};
$('newCategoryForm').onsubmit=async e=>{e.preventDefault();const a=api(),name=$('categoryName').value.trim();if(!name)return;try{const created=await a.saveTestCategory({name,description:$('categoryDesc').value.trim(),status:'Draft',sort_order:categories.length+1});selected=created.id;e.target.reset();await refresh();$('library').scrollIntoView({behavior:'smooth'})}catch(err){alert('Category save nahi hui: '+(err.message||String(err)))}};
$('searchCategory').oninput=draw;$('filterCategory').onchange=draw;
$('exportLibrary').onclick=()=>download('dhatripath-category-library.json',JSON.stringify(categories,null,2),'application/json');
$('previewMobile').onclick=()=>$('studentPreview').classList.add('mobile');$('previewDesktop').onclick=()=>$('studentPreview').classList.remove('mobile');
$('categoryList').onclick=async e=>{const b=e.target.closest('[data-action]');if(!b)return;e.stopPropagation();b.disabled=true;try{await categoryAction(b.dataset.action,b.dataset.id)}catch(err){alert(err.message||String(err))}finally{b.disabled=false}};
$('testList').onclick=async e=>{const b=e.target.closest('[data-test-action]');if(!b)return;b.disabled=true;try{await testAction(b.dataset.testAction,Number(b.dataset.index))}catch(err){alert(err.message||String(err))}finally{b.disabled=false}};
(async()=>{
 const a=api();if(!a){$('connectionState').textContent='CONNECTION MISSING';status('Main app ke saath connection nahi bana. DHATRIPATH refresh karein.');return}
 $('connectionState').textContent='CONNECTING TO SUPABASE';
 try{await a.ready();if(!(await a.isAdmin()))throw new Error('SIGN IN REQUIRED');await refresh();$('connectionState').textContent='SUPABASE CONNECTED · ADMIN';status('Connected. Categories aur tests Supabase database se load hue.')}
 catch(err){$('connectionState').textContent='SETUP REQUIRED';status(err.message||String(err));$('categoryList').innerHTML='<p class="empty">'+esc(err.message||String(err))+'</p>'}
})();

try{const reportHeight=()=>parent.postMessage({type:'dhatripath-category-resize',height:Math.max(document.body.scrollHeight,document.documentElement.scrollHeight)},location.origin);new ResizeObserver(reportHeight).observe(document.body);window.addEventListener('load',reportHeight);setTimeout(reportHeight,100);setTimeout(reportHeight,500)}catch(e){}
})();