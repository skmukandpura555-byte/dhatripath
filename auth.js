/* DHATRIPATH email authentication and cloud test-history sync */
(function(){
 'use strict';
 const config=window.DHATRI_SUPABASE_CONFIG||{};
 const configured=!!(window.supabase&&config.url&&config.publishableKey&&config.publishableKey!=='PASTE_SUPABASE_PUBLISHABLE_KEY_HERE');
 const client=configured?window.supabase.createClient(config.url,config.publishableKey):null;
 let currentUser=null;
 let authReadyResolve;
 const authReady=new Promise(resolve=>{authReadyResolve=resolve});
 const redirectUrl='https://skmukandpura555-byte.github.io/dhatripath/';
 const safe=(value)=>String(value||'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function ensureDialog(){
  if(document.getElementById('dhatriAuthBackdrop'))return;
  const wrap=document.createElement('div');wrap.id='dhatriAuthBackdrop';wrap.className='auth-backdrop';wrap.hidden=true;
  wrap.innerHTML='<section class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="authTitle"><button class="auth-close" id="authClose" aria-label="Close">×</button><div class="eyebrow">DHATRIPATH STUDENT ACCOUNT</div><h2 id="authTitle">Welcome back</h2><p id="authIntro">Sign in to save your learning progress across devices.</p><div id="authContent"></div><div id="authMessage" class="auth-message" role="status" hidden></div><div id="authConfigWarning" class="auth-config-warning" hidden>Connection setup pending: add the Supabase publishable key in supabase-config.js. Do not use a secret or service_role key.</div></section>';
  document.body.appendChild(wrap);
  wrap.addEventListener('click',e=>{if(e.target===wrap)close()});
  document.getElementById('authClose').onclick=close;
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 }
 function message(text,isError){const el=document.getElementById('authMessage');el.textContent=text;el.className='auth-message'+(isError?' error':'');el.hidden=false}
 function close(){const el=document.getElementById('dhatriAuthBackdrop');if(el)el.hidden=true}
 let authMode='link',pendingEmail='',pendingProfile={};
 function show(){
  ensureDialog();const wrap=document.getElementById('dhatriAuthBackdrop');wrap.hidden=false;
  const content=document.getElementById('authContent');const warning=document.getElementById('authConfigWarning');warning.hidden=configured;
  document.getElementById('authMessage').hidden=true;
  if(currentUser){
   document.getElementById('authTitle').textContent='Your student account';
   document.getElementById('authIntro').textContent='Your DHATRIPATH account is signed in.';
   const meta=currentUser.user_metadata||{};
   content.innerHTML='<div class="auth-user-row"><span class="avatar">✓</span><div><b>'+safe(meta.full_name||currentUser.email)+'</b><small>'+safe(currentUser.email)+'</small></div></div><div class="auth-profile-summary"><p><b>Date of birth:</b> '+safe(meta.dob||'Not added')+'</p><p><b>Mobile:</b> '+safe(meta.mobile||'Not added')+'</p><p><b>State:</b> '+safe(meta.state||'Not added')+'</p><p><b>Qualification:</b> '+safe(meta.qualification||'Not added')+'</p><p><b>Target exam:</b> '+safe(meta.target_exam||'Not added')+'</p></div><label class="auth-field" style="display:flex;gap:10px;align-items:flex-start"><input id="authWhatsappConsent" type="checkbox" style="width:auto;margin-top:4px" '+(meta.whatsapp_marketing_consent===true?'checked':'')+'><span>DHATRIPATH course offers aur study updates WhatsApp par receive karna chahta/chahti hoon. Main kabhi bhi permission band kar sakta/sakti hoon.</span></label><button class="auth-secondary" id="authSaveWhatsappConsent" type="button">Save WhatsApp preference</button><button class="auth-logout" id="authLogout">Sign out</button>';
   document.getElementById('authSaveWhatsappConsent').onclick=async()=>{try{const {data,error}=await client.auth.updateUser({data:{...(currentUser.user_metadata||{}),whatsapp_marketing_consent:document.getElementById('authWhatsappConsent').checked,whatsapp_consent_updated_at:new Date().toISOString()}});if(error)throw error;currentUser=data.user||currentUser;message('WhatsApp preference save ho gayi.',false)}catch(err){message(err.message||'Preference save nahi hui.',true)}};
   document.getElementById('authLogout').onclick=async()=>{if(!client)return;const {error}=await client.auth.signOut();if(error)message(error.message,true);else{currentUser=null;updateProfile();show();message('You have signed out.',false)}};
  }else{
   document.getElementById('authTitle').textContent='DHATRIPATH Login';
   document.getElementById('authIntro').textContent='Sign in with your registered email address and password.';
   content.innerHTML='<label class="auth-field"><span>Gmail / Email address</span><input id="authEmail" type="email" autocomplete="email" placeholder="you@gmail.com" required></label><label class="auth-field"><span>Password</span><input id="authPassword" type="password" autocomplete="current-password" placeholder="Enter your password" required></label><div class="auth-actions"><button class="auth-primary" id="authSignIn">Login</button></div><button class="auth-text-button" id="authForgotPassword" type="button">Forgot password? Purane account ka password set </button><button class="auth-text-button" id="authShowSignup" type="button">Naya account banayein / Register</button>';
   document.getElementById('authSignIn').onclick=()=>submit('signin');
   document.getElementById('authShowSignup').onclick=showSignupForm;
   document.getElementById('authForgotPassword').onclick=sendPasswordReset;
  }
 }
 async function sendPasswordReset(){
  if(!configured){message('Supabase connection setup is pending.',true);return}
  const email=document.getElementById('authEmail').value.trim();
  if(!email){message('Enter your registered email address first.',true);return}
  try{const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:redirectUrl});if(error)throw error;message('A password reset link has been sent to your email. Open it to set a new password.',false)}
  catch(err){message(err.message||'The password reset email could not be sent.',true)}
 }
 function showNewPasswordForm(){
  ensureDialog();const wrap=document.getElementById('dhatriAuthBackdrop');wrap.hidden=false;
  document.getElementById('authTitle').textContent='Set new password';
  document.getElementById('authIntro').textContent='Create a new password for your existing account.';
  document.getElementById('authContent').innerHTML='<label class="auth-field"><span>New password</span><input id="authNewPassword" type="password" autocomplete="new-password" placeholder="At least 6 characters"></label><label class="auth-field"><span>Confirm password</span><input id="authConfirmPassword" type="password" autocomplete="new-password" placeholder="Password dobara enter "></label><div class="auth-actions"><button class="auth-primary" id="authSaveNewPassword">Save password</button></div>';
  document.getElementById('authSaveNewPassword').onclick=async()=>{
   const password=document.getElementById('authNewPassword').value,confirm=document.getElementById('authConfirmPassword').value;
   if(password.length<6){message('Password must contain at least 6 characters.',true);return}
   if(password!==confirm){message('The passwords do not match.',true);return}
   const {error}=await client.auth.updateUser({password});if(error){message(error.message,true);return}
   message('Your password has been set. You can now sign in with your email and password.',false);setTimeout(()=>{close();show()},900);
  };
 }
 function showSignupForm(){
  const content=document.getElementById('authContent');
  document.getElementById('authTitle').textContent='Create student account';
  document.getElementById('authIntro').textContent='Details aur password se nayi ID banayein.';
  content.innerHTML='<div class="auth-profile-grid"><label class="auth-field"><span>Full name</span><input id="authFullName" type="text" autocomplete="name" placeholder="Enter your full name" required></label><label class="auth-field"><span>Date of birth (optional)</span><input id="authDob" type="date" autocomplete="bday"></label><label class="auth-field"><span>Mobile number (optional)</span><input id="authMobile" type="tel" autocomplete="tel" placeholder="10-digit mobile number"></label><label class="auth-field"><span>State (optional)</span><input id="authState" type="text" autocomplete="address-level1" placeholder="Your state"></label><label class="auth-field"><span>Nursing qualification (optional)</span><select id="authQualification"><option value="">Select qualification</option><option>ANM</option><option>GNM</option><option>B.Sc Nursing</option><option>Post Basic B.Sc Nursing</option><option>M.Sc Nursing</option><option>Other</option></select></label><label class="auth-field"><span>Target exam (optional)</span><select id="authTargetExam"><option value="">Select target exam</option><option>AIIMS NORCET</option><option>RRB Nursing</option><option>ESIC Nursing Officer</option><option>State Staff Nurse</option><option>CHO</option><option>Other</option></select></label></div><label class="auth-field"><span>Gmail / Email address</span><input id="authEmail" type="email" autocomplete="email" placeholder="you@gmail.com" required></label><label class="auth-field"><span>Create password</span><input id="authPassword" type="password" autocomplete="new-password" placeholder="At least 6 characters" required></label><label class="auth-field" style="display:flex;gap:10px;align-items:flex-start"><input id="authWhatsappConsent" type="checkbox" style="width:auto;margin-top:4px"><span>Optional: DHATRIPATH course offers aur study updates WhatsApp par bhej sakta hai. Main kabhi bhi permission band kar sakta/sakti hoon.</span></label><div class="auth-actions"><button class="auth-primary" id="authCreateAccount">Register</button></div><button class="auth-text-button" id="authBackLogin" type="button">Already have an account? Login</button>';
  document.getElementById('authCreateAccount').onclick=async()=>{
   pendingProfile={full_name:document.getElementById('authFullName').value.trim(),dob:document.getElementById('authDob').value,mobile:document.getElementById('authMobile').value.trim(),state:document.getElementById('authState').value.trim(),qualification:document.getElementById('authQualification').value,target_exam:document.getElementById('authTargetExam').value,whatsapp_marketing_consent:document.getElementById('authWhatsappConsent').checked,whatsapp_consent_updated_at:new Date().toISOString()};
   Object.keys(pendingProfile).forEach(k=>{if(!pendingProfile[k])delete pendingProfile[k]});
   await submit('signup');
  };
  document.getElementById('authBackLogin').onclick=show;
 }
 function showPasswordLogin(){
  const content=document.getElementById('authContent');
  content.innerHTML='<label class="auth-field"><span>Email address</span><input id="authEmail" type="email" autocomplete="email" placeholder="you@example.com"></label><label class="auth-field"><span>Password</span><input id="authPassword" type="password" autocomplete="current-password" placeholder="Enter existing password"></label><div class="auth-actions"><button class="auth-primary" id="authSignIn">Sign in</button><button class="auth-secondary" id="authBackOtp">Back to email sign-in link</button></div>';
  document.getElementById('authSignIn').onclick=()=>submit('signin');
  document.getElementById('authBackOtp').onclick=show;
 }
 async function sendEmailOtp(){
  if(!configured){message('Supabase connection setup is pending.',true);return}
  const email=document.getElementById('authEmail').value.trim();
  const full_name=document.getElementById('authFullName').value.trim();
  const mobile=document.getElementById('authMobile').value.trim();
  if(!email){message('Apna Gmail / Email address enter .',true);return}
  if(mobile&&!/^[0-9+() -]{7,15}$/.test(mobile)){message('Enter a valid mobile number.',true);return}
  pendingEmail=email;
  pendingProfile={full_name,dob:document.getElementById('authDob').value,mobile,state:document.getElementById('authState').value.trim(),qualification:document.getElementById('authQualification').value,target_exam:document.getElementById('authTargetExam').value};
  Object.keys(pendingProfile).forEach(k=>{if(!pendingProfile[k])delete pendingProfile[k]});
  const btn=document.getElementById('authSendOtp');btn.disabled=true;
  try{
   const {error}=await client.auth.signInWithOtp({email,options:{shouldCreateUser:true,data:pendingProfile,emailRedirectTo:redirectUrl}});
   if(error)throw error;
   btn.textContent='Resend Sign-in Link';message('The sign-in link has been sent. Open your email inbox and select the link. It can only be used once.',false);
  }catch(err){message(err.message||'The sign-in link could not be sent. Check your email settings.',true)}
  finally{btn.disabled=false}
 }
 async function verifyEmailOtp(){
  const token=document.getElementById('authOtpCode').value.trim();
  if(!pendingEmail||!/^\d{6}$/.test(token)){message('Enter the 6-digit OTP sent to your email.',true);return}
  const btn=document.getElementById('authVerifyOtp');btn.disabled=true;
  try{
   const {data,error}=await client.auth.verifyOtp({email:pendingEmail,token,type:'email'});
   if(error)throw error;
   currentUser=data.user;
   if(Object.keys(pendingProfile).length){
    const {data:updated,error:updateError}=await client.auth.updateUser({data:{...(currentUser.user_metadata||{}),...pendingProfile}});
    if(updateError)throw updateError;
    currentUser=updated.user||currentUser;
   }
   pendingEmail='';pendingProfile={};updateProfile();show();message('Login successful! Welcome to DHATRIPATH.',false);
  }catch(err){message(err.message||'OTP verification failed. Check the code and try again.',true)}
  finally{btn.disabled=false}
 }
 async function submit(mode){
  if(!configured){message('The Supabase publishable key has not been added. Copy it from your dashboard and add it to supabase-config.js.',true);return}
  const email=document.getElementById('authEmail').value.trim();const password=document.getElementById('authPassword').value;
  if(!email||!password){message('Enter both your email address and password.',true);return}
  if(password.length<6){message('Password must contain at least 6 characters.',true);return}
  const buttons=document.querySelectorAll('#authContent button');buttons.forEach(b=>b.disabled=true);
  try{
   if(mode==='signup'){
    const {data,error}=await client.auth.signUp({email,password,options:{emailRedirectTo:redirectUrl,data:pendingProfile}});
    if(error)throw error;
    if(data.session){currentUser=data.user;updateProfile();show();message('Your account has been created and you are signed in.',false)}
    else{
     show();
     message('Account request submitted. Confirm the verification link in your email inbox. Then use this login screen with the same email address and password.',false);
    }
   }else{
    const {data,error}=await client.auth.signInWithPassword({email,password});
    if(error){
     if(/invalid login credentials/i.test(error.message||'')){
      throw new Error('Incorrect email or password. If you previously created an account using OTP, select Forgot password to set a password for this email address.');
     }
     throw error;
    }
    currentUser=data.user;updateProfile();show();message('Successfully signed in.',false);
   }
  }catch(err){message(err.message||'Authentication failed. Please try again.',true)}
  finally{document.querySelectorAll('#authContent button').forEach(b=>b.disabled=false)}
 }
 async function updateStudentProfile(fields){
  if(!client||!currentUser)throw new Error('Sign in to update your profile.');
  const allowed=['full_name','dob','state','mobile','qualification','target_exam'];
  const profile={...(currentUser.user_metadata||{})};
  allowed.forEach(k=>{if(fields[k]!==undefined)profile[k]=String(fields[k]||'').trim()});
  if(!profile.full_name)throw new Error('Full name is required.');
  if(profile.mobile&&!/^[0-9+() -]{7,15}$/.test(profile.mobile))throw new Error('Enter a valid mobile number.');
  const {data,error}=await client.auth.updateUser({data:profile});if(error)throw error;currentUser=data.user||currentUser;updateProfile();return currentUser;
 }
 function updateProfile(){
  const chip=document.querySelector('.profile-chip');
  if(!chip)return;
  const label=currentUser?(currentUser.email||'Student'):'Student';
  chip.innerHTML='<span class="avatar">'+(currentUser?'✓':'S')+'</span><span><b>'+safe(label)+'</b><small>'+(currentUser?'Signed in':'Sign in / Create account')+'</small></span><span class="chevron">⌄</span>';
 }
 async function getAttempts(){
  if(!client||!currentUser)return [];
  const {data,error}=await client.from('test_attempts').select('id,test_title,total_questions,score,correct_count,wrong_count,skipped_count,accuracy,completed_at').eq('user_id',currentUser.id).order('completed_at',{ascending:false}).limit(50);
  if(error)throw error;
  return (data||[]).map(row=>({id:row.id,title:row.test_title,total:row.total_questions,score:row.score,correct:row.correct_count,wrong:row.wrong_count,skipped:row.skipped_count,accuracy:row.accuracy,date:row.completed_at}));
 }
 async function saveAttempt(record){
  if(!client||!currentUser)return false;
  const row={user_id:currentUser.id,test_title:record.title,total_questions:record.total,score:record.score,correct_count:record.correct,wrong_count:record.wrong,skipped_count:record.skipped,accuracy:record.accuracy,completed_at:record.date};
  const {error}=await client.from('test_attempts').insert(row);
  if(error){console.warn('DHATRIPATH cloud history sync failed:',error.message);return false}
  return true;
 }

 async function getAdminAttemptAnalytics(){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {data,error}=await client.rpc('get_admin_attempt_analytics');
  if(error)throw error;
  return data||[];
 }
 async function isAdmin(){
  if(!client||!currentUser)return false;
  const {data,error}=await client.from('admin_users').select('user_id').eq('user_id',currentUser.id).maybeSingle();
  if(error){console.warn('Admin role check:',error.message);return false}
  return !!data;
 }
 async function listResources(adminMode=false){
  if(!client)throw new Error('Supabase connection is not configured.');
  if(adminMode&&(!currentUser||!(await isAdmin())))throw new Error('Admin access required.');
  let query=client.from('study_resources').select('id,course_id,subject,topic,title,description,file_url,file_name,is_published,created_at').order('created_at',{ascending:false});
  if(!adminMode)query=query.eq('is_published',true);
  const {data,error}=await query;if(error)throw error;
  const adminUser=!!(currentUser&&await isAdmin());
  return await Promise.all((data||[]).map(async row=>{
   const raw=String(row.file_url||'');let path=raw;
   const marker='/object/public/study-resources/';
   if(raw.includes(marker))path=raw.split(marker).pop().split('?')[0];
   else if(raw.includes('/object/sign/study-resources/'))path=raw.split('/object/sign/study-resources/').pop().split('?')[0];
   let allowed=adminUser;
   if(!allowed&&currentUser&&row.course_id){try{allowed=await hasCourseAccess(row.course_id)}catch(e){allowed=false}}
   let signed=null;
   if(path&&allowed){const {data:signedData,error:signedError}=await client.storage.from('study-resources').createSignedUrl(path,3600);if(!signedError)signed=signedData?.signedUrl||null;}
   return {...row,file_url:signed||null,storage_path:path};
  }));
 }
 async function uploadResource(file){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!file||file.type!=='application/pdf')throw new Error('Upload PDF files only.');
  if(file.size>20*1024*1024)throw new Error('PDF file size must be under 20 MB.');
  const clean=file.name.replace(/[^a-zA-Z0-9._-]/g,'_'),path=currentUser.id+'/'+Date.now()+'-'+clean;
  const {data,error}=await client.storage.from('study-resources').upload(path,file,{contentType:'application/pdf',upsert:false});
  if(error)throw error;
  return {url:data.path,name:file.name};
 }
 async function saveResource(r){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const payload={course_id:r.course_id||'norcet12',subject:r.subject,topic:r.topic,title:r.title,description:r.description||'',file_url:r.storage_path||r.file_url||null,file_name:r.file_name||null,is_published:!!r.is_published,created_by:currentUser.id};
  const q=r.id?client.from('study_resources').update(payload).eq('id',r.id):client.from('study_resources').insert(payload);
  const {error}=await q;if(error)throw error;return true;
 }


 async function listQuestionBank(adminMode=false,filters={}){
  if(!client)throw new Error('Supabase connection is not configured.');
  if(adminMode&&(!currentUser||!(await isAdmin())))throw new Error('Admin access required.');
  let query=client.from('question_bank').select('id,question_code,course_id,subject,topic,question,options,correct_index,rationale,difficulty,target_categories,source_file_name,source_page,status,created_at,updated_at').order('created_at',{ascending:false}).limit(500);
  if(!adminMode)query=query.eq('status','approved');
  if(filters.status)query=query.eq('status',filters.status);
  if(filters.subject&&filters.subject!=='All subjects')query=query.eq('subject',filters.subject);
  if(filters.category)query=query.contains('target_categories',[filters.category]);
  const {data,error}=await query;if(error)throw error;return data||[];
 }
 async function listQuestionBankUploads(){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const all=[];let start=0;const pageSize=1000;
  while(true){const {data,error}=await client.from('question_bank').select('id,question_code,course_id,subject,topic,source_file_name,status,created_at,question,options,correct_index,rationale').order('created_at',{ascending:false}).range(start,start+pageSize-1);if(error)throw error;const rows=data||[];all.push(...rows);if(rows.length<pageSize)break;start+=pageSize;}
  return all;
 }
 async function saveQuestionBankBatch(records){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!Array.isArray(records)||!records.length)throw new Error('No MCQs were found to save.');
  const payload=records.slice(0,500).map(q=>({course_id:q.course_id||'norcet12',subject:String(q.subject||'Nursing Foundation'),topic:String(q.topic||'General'),question:String(q.question||'').trim(),options:q.options||[],correct_index:Number(q.correct_index),rationale:String(q.rationale||'').trim(),difficulty:q.difficulty||'moderate',target_categories:Array.isArray(q.target_categories)?q.target_categories:[],source_file_name:q.source_file_name||null,source_page:q.source_page||null,status:'approved',created_by:currentUser.id}));
  if(payload.some(q=>!q.question||q.options.length!==4||q.correct_index<0||q.correct_index>3))throw new Error('Each MCQ must include a question, four options and the correct answer.');
  const {data,error}=await client.from('question_bank').upsert(payload,{onConflict:'duplicate_fingerprint',ignoreDuplicates:true}).select('id,question_code');
  if(error)throw error;return {saved:(data||[]).length,duplicates:payload.length-(data||[]).length,items:data||[]};
 }
 async function reviewQuestionBankItem(id,status){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!['pending','approved','rejected'].includes(status))throw new Error('Invalid review status.');
  const {error}=await client.from('question_bank').update({status,updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;return true;
 }
 async function reviewQuestionBankItems(ids,status){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!['pending','approved','rejected'].includes(status))throw new Error('Invalid review status.');
  const clean=[...new Set((ids||[]).filter(Boolean))];if(!clean.length)throw new Error('Select MCQs first.');
  const {data,error}=await client.from('question_bank').update({status,updated_at:new Date().toISOString()}).in('id',clean).select('id');
  if(error)throw error;if((data||[]).length!==clean.length)throw new Error('Not all MCQs were updated. Check admin permissions and the RLS policy.');return {updated:data.length};
 }
 async function deleteQuestionBankItem(id){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {error}=await client.from('question_bank').delete().eq('id',id);if(error)throw error;return true;
 }

 async function listAdminTests(adminMode=false){
  if(!client)throw new Error('Supabase connection is not configured.');
  const adminUser=!!(currentUser&&await isAdmin());
  let query=client.from('admin_tests').select('id,course_id,title,subject,duration_minutes,questions,is_published,is_daily_live,daily_live_starts_at,created_at').order('created_at',{ascending:false});
  if(!adminMode)query=query.eq('is_published',true);
  else if(!adminUser)throw new Error('Admin access required.');
  const {data,error}=await query;if(error)throw error;
  const rows=(data||[]).map(row=>{const count=Array.isArray(row.questions)?row.questions.length:0;return {...row,subject:window.DHATRI_NORMALIZE_SUBJECT?window.DHATRI_NORMALIZE_SUBJECT(row.subject):row.subject,duration_minutes:count*0.9,duration_seconds:count*54}});
  if(adminMode||adminUser)return rows;
  const now=Date.now();
  const visibleRows=rows.filter(row=>!row.is_daily_live||!row.daily_live_starts_at||now>=new Date(row.daily_live_starts_at).getTime());
  const courseIds=[...new Set(visibleRows.map(row=>row.course_id).filter(Boolean))];
  const access=await Promise.all(courseIds.map(async id=>[id,await hasCourseAccess(id)]));
  const allowed=new Set(access.filter(item=>item[1]).map(item=>item[0]));
  return visibleRows.filter(row=>row.is_daily_live||!row.course_id||allowed.has(row.course_id));
 }
 async function listDailyLiveTest(){
  if(!client)throw new Error('Supabase connection is not configured.');
  const {data,error}=await client.from('admin_tests').select('id,course_id,title,subject,duration_minutes,questions,is_published,is_daily_live,daily_live_starts_at,created_at').eq('is_daily_live',true).eq('is_published',true).order('created_at',{ascending:false}).limit(1);
  if(error)throw error;
  const row=(data||[])[0];return row?{...row,subject:window.DHATRI_NORMALIZE_SUBJECT?window.DHATRI_NORMALIZE_SUBJECT(row.subject):row.subject,duration_minutes:(row.questions||[]).length*0.9,duration_seconds:(row.questions||[]).length*54}:null;
 }
 async function uploadTestMedia(file){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!file||!/^image\/(png|jpeg|webp|gif)$/.test(file.type))throw new Error('Unsupported test image format.');
  if(file.size>10*1024*1024)throw new Error('Test image must be smaller than 10 MB.');
  const ext=({ 'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif' })[file.type];
  const path=currentUser.id+'/'+Date.now()+'-'+Math.random().toString(36).slice(2)+'.'+ext;
  const {data,error}=await client.storage.from('test-media').upload(path,file,{contentType:file.type,upsert:false});
  if(error)throw error;
  const {data:publicData}=client.storage.from('test-media').getPublicUrl(data.path);
  return publicData.publicUrl;
 }
 async function importAdminTestPackage(record,bankRecords){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!Array.isArray(bankRecords)||!bankRecords.length)throw new Error('Question Bank records are missing.');
  const fixedRecord={...record,duration_minutes:Math.max(1,Math.round((record.questions||[]).length*0.9))};
   const {data,error}=await client.functions.invoke('admin-import-test',{body:{record:fixedRecord,bankRecords}});
  if(error){
   let message=error.message||'Secure test import failed.';
   try{const context=error.context;if(context&&typeof context.json==='function'){const body=await context.json();if(body?.error)message=body.error}}catch(e){}
   throw new Error(message);
  }
  if(!data?.success)throw new Error(data?.error||'Test import did not complete.');
  return data;
 }
 async function saveAdminTest(record){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const questions=Array.isArray(record.questions)?record.questions:[];
  if(!questions.length)throw new Error('A test must contain at least one MCQ.');
  if(questions.length>500)throw new Error('A test can contain a maximum of 500 MCQs. Use PDF Batch Test to create multiple tests.');
  const duration=Math.max(1,Math.round(questions.length*0.9));
  if(duration>600)throw new Error('Test duration cannot exceed 600 minutes.');
  const cleanQuestions=questions.map((q,i)=>{
   const options=Array.isArray(q.options)?q.options.map(v=>String(v??'').trim()):[];
   const correct=Number(q.correct??q.correct_index);
   if(!String(q.question||'').trim())throw new Error('MCQ '+(i+1)+' has a blank question.');
   if(options.length!==4||options.some(v=>!v))throw new Error('MCQ '+(i+1)+' Complete all four options.');
   if(!Number.isInteger(correct)||correct<0||correct>3)throw new Error('MCQ '+(i+1)+' Select the correct answer.');
   return {question:String(q.question).trim(),options,correct,explanation:String(q.explanation||q.rationale||'').trim()};
  });
  const subject=window.DHATRI_NORMALIZE_SUBJECT?window.DHATRI_NORMALIZE_SUBJECT(record.subject):record.subject;
  const payload={course_id:record.course_id||'norcet12',title:String(record.title||'').trim(),subject,duration_minutes:duration,questions:cleanQuestions,is_published:!!record.is_published,is_daily_live:!!record.is_daily_live,created_by:currentUser.id};
  if(!payload.title)throw new Error('Test title is required.');
  if(payload.is_daily_live){const {error:clearError}=await client.from('admin_tests').update({is_daily_live:false}).eq('is_daily_live',true);if(clearError)throw clearError;}if(record.returnRecord&&!record.id){const {data,error}=await client.from('admin_tests').insert(payload).select('id').single();if(error)throw error;return data;}const {error}=record.id?await client.from('admin_tests').update(payload).eq('id',record.id):await client.from('admin_tests').insert(payload);
  if(error)throw error;return true;
 }
 async function deleteAdminTest(id){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {data,error}=await client.from('admin_tests').delete().eq('id',id).select('id').maybeSingle();
  if(error)throw error;if(!data?.id)throw new Error('The database did not delete the test. Check admin permissions or the test ID.');return true;
 }

 async function setResourcePublished(id,published){if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');const {error}=await client.from('study_resources').update({is_published:!!published}).eq('id',id);if(error)throw error;return true}
 async function setAdminTestPublished(id,published){if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');const {data,error}=await client.from('admin_tests').update({is_published:!!published}).eq('id',id).select('id,is_published').maybeSingle();if(error)throw error;if(!data?.id)throw new Error('Database ne test ka status update nahi kiya. Admin permission ya test ID check .');return data.is_published}
 async function deleteResource(id){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {error}=await client.from('study_resources').delete().eq('id',id);if(error)throw error;return true;
 }
 async function listTestCategories(adminMode=false){
  if(!client)throw new Error('Supabase connection is not configured.');
  const adminUser=!!(currentUser&&await isAdmin());
  if(adminMode&&!adminUser)throw new Error('Admin access required.');
  let categoryQuery=client.from('test_categories').select('id,course_id,name,description,sort_order,status,created_at').order('sort_order',{ascending:true}).order('created_at',{ascending:true});
  if(!adminUser)categoryQuery=categoryQuery.eq('status','Published');
  const {data:categories,error:categoryError}=await categoryQuery;if(categoryError)throw categoryError;
  const ids=(categories||[]).map(c=>c.id);if(!ids.length)return [];
  const {data:links,error:linkError}=await client.from('test_category_items').select('id,category_id,admin_test_id,sort_order').in('category_id',ids).order('sort_order',{ascending:true});
  if(linkError)throw linkError;
  const testIds=[...new Set((links||[]).map(x=>x.admin_test_id))];
  let tests=[];
  if(testIds.length){
   let testQuery=client.from('admin_tests').select('id,course_id,title,subject,duration_minutes,questions,is_published,is_daily_live,daily_live_starts_at,created_at').in('id',testIds);
   if(!adminUser)testQuery=testQuery.eq('is_published',true);
   const {data,error}=await testQuery;if(error)throw error;tests=data||[];
  }
  const byId=new Map(tests.map(t=>[t.id,{...t,subject:window.DHATRI_NORMALIZE_SUBJECT?window.DHATRI_NORMALIZE_SUBJECT(t.subject):t.subject,duration_minutes:(t.questions||[]).length*0.9,duration_seconds:(t.questions||[]).length*54}]));
  return (categories||[]).map(c=>({...c,tests:(links||[]).filter(x=>x.category_id===c.id).map(x=>({...byId.get(x.admin_test_id),link_id:x.id,sort_order:x.sort_order})).filter(x=>x.id)}));
 }
 async function saveTestCategory(record){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const name=String(record.name||'').trim();if(!name)throw new Error('Category name is required.');
  const payload={course_id:record.course_id||null,name,description:String(record.description||'').trim(),sort_order:Number.isFinite(Number(record.sort_order))?Number(record.sort_order):0,status:['Draft','Published','Archived'].includes(record.status)?record.status:'Draft',updated_at:new Date().toISOString()};
  if(!record.id)payload.created_by=currentUser.id;
  const query=record.id?client.from('test_categories').update(payload).eq('id',record.id):client.from('test_categories').insert(payload);
  const {data,error}=await query.select('id,course_id,name,description,sort_order,status,created_at').single();
  if(error)throw error;return data;
 }
 async function setTestCategoryStatus(id,status){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!['Draft','Published','Archived'].includes(status))throw new Error('Invalid category status.');
  const {data,error}=await client.from('test_categories').update({status,updated_at:new Date().toISOString()}).eq('id',id).select('id,status').single();
  if(error)throw error;return data;
 }
 async function deleteTestCategory(id){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {error}=await client.from('test_categories').delete().eq('id',id);if(error)throw error;return true;
 }
 async function linkTestToCategory(categoryId,testId,sortOrder=0){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {data,error}=await client.from('test_category_items').upsert({category_id:categoryId,admin_test_id:testId,sort_order:Number(sortOrder)||0},{onConflict:'category_id,admin_test_id'}).select('id').single();
  if(error)throw error;return data;
 }
 async function unlinkTestFromCategory(categoryId,testId){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {error}=await client.from('test_category_items').delete().eq('category_id',categoryId).eq('admin_test_id',testId);if(error)throw error;return true;
 }
 let adminLinkRefresh=null;
 async function refreshAdminLink(){
  if(adminLinkRefresh)return adminLinkRefresh;
  adminLinkRefresh=(async()=>{
   const nav=document.querySelector('.side-nav');if(!nav)return;
   const allowed=await isAdmin();
   const links=[...document.querySelectorAll('#adminNavLink')];
   let link=links.shift()||null;
   links.forEach(item=>item.remove());
   if(allowed){
    if(!link){link=document.createElement('a');link.id='adminNavLink';link.className='nav-link';link.href='#admin';link.dataset.section='admin';link.innerHTML='<span class="nav-icon">⚙</span>Admin panel';nav.appendChild(link);}
   }else link?.remove();
  })();
  try{await adminLinkRefresh;}finally{adminLinkRefresh=null;}
 }
 async function init(){
  ensureDialog();
  document.querySelector('.profile-chip')?.addEventListener('click',show);
  const studentSpace=document.querySelector('.sidebar-footer');
  if(studentSpace){studentSpace.setAttribute('role','button');studentSpace.setAttribute('tabindex','0');studentSpace.setAttribute('aria-label','Open student account');studentSpace.style.cursor='pointer';studentSpace.addEventListener('click',show);studentSpace.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}})}
  if(client){
   const {data}=await client.auth.getSession();currentUser=data.session?.user||null;updateProfile();authReadyResolve(currentUser);window.dispatchEvent(new CustomEvent('dhatri-auth-change',{detail:{user:currentUser}}));
   window.DHATRI_REFRESH_DASHBOARD?.();refreshAdminLink();
   client.auth.onAuthStateChange((event,session)=>{currentUser=session?.user||null;updateProfile();window.dispatchEvent(new CustomEvent('dhatri-auth-change',{detail:{user:currentUser}}));window.DHATRI_REFRESH_DASHBOARD?.();refreshAdminLink();if(event==='PASSWORD_RECOVERY')showNewPasswordForm()});
  }else{updateProfile();authReadyResolve(null)}
 }

 async function listCourseProducts(adminMode=false){
  if(!client)throw new Error('Supabase connection is not configured.');
  let query=client.from('course_products').select('course_id,title,price,validity_days,upi_id,qr_image_url,is_active,updated_at,demo_enabled,demo_days,referral_discount_percent,offer_price,offer_starts_at,offer_ends_at').order('course_id');
  if(!adminMode)query=query.eq('is_active',true);
  const {data,error}=await query;if(error)throw error;return data||[];
 }
 async function saveCourseProduct(record){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const payload={course_id:record.course_id,title:record.title,price:Number(record.price),validity_days:Number(record.validity_days),upi_id:record.upi_id||'',qr_image_url:record.qr_image_url||'',is_active:!!record.is_active,demo_enabled:!!record.demo_enabled,demo_days:Number(record.demo_days||3),referral_discount_percent:Number(record.referral_discount_percent||0),offer_price:record.offer_price?Number(record.offer_price):null,offer_starts_at:record.offer_starts_at||null,offer_ends_at:record.offer_ends_at||null,updated_by:currentUser.id,updated_at:new Date().toISOString()};
  const {error}=await client.from('course_products').upsert(payload,{onConflict:'course_id'});if(error)throw error;return true;
 }
 async function createCourseOrder(record){
  if(!client||!currentUser)throw new Error('Sign in first to purchase a course.');
  const payload={user_id:currentUser.id,course_id:record.course_id,payer_name:String(record.payer_name||'').trim(),utr:String(record.utr||'').trim().toUpperCase(),coupon_code:String(record.coupon_code||'').trim().toUpperCase()||null,referral_code:String(record.referral_code||'').trim().toUpperCase()||null};
  if(!payload.payer_name||!payload.utr)throw new Error('Payer name and UTR/transaction ID are required.');
  const {data,error}=await client.from('course_orders').insert(payload).select('id,status,amount,created_at').single();if(error)throw error;return data;
 }
 async function listCourseOrders(adminMode=false){
  if(!client||!currentUser)throw new Error('Sign in required.');
  let query=client.from('course_orders').select('id,user_id,course_id,payer_name,utr,amount,base_amount,discount_amount,coupon_code,referral_code,status,created_at,reviewed_at,expires_at,refund_status,refund_note').order('created_at',{ascending:false});
  if(!adminMode)query=query.eq('user_id',currentUser.id);
  else if(!(await isAdmin()))throw new Error('Admin access required.');
  const {data,error}=await query;if(error)throw error;return data||[];
 }
 async function reviewCourseOrder(id,status){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!['approved','rejected'].includes(status))throw new Error('Invalid order status.');
  const {error}=await client.from('course_orders').update({status,reviewed_at:new Date().toISOString(),reviewed_by:currentUser.id}).eq('id',id);if(error)throw error;return true;
 }
 async function hasCourseAccess(courseId){
  if(!client||!currentUser)return false;
  const now=new Date().toISOString();
  const checks=[
   client.from('course_orders').select('id').eq('user_id',currentUser.id).eq('course_id',courseId).eq('status','approved').neq('refund_status','processed').gt('expires_at',now).limit(1)
  ];
  if(courseId==='norcet12')checks.push(client.from('norcet12_launch_free_claims').select('id').eq('user_id',currentUser.id).gt('expires_at',now).limit(1));
  else checks.push(client.from('course_demo_enrollments').select('id').eq('user_id',currentUser.id).eq('course_id',courseId).gt('expires_at',now).limit(1));
  const results=await Promise.all(checks);results.forEach(x=>{if(x.error)throw x.error});
  return results.some(x=>!!(x.data&&x.data.length));
 }
 async function claimNorcet12LaunchFree(){
  if(!client||!currentUser)throw new Error('Sign in first to claim the free offer.');
  const {data,error}=await client.rpc('dhatripath_claim_norcet12_launch_free');
  if(error)throw error;
  return data?.[0]||null;
 }
 async function getMyReferralCode(){if(!client||!currentUser)throw new Error('Sign in required.');const {data,error}=await client.rpc('dhatripath_my_referral_code');if(error)throw error;return data;}
 async function enrollDemo(courseId){if(!client||!currentUser)throw new Error('Sign in to access the free demo.');const {data,error}=await client.rpc('dhatripath_enroll_demo',{p_course_id:courseId});if(error)throw error;return data;}
 async function getCourseNotifications(){if(!client||!currentUser)return [];await client.rpc('dhatripath_generate_expiry_reminders');const {data,error}=await client.from('course_notifications').select('id,type,title,message,created_at,read_at,related_order_id').eq('user_id',currentUser.id).order('created_at',{ascending:false}).limit(30);if(error)throw error;return data||[];}
 async function markCourseNotificationRead(id){if(!client||!currentUser)throw new Error('Sign in required.');const {error}=await client.from('course_notifications').update({read_at:new Date().toISOString()}).eq('id',id).eq('user_id',currentUser.id);if(error)throw error;return true;}
 async function requestCourseRefund(orderId,note){if(!client||!currentUser)throw new Error('Sign in required.');const {error}=await client.rpc('dhatripath_request_refund',{p_order_id:orderId,p_note:String(note||'')});if(error)throw error;return true;}
 async function quoteCoursePurchase(courseId,couponCode,referralCode){if(!client||!currentUser)throw new Error('Sign in required.');const {data,error}=await client.rpc('dhatripath_quote_course_purchase',{p_course_id:courseId,p_coupon_code:String(couponCode||'').trim().toUpperCase()||null,p_referral_code:String(referralCode||'').trim().toUpperCase()||null});if(error)throw error;return data?.[0]||null;}
 async function saveCourseCoupon(record){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const code=String(record.code||'').trim().toUpperCase();if(!/^[A-Z0-9_-]{3,30}$/.test(code))throw new Error('Coupon code must contain 3–30 letters or numbers.');
  const payload={code,discount_type:record.discount_type,discount_value:Number(record.discount_value),course_id:record.course_id||null,max_redemptions:record.max_redemptions?Number(record.max_redemptions):null,starts_at:record.starts_at||null,ends_at:record.ends_at||null,is_active:!!record.is_active,created_by:currentUser.id};
  const {error}=await client.from('course_coupons').upsert(payload,{onConflict:'code'});if(error)throw error;return true;
 }
 async function listCourseCoupons(){if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');const {data,error}=await client.from('course_coupons').select('*').order('created_at',{ascending:false});if(error)throw error;return data||[];}
 async function setCourseCouponActive(code,active){if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');const {error}=await client.from('course_coupons').update({is_active:!!active}).eq('code',code);if(error)throw error;return true;}
 async function setCourseRefundStatus(orderId,status,note){if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');if(!['approved','rejected','processed'].includes(status))throw new Error('Invalid refund status.');const {error}=await client.from('course_orders').update({refund_status:status,refund_note:String(note||'').slice(0,500),refunded_at:status==='processed'?new Date().toISOString():null}).eq('id',orderId);if(error)throw error;return true;}

 async function listAdminStudents(){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {data,error}=await client.rpc('dhatripath_admin_student_directory');
  if(error)throw error;return data||[];
 }
 async function listStudentReminders(){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {data,error}=await client.from('dhatripath_student_reminders').select('student_id,reminder_date,status,note,updated_at').order('reminder_date',{ascending:true});
  if(error)throw error;return data||[];
 }
 async function saveStudentReminder(studentId,reminderDate,status,note){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  if(!studentId||!/^\d{4}-\d{2}-\d{2}$/.test(String(reminderDate||'')))throw new Error('Valid reminder date select .');
  if(!['pending','done'].includes(status))throw new Error('Invalid reminder status.');
  const payload={student_id:studentId,admin_user_id:currentUser.id,reminder_date:reminderDate,status,note:String(note||'').slice(0,250),updated_at:new Date().toISOString()};
  const {data,error}=await client.from('dhatripath_student_reminders').upsert(payload,{onConflict:'student_id'}).select('student_id,reminder_date,status,note,updated_at').single();
  if(error)throw error;return data;
 }
 async function getStudentLearningState(){
  if(!client||!currentUser)throw new Error('Sign in required.');
  const {data,error}=await client.from('student_learning_state').select('state,updated_at').eq('user_id',currentUser.id).maybeSingle();
  if(error)throw error;return data||null;
 }
 async function saveStudentLearningState(state){
  if(!client||!currentUser)throw new Error('Sign in required.');
  const safeState=state&&typeof state==='object'&&!Array.isArray(state)?state:{};
  const {data,error}=await client.from('student_learning_state').upsert({user_id:currentUser.id,state:safeState,updated_at:new Date().toISOString()},{onConflict:'user_id'}).select('updated_at').single();
  if(error)throw error;return data;
 }

 async function listSiteContent(adminMode=false){
  if(!client)throw new Error('Supabase connection is not configured.');
  if(adminMode&&(!currentUser||!(await isAdmin())))throw new Error('Admin access required.');
  let query=client.from('site_content').select('id,page,content_key,label,content_value,content_type,is_published,updated_at').order('page').order('label');
  if(!adminMode)query=query.eq('is_published',true);
  const {data,error}=await query;if(error)throw error;return data||[];
 }
 async function saveSiteContent(record){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const page=String(record.page||'');if(!['home','course','practice','classes','help'].includes(page))throw new Error('Select a valid page.');
  const key=String(record.content_key||'').trim().toLowerCase().replace(/[^a-z0-9_-]+/g,'-').replace(/^-|-$/g,'');
  const label=String(record.label||'').trim(),value=String(record.content_value||'');
  if(!key||!label||!value.trim())throw new Error('Key, label aur content fill karein.');
  const payload={page,content_key:key,label,content_value:value,content_type:record.content_type==='url'?'url':'text',is_published:record.is_published!==false,updated_by:currentUser.id,updated_at:new Date().toISOString()};
  const query=record.id?client.from('site_content').update(payload).eq('id',record.id):client.from('site_content').upsert(payload,{onConflict:'page,content_key'});const {data,error}=await query.select('id').single();
  if(error)throw error;return data;
 }
 async function deleteSiteContent(id){
  if(!client||!currentUser||!(await isAdmin()))throw new Error('Admin access required.');
  const {error}=await client.from('site_content').delete().eq('id',id);if(error)throw error;return true;
 }
 window.DHATRI_AUTH={listTestCategories,saveTestCategory,setTestCategoryStatus,deleteTestCategory,linkTestToCategory,unlinkTestFromCategory,listSiteContent,saveSiteContent,deleteSiteContent,ready:()=>authReady,open:show,updateProfile:updateStudentProfile,listQuestionBank,listQuestionBankUploads,saveQuestionBankBatch,reviewQuestionBankItem,reviewQuestionBankItems,deleteQuestionBankItem,saveAttempt,getAttempts,getUser:()=>currentUser,isAdmin,listResources,uploadResource,saveResource,deleteResource,setResourcePublished,setAdminTestPublished,isConfigured:()=>configured,getAdminAttemptAnalytics,listAdminTests,listDailyLiveTest,saveAdminTest,importAdminTestPackage,uploadTestMedia,deleteAdminTest,listCourseProducts,saveCourseProduct,createCourseOrder,listCourseOrders,reviewCourseOrder,hasCourseAccess,claimNorcet12LaunchFree,getMyReferralCode,enrollDemo,getCourseNotifications,markCourseNotificationRead,requestCourseRefund,quoteCoursePurchase,saveCourseCoupon,listCourseCoupons,setCourseCouponActive,setCourseRefundStatus,getStudentLearningState,saveStudentLearningState,listAdminStudents,listStudentReminders,saveStudentReminder};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
