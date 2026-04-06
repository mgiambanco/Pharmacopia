import { drugs as baseDrugs, CATEGORIES } from "./drugs";
import { drugsMeta } from "./drugsMeta";
import { getSupplementMeta } from "./supplementMeta";

// Additional drugs to reach ~150
const additionalDrugs = [
  // ─── CARDIOVASCULAR (continued) ───────────────────────────────────────────
  {
    id: 111, brand: "Lanoxin", generic: "Digoxin", category: "Cardiovascular",
    ailment: "Heart failure, atrial fibrillation", drugClass: "Cardiac Glycoside",
    howItWorks: "Inhibits Na/K ATPase pump, increasing intracellular calcium and cardiac contractility; slows AV node conduction.",
    supplements: [
      { name: "CoQ10", dose: "200–300 mg/day", why: "Improves mitochondrial energy in failing heart muscle; reduces symptoms in heart failure." },
      { name: "Hawthorn Berry Extract", dose: "900 mg/day", why: "Increases cardiac output via positive inotropic effect; used in Europe for mild heart failure." },
      { name: "Magnesium Taurate", dose: "400 mg/day", why: "Digoxin toxicity is worsened by low magnesium; essential for cardiac electrical stability." },
    ],
  },
  {
    id: 112, brand: "Aldactone", generic: "Spironolactone", category: "Cardiovascular",
    ailment: "Heart failure, hypertension, hyperaldosteronism", drugClass: "Potassium-Sparing Diuretic / Aldosterone Antagonist",
    howItWorks: "Blocks aldosterone receptors, reducing sodium retention and potassium excretion.",
    supplements: [
      { name: "Dandelion Root Extract", dose: "500–1,500 mg/day", why: "Potassium-sparing natural diuretic; reduces fluid retention without electrolyte imbalance." },
      { name: "CoQ10", dose: "200 mg/day", why: "Improves cardiac output and reduces reliance on diuretics in heart failure." },
    ],
  },
  {
    id: 113, brand: "Vasotec", generic: "Enalapril", category: "Cardiovascular",
    ailment: "High blood pressure, heart failure", drugClass: "ACE Inhibitor",
    howItWorks: "Inhibits angiotensin-converting enzyme, reducing angiotensin II and aldosterone.",
    supplements: [
      { name: "Magnesium Glycinate", dose: "400 mg/day", why: "Relaxes vascular smooth muscle; well-documented antihypertensive effect." },
      { name: "Hibiscus Tea", dose: "2–3 cups/day", why: "Natural ACE inhibitor via anthocyanins; RCT showed 7 mmHg systolic reduction." },
      { name: "Aged Garlic Extract", dose: "1,200 mg/day", why: "Allicin increases nitric oxide; 5 mmHg average BP reduction in meta-analyses." },
    ],
  },
  {
    id: 114, brand: "Tikosyn", generic: "Dofetilide", category: "Cardiovascular",
    ailment: "Atrial fibrillation/flutter", drugClass: "Class III Antiarrhythmic",
    howItWorks: "Blocks potassium IKr channels, prolonging cardiac action potential and preventing reentry arrhythmias.",
    supplements: [
      { name: "Magnesium Taurate", dose: "400 mg/day", why: "Stabilizes cardiac ion channels; reduces AF trigger events. Do not combine without physician review." },
      { name: "Omega-3 (EPA+DHA)", dose: "2–3 g/day", why: "Reduces AF burden; anti-arrhythmic via membrane stabilization." },
    ],
  },
  // ─── DIABETES (continued) ─────────────────────────────────────────────────
  {
    id: 115, brand: "Trulicity", generic: "Dulaglutide", category: "Diabetes",
    ailment: "Type 2 diabetes, cardiovascular risk reduction", drugClass: "GLP-1 Receptor Agonist",
    howItWorks: "Weekly GLP-1 analog; reduces glucagon, increases insulin secretion, slows gastric emptying.",
    supplements: [
      { name: "Berberine", dose: "500 mg 3×/day", why: "Activates GLP-1 signaling pathway; multiple trials show blood sugar reduction comparable to low-dose GLP-1 drugs." },
      { name: "Inositol (Myo-Inositol)", dose: "4 g/day", why: "Improves insulin receptor sensitivity and GLP-1 secretion." },
      { name: "Glucomannan", dose: "3 g before meals", why: "Slows gastric emptying naturally; reduces post-meal glucose spikes." },
    ],
  },
  {
    id: 116, brand: "Farxiga", generic: "Dapagliflozin", category: "Diabetes",
    ailment: "Type 2 diabetes, heart failure, kidney disease", drugClass: "SGLT2 Inhibitor",
    howItWorks: "Blocks glucose reabsorption in the proximal tubule; excretes glucose in urine.",
    supplements: [
      { name: "Berberine", dose: "500 mg 3×/day", why: "AMPK activation and glucose lowering via complementary mechanism." },
      { name: "Magnesium", dose: "400 mg/day", why: "SGLT2 inhibitors cause urinary magnesium wasting; replacement prevents cardiac and metabolic complications." },
    ],
  },
  {
    id: 117, brand: "Actos", generic: "Pioglitazone", category: "Diabetes",
    ailment: "Type 2 diabetes, insulin resistance", drugClass: "Thiazolidinedione (TZD)",
    howItWorks: "Activates PPAR-gamma nuclear receptor, improving insulin sensitivity in fat and muscle.",
    supplements: [
      { name: "Berberine", dose: "500 mg 3×/day", why: "AMPK activation provides insulin sensitization without the fluid retention and weight gain of TZDs." },
      { name: "Alpha Lipoic Acid", dose: "600–900 mg/day", why: "Activates AMPK and improves mitochondrial glucose oxidation." },
      { name: "Chromium Picolinate", dose: "400 mcg/day", why: "Enhances insulin receptor sensitivity; complements PPAR-gamma pathway." },
    ],
  },
  // ─── MENTAL HEALTH (continued) ────────────────────────────────────────────
  {
    id: 118, brand: "BuSpar", generic: "Buspirone", category: "Mental Health",
    ailment: "Generalized anxiety disorder", drugClass: "Serotonin 5-HT1A Partial Agonist",
    howItWorks: "Partially activates 5-HT1A serotonin receptors, reducing anxiety without sedation or dependency.",
    supplements: [
      { name: "Ashwagandha (KSM-66)", dose: "300–600 mg 2×/day", why: "Acts on 5-HT1A and GABA-A receptors; RCT showed 44% reduction in anxiety scores." },
      { name: "L-Theanine", dose: "200–400 mg/day", why: "Modulates alpha brain waves and serotonin; non-sedating anxiolytic effect." },
      { name: "Magnesium Glycinate", dose: "400 mg/day", why: "Calms NMDA receptor overactivity; deficiency is a common anxiety trigger." },
    ],
  },
  {
    id: 119, brand: "Vistaril / Atarax", generic: "Hydroxyzine", category: "Mental Health",
    ailment: "Anxiety, allergic skin reactions, insomnia", drugClass: "Antihistamine Anxiolytic",
    howItWorks: "Blocks histamine H1 receptors centrally causing sedation; also anticholinergic and anti-serotonin effects.",
    supplements: [
      { name: "Passionflower Extract", dose: "250–500 mg/day", why: "GABA-A modulator; RCT equal to oxazepam for anxiety without sedation hangover." },
      { name: "L-Theanine", dose: "200–400 mg/day", why: "Non-sedating anxiolytic; promotes calm alertness via alpha-wave production." },
      { name: "Valerian Root", dose: "300–600 mg at night", why: "GABAergic effect; safe sleep-promoting anxiolytic." },
    ],
  },
  {
    id: 120, brand: "Trintellix", generic: "Vortioxetine", category: "Mental Health",
    ailment: "Major depressive disorder", drugClass: "Serotonin Modulator and Stimulator (SMS)",
    howItWorks: "Inhibits serotonin reuptake and modulates multiple serotonin receptor subtypes.",
    supplements: [
      { name: "Saffron Extract", dose: "30 mg/day", why: "Inhibits serotonin reuptake; multiple RCTs for depression with cognitive benefits." },
      { name: "Omega-3 (EPA dominant)", dose: "1–2 g EPA/day", why: "Reduces neuroinflammation; meta-analysis confirms antidepressant effect." },
      { name: "Lion's Mane Mushroom", dose: "1,000 mg/day", why: "Improves cognitive function and mood via NGF stimulation." },
    ],
  },
  {
    id: 121, brand: "Depakote", generic: "Valproic Acid", category: "Mental Health",
    ailment: "Bipolar disorder, epilepsy, migraine prevention", drugClass: "Mood Stabilizer / Anticonvulsant",
    howItWorks: "Increases GABA, inhibits sodium channels, and inhibits histone deacetylase.",
    supplements: [
      { name: "Magnesium Glycinate", dose: "400–600 mg/day", why: "Valproate depletes carnitine and magnesium; supports GABA pathways complementarily." },
      { name: "Omega-3 (EPA+DHA)", dose: "2–3 g/day", why: "Mood stabilizing effects in bipolar; may reduce valproate dose needs over time." },
      { name: "NAC", dose: "600–1,200 mg 2×/day", why: "Reduces oxidative stress from valproate; improves outcomes in bipolar depression." },
    ],
  },
  {
    id: 122, brand: "Lamictal", generic: "Lamotrigine", category: "Mental Health",
    ailment: "Bipolar disorder, epilepsy", drugClass: "Anticonvulsant / Mood Stabilizer",
    howItWorks: "Blocks voltage-sensitive sodium channels; inhibits glutamate and aspartate release.",
    supplements: [
      { name: "Omega-3 (EPA+DHA)", dose: "2 g/day", why: "Adjunctive mood stabilizer; shown to reduce bipolar depressive episodes." },
      { name: "NAC", dose: "600 mg 2×/day", why: "Glutamate modulator complementing lamotrigine's mechanism; reduces bipolar depression." },
      { name: "Magnesium L-Threonate", dose: "2,000 mg/day", why: "NMDA modulation supports neuronal stability during mood episodes." },
    ],
  },
  {
    id: 123, brand: "Rexulti", generic: "Brexpiprazole", category: "Mental Health",
    ailment: "Schizophrenia, depression augmentation", drugClass: "Atypical Antipsychotic",
    howItWorks: "Partial D2/D3 agonist, 5-HT1A partial agonist, 5-HT2A/B antagonist.",
    supplements: [
      { name: "NAC (N-Acetylcysteine)", dose: "1,800 mg/day", why: "Reduces glutamate-driven psychosis; shown to decrease positive and negative symptoms." },
      { name: "Omega-3 EPA", dose: "2 g/day", why: "Anti-neuroinflammatory; reduces psychotic symptom burden." },
    ],
  },
  // ─── PAIN & INFLAMMATION (continued) ────────────────────────────────────────
  {
    id: 124, brand: "Toradol", generic: "Ketorolac", category: "Pain & Inflammation",
    ailment: "Acute moderate-to-severe pain", drugClass: "NSAID",
    howItWorks: "Potent non-selective COX-1/COX-2 inhibitor; prescription-strength NSAID for short-term use only.",
    supplements: [
      { name: "Turmeric/Curcumin (with BioPerine)", dose: "1,000 mg 3×/day", why: "Inhibits COX-2 via NF-κB; effective for acute musculoskeletal pain without GI damage." },
      { name: "Boswellia Serrata (AKBA)", dose: "400 mg/day", why: "5-LOX inhibition; complementary anti-inflammatory for acute pain." },
      { name: "Magnesium Glycinate", dose: "400 mg/day", why: "NMDA antagonism reduces pain signaling centrally." },
    ],
  },
  {
    id: 125, brand: "Flexeril", generic: "Cyclobenzaprine", category: "Pain & Inflammation",
    ailment: "Muscle spasm, acute musculoskeletal pain", drugClass: "Muscle Relaxant",
    howItWorks: "Structurally related to tricyclic antidepressants; acts on brainstem to reduce motor activity.",
    supplements: [
      { name: "Magnesium Glycinate", dose: "400–600 mg/day", why: "Natural muscle relaxant; reduces spasm via calcium channel modulation in muscle cells." },
      { name: "Valerian Root", dose: "300 mg at night", why: "GABAergic sedative effect helps muscle tension and spasm at rest." },
      { name: "Turmeric/Curcumin", dose: "500 mg 3×/day", why: "Reduces underlying inflammation driving muscle spasm." },
    ],
  },
  // ─── MENTAL HEALTH ─────────────────────────────────────────────────────────
  {
    id: 126, brand: "Lithium Carbonate", generic: "Lithium", category: "Mental Health",
    ailment: "Bipolar disorder, mania prevention", drugClass: "Mood Stabilizer",
    howItWorks: "Multiple mechanisms: inhibits glycogen synthase kinase-3 (GSK-3), modulates inositol phosphate signaling, and affects neurotransmitter release.",
    supplements: [
      { name: "Omega-3 (EPA+DHA)", dose: "2–4 g/day", why: "Bipolar mood stabilizing; shown to reduce lithium dose requirements in some studies." },
      { name: "NAC", dose: "600 mg 2×/day", why: "Reduces oxidative stress in bipolar disorder; neuroprotective adjunct." },
    ],
  },
  // ─── ANTIBIOTICS (continued) ──────────────────────────────────────────────
  {
    id: 127, brand: "Macrobid", generic: "Nitrofurantoin", category: "Antibiotics",
    ailment: "Urinary tract infections (UTI)", drugClass: "Nitrofuran Antibiotic",
    howItWorks: "Reduced by bacterial enzymes to reactive intermediates that damage DNA, ribosomes, and cell wall.",
    supplements: [
      { name: "D-Mannose", dose: "2 g/day for prevention", why: "Prevents E. coli adhesion to bladder epithelium; highly effective for recurrent UTI prevention." },
      { name: "Uva Ursi (Bearberry leaf)", dose: "700 mg/day for ≤7 days", why: "Arbutin antiseptic kills UTI pathogens in alkaline urine." },
      { name: "Probiotics (Lactobacillus rhamnosus)", dose: "10B CFU/day", why: "Restores vaginal Lactobacillus flora that blocks uropathogen colonization." },
    ],
  },
  {
    id: 128, brand: "Bactrim", generic: "Trimethoprim-Sulfamethoxazole", category: "Antibiotics",
    ailment: "UTI, sinusitis, skin infections, PCP pneumonia", drugClass: "Sulfonamide/DHFR Inhibitor Combination",
    howItWorks: "Dual blockade of bacterial folate synthesis: sulfamethoxazole inhibits DHPS, trimethoprim inhibits DHFR.",
    supplements: [
      { name: "Probiotics (Saccharomyces boulardii)", dose: "5B CFU 2× during treatment", why: "Prevents antibiotic-associated diarrhea and C. diff colonization." },
      { name: "Folate (Methylfolate)", dose: "800–1,000 mcg/day", why: "Bactrim inhibits folate metabolism in humans too; supplementation reduces side effects." },
      { name: "Oregano Oil (Carvacrol)", dose: "45 mg carvacrol 3×/day", why: "Broad-spectrum antimicrobial for less severe infections that don't require systemic antibiotics." },
    ],
  },
  {
    id: 129, brand: "Flagyl", generic: "Metronidazole", category: "Antibiotics",
    ailment: "Bacterial vaginosis, C. diff, parasites, dental infections", drugClass: "Nitroimidazole Antibiotic",
    howItWorks: "Reduced inside anaerobic cells to toxic free radicals that damage bacterial DNA.",
    supplements: [
      { name: "Probiotics (Saccharomyces boulardii)", dose: "5–10B CFU 2× during treatment", why: "Preserves gut flora disrupted by metronidazole; reduces GI side effects." },
      { name: "Oregano Oil (Carvacrol)", dose: "45 mg 3×/day", why: "Effective against anaerobic bacteria and parasites in preliminary studies." },
      { name: "Berberine", dose: "500 mg 3×/day", why: "Antimicrobial against H. pylori and intestinal pathogens; relevant alternative for mild cases." },
    ],
  },
  {
    id: 130, brand: "Cleocin", generic: "Clindamycin", category: "Antibiotics",
    ailment: "Skin infections, dental infections, MRSA", drugClass: "Lincosamide Antibiotic",
    howItWorks: "Binds 50S ribosomal subunit, inhibiting bacterial protein synthesis.",
    supplements: [
      { name: "Allicin (Aged Garlic Extract)", dose: "1,200 mg/day", why: "Effective against Staphylococcus aureus including MRSA strains in laboratory studies." },
      { name: "Probiotics (Saccharomyces boulardii)", dose: "5B CFU 2× daily", why: "Clindamycin is the highest-risk antibiotic for C. diff — S. boulardii significantly reduces risk." },
      { name: "Manuka Honey (topical)", dose: "Apply topically to wounds", why: "MGO component kills MRSA and drug-resistant pathogens; rated by clinical wound care literature." },
    ],
  },
  // ─── SKIN (continued) ─────────────────────────────────────────────────────
  {
    id: 131, brand: "Eucrisa", generic: "Crisaborole", category: "Skin",
    ailment: "Mild-to-moderate atopic dermatitis (eczema)", drugClass: "Topical PDE4 Inhibitor",
    howItWorks: "Inhibits phosphodiesterase-4, reducing pro-inflammatory cytokines IL-4, IL-5, and IL-13.",
    supplements: [
      { name: "Evening Primrose Oil", dose: "4–6 g/day", why: "GLA reduces IL-4 and Th2 response; meta-analysis shows significant eczema improvement." },
      { name: "Probiotics (L. rhamnosus GG)", dose: "10–20B CFU/day", why: "Corrects gut-skin axis Th2 imbalance; Cochrane meta-analysis positive for eczema." },
      { name: "Omega-3 (EPA+DHA)", dose: "2–3 g/day", why: "Reduces inflammatory mediators driving eczema flares." },
    ],
  },
  {
    id: 132, brand: "Protopic / Elidel", generic: "Tacrolimus / Pimecrolimus (topical)", category: "Skin",
    ailment: "Atopic dermatitis, psoriasis (off-label)", drugClass: "Topical Calcineurin Inhibitor",
    howItWorks: "Inhibits calcineurin, blocking IL-2 and T-cell activation in skin.",
    supplements: [
      { name: "Vitamin D3 (topical and oral)", dose: "10,000 IU oral + topical D3", why: "D3 regulates T-cell function in skin; topical calcipotriol is an approved eczema/psoriasis treatment." },
      { name: "Omega-3 EPA+DHA", dose: "3 g/day", why: "Reduces T-cell inflammatory activation systemically." },
      { name: "Probiotics (L. rhamnosus GG)", dose: "20B CFU/day", why: "Gut microbiome modulation improves Th1/Th2 balance driving eczema." },
    ],
  },
  // ─── HORMONES (continued) ─────────────────────────────────────────────────
  {
    id: 133, brand: "Clomid", generic: "Clomiphene", category: "Hormones",
    ailment: "Female infertility, ovulation induction", drugClass: "Selective Estrogen Receptor Modulator",
    howItWorks: "Blocks estrogen receptors in hypothalamus, increasing FSH and LH release to stimulate ovulation.",
    supplements: [
      { name: "Inositol (Myo-Inositol)", dose: "4 g/day", why: "Improves egg quality and ovarian response; shown to enhance Clomid outcomes in PCOS." },
      { name: "Vitamin D3 + K2 (MK-7)", dose: "5,000 IU D3", why: "Vitamin D receptor is present in ovarian tissue; deficiency reduces fertility outcomes." },
      { name: "Coenzyme Q10", dose: "600 mg/day", why: "Improves egg mitochondrial function and fertilization rates in women over 35." },
    ],
  },
  {
    id: 134, brand: "Tamoxifen", generic: "Tamoxifen", category: "Hormones",
    ailment: "Breast cancer (hormone receptor positive), prevention", drugClass: "Selective Estrogen Receptor Modulator (SERM)",
    howItWorks: "Blocks estrogen receptors in breast tissue; estrogenic in bone and uterus.",
    supplements: [
      { name: "Vitamin D3", dose: "4,000–5,000 IU/day", why: "Strongly synergistic with tamoxifen in breast cancer prevention studies; reduces recurrence risk." },
      { name: "Omega-3 EPA+DHA", dose: "3 g/day", why: "Reduces breast cancer inflammation; shown to improve outcomes in hormone-positive breast cancer." },
      { name: "Melatonin", dose: "3–20 mg at bedtime", why: "Anti-estrogenic and antiproliferative; shown to enhance tamoxifen sensitivity in studies." },
    ],
  },
  // ─── NEUROLOGY (continued) ────────────────────────────────────────────────
  {
    id: 135, brand: "Trileptal", generic: "Oxcarbazepine", category: "Neurology",
    ailment: "Epilepsy, trigeminal neuralgia", drugClass: "Anticonvulsant",
    howItWorks: "Blocks voltage-gated sodium channels, stabilizing hyperactive neuronal membranes.",
    supplements: [
      { name: "Magnesium Glycinate", dose: "400–600 mg/day", why: "Natural sodium channel modulator; supports neuronal stability." },
      { name: "Vitamin D3", dose: "4,000 IU/day", why: "Oxcarbazepine causes significant vitamin D deficiency and bone loss; supplementation is essential." },
      { name: "Omega-3 (EPA+DHA)", dose: "2 g/day", why: "Reduces neuronal excitability via membrane effects; may complement anticonvulsant therapy." },
    ],
  },
  {
    id: 136, brand: "Keppra", generic: "Levetiracetam", category: "Neurology",
    ailment: "Epilepsy (partial and generalized seizures)", drugClass: "Anticonvulsant (SV2A ligand)",
    howItWorks: "Binds synaptic vesicle protein SV2A, modulating neurotransmitter release.",
    supplements: [
      { name: "Vitamin B6", dose: "100 mg/day", why: "Levetiracetam depletes B6; deficiency worsens irritability (a common keppra side effect) and neurological symptoms." },
      { name: "Magnesium", dose: "400 mg/day", why: "Supports inhibitory neurotransmission; may reduce breakthrough seizure frequency." },
      { name: "Omega-3 (EPA+DHA)", dose: "2 g/day", why: "Reduces neuronal excitability; adjunctive neuroprotection." },
    ],
  },
  // ─── PULMONARY (continued) ─────────────────────────────────────────────────
  {
    id: 137, brand: "Daliresp", generic: "Roflumilast", category: "Pulmonary",
    ailment: "COPD (severe, chronic bronchitis)", drugClass: "PDE4 Inhibitor",
    howItWorks: "Inhibits phosphodiesterase-4, raising cAMP and reducing neutrophil/macrophage inflammation in airways.",
    supplements: [
      { name: "NAC (N-Acetylcysteine)", dose: "600–1,200 mg/day", why: "Reduces COPD exacerbations by 40% in meta-analysis; thins mucus and restores glutathione." },
      { name: "Quercetin", dose: "1,000 mg/day", why: "Inhibits PDE4 naturally; reduces neutrophilic airway inflammation." },
      { name: "Vitamin D3", dose: "4,000 IU/day", why: "COPD patients are universally D3 deficient; D3 reduces exacerbation frequency significantly." },
    ],
  },
  // ─── BONE & JOINT (continued) ────────────────────────────────────────────
  {
    id: 138, brand: "Mobic", generic: "Meloxicam", category: "Pain & Inflammation",
    ailment: "Osteoarthritis, rheumatoid arthritis", drugClass: "Preferential COX-2 NSAID",
    howItWorks: "Preferentially inhibits COX-2 at therapeutic doses, reducing prostaglandin synthesis with less GI damage than non-selective NSAIDs.",
    supplements: [
      { name: "Turmeric/Curcumin (with BioPerine)", dose: "1,000 mg 3×/day", why: "Inhibits COX-2 and NF-κB; head-to-head RCT showed equal efficacy to diclofenac for knee OA." },
      { name: "Boswellia Serrata", dose: "300 mg AKBA 2×/day", why: "5-LOX inhibitor; provides complementary anti-inflammatory coverage to COX inhibition." },
      { name: "Omega-3 (EPA+DHA)", dose: "3–4 g/day", why: "Reduces leukotriene synthesis; shown to reduce NSAID requirement in RA by 30%." },
    ],
  },
  {
    id: 139, brand: "Prolia", generic: "Denosumab", category: "Bone & Joint",
    ailment: "Osteoporosis, cancer bone metastases", drugClass: "RANK Ligand Inhibitor (Biologic)",
    howItWorks: "Monoclonal antibody blocking RANKL, preventing osteoclast formation and bone resorption.",
    supplements: [
      { name: "Calcium (MCHC or Citrate)", dose: "1,200 mg/day", why: "Denosumab can cause severe hypocalcemia; calcium supplementation is mandatory." },
      { name: "Vitamin D3 + K2 (MK-7)", dose: "5,000 IU D3 + 200 mcg K2", why: "Mandatory alongside denosumab; K2 directs calcium into bone matrix." },
      { name: "Magnesium", dose: "400 mg/day", why: "Cofactor for bone mineralization; reduces risk of hypocalcemic complications." },
    ],
  },
  // ─── ADDITIONAL CONDITIONS ──────────────────────────────────────────────────
  {
    id: 140, brand: "Tessalon / Delsym", generic: "Benzonatate / Dextromethorphan", category: "Pulmonary",
    ailment: "Cough suppression", drugClass: "Non-Opioid Antitussive",
    howItWorks: "Benzonatate anesthetizes stretch receptors in lung; dextromethorphan acts centrally on cough center.",
    supplements: [
      { name: "Honey (dark, raw)", dose: "1–2 tbsp as needed", why: "WHO endorses honey for cough; RCT in children showed superior efficacy to dextromethorphan." },
      { name: "Thyme Leaf Extract", dose: "180 mg 3×/day", why: "European clinical trial: equivalent to ambroxol for acute bronchitis cough reduction." },
      { name: "Slippery Elm Bark", dose: "1,000 mg as needed", why: "Coats throat mucous membranes; reduces irritation driving cough reflex." },
    ],
  },
  {
    id: 141, brand: "Miralax", generic: "Polyethylene Glycol 3350", category: "Acid & GI",
    ailment: "Constipation", drugClass: "Osmotic Laxative",
    howItWorks: "Non-absorbable polymer retains water in intestinal lumen by osmosis.",
    supplements: [
      { name: "Magnesium Citrate", dose: "300–500 mg at bedtime", why: "Identical osmotic mechanism; naturally sourced with additional magnesium benefits." },
      { name: "Psyllium Husk", dose: "5–10 g with water", why: "Bulks and softens stool with long-term microbiome benefit lacking in PEG." },
      { name: "Triphala", dose: "500–1,000 mg at bedtime", why: "Ayurvedic tonic; gently stimulates peristalsis without dependency." },
    ],
  },
  {
    id: 142, brand: "Xifaxan", generic: "Rifaximin", category: "Acid & GI",
    ailment: "Traveler's diarrhea, IBS-D, hepatic encephalopathy", drugClass: "Non-Absorbable Antibiotic",
    howItWorks: "Stays in GI tract; inhibits bacterial RNA polymerase, reducing intestinal bacteria without systemic effects.",
    supplements: [
      { name: "Probiotics (multi-strain)", dose: "50B CFU/day", why: "Restores microbiome diversity depleted by rifaximin; reduces IBS recurrence." },
      { name: "Berberine", dose: "500 mg 3×/day", why: "Gut-selective antimicrobial with prebiotic effects; reduces intestinal bacterial overgrowth (SIBO)." },
      { name: "Oregano Oil (Carvacrol)", dose: "45 mg carvacrol 3×/day", why: "Antimicrobial against small intestinal bacterial overgrowth; common SIBO alternative." },
    ],
  },
  {
    id: 143, brand: "Elavil", generic: "Amitriptyline", category: "Mental Health",
    ailment: "Depression, neuropathic pain, migraine prevention, IBS", drugClass: "Tricyclic Antidepressant (TCA)",
    howItWorks: "Inhibits serotonin and norepinephrine reuptake; also blocks H1, muscarinic, and alpha-1 receptors.",
    supplements: [
      { name: "5-HTP", dose: "100–200 mg/day", why: "Serotonin precursor; do not combine directly with TCA." },
      { name: "Magnesium Glycinate", dose: "400 mg at bedtime", why: "Replaces the sedating effect without anticholinergic side effects; calms nervous system." },
      { name: "SAMe", dose: "800–1,600 mg/day", why: "Equivalent antidepressant effect in multiple RCTs; supports both serotonin and norepinephrine." },
    ],
  },
  {
    id: 144, brand: "Nortriptyline", generic: "Nortriptyline", category: "Mental Health",
    ailment: "Depression, nerve pain, smoking cessation", drugClass: "Tricyclic Antidepressant",
    howItWorks: "Norepinephrine-preferring TCA; blocks NE reuptake with moderate serotonin activity.",
    supplements: [
      { name: "SAMe", dose: "800 mg 2×/day", why: "Methyl donor supporting norepinephrine and serotonin methylation; strong RCT evidence." },
      { name: "Alpha Lipoic Acid", dose: "600 mg/day", why: "For the neuropathic pain indication; regenerates nerve cell mitochondria." },
      { name: "Rhodiola Rosea", dose: "400 mg/day", why: "MAO inhibition increases norepinephrine and serotonin tone; studied for depression." },
    ],
  },
  {
    id: 145, brand: "Geodon", generic: "Ziprasidone", category: "Mental Health",
    ailment: "Schizophrenia, bipolar disorder", drugClass: "Atypical Antipsychotic",
    howItWorks: "D2/D3 antagonist, 5-HT2A antagonist, 5-HT1A partial agonist, and serotonin/NE reuptake inhibitor.",
    supplements: [
      { name: "NAC (N-Acetylcysteine)", dose: "1,800 mg/day", why: "Glutamate modulation; reduces positive and negative symptoms in schizophrenia trials." },
      { name: "Omega-3 EPA", dose: "2–3 g/day", why: "Reduces psychosis severity; may lower antipsychotic dose requirements." },
      { name: "Magnesium Glycinate", dose: "400 mg/day", why: "Reduces QT prolongation risk (ziprasidone-specific concern) via cardiac ion channel support." },
    ],
  },
  // ─── HORMONES ──────────────────────────────────────────────────────────────
  {
    id: 146, brand: "Premarin", generic: "Conjugated Estrogens (oral)", category: "Hormones",
    ailment: "Menopause symptoms, osteoporosis prevention", drugClass: "Estrogen",
    howItWorks: "Blend of equine conjugated estrogens; binds ERα and ERβ throughout body.",
    supplements: [
      { name: "Black Cohosh (Actaea racemosa)", dose: "40–80 mg/day", why: "SERM-like activity; reduces hot flashes 50% in multiple RCTs; does not stimulate uterine tissue." },
      { name: "Red Clover Isoflavones", dose: "40–160 mg/day", why: "Contains formononetin and biochanin A; better hot flash reduction than placebo in multiple trials." },
      { name: "Maca Root (Lepidium meyenii)", dose: "3,000 mg/day", why: "Modulates HPA axis and HPO axis without exogenous estrogen; improves mood and energy." },
    ],
  },
  {
    id: 147, brand: "Vivelle / Climara", generic: "Estradiol (patch)", category: "Hormones",
    ailment: "Menopause, surgical menopause, HRT", drugClass: "Transdermal Estrogen",
    howItWorks: "Delivers consistent transdermal estradiol bypassing first-pass liver metabolism; lower clot risk than oral estrogen.",
    supplements: [
      { name: "Phytoestrogens (Soy Isoflavones)", dose: "40–80 mg genistein/day", why: "Bind ERβ with weaker estrogenic activity; meta-analysis shows significant symptom reduction." },
      { name: "Black Cohosh (Actaea racemosa)", dose: "40 mg/day", why: "Non-estrogenic mechanism for hot flash relief; good safety profile for long-term use." },
      { name: "Vitamin D3 + K2 (MK-7)", dose: "5,000 IU D3 + 100 mcg K2", why: "Supports bone density goals of HRT; K2 ensures calcium goes to bone not arteries." },
    ],
  },
  // ─── SEXUAL HEALTH (continued) ────────────────────────────────────────────
  {
    id: 148, brand: "Intrarosa", generic: "Prasterone (DHEA vaginal)", category: "Sexual Health",
    ailment: "Dyspareunia (painful intercourse), vaginal atrophy", drugClass: "Topical DHEA",
    howItWorks: "Vaginal DHEA converts locally to estrogen and androgens, restoring mucosal thickness and lubrication.",
    supplements: [
      { name: "DHEA", dose: "25–50 mg oral/day", why: "Systemic DHEA restores vaginal tissue and libido; especially effective post-menopause." },
      { name: "Maca Root", dose: "3,000 mg/day", why: "Improves vaginal lubrication and sexual satisfaction in postmenopausal women in RCTs." },
      { name: "Omega-3 EPA+DHA", dose: "2 g/day", why: "Reduces vaginal tissue inflammation and improves lubrication via mucous membrane support." },
    ],
  },
  // ─── EYES (continued) ──────────────────────────────────────────────────────
  {
    id: 149, brand: "Lumigan", generic: "Bimatoprost", category: "Eyes",
    ailment: "Glaucoma, elevated intraocular pressure", drugClass: "Prostaglandin Analogue",
    howItWorks: "Increases uveoscleral outflow of aqueous humor through FP prostanoid receptor activation.",
    supplements: [
      { name: "Ginkgo Biloba", dose: "120–240 mg/day", why: "Improves optic nerve perfusion and neuroprotection; shown to improve visual fields in normal-tension glaucoma." },
      { name: "Omega-3 (EPA+DHA)", dose: "3 g/day", why: "Improves trabecular meshwork function; EPA reduces IOP in epidemiological studies." },
      { name: "Vitamin C", dose: "1,000–2,000 mg/day", why: "Naturally present in aqueous humor; high plasma Vitamin C inversely correlated with IOP." },
    ],
  },
  {
    id: 150, brand: "Xiidra", generic: "Lifitegrast", category: "Eyes",
    ailment: "Dry eye disease", drugClass: "Integrin Antagonist",
    howItWorks: "Blocks LFA-1/ICAM-1 interaction, preventing T-cell activation and inflammatory cytokine release in ocular surface.",
    supplements: [
      { name: "Omega-3 (EPA+DHA)", dose: "2–3 g/day (triglyceride form)", why: "DREAM trial: meaningful improvement in dry eye symptoms and tear film parameters." },
      { name: "Lutein + Zeaxanthin", dose: "10–20 mg lutein + 2 mg zeaxanthin/day", why: "Concentrated in tear film; reduces oxidative stress on ocular surface." },
      { name: "Vitamin A", dose: "10,000 IU/day", why: "Essential for goblet cell mucin production in tear film; deficiency causes dry eye." },
    ],
  },
];

const additionalDrugsMeta = {
  111: { pregnancyFDA:"C", sideEffects:["Narrow therapeutic index","Nausea (toxicity sign)","Arrhythmia (toxicity)","Visual disturbances (toxicity)"], interactions:["Amiodarone (raises digoxin level)","Quinidine","Verapamil","Diuretics (electrolyte shifts)"] },
  112: { pregnancyFDA:"D", sideEffects:["Hyperkalemia","Gynecomastia","Breast tenderness","Menstrual irregularity"], interactions:["ACE inhibitors/ARBs (hyperkalemia)","NSAIDs","Digoxin"] },
  113: { pregnancyFDA:"D", sideEffects:["Dry cough","Hyperkalemia","Angioedema","Dizziness"], interactions:["Potassium supplements","NSAIDs","Aliskiren"] },
  114: { pregnancyFDA:"C", sideEffects:["QT prolongation","Nausea","Diarrhea","Headache"], interactions:["QT-prolonging drugs","Verapamil (raises levels)","Ketoconazole"] },
  115: { pregnancyFDA:"C", sideEffects:["Nausea","Injection site reactions","Pancreatitis risk","GI discomfort"], interactions:["Insulin","Oral medications (slowed absorption)"] },
  116: { pregnancyFDA:"C", sideEffects:["UTI","Genital yeast infection","DKA","Volume depletion"], interactions:["Diuretics","Insulin","Rifampin (reduces efficacy)"] },
  117: { pregnancyFDA:"C", sideEffects:["Fluid retention","Weight gain","Bladder cancer risk (long-term)","Heart failure worsening"], interactions:["Insulin (hypoglycemia)","CYP2C8 inhibitors/inducers"] },
  118: { pregnancyFDA:"B", sideEffects:["Dizziness","Headache","Nausea","No dependency"], interactions:["MAOIs","CYP3A4 inhibitors"] },
  119: { pregnancyFDA:"C", sideEffects:["Sedation","Dry mouth","Urinary retention","QT prolongation at high doses"], interactions:["CNS depressants","MAOIs","QT-prolonging drugs"] },
  120: { pregnancyFDA:"C", sideEffects:["Nausea","Diarrhea","Dizziness","Sexual dysfunction (less than SSRIs)"], interactions:["MAOIs","Tramadol","Serotonergic drugs"] },
  121: { pregnancyFDA:"D", sideEffects:["Liver toxicity","Pancreatitis","Weight gain","Neural tube defects (pregnancy)"], interactions:["Carbamazepine (reduces levels)","Lamotrigine (raises levels)","Aspirin"] },
  122: { pregnancyFDA:"C", sideEffects:["Serious rash (SJS risk — slow titration required)","Headache","Dizziness","Blurred vision"], interactions:["Valproate (doubles lamotrigine levels)","Carbamazepine","Oral contraceptives"] },
  123: { pregnancyFDA:"C", sideEffects:["Weight gain","Akathisia","Somnolence","Nausea"], interactions:["CYP2D6/3A4 inhibitors","QT-prolonging drugs"] },
  124: { pregnancyFDA:"C", sideEffects:["GI bleeding","Kidney damage","Increased surgical bleeding","Contraindicated >5 days"], interactions:["Anticoagulants","ACE inhibitors","Lithium"] },
  125: { pregnancyFDA:"B", sideEffects:["Drowsiness","Dizziness","Dry mouth","Anticholinergic effects"], interactions:["MAOIs","CNS depressants","Alcohol"] },
  126: { pregnancyFDA:"D", sideEffects:["Tremor","Thyroid dysfunction","Kidney toxicity (long-term)","Polyuria"], interactions:["NSAIDs (raise lithium levels)","Diuretics","ACE inhibitors","Caffeine (affects levels)"] },
  127: { pregnancyFDA:"B", sideEffects:["Pulmonary toxicity (long-term)","Neuropathy (long-term)","GI upset","Brown urine"], interactions:["Antacids (reduce absorption)","Fluoroquinolones (antagonism)","Probenecid"] },
  128: { pregnancyFDA:"C", sideEffects:["Photosensitivity","Folate depletion","Elevated potassium","Kidney injury"], interactions:["ACE inhibitors (hyperkalemia)","Warfarin","Digoxin","Methotrexate"] },
  129: { pregnancyFDA:"B", sideEffects:["Metallic taste","Nausea","Disulfiram reaction with alcohol","Peripheral neuropathy (long-term)"], interactions:["Alcohol (AVOID — severe reaction)","Warfarin","Lithium","Cyclosporine"] },
  130: { pregnancyFDA:"B", sideEffects:["Diarrhea (C. diff risk highest of all antibiotics)","GI upset","Rash","Colitis"], interactions:["Neuromuscular blocking agents","Erythromycin (antagonism)"] },
  131: { pregnancyFDA:"C", sideEffects:["Burning at application site","Upper respiratory tract infection","Nasopharyngitis"], interactions:["Minimal systemic interactions"] },
  132: { pregnancyFDA:"C", sideEffects:["Burning/stinging","Skin infections risk","FDA black box: rare skin malignancy warning"], interactions:["Minimal systemic interactions"] },
  133: { pregnancyFDA:"X", sideEffects:["Ovarian hyperstimulation","Hot flashes","Multiple pregnancies","Visual disturbances"], interactions:["Gonadotropins (additive)"] },
  134: { pregnancyFDA:"D", sideEffects:["Hot flashes","Blood clots (DVT/PE)","Uterine cancer risk","Joint pain"], interactions:["CYP2D6 inhibitors reduce efficacy (fluoxetine, paroxetine)","Warfarin"] },
  135: { pregnancyFDA:"C", sideEffects:["Dizziness","Hyponatremia","Double vision","Drowsiness"], interactions:["MAOIs","Carbamazepine","Valproate","Oral contraceptives (reduces efficacy)"] },
  136: { pregnancyFDA:"C", sideEffects:["Irritability / aggression (\"Keppra rage\")","Drowsiness","Infection","Behavioral changes"], interactions:["No major interactions — advantage over older anticonvulsants"] },
  137: { pregnancyFDA:"C", sideEffects:["Nausea","Diarrhea","Weight loss","Headache"], interactions:["CYP1A2 inhibitors (fluvoxamine, ciprofloxacin)"] },
  138: { pregnancyFDA:"C", sideEffects:["GI upset","Cardiovascular risk (COX-2 selective)","Edema","Hypertension"], interactions:["Warfarin","ACE inhibitors","Lithium"] },
  139: { pregnancyFDA:"C", sideEffects:["Hypocalcemia","Jaw osteonecrosis","Injection site pain","Atypical femur fractures (long-term)"], interactions:["Calcium supplements (mandatory co-prescribe)","Other osteoporosis drugs"] },
  140: { pregnancyFDA:"C", sideEffects:["Dizziness (benzonatate)","Drowsiness (DXM)","Nausea","Dependency (DXM at high doses)"], interactions:["MAOIs (DXM — serotonin syndrome)","Sigma receptor drugs"] },
  141: { pregnancyFDA:"C", sideEffects:["Bloating","Nausea","Diarrhea if overused","No electrolyte effects"], interactions:["May delay absorption of oral medications — separate by 1 hour"] },
  142: { pregnancyFDA:"C", sideEffects:["Nausea","Headache","Peripheral edema","Dizziness"], interactions:["Minimal — stays in GI tract"] },
  143: { pregnancyFDA:"C", sideEffects:["Sedation","Anticholinergic effects","Weight gain","QT prolongation","Constipation"], interactions:["MAOIs (serotonin syndrome)","CNS depressants","QT-prolonging drugs","CYP2D6 inhibitors"] },
  144: { pregnancyFDA:"C", sideEffects:["Dry mouth","Sedation","Constipation","Urinary retention"], interactions:["MAOIs","CYP2D6 inhibitors","QT-prolonging drugs"] },
  145: { pregnancyFDA:"C", sideEffects:["QT prolongation","Weight gain","Sedation","Dizziness"], interactions:["QT-prolonging drugs (significant)","CYP3A4 inhibitors","Antacids (reduce absorption)"] },
  146: { pregnancyFDA:"X", sideEffects:["Breast tenderness","VTE risk","Stroke risk","Uterine bleeding"], interactions:["CYP3A4 inducers","Thyroid medications","St. John's Wort"] },
  147: { pregnancyFDA:"X", sideEffects:["Breast tenderness","Skin reactions at patch site","Headache","Nausea"], interactions:["CYP3A4 inducers","Rifampin","St. John's Wort"] },
  148: { pregnancyFDA:"X", sideEffects:["Vaginal discharge","Vulvar irritation","DHEA systemic effects at higher doses"], interactions:["Hormone-sensitive medications"] },
  149: { pregnancyFDA:"C", sideEffects:["Iris/eyelid darkening","Increased eyelash length/thickness","Eye irritation"], interactions:["Other prostaglandin drops"] },
  150: { pregnancyFDA:"N", sideEffects:["Eye irritation","Discomfort on instillation","Altered taste (nasolacrimal drainage)"], interactions:["Minimal"] },
};

// Merge base drugs with metadata
function mergeWithMeta(drugList, metaMap) {
  return drugList.map((drug) => {
    const meta = metaMap[drug.id] || {};
    return {
      ...drug,
      pregnancyFDA: meta.pregnancyFDA || "N",
      sideEffects: meta.sideEffects || [],
      interactions: meta.interactions || [],
      supplements: drug.supplements.map((supp) => ({
        ...supp,
        meta: getSupplementMeta(supp.name),
      })),
    };
  });
}

export const allDrugs = [
  ...mergeWithMeta(baseDrugs, drugsMeta),
  ...mergeWithMeta(additionalDrugs, additionalDrugsMeta),
];

export { CATEGORIES };

export const FDA_PREGNANCY = {
  A: { label: "Cat. A", color: "fda-a", title: "Adequate studies show no fetal risk" },
  B: { label: "Cat. B", color: "fda-b", title: "Animal studies show no risk; no adequate human studies, or animal studies show risk but human studies do not" },
  C: { label: "Cat. C", color: "fda-c", title: "Animal studies show adverse effects; no adequate human studies. Use if benefits outweigh risks." },
  D: { label: "Cat. D", color: "fda-d", title: "Evidence of human fetal risk. Benefits may outweigh risks in serious conditions." },
  X: { label: "Cat. X", color: "fda-x", title: "Studies show fetal abnormalities. Risks outweigh any benefit. Contraindicated in pregnancy." },
  N: { label: "Not rated", color: "fda-n", title: "Not rated by FDA pregnancy category system" },
};
