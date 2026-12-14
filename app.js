/* DHATRIPATH — simple page routing, practice and mock-test demo */
const menuButton=document.getElementById('menuButton');
const sidebar=document.getElementById('sidebar');
const moduleView=document.getElementById('moduleView');
const pageNames={home:'Dashboard',courses:'My courses',tests:'Test series',qbank:'Practice',notes:'Notes & resources',exams:'All exams',updates:'Exam updates',admin:'Admin panel'};
const subjects=['All subjects','Nursing Foundation','Medical-Surgical Nursing','Anatomy & Physiology','Community Health Nursing','Pharmacology'];
const practiceQs=[
{subject:'Nursing Foundation',topic:'Vital signs',q:'Which range is generally accepted as the normal resting pulse rate for a healthy adult?',a:['40–60 beats/min','60–100 beats/min','100–120 beats/min','120–140 beats/min'],correct:1,why:'A typical adult resting pulse rate is 60–100 beats per minute. Interpret readings with the person’s condition and clinical context.'},
{subject:'Nursing Foundation',topic:'Infection prevention',q:'Which action is most important for preventing the spread of infection during routine patient care?',a:['Hand hygiene','Keeping the room dark','Wearing shoe covers at all times','Opening windows only'],correct:0,why:'Hand hygiene at the recommended moments is a key measure for preventing healthcare-associated infections.'},
{subject:'Nursing Foundation',topic:'Patient positioning',q:'Which position is commonly used when administering an enema?',a:['Supine','Prone','Left lateral Sims’','High Fowler’s'],correct:2,why:'The left lateral Sims’ position is commonly used because it follows the natural direction of the rectum and sigmoid colon.'},
{subject:'Nursing Foundation',topic:'Vital signs',q:'Which instrument is used to measure blood pressure?',a:['Thermometer','Sphygmomanometer','Pulse oximeter','Glucometer'],correct:1,why:'A sphygmomanometer measures blood pressure. A stethoscope may be used with a manual device.'},
{subject:'Medical-Surgical Nursing',topic:'Cardiovascular system',q:'Which organ pumps blood through pulmonary and systemic circulation?',a:['Liver','Kidney','Heart','Pancreas'],correct:2,why:'The heart is the muscular pump that circulates blood through the lungs and the rest of the body.'},
{subject:'Medical-Surgical Nursing',topic:'Respiratory system',q:'Which device is commonly used to measure peripheral oxygen saturation?',a:['Pulse oximeter','Sphygmomanometer','Peak flow meter only','Otoscope'],correct:0,why:'A pulse oximeter estimates peripheral oxygen saturation (SpO₂) and pulse rate.'},
{subject:'Medical-Surgical Nursing',topic:'Diabetes care',q:'Which test reflects average blood glucose over approximately the previous 2–3 months?',a:['Random blood glucose','HbA1c','Urine ketones','One-hour post-meal glucose'],correct:1,why:'HbA1c reflects average glycaemia over roughly the previous 2–3 months, with interpretation based on clinical guidance.'},
{subject:'Medical-Surgical Nursing',topic:'Medication safety',q:'Before administering a medication, the nurse should first verify the patient using:',a:['Room number only','Bed colour','Approved patient identifiers','Visitor confirmation'],correct:2,why:'Use the required approved identifiers according to facility policy; a room or bed number is not an identifier.'},
{subject:'Anatomy & Physiology',topic:'Renal system',q:'What is the structural and functional unit of the kidney?',a:['Neuron','Nephron','Alveolus','Hepatocyte'],correct:1,why:'The nephron filters blood and contributes to urine formation.'},
{subject:'Anatomy & Physiology',topic:'Cardiovascular system',q:'Which chamber of the heart pumps oxygenated blood into the aorta?',a:['Right atrium','Right ventricle','Left atrium','Left ventricle'],correct:3,why:'The left ventricle pumps oxygenated blood into the aorta for systemic circulation.'},
{subject:'Anatomy & Physiology',topic:'Respiratory system',q:'Where does most gas exchange take place in the lungs?',a:['Trachea','Alveoli','Larynx','Main bronchi'],correct:1,why:'Alveoli are tiny air sacs surrounded by capillaries where oxygen and carbon dioxide are exchanged.'},
{subject:'Anatomy & Physiology',topic:'Nervous system',q:'Which part of the neuron usually receives incoming signals?',a:['Dendrites','Axon terminal','Myelin sheath','Node of Ranvier'],correct:0,why:'Dendrites receive signals from other neurons and conduct them toward the cell body.'},
{subject:'Community Health Nursing',topic:'Levels of prevention',q:'Which level of prevention aims to prevent disease before it occurs?',a:['Primary','Secondary','Tertiary','Palliative'],correct:0,why:'Primary prevention reduces the risk of disease before its onset, for example through immunisation and health promotion.'},
{subject:'Community Health Nursing',topic:'Immunisation',q:'BCG vaccine is primarily given to protect against severe forms of which disease in children?',a:['Polio','Tuberculosis','Measles','Tetanus'],correct:1,why:'BCG helps protect children against severe forms of tuberculosis, including TB meningitis and disseminated TB.'},
{subject:'Community Health Nursing',topic:'Health education',q:'Which approach is most appropriate when providing health education to a community?',a:['Use technical language only','Ignore local beliefs','Encourage participation and use clear local language','Provide information without checking understanding'],correct:2,why:'Participatory, culturally appropriate communication in clear language improves understanding and engagement.'}
,
{subject:'Nursing Foundation',topic:'Patient safety',q:'Before transferring a patient from bed to wheelchair, the nurse should:',a:['Lock the bed and wheelchair brakes','Raise the bed to its highest level','Ask the patient to stand alone','Remove the patient\'s footwear'],correct:0,why:'Locking the brakes helps prevent movement during transfer. Assess the patient and use appropriate assistance.'},
{subject:'Nursing Foundation',topic:'Infection prevention',q:'Used needles should be discarded into:',a:['A puncture-resistant sharps container','A regular waste bin','A paper bag','A bedside drawer'],correct:0,why:'Used needles belong in an approved puncture-resistant sharps container at the point of use.'},
{subject:'Nursing Foundation',topic:'Documentation',q:'Which is an appropriate principle of nursing documentation?',a:['Record care promptly and objectively','Document care before providing it','Use vague phrases','Erase errors completely'],correct:0,why:'Documentation should be timely, factual, legible and follow facility policy.'},
{subject:'Nursing Foundation',topic:'Patient positioning',q:'Which position may help a patient with breathing difficulty?',a:['High Fowler\'s','Trendelenburg','Flat supine','Lithotomy'],correct:0,why:'An upright position such as High Fowler\'s can improve chest expansion for many patients, if appropriate.'},
{subject:'Nursing Foundation',topic:'Nutrition',q:'Which nutrient is a major immediate source of energy?',a:['Carbohydrate','Vitamin C','Calcium','Water'],correct:0,why:'Carbohydrates are a major source of readily available energy.'},
{subject:'Medical-Surgical Nursing',topic:'Cardiovascular system',q:'Which symptom can be a warning sign of myocardial infarction?',a:['Chest pressure or discomfort','Itchy scalp','Ankle sprain','Ear pain'],correct:0,why:'Chest pressure or discomfort can indicate myocardial infarction. Seek urgent assessment, especially with breathlessness, sweating or nausea.'},
{subject:'Medical-Surgical Nursing',topic:'Respiratory system',q:'Which finding may indicate increased work of breathing?',a:['Use of accessory muscles','Warm hands only','Effortless regular breathing','Normal speech in full sentences'],correct:0,why:'Accessory muscle use can indicate respiratory distress and needs prompt assessment.'},
{subject:'Medical-Surgical Nursing',topic:'Diabetes care',q:'Which hormone lowers blood glucose by helping cells take up glucose?',a:['Insulin','Glucagon','Cortisol','Thyroxine'],correct:0,why:'Insulin promotes glucose uptake in many tissues and helps lower blood glucose.'},
{subject:'Medical-Surgical Nursing',topic:'Gastrointestinal system',q:'The primary function of the small intestine is:',a:['Digestion and nutrient absorption','Production of urine','Pumping blood','Air exchange'],correct:0,why:'Most digestion and nutrient absorption occur in the small intestine.'},
{subject:'Medical-Surgical Nursing',topic:'Neurology',q:'Sudden facial droop, arm weakness or speech difficulty may indicate:',a:['Stroke','Gastritis','Cataract','Otitis externa'],correct:0,why:'These are stroke warning signs. Activate emergency response immediately.'},
{subject:'Anatomy & Physiology',topic:'Cardiovascular system',q:'Which blood vessels carry blood away from the heart?',a:['Arteries','Veins','Lymphatic ducts','Venules only'],correct:0,why:'Arteries carry blood away from the heart; oxygen content varies, as in pulmonary arteries.'},
{subject:'Anatomy & Physiology',topic:'Respiratory system',q:'Which muscle is the main muscle of quiet inspiration?',a:['Diaphragm','Biceps brachii','Trapezius','Rectus abdominis'],correct:0,why:'Contraction of the diaphragm increases thoracic volume and supports quiet inspiration.'},
{subject:'Anatomy & Physiology',topic:'Nervous system',q:'Which brain structure is important for coordination and balance?',a:['Cerebellum','Hypothalamus','Frontal sinus','Pituitary'],correct:0,why:'The cerebellum helps coordinate movement, posture and balance.'},
{subject:'Anatomy & Physiology',topic:'Digestive system',q:'Which organ produces bile?',a:['Liver','Pancreas','Stomach','Spleen'],correct:0,why:'The liver produces bile, which is stored and concentrated in the gallbladder.'},
{subject:'Anatomy & Physiology',topic:'Endocrine system',q:'Which gland produces insulin?',a:['Pancreas','Thyroid','Adrenal cortex','Pituitary'],correct:0,why:'Beta cells in the pancreatic islets produce insulin.'},
{subject:'Community Health Nursing',topic:'Levels of prevention',q:'Screening an asymptomatic adult for hypertension is an example of:',a:['Secondary prevention','Primary prevention','Tertiary prevention','Palliative care'],correct:0,why:'Screening aims to detect disease or risk early and is a form of secondary prevention.'},
{subject:'Community Health Nursing',topic:'Immunisation',q:'Which route is commonly used for BCG vaccination?',a:['Intradermal','Intravenous','Oral','Intrathecal'],correct:0,why:'BCG is administered intradermally by trained personnel according to immunisation guidance.'},
{subject:'Community Health Nursing',topic:'Maternal health',q:'A key purpose of antenatal care is to:',a:['Monitor maternal and fetal wellbeing','Replace delivery care','Avoid all tests','Guarantee no complications'],correct:0,why:'Antenatal care monitors wellbeing, identifies risks early and supports timely referral.'},
{subject:'Community Health Nursing',topic:'Child health',q:'Exclusive breastfeeding is generally recommended for the first:',a:['6 months','2 months','9 months','18 months'],correct:0,why:'WHO recommends exclusive breastfeeding for the first six months.'},
{subject:'Community Health Nursing',topic:'Epidemiology',q:'Incidence refers to:',a:['New cases in a population over a specified period','All existing cases at one point','Number of hospital beds','Total deaths from all causes'],correct:0,why:'Incidence measures new cases arising in a population at risk during a specified period.'},
{subject:'Pharmacology',topic:'Medication routes',q:'Which route delivers a medication directly into a vein?',a:['Intravenous','Intramuscular','Subcutaneous','Intradermal'],correct:0,why:'The intravenous route delivers medication directly into the bloodstream through a vein.'},
{subject:'Pharmacology',topic:'Drug calculations',q:'An order is for 500 mg. Tablets contain 250 mg each. How many tablets make one dose?',a:['2','1','3','4'],correct:0,why:'500 mg divided by 250 mg per tablet equals 2 tablets. Verify calculations and the order.'},
{subject:'Pharmacology',topic:'Antibiotics',q:'Antibiotics are used to treat infections caused by:',a:['Bacteria','All viruses','Allergic reactions','Vitamin deficiency'],correct:0,why:'Antibiotics act against bacteria; they do not treat viral infections such as the common cold.'},
{subject:'Pharmacology',topic:'Medication safety',q:'Before administering a new medication, the nurse should check:',a:['Known allergies and the medication order','Favourite colour','Room temperature only','Visitor\'s opinion'],correct:0,why:'Check allergies, identity, medication, dose, route, time and relevant clinical parameters.'},
{subject:'Pharmacology',topic:'Medication orders',q:'The abbreviation PRN means:',a:['As needed','Every hour','Before meals only','Immediately in all cases'],correct:0,why:'PRN means as needed; verify indication, minimum interval and maximum daily dose.'},
{subject:"Nursing Foundation",topic:"Vital signs",q:"Which site is used to assess the apical pulse?",a:["Radial artery","Apex of the heart","Carotid artery","Dorsalis pedis"],correct:1,why:"The apical pulse is auscultated at the cardiac apex."},
{subject:"Nursing Foundation",topic:"Vital signs",q:"What is the usual unit for respiratory rate?",a:["Breaths per minute","mmHg","g/L","Degrees Celsius"],correct:0,why:"Respiratory rate is documented as breaths per minute."},
{subject:"Nursing Foundation",topic:"Patient safety",q:"What should be done first after finding a patient fallen?",a:["Assess for injury and responsiveness","Lift immediately","Leave the patient alone","Offer food"],correct:0,why:"Assess responsiveness and possible injury, call for help and follow the post-fall protocol."},
{subject:"Nursing Foundation",topic:"Infection prevention",q:"Which precautions apply to every patient?",a:["Standard precautions","Airborne only","Contact only","No precautions"],correct:0,why:"Standard precautions apply to all patients, with PPE selected by exposure risk."},
{subject:"Nursing Foundation",topic:"Infection prevention",q:"When should hands be washed with soap and water?",a:["When visibly soiled","Only before lunch","Only after gloves","Never"],correct:0,why:"Soap and water are preferred when hands are visibly dirty or soiled."},
{subject:"Nursing Foundation",topic:"Documentation",q:"A late entry should be:",a:["Clearly dated and timed when written","Backdated","Erased","Left unsigned"],correct:0,why:"Late entries must be clearly identified and dated and timed according to policy."},
{subject:"Nursing Foundation",topic:"Patient care",q:"Which surface helps reduce pressure injury risk?",a:["Pressure-redistributing mattress","Hard board","Hot water bottle","Tight bandage"],correct:0,why:"Pressure-redistributing surfaces help reduce sustained pressure."},
{subject:"Nursing Foundation",topic:"Nutrition",q:"Which vitamin is essential for normal blood clotting?",a:["Vitamin A","Vitamin C","Vitamin K","Vitamin D"],correct:2,why:"Vitamin K is needed to produce several clotting factors."},
{subject:"Nursing Foundation",topic:"Elimination",q:"A cleansing enema is administered by which route?",a:["Rectal","Intramuscular","Intradermal","Intravenous"],correct:0,why:"A cleansing enema is introduced into the rectum using the prescribed procedure."},
{subject:"Nursing Foundation",topic:"Patient positioning",q:"Which position may help a patient with breathing difficulty?",a:["High Fowler's","Trendelenburg","Flat prone","Lithotomy"],correct:0,why:"An upright position can improve chest expansion for many patients, if appropriate."},
{subject:"Medical-Surgical Nursing",topic:"Cardiovascular system",q:"Which electrolyte is vital for normal cardiac rhythm?",a:["Potassium","Iodine","Fluoride","Iron"],correct:0,why:"Potassium is essential for cardiac electrical activity."},
{subject:"Medical-Surgical Nursing",topic:"Cardiovascular system",q:"Which symptom may occur in left-sided heart failure?",a:["Breathlessness","Improved exercise tolerance","Ear discharge","Hair loss"],correct:0,why:"Pulmonary congestion in left-sided heart failure commonly causes breathlessness."},
{subject:"Medical-Surgical Nursing",topic:"Respiratory system",q:"Which breath sound is normally heard over peripheral lung fields?",a:["Vesicular","Bronchial everywhere","Stridor","Absent"],correct:0,why:"Vesicular breath sounds are normally heard over most peripheral lung fields."},
{subject:"Medical-Surgical Nursing",topic:"Respiratory system",q:"Cyanosis means:",a:["Bluish skin or mucosa","Yellow skin","Red rash","Skin dryness"],correct:0,why:"Cyanosis is a bluish discoloration that may indicate inadequate oxygenation."},
{subject:"Medical-Surgical Nursing",topic:"Diabetes care",q:"Which finding may suggest hypoglycaemia?",a:["Sweating and tremor","Hair growth","Ear pain","Joint stiffness"],correct:0,why:"Sweating, tremor, hunger and confusion can occur with low blood glucose."},
{subject:"Medical-Surgical Nursing",topic:"Diabetes care",q:"Diabetic nephropathy affects which organ?",a:["Kidney","Lung","Skin","Ear"],correct:0,why:"Diabetic nephropathy is kidney damage associated with diabetes."},
{subject:"Medical-Surgical Nursing",topic:"Gastrointestinal system",q:"Which organ stores bile?",a:["Gallbladder","Pancreas","Spleen","Appendix"],correct:0,why:"The gallbladder stores and concentrates bile made by the liver."},
{subject:"Medical-Surgical Nursing",topic:"Neurology",q:"Which tool assesses level of consciousness?",a:["Glasgow Coma Scale","BMI chart","Visual acuity chart","Peak flow meter"],correct:0,why:"The Glasgow Coma Scale assesses eye, verbal and motor responses."},
{subject:"Medical-Surgical Nursing",topic:"Renal system",q:"Which blood test helps assess kidney function?",a:["Serum creatinine","Amylase","Bilirubin only","Troponin only"],correct:0,why:"Serum creatinine is used with eGFR and clinical context to assess kidney function."},
{subject:"Medical-Surgical Nursing",topic:"Oncology",q:"Spread of cancer to distant sites is called:",a:["Metastasis","Hypertrophy","Atrophy","Remission"],correct:0,why:"Metastasis is the spread of malignant cells to distant sites."},
{subject:"Anatomy & Physiology",topic:"Cell biology",q:"Which organelle is known as the powerhouse of the cell?",a:["Mitochondrion","Ribosome","Lysosome","Golgi body"],correct:0,why:"Mitochondria generate much of the cell's ATP."},
{subject:"Anatomy & Physiology",topic:"Skeletal system",q:"How many bones are typically in an adult skeleton?",a:["206","201","212","220"],correct:0,why:"The typical adult skeleton contains 206 bones."},
{subject:"Anatomy & Physiology",topic:"Blood",q:"Which blood component transports most oxygen?",a:["Red blood cells","Platelets","Plasma only","Lymphocytes"],correct:0,why:"Haemoglobin in red blood cells transports oxygen."},
{subject:"Anatomy & Physiology",topic:"Endocrine system",q:"Which hormone is produced by the thyroid and regulates metabolism?",a:["Thyroxine","Insulin","Adrenaline","Melatonin"],correct:0,why:"Thyroxine (T4) is a thyroid hormone involved in metabolic regulation."},
{subject:"Anatomy & Physiology",topic:"Digestive system",q:"Which enzyme in saliva begins starch digestion?",a:["Amylase","Pepsin","Trypsin","Renin"],correct:0,why:"Salivary amylase starts starch digestion in the mouth."},
{subject:"Anatomy & Physiology",topic:"Nervous system",q:"Which brain structure helps regulate breathing and heart rate?",a:["Medulla oblongata","Cerebellum","Occipital lobe","Corpus callosum"],correct:0,why:"The medulla contains vital autonomic centres."},
{subject:"Anatomy & Physiology",topic:"Urinary system",q:"Which structure carries urine from kidney to bladder?",a:["Ureter","Urethra","Renal artery","Nephron"],correct:0,why:"Ureters transport urine from the kidneys to the bladder."},
{subject:"Anatomy & Physiology",topic:"Musculoskeletal system",q:"Which muscle type is generally under voluntary control?",a:["Skeletal","Cardiac","Smooth","All types"],correct:0,why:"Skeletal muscle is generally under voluntary control."},
{subject:"Anatomy & Physiology",topic:"Blood",q:"Which is the universal red-cell donor type in emergencies?",a:["O negative","AB positive","A positive","B negative"],correct:0,why:"O-negative red cells are commonly used as emergency universal donor red cells, subject to protocol."},
{subject:"Anatomy & Physiology",topic:"Respiratory system",q:"What is the main function of haemoglobin?",a:["Transport oxygen","Digest fats","Produce insulin","Filter urine"],correct:0,why:"Haemoglobin binds and transports oxygen."},
{subject:"Community Health Nursing",topic:"Epidemiology",q:"Prevalence measures:",a:["All existing cases in a population at a given time","Only new cases","Only deaths","Only births"],correct:0,why:"Prevalence describes existing cases in a population at a specified time or period."},
{subject:"Community Health Nursing",topic:"Epidemiology",q:"A disease constantly present in a region is described as:",a:["Endemic","Pandemic","Eradicated","Imported"],correct:0,why:"Endemic disease is consistently present at an expected baseline level in a region."},
{subject:"Community Health Nursing",topic:"Immunisation",q:"Which vaccines protect against polio in India's routine programme?",a:["OPV and IPV","BCG only","TT only","Rabies vaccine"],correct:0,why:"India's programme includes oral and inactivated polio vaccines according to schedule."},
{subject:"Community Health Nursing",topic:"Maternal health",q:"Colostrum is rich in:",a:["Protective antibodies","Caffeine","Starch","Added sugar"],correct:0,why:"Colostrum contains antibodies and immune factors that protect newborns."},
{subject:"Community Health Nursing",topic:"Child health",q:"Apgar scoring is routinely done at:",a:["1 and 5 minutes after birth","12 and 24 hours","One week","One month"],correct:0,why:"Apgar scoring is commonly performed at one and five minutes after birth."},
{subject:"Community Health Nursing",topic:"Environmental health",q:"Which method can make water safer by killing many pathogens?",a:["Boiling","Adding soil","Leaving uncovered","Adding sugar"],correct:0,why:"Adequate boiling inactivates many pathogens; safe storage is also important."},
{subject:"Community Health Nursing",topic:"Health education",q:"Which method checks patient understanding?",a:["Ask them to explain in their own words","Ask only if they heard","Give a longer leaflet","Avoid questions"],correct:0,why:"Teach-back checks understanding by asking the person to explain the information."},
{subject:"Community Health Nursing",topic:"Levels of prevention",q:"Rehabilitation after stroke is an example of:",a:["Tertiary prevention","Primary prevention","Primordial only","No prevention"],correct:0,why:"Tertiary prevention reduces disability and improves function after illness."},
{subject:"Community Health Nursing",topic:"Family health",q:"A home visit should be planned according to:",a:["Family needs and agreed objectives","Nurse convenience only","Same script for all","No preparation"],correct:0,why:"Home visits should have clear objectives based on assessed family needs."},
{subject:"Community Health Nursing",topic:"National health programmes",q:"The main purpose of ORS is to:",a:["Prevent and treat dehydration","Stop all vomiting","Treat pneumonia","Reduce fever directly"],correct:0,why:"ORS replaces water and electrolytes lost during diarrhoea."},
{subject:"Pharmacology",topic:"Medication safety",q:"STAT in a medication order means:",a:["Immediately","At bedtime","Twice weekly","After meals"],correct:0,why:"STAT indicates that the action is required immediately."},
{subject:"Pharmacology",topic:"Drug calculations",q:"A liquid has 100 mg in 5 mL. What volume contains 200 mg?",a:["10 mL","5 mL","2 mL","20 mL"],correct:0,why:"The concentration is 20 mg/mL, so 200 mg equals 10 mL."},
{subject:"Pharmacology",topic:"Drug administration",q:"A sublingual tablet is placed:",a:["Under the tongue","Into muscle","Into skin","Into rectum"],correct:0,why:"Sublingual medicines are placed under the tongue for mucosal absorption."},
{subject:"Pharmacology",topic:"Antibiotics",q:"Which practice helps reduce antimicrobial resistance?",a:["Use antibiotics only when indicated","Take leftover drugs","Share antibiotics","Change treatment independently"],correct:0,why:"Appropriate use of antibiotics helps reduce antimicrobial resistance."},
{subject:"Pharmacology",topic:"Adverse drug reactions",q:"An unintended harmful response to a medicine at normal doses is:",a:["Adverse drug reaction","Therapeutic effect","Placebo effect","Tolerance"],correct:0,why:"An adverse drug reaction is a harmful unintended response at normal doses."},
{subject:"Pharmacology",topic:"Medication safety",q:"What must be checked before giving a high-alert medicine?",a:["Patient, drug, dose, route and required checks","Favourite food","Bed number only","Visitor name"],correct:0,why:"High-alert medicines require careful verification and policy-required independent checks."},
{subject:"Pharmacology",topic:"Drug classes",q:"Paracetamol is commonly used as an:",a:["Analgesic and antipyretic","Antibiotic","Anticoagulant","Antifungal"],correct:0,why:"Paracetamol relieves pain and reduces fever."},
{subject:"Pharmacology",topic:"Drug calculations",q:"A dose is 1 g and tablets are 500 mg. How many tablets?",a:["2","1","3","4"],correct:0,why:"One gram is 1000 mg; 1000 divided by 500 equals two tablets."},
{subject:"Pharmacology",topic:"Medication routes",q:"IM stands for:",a:["Intramuscular","Intravenous","Intradermal","Inhalational"],correct:0,why:"IM means administration into a muscle."},
{subject:"Pharmacology",topic:"Medication safety",q:"Why should enteric-coated tablets generally not be crushed?",a:["It may damage coating and alter drug release","They contain no drug","They dissolve only in water","They are injectable"],correct:0,why:"Crushing may damage the protective coating or alter the intended release."},
{subject:"Nursing Foundation",topic:"Basic nursing procedures",q:"Before measuring blood pressure, the patient should:",a:["Rest with arm supported at heart level","Wear thick sleeve under cuff","Keep arm unsupported","Talk continuously"],correct:0,why:"Rest and correct arm position improve blood pressure measurement accuracy."},
{subject:"Nursing Foundation",topic:"Patient safety",q:"Which should not be the sole patient identifier?",a:["Bed or room number","Full name","Unique hospital ID","Approved identifier"],correct:0,why:"Bed and room numbers can change and must not be the sole identifier."},
{subject:"Nursing Foundation",topic:"First aid",q:"An adult is unresponsive and not breathing normally. What is the priority?",a:["Activate emergency response and begin CPR/AED steps","Offer water","Wait","Give food"],correct:0,why:"Activate emergency response, begin CPR and use an AED as soon as available, following training."},
{subject:"Nursing Foundation",topic:"Patient care",q:"Intake and output charting helps monitor:",a:["Fluid balance","Hearing","Vision","Sleep only"],correct:0,why:"Intake and output records help assess fluid balance."},
{subject:"Nursing Foundation",topic:"Infection prevention",q:"After removing disposable gloves, the nurse should:",a:["Perform hand hygiene","Reuse the gloves","Touch face","Store gloves"],correct:0,why:"Hand hygiene is required after glove removal."},
{subject:"Nursing Foundation",topic:"Patient communication",q:"Which is therapeutic communication?",a:["Tell me more about your concern","You should not feel that way","I know exactly","Stop thinking"],correct:0,why:"Open-ended and non-judgmental prompts encourage expression."},
{subject:"Nursing Foundation",topic:"Elimination",q:"Which urine observation should be documented?",a:["Amount and relevant appearance","Shoe size","Room colour","Visitor name"],correct:0,why:"Record measured output and relevant appearance or characteristics."},
{subject:"Medical-Surgical Nursing",topic:"Emergency care",q:"FAST helps identify warning signs of:",a:["Stroke","Kidney stones","Wound healing","Anaesthesia"],correct:0,why:"FAST stands for Face, Arm, Speech and Time."},
{subject:"Medical-Surgical Nursing",topic:"Wound care",q:"Which finding may suggest wound infection?",a:["Increasing redness, warmth or purulent drainage","Clean dry edges","Gradual closure","No new symptoms"],correct:0,why:"Increasing redness, warmth, pain or purulent drainage may indicate infection."},
{subject:"Medical-Surgical Nursing",topic:"Renal system",q:"Oliguria refers to:",a:["Reduced urine output","Excessive thirst only","Blood in sputum","Painful swallowing"],correct:0,why:"Oliguria means abnormally low urine output."}];
let testQs=[
{subject:'Nursing Foundation',q:'The most effective method to prevent the spread of infection in routine patient care is:',a:['Wearing shoe covers','Hand hygiene','Keeping windows closed','Using perfume'],correct:1,why:'Hand hygiene is a core measure for preventing healthcare-associated infection.'},
{subject:'Anatomy & Physiology',q:'The functional unit of the kidney is called:',a:['Neuron','Alveolus','Nephron','Hepatocyte'],correct:2,why:'The nephron is the structural and functional unit of the kidney.'},
{subject:'Medical-Surgical Nursing',q:'A normal adult resting pulse rate is generally:',a:['20–40/min','60–100/min','110–140/min','150–180/min'],correct:1,why:'A typical adult resting pulse range is 60–100 beats per minute.'},
{subject:'Community Health Nursing',q:'BCG vaccine is primarily used to protect against:',a:['Tuberculosis','Polio','Measles','Tetanus'],correct:0,why:'BCG vaccine protects against severe forms of tuberculosis in children.'},
{subject:'Nursing Foundation',q:'Which position is generally used for administering an enema?',a:['Sims’ left lateral','Supine','High Fowler’s','Prone'],correct:0,why:'The left lateral Sims’ position is commonly used for enema administration.'}
];
let pIndex=0,pAnswers=[],testAnswers=[],testMarked=[],testIndex=0,testSeconds=300,testClock=null,testStarted=false,testSubmitted=false,testTitle='Nursing Mock Test';
function setActive(key){document.getElementById('pageName').textContent=pageNames[key]||'Dashboard';document.querySelectorAll('[data-section]').forEach(el=>el.classList.toggle('active',el.dataset.section===key))}
function go(key){if(!pageNames[key])return;history.pushState(null,'','#'+key);render(key);window.scrollTo(0,0);sidebar?.classList.remove('open')}
function card(title,desc,href,tag='OPEN'){return '<a class="module-card" href="'+href+'"><span class="module-card-arrow">↗</span><span class="module-kicker">DHATRIPATH</span><b>'+title+'</b><p>'+desc+'</p><span class="module-link">'+tag+' →</span></a>'}
function shell(kicker,title,desc,body){moduleView.innerHTML='<div class="module-hero"><span class="module-kicker">'+kicker+'</span><h1>'+title+'</h1><p>'+desc+'</p></div>'+body}
function home(){
 const subjectProgress=getPracticeProgress();
 const progressRows=subjects.filter(x=>x!=='All subjects').map(subject=>{const item=subjectProgress[subject]||{attempts:0,correct:0};const pct=item.attempts?Math.round(item.correct/item.attempts*100):0;return '<div class="subject-progress-row"><div><b>'+escapeHistoryText(subject)+'</b><small>'+item.correct+' correct / '+item.attempts+' attempted</small></div><div class="subject-progress-track"><span style="width:'+pct+'%"></span></div><strong>'+pct+'%</strong></div>'}).join('');
 shell('YOUR LEARNING SPACE','Namaste, future nurse ✦','Apni preparation ko simple rakhein. Ek section chunein aur step-by-step aage badhein.','<section id="studentDashboardProgress" class="module-notice" style="margin-bottom:18px"><b>My learning progress</b><p>Account progress load ho raha hai...</p></section><section id="studentPerformanceAnalysis" class="module-notice" style="margin-bottom:18px"><b>Performance analysis</b><p>Practice data analyse ho raha hai...</p></section><section class="module-notice subject-progress-panel"><div class="subject-progress-heading"><div><b>Subject-wise practice progress</b><p>Practice answers ke basis par. Ye subject stats isi device par save hote hain.</p></div><a href="#qbank" class="text-button">Practise →</a></div>'+progressRows+'</section><div class="module-grid">'+card('Practice','Subject-wise MCQs aur explanations.','#qbank','START PRACTICE')+card('Test Series','Timer ke saath mock test dein aur result dekhein.','#tests','VIEW TESTS')+card('Exam Preparation','NORCET, ESIC, RRB, CHO aur state exams.','#exams','CHOOSE EXAM')+card('My Courses','Nursing subjects ko topic-wise padhein.','#courses','VIEW COURSES')+card('Notes & Resources','Revision notes aur study material.','#notes','OPEN LIBRARY')+card('Exam Updates','Recruitment aur exam notifications.','#updates','VIEW UPDATES')+'</div><div class="module-notice"><b>Start here</b><p>Naye hain? Pehle Practice karein. Mock test tab dein jab aap apni taiyari check karna chahein.</p></div>');
 loadStudentDashboardProgress();renderStudentPerformanceAnalysis()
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
function practice(){pIndex=0;pAnswers=[];practiceSessionAnswers={};practiceSubject='All subjects';practiceTopic='All topics';practicePool=practiceQs.slice();renderPractice()}
function renderPractice(){
const q=practicePool[pIndex];
const topicList=['All topics',...new Set(practiceQs.filter(x=>practiceSubject==='All subjects'||x.subject===practiceSubject).map(x=>x.topic))];
const body='<div class="practice-filters"><label>Subject<select id="practiceSubject">'+subjects.map(x=>'<option '+(x===practiceSubject?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label>Topic<select id="practiceTopic">'+topicList.map(x=>'<option '+(x===practiceTopic?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div>'+
'<div class="module-toolbar"><span>Question '+(pIndex+1)+' / '+practicePool.length+'</span><span>'+q.subject+' · '+q.topic+'</span></div>'+
'<section class="practice-question"><div class="test-progress"><span style="width:'+((pIndex+1)/practicePool.length*100)+'%"></span></div><h2>'+q.q+'</h2><div class="practice-options">'+q.a.map((v,i)=>'<button class="practice-option '+(pAnswers[pIndex]===i?'is-selected':'')+'" data-pick="'+i+'"><b>'+String.fromCharCode(65+i)+'</b>'+v+'</button>').join('')+'</div>'+
'<div id="practiceFeedback" class="practice-feedback" aria-live="polite">'+(pAnswers[pIndex]===undefined?'Select one answer to reveal the explanation.':(pAnswers[pIndex]===q.correct?'Correct! ':'Not quite. ')+q.why)+'</div>'+
'<div class="practice-actions"><button id="pPrev" class="outline-button" '+(pIndex===0?'disabled':'')+'>← Previous</button><span>Answered: '+pAnswers.filter(x=>x!==undefined).length+'/'+practicePool.length+'</span><button id="pSkip" class="skip-button">'+(pIndex===practicePool.length-1?'Skip & finish':'Skip →')+'</button><button id="pNext" class="primary-button">'+(pIndex===practicePool.length-1?'Finish':'Next →')+'</button></div></section>'+
'<div class="module-notice" style="margin-top:14px"><b>Learning mode</b><p>Answer select karte hi explanation dikhegi. Subject aur topic badalne par question set reset hoga.</p></div>';
shell('LEARN BY DOING','Practice Question Bank','Subject aur topic choose karke MCQs solve karein. Har answer ke saath explanation milegi.',body);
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
function tests(){if(testClock){clearInterval(testClock);testClock=null}testStarted=false;testSubmitted=false;const count=practiceQs.length;const subjectCards=subjects.filter(x=>x!=='All subjects').map(subject=>card(subject+' Test',subject+' ke questions se focused mock test.','#subject-test-'+encodeURIComponent(subject),'START SUBJECT TEST')).join('');const body='<div class="module-grid">'+card('20-Question Mock Test','Random 20 nursing questions.','#start-20','START TEST')+card('50-Question Mock Test','Random 50 nursing questions.','#start-50','START TEST')+card('100-Question Mock Test','Random 100 nursing questions.','#start-100','START TEST')+card('Full Question Bank Test','Attempt all '+count+' available questions.','#start-all','START FULL TEST')+'</div><h2 style="margin:22px 0 12px">Subject-wise Mock Tests</h2><div class="module-grid">'+subjectCards+'</div><section class="admin-list-card"><h2>Published Tests</h2><div id="publishedAdminTests">Loading...</div></section>'+testHistoryMarkup()+'<section id="cloudTestHistory" class="module-notice"><b>Cloud test history</b><p>Loading...</p></section>';shell('ASSESS YOUR PREPARATION','Test Series','20, 50 ya 100 MCQ ka mock test chunein, ya kisi ek subject ka focused test dein.',body);loadCloudTestHistory();loadPublishedAdminTests()}
async function loadPublishedAdminTests(){const el=document.getElementById('publishedAdminTests');if(!el)return;try{const rows=await window.DHATRI_AUTH.listAdminTests(false);if(!document.getElementById('publishedAdminTests'))return;el.innerHTML=rows.length?rows.map(t=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(t.title)+'</b><small>'+escapeHistoryText(t.subject)+' · '+t.questions.length+' questions · '+t.duration_minutes+' min</small></div><a class="primary-button" href="#custom-test-'+t.id+'">Start test →</a></article>').join(''):'<p>No published tests yet.</p>'}catch(e){el.textContent=e.message}}
async function startCustomTest(id){try{const rows=await window.DHATRI_AUTH.listAdminTests(false),r=rows.find(x=>x.id===id);if(!r){alert('Test unavailable');return}testQs=(r.questions||[]).map(q=>({subject:r.subject,q:q.question,a:q.options,correct:Number(q.correct),why:q.explanation||'Explanation not added.'}));if(!testQs.length||testQs.some(q=>!q.q||!Array.isArray(q.a)||q.a.length!==4||q.correct<0||q.correct>3)){alert('Test data incomplete');return}if(testClock)clearInterval(testClock);testTitle=r.title;testAnswers=Array(testQs.length).fill(null);testMarked=Array(testQs.length).fill(false);testIndex=0;testSeconds=Math.max(1,Number(r.duration_minutes)||20)*60;testStarted=true;testSubmitted=false;drawTest();testClock=setInterval(()=>{if(testSubmitted){clearInterval(testClock);return}testSeconds=Math.max(0,testSeconds-1);const el=document.getElementById('testTimer');if(el)el.textContent=formatTime(testSeconds);if(testSeconds===0){clearInterval(testClock);submitTest(true)}},1000)}catch(e){alert(e.message)}}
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
 const body='<div class="test-topline"><span><b>'+testTitle.toUpperCase()+'</b><small>Question '+(testIndex+1)+' of '+testQs.length+'</small></span><div class="test-timer-wrap"><small>TIME LEFT</small><b id="testTimer">'+formatTime(testSeconds)+'</b></div></div>'+
 '<div class="test-status-strip"><span>Answered <b>'+answered+'</b></span><span>Marked <b>'+marked+'</b></span><span>Remaining <b>'+(testQs.length-answered)+'</b></span></div>'+
 '<div class="test-layout"><section class="practice-question test-question-card"><div class="module-toolbar"><span>QUESTION '+String(testIndex+1).padStart(2,'0')+'</span><span>'+q.subject+'</span></div><div class="test-progress"><span style="width:'+((testIndex+1)/testQs.length*100)+'%"></span></div><h2>'+q.q+'</h2><div class="practice-options">'+q.a.map((v,i)=>'<button class="practice-option '+(testAnswers[testIndex]===i?'is-selected':'')+'" data-test-pick="'+i+'"><b>'+String.fromCharCode(65+i)+'</b>'+v+'</button>').join('')+'</div>'+
 '<div class="test-question-actions"><button id="markQuestion" class="outline-button '+(testMarked[testIndex]?'is-marked':'')+'">'+(testMarked[testIndex]?'★ Marked for Review':'☆ Mark for Review')+'</button><button id="clearAnswer" class="text-button" '+(testAnswers[testIndex]===null?'disabled':'')+'>Clear response</button></div>'+
 '<div class="practice-actions"><button id="testPrev" class="outline-button" '+(testIndex===0?'disabled':'')+'>← Previous</button><button id="testNext" class="primary-button">'+(testIndex===testQs.length-1?'Review & Submit':'Save & Next →')+'</button></div></section>'+
 '<aside class="test-palette"><div class="palette-title"><b>Question palette</b><small>'+answered+'/'+testQs.length+' answered</small></div><div class="test-legend"><span><i class="legend-answered"></i>Answered</span><span><i class="legend-marked"></i>Review</span><span><i class="legend-current"></i>Current</span><span><i class="legend-empty"></i>Not answered</span></div><div class="test-numbers">'+nav+'</div><div class="palette-summary"><span>Answered: <b>'+answered+'</b></span><span>For review: <b>'+marked+'</b></span></div><button id="submitTest" class="primary-button submit-test-button">Submit test →</button></aside></div>';
 shell('TIMED ASSESSMENT',testTitle,'Demo assessment · +1 correct · −⅓ incorrect · 0 unattempted',body);
 moduleView.querySelectorAll('[data-test-pick]').forEach(b=>b.onclick=()=>{testAnswers[testIndex]=Number(b.dataset.testPick);drawTest()});
 moduleView.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{testIndex=Number(b.dataset.q);drawTest()});
 document.getElementById('testPrev').onclick=()=>{if(testIndex>0){testIndex--;drawTest()}};
 document.getElementById('testNext').onclick=()=>{if(testIndex<testQs.length-1){testIndex++;drawTest()}else showSubmitReview()};
 document.getElementById('markQuestion').onclick=()=>{testMarked[testIndex]=!testMarked[testIndex];drawTest()};
 document.getElementById('clearAnswer').onclick=()=>{testAnswers[testIndex]=null;drawTest()};
 document.getElementById('submitTest').onclick=showSubmitReview
}
function showSubmitReview(){
 const answered=testAnswers.filter(v=>v!==null).length;
 const marked=testMarked.filter(Boolean).length;
 const unanswered=testQs.length-answered;
 const body='<div class="submit-review-card"><div class="submit-review-icon">✓</div><h2>Ready to submit?</h2><p>Apna attempt ek baar check kar lein. Submit karne ke baad answers change nahi honge.</p><div class="result-stats"><div><b>'+answered+'</b><small>Answered</small></div><div><b>'+unanswered+'</b><small>Unanswered</small></div><div><b>'+marked+'</b><small>Marked for review</small></div></div><div class="submit-review-actions"><button id="backToTest" class="outline-button">← Back to test</button><button id="confirmSubmit" class="primary-button">Confirm submit →</button></div></div>';
 shell('FINAL CHECK','Review your attempt','Aakhri baar apni response summary check karein.',body);
 document.getElementById('backToTest').onclick=()=>{drawTest()};
 document.getElementById('confirmSubmit').onclick=()=>submitTest(false)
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
 saveTestHistory({date:new Date().toISOString(),title:testTitle,total:testQs.length,score:Number(score.toFixed(2)),correct,wrong,skipped,accuracy});
 const rows=testQs.map((q,i)=>{
  const status=testAnswers[i]===null?'Not attempted':testAnswers[i]===q.correct?'Correct':'Incorrect';
  return '<article class="review-row '+(status==='Correct'?'review-correct':status==='Incorrect'?'review-wrong':'review-skipped')+'"><div class="review-row-top"><b>Q'+(i+1)+'. '+status+'</b>'+(testMarked[i]?'<span class="review-flag">★ Marked</span>':'')+'</div><p>'+q.q+'</p><p class="review-your-answer">Your answer: <strong>'+(testAnswers[i]===null?'Not attempted':String.fromCharCode(65+testAnswers[i])+'. '+q.a[testAnswers[i]])+'</strong></p><p class="review-correct-answer">Correct answer: <strong>'+String.fromCharCode(65+q.correct)+'. '+q.a[q.correct]+'</strong></p><small>'+q.why+'</small></article>'
 }).join('');
 shell('TEST COMPLETED',auto?'Time is up!':'Your test result',auto?'Time limit reached. Your test was submitted automatically.':'Your demo result is ready. Review every answer and explanation below.','<div class="result-summary-card"><div class="result-score"><small>YOUR SCORE</small><b>'+score.toFixed(2)+' <span>/ '+testQs.length+'</span></b><em>'+accuracy+'% accuracy</em></div><div class="result-stats"><div><b>'+correct+'</b><small>Correct</small></div><div><b>'+wrong+'</b><small>Incorrect</small></div><div><b>'+skipped+'</b><small>Skipped</small></div></div><div class="result-extra"><span>Attempted <b>'+attempted+'/'+testQs.length+'</b></span><span>Marked for review <b>'+testMarked.filter(Boolean).length+'</b></span><span>Marking <b>+1 / −⅓</b></span></div></div><section class="practice-question answer-review-section"><div class="answer-review-heading"><h2>Answer review</h2><span>'+testQs.length+' questions</span></div>'+rows+'<button id="retake" class="primary-button">Retake mock test →</button></section>');
 document.getElementById('retake').onclick=tests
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
function courseDetails(id,catalog){
 const course=catalog.find(item=>item.id===id);if(!course)return courses();
 const features=course.items.map((item,index)=>'<article class="course-feature-row"><span class="course-feature-number">'+String(index+1).padStart(2,'0')+'</span><div class="course-feature-copy"><b>'+item[0]+'</b><p>'+item[1]+'</p></div><a class="course-feature-link" href="#'+item[2]+'">Open →</a></article>').join('');
 shell(course.eyebrow,course.name,course.desc,'<button class="course-back-button" id="courseBack">← All courses</button><section class="course-detail-banner"><span class="course-detail-symbol">'+course.symbol+'</span><div><span class="module-kicker">WHAT IS INCLUDED</span><h2>'+course.name+'</h2><p>Is course ke andar ye learning sections include hain.</p></div></section><div class="course-feature-list">'+features+'</div><div class="module-notice"><b>Note</b><p>Actual PDFs, chapter content aur additional questions Admin Panel se publish hone ke baad yahan show honge.</p></div>');
 document.getElementById('courseBack').onclick=courses;
}
async async function notes(){
 try{
  const rows=await window.DHATRI_AUTH.listResources(false);
  const subjectOptions=['All subjects',...new Set(rows.map(r=>r.subject).filter(Boolean))];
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
 const allowed=await window.DHATRI_AUTH?.isAdmin?.();
 if(!window.DHATRI_AUTH?.getUser?.()){
  shell('ADMINISTRATION','Admin panel','Admin access ke liye pehle sign in karein.','<div class="module-notice"><b>Sign in required</b><p>Profile par tap karke authorised admin account se login karein.</p><button class="primary-button" id="adminLogin">Sign in →</button></div>');
  document.getElementById('adminLogin').onclick=()=>window.DHATRI_AUTH.open();return;
 }
 if(!allowed){shell('SECURE AREA','Admin access required','Is account ko Admin permission nahi di gayi hai.','<div class="module-notice"><b>Access restricted</b><p>Supabase ke admin_users table mein authorised user ID add karne ke baad hi Admin Panel khulega.</p></div>');return}
 const opts=subjects.filter(x=>x!=='All subjects').map(x=>'<option>'+escapeHistoryText(x)+'</option>').join('');
 let records=[];
 async function draw(){
  records=await window.DHATRI_AUTH.listResources(true);
  const rows=records.map(r=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(r.title)+'</b><small>'+escapeHistoryText(r.subject)+' · '+escapeHistoryText(r.topic)+' · '+(r.is_published?'Published':'Draft')+'</small></div><div class="admin-row-actions"><button class="outline-button" data-edit="'+r.id+'">Edit</button><button class="admin-delete" data-delete="'+r.id+'">Delete</button></div></article>').join('');
  const list=document.getElementById('adminResourceList');if(list)list.innerHTML=rows||'<p class="muted">Abhi koi resource nahi hai.</p>';
  list?.querySelectorAll('[data-edit]').forEach(btn=>btn.onclick=()=>{
   const r=records.find(x=>x.id===btn.dataset.edit);
   document.getElementById('resourceId').value=r.id;document.getElementById('resourceSubject').value=r.subject;
   document.getElementById('resourceTopic').value=r.topic;document.getElementById('resourceTitle').value=r.title;
   document.getElementById('resourceDescription').value=r.description||'';document.getElementById('resourcePublished').checked=!!r.is_published;
   document.getElementById('resourceFile').required=false;document.getElementById('resourceFormTitle').textContent='Edit study material';
   document.getElementById('resourceStatus').textContent='Existing PDF: '+(r.file_name||'attached');window.scrollTo(0,0)
  });
  list?.querySelectorAll('[data-delete]').forEach(btn=>btn.onclick=async()=>{
   if(!confirm('Is study material ko delete karein?'))return;
   try{await window.DHATRI_AUTH.deleteResource(btn.dataset.delete);await draw()}catch(e){alert(e.message)}
  });
 }
 const markup='<section class="admin-form-card"><div class="admin-form-heading"><div><span class="module-kicker">STUDY LIBRARY</span><h2 id="resourceFormTitle">Add study material</h2></div><span class="admin-secure">Admin only</span></div><form id="resourceForm" class="admin-resource-form"><input id="resourceId" type="hidden"><label>Subject<select id="resourceSubject" required>'+opts+'</select></label><label>Topic<input id="resourceTopic" required maxlength="100" placeholder="e.g. Vital signs"></label><label>Resource title<input id="resourceTitle" required maxlength="120" placeholder="e.g. Vital Signs - Quick Revision"></label><label>Description<textarea id="resourceDescription" rows="3" maxlength="500" placeholder="Short description for students"></textarea></label><label>PDF file (max 20 MB)<input id="resourceFile" type="file" accept="application/pdf" required></label><label class="admin-publish-check"><input id="resourcePublished" type="checkbox" checked> Publish for students</label><div id="resourceStatus" class="resource-status" role="status"></div><div class="admin-form-actions"><button type="submit" class="primary-button">Save resource →</button><button type="button" class="outline-button" id="resourceReset">Clear form</button></div></form></section><section class="admin-list-card"><div class="section-heading"><div><span class="module-kicker">CONTENT LIBRARY</span><h2>Uploaded resources</h2></div></div><div id="adminResourceList">Loading...</div></section>';
 shell('CONTENT MANAGEMENT','Admin panel','PDF notes upload karein aur students ke liye publish/manage karein.',markup);
 const testBuilder=document.createElement('section');testBuilder.className='admin-form-card';testBuilder.innerHTML='<span class="module-kicker">TEST BUILDER</span><h2>Create MCQ Test</h2><form id="adminTestForm" class="admin-resource-form"><label>Test title<input id="adminTestTitle" required placeholder="e.g. Nursing Foundation Test"></label><label>Subject<select id="adminTestSubject" required>'+opts+'</select></label><label>Duration (minutes)<input id="adminTestDuration" type="number" min="1" max="180" value="20" required></label><label>Question<input id="newQuestion" required placeholder="Type your question"></label><label>Option A<input id="newOption0" required></label><label>Option B<input id="newOption1" required></label><label>Option C<input id="newOption2" required></label><label>Option D<input id="newOption3" required></label><label>Correct answer<select id="newCorrect"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></label><label>Explanation<textarea id="newExplanation" rows="2" placeholder="Why is this answer correct?"></textarea></label><button type="button" id="addNewQuestion" class="outline-button">Add question to test</button><div id="newQuestionStatus" class="resource-status">0 questions added</div><div id="newQuestionList"></div><label class="admin-publish-check"><input id="adminTestPublished" type="checkbox" checked> Publish for students</label><div id="adminTestStatus" class="resource-status"></div><button class="primary-button" type="submit">Save test →</button></form><h2>Created tests</h2><div id="adminTestList">Loading...</div>';
 moduleView.appendChild(testBuilder);
 const tf=document.getElementById('adminTestForm'),pendingQuestions=[];
 const drawQuestionList=()=>{document.getElementById('newQuestionStatus').textContent=pendingQuestions.length+' questions added';document.getElementById('newQuestionList').innerHTML=pendingQuestions.map((q,i)=>'<div class="admin-resource-row"><b>Q'+(i+1)+'. '+escapeHistoryText(q.question)+'</b><button type="button" class="text-button" data-remove-new-question="'+i+'">Remove</button></div>').join('')};
 document.getElementById('addNewQuestion').onclick=()=>{const question=document.getElementById('newQuestion').value.trim(),options=[0,1,2,3].map(i=>document.getElementById('newOption'+i).value.trim());if(!question||options.some(v=>!v)){document.getElementById('adminTestStatus').textContent='Question aur chaaro options bharna zaroori hai.';return}if(pendingQuestions.length>=100){document.getElementById('adminTestStatus').textContent='Maximum 100 questions allowed.';return}pendingQuestions.push({question,options,correct:Number(document.getElementById('newCorrect').value),explanation:document.getElementById('newExplanation').value.trim()});['newQuestion','newOption0','newOption1','newOption2','newOption3','newExplanation'].forEach(id=>document.getElementById(id).value='');drawQuestionList();document.getElementById('adminTestStatus').textContent='Question add ho gaya.'};
 document.getElementById('newQuestionList').onclick=e=>{const btn=e.target.closest('[data-remove-new-question]');if(btn){pendingQuestions.splice(Number(btn.dataset.removeNewQuestion),1);drawQuestionList()}};
 tf.onsubmit=async e=>{e.preventDefault();const status=document.getElementById('adminTestStatus'),btn=tf.querySelector('[type=submit]');if(!pendingQuestions.length){status.textContent='Pehle kam se kam ek question add karein.';return}btn.disabled=true;try{await window.DHATRI_AUTH.saveAdminTest({title:document.getElementById('adminTestTitle').value.trim(),subject:document.getElementById('adminTestSubject').value,duration_minutes:Number(document.getElementById('adminTestDuration').value),questions:pendingQuestions.slice(),is_published:document.getElementById('adminTestPublished').checked});tf.reset();pendingQuestions.length=0;document.getElementById('adminTestDuration').value=20;drawQuestionList();status.textContent='Test saved successfully.';await drawAdminTests();refreshAdminInsights()}catch(err){status.textContent=err.message}finally{btn.disabled=false}};
 drawQuestionList();
 async function drawAdminTests(){const el=document.getElementById('adminTestList');try{const rows=await window.DHATRI_AUTH.listAdminTests(true);el.innerHTML=rows.length?rows.map(t=>'<article class="admin-resource-row"><div><b>'+escapeHistoryText(t.title)+'</b><small>'+escapeHistoryText(t.subject)+' · '+t.questions.length+' questions · '+t.duration_minutes+' min · '+(t.is_published?'Published':'Draft')+'</small></div><button class="admin-delete" data-delete-test="'+t.id+'">Delete</button></article>').join(''):'<p>No tests created yet.</p>'}catch(err){el.textContent=err.message}}
 document.getElementById('adminTestList').onclick=async e=>{const btn=e.target.closest('[data-delete-test]');if(!btn)return;if(!confirm('Delete this test?'))return;try{await window.DHATRI_AUTH.deleteAdminTest(btn.dataset.deleteTest);await drawAdminTests()}catch(err){alert(err.message)}};drawAdminTests();

 const pdfBuilder=document.createElement('section');pdfBuilder.className='admin-form-card';pdfBuilder.innerHTML='<span class="module-kicker">QUICK IMPORT</span><h2>PDF se poora MCQ Test banayein</h2><p class="muted">MCQ wali PDF upload karein. Questions aur A-D options extract honge. Answer key na mile to sahi jawab aap select kar sakte hain.</p><form id="pdfMcqForm" class="admin-resource-form"><label>Test title<input id="pdfTestTitle" required placeholder="e.g. Nursing Foundation Test"></label><label>Subject<select id="pdfTestSubject" required>'+opts+'</select></label><label>Duration (minutes)<input id="pdfTestDuration" type="number" min="1" max="180" value="20" required></label><label>MCQ PDF (max 20 MB)<input id="mcqPdfFile" type="file" accept="application/pdf" required></label><button type="button" class="outline-button" id="parseMcqPdf">PDF read karke questions nikalein</button><label>Kitne MCQ ka test banana hai?<select id="pdfTestSize" disabled><option value="20">20 MCQ</option><option value="50">50 MCQ</option><option value="100">100 MCQ</option><option value="all">PDF ke saare MCQ</option></select></label><div id="pdfImportStatus" class="resource-status" role="status"></div><div id="pdfQuestionReview"></div><label class="admin-publish-check"><input id="pdfTestPublished" type="checkbox" checked> Publish for students</label><div id="pdfTestStatus" class="resource-status"></div><button class="primary-button" type="submit">Save test →</button></form>';
 moduleView.appendChild(pdfBuilder);
 const adminInsights=document.createElement('section');adminInsights.className='module-notice';adminInsights.id='adminInsights';adminInsights.innerHTML='<b>Admin content analytics</b><p>Resources aur tests ka overview load ho raha hai...</p>';moduleView.appendChild(adminInsights);
 async function refreshAdminInsights(){const box=document.getElementById('adminInsights');if(!box)return;try{const [resources,tests,attempts]=await Promise.all([window.DHATRI_AUTH.listResources(true),window.DHATRI_AUTH.listAdminTests(true),window.DHATRI_AUTH.getAdminAttemptAnalytics()]);if(!document.getElementById('adminInsights'))return;const publishedResources=resources.filter(x=>x.is_published).length,publishedTests=tests.filter(x=>x.is_published).length,totalAttempts=attempts.reduce((n,x)=>n+Number(x.attempts||0),0),avg=totalAttempts?Math.round(attempts.reduce((n,x)=>n+Number(x.average_accuracy||0)*Number(x.attempts||0),0)/totalAttempts):0,board=attempts.slice(0,10).map((x,i)=>'<div class="history-row" style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><div><b>'+String(i+1)+'. '+escapeHistoryText(x.student_label)+'</b><small style="display:block;color:var(--muted)">'+Number(x.attempts)+' tests · '+Number(x.correct_answers)+' correct answers</small></div><div style="text-align:right"><b>'+Math.round(Number(x.average_accuracy)||0)+'%</b><small style="display:block;color:var(--muted)">Best '+Math.round(Number(x.best_accuracy)||0)+'%</small></div></div>').join('');box.innerHTML='<b>Admin content analytics</b><p>Published learning materials aur sabhi students ke cloud test results ka overview.</p><div class="test-intro-grid" style="margin-top:12px"><div class="test-info-card"><b>'+resources.length+'</b><small>Total PDF resources</small></div><div class="test-info-card"><b>'+publishedResources+'</b><small>Published PDFs</small></div><div class="test-info-card"><b>'+tests.length+'</b><small>Created tests</small></div><div class="test-info-card"><b>'+publishedTests+'</b><small>Published tests</small></div><div class="test-info-card"><b>'+attempts.length+'</b><small>Students attempted</small></div><div class="test-info-card"><b>'+totalAttempts+'</b><small>Total test attempts</small></div><div class="test-info-card"><b>'+avg+'%</b><small>Weighted average accuracy</small></div></div><h3 style="margin:18px 0 6px">Student leaderboard · Top 10</h3>'+(board||'<p>Abhi kisi student ka cloud test attempt nahi mila.</p>')+'<small style="color:var(--muted)">Leaderboard anonymous hai: student ke naam/email show nahi hote. Ranking average accuracy, phir attempts ke basis par hai.</small>'}catch(err){box.innerHTML='<b>Admin content analytics</b><p>'+escapeHistoryText(err.message||'Analytics load nahi ho paaya.')+'</p><small>Supabase mein secure analytics SQL function create karna zaroori hai.</small>'}}
 refreshAdminInsights();
 const pdfForm=document.getElementById('pdfMcqForm'),pdfQuestions=[];
 async function getPdfJs(){if(window.pdfjsLib)return window.pdfjsLib;await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('PDF reader load nahi hua. Internet check karein.'));document.head.appendChild(script)});if(!window.pdfjsLib)throw new Error('PDF reader start nahi hua.');window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';return window.pdfjsLib}
 async function getOcr(){if(window.Tesseract)return window.Tesseract;await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('OCR library load nahi hui. Internet check karein.'));document.head.appendChild(script)});return window.Tesseract}
 function extractPdfQuestions(raw){
  const lines=raw.replace(/\u00a0/g,' ').split(/\r?\n/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean),items=[];let q=null,optionIndex=-1;
  for(const line of lines){
   const qm=line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,3})\s*[.)\-:]\s*(.+)$/i);
   const om=line.match(/^\s*\(?([A-D])\)?\s*[.)\-:]\s*(.+)$/i);
   if(qm){q={number:+qm[1],question:qm[2],options:[],correct:-1,explanation:''};items.push(q);optionIndex=-1;continue}
   if(!q)continue;
   if(om){const letter='ABCD'.indexOf(om[1].toUpperCase());if(letter<4){q.options[letter]=om[2];optionIndex=letter}continue}
   const am=line.match(/(?:correct\s+answer|answer\s*key|answer|ans\.?)\s*[:.)\-]?\s*\(?([A-D])\)?\b/i);
   if(am){q.correct='ABCD'.indexOf(am[1].toUpperCase());continue}
   if(optionIndex>=0&&optionIndex<4)q.options[optionIndex]+=' '+line;else q.question+=' '+line;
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
   const raw=await readPdfText(file,status),found=extractPdfQuestions(raw);pdfQuestions.push(...found.slice(0,200));
   if(!pdfQuestions.length){status.textContent='Questions detect nahi hue. PDF mein numbered questions aur A-D options hone chahiye. OCR bhi har scan ko sahi read nahi kar pata; clearer PDF try karein.';return}
   const keyed=pdfQuestions.filter(q=>q.correct>=0).length;
   status.textContent=found.length+' MCQs mile ('+keyed+' answers answer-key se match hue). Sab answers verify karein.';
   document.getElementById('pdfQuestionReview').innerHTML=pdfQuestions.map((q,i)=>'<div class="admin-resource-row" style="display:block"><b>Q'+(i+1)+'. '+escapeHistoryText(q.question)+'</b><small>'+q.options.map((o,j)=>String.fromCharCode(65+j)+'. '+escapeHistoryText(o)).join(' · ')+'</small><label>Correct answer<select data-pdf-answer="'+i+'"><option value="-1" '+(q.correct<0?'selected':'')+'>Select answer</option><option value="0" '+(q.correct===0?'selected':'')+'>A</option><option value="1" '+(q.correct===1?'selected':'')+'>B</option><option value="2" '+(q.correct===2?'selected':'')+'>C</option><option value="3" '+(q.correct===3?'selected':'')+'>D</option></select></label></div>').join('');
   document.getElementById('pdfQuestionReview').querySelectorAll('[data-pdf-answer]').forEach(el=>el.onchange=()=>pdfQuestions[+el.dataset.pdfAnswer].correct=+el.value);
   document.getElementById('pdfTestTitle').value=document.getElementById('pdfTestTitle').value||file.name.replace(/\.pdf$/i,'');
   document.getElementById('pdfTestSize').innerHTML='<option value="20">20 MCQ</option><option value="50">50 MCQ</option><option value="100">100 MCQ</option><option value="all">PDF ke saare '+pdfQuestions.length+' MCQ</option>';
   document.getElementById('pdfTestSize').disabled=false;
  }catch(err){status.textContent='PDF read nahi hui: '+err.message}finally{btn.disabled=false}
 };
 pdfForm.onsubmit=async e=>{
  e.preventDefault();const status=document.getElementById('pdfTestStatus'),btn=pdfForm.querySelector('[type=submit]');
  if(!pdfQuestions.length){status.textContent='Pehle PDF read karein.';return}
  const choice=document.getElementById('pdfTestSize').value,limit=choice==='all'?pdfQuestions.length:Number(choice);
  if(pdfQuestions.length<limit){status.textContent='Is PDF mein sirf '+pdfQuestions.length+' MCQ mile. '+limit+' MCQ ka test nahi ban sakta; available count chunein.';return}
  const selected=pdfQuestions.slice(0,limit);
  if(selected.some(q=>q.correct<0)){status.textContent='Selected '+limit+' questions mein har correct answer set karein. Answer key na mile to manually select karein.';return}
  btn.disabled=true;try{
   await window.DHATRI_AUTH.saveAdminTest({title:document.getElementById('pdfTestTitle').value.trim(),subject:document.getElementById('pdfTestSubject').value,duration_minutes:+document.getElementById('pdfTestDuration').value,questions:selected.map(q=>({question:q.question,options:q.options,correct:q.correct,explanation:q.explanation||''})),is_published:document.getElementById('pdfTestPublished').checked});
   pdfForm.reset();pdfQuestions.length=0;document.getElementById('pdfQuestionReview').innerHTML='';document.getElementById('pdfImportStatus').textContent='';document.getElementById('pdfTestSize').disabled=true;document.getElementById('pdfTestDuration').value=20;status.textContent=limit+' MCQ ka test save ho gaya.';await drawAdminTests();refreshAdminInsights()
  }catch(err){status.textContent=err.message}finally{btn.disabled=false}
 };
 const form=document.getElementById('resourceForm'),status=document.getElementById('resourceStatus');
 document.getElementById('resourceReset').onclick=()=>{form.reset();document.getElementById('resourceId').value='';document.getElementById('resourceFile').required=true;document.getElementById('resourceFormTitle').textContent='Add study material';status.textContent=''};
 form.onsubmit=async e=>{
  e.preventDefault();const save=form.querySelector('[type=submit]');save.disabled=true;status.textContent='Saving...';
  try{
   const file=document.getElementById('resourceFile').files[0];let uploaded=null;
   if(file)uploaded=await window.DHATRI_AUTH.uploadResource(file);
   const id=document.getElementById('resourceId').value,old=records.find(x=>x.id===id);
   await window.DHATRI_AUTH.saveResource({id:id||undefined,subject:document.getElementById('resourceSubject').value,topic:document.getElementById('resourceTopic').value.trim(),title:document.getElementById('resourceTitle').value.trim(),description:document.getElementById('resourceDescription').value.trim(),file_url:uploaded?.url||old?.file_url,file_name:uploaded?.name||old?.file_name,is_published:document.getElementById('resourcePublished').checked});
   form.reset();document.getElementById('resourceId').value='';document.getElementById('resourceFile').required=true;document.getElementById('resourceFormTitle').textContent='Add study material';status.textContent='Resource successfully saved.';await draw();
  }catch(err){status.textContent=err.message}finally{save.disabled=false}
 };
 try{await draw()}catch(e){document.getElementById('adminResourceList').textContent=e.message}
}

function generic(key){const data={exams:['YOUR CAREER PATH','Exam Preparation','Apne target exam ke hisaab se preparation organise karein.',['AIIMS NORCET','ESIC Nursing Officer','RRB Nursing','State Staff Nurse','Community Health Officer (CHO)','GNM / ANM']],notes:['STUDY LIBRARY','Notes & Resources','Revision notes aur learning resources ke liye dedicated jagah.',['Quick revision notes','Clinical procedures','Important definitions','Previous year questions']],updates:['STAY INFORMED','Exam Updates','Official recruitment notices aur important dates yahan organise honge.',['Recruitment notifications','Admit cards & results','Syllabus & exam pattern']]}[key];shell(data[0],data[1],data[2],'<div class="module-grid">'+data[3].map(x=>card(x,'Learning content is being prepared and verified.','#qbank','PRACTICE')).join('')+'</div><div class="module-notice"><b>Content status</b><p>Is section ka structure taiyar hai. Verified study material aur official links agle phase mein add honge.</p></div>')}
function render(key){if(!pageNames[key])key='home';setActive(key);moduleView.hidden=false;document.querySelectorAll('.page-content > :not(#moduleView)').forEach(el=>el.hidden=true);if(key==='home')home();else if(key==='qbank')practice();else if(key==='tests')tests();else if(key==='courses')courses();else if(key==='notes')notes();else if(key==='admin')admin();else generic(key)}
function navigateFromHash(){render((location.hash||'#home').slice(1))}
document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;const key=link.getAttribute('href').slice(1);if(pageNames[key]){e.preventDefault();go(key)}else if(['start-20','start-50','start-100'].includes(key)){e.preventDefault();startTest(Number(key.split('-')[1]));window.scrollTo(0,0)}else if(key==='start-all'||key==='start-40'){e.preventDefault();startTest(9999);window.scrollTo(0,0)}else if(key==='start-norcet'){e.preventDefault();startTest(20);window.scrollTo(0,0)}else if(key.startsWith('subject-test-')){e.preventDefault();startTest(20,decodeURIComponent(key.slice(13)));window.scrollTo(0,0)}else if(key.startsWith('custom-test-')){e.preventDefault();startCustomTest(key.slice(12));window.scrollTo(0,0)}});
document.querySelectorAll('[data-section]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();go(el.dataset.section)}));
window.addEventListener('popstate',navigateFromHash);window.addEventListener('hashchange',navigateFromHash);
menuButton?.addEventListener('click',()=>sidebar.classList.toggle('open'));
document.addEventListener('click',e=>{if(window.innerWidth<=760&&sidebar?.classList.contains('open')&&!sidebar.contains(e.target)&&!menuButton?.contains(e.target))sidebar.classList.remove('open')});
const search=document.getElementById('globalSearch');search?.addEventListener('keydown',e=>{if(e.key==='Enter'){const q=search.value.toLowerCase();const target=q.includes('test')?'tests':q.includes('exam')?'exams':q.includes('note')?'notes':q.includes('course')?'courses':'qbank';go(target)}});
window.DHATRI_GO=go;
navigateFromHash();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
