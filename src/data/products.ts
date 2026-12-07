import { EDITORIAL_ASSETS } from './assets';

export type ProductCategory =
  | 'All'
  | 'OT Apparel'
  | 'Gloves'
  | 'Masks & N95'
  | 'Sterile Barrier'
  | 'Bed & OT Protection';

export interface SurgicalProduct {
  id: number;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  summary: string;
  clinicalUse: string;
  priceInr: number;
  unit: string;
  moq: string;
  gstPercent: number;
  variants: string[];
  variantPrices?: Record<string, number>;
  specs: { label: string; value: string }[];
  certifications: string[];
  editorialImage: string;
  catalogPhotoUrl: string;
  featured?: boolean;
}

export const BUSINESS_INFO = {
  companyName: 'Boharras Inc.',
  brandName: 'Hygynkart',
  tagline: 'Surgical Disposables & Operating Room Essentials',
  heritageYears: '50+ Years',
  addressLine1: 'No. 309, 1st Floor, Manmohan Plaza, Mint Street',
  addressLine2: 'Near Kandasamy Temple, Sowcarpet, Chennai, Tamil Nadu 600003',
  coordinates: '13.0956° N, 80.2816° E',
  whatsappNumber: '919840017107',
  whatsappDisplay: '+91 98400 17107',
  website: 'https://www.hygynkart.com',
  instagram: 'https://www.instagram.com/boharrasinc',
  facebook: 'https://www.facebook.com/dr.bohrras',
} as const;

export const SURGICAL_PRODUCTS: SurgicalProduct[] = [
  {
    id: 85,
    sku: 'BH-OT-085',
    name: 'Surgeon Gown 40 GSM Nonwoven',
    category: 'OT Apparel',
    summary: 'Fluid-repellent spunbond nonwoven OT gown with ribbed elastic cuffs and secure back tie.',
    clinicalUse: 'Designed for outpatient surgical suites, minor procedures, and rapid-turnover hospital OTs.',
    priceInr: 60,
    unit: 'per pc',
    moq: '50 pcs',
    gstPercent: 5,
    variants: ['Standard Free Size', 'XL Extended Length'],
    specs: [
      { label: 'Fabric Weight', value: '40 GSM Medical Nonwoven' },
      { label: 'Cuff Architecture', value: 'Ribbed Knit Elastic Cuff' },
      { label: 'Closure', value: 'Neck Velcro + Waist Tie' },
      { label: 'Barrier Type', value: 'Single-Use Fluid Repellent' },
    ],
    certifications: ['Medical Grade', 'Hygienic Pack'],
    editorialImage: EDITORIAL_ASSETS.editorialSurgeonGown,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1M0eV31_0yF77jH6uOxZuq1TnuWsLrcuT&sz=w1000',
    featured: true,
  },
  {
    id: 2,
    sku: 'BH-GL-002',
    name: 'Nitrile Examination Gloves Blue',
    category: 'Gloves',
    summary: 'Powder-free medical-grade blue nitrile with micro-textured fingertips for tactile surgical control.',
    clinicalUse: 'Ideal for surgeons, diagnostic clinicians, and dental practices requiring latex-free barrier reliability.',
    priceInr: 250,
    unit: 'box of 100',
    moq: '10 boxes',
    gstPercent: 5,
    variants: ['S', 'M', 'L'],
    specs: [
      { label: 'Material', value: '100% Latex-Free Nitrile' },
      { label: 'Pack Count', value: '100 pcs / Dispenser Box' },
      { label: 'Grip Finish', value: 'Micro-Textured Fingertips' },
      { label: 'Compliance', value: 'ISO · CE · WHO-GMP' },
    ],
    certifications: ['ISO Certified', 'CE Marked', 'WHO-GMP'],
    editorialImage: EDITORIAL_ASSETS.productNitrileGloves,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1D4cNoUaPi3IRgu1XG3Q_8hCtkEVWTyDF&sz=w1000',
    featured: true,
  },
  {
    id: 14,
    sku: 'BH-MK-014',
    name: 'Dweej N95 Headloop Respirator',
    category: 'Masks & N95',
    summary: 'Certified multi-layer N95 respirator with adjustable soft headloop straps in individual sterile-style pouch.',
    clinicalUse: 'Built for extended surgical hours without ear fatigue across high-filtration ICU and OT environments.',
    priceInr: 10,
    unit: 'per pc',
    moq: '100 pcs',
    gstPercent: 5,
    variants: ['White', 'Grey'],
    specs: [
      { label: 'Filtration Grade', value: 'Certified N95 Particulate' },
      { label: 'Strap System', value: 'Adjustable Soft Headloop' },
      { label: 'Packaging', value: 'Individual Multicolour Pouch' },
      { label: 'Printed MRP', value: '₹125 / pc' },
    ],
    certifications: ['N95 Certified', 'Individual Pack'],
    editorialImage: EDITORIAL_ASSETS.productN95Respirator,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1_snsPFKAZElpOMJDtmSY7JSPrCwIVwaS&sz=w1000',
    featured: true,
  },
  {
    id: 25,
    sku: 'BH-SB-025',
    name: 'Medical Sterilization Wrap',
    category: 'Sterile Barrier',
    summary: 'High-strength medical barrier wrap engineered for surgical instrument trays and autoclave sterilization.',
    clinicalUse: 'Maintains microbial barrier integrity for CSSD departments and private surgical nursing homes.',
    priceInr: 6,
    unit: 'per sheet (10/pack)',
    moq: '20 packs',
    gstPercent: 5,
    variants: ['50×50 cm', '75×75 cm', '100×100 cm'],
    variantPrices: {
      '50×50 cm': 6,
      '75×75 cm': 8,
      '100×100 cm': 10,
    },
    specs: [
      { label: 'Dimensions', value: '50×50 / 75×75 / 100×100 cm' },
      { label: 'Pack Structure', value: '10 Sheets per Pack' },
      { label: 'Textile Spec', value: 'High-Tenacity Barrier Fabric' },
      { label: 'Application', value: 'CSSD & Instrument Tray Wrapping' },
    ],
    certifications: ['CSSD Grade', 'High-Barrier'],
    editorialImage: EDITORIAL_ASSETS.compareSterileBarrier,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1SriNwi7Zo9P1QVPSBKxncTghsJBzJ5QU&sz=w1000',
    featured: true,
  },
  {
    id: 1,
    sku: 'BH-GL-001',
    name: 'Black Nitrile Examination Gloves',
    category: 'Gloves',
    summary: '3 Mil deep-black medical nitrile gloves delivering stain masking and high puncture resistance.',
    clinicalUse: 'Favored by dermatologists, dental surgeons, aesthetic clinics, and clinical laboratories.',
    priceInr: 260,
    unit: 'box of 100',
    moq: '10 boxes',
    gstPercent: 5,
    variants: ['S', 'M', 'L'],
    specs: [
      { label: 'Thickness', value: '3 Mil Heavy Duty Nitrile' },
      { label: 'Color', value: 'Deep Matte Obsidian Black' },
      { label: 'Pack Count', value: '100 pcs / Box' },
      { label: 'Use Case', value: 'Hospitals · Labs · Clinics' },
    ],
    certifications: ['Medical Grade', 'Powder-Free'],
    editorialImage: EDITORIAL_ASSETS.productNitrileGloves,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1xH3gCLEXv57_aC7tShTWV9qXHmqaZTWK&sz=w1000',
    featured: true,
  },
  {
    id: 86,
    sku: 'BH-OT-086',
    name: 'Pure Cotton OT Gown Set',
    category: 'OT Apparel',
    summary: 'Breathable 100% pure cotton surgical OT gown paired with matching surgeon cap and tie mask.',
    clinicalUse: 'Engineered for long-duration major surgeries requiring high thermal comfort and autoclavable reuse.',
    priceInr: 450,
    unit: 'per complete set',
    moq: '10 sets',
    gstPercent: 5,
    variants: ['Surgical Green', 'Clinical Blue'],
    specs: [
      { label: 'Material', value: '100% Pure Breathable Cotton' },
      { label: 'Set Contents', value: 'OT Gown + Surgeon Cap + Mask' },
      { label: 'Fit', value: 'Free Size Ergonomic Cut' },
      { label: 'Cycle', value: 'Washable & Autoclavable' },
    ],
    certifications: ['100% Cotton', 'Autoclavable'],
    editorialImage: EDITORIAL_ASSETS.editorialSurgeonGown,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1SriNwi7Zo9P1QVPSBKxncTghsJBzJ5QU&sz=w1000',
    featured: true,
  },
  {
    id: 8,
    sku: 'BH-MK-008',
    name: '3-Ply Meltblown Surgical Mask',
    category: 'Masks & N95',
    summary: 'Ultrasonic sealed 3-ply surgical mask with genuine BFE 95% meltblown filtration layer.',
    clinicalUse: 'Individually packed for zero cross-contamination across OPDs, wards, and dental operatories.',
    priceInr: 2.5,
    unit: 'per individual pack',
    moq: '500 pcs',
    gstPercent: 5,
    variants: ['Individual Pack (BFE 95%)', 'Tie-Type Meltblown', '3-Ply Black'],
    variantPrices: {
      'Individual Pack (BFE 95%)': 2.5,
      'Tie-Type Meltblown': 1.5,
      '3-Ply Black': 1.1,
    },
    specs: [
      { label: 'Bacterial Filtration', value: 'BFE ≥ 95% Meltblown' },
      { label: 'Sealing', value: 'Full Ultrasonic Welding' },
      { label: 'Construction', value: '3-Ply Hydrophobic Outer' },
      { label: 'Packing', value: 'Individual Hygienic Pouch' },
    ],
    certifications: ['BFE 95%', 'Ultrasonic Sealed'],
    editorialImage: EDITORIAL_ASSETS.productN95Respirator,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1et9udqbd8JsI492bHWBJ5DN53WRVy-SI&sz=w1000',
  },
  {
    id: 3,
    sku: 'BH-GL-003',
    name: 'Latex Examination Gloves AQL 1.5',
    category: 'Gloves',
    summary: '5-gram medical-grade natural latex gloves tested to AQL 1.5 pinhole-free surgical standards.',
    clinicalUse: 'High-elasticity tactile feel for clinical examinations, suturing prep, and high-volume wards.',
    priceInr: 240,
    unit: 'box of 100',
    moq: '10 boxes',
    gstPercent: 5,
    variants: ['S', 'M', 'L'],
    specs: [
      { label: 'Glove Weight', value: '5.0 gms Heavy Clinical Grade' },
      { label: 'Quality Standard', value: 'AQL 1.5 Pinhole Certified' },
      { label: 'Pack Count', value: '100 pcs / Box' },
      { label: 'Type', value: 'Lightly Powdered Medical Latex' },
    ],
    certifications: ['AQL 1.5', 'Medical Grade'],
    editorialImage: EDITORIAL_ASSETS.productNitrileGloves,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1M0eV31_0yF77jH6uOxZuq1TnuWsLrcuT&sz=w1000',
  },
  {
    id: 29,
    sku: 'BH-OT-029',
    name: 'Doctor OT Scrub Suit PolyCotton',
    category: 'OT Apparel',
    summary: 'Tailored hospital OT scrub suit in durable poly-cotton blend built for daily autoclave and wash cycles.',
    clinicalUse: 'Standardized clinical uniform for surgeons, residents, and OT nurses across XS to XXXL sizing.',
    priceInr: 350,
    unit: 'per set',
    moq: '10 sets',
    gstPercent: 5,
    variants: ['S', 'M', 'L', 'XL', 'XXL'],
    variantPrices: {
      S: 350,
      M: 400,
      L: 400,
      XL: 450,
      XXL: 450,
    },
    specs: [
      { label: 'Fabric Blend', value: 'Premium Poly-Cotton Weave' },
      { label: 'Size Range', value: 'XS to XXXL Full Fit Range' },
      { label: 'Colorways', value: 'OT Green · Navy · Surgical Blue' },
      { label: 'Care', value: 'Industrial Hospital Laundry Ready' },
    ],
    certifications: ['Hospital Uniform Grade'],
    editorialImage: EDITORIAL_ASSETS.editorialSurgeonGown,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1SriNwi7Zo9P1QVPSBKxncTghsJBzJ5QU&sz=w1000',
  },
  {
    id: 18,
    sku: 'BH-BP-018',
    name: 'Precut Laminated Couch Roll (90m)',
    category: 'Bed & OT Protection',
    summary: 'Perforated 24-inch dual-layer examination couch roll: absorbent top surface, waterproof underside.',
    clinicalUse: 'Instant table turnover between patients in consultation rooms, ultrasound suites, and minor OTs.',
    priceInr: 500,
    unit: 'per roll (100 sheets)',
    moq: '6 rolls',
    gstPercent: 5,
    variants: ['Clinical White', 'Surgical Blue'],
    specs: [
      { label: 'Roll Dimensions', value: '24 inch × 90 metres' },
      { label: 'Sheet Count', value: '100 Perforated Precut Sheets' },
      { label: 'Barrier Construction', value: '1-Side Waterproof Laminated' },
      { label: 'Top Layer', value: 'Soft Hydrophilic Nonwoven' },
    ],
    certifications: ['Waterproof Laminated'],
    editorialImage: EDITORIAL_ASSETS.heroSurgicalTheatre,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1SriNwi7Zo9P1QVPSBKxncTghsJBzJ5QU&sz=w1000',
  },
  {
    id: 39,
    sku: 'BH-BP-039',
    name: 'Autoclavable Silicone Rubber Sheet',
    category: 'Bed & OT Protection',
    summary: '90 cm wide heat-resistant, silicone-coated surgical rubber sheet rated for repeated autoclaving.',
    clinicalUse: 'Heavy-duty OT table and ICU bed moisture barrier built to withstand hospital sterilization protocols.',
    priceInr: 200,
    unit: 'per metre',
    moq: '10 metres',
    gstPercent: 5,
    variants: ['1 mtr Cut', '2 mtr Cut', '10 mtr Roll'],
    variantPrices: {
      '1 mtr Cut': 200,
      '2 mtr Cut': 400,
      '10 mtr Roll': 1800,
    },
    specs: [
      { label: 'Width', value: '90 cm Clinical Standard' },
      { label: 'Coating', value: 'Smooth Silicone Surface' },
      { label: 'Sterilization', value: 'Heat Resistant & Autoclavable' },
      { label: 'Supply Format', value: 'Cut Lengths or 10m Rolls' },
    ],
    certifications: ['Autoclavable', 'Heat Resistant'],
    editorialImage: EDITORIAL_ASSETS.compareSterileBarrier,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1SriNwi7Zo9P1QVPSBKxncTghsJBzJ5QU&sz=w1000',
  },
  {
    id: 75,
    sku: 'BH-SB-075',
    name: 'Complete 70 GSM Laminated PPE Kit',
    category: 'Sterile Barrier',
    summary: 'All-in-one sterile isolation kit including laminated coverall, goggles, mask, gloves, and bio-waste bag.',
    clinicalUse: 'Ready-to-deploy full-body protection for infectious disease wards, emergency triage, and isolation OTs.',
    priceInr: 200,
    unit: 'per complete kit',
    moq: '25 kits',
    gstPercent: 5,
    variants: ['70 GSM Laminated', '40 GSM Standard'],
    specs: [
      { label: 'Suit Spec', value: '70 GSM Laminated Coverall' },
      { label: 'Included Components', value: 'Suit · Goggles · Mask · Gloves · Bio-Bag' },
      { label: 'Barrier', value: 'Full Splash & Aerosol Shield' },
      { label: 'Packaging', value: 'Individually Sealed Kit' },
    ],
    certifications: ['70 GSM Laminated', 'Complete Kit'],
    editorialImage: EDITORIAL_ASSETS.heritageChennaiFacility,
    catalogPhotoUrl: 'https://drive.google.com/thumbnail?id=1SriNwi7Zo9P1QVPSBKxncTghsJBzJ5QU&sz=w1000',
  },
];

export interface KitLayerOption {
  id: string;
  productId: number;
  title: string;
  specBadge: string;
  unitPrice: number;
  unitLabel: string;
  notes: string;
}

export interface KitLayer {
  step: string;
  layerName: string;
  subtitle: string;
  options: KitLayerOption[];
}

export const OT_KIT_LAYERS: KitLayer[] = [
  {
    step: '01',
    layerName: 'Head & Respiratory',
    subtitle: 'Particulate filtration & sterile hair containment',
    options: [
      {
        id: 'n95-headloop',
        productId: 14,
        title: 'Dweej N95 Headloop + Surgeon Cap',
        specBadge: 'N95 Certified · Zero Ear Strain',
        unitPrice: 11.3,
        unitLabel: 'per procedure',
        notes: 'Soft adjustable headloop N95 paired with tie-back disposable surgeon cap.',
      },
      {
        id: '3ply-meltblown',
        productId: 8,
        title: '3-Ply Meltblown BFE 95% + Bouffant Cap',
        specBadge: 'BFE 95% · Ultrasonic Sealed',
        unitPrice: 3.4,
        unitLabel: 'per procedure',
        notes: 'Individually packed meltblown surgical mask with 18-inch breathable bouffant cap.',
      },
    ],
  },
  {
    step: '02',
    layerName: 'Surgical Gown & Apparel',
    subtitle: 'Primary torso fluid barrier or autoclavable cotton',
    options: [
      {
        id: 'gown-40gsm',
        productId: 85,
        title: 'Surgeon Gown 40 GSM Nonwoven',
        specBadge: '40 GSM · Ribbed Elastic Cuff',
        unitPrice: 60,
        unitLabel: 'per procedure',
        notes: 'Single-use sterile workflow with Velcro neck closure and full back overlap.',
      },
      {
        id: 'gown-cotton-set',
        productId: 86,
        title: 'Pure Cotton OT Gown + Cap & Mask',
        specBadge: '100% Cotton · Autoclavable',
        unitPrice: 450,
        unitLabel: 'per reusable set',
        notes: 'Breathable pure cotton tailored for long surgical sessions in humid climates.',
      },
      {
        id: 'ppe-70gsm',
        productId: 75,
        title: '70 GSM Laminated Full Coverall PPE',
        specBadge: '70 GSM · High-Risk Isolation',
        unitPrice: 200,
        unitLabel: 'per procedure',
        notes: 'Complete coverall with sealed seams, protective goggles, and biomedical waste cover.',
      },
    ],
  },
  {
    step: '03',
    layerName: 'Hand Barrier',
    subtitle: 'Tactile sensitivity & puncture resistance',
    options: [
      {
        id: 'nitrile-blue',
        productId: 2,
        title: 'Blue Nitrile Gloves (Pair Allocation)',
        specBadge: 'ISO · CE · WHO-GMP',
        unitPrice: 5,
        unitLabel: 'per pair (₹250/100)',
        notes: 'Zero latex allergy risk, micro-textured fingertip grip for wet instrument handling.',
      },
      {
        id: 'nitrile-black',
        productId: 1,
        title: 'Black Nitrile 3 Mil (Pair Allocation)',
        specBadge: '3 Mil · Stain Masking',
        unitPrice: 5.2,
        unitLabel: 'per pair (₹260/100)',
        notes: 'Preferred in dental, dermatology, and high-contrast precision procedures.',
      },
      {
        id: 'latex-aql',
        productId: 3,
        title: 'Medical Latex AQL 1.5 (Pair Allocation)',
        specBadge: '5 gm · AQL 1.5 Tested',
        unitPrice: 4.8,
        unitLabel: 'per pair (₹240/100)',
        notes: 'High tensile stretch and clinical dexterity at economical institutional rates.',
      },
    ],
  },
  {
    step: '04',
    layerName: 'OT Surface & Footwear',
    subtitle: 'Table hygiene, CSSD wrap & floor isolation',
    options: [
      {
        id: 'wrap-shoe',
        productId: 25,
        title: 'Sterilization Wrap (75×75) + Nonwoven Shoe Cover',
        specBadge: 'CSSD Wrap · Anti-Skid Pair',
        unitPrice: 10.5,
        unitLabel: 'per procedure',
        notes: 'Pairs instrument tray wrap with breathable nonwoven OT shoe covers.',
      },
      {
        id: 'couch-sheet',
        productId: 18,
        title: 'Precut Laminated Couch Sheet + Shoe Cover',
        specBadge: 'Waterproof Back · Absorbent Top',
        unitPrice: 7.5,
        unitLabel: 'per procedure',
        notes: '1-side waterproof, 1-side absorbent sheet from 90m perforated roll + shoe covers.',
      },
    ],
  },
];

export interface ComparisonPair {
  id: string;
  tabLabel: string;
  headline: string;
  left: {
    name: string;
    subtitle: string;
    price: string;
    bestFor: string;
    metrics: { label: string; value: string }[];
  };
  right: {
    name: string;
    subtitle: string;
    price: string;
    bestFor: string;
    metrics: { label: string; value: string }[];
  };
  imageLeft: string;
  imageRight: string;
}

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 'gown-barrier',
    tabLabel: 'Disposable Nonwoven vs. Autoclavable Cotton',
    headline: 'Evaluate Fluid Barrier vs. Breathable Reuse',
    left: {
      name: 'Surgeon Gown 40 GSM Nonwoven',
      subtitle: 'Single-Use Spunbond Barrier',
      price: '₹60 / pc',
      bestFor: 'Daycare surgery, high-turnover OTs & zero laundry overhead',
      metrics: [
        { label: 'Fabric Spec', value: '40 GSM Hydrophobic Nonwoven' },
        { label: 'Cuff Seal', value: 'Ribbed Knit Elastic Cuff' },
        { label: 'Sterility Cycle', value: 'Single-Use Dispose' },
        { label: 'Fluid Repellency', value: 'High Surface Beading' },
      ],
    },
    right: {
      name: 'Pure Cotton OT Gown Set',
      subtitle: '100% Cotton Reusable System',
      price: '₹450 / set',
      bestFor: 'Extended multi-hour surgeries & in-house CSSD autoclave facilities',
      metrics: [
        { label: 'Fabric Spec', value: '100% Breathable Pure Cotton' },
        { label: 'Included Set', value: 'Gown + Matching Cap + Mask' },
        { label: 'Sterility Cycle', value: 'Washable & Autoclavable' },
        { label: 'Thermal Comfort', value: 'Maximum Airflow' },
      ],
    },
    imageLeft: EDITORIAL_ASSETS.compareSterileBarrier,
    imageRight: EDITORIAL_ASSETS.editorialSurgeonGown,
  },
  {
    id: 'glove-system',
    tabLabel: 'Blue Nitrile ISO/CE vs. Medical Latex AQL 1.5',
    headline: 'Compare Synthetic Puncture Shield vs. Natural Elasticity',
    left: {
      name: 'Blue Nitrile Examination Gloves',
      subtitle: 'ISO · CE · WHO-GMP Certified',
      price: '₹250 / 100 pcs',
      bestFor: 'Allergy-safe OTs, chemotherapy prep, dental & diagnostic labs',
      metrics: [
        { label: 'Allergen Profile', value: '100% Latex-Free & Powder-Free' },
        { label: 'Puncture Resistance', value: '3× Higher vs Standard Latex' },
        { label: 'Certifications', value: 'ISO · CE · WHO-GMP' },
        { label: 'Fingertip Finish', value: 'Micro-Textured Precision Grip' },
      ],
    },
    right: {
      name: 'Latex Examination Gloves Powdered',
      subtitle: '5 gm Heavy Clinical Grade',
      price: '₹240 / 100 pcs',
      bestFor: 'High-volume wards, general OPD examinations & rapid donning',
      metrics: [
        { label: 'Quality Level', value: 'AQL 1.5 Pinhole Inspected' },
        { label: 'Unit Weight', value: '5.0 gms Thick Natural Rubber' },
        { label: 'Donning Speed', value: 'Lightly Powdered Instant Fit' },
        { label: 'Elastic Memory', value: 'High Anatomical Stretch' },
      ],
    },
    imageLeft: EDITORIAL_ASSETS.productNitrileGloves,
    imageRight: EDITORIAL_ASSETS.productN95Respirator,
  },
];

export const HERITAGE_METRICS = [
  {
    value: '50+',
    label: 'Years in Chennai',
    detail: 'Continuous surgical supply from Mint Street, Sowcarpet',
  },
  {
    value: '89+',
    label: 'Active Medical SKUs',
    detail: 'Gowns, gloves, N95s, sterile wraps, and ward disposables',
  },
  {
    value: '24 Hr',
    label: 'Chennai Metro Dispatch',
    detail: 'Direct Mint Street fulfillment across clinics & hospitals',
  },
  {
    value: '38',
    label: 'Tamil Nadu Districts',
    detail: 'Phased institutional logistics beyond Chennai launch',
  },
] as const;

export const CLINICAL_TESTIMONIALS = [
  {
    quote:
      'Consistent 40 GSM gown stitching and reliable AQL 1.5 glove batches have kept our theatre turnover predictable for six years without stockouts.',
    author: 'Dr. Karthik Subramanian',
    role: 'Consultant Orthopedic Surgeon',
    org: 'Multi-Specialty Surgical Centre, Anna Nagar, Chennai',
  },
  {
    quote:
      'Having Boharras Inc. on Mint Street means urgent OT restocks reach our nursing home the same afternoon with full GST documentation and transparent wholesale rates.',
    author: 'Dr. Meenakshi Sundaram',
    role: 'Medical Director & OB-GYN',
    org: 'Kilpauk Maternity & Surgical Clinic, Chennai',
  },
  {
    quote:
      'Their Dweej N95 headloop respirators and individual-pack meltblown masks eliminated ear fatigue across our 8-hour dental surgical shifts.',
    author: 'Dr. Arvind Raghavan',
    role: 'Prosthodontist & Implantologist',
    org: 'Adyar Dental & Maxillofacial Practice, Chennai',
  },
] as const;
