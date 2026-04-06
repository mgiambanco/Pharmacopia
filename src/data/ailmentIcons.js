export const ailmentIcons = {
  // Cardiovascular
  "High cholesterol": "🫀",
  "High blood pressure": "💓",
  "Heart failure": "💔",
  "Atrial fibrillation": "⚡",
  "Blood clot prevention": "🩸",
  "Angina": "🫁",
  "Edema": "💧",
  "High triglycerides": "🧪",

  // Diabetes
  "Type 2 diabetes": "🍬",
  "Insulin resistance": "⚖️",
  "Obesity": "🏃",

  // GI
  "Heartburn": "🔥",
  "Acid reflux": "🔥",
  "GERD": "🔥",
  "IBS": "🌀",
  "Constipation": "😣",
  "Nausea": "🤢",

  // Mental Health
  "Depression": "🧠",
  "Anxiety": "😰",
  "Panic disorder": "💨",
  "Bipolar disorder": "🔄",
  "Schizophrenia": "🌊",
  "PTSD": "⚠️",
  "OCD": "🔁",

  // Pain
  "Arthritis": "🦴",
  "Nerve pain": "⚡",
  "Fibromyalgia": "🌡️",
  "Back pain": "🩻",
  "Inflammation": "🔴",
  "Gout": "🦶",

  // Sleep
  "Insomnia": "🌙",

  // Allergies
  "Seasonal allergies": "🌿",
  "Allergic rhinitis": "👃",
  "Hives": "🐝",
  "Asthma": "💨",
  "Eczema": "🩹",

  // Thyroid
  "Hypothyroidism": "🦋",
  "Hyperthyroidism": "⚡",

  // ADHD
  "ADHD": "⚡",

  // Hormones
  "Menopause": "🌸",
  "Low testosterone": "💪",
  "Hormone imbalance": "⚖️",

  // Neurology
  "Alzheimer's disease": "🧠",
  "Parkinson's disease": "🤲",
  "Migraine": "🤕",
  "Epilepsy": "⚡",

  // Prostate
  "Enlarged prostate": "🔵",
  "Hair loss": "💈",

  // Restless Legs
  "Restless leg syndrome": "🦵",

  // Sexual Health
  "Erectile dysfunction": "💊",

  // Weight
  "Weight management": "⚖️",

  // Skin
  "Acne": "🫧",
  "Psoriasis": "🩹",

  // Eyes
  "Glaucoma": "👁️",
  "Dry eye": "💧",
  "Macular degeneration": "👁️",

  // Immune
  "Rheumatoid arthritis": "🦴",
  "Lupus": "🌙",
  "Crohn's disease": "🔥",

  // Antibiotics
  "Bacterial infection": "🦠",
  "UTI": "🚽",

  // Default
  default: "💊",
};

export function getAilmentIcon(ailment) {
  if (!ailment) return ailmentIcons.default;
  // Direct match
  if (ailmentIcons[ailment]) return ailmentIcons[ailment];
  // Partial match
  const lower = ailment.toLowerCase();
  for (const [key, icon] of Object.entries(ailmentIcons)) {
    if (key !== "default" && lower.includes(key.toLowerCase())) return icon;
  }
  return ailmentIcons.default;
}

// Symptom → search term mappings for the ailment picker
export const AILMENT_GROUPS = [
  {
    group: "Heart & Circulation",
    items: [
      { label: "High Cholesterol", search: "cholesterol" },
      { label: "High Blood Pressure", search: "blood pressure" },
      { label: "Heart Failure", search: "heart failure" },
      { label: "Atrial Fibrillation", search: "atrial fibrillation" },
      { label: "Blood Clots / DVT", search: "blood clot" },
      { label: "High Triglycerides", search: "triglycerides" },
    ],
  },
  {
    group: "Blood Sugar & Metabolism",
    items: [
      { label: "Type 2 Diabetes", search: "diabetes" },
      { label: "Insulin Resistance", search: "insulin resistance" },
      { label: "Weight / Obesity", search: "weight" },
    ],
  },
  {
    group: "Gut & Digestion",
    items: [
      { label: "Heartburn / GERD", search: "heartburn" },
      { label: "IBS / Bloating", search: "IBS" },
      { label: "Constipation", search: "constipation" },
      { label: "Nausea / Vomiting", search: "nausea" },
    ],
  },
  {
    group: "Mind & Mood",
    items: [
      { label: "Depression", search: "depression" },
      { label: "Anxiety", search: "anxiety" },
      { label: "Bipolar Disorder", search: "bipolar" },
      { label: "PTSD / OCD", search: "PTSD" },
      { label: "Schizophrenia", search: "schizophrenia" },
      { label: "ADHD / Focus", search: "ADHD" },
    ],
  },
  {
    group: "Pain & Inflammation",
    items: [
      { label: "Arthritis", search: "arthritis" },
      { label: "Nerve Pain / Neuropathy", search: "nerve pain" },
      { label: "Fibromyalgia", search: "fibromyalgia" },
      { label: "Gout", search: "gout" },
      { label: "Migraine", search: "migraine" },
      { label: "General Pain", search: "pain" },
    ],
  },
  {
    group: "Sleep",
    items: [{ label: "Insomnia / Poor Sleep", search: "insomnia" }],
  },
  {
    group: "Allergies & Breathing",
    items: [
      { label: "Seasonal Allergies", search: "allergic rhinitis" },
      { label: "Asthma", search: "asthma" },
      { label: "COPD", search: "COPD" },
      { label: "Eczema", search: "eczema" },
    ],
  },
  {
    group: "Hormones & Thyroid",
    items: [
      { label: "Hypothyroidism", search: "hypothyroidism" },
      { label: "Hyperthyroidism", search: "hyperthyroidism" },
      { label: "Menopause", search: "menopause" },
      { label: "Low Testosterone", search: "testosterone" },
      { label: "PMS / Hormones", search: "progesterone" },
    ],
  },
  {
    group: "Brain & Nerves",
    items: [
      { label: "Alzheimer's / Dementia", search: "alzheimer" },
      { label: "Parkinson's", search: "parkinson" },
      { label: "Restless Legs", search: "restless leg" },
    ],
  },
  {
    group: "Men's Health",
    items: [
      { label: "Enlarged Prostate (BPH)", search: "prostate" },
      { label: "Erectile Dysfunction", search: "erectile" },
      { label: "Hair Loss", search: "hair loss" },
    ],
  },
  {
    group: "Skin",
    items: [
      { label: "Acne", search: "acne" },
      { label: "Psoriasis", search: "psoriasis" },
    ],
  },
  {
    group: "Eyes",
    items: [
      { label: "Glaucoma", search: "glaucoma" },
      { label: "Dry Eyes", search: "dry eye" },
      { label: "Macular Degeneration", search: "macular" },
    ],
  },
  {
    group: "Infections",
    items: [
      { label: "Bacterial Infections", search: "bacterial" },
      { label: "UTI", search: "UTI" },
    ],
  },
  {
    group: "Immune & Autoimmune",
    items: [
      { label: "Rheumatoid Arthritis", search: "rheumatoid" },
      { label: "Lupus", search: "lupus" },
      { label: "Crohn's / IBD", search: "crohn" },
    ],
  },
];
