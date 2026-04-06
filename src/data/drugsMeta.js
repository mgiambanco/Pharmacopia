// Metadata keyed by drug ID.
// pregnancyFDA: A=green, B=blue, C=yellow, D=orange, X=red, N=not rated
// sideEffects: top 4 for the pharmaceutical
// interactions: notable drug or food interactions

export const drugsMeta = {
  // ─── CARDIOVASCULAR ───────────────────────────────────────────────────────
  1:  { pregnancyFDA:"X", sideEffects:["Muscle pain (myopathy)","Liver enzyme elevation","Memory problems","New-onset diabetes"], interactions:["Grapefruit juice","Niacin (myopathy risk)","Gemfibrozil"] },
  2:  { pregnancyFDA:"X", sideEffects:["Myopathy","Rhabdomyolysis","Liver toxicity","Memory issues"], interactions:["Grapefruit","Cyclosporine","Niacin"] },
  3:  { pregnancyFDA:"X", sideEffects:["Muscle pain","Liver enzyme rise","Diabetes risk"], interactions:["Grapefruit juice","Amiodarone","Verapamil"] },
  4:  { pregnancyFDA:"C", sideEffects:["Fatigue","Cold extremities","Depression","Bradycardia"], interactions:["Verapamil (heart block)","Clonidine","NSAIDs"] },
  5:  { pregnancyFDA:"D", sideEffects:["Dry cough (up to 20%)","Elevated potassium","Angioedema","Dizziness"], interactions:["Potassium supplements","NSAIDs","Lithium"] },
  6:  { pregnancyFDA:"C", sideEffects:["Ankle swelling","Flushing","Headache","Reflex tachycardia"], interactions:["Grapefruit juice","Simvastatin (raises statin level)","CYP3A4 inhibitors"] },
  7:  { pregnancyFDA:"D", sideEffects:["Elevated potassium","Dizziness","Kidney impairment","Fatigue"], interactions:["Potassium-sparing diuretics","NSAIDs","Lithium"] },
  8:  { pregnancyFDA:"B", sideEffects:["Bleeding","Bruising","GI upset","Rare TTP"], interactions:["Omeprazole (reduces efficacy)","NSAIDs","St. John's Wort"] },
  9:  { pregnancyFDA:"C", sideEffects:["Dehydration","Low potassium","Hearing loss (high IV dose)","Elevated uric acid"], interactions:["Aminoglycoside antibiotics","Digoxin","Lithium"] },
  10: { pregnancyFDA:"X", sideEffects:["Bleeding","Skin necrosis","Hair loss","Drug interactions"], interactions:["Dozens of drugs affect INR","Vitamin K foods","Aspirin"] },
  11: { pregnancyFDA:"B", sideEffects:["Low potassium","Elevated blood glucose","Elevated uric acid","Photosensitivity"], interactions:["Lithium","NSAIDs","Digoxin"] },
  // ─── DIABETES ─────────────────────────────────────────────────────────────
  12: { pregnancyFDA:"B", sideEffects:["GI upset","Nausea","Diarrhea","Vitamin B12 depletion"], interactions:["Alcohol","Contrast dye (hold 48h)","Cimetidine"] },
  13: { pregnancyFDA:"C", sideEffects:["UTI","Yeast infections","DKA","Genital mycotic infection"], interactions:["Diuretics (dehydration)","Insulin (hypoglycemia)"] },
  14: { pregnancyFDA:"B", sideEffects:["Nasopharyngitis","Pancreatitis risk","Joint pain"], interactions:["Digoxin","Cyclosporine"] },
  15: { pregnancyFDA:"C", sideEffects:["Nausea","Vomiting","Pancreatitis risk","Thyroid C-cell tumors (animal data)"], interactions:["Insulin (hypoglycemia)","Oral medications (slowed absorption)"] },
  16: { pregnancyFDA:"C", sideEffects:["Hypoglycemia","Weight gain","GI upset","Skin reactions"], interactions:["Beta-blockers (mask hypoglycemia)","NSAIDs","Alcohol"] },
  // ─── ACID & GI ────────────────────────────────────────────────────────────
  17: { pregnancyFDA:"C", sideEffects:["Magnesium deficiency (long-term)","C. diff risk","Bone density loss (long-term)","Hyponatremia"], interactions:["Clopidogrel (reduces efficacy)","Methotrexate","Atazanavir"] },
  18: { pregnancyFDA:"C", sideEffects:["Headache","Diarrhea","Nausea","Magnesium deficiency"], interactions:["Clopidogrel","Atazanavir","Tacrolimus"] },
  19: { pregnancyFDA:"B", sideEffects:["Headache","Diarrhea","Magnesium depletion","Hypomagnesemia"], interactions:["Methotrexate","Warfarin","Atazanavir"] },
  20: { pregnancyFDA:"B", sideEffects:["Headache","Dizziness","Constipation","Diarrhea"], interactions:["Ketoconazole","Atazanavir","Tizanidine"] },
  21: { pregnancyFDA:"B", sideEffects:["Tardive dyskinesia (long-term)","Restlessness","Drowsiness","Diarrhea"], interactions:["Anticholinergics","CNS depressants","MAOIs"] },
  22: { pregnancyFDA:"C", sideEffects:["Diarrhea","Abdominal pain","Flatulence"], interactions:["Minimal drug interactions"] },
  23: { pregnancyFDA:"C", sideEffects:["Nausea","Diarrhea","Headache"], interactions:["Minimal"] },
  // ─── MENTAL HEALTH ────────────────────────────────────────────────────────
  24: { pregnancyFDA:"C", sideEffects:["Sexual dysfunction","Insomnia","GI upset","Weight changes"], interactions:["MAOIs (serotonin syndrome)","Tramadol","St. John's Wort","Linezolid"] },
  25: { pregnancyFDA:"C", sideEffects:["Insomnia","Nausea","Sexual dysfunction","Dry mouth"], interactions:["MAOIs","Tramadol","St. John's Wort","Pimozide"] },
  26: { pregnancyFDA:"C", sideEffects:["Insomnia","Anxiety","Sexual dysfunction","Nausea"], interactions:["MAOIs","Tamoxifen (reduces efficacy)","St. John's Wort"] },
  27: { pregnancyFDA:"C", sideEffects:["Nausea","Dizziness","Hypertension","Sweating"], interactions:["MAOIs","Tramadol","Linezolid"] },
  28: { pregnancyFDA:"C", sideEffects:["Nausea","Dry mouth","Constipation","Sweating"], interactions:["MAOIs","Tramadol","Thioridazine"] },
  29: { pregnancyFDA:"C", sideEffects:["Insomnia","Dry mouth","Headache","Seizure risk"], interactions:["MAOIs","Alcohol (seizure risk)","Tamoxifen"] },
  30: { pregnancyFDA:"D", sideEffects:["Dependency","Sedation","Memory impairment","Falls in elderly"], interactions:["Alcohol","Opioids","Antifungals (CYP3A4)","CNS depressants"] },
  31: { pregnancyFDA:"D", sideEffects:["Sedation","Dependency","Respiratory depression","Memory impairment"], interactions:["Alcohol","Opioids","CNS depressants","Kava"] },
  32: { pregnancyFDA:"D", sideEffects:["Sedation","Dependency","Cognitive impairment","Paradoxical excitation"], interactions:["Alcohol","CNS depressants","Opioids"] },
  33: { pregnancyFDA:"C", sideEffects:["Weight gain","Sedation","Metabolic syndrome","QT prolongation"], interactions:["CNS depressants","Antihypertensives","CYP3A4 inhibitors"] },
  // ─── PAIN & INFLAMMATION ──────────────────────────────────────────────────
  34: { pregnancyFDA:"D", sideEffects:["GI bleeding","Kidney damage","Cardiovascular risk","Hypertension"], interactions:["Warfarin (bleeding)","ACE inhibitors","Methotrexate","Lithium"] },
  35: { pregnancyFDA:"D", sideEffects:["GI bleeding","Kidney damage","Cardiovascular risk","Hypertension"], interactions:["Warfarin","ACE inhibitors","Lithium","Diuretics"] },
  36: { pregnancyFDA:"C", sideEffects:["Cardiovascular risk","GI upset","Kidney damage","Hypertension"], interactions:["Warfarin","ACE inhibitors","Lithium","Aspirin"] },
  37: { pregnancyFDA:"B", sideEffects:["Liver damage (overdose)","Nausea","Allergic reaction"], interactions:["Alcohol (liver damage)","Warfarin (high dose)","Isoniazid"] },
  38: { pregnancyFDA:"C", sideEffects:["Dizziness","Sedation","Ataxia","Weight gain"], interactions:["CNS depressants","Opioids","Alcohol","Antacids (reduce absorption)"] },
  39: { pregnancyFDA:"C", sideEffects:["Weight gain","Edema","Dizziness","Blurred vision"], interactions:["CNS depressants","Thiazolidinediones (edema)","Opioids"] },
  40: { pregnancyFDA:"C", sideEffects:["Dependency (lower than opioids)","Serotonin syndrome risk","Seizures","Nausea"], interactions:["MAOIs (lethal)","SSRIs (serotonin syndrome)","Carbamazepine"] },
  // ─── SLEEP ────────────────────────────────────────────────────────────────
  41: { pregnancyFDA:"C", sideEffects:["Sleepwalking/sleep-driving","Next-day sedation","Memory blackouts","Dependency"], interactions:["Alcohol (dangerous)","CNS depressants","CYP3A4 inhibitors"] },
  42: { pregnancyFDA:"C", sideEffects:["Unpleasant taste","Next-day drowsiness","Dependency","Headache"], interactions:["CNS depressants","CYP3A4 inhibitors","Alcohol"] },
  43: { pregnancyFDA:"C", sideEffects:["Amnesia","Rebound insomnia","Dizziness"], interactions:["CNS depressants","Alcohol","CYP3A4 inhibitors"] },
  // ─── ALLERGIES ────────────────────────────────────────────────────────────
  44: { pregnancyFDA:"B", sideEffects:["Drowsiness (mild)","Dry mouth","Headache","Fatigue"], interactions:["CNS depressants (potentiated)","Theophylline"] },
  45: { pregnancyFDA:"B", sideEffects:["Headache","Dry mouth","Fatigue"], interactions:["Ketoconazole","Erythromycin (slightly raises levels)"] },
  46: { pregnancyFDA:"C", sideEffects:["Headache","Nausea","Dizziness"], interactions:["Grapefruit juice (raises levels)","Antacids"] },
  47: { pregnancyFDA:"C", sideEffects:["Nasal dryness","Epistaxis","Headache","Adrenal suppression (high-dose)"], interactions:["Ritonavir (raises corticosteroid levels)","CYP3A4 inhibitors"] },
  48: { pregnancyFDA:"B", sideEffects:["Neuropsychiatric effects (depression, suicidal ideation)","Headache","GI upset"], interactions:["Phenobarbital","Rifampin","CYP3A4 inducers"] },
  // ─── THYROID ──────────────────────────────────────────────────────────────
  49: { pregnancyFDA:"A", sideEffects:["Palpitations (if over-dosed)","Anxiety","Weight loss","Osteoporosis (long-term excess)"], interactions:["Calcium/iron (reduce absorption)","Cholestyramine","Antacids","Soy"] },
  50: { pregnancyFDA:"D", sideEffects:["Agranulocytosis","Liver toxicity","Rash","GI upset"], interactions:["Warfarin (raises INR)","Digoxin","Beta-blockers"] },
  // ─── PULMONARY ────────────────────────────────────────────────────────────
  51: { pregnancyFDA:"C", sideEffects:["Tremor","Tachycardia","Hypokalemia","Headache"], interactions:["Beta-blockers (antagonism)","Digoxin (hypokalemia)","MAOIs"] },
  52: { pregnancyFDA:"C", sideEffects:["Dry mouth","Constipation","Urinary retention","Blurred vision"], interactions:["Other anticholinergics (additive)","Bladder medications"] },
  53: { pregnancyFDA:"C", sideEffects:["Oral candidiasis","Adrenal suppression","Osteoporosis (long-term)","Cataracts"], interactions:["Ritonavir (raises corticosteroid)","CYP3A4 inhibitors"] },
  // ─── ADHD ─────────────────────────────────────────────────────────────────
  54: { pregnancyFDA:"C", sideEffects:["Decreased appetite","Insomnia","Elevated BP","Growth suppression in children"], interactions:["MAOIs (hypertensive crisis)","Serotonergic drugs","Alkaline urine medications"] },
  55: { pregnancyFDA:"C", sideEffects:["Decreased appetite","Insomnia","Headache","Elevated BP"], interactions:["MAOIs","Clonidine","Antacids"] },
  56: { pregnancyFDA:"C", sideEffects:["GI upset","Decreased appetite","Mood swings","Liver injury (rare)"], interactions:["MAOIs","CYP2D6 inhibitors (fluoxetine, paroxetine)"] },
  // ─── BONE & JOINT ─────────────────────────────────────────────────────────
  57: { pregnancyFDA:"C", sideEffects:["Esophageal erosion (must take upright with water)","Jaw osteonecrosis","Atypical fractures","Heartburn"], interactions:["Antacids (must be separate)","Aspirin","NSAIDs"] },
  58: { pregnancyFDA:"C", sideEffects:["GI upset","Diarrhea","Nausea","Neuropathy (long-term)"], interactions:["Cyclosporine","Statins (myopathy)","P-glycoprotein inhibitors"] },
  59: { pregnancyFDA:"B", sideEffects:["Injection site reactions","Infections","Reactivation TB","Lymphoma risk"], interactions:["Live vaccines (contraindicated)","Anakinra (serious infections)","Abatacept"] },
  60: { pregnancyFDA:"C", sideEffects:["Rash (SJS risk)","Gout flares initially","Liver toxicity","GI upset"], interactions:["Azathioprine/6-MP (fatal)","Warfarin","Ampicillin"] },
  // ─── HORMONES ─────────────────────────────────────────────────────────────
  61: { pregnancyFDA:"X", sideEffects:["Breast tenderness","Bloating","Headache","VTE risk"], interactions:["CYP3A4 inducers (St. John's Wort)","Thyroid medications"] },
  62: { pregnancyFDA:"D", sideEffects:["Drowsiness","Dizziness","Depression","Bloating"], interactions:["CYP3A4 inducers/inhibitors","Rifampin"] },
  63: { pregnancyFDA:"X", sideEffects:["Acne","Polycythemia","Sleep apnea","Testicular atrophy (endogenous)"], interactions:["Insulin sensitivity changes","Warfarin","Corticosteroids"] },
  // ─── NEUROLOGY ────────────────────────────────────────────────────────────
  64: { pregnancyFDA:"C", sideEffects:["Muscle cramps","GI upset","Insomnia","Liver toxicity (rare)"], interactions:["Anticholinergics (opposite effect)","Succinylcholine (prolonged paralysis)"] },
  65: { pregnancyFDA:"B", sideEffects:["Dizziness","Confusion","Headache","Constipation"], interactions:["Amantadine","Ketamine","Dextromethorphan"] },
  66: { pregnancyFDA:"C", sideEffects:["Dyskinesia","On-off fluctuations","Nausea","Hallucinations"], interactions:["MAOIs (hypertensive crisis)","Dopamine antagonists (antipsychotics)","Protein-rich meals (reduce absorption)"] },
  67: { pregnancyFDA:"D", sideEffects:["Cognitive dulling ('word-finding')","Weight loss","Kidney stones","Paresthesia"], interactions:["Valproate","Metformin","Carbonic anhydrase inhibitors"] },
  // ─── PROSTATE ─────────────────────────────────────────────────────────────
  68: { pregnancyFDA:"B", sideEffects:["Dizziness","Retrograde ejaculation","Hypotension (first dose)","Rhinitis"], interactions:["PDE5 inhibitors (sildenafil - hypotension)","Other alpha-blockers","CYP3A4 inhibitors"] },
  69: { pregnancyFDA:"X", sideEffects:["Sexual dysfunction","Gynecomastia","Depression","Breast cancer risk (rare)"], interactions:["No major interactions"] },
  70: { pregnancyFDA:"X", sideEffects:["Sexual dysfunction","Gynecomastia","Depression","Breast tenderness"], interactions:["No major drug interactions"] },
  // ─── RESTLESS LEGS ────────────────────────────────────────────────────────
  71: { pregnancyFDA:"C", sideEffects:["Augmentation (worsening over time)","Compulsive behaviors","Nausea","Drowsiness"], interactions:["Dopamine antagonists (antipsychotics)","CNS depressants","MAOIs"] },
  72: { pregnancyFDA:"C", sideEffects:["Augmentation","Compulsive gambling/hypersexuality","Nausea","Somnolence"], interactions:["Dopamine antagonists","MAOIs","CNS depressants"] },
  // ─── MIGRAINE ─────────────────────────────────────────────────────────────
  73: { pregnancyFDA:"C", sideEffects:["Chest tightness","Tingling","Rebound headache","Fatigue"], interactions:["MAOIs (serotonin syndrome)","Ergotamines","SSRIs/SNRIs (serotonin syndrome)"] },
  74: { pregnancyFDA:"C", sideEffects:["Dizziness","Chest tightness","Paresthesia","Rebound headache"], interactions:["MAOIs","Ergotamines","SSRIs"] },
  75: { pregnancyFDA:"N", sideEffects:["Injection site reactions","Constipation","URI","Fatigue"], interactions:["Minimal known drug interactions"] },
  // ─── ANTIBIOTICS ──────────────────────────────────────────────────────────
  76: { pregnancyFDA:"B", sideEffects:["Diarrhea","Rash","Allergic reaction","GI upset"], interactions:["Warfarin (increases INR)","Methotrexate","Probenecid"] },
  77: { pregnancyFDA:"B", sideEffects:["Diarrhea","Nausea","QT prolongation","Hearing loss (rare)"], interactions:["Warfarin","Antacids","Ergotamines"] },
  78: { pregnancyFDA:"C", sideEffects:["Tendon rupture","QT prolongation","C. diff","Photosensitivity"], interactions:["Antacids (reduce absorption)","Warfarin","NSAIDs (seizure risk)","Dairy products"] },
  79: { pregnancyFDA:"D", sideEffects:["Photosensitivity","Esophageal erosion","GI upset","Tooth discoloration (children)"], interactions:["Antacids (reduce absorption)","Dairy","Warfarin","Retinoids (intracranial hypertension)"] },
  // ─── SEXUAL HEALTH ────────────────────────────────────────────────────────
  80: { pregnancyFDA:"B", sideEffects:["Headache","Flushing","Nasal congestion","Vision changes (blue tint)"], interactions:["Nitrates (FATAL hypotension)","Alpha-blockers","CYP3A4 inhibitors"] },
  81: { pregnancyFDA:"B", sideEffects:["Back pain","Headache","Myalgia","Nasal congestion"], interactions:["Nitrates (FATAL)","Alpha-blockers","CYP3A4 inhibitors"] },
  82: { pregnancyFDA:"X", sideEffects:["Dizziness","Somnolence","Nausea","Hypotension with alcohol"], interactions:["Alcohol (severe hypotension)","CNS depressants","CYP3A4 inhibitors"] },
  // ─── WEIGHT ───────────────────────────────────────────────────────────────
  83: { pregnancyFDA:"X", sideEffects:["Nausea","Constipation","Headache","Insomnia"], interactions:["Opioids (reduces efficacy)","CNS depressants","MAOIs"] },
  84: { pregnancyFDA:"X", sideEffects:["Cognitive effects","Increased heart rate","Dry mouth","Insomnia"], interactions:["MAOIs","CNS depressants","Alcohol (metabolic acidosis)"] },
  85: { pregnancyFDA:"B", sideEffects:["Oily stools/spotting","Fecal urgency","Vitamin deficiencies","Headache"], interactions:["Fat-soluble vitamins (reduce absorption)","Cyclosporine","Warfarin"] },
  // ─── EYES ─────────────────────────────────────────────────────────────────
  86: { pregnancyFDA:"C", sideEffects:["Iris/eyelash darkening","Eye irritation","Periorbital skin darkening"], interactions:["Other prostaglandin analogs","Beta-blocker eye drops"] },
  87: { pregnancyFDA:"C", sideEffects:["Burning/stinging (initial)","Eye irritation","Conjunctival hyperemia"], interactions:["Minimal systemic interactions"] },
  88: { pregnancyFDA:"N", sideEffects:["Generally very safe — nutritional supplement"], interactions:["Minimal"] },
  // ─── NAUSEA ───────────────────────────────────────────────────────────────
  89: { pregnancyFDA:"B", sideEffects:["Headache","Constipation","Elevated liver enzymes","QT prolongation (high IV dose)"], interactions:["QT-prolonging drugs","Apomorphine"] },
  90: { pregnancyFDA:"C", sideEffects:["Sedation","Tardive dyskinesia (long-term)","Extrapyramidal effects","Respiratory depression in children"], interactions:["CNS depressants","MAOIs","Anticholinergics"] },
  // ─── IMMUNE ───────────────────────────────────────────────────────────────
  91: { pregnancyFDA:"C", sideEffects:["Adrenal suppression","Osteoporosis","Blood glucose rise","Immunosuppression"], interactions:["NSAIDs (GI bleeding)","Vaccines (reduce response)","Warfarin","Diabetes medications"] },
  92: { pregnancyFDA:"C", sideEffects:["Retinal toxicity (long-term)","GI upset","Rash","QT prolongation"], interactions:["QT-prolonging drugs","Antacids (reduce absorption)","Digoxin"] },
  93: { pregnancyFDA:"X", sideEffects:["Liver toxicity","Bone marrow suppression","GI upset","Teratogen"], interactions:["NSAIDs (toxicity)","Aspirin","Antibiotics (folate effect)","Alcohol"] },
  // ─── SKIN ─────────────────────────────────────────────────────────────────
  94: { pregnancyFDA:"X", sideEffects:["Teratogen (birth defects)","Dry skin/lips","Liver enzyme elevation","Depression"], interactions:["Vitamin A supplements","Tetracyclines (intracranial HTN)","Methotrexate"] },
  95: { pregnancyFDA:"B", sideEffects:["Injection site reactions","Infections","Inflammatory bowel disease","Candida"], interactions:["Live vaccines (contraindicated)","Immunosuppressants"] },
  96: { pregnancyFDA:"B", sideEffects:["Injection site reactions","Conjunctivitis","Infections"], interactions:["Live vaccines","Immunosuppressants"] },
  97: { pregnancyFDA:"C", sideEffects:["Redness","Peeling","Dryness","Photosensitivity"], interactions:["Benzoyl peroxide (irritation)","Waxing (skin removal)","Harsh topical agents"] },
  98: { pregnancyFDA:"C", sideEffects:["Scalp irritation","Increased heart rate (systemic absorption)","Unwanted facial hair growth"], interactions:["Other vasodilators (hypotension)"] },
  // ─── ADDITIONAL ───────────────────────────────────────────────────────────
  99:  { pregnancyFDA:"C", sideEffects:["Myopathy","Elevated liver enzymes","GI upset","Kidney stones"], interactions:["Statins (myopathy)","Cyclosporine","Warfarin"] },
  100: { pregnancyFDA:"D", sideEffects:["Hypotension","Hyperkalemia","Renal impairment","Cough (valsartan component)"], interactions:["ACE inhibitors","Potassium-sparing diuretics","NSAIDs"] },
  101: { pregnancyFDA:"B", sideEffects:["Bleeding","Bruising","Nausea","Anemia"], interactions:["NSAIDs (bleeding)","Aspirin","Rifampin (reduces efficacy)"] },
  102: { pregnancyFDA:"C", sideEffects:["Dizziness","Fatigue","Hypotension","Bradycardia"], interactions:["Calcium channel blockers","CYP2D6 inhibitors","Clonidine"] },
  103: { pregnancyFDA:"C", sideEffects:["Akathisia","Weight gain","Metabolic effects","Impulsivity/compulsion"], interactions:["CYP2D6/3A4 inhibitors","QT-prolonging drugs"] },
  104: { pregnancyFDA:"C", sideEffects:["Weight gain","Sedation","Metabolic effects","QT prolongation"], interactions:["CYP3A4 inhibitors","QT-prolonging drugs"] },
  105: { pregnancyFDA:"C", sideEffects:["Sedation","Dizziness","Dry mouth","Priapism"], interactions:["MAOIs","CNS depressants","CYP3A4 inhibitors"] },
  106: { pregnancyFDA:"C", sideEffects:["Decreased appetite","Insomnia","Elevated BP","Rebound fatigue"], interactions:["MAOIs","Serotonergic drugs","Alkaline agents"] },
  107: { pregnancyFDA:"C", sideEffects:["Decreased appetite","Insomnia","Elevated BP","Dry mouth"], interactions:["MAOIs","SSRIs (serotonin risk)","Acidifying/alkalizing agents"] },
  108: { pregnancyFDA:"C", sideEffects:["Nausea","Vomiting","Thyroid C-cell tumors (animal data)","Pancreatitis risk"], interactions:["Oral medications (slowed absorption)","Insulin"] },
  109: { pregnancyFDA:"B", sideEffects:["Injection site reactions","Infections","Hepatitis B reactivation","Lymphoma risk"], interactions:["Live vaccines","Other biologics"] },
  110: { pregnancyFDA:"C", sideEffects:["Nausea","Cardiovascular events if high-dose","GI upset"], interactions:["Insulin","Other cardiovascular medications"] },
};
