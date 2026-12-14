/* DHATRIPATH email authentication and cloud test-history sync */
(function(){
 'use strict';
 const config=window.DHATRI_SUPABASE_CONFIG||{};
 const configured=!!(window.supabase&&config.url&&config.publishableKey&&config.publishableKey!=='PASTE_SUPABASE_PUBLISHABLE_KEY_HERE');
 const client=configured?window.supabase.createClient(config.url,config.publishableKey):null;
 let currentUser=null;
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
 function show(){
  ensureDialog();const wrap=document.getElementById('dhatriAuthBackdrop');wrap.hidden=false;
  const content=document.getElementById('authContent');const warning=document.getElementById('authConfigWarning');warning.hidden=configured;
  document.getElementById('authMessage').hidden=true;
  if(currentUser){
   document.getElementById('authTitle').textContent='Your student account';
   document.getElementById('authIntro').textContent='Your DHATRIPATH account is signed in.';
   content.innerHTML='<div class="auth-user-row"><span class="avatar">✓</span><div><b>'+safe(currentUser.email)+'</b><small>Signed in</small></div></div><button class="auth-logout" id="authLogout">Sign out</button>';
   document.getElementById('authLogout').onclick=async()=>{if(!client)return;const {error}=await client.auth.signOut();if(error)message(error.message,true);else{currentUser=null;updateProfile();show();message('You have signed out.',false)}};
  }else{
   document.getElementById('authTitle').textContent='Student sign in';
   document.getElementById('authIntro').textContent='Create an account or sign in with your email and password.';
   content.innerHTML='<label class="auth-field"><span>Email address</span><input id="authEmail" type="email" autocomplete="email" placeholder="you@example.com"></label><label class="auth-field"><span>Password (minimum 6 characters)</span><input id="authPassword" type="password" autocomplete="current-password" placeholder="Enter password"></label><div class="auth-actions"><button class="auth-primary" id="authSignIn">Sign in</button><button class="auth-secondary" id="authSignUp">Create account</button></div>';
   document.getElementById('authSignIn').onclick=()=>submit('signin');
   document.getElementById('authSignUp').onclick=()=>submit('signup');
  }
 }
 async function submit(mode){
  if(!configured){message('Supabase publishable key abhi add nahi hui hai. Dashboard se key copy karke supabase-config.js mein add karni hogi.',true);return}
  const email=document.getElementById('authEmail').value.trim();const password=document.getElementById('authPassword').value;
  if(!email||!password){message('Email aur password dono enter karein.',true);return}
  if(password.length<6){message('Password kam se kam 6 characters ka hona chahiye.',true);return}
  const buttons=document.querySelectorAll('#authContent button');buttons.forEach(b=>b.disabled=true);
  try{
   if(mode==='signup'){
    const {data,error}=await client.auth.signUp({email,password,options:{emailRedirectTo:redirectUrl}});
    if(error)throw error;
    if(data.session){currentUser=data.user;updateProfile();show();message('Account create ho gaya. Aap sign in hain.',false)}
    else message('Signup request successful. Email inbox mein confirmation link check karein, phir sign in karein.',false);
   }else{
    const {data,error}=await client.auth.signInWithPassword({email,password});
    if(error)throw error;
    currentUser=data.user;updateProfile();show();message('Successfully signed in.',false);
   }
  }catch(err){message(err.message||'Authentication failed. Please try again.',true)}
  finally{document.querySelectorAll('#authContent button').forEach(b=>b.disabled=false)}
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
 async function init(){
  ensureDialog();
  document.querySelector('.profile-chip')?.addEventListener('click',show);
  const studentSpace=document.querySelector('.sidebar-footer');
  if(studentSpace){studentSpace.setAttribute('role','button');studentSpace.setAttribute('tabindex','0');studentSpace.setAttribute('aria-label','Open student account');studentSpace.style.cursor='pointer';studentSpace.addEventListener('click',show);studentSpace.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}})}
  if(client){
   const {data}=await client.auth.getSession();currentUser=data.session?.user||null;updateProfile();
   window.DHATRI_REFRESH_DASHBOARD?.();
   client.auth.onAuthStateChange((_event,session)=>{currentUser=session?.user||null;updateProfile();window.DHATRI_REFRESH_DASHBOARD?.()});
  }else updateProfile();
 }
 window.DHATRI_AUTH={open:show,saveAttempt,getAttempts,getUser:()=>currentUser,isConfigured:()=>configured};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
