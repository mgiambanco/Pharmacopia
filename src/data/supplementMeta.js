// Flat lookup keyed by supplement name (lowercase).
// Merges at render time so data isn't duplicated across 100+ drug entries.
// evidence: "RCT" | "Meta" | "Observational" | "Traditional"
// pregnancySafe: "Safe" | "Caution" | "Avoid" | "Unknown"

export const supplementMeta = {
  // ─── A ──────────────────────────────────────────────────────────────────
  "acupressure (p6 point)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "P6 acupressure nausea vomiting",
    sideEffects: ["Minor wrist pressure"],
    interactionWarnings: [],
  },
  "aged garlic extract": {
    evidence: "Meta", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "aged garlic extract blood pressure",
    sideEffects: ["Breath/body odor", "GI upset at high doses"],
    interactionWarnings: ["May potentiate anticoagulants (warfarin, aspirin) — monitor INR"],
  },
  "aloe vera juice": {
    evidence: "RCT", isFood: true, pregnancySafe: "Avoid",
    pubmedQuery: "aloe vera GERD acid reflux",
    sideEffects: ["Diarrhea at high doses", "Avoid if not decolorized (anthraquinone laxative)"],
    interactionWarnings: ["May lower blood glucose — monitor with antidiabetics"],
  },
  "alpha lipoic acid": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "alpha lipoic acid diabetic neuropathy",
    sideEffects: ["Nausea", "Skin rash at high doses", "Hypoglycemia risk in diabetics"],
    interactionWarnings: ["May lower blood glucose — reduce antidiabetic doses with guidance"],
  },
  "andrographis paniculata": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "andrographis respiratory infection",
    sideEffects: ["GI discomfort", "Bitter taste", "Headache"],
    interactionWarnings: ["May interact with immunosuppressants"],
  },
  "apple cider vinegar (diluted)": {
    evidence: "Observational", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "apple cider vinegar acid reflux GERD",
    sideEffects: ["Tooth enamel erosion if undiluted", "Throat irritation"],
    interactionWarnings: ["May lower blood glucose — monitor with antidiabetics"],
  },
  "artichoke leaf extract": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "artichoke leaf extract cholesterol",
    sideEffects: ["Gas", "Allergic reaction in those with Asteraceae allergy"],
    interactionWarnings: [],
  },
  "ashwagandha": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "ashwagandha KSM-66 cortisol anxiety",
    sideEffects: ["GI upset", "Drowsiness at high doses", "Rare thyroid stimulation"],
    interactionWarnings: [
      "May potentiate benzodiazepines and sedatives — additive CNS depression",
      "Thyroid-stimulating — caution with thyroid medications",
      "May lower blood sugar with antidiabetics",
    ],
  },
  "ashwagandha (ksm-66)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "ashwagandha KSM-66 randomized trial",
    sideEffects: ["GI upset", "Drowsiness", "Rare thyroid stimulation"],
    interactionWarnings: [
      "May potentiate benzodiazepines — additive sedation",
      "Thyroid-stimulating — caution with levothyroxine",
    ],
  },
  "ashwagandha root extract": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "ashwagandha sleep insomnia randomized trial",
    sideEffects: ["GI discomfort", "Drowsiness"],
    interactionWarnings: ["May potentiate sedatives and thyroid medications"],
  },
  "astaxanthin": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "astaxanthin skin aging oxidative stress",
    sideEffects: ["Orange skin tint at very high doses", "Generally very well tolerated"],
    interactionWarnings: [],
  },

  // ─── B ──────────────────────────────────────────────────────────────────
  "b-complex (b1, b6, b12)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "B vitamins peripheral neuropathy",
    sideEffects: ["Flushing with niacin forms", "Excess B6 (>200mg) can cause neuropathy"],
    interactionWarnings: [],
  },
  "bacopa monnieri": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "bacopa monnieri memory cognitive function",
    sideEffects: ["GI upset", "Dry mouth", "Fatigue (especially at high doses)"],
    interactionWarnings: [
      "May potentiate thyroid medications",
      "Possible additive effects with cholinergic drugs",
    ],
  },
  "benfotiamine (fat-soluble b1)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "benfotiamine diabetic neuropathy",
    sideEffects: ["Generally well tolerated", "Rare GI upset"],
    interactionWarnings: [],
  },
  "berberine": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "berberine type 2 diabetes blood glucose meta-analysis",
    sideEffects: ["GI discomfort", "Diarrhea at high doses", "Constipation initially"],
    interactionWarnings: [
      "Additive blood sugar lowering with insulin or sulfonylureas — hypoglycemia risk",
      "May affect CYP3A4 — potential interaction with cyclosporine, statins",
      "Avoid in pregnancy — uterine stimulant",
    ],
  },
  "beta-sitosterol": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "beta-sitosterol BPH urinary symptoms",
    sideEffects: ["Nausea", "Indigestion", "Gas"],
    interactionWarnings: [],
  },
  "betaine hcl (if low acid)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "betaine HCl hypochlorhydria GERD",
    sideEffects: ["Heartburn if taken without food", "Gastric irritation if stomach is already acidic"],
    interactionWarnings: ["Do not use with NSAIDs — increased GI bleeding risk"],
  },
  "bilberry extract": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "bilberry anthocyanosides retinal blood flow vision",
    sideEffects: ["Generally safe", "Mild GI upset"],
    interactionWarnings: ["May potentiate anticoagulants at high doses"],
  },
  "biotin (high-dose)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "biotin hair growth alopecia",
    sideEffects: ["High doses interfere with thyroid and troponin lab tests — inform your doctor"],
    interactionWarnings: ["Interferes with biotin-based laboratory assays (troponin, TSH) — inform lab"],
  },
  "bitter melon extract": {
    evidence: "RCT", isFood: true, pregnancySafe: "Avoid",
    pubmedQuery: "bitter melon Momordica charantia diabetes",
    sideEffects: ["GI cramping", "Hypoglycemia risk", "Headache"],
    interactionWarnings: ["Potentiates antidiabetic drugs — monitor glucose closely"],
  },
  "black cohosh (actaea racemosa)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "black cohosh menopause hot flashes",
    sideEffects: ["Rare hepatotoxicity — monitor liver enzymes", "GI upset", "Headache"],
    interactionWarnings: [
      "Potential estrogenic activity — caution with hormone-sensitive cancers",
      "Rare hepatotoxicity — avoid with hepatotoxic drugs",
    ],
  },
  "black seed oil (nigella sativa)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "Nigella sativa thymoquinone allergic rhinitis",
    sideEffects: ["GI discomfort", "Hypotension at high doses"],
    interactionWarnings: ["May enhance anticoagulant effects", "May lower blood pressure additively"],
  },
  "boswellia serrata": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "Boswellia serrata AKBA inflammation arthritis",
    sideEffects: ["GI discomfort", "Nausea", "Diarrhea"],
    interactionWarnings: [],
  },
  "boswellia serrata (akba)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "AKBA Boswellia 5-LOX inhibitor arthritis",
    sideEffects: ["GI discomfort", "Rare allergic reaction"],
    interactionWarnings: [],
  },
  "bromelain": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "bromelain anti-inflammatory sinusitis",
    sideEffects: ["GI upset", "Allergic reaction (pineapple allergy)"],
    interactionWarnings: ["Potentiates anticoagulants — monitor INR"],
  },
  "bugleweed (lycopus europaeus)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Lycopus europaeus hyperthyroidism TSH",
    sideEffects: ["May cause hypothyroidism if overused", "GI discomfort"],
    interactionWarnings: ["Interacts with thyroid medications — use only with provider supervision"],
  },
  "butterbur extract": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "butterbur Petasites migraine prevention",
    sideEffects: ["Burping", "GI upset", "Must use PA-free form (pyrrolizidine alkaloids are hepatotoxic)"],
    interactionWarnings: ["Use only PA-free certified extract"],
  },
  "butterbur (pa-free)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "butterbur Ze339 allergic rhinitis",
    sideEffects: ["Belching", "GI upset — take with meals"],
    interactionWarnings: ["Only PA-free extracts are safe; non-certified products are hepatotoxic"],
  },

  // ─── C ──────────────────────────────────────────────────────────────────
  "calcium (mchc or citrate)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "calcium supplementation bone density osteoporosis",
    sideEffects: ["Constipation", "Kidney stones at high doses", "Cardiovascular risk if overused"],
    interactionWarnings: [
      "May interfere with absorption of thyroid medication — take 4+ hours apart",
      "May reduce absorption of bisphosphonates — take separately",
    ],
  },
  "calcium carbonate": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "calcium carbonate antacid heartburn",
    sideEffects: ["Constipation", "Bloating", "Rebound acid secretion with chronic use"],
    interactionWarnings: ["Reduces absorption of fluoroquinolones, tetracyclines"],
  },
  "carnitine (l-carnitine)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "L-carnitine hyperthyroidism weight loss",
    sideEffects: ["GI discomfort", "Fishy body odor", "Nausea"],
    interactionWarnings: ["May interact with thyroid medications"],
  },
  "cbd (cannabidiol)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "CBD cannabidiol sleep anxiety insomnia",
    sideEffects: ["Drowsiness", "Diarrhea", "Liver enzyme elevation at high doses"],
    interactionWarnings: [
      "Inhibits CYP3A4 — raises blood levels of many drugs including warfarin, SSRIs",
      "Additive sedation with benzodiazepines and sleep medications",
    ],
  },
  "celery seed extract": {
    evidence: "Observational", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "celery seed 3-n-butylphthalide blood pressure",
    sideEffects: ["Photosensitivity", "GI upset"],
    interactionWarnings: ["May potentiate antihypertensives and anticoagulants"],
  },
  "ceylon cinnamon": {
    evidence: "RCT", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "Ceylon cinnamon fasting blood glucose type 2 diabetes",
    sideEffects: ["Liver damage at high doses of Cassia cinnamon (coumarin) — use Ceylon variety"],
    interactionWarnings: ["May lower blood glucose — monitor with antidiabetic medications"],
  },
  "chasteberry (vitex agnus-castus)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Vitex agnus-castus PMS progesterone prolactin",
    sideEffects: ["Nausea", "Headache", "Acne", "Menstrual irregularity initially"],
    interactionWarnings: [
      "Interacts with dopamine agonists/antagonists (antipsychotics, metoclopramide)",
      "May reduce effectiveness of hormone therapy",
    ],
  },
  "chitosan": {
    evidence: "Meta", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "chitosan dietary fat absorption weight loss",
    sideEffects: ["GI discomfort", "Constipation", "Allergy in shellfish-sensitive individuals"],
    interactionWarnings: ["Reduces fat-soluble vitamin absorption — supplement separately"],
  },
  "chromium picolinate": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "chromium picolinate insulin sensitivity diabetes",
    sideEffects: ["Headache", "Insomnia", "Irritability at very high doses"],
    interactionWarnings: ["May lower blood glucose additively with antidiabetics"],
  },
  "coenzyme q10": {
    evidence: "Meta", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "CoQ10 heart failure blood pressure statin myopathy",
    sideEffects: ["Nausea", "GI upset", "Insomnia if taken late in the day"],
    interactionWarnings: [
      "May reduce warfarin effectiveness — monitor INR",
      "Additive blood pressure lowering with antihypertensives",
    ],
  },
  "colchicine": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "colchicine gout uric acid",
    sideEffects: ["GI discomfort", "Diarrhea", "Nausea"],
    interactionWarnings: [],
  },
  "collagen peptides": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "collagen peptides bone density skin elasticity",
    sideEffects: ["GI upset", "Allergic reaction if fish or egg sourced"],
    interactionWarnings: [],
  },
  "collagen peptides (type i)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "collagen type I bone density osteoporosis",
    sideEffects: ["Generally well tolerated", "GI discomfort"],
    interactionWarnings: [],
  },
  "cordyceps mushroom": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "Cordyceps ATP exercise capacity COPD",
    sideEffects: ["Dry mouth", "Nausea", "GI discomfort"],
    interactionWarnings: ["May interact with immunosuppressants"],
  },
  "coq10": {
    evidence: "Meta", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "CoQ10 ubiquinol heart failure statin",
    sideEffects: ["Nausea", "GI upset", "Insomnia"],
    interactionWarnings: ["May reduce warfarin efficacy — monitor INR"],
  },
  "curcumin phytosome": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "curcumin phytosome Meriva osteoarthritis knee",
    sideEffects: ["GI discomfort at high doses", "Blood thinning"],
    interactionWarnings: ["May potentiate anticoagulants and antiplatelets"],
  },
  "curcumin phytosome (meriva)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "Meriva curcumin phytosome celecoxib comparison",
    sideEffects: ["GI upset at high doses"],
    interactionWarnings: ["Potentiates anticoagulants"],
  },

  // ─── D ──────────────────────────────────────────────────────────────────
  "d-aspartic acid": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "D-aspartic acid testosterone LH",
    sideEffects: ["Irritability", "Acne", "May not work in men with normal T"],
    interactionWarnings: [],
  },
  "d-mannose": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "D-mannose UTI E coli prevention",
    sideEffects: ["GI bloating at high doses", "Diarrhea"],
    interactionWarnings: [],
  },
  "dandelion root extract": {
    evidence: "Observational", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "dandelion root diuretic potassium",
    sideEffects: ["Allergic reaction in those with Asteraceae allergy", "GI discomfort"],
    interactionWarnings: ["Potassium-sparing but large doses may affect electrolytes"],
  },
  "dandelion leaf": {
    evidence: "Observational", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "dandelion leaf diuretic",
    sideEffects: ["Allergic reaction", "Heartburn"],
    interactionWarnings: ["Potentiates diuretic medications"],
  },
  "dgl licorice": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "DGL licorice deglycyrrhizinated GERD peptic ulcer",
    sideEffects: ["Generally safe in DGL form (glycyrrhizin removed)", "Rare: GI discomfort"],
    interactionWarnings: [],
  },
  "dgl licorice (deglycyrrhizinated)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "deglycyrrhizinated licorice gastric mucosa",
    sideEffects: ["DGL form is safe; regular licorice raises blood pressure — not DGL"],
    interactionWarnings: [],
  },
  "dhea": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "DHEA erectile dysfunction sexual function",
    sideEffects: ["Acne", "Oily skin", "Hair loss", "Mood changes"],
    interactionWarnings: [
      "Converts to estrogen and testosterone — caution with hormone-sensitive conditions",
      "May interact with insulin and antidiabetics",
    ],
  },
  "digestive enzymes": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "digestive enzymes GERD indigestion",
    sideEffects: ["Nausea", "Diarrhea", "Abdominal cramping at high doses"],
    interactionWarnings: [],
  },
  "dim (diindolylmethane)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "DIM diindolylmethane estrogen metabolism acne",
    sideEffects: ["Urine color change (dark)", "Headache", "Gas"],
    interactionWarnings: ["Affects estrogen metabolism — caution with hormone therapy"],
  },
  "dlpa (dl-phenylalanine)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "DLPA phenylalanine dopamine depression",
    sideEffects: ["Anxiety", "Hypertension at high doses", "Insomnia"],
    interactionWarnings: [
      "Do not use with MAOIs — risk of hypertensive crisis",
      "May interact with levodopa",
    ],
  },
  "dmae (dimethylaminoethanol)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "DMAE acetylcholine cognitive ADHD",
    sideEffects: ["Muscle tension", "Insomnia", "Irritability at high doses"],
    interactionWarnings: ["Avoid with anticholinergic drugs"],
  },

  // ─── E-F ─────────────────────────────────────────────────────────────────
  "elderberry extract": {
    evidence: "RCT", isFood: true, pregnancySafe: "Unknown",
    pubmedQuery: "elderberry Sambucus upper respiratory infection",
    sideEffects: ["GI upset", "Allergic reaction (uncooked berries are toxic)"],
    interactionWarnings: ["Immune stimulating — caution with immunosuppressants"],
  },
  "evening primrose oil": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "evening primrose oil GLA eczema atopic dermatitis",
    sideEffects: ["GI discomfort", "Headache", "May lower seizure threshold"],
    interactionWarnings: [
      "Potentiates anticoagulants",
      "Lowers seizure threshold with phenothiazines",
    ],
  },
  "fadogia agrestis": {
    evidence: "Traditional", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Fadogia agrestis testosterone Leydig",
    sideEffects: ["Limited human safety data", "Potential testicular toxicity at high doses in animal studies"],
    interactionWarnings: ["Limited data — use with caution"],
  },
  "fat-soluble vitamins (a, d, e, k)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "fat soluble vitamins ADEK deficiency",
    sideEffects: ["Vitamin A toxicity at very high doses", "Vitamin D toxicity above 10,000 IU without monitoring"],
    interactionWarnings: ["Vitamin K reduces warfarin efficacy — separate from orlistat by 2 hours"],
  },
  "fenugreek seed extract": {
    evidence: "RCT", isFood: true, pregnancySafe: "Avoid",
    pubmedQuery: "fenugreek 4-hydroxyisoleucine insulin secretion diabetes",
    sideEffects: ["Maple syrup odor in sweat/urine", "GI upset", "Diarrhea"],
    interactionWarnings: ["Lowers blood glucose — additive with antidiabetics", "Avoid in pregnancy — uterine stimulant"],
  },
  "feverfew (dried leaf)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "feverfew parthenolide migraine prevention",
    sideEffects: ["Mouth ulcers (fresh leaf)", "Rebound headache on discontinuation", "GI upset"],
    interactionWarnings: ["Potentiates anticoagulants and NSAIDs"],
  },
  "fish oil / omega-3 epa": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "EPA fish oil psoriasis inflammation",
    sideEffects: ["Fishy burps", "GI upset", "Blood thinning at high doses"],
    interactionWarnings: ["Potentiates anticoagulants at doses >3g/day — monitor INR"],
  },
  "flaxseed (ground)": {
    evidence: "RCT", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "ground flaxseed constipation cholesterol",
    sideEffects: ["Bloating", "GI discomfort", "Phytoestrogen effects at high doses"],
    interactionWarnings: ["Take with plenty of water to prevent choking/obstruction"],
  },
  "folate (methylfolate)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "methylfolate 5-MTHF restless legs folate deficiency",
    sideEffects: ["May mask B12 deficiency symptoms", "Rare: irritability or anxiety"],
    interactionWarnings: ["High-dose folate may reduce effectiveness of methotrexate"],
  },
  "folate (5-mthf)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "5-methyltetrahydrofolate methotrexate toxicity",
    sideEffects: ["Generally safe", "May unmask B12 deficiency neurological symptoms"],
    interactionWarnings: ["May reduce methotrexate antiproliferative effect — prescribed together"],
  },

  // ─── G ──────────────────────────────────────────────────────────────────
  "gaba": {
    evidence: "Observational", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "GABA supplement anxiety sleep",
    sideEffects: ["Drowsiness", "Tingling sensation at high doses"],
    interactionWarnings: ["Additive CNS depression with benzodiazepines and alcohol"],
  },
  "garcinia cambogia (hca)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Garcinia cambogia HCA weight loss",
    sideEffects: ["Liver toxicity at high doses", "GI discomfort", "Headache"],
    interactionWarnings: ["Serotonin toxicity risk with SSRIs", "Avoid with statins (liver risk)"],
  },
  "ginger root": {
    evidence: "Meta", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "ginger nausea vomiting pregnancy PONV",
    sideEffects: ["Heartburn", "GI upset", "Blood thinning at high doses"],
    interactionWarnings: ["May potentiate anticoagulants and antiplatelets at high doses"],
  },
  "ginkgo biloba": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Ginkgo biloba circulation platelet aggregation",
    sideEffects: ["Headache", "GI upset", "Increased bleeding risk"],
    interactionWarnings: [
      "Potentiates anticoagulants and antiplatelets — significant bleeding risk",
      "May reduce effectiveness of anticonvulsants",
      "Do not use 2 weeks before surgery",
    ],
  },
  "glucomannan": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "glucomannan weight loss satiety viscous fiber",
    sideEffects: ["Bloating", "Flatulence", "Esophageal blockage if not taken with water"],
    interactionWarnings: ["May reduce absorption of oral medications — take separately by 1 hour"],
  },
  "glycine": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "glycine sleep REM latency body temperature",
    sideEffects: ["Generally very well tolerated", "Rare: GI discomfort"],
    interactionWarnings: [],
  },
  "goldenseal (berberine alkaloids)": {
    evidence: "Traditional", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "goldenseal berberine antimicrobial",
    sideEffects: ["GI upset", "Liver toxicity with prolonged use"],
    interactionWarnings: [
      "Strong CYP3A4 inhibitor — raises levels of many drugs",
      "Avoid in pregnancy — uterine stimulant",
    ],
  },
  "green tea extract (egcg)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "EGCG green tea extract thermogenesis weight loss",
    sideEffects: ["Insomnia", "Liver toxicity at high doses on empty stomach", "GI upset"],
    interactionWarnings: [
      "Inhibits COMT — may interact with stimulants and some cardiovascular drugs",
      "Take with food to reduce hepatotoxicity risk",
    ],
  },
  "gymnema sylvestre": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "Gymnema sylvestre blood sugar insulin diabetes",
    sideEffects: ["Hypoglycemia if taken with antidiabetics", "GI upset"],
    interactionWarnings: ["Additive blood sugar lowering with insulin and sulfonylureas"],
  },

  // ─── H-I ─────────────────────────────────────────────────────────────────
  "hawthorn berry": {
    evidence: "Meta", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "hawthorn berry Crataegus heart failure blood pressure",
    sideEffects: ["Nausea", "GI upset", "Dizziness at high doses"],
    interactionWarnings: [
      "Additive effects with antihypertensives and digoxin",
      "May enhance effects of nitrates",
    ],
  },
  "hawthorn berry extract": {
    evidence: "Meta", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "hawthorn extract heart failure SPICE trial",
    sideEffects: ["Nausea", "Dizziness", "Palpitations at high doses"],
    interactionWarnings: ["Potentiates cardiac glycosides and antihypertensives"],
  },
  "hibiscus tea": {
    evidence: "RCT", isFood: true, pregnancySafe: "Avoid",
    pubmedQuery: "hibiscus tea blood pressure ACE inhibitor",
    sideEffects: ["May lower blood pressure excessively with antihypertensives"],
    interactionWarnings: ["Potentiates antihypertensive medications — monitor BP"],
  },
  "huperzine a": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "huperzine A acetylcholinesterase Alzheimer's memory",
    sideEffects: ["Nausea", "Diarrhea", "Bradycardia at high doses"],
    interactionWarnings: [
      "Do not combine with Alzheimer's drugs (donepezil, rivastigmine) — additive AChE inhibition",
      "Potentiates anticholinesterase insecticide toxicity",
    ],
  },

  // ─── I-K ─────────────────────────────────────────────────────────────────
  "iberogast (stw5)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "Iberogast STW5 functional dyspepsia IBS",
    sideEffects: ["Rare hepatotoxicity (greater celandine ingredient)"],
    interactionWarnings: [],
  },
  "inositol (myo-inositol)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "myo-inositol insulin resistance PCOS GLP-1",
    sideEffects: ["Nausea", "GI discomfort at high doses"],
    interactionWarnings: ["May lower blood glucose with antidiabetics"],
  },
  "inositol + chromium": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "inositol chromium metabolic syndrome insulin",
    sideEffects: ["GI discomfort", "Headache"],
    interactionWarnings: ["Additive glucose lowering — monitor with antidiabetics"],
  },
  "iodine + iodide (lugol's)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "iodine thyroid synthesis deficiency",
    sideEffects: ["Thyrotoxicosis if overused", "Acne", "GI upset"],
    interactionWarnings: ["Interacts with thyroid medications — use only under supervision if on levothyroxine"],
  },
  "iron (ferrous bisglycinate)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "iron deficiency ferritin restless legs RLS",
    sideEffects: ["Constipation", "Dark stools", "GI upset — take with food"],
    interactionWarnings: [
      "Reduces absorption of levothyroxine and antibiotics — separate by 4+ hours",
      "Inhibits absorption of quinolones and tetracyclines",
    ],
  },
  "iron bisglycinate": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "iron bisglycinate ferritin absorption",
    sideEffects: ["Constipation", "Dark stools"],
    interactionWarnings: ["Reduces absorption of thyroid medications and some antibiotics — take separately"],
  },
  "iron (if ferritin <30 ng/ml)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "iron deficiency ADHD dopamine",
    sideEffects: ["Constipation", "Dark stools", "GI upset"],
    interactionWarnings: ["Reduces absorption of fluoroquinolones, tetracyclines, levothyroxine"],
  },
  "iron + vitamin c": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "iron absorption vitamin C ascorbic acid",
    sideEffects: ["GI upset", "Constipation"],
    interactionWarnings: ["High-dose vitamin C + iron increases iron absorption — monitor in hemochromatosis"],
  },
  "kava root extract": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "kava kavalactones anxiety GABA",
    sideEffects: ["Liver toxicity with heavy/long-term use", "Scaly skin rash", "Sedation"],
    interactionWarnings: [
      "Additive CNS depression with benzodiazepines, alcohol, and opioids",
      "Hepatotoxic — avoid with alcohol and other hepatotoxic drugs",
      "Not for daily use >4 weeks without break",
    ],
  },
  "kava extract": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "kava Piper methysticum anxiety GAD",
    sideEffects: ["Liver toxicity with prolonged use", "Dermopathy at high doses"],
    interactionWarnings: ["Additive with benzodiazepines and alcohol — hepatotoxicity risk"],
  },

  // ─── L ──────────────────────────────────────────────────────────────────
  "l-arginine": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "L-arginine nitric oxide blood pressure",
    sideEffects: ["GI discomfort", "Diarrhea at high doses", "May worsen herpes outbreaks"],
    interactionWarnings: [
      "Additive blood pressure lowering — monitor with antihypertensives",
      "May potentiate nitrate medications (sildenafil interaction risk)",
    ],
  },
  "l-carnitine": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "L-carnitine fatty acid oxidation energy",
    sideEffects: ["Fishy body odor", "GI discomfort", "Nausea"],
    interactionWarnings: [],
  },
  "l-citrulline": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "L-citrulline nitric oxide erectile dysfunction",
    sideEffects: ["GI discomfort", "Headache"],
    interactionWarnings: ["Additive vasodilation with PDE5 inhibitors and antihypertensives"],
  },
  "l-theanine": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "L-theanine anxiety alpha waves sleep",
    sideEffects: ["Drowsiness at high doses", "Headache"],
    interactionWarnings: ["Additive sedation with CNS depressants"],
  },
  "l-tryptophan": {
    evidence: "RCT", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "L-tryptophan serotonin sleep depression",
    sideEffects: ["Drowsiness", "GI discomfort", "EMS risk with impure sources (historical)"],
    interactionWarnings: [
      "Serotonin syndrome risk with SSRIs, MAOIs, tramadol — do not combine",
    ],
  },
  "l-tyrosine": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "L-tyrosine dopamine norepinephrine stress",
    sideEffects: ["Anxiety", "Hypertension", "Insomnia at high doses"],
    interactionWarnings: [
      "Do not use with MAOIs — hypertensive crisis risk",
      "May interact with levodopa (competition for absorption)",
    ],
  },
  "lemon balm extract": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "Melissa officinalis lemon balm anxiety GABA",
    sideEffects: ["Drowsiness", "Nausea", "May reduce thyroid hormone activity"],
    interactionWarnings: [
      "Additive sedation with benzodiazepines",
      "May inhibit TSH — caution with thyroid medications",
    ],
  },
  "lion's mane mushroom": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "Hericium erinaceus NGF nerve growth factor cognition",
    sideEffects: ["Rare allergic reaction", "GI discomfort", "Itching"],
    interactionWarnings: ["May interact with anticoagulants at high doses"],
  },
  "lion's mane": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "lion's mane hericenone erinacine ADHD cognition",
    sideEffects: ["Rare allergic reaction", "GI discomfort"],
    interactionWarnings: [],
  },
  "lion's mane + rhodiola stack": {
    evidence: "Observational", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "lion's mane rhodiola ADHD nootropic",
    sideEffects: ["Stimulating — may cause insomnia if taken late"],
    interactionWarnings: [],
  },
  "lithium orotate": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "lithium orotate mood low dose neuroprotective",
    sideEffects: ["Nausea at high doses", "Tremor", "Thyroid and kidney effects at very high doses"],
    interactionWarnings: ["Do not combine with prescription lithium carbonate"],
  },
  "luteolin": {
    evidence: "Observational", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "luteolin anti-inflammatory neuroprotection",
    sideEffects: ["Generally well tolerated", "GI discomfort"],
    interactionWarnings: [],
  },
  "lutein + zeaxanthin": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "lutein zeaxanthin macular degeneration AMD",
    sideEffects: ["Skin yellowing at very high doses"],
    interactionWarnings: [],
  },

  // ─── M ──────────────────────────────────────────────────────────────────
  "maca root": {
    evidence: "RCT", isFood: true, pregnancySafe: "Unknown",
    pubmedQuery: "maca Lepidium meyenii menopause sexual function",
    sideEffects: ["GI discomfort", "Insomnia at high doses"],
    interactionWarnings: [],
  },
  "maca root (lepidium meyenii)": {
    evidence: "RCT", isFood: true, pregnancySafe: "Unknown",
    pubmedQuery: "maca root libido sexual dysfunction",
    sideEffects: ["GI discomfort", "Insomnia"],
    interactionWarnings: [],
  },
  "magnesium": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium supplementation blood pressure anxiety",
    sideEffects: ["Diarrhea at high doses", "GI cramping (oxide form)"],
    interactionWarnings: [
      "Reduces absorption of fluoroquinolones, tetracyclines — separate by 2+ hours",
      "Additive blood pressure lowering",
      "Reduces absorption of bisphosphonates",
    ],
  },
  "magnesium (high-dose)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium migraine prevention RCT",
    sideEffects: ["Diarrhea", "GI discomfort"],
    interactionWarnings: ["Reduces absorption of some antibiotics"],
  },
  "magnesium citrate": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium citrate constipation IBS-C",
    sideEffects: ["Diarrhea", "Electrolyte imbalance at very high doses"],
    interactionWarnings: ["May reduce absorption of fluoroquinolones and tetracyclines"],
  },
  "magnesium glycinate": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium glycinate sleep anxiety muscle",
    sideEffects: ["Diarrhea at excessive doses", "Drowsiness"],
    interactionWarnings: ["Reduces absorption of some antibiotics — separate by 2 hours"],
  },
  "magnesium glycinate / threonate": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium brain cognition anxiety sleep",
    sideEffects: ["Diarrhea at high doses"],
    interactionWarnings: [],
  },
  "magnesium iv/oral": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium asthma bronchospasm emergency",
    sideEffects: ["IV: hypotension, bradycardia if given too fast"],
    interactionWarnings: ["Additive muscle relaxant effects with neuromuscular blockers"],
  },
  "magnesium l-threonate": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "magnesium L-threonate brain synaptic density cognition",
    sideEffects: ["Headache initially", "Drowsiness"],
    interactionWarnings: [],
  },
  "magnesium malate": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium malate RLS restless legs",
    sideEffects: ["Diarrhea at high doses"],
    interactionWarnings: [],
  },
  "magnesium orotate": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium orotate heart failure cardiac",
    sideEffects: ["GI discomfort", "Diarrhea"],
    interactionWarnings: [],
  },
  "magnesium oxide": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium oxide constipation osmotic laxative",
    sideEffects: ["Diarrhea (intended laxative effect)", "Poor bioavailability for systemic needs"],
    interactionWarnings: [],
  },
  "magnesium taurate": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium taurate cardiac arrhythmia",
    sideEffects: ["Diarrhea at high doses"],
    interactionWarnings: [],
  },
  "magnesium + b6": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "magnesium B6 ADHD hyperactivity children",
    sideEffects: ["Diarrhea at high doses", "B6 neuropathy >200mg"],
    interactionWarnings: [],
  },
  "marshmallow root": {
    evidence: "Traditional", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "marshmallow root Althaea officinalis mucilage GI",
    sideEffects: ["Generally very safe", "Rare: GI discomfort"],
    interactionWarnings: ["May slow absorption of other drugs taken simultaneously — separate by 2 hours"],
  },
  "melatonin": {
    evidence: "Meta", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "melatonin sleep onset latency RCT meta-analysis",
    sideEffects: ["Drowsiness", "Grogginess next morning", "Vivid dreams", "Headache"],
    interactionWarnings: [
      "Additive sedation with CNS depressants",
      "May potentiate anticoagulants",
    ],
  },
  "melatonin (fast-release)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "melatonin sleep onset fast release",
    sideEffects: ["Drowsiness", "Grogginess", "Headache"],
    interactionWarnings: ["Additive sedation with sleep medications"],
  },
  "milk thistle (silymarin)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "silymarin milk thistle hepatoprotection liver",
    sideEffects: ["GI discomfort", "Laxative effect", "Allergic reaction (Asteraceae family)"],
    interactionWarnings: ["Inhibits CYP3A4 — may raise levels of some drugs"],
  },
  "mucuna pruriens (l-dopa)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Mucuna pruriens L-DOPA Parkinson's dyskinesia",
    sideEffects: ["Nausea", "Dyskinesia at high doses", "GI upset"],
    interactionWarnings: [
      "Serotonin syndrome risk with MAOIs",
      "Additive with levodopa medications — risk of overdose",
    ],
  },

  // ─── N ──────────────────────────────────────────────────────────────────
  "n-acetylcysteine (nac)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "NAC N-acetylcysteine glutathione oxidative stress",
    sideEffects: ["GI upset", "Nausea", "Rare: bronchospasm"],
    interactionWarnings: ["May potentiate nitroglycerin causing severe hypotension"],
  },
  "nac": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "N-acetylcysteine NAC psychiatric schizophrenia antioxidant",
    sideEffects: ["GI upset", "Nausea"],
    interactionWarnings: ["May potentiate nitroglycerate vasodilators"],
  },
  "nac (n-acetylcysteine)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "NAC acetylcysteine Parkinson's COPD liver",
    sideEffects: ["GI upset", "Nausea"],
    interactionWarnings: [],
  },
  "nattokinase": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "nattokinase fibrinolytic blood pressure cardiovascular",
    sideEffects: ["Increased bleeding risk"],
    interactionWarnings: ["Potentiates anticoagulants (warfarin, apixaban) — avoid combining without MD supervision"],
  },
  "niacin (b3)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "niacin HDL triglycerides dyslipidemia",
    sideEffects: ["Flushing", "Liver toxicity at high doses", "GI upset", "Hyperglycemia"],
    interactionWarnings: [
      "Enhances statin myopathy risk at high doses",
      "May worsen blood glucose control in diabetes",
    ],
  },

  // ─── O-P ─────────────────────────────────────────────────────────────────
  "olive leaf extract": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "olive leaf oleuropein blood pressure ACE",
    sideEffects: ["GI discomfort", "Headache"],
    interactionWarnings: ["Additive blood pressure lowering with antihypertensives"],
  },
  "omega-3 (epa+dha)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "omega-3 EPA DHA cardiovascular inflammation",
    sideEffects: ["Fishy burps", "GI upset", "Mild blood thinning"],
    interactionWarnings: ["Potentiates anticoagulants at >3g/day"],
  },
  "omega-3 (epa dominant)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "EPA omega-3 depression inflammation meta-analysis",
    sideEffects: ["Fishy burps", "GI upset"],
    interactionWarnings: ["Mild anticoagulant effect at high doses"],
  },
  "omega-3 dha": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "DHA docosahexaenoic acid brain Alzheimer's",
    sideEffects: ["Fishy aftertaste", "GI upset"],
    interactionWarnings: [],
  },
  "omega-3 dha + epa": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "DHA EPA omega-3 bipolar depression neuroprotection",
    sideEffects: ["Fishy burps", "Mild anticoagulation"],
    interactionWarnings: ["Mild anticoagulant — monitor with warfarin"],
  },
  "omega-3 epa+dha": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "omega-3 fatty acids meta-analysis RCT",
    sideEffects: ["Fishy burps", "GI upset", "Blood thinning"],
    interactionWarnings: ["Potentiates anticoagulants at doses above 3g/day"],
  },
  "oregano oil (carvacrol)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "oregano oil carvacrol antimicrobial MRSA",
    sideEffects: ["GI burning/irritation", "Allergic reaction", "Liver stress at high doses"],
    interactionWarnings: ["Potentiates anticoagulants", "Avoid in pregnancy — uterine stimulant"],
  },

  // ─── P ──────────────────────────────────────────────────────────────────
  "passionflower extract": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "passionflower Passiflora anxiety GABA",
    sideEffects: ["Drowsiness", "Dizziness"],
    interactionWarnings: ["Additive sedation with CNS depressants and benzodiazepines"],
  },
  "pea (palmitoylethanolamide)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "PEA palmitoylethanolamide neuropathic pain endocannabinoid",
    sideEffects: ["Generally very well tolerated", "Mild GI discomfort"],
    interactionWarnings: [],
  },
  "peppermint oil (enteric-coated)": {
    evidence: "Meta", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "peppermint oil IBS irritable bowel syndrome",
    sideEffects: ["Heartburn if not enteric-coated", "Perianal burning"],
    interactionWarnings: ["Inhibits CYP3A4 — may raise levels of some drugs"],
  },
  "phosphatidylcholine": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "phosphatidylcholine choline acetylcholine cognition",
    sideEffects: ["GI upset", "Fishy body odor at high doses"],
    interactionWarnings: [],
  },
  "phosphatidylserine": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "phosphatidylserine ADHD cognition cortisol",
    sideEffects: ["GI discomfort", "Insomnia at high doses"],
    interactionWarnings: ["Additive blood-thinning with anticoagulants at high doses"],
  },
  "phytoestrogens (soy isoflavones)": {
    evidence: "Meta", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "soy isoflavones genistein menopause hot flashes",
    sideEffects: ["Bloating", "GI discomfort", "May affect thyroid (separate from levothyroxine)"],
    interactionWarnings: [
      "Caution with hormone-sensitive cancers (breast, uterine)",
      "Reduces levothyroxine absorption — separate by 4 hours",
    ],
  },
  "plant sterols": {
    evidence: "Meta", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "plant sterols phytosterols LDL cholesterol",
    sideEffects: ["GI discomfort", "Reduces fat-soluble vitamin absorption with high doses"],
    interactionWarnings: ["May reduce absorption of fat-soluble vitamins"],
  },
  "potassium": {
    evidence: "Meta", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "potassium blood pressure hypertension",
    sideEffects: ["Hyperkalemia if overused (cardiac arrhythmia)", "GI upset in supplement form"],
    interactionWarnings: [
      "Hyperkalemia risk with ACE inhibitors, ARBs, potassium-sparing diuretics",
      "Avoid high-dose supplements with potassium-sparing drugs without monitoring",
    ],
  },
  "potassium + magnesium": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "potassium magnesium electrolyte diuretic",
    sideEffects: ["Hyperkalemia risk if kidneys are impaired"],
    interactionWarnings: ["Hyperkalemia risk with ACE inhibitors, ARBs"],
  },
  "probiotics (multi-strain)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "probiotics gut microbiome IBS Lactobacillus",
    sideEffects: ["Gas", "Bloating initially", "Rare infections in immunocompromised"],
    interactionWarnings: ["Immunostimulating — caution with immunosuppressants in very rare cases"],
  },
  "probiotics": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "probiotics Lactobacillus gut microbiome",
    sideEffects: ["Initial gas and bloating"],
    interactionWarnings: [],
  },
  "probiotics + prebiotics": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "synbiotics probiotics prebiotics gut health",
    sideEffects: ["Initial gas and bloating"],
    interactionWarnings: [],
  },
  "probiotics (bifidobacterium)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "Bifidobacterium longum IBS-C constipation",
    sideEffects: ["Initial gas"],
    interactionWarnings: [],
  },
  "probiotics (l. rhamnosus gg)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "Lactobacillus rhamnosus GG eczema atopic dermatitis",
    sideEffects: ["Generally very safe"],
    interactionWarnings: [],
  },
  "probiotics (saccharomyces boulardii)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "Saccharomyces boulardii antibiotic-associated diarrhea C. diff",
    sideEffects: ["Generally safe", "Fungemia risk in central line patients"],
    interactionWarnings: ["Antifungals will kill S. boulardii"],
  },
  "psyllium husk": {
    evidence: "Meta", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "psyllium husk fiber constipation IBS cholesterol",
    sideEffects: ["Bloating", "GI discomfort", "Esophageal obstruction if insufficient water"],
    interactionWarnings: ["Reduces absorption of oral medications taken simultaneously — separate by 2+ hours"],
  },
  "pumpkin seed oil": {
    evidence: "RCT", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "pumpkin seed oil DHT alopecia BPH",
    sideEffects: ["Generally very well tolerated"],
    interactionWarnings: [],
  },
  "pycnogenol (french maritime pine bark)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "Pycnogenol procyanidins nitric oxide erectile function",
    sideEffects: ["GI upset", "Dizziness", "Headache"],
    interactionWarnings: ["Potentiates anticoagulants"],
  },
  "pygeum africanum bark": {
    evidence: "Meta", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "Pygeum africanum BPH prostate urinary",
    sideEffects: ["GI discomfort", "Nausea"],
    interactionWarnings: [],
  },

  // ─── Q-R ─────────────────────────────────────────────────────────────────
  "quercetin": {
    evidence: "Meta", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "quercetin mast cell allergy anti-inflammatory",
    sideEffects: ["Headache", "GI upset", "Rare: kidney toxicity at very high doses"],
    interactionWarnings: [
      "May inhibit CYP3A4 and P-glycoprotein — raises levels of some drugs",
      "Potentiates anticoagulants",
    ],
  },
  "quercetin + bromelain": {
    evidence: "Observational", isFood: false, pregnancySafe: "Caution",
    pubmedQuery: "quercetin bromelain allergy bioavailability",
    sideEffects: ["GI upset", "Allergic reaction (pineapple allergy for bromelain)"],
    interactionWarnings: ["Potentiates anticoagulants"],
  },
  "red clover isoflavones": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "red clover isoflavones menopause hot flashes",
    sideEffects: ["GI discomfort", "May affect hormone-sensitive conditions"],
    interactionWarnings: ["Caution with hormone-sensitive cancers and hormone medications"],
  },
  "red ginseng (korean)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Korean red ginseng erectile dysfunction ginsenosides",
    sideEffects: ["Insomnia", "Headache", "GI upset", "Hypertension at high doses"],
    interactionWarnings: [
      "May interact with warfarin — monitor INR",
      "May lower blood glucose — monitor with antidiabetics",
      "May potentiate MAOIs",
    ],
  },
  "red yeast rice": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "red yeast rice monacolin K LDL cholesterol",
    sideEffects: ["Muscle pain (contains natural statins)", "Liver enzyme elevation", "CoQ10 depletion"],
    interactionWarnings: [
      "Do not combine with prescription statins — additive myopathy risk",
      "Same drug interactions as statins (CYP3A4)",
    ],
  },
  "reishi mushroom": {
    evidence: "Observational", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "Ganoderma lucidum reishi prostate 5-alpha-reductase",
    sideEffects: ["Dry mouth", "GI discomfort", "Dizziness"],
    interactionWarnings: ["Potentiates anticoagulants", "May lower blood pressure"],
  },
  "reishi mushroom extract": {
    evidence: "Observational", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "reishi mushroom immunomodulation prostate",
    sideEffects: ["GI discomfort", "Rash"],
    interactionWarnings: ["Mild anticoagulant effects"],
  },
  "retinol serum (over-the-counter)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "retinol topical anti-aging photoaging",
    sideEffects: ["Skin irritation", "Dryness", "Peeling", "Increased sun sensitivity"],
    interactionWarnings: ["Do not combine with prescription tretinoin"],
  },
  "riboflavin (b2)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "riboflavin B2 migraine prevention mitochondria",
    sideEffects: ["Yellow/orange urine (harmless)", "Generally very well tolerated"],
    interactionWarnings: [],
  },
  "rhodiola rosea": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "Rhodiola rosea adaptogen fatigue depression",
    sideEffects: ["Insomnia if taken late", "Irritability", "Dizziness"],
    interactionWarnings: ["Possible interaction with MAOIs", "Mild CYP3A4 inhibition"],
  },
  "rosemary oil (2%)": {
    evidence: "RCT", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "rosemary oil hair growth minoxidil comparison",
    sideEffects: ["Scalp irritation", "Contact dermatitis (rare)"],
    interactionWarnings: [],
  },

  // ─── S ──────────────────────────────────────────────────────────────────
  "saffron extract": {
    evidence: "Meta", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "saffron Crocus sativus depression SSRI comparison",
    sideEffects: ["Nausea", "Headache", "Dry mouth", "Anxiety at high doses"],
    interactionWarnings: [
      "May increase serotonin levels — caution with SSRIs (potential serotonin syndrome)",
      "May have uterine-stimulating properties at high doses in pregnancy",
    ],
  },
  "saffron extract (affron)": {
    evidence: "RCT", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "Affron saffron escitalopram sertraline depression RCT",
    sideEffects: ["Nausea", "GI upset at high doses"],
    interactionWarnings: ["Caution with serotonergic drugs — potential additive effect"],
  },
  "same": {
    evidence: "Meta", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "SAMe S-adenosylmethionine depression antidepressant",
    sideEffects: ["Nausea", "GI upset", "Insomnia", "Mania in bipolar disorder"],
    interactionWarnings: [
      "Serotonin syndrome risk with SSRIs, MAOIs, tramadol — caution",
      "Avoid in bipolar disorder without mood stabilizer",
    ],
  },
  "sarcosine (n-methylglycine)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "sarcosine NMDA schizophrenia negative symptoms",
    sideEffects: ["Generally well tolerated", "GI discomfort"],
    interactionWarnings: [],
  },
  "saw palmetto": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "saw palmetto Serenoa repens BPH prostate DHT",
    sideEffects: ["GI discomfort", "Headache", "Dizziness", "Rare: hepatotoxicity"],
    interactionWarnings: [
      "May potentiate anticoagulants",
      "Hormonal activity — caution with hormone therapy",
    ],
  },
  "saw palmetto (liposterolic extract)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "saw palmetto liposterolic BPH tamsulosin comparison",
    sideEffects: ["GI discomfort", "Rare: hepatotoxicity"],
    interactionWarnings: ["Mild anticoagulant effects"],
  },
  "saw palmetto (lipophilic extract)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "saw palmetto lipophilic 5-alpha-reductase hair",
    sideEffects: ["GI discomfort", "Headache"],
    interactionWarnings: [],
  },
  "selenium": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "selenium thyroid T4 T3 deiodinase conversion",
    sideEffects: ["Selenium toxicity at >400 mcg/day (garlic breath, GI, hair loss)"],
    interactionWarnings: ["High-dose antioxidants may reduce chemotherapy efficacy"],
  },
  "senna leaf": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "senna constipation stimulant laxative",
    sideEffects: ["Cramping", "Diarrhea", "Dependency with long-term use", "Electrolyte loss"],
    interactionWarnings: ["Accelerates GI transit — reduces absorption of oral medications"],
  },
  "silymarin": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "silymarin milk thistle hepatoprotection",
    sideEffects: ["GI discomfort", "Allergic reaction"],
    interactionWarnings: ["May inhibit CYP3A4 — raises levels of some drugs"],
  },
  "slippery elm bark": {
    evidence: "Traditional", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "slippery elm Ulmus rubra mucilage GERD gastric",
    sideEffects: ["Generally very safe", "GI discomfort"],
    interactionWarnings: ["May slow absorption of other drugs — take separately"],
  },
  "st. john's wort": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "St John's wort hypericum depression SSRI comparison",
    sideEffects: ["Photosensitivity", "Mania in bipolar", "Insomnia", "GI upset"],
    interactionWarnings: [
      "CRITICAL: Reduces blood levels of oral contraceptives (pregnancy risk)",
      "CRITICAL: Reduces efficacy of cyclosporine, HIV antivirals, warfarin, digoxin",
      "Serotonin syndrome risk with SSRIs, SNRIs, triptans",
      "Strong CYP3A4 and P-gp inducer — affects hundreds of drugs",
    ],
  },
  "stinging nettle extract": {
    evidence: "RCT", isFood: true, pregnancySafe: "Avoid",
    pubmedQuery: "stinging nettle Urtica dioica allergic rhinitis histamine",
    sideEffects: ["GI discomfort", "Sweating", "May lower blood pressure"],
    interactionWarnings: ["Potentiates antihypertensives and diuretics"],
  },
  "stinging nettle freeze-dried": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "freeze-dried stinging nettle antihistamine H1",
    sideEffects: ["GI upset"],
    interactionWarnings: [],
  },
  "stinging nettle root": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "nettle root BPH SHBG prostate",
    sideEffects: ["GI discomfort", "Allergic reaction"],
    interactionWarnings: [],
  },
  "strontium (citrate)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "strontium ranelate bone density osteoporosis fracture",
    sideEffects: ["GI discomfort", "Interference with bone density DEXA scans"],
    interactionWarnings: ["Reduces absorption of calcium — separate by 2+ hours"],
  },

  // ─── T ──────────────────────────────────────────────────────────────────
  "tart cherry extract": {
    evidence: "RCT", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "tart cherry anthocyanins uric acid gout",
    sideEffects: ["GI discomfort", "High sugar content of juice form"],
    interactionWarnings: [],
  },
  "tart cherry juice concentrate": {
    evidence: "RCT", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "tart cherry juice sleep melatonin RCT",
    sideEffects: ["High in natural sugars — monitor in diabetes"],
    interactionWarnings: [],
  },
  "tongkat ali (lj100)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Tongkat Ali Eurycoma longifolia testosterone SHBG",
    sideEffects: ["Insomnia", "Irritability", "Increased aggression at high doses"],
    interactionWarnings: ["Increases free testosterone — caution with hormone-sensitive conditions"],
  },
  "triphala": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "Triphala Ayurvedic laxative bowel motility",
    sideEffects: ["GI cramping initially", "Diarrhea at high doses"],
    interactionWarnings: [],
  },
  "turmeric/curcumin": {
    evidence: "Meta", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "curcumin turmeric anti-inflammatory arthritis NF-kB",
    sideEffects: ["GI discomfort", "Blood thinning", "Stains teeth at high doses"],
    interactionWarnings: [
      "Potentiates anticoagulants — avoid combining with warfarin without monitoring",
      "May reduce efficacy of some chemotherapy agents",
    ],
  },
  "turmeric/curcumin (with bioperine)": {
    evidence: "Meta", isFood: true, pregnancySafe: "Caution",
    pubmedQuery: "curcumin piperine bioavailability NSAIDs arthritis",
    sideEffects: ["GI discomfort", "Blood thinning"],
    interactionWarnings: ["Potentiates anticoagulants"],
  },
  "tyrosine + b6 stack": {
    evidence: "Observational", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "tyrosine dopamine synthesis ADHD",
    sideEffects: ["Anxiety", "Insomnia", "B6 neuropathy >200mg"],
    interactionWarnings: ["Avoid with MAOIs"],
  },

  // ─── U-V ─────────────────────────────────────────────────────────────────
  "uva ursi (bearberry leaf)": {
    evidence: "Traditional", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "uva ursi arbutin UTI antibacterial",
    sideEffects: ["Green/brown urine", "GI irritation", "Liver toxicity with long-term use"],
    interactionWarnings: ["Avoid with kidney disease", "Short-term use only (<1 week)"],
  },
  "valerian root": {
    evidence: "Meta", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "valerian valerenic acid sleep anxiety GABA",
    sideEffects: ["Vivid dreams", "Grogginess", "Headache", "Paradoxical stimulation in some"],
    interactionWarnings: [
      "Additive sedation with benzodiazepines, alcohol, and sleep medications",
      "Inhibits CYP3A4 — may raise levels of some drugs",
    ],
  },
  "valerian root + passionflower": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "valerian passionflower sleep combination insomnia",
    sideEffects: ["Drowsiness", "Vivid dreams"],
    interactionWarnings: ["Additive sedation with benzodiazepines and CNS depressants"],
  },
  "vitamin a": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "vitamin A retinol acne sebum",
    sideEffects: ["Liver toxicity at >25,000 IU long-term", "Hypervitaminosis A"],
    interactionWarnings: ["CRITICAL: Teratogenic at high doses in pregnancy"],
  },
  "vitamin a (modest dose)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "high dose vitamin A retinol acne isotretinoin",
    sideEffects: ["Liver toxicity at high doses", "Headache", "Dry skin"],
    interactionWarnings: ["Teratogenic — absolute contraindication in pregnancy", "Do not combine with isotretinoin"],
  },
  "vitamin b6": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "vitamin B6 pyridoxine nausea pregnancy progesterone",
    sideEffects: ["Peripheral neuropathy at doses >200mg/day", "Photosensitivity"],
    interactionWarnings: ["Reduces effectiveness of levodopa if taken without carbidopa"],
  },
  "vitamin b6 (pyridoxine)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "pyridoxine B6 antiemetic nausea vomiting pregnancy",
    sideEffects: ["Neuropathy at >200mg/day"],
    interactionWarnings: [],
  },
  "vitamin b12 (methylcobalamin)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "methylcobalamin B12 neuropathy RLS",
    sideEffects: ["Generally very safe at normal doses"],
    interactionWarnings: [],
  },
  "vitamin b12 + folate combo": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "B12 folate restless legs syndrome neurological",
    sideEffects: ["Generally very safe"],
    interactionWarnings: [],
  },
  "vitamin c": {
    evidence: "Meta", isFood: true, pregnancySafe: "Safe",
    pubmedQuery: "vitamin C ascorbic acid antihistamine uric acid",
    sideEffects: ["GI upset", "Diarrhea at >2g/day", "Kidney stones (oxalate) at very high doses"],
    interactionWarnings: ["High-dose may increase iron absorption — caution in hemochromatosis"],
  },
  "vitamin d3": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "vitamin D3 cholecalciferol immune function deficiency",
    sideEffects: ["Hypercalcemia at very high doses (>10,000 IU long-term without monitoring)"],
    interactionWarnings: [
      "Raises calcium absorption — caution with thiazide diuretics (hypercalcemia)",
      "May interact with digoxin via calcium",
    ],
  },
  "vitamin d3 + k2 (mk-7)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "vitamin D3 K2 MK-7 bone calcium cardiovascular",
    sideEffects: ["Hypercalcemia at very high D3", "K2 is very safe"],
    interactionWarnings: ["K2 may slightly reduce warfarin efficacy — monitor INR"],
  },
  "vitamin d3 (topical and oral)": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "vitamin D psoriasis calcipotriol T cell",
    sideEffects: ["Hypercalcemia at very high doses"],
    interactionWarnings: [],
  },
  "vitamin k2 (mk-7)": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "vitamin K2 MK-7 bone density warfarin INR",
    sideEffects: ["Generally very safe"],
    interactionWarnings: ["May slightly reduce warfarin efficacy — monitor INR if using"],
  },

  // ─── W-Z ─────────────────────────────────────────────────────────────────
  "white willow bark": {
    evidence: "RCT", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "white willow bark salicin pain inflammation ibuprofen",
    sideEffects: ["GI irritation", "Allergic reaction in aspirin-sensitive individuals"],
    interactionWarnings: [
      "Potentiates anticoagulants and NSAIDs — increased GI bleeding risk",
      "Avoid in aspirin allergy or Reye syndrome risk (children)",
    ],
  },
  "wild yam root": {
    evidence: "Traditional", isFood: false, pregnancySafe: "Avoid",
    pubmedQuery: "wild yam diosgenin progesterone topical",
    sideEffects: ["GI discomfort", "Nausea"],
    interactionWarnings: ["Contains hormone precursors — caution with hormone therapy"],
  },
  "zinc": {
    evidence: "Meta", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "zinc supplementation testosterone immunity",
    sideEffects: ["Nausea (especially on empty stomach)", "Copper depletion with long-term high-dose use"],
    interactionWarnings: [
      "Reduces absorption of fluoroquinolones, tetracyclines — separate by 2+ hours",
      "Reduces absorption of levothyroxine",
      "Long-term high dose depletes copper — supplement copper 2mg with >40mg/day zinc",
    ],
  },
  "zinc + iron": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "zinc iron ADHD dopamine synthesis deficiency",
    sideEffects: ["GI upset", "Constipation from iron"],
    interactionWarnings: [],
  },
  "zinc bisglycinate": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "zinc bisglycinate ADHD dopamine receptor",
    sideEffects: ["GI upset in high doses"],
    interactionWarnings: [],
  },
  "zinc carnosine": {
    evidence: "RCT", isFood: false, pregnancySafe: "Unknown",
    pubmedQuery: "zinc carnosine gastric mucosa H pylori ulcer",
    sideEffects: ["GI discomfort", "Metallic taste"],
    interactionWarnings: [],
  },
  "zinc gluconate/picolinate": {
    evidence: "RCT", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "zinc acne sebum 5-alpha-reductase",
    sideEffects: ["Nausea on empty stomach", "Metallic taste"],
    interactionWarnings: [],
  },
  "zinc + magnesium + b6 (zma)": {
    evidence: "Observational", isFood: false, pregnancySafe: "Safe",
    pubmedQuery: "ZMA zinc magnesium B6 testosterone athletes",
    sideEffects: ["GI discomfort", "Vivid dreams (Mg)", "B6 neuropathy >200mg"],
    interactionWarnings: [],
  },
};

// Helper to look up supplement metadata with case-insensitive fallback
export function getSupplementMeta(name) {
  if (!name) return null;
  const key = name.toLowerCase().trim();
  return supplementMeta[key] || null;
}

export const EVIDENCE_LABELS = {
  RCT: { label: "RCT", title: "Randomized Controlled Trial — Highest quality evidence", color: "evidence-rct" },
  Meta: { label: "Meta", title: "Meta-Analysis / Systematic Review — Pooled high-quality evidence", color: "evidence-meta" },
  Observational: { label: "Obs", title: "Observational / Cohort Study — Moderate evidence", color: "evidence-obs" },
  Traditional: { label: "Trad", title: "Traditional Use — Historical or anecdotal evidence", color: "evidence-trad" },
};

export const PREGNANCY_LABELS = {
  Safe: { label: "Safe", color: "preg-safe", title: "Generally considered safe in pregnancy" },
  Caution: { label: "Caution", color: "preg-caution", title: "Use with caution in pregnancy — consult provider" },
  Avoid: { label: "Avoid", color: "preg-avoid", title: "Avoid in pregnancy" },
  Unknown: { label: "Unknown", color: "preg-unknown", title: "Insufficient pregnancy safety data" },
};
