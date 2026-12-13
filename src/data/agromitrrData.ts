import type { KhagariaBlock, ProblemCategory } from '../lib/firebase';

export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface AgriculturalProblem {
  id: number;
  category: ProblemCategory;
  title: BilingualText;
  impact: BilingualText;
  solution: BilingualText;
  detailedAction: BilingualText;
  linkedSchemes: string[];
  estimatedBudgetInLakhs: number;
}

export interface MethodDomain {
  category: ProblemCategory;
  title: BilingualText;
  problemsCovered: BilingualText;
  methods: Array<{
    name: BilingualText;
    detail: BilingualText;
  }>;
  imagePath?: string;
}

export interface GovernmentScheme {
  id: string;
  code: string;
  name: BilingualText;
  goalKey: 'irrigation' | 'machinery' | 'insurance' | 'storage' | 'credit';
  summary: BilingualText;
  eligibility: BilingualText;
  documents: BilingualText;
  linkedProblems: number[];
}

export interface RoadmapPhase {
  phaseNumber: number;
  title: BilingualText;
  timeline: BilingualText;
  actions: BilingualText[];
  responsible: BilingualText;
}

export interface BudgetLineItem {
  id: number;
  title: BilingualText;
  category: ProblemCategory;
  amountInRupees: number;
  amountLabel: BilingualText;
  purpose: BilingualText;
}

export interface ImpactPillar {
  title: BilingualText;
  points: BilingualText[];
}

export interface ScalabilityTier {
  step: number;
  title: BilingualText;
  points: BilingualText[];
}

export const KHAGARIA_BLOCKS: Array<{ value: KhagariaBlock; label: BilingualText }> = [
  { value: 'Khagaria Sadar', label: { en: 'Khagaria Sadar', hi: 'खगड़िया सदर' } },
  { value: 'Alauli', label: { en: 'Alauli', hi: 'अलौली' } },
  { value: 'Gogri', label: { en: 'Gogri', hi: 'गोगरी' } },
  { value: 'Parbatta', label: { en: 'Parbatta', hi: 'परबत्ता' } },
  { value: 'Beldaur', label: { en: 'Beldaur', hi: 'बेलदौर' } },
  { value: 'Chautham', label: { en: 'Chautham', hi: 'चौथम' } },
  { value: 'Mansi', label: { en: 'Mansi', hi: 'मानसी' } },
];

export const CATEGORY_LABELS: Record<ProblemCategory, BilingualText> = {
  natural: { en: 'Natural & Climate', hi: 'प्राकृतिक एवं जलवायु' },
  economic: { en: 'Economic & Credit', hi: 'आर्थिक एवं ऋण' },
  infrastructural: { en: 'Infrastructure', hi: 'बुनियादी ढांचा' },
  technological: { en: 'Technology & Skills', hi: 'तकनीक एवं प्रशिक्षण' },
  marketing: { en: 'Marketing & Storage', hi: 'बाजार एवं भंडारण' },
};

export const HERO_IMAGE_PATH = '/src/assets/images/hero_khagaria_farmland_1797178548272.jpg';
export const EMBANKMENT_IMAGE_PATH = '/src/assets/images/embankment_drainage_1797178547907.jpg';
export const SOLAR_PUMP_IMAGE_PATH = '/src/assets/images/solar_irrigation_farm_1797178548365.jpg';
export const COLD_STORAGE_IMAGE_PATH = '/src/assets/images/rural_cold_storage_market_1797178548880.jpg';
export const PROJECT_PDF_PATH = '/assets/aistudio/innovators_cv_ad8e14b6.pdf';

export const AGRICULTURAL_PROBLEMS: AgriculturalProblem[] = [
  {
    id: 1,
    category: 'natural',
    title: { en: 'Floods', hi: 'बाढ़ की समस्या' },
    impact: {
      en: 'Floods from rivers like Kosi, Gandak, Bagmati and Ganga damage standing crops and agricultural land.',
      hi: 'कोसी, गंडक, बागमती और गंगा जैसी नदियों की बाढ़ से खड़ी फसलें और कृषि भूमि नष्ट हो जाती है।',
    },
    solution: {
      en: 'Strengthen embankments and improve flood management.',
      hi: 'तटबंधों को मजबूत करना और बाढ़ प्रबंधन प्रणाली में सुधार करना।',
    },
    detailedAction: {
      en: 'Construction and maintenance of strong embankments, proper flood management, and early warning systems protect agricultural land and crops from flood damage.',
      hi: 'मजबूत तटबंधों का निर्माण और रखरखाव, उचित बाढ़ प्रबंधन तथा पूर्व चेतावनी प्रणाली खेतों और फसलों को बाढ़ से बचाती है।',
    },
    linkedSchemes: ['PMFBY'],
    estimatedBudgetInLakhs: 15,
  },
  {
    id: 2,
    category: 'infrastructural',
    title: { en: 'Waterlogging', hi: 'जलजमाव (Waterlogging)' },
    impact: {
      en: 'Excess water remains in low-lying fields, delaying sowing and damaging crops.',
      hi: 'निचले खेतों में अधिक पानी जमा रहने से बुवाई में देरी होती है और फसलें सड़ जाती हैं।',
    },
    solution: {
      en: 'Develop proper drainage systems.',
      hi: 'उचित जल निकासी (ड्रेनेज) प्रणाली विकसित करना।',
    },
    detailedAction: {
      en: 'Proper drainage channels, community field drains, and water pumps remove excess water from agricultural fields and prevent crop damage.',
      hi: 'खेतों से अतिरिक्त पानी निकालने के लिए उचित नालियां, सामुदायिक जल निकासी चैनल और पंप लगाए जाते हैं।',
    },
    linkedSchemes: ['PMKSY'],
    estimatedBudgetInLakhs: 8,
  },
  {
    id: 3,
    category: 'infrastructural',
    title: { en: 'Poor Irrigation Facilities', hi: 'सिंचाई सुविधाओं की कमी' },
    impact: {
      en: 'Farmers in some areas depend on rainfall and expensive private water pumps.',
      hi: 'कई क्षेत्रों में किसान वर्षा और महंगे निजी पंपों पर निर्भर रहते हैं।',
    },
    solution: {
      en: 'Provide tube wells, solar pumps and irrigation facilities.',
      hi: 'ट्यूबवेल, सोलर पंप और आधुनिक सिंचाई सुविधाएं उपलब्ध कराना।',
    },
    detailedAction: {
      en: 'Tube wells, solar-powered pumps, and drip/sprinkler irrigation ensure a regular and affordable water supply across rabi and summer crops.',
      hi: 'ट्यूबवेल, सोलर पंप और ड्रिप/स्प्रिंकलर सिंचाई से खेती के लिए नियमित और सस्ता पानी उपलब्ध होता है।',
    },
    linkedSchemes: ['PMKSY'],
    estimatedBudgetInLakhs: 12,
  },
  {
    id: 4,
    category: 'natural',
    title: { en: 'Soil Erosion', hi: 'मृदा अपरदन (मिट्टी का कटाव)' },
    impact: {
      en: 'River erosion reduces cultivable land and affects farmers’ livelihoods.',
      hi: 'नदी के कटाव से उपजाऊ कृषि भूमि कम हो रही है और किसानों की आजीविका प्रभावित होती है।',
    },
    solution: {
      en: 'Promote riverbank protection and soil conservation.',
      hi: 'नदी किनारे की सुरक्षा और मृदा संरक्षण को बढ़ावा देना।',
    },
    detailedAction: {
      en: 'Planting trees, stone pitching, bamboo structures, and constructing embankments prevent riverbank erosion and preserve soil fertility.',
      hi: 'वृक्षारोपण, स्टोन पिचिंग, बांस के ढांचे और तटबंध निर्माण से मिट्टी का कटाव रुकता है और उर्वरता बनी रहती है।',
    },
    linkedSchemes: ['PMKSY'],
    estimatedBudgetInLakhs: 15,
  },
  {
    id: 5,
    category: 'economic',
    title: { en: 'High Cost of Cultivation', hi: 'खेती की उच्च लागत' },
    impact: {
      en: 'Seeds, fertilizers, pesticides, diesel and labour are becoming increasingly expensive.',
      hi: 'बीज, खाद, कीटनाशक, डीजल और मजदूरी महंगी होने से किसानों पर आर्थिक बोझ बढ़ता है।',
    },
    solution: {
      en: 'Provide affordable agricultural inputs and subsidies.',
      hi: 'सस्ते कृषि आदान (इनपुट) और सरकारी सब्सिडी उपलब्ध कराना।',
    },
    detailedAction: {
      en: 'Government subsidies on seeds, fertilizers, pesticides, and machinery combined with compost, vermicompost, and biofertilizers lower cultivation costs.',
      hi: 'बीज, खाद और मशीनरी पर सरकारी सब्सिडी तथा कम्पोस्ट व वर्मीकम्पोस्ट के उपयोग से लागत कम की जाती है।',
    },
    linkedSchemes: ['KCC', 'SMAM'],
    estimatedBudgetInLakhs: 5,
  },
  {
    id: 6,
    category: 'technological',
    title: { en: 'Lack of Modern Technology', hi: 'आधुनिक तकनीक का अभाव' },
    impact: {
      en: 'Small farmers cannot easily afford modern machinery and equipment.',
      hi: 'छोटे किसान आसानी से आधुनिक कृषि मशीनें और उपकरण नहीं खरीद पाते।',
    },
    solution: {
      en: 'Provide agricultural machinery through subsidies and custom hiring centres.',
      hi: 'सब्सिडी और कस्टम हायरिंग सेंटर के माध्यम से कृषि यंत्र उपलब्ध कराना।',
    },
    detailedAction: {
      en: 'Introduce tractors, power tillers, seed drills, harvesters, and threshers alongside improved seeds and scientific farming techniques.',
      hi: 'कस्टम हायरिंग सेंटर के माध्यम से ट्रैक्टर, पावर टिलर, सीड ड्रिल और थ्रेशर उपलब्ध कराकर उत्पादकता बढ़ाना।',
    },
    linkedSchemes: ['SMAM'],
    estimatedBudgetInLakhs: 10,
  },
  {
    id: 7,
    category: 'marketing',
    title: { en: 'Marketing Problems', hi: 'विपणन (मार्केटिंग) की समस्या' },
    impact: {
      en: 'Farmers sometimes fail to get remunerative prices for their agricultural products due to middlemen and limited market access.',
      hi: 'बिचौलियों और सीमित मंडी पहुंच के कारण किसानों को अपनी उपज का उचित मूल्य नहीं मिल पाता।',
    },
    solution: {
      en: 'Improve market access and procurement facilities.',
      hi: 'बाजार पहुंच और सरकारी खरीद सुविधाओं में सुधार करना।',
    },
    detailedAction: {
      en: 'Develop organized agricultural markets, connect farmers to e-NAM online trading, promote direct selling, and provide digital market price updates.',
      hi: 'संगठित मंडियां, e-NAM ऑनलाइन व्यापार, सीधी बिक्री और मोबाइल पर ताजा बाजार भाव की जानकारी प्रदान करना।',
    },
    linkedSchemes: ['AIF'],
    estimatedBudgetInLakhs: 4,
  },
  {
    id: 8,
    category: 'marketing',
    title: { en: 'Lack of Cold Storage', hi: 'कोल्ड स्टोरेज की कमी' },
    impact: {
      en: 'Maize, vegetables, fruits and other produce suffer heavy post-harvest losses.',
      hi: 'मक्का, सब्जियां, फल और अन्य उत्पाद भंडारण के अभाव में कटाई के बाद खराब हो जाते हैं।',
    },
    solution: {
      en: 'Establish cold-storage and warehouse facilities.',
      hi: 'कोल्ड स्टोरेज और गोदाम सुविधाओं की स्थापना करना।',
    },
    detailedAction: {
      en: 'Establish local cold-storage units and community warehouses so farmers can preserve perishable produce and sell when prices are favourable.',
      hi: 'स्थानीय स्तर पर कोल्ड स्टोरेज और गोदाम बनने से उपज सुरक्षित रहती है और नुकसान कम होता है।',
    },
    linkedSchemes: ['AIF', 'MIDH'],
    estimatedBudgetInLakhs: 15,
  },
  {
    id: 9,
    category: 'economic',
    title: { en: 'Small Landholdings', hi: 'छोटे और बिखरे खेत' },
    impact: {
      en: 'Fragmented agricultural land makes mechanisation and commercial farming difficult.',
      hi: 'छोटी और बंटी हुई जोत के कारण मशीनीकरण और व्यावसायिक खेती कठिन हो जाती है।',
    },
    solution: {
      en: 'Encourage cooperative farming and Farmer Producer Organisations (FPOs).',
      hi: 'सहकारी खेती और किसान उत्पादक संगठनों (FPO) को बढ़ावा देना।',
    },
    detailedAction: {
      en: 'Form FPOs and cooperative groups so small farmers can collectively purchase inputs, share machinery, and sell produce in bulk.',
      hi: 'FPO और सहकारी समूह बनाकर किसान एक साथ सस्ते इनपुट खरीद सकते हैं, मशीनें साझा कर सकते हैं और बेहतर दाम पा सकते हैं।',
    },
    linkedSchemes: ['SMAM', 'AIF'],
    estimatedBudgetInLakhs: 2,
  },
  {
    id: 10,
    category: 'technological',
    title: { en: 'Lack of Agricultural Knowledge', hi: 'कृषि ज्ञान और जानकारी का अभाव' },
    impact: {
      en: 'Farmers may lack information about modern farming techniques, soil health, and government schemes.',
      hi: 'किसानों को आधुनिक खेती तकनीकों, मिट्टी जांच और सरकारी योजनाओं की समय पर जानकारी नहीं मिल पाती।',
    },
    solution: {
      en: 'Organise training and awareness programmes.',
      hi: 'नियमित कृषि प्रशिक्षण और जागरूकता कार्यक्रम आयोजित करना।',
    },
    detailedAction: {
      en: 'Run workshops and field demonstrations through Krishi Vigyan Kendras (KVKs), soil testing labs, and digital agricultural platforms.',
      hi: 'कृषि विज्ञान केंद्र (KVK) के माध्यम से कार्यशालाएं, मिट्टी परीक्षण और डिजिटल कृषि सलाह प्रदान करना।',
    },
    linkedSchemes: ['PMKSY', 'PMFBY', 'KCC'],
    estimatedBudgetInLakhs: 2,
  },
  {
    id: 11,
    category: 'natural',
    title: { en: 'Climate Change', hi: 'जलवायु परिवर्तन का प्रभाव' },
    impact: {
      en: 'Irregular rainfall, heatwaves and extreme weather affect crop production.',
      hi: 'अनिश्चित वर्षा, लू (हीटवेव) और चरम मौसम से फसल उत्पादन बुरी तरह प्रभावित होता है।',
    },
    solution: {
      en: 'Promote climate-resilient crops and scientific farming.',
      hi: 'जलवायु-सहिष्णु फसलें और वैज्ञानिक खेती को बढ़ावा देना।',
    },
    detailedAction: {
      en: 'Adopt flood-tolerant, drought-resistant, and short-duration crop varieties paired with weather forecast apps and early warning systems.',
      hi: 'बाढ़-रोधी, सूखा-रोधी और कम अवधि वाली फसल किस्मों के साथ मौसम पूर्वानुमान और पूर्व चेतावनी का उपयोग।',
    },
    linkedSchemes: ['PMFBY'],
    estimatedBudgetInLakhs: 3,
  },
  {
    id: 12,
    category: 'economic',
    title: { en: 'Lack of Agricultural Credit', hi: 'कृषि ऋण की कठिनाई' },
    impact: {
      en: 'Small and marginal farmers face difficulties obtaining affordable institutional loans.',
      hi: 'छोटे और सीमांत किसानों को समय पर सस्ता बैंक ऋण मिलने में कठिनाई होती है।',
    },
    solution: {
      en: 'Improve access to Kisan Credit Cards and institutional loans.',
      hi: 'किसान क्रेडिट कार्ड (KCC) और बैंक ऋण तक आसान पहुंच बनाना।',
    },
    detailedAction: {
      en: 'Banks and financial institutions provide affordable short-term agricultural loans through Kisan Credit Card (KCC) drives and awareness camps.',
      hi: 'बैंकों और वित्तीय संस्थानों द्वारा KCC शिविरों के माध्यम से कम ब्याज पर समयबद्ध कृषि ऋण उपलब्ध कराना।',
    },
    linkedSchemes: ['KCC'],
    estimatedBudgetInLakhs: 1,
  },
  {
    id: 13,
    category: 'technological',
    title: { en: 'Crop Diseases and Pests', hi: 'फसल रोग एवं कीट प्रकोप' },
    impact: {
      en: 'Insects and diseases reduce both the quality and quantity of agricultural production.',
      hi: 'कीट और रोग फसलों की गुणवत्ता और उपज दोनों को गंभीर नुकसान पहुंचाते हैं।',
    },
    solution: {
      en: 'Provide crop protection training and timely expert advice.',
      hi: 'फसल सुरक्षा प्रशिक्षण और समय पर विशेषज्ञ सलाह देना।',
    },
    detailedAction: {
      en: 'Provide expert guidance from KVK specialists, certified disease-resistant seeds, and balanced pest-control methods.',
      hi: 'कृषि विशेषज्ञों की सलाह, रोग-प्रतिरोधी बीज और आधुनिक कीट नियंत्रण विधियों का प्रयोग।',
    },
    linkedSchemes: ['PMFBY'],
    estimatedBudgetInLakhs: 3,
  },
  {
    id: 14,
    category: 'infrastructural',
    title: { en: 'Transportation Problems', hi: 'परिवहन और ग्रामीण सड़कों की समस्या' },
    impact: {
      en: 'Poor rural roads increase the cost and difficulty of transporting agricultural produce to markets.',
      hi: 'खराब ग्रामीण सड़कों के कारण उपज को मंडी तक ले जाने में अधिक खर्च और कठिनाई होती है।',
    },
    solution: {
      en: 'Improve rural roads and transport facilities.',
      hi: 'ग्रामीण कृषि सड़कों और परिवहन सुविधाओं को बेहतर बनाना।',
    },
    detailedAction: {
      en: 'Construct and repair rural link roads connecting flood-prone villages to procurement centres and organized markets.',
      hi: 'खेतों और गांवों को मंडियों व गोदामों से जोड़ने वाली ग्रामीण सड़कों की मरम्मत और निर्माण।',
    },
    linkedSchemes: ['AIF'],
    estimatedBudgetInLakhs: 8,
  },
  {
    id: 15,
    category: 'economic',
    title: { en: 'Low Agricultural Income', hi: 'कम कृषि आय' },
    impact: {
      en: 'High cultivation costs, recurring crop losses and unstable prices reduce farmers’ earnings.',
      hi: 'अधिक लागत, फसल नुकसान और अस्थिर बाजार भाव के कारण किसानों की शुद्ध आय कम रहती है।',
    },
    solution: {
      en: 'Improve productivity, insurance coverage and market support.',
      hi: 'उत्पादकता बढ़ाना, फसल बीमा और बाजार सहायता सुनिश्चित करना।',
    },
    detailedAction: {
      en: 'Combine better seeds, irrigation, PMFBY insurance, fair prices, and income diversification via dairy, poultry, fisheries, and vegetable cultivation.',
      hi: 'बेहतर बीज, सिंचाई, PMFBY बीमा, उचित मूल्य और डेयरी, मुर्गीपालन, मत्स्य पालन व सब्जी खेती से आय बढ़ाना।',
    },
    linkedSchemes: ['PMFBY', 'KCC', 'MIDH'],
    estimatedBudgetInLakhs: 5,
  },
];

export const METHOD_DOMAINS: MethodDomain[] = [
  {
    category: 'natural',
    title: { en: '1. Natural Problems', hi: '1. प्राकृतिक समस्याएं' },
    problemsCovered: {
      en: 'Floods, soil erosion, waterlogging, and climate change',
      hi: 'बाढ़, मृदा अपरदन, जलजमाव और जलवायु परिवर्तन',
    },
    imagePath: EMBANKMENT_IMAGE_PATH,
    methods: [
      {
        name: { en: 'Embankments', hi: 'तटबंध निर्माण' },
        detail: {
          en: 'Construct and strengthen embankments along rivers to prevent floodwater from entering agricultural fields.',
          hi: 'खेतों में बाढ़ का पानी घुसने से रोकने के लिए नदियों के किनारे तटबंधों का निर्माण और सुदृढ़ीकरण।',
        },
      },
      {
        name: { en: 'Drainage Channels', hi: 'जल निकासी नालियां' },
        detail: {
          en: 'Develop canals and drainage channels to remove excess water from waterlogged fields.',
          hi: 'जलभराव वाले खेतों से अतिरिक्त पानी निकालने के लिए नहरों और नालियों का विकास।',
        },
      },
      {
        name: { en: 'Riverbank Protection', hi: 'नदी किनारा संरक्षण' },
        detail: {
          en: 'Use stone pitching, bamboo structures, and plantation to control soil erosion.',
          hi: 'मिट्टी का कटाव रोकने के लिए स्टोन पिचिंग, बांस के ढांचे और वृक्षारोपण।',
        },
      },
      {
        name: { en: 'Climate-Resistant Seeds', hi: 'जलवायु-सहिष्णु बीज' },
        detail: {
          en: 'Use flood-tolerant, drought-resistant, and short-duration crop varieties.',
          hi: 'बाढ़-सहिष्णु, सूखा-रोधी और कम अवधि में पकने वाली फसल किस्मों का उपयोग।',
        },
      },
      {
        name: { en: 'Weather Forecasting', hi: 'मौसम पूर्वानुमान' },
        detail: {
          en: 'Use weather apps, rainfall forecasts, and early warning systems to prepare for extreme weather.',
          hi: 'चरम मौसम से बचाव के लिए मौसम ऐप, वर्षा पूर्वानुमान और पूर्व चेतावनी प्रणाली।',
        },
      },
    ],
  },
  {
    category: 'economic',
    title: { en: '2. Economic Problems', hi: '2. आर्थिक समस्याएं' },
    problemsCovered: {
      en: 'High input costs, low income, and agricultural debt',
      hi: 'उच्च कृषि लागत, कम आय और कृषि ऋण का बोझ',
    },
    methods: [
      {
        name: { en: 'Government Subsidies', hi: 'सरकारी सब्सिडी' },
        detail: {
          en: 'Provide subsidies on seeds, fertilizers, pesticides, and agricultural machinery.',
          hi: 'बीज, खाद, कीटनाशक और कृषि मशीनरी पर सीधी सरकारी सब्सिडी।',
        },
      },
      {
        name: { en: 'Kisan Credit Card (KCC)', hi: 'किसान क्रेडिट कार्ड (KCC)' },
        detail: {
          en: 'Provide affordable short-term agricultural loans through banks.',
          hi: 'बैंकों के माध्यम से सस्ता अल्पकालिक कृषि ऋण उपलब्ध कराना।',
        },
      },
      {
        name: { en: 'Crop Insurance (PMFBY)', hi: 'फसल बीमा (PMFBY)' },
        detail: {
          en: 'Protect farmers against eligible crop losses caused by calamities or pests.',
          hi: 'प्राकृतिक आपदाओं और कीटों से होने वाले फसल नुकसान की भरपाई।',
        },
      },
      {
        name: { en: 'Organic Farming', hi: 'जैविक खेती' },
        detail: {
          en: 'Encourage compost, vermicompost, and biofertilizers to cut costly chemical inputs.',
          hi: 'महंगे रासायनिक खाद पर निर्भरता घटाने के लिए कम्पोस्ट, वर्मीकम्पोस्ट और जैव-उर्वरक।',
        },
      },
      {
        name: { en: 'Income Diversification', hi: 'आय के वैकल्पिक स्रोत' },
        detail: {
          en: 'Promote dairy farming, poultry, fisheries, and vegetable cultivation.',
          hi: 'डेयरी, मुर्गीपालन, मत्स्य पालन और सब्जी उत्पादन को बढ़ावा देना।',
        },
      },
    ],
  },
  {
    category: 'infrastructural',
    title: { en: '3. Infrastructural Problems', hi: '3. बुनियादी ढांचागत समस्याएं' },
    problemsCovered: {
      en: 'Poor irrigation, roads, storage, and drainage facilities',
      hi: 'सिंचाई, सड़क, भंडारण और जल निकासी की कमी',
    },
    imagePath: SOLAR_PUMP_IMAGE_PATH,
    methods: [
      {
        name: { en: 'Tube Wells & Solar Pumps', hi: 'ट्यूबवेल एवं सोलर पंप' },
        detail: {
          en: 'Install tube wells, electric pumps, and solar-powered irrigation pumps.',
          hi: 'सिंचाई के लिए ट्यूबवेल, इलेक्ट्रिक और सौर ऊर्जा चालित पंप लगाना।',
        },
      },
      {
        name: { en: 'Drip & Sprinkler Irrigation', hi: 'ड्रिप एवं स्प्रिंकलर सिंचाई' },
        detail: {
          en: 'Use water-efficient micro-irrigation systems to reduce water wastage.',
          hi: 'पानी की बचत के लिए सूक्ष्म सिंचाई प्रणालियों का उपयोग।',
        },
      },
      {
        name: { en: 'Rural Road Development', hi: 'ग्रामीण सड़क विकास' },
        detail: {
          en: 'Construct and repair roads to improve transport of agricultural produce.',
          hi: 'उपज को मंडी तक पहुंचाने के लिए ग्रामीण सड़कों का निर्माण और मरम्मत।',
        },
      },
      {
        name: { en: 'Cold Storage & Warehouses', hi: 'कोल्ड स्टोरेज एवं गोदाम' },
        detail: {
          en: 'Preserve perishable vegetables, fruits, and maize harvest safely.',
          hi: 'सब्जियों, फलों और मक्का को खराब होने से बचाने के लिए भंडारण सुविधा।',
        },
      },
      {
        name: { en: 'Drainage Infrastructure', hi: 'सामुदायिक ड्रेनेज ढांचा' },
        detail: {
          en: 'Construct field drains and community drainage channels to remove excess water.',
          hi: 'खेतों से अतिरिक्त पानी हटाने के लिए सामुदायिक जल निकासी चैनल।',
        },
      },
    ],
  },
  {
    category: 'technological',
    title: { en: '4. Technological Problems', hi: '4. तकनीकी समस्याएं' },
    problemsCovered: {
      en: 'Lack of machinery, improved seeds, and scientific knowledge',
      hi: 'मशीनरी, उन्नत बीज और वैज्ञानिक जानकारी की कमी',
    },
    methods: [
      {
        name: { en: 'Modern Machinery', hi: 'आधुनिक कृषि यंत्र' },
        detail: {
          en: 'Introduce tractors, power tillers, seed drills, harvesters, and threshers.',
          hi: 'ट्रैक्टर, पावर टिलर, सीड ड्रिल, हार्वेस्टर और थ्रेशर का उपयोग।',
        },
      },
      {
        name: { en: 'Improved Certified Seeds', hi: 'उन्नत प्रमाणित बीज' },
        detail: {
          en: 'Distribute certified, high-yielding, and disease-resistant seed varieties.',
          hi: 'अधिक उपज देने वाले और रोग-प्रतिरोधी प्रमाणित बीजों का वितरण।',
        },
      },
      {
        name: { en: 'Soil Testing', hi: 'मृदा परीक्षण (Soil Testing)' },
        detail: {
          en: 'Use soil testing kits and labs to identify nutrients and exact fertilizer needs.',
          hi: 'मिट्टी के पोषक तत्व और सटीक खाद की मात्रा जानने के लिए मृदा परीक्षण।',
        },
      },
      {
        name: { en: 'Farmer Training (KVKs)', hi: 'किसान प्रशिक्षण (KVK)' },
        detail: {
          en: 'Organise workshops and field demonstrations through Krishi Vigyan Kendras.',
          hi: 'कृषि विज्ञान केंद्रों के माध्यम से प्रशिक्षण कार्यशालाएं और फसल प्रदर्शन।',
        },
      },
      {
        name: { en: 'Digital Technology', hi: 'डिजिटल कृषि तकनीक' },
        detail: {
          en: 'Use mobile apps and online platforms for weather, prices, and expert advice.',
          hi: 'मौसम, मंडी भाव और विशेषज्ञ सलाह के लिए मोबाइल ऐप व ऑनलाइन पोर्टल।',
        },
      },
    ],
  },
  {
    category: 'marketing',
    title: { en: '5. Marketing Problems', hi: '5. विपणन समस्याएं' },
    problemsCovered: {
      en: 'Price fluctuations, middlemen, and limited market access',
      hi: 'भाव में उतार-चढ़ाव, बिचौलिए और सीमित मंडी पहुंच',
    },
    imagePath: COLD_STORAGE_IMAGE_PATH,
    methods: [
      {
        name: { en: 'Organised Agricultural Markets', hi: 'संगठित कृषि मंडियां' },
        detail: {
          en: 'Develop organised markets and improve existing APMC market facilities.',
          hi: 'संगठित बाजार विकसित करना और मौजूदा मंडी सुविधाओं को बेहतर बनाना।',
        },
      },
      {
        name: { en: 'e-NAM Platform', hi: 'e-NAM ऑनलाइन प्लेटफॉर्म' },
        detail: {
          en: 'Use the National Agriculture Market (e-NAM) for transparent online trading.',
          hi: 'पारदर्शी ऑनलाइन बिक्री और बेहतर मंडी पहुंच के लिए e-NAM का उपयोग।',
        },
      },
      {
        name: { en: 'Farmer Producer Organisations (FPOs)', hi: 'किसान उत्पादक संगठन (FPO)' },
        detail: {
          en: 'Form collectives to buy inputs in bulk and sell produce at stronger prices.',
          hi: 'सामूहिक रूप से सस्ते इनपुट खरीदने और बेहतर दाम पर उपज बेचने के लिए FPO।',
        },
      },
      {
        name: { en: 'Direct Marketing', hi: 'सीधा विपणन (Direct Selling)' },
        detail: {
          en: 'Connect farmers directly with consumers, wholesalers, and food-processing firms.',
          hi: 'किसानों को सीधे उपभोक्ताओं, थोक विक्रेताओं और फूड प्रोसेसिंग कंपनियों से जोड़ना।',
        },
      },
      {
        name: { en: 'Digital Market Information', hi: 'बाजार भाव की जानकारी' },
        detail: {
          en: 'Check live mandi prices on mobile phones and portals before selling crops.',
          hi: 'फसल बेचने से पहले मोबाइल और पोर्टल पर ताजा बाजार भाव की जांच।',
        },
      },
    ],
  },
];

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: 'PMKSY',
    code: 'PMKSY',
    goalKey: 'irrigation',
    name: {
      en: 'PM Krishi Sinchayee Yojana',
      hi: 'प्रधानमंत्री कृषि सिंचाई योजना (PMKSY)',
    },
    summary: {
      en: 'Provides financial assistance to farmers for installing drip and sprinkler irrigation systems to improve water efficiency and ensure reliable irrigation.',
      hi: 'खेतों में ड्रिप और स्प्रिंकलर सिंचाई प्रणाली लगाने के लिए किसानों को वित्तीय सहायता प्रदान करती है ताकि पानी की बचत हो और नियमित सिंचाई मिले।',
    },
    eligibility: {
      en: 'All farmers in Khagaria with cultivable land records (LPC/Jamabandi) seeking micro-irrigation or solar/tube-well water efficiency support.',
      hi: 'खगड़िया के सभी किसान जिनके पास कृषि भूमि दस्तावेज (LPC/रसीद) हैं और जो सूक्ष्म सिंचाई लगाना चाहते हैं।',
    },
    documents: {
      en: 'Aadhaar, Land Possession Certificate (LPC) / Revenue Receipt, Bank Passbook, DBT Farmer Registration.',
      hi: 'आधार कार्ड, भूमि स्वामित्व प्रमाण पत्र (LPC) / लगान रसीद, बैंक पासबुक, DBT किसान पंजीकरण।',
    },
    linkedProblems: [2, 3, 4, 10],
  },
  {
    id: 'SMAM',
    code: 'SMAM',
    goalKey: 'machinery',
    name: {
      en: 'Sub-Mission on Agricultural Mechanization',
      hi: 'कृषि यंत्रीकरण पर उप-मिशन (SMAM)',
    },
    summary: {
      en: 'Provides subsidies for purchasing agricultural machinery and equipment such as tractors, power tillers, seed drills, and harvesters, and supports Custom Hiring Centres.',
      hi: 'ट्रैक्टर, पावर टिलर, सीड ड्रिल, हार्वेस्टर और थ्रेशर जैसे कृषि यंत्र खरीदने तथा कस्टम हायरिंग सेंटर स्थापित करने पर सब्सिडी देती है।',
    },
    eligibility: {
      en: 'Individual small/marginal farmers, SHGs, Cooperative Societies, and registered FPOs in Khagaria blocks.',
      hi: 'व्यक्तिगत छोटे/सीमांत किसान, स्वयं सहायता समूह, सहकारी समितियां और पंजीकृत FPO।',
    },
    documents: {
      en: 'DBT Farmer ID, Aadhaar, Land Record, Machinery Quotation from authorized dealer, Caste Certificate (if applicable).',
      hi: 'DBT किसान पंजीकरण, आधार, भूमि दस्तावेज, अधिकृत डीलर का कोटेशन, बैंक खाता विवरण।',
    },
    linkedProblems: [5, 6, 9],
  },
  {
    id: 'PMFBY',
    code: 'PMFBY',
    goalKey: 'insurance',
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana',
      hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    },
    summary: {
      en: 'Provides comprehensive crop insurance protection against eligible crop losses caused by floods, waterlogging, erratic rainfall, pests, and plant diseases.',
      hi: 'बाढ़, जलजमाव, अनिश्चित वर्षा, कीटों और रोगों के कारण फसल नष्ट होने पर किसानों को बीमा सुरक्षा और मुआवजा प्रदान करती है।',
    },
    eligibility: {
      en: 'Both loanee (KCC) and non-loanee farmers cultivating notified crops (maize, paddy, wheat, vegetables) in Khagaria.',
      hi: 'खगड़िया में अधिसूचित फसलें (मक्का, धान, गेहूं, सब्जियां) उगाने वाले ऋणी (KCC) एवं गैर-ऋणी किसान।',
    },
    documents: {
      en: 'Aadhaar, Land Record or Tenant Cultivation Declaration, Sowing Certificate, Bank Account details.',
      hi: 'आधार कार्ड, भूमि दस्तावेज या बटाईदार प्रमाण पत्र, बुवाई प्रमाण पत्र, बैंक पासबुक।',
    },
    linkedProblems: [1, 10, 11, 13, 15],
  },
  {
    id: 'AIF',
    code: 'AIF',
    goalKey: 'storage',
    name: {
      en: 'Agriculture Infrastructure Fund',
      hi: 'कृषि अवसंरचना कोष (AIF)',
    },
    summary: {
      en: 'Provides medium-to-long-term loans with interest subvention for building post-harvest infrastructure including warehouses, cold storage facilities, and grading units.',
      hi: 'गोदाम, कोल्ड स्टोरेज, ग्रेडिंग यूनिट और कटाई-उपरांत ढांचा विकसित करने के लिए ब्याज छूट के साथ दीर्घकालिक ऋण प्रदान करती है।',
    },
    eligibility: {
      en: 'Farmers, FPOs, Primary Agricultural Credit Societies (PACS), Agri-entrepreneurs, and Self-Help Groups.',
      hi: 'किसान, FPO, पैक्स (PACS), कृषि उद्यमी और स्वयं सहायता समूह।',
    },
    documents: {
      en: 'Project Report (DPR), Land/Lease Documents, Registration Certificate (for FPO/PACS), KYC & Bank Approval.',
      hi: 'परियोजना रिपोर्ट (DPR), भूमि/लीज दस्तावेज, पंजीकरण प्रमाण पत्र, केवाईसी और बैंक विवरण।',
    },
    linkedProblems: [7, 8, 9, 14],
  },
  {
    id: 'MIDH',
    code: 'MIDH',
    goalKey: 'storage',
    name: {
      en: 'Mission for Integrated Development of Horticulture',
      hi: 'एकीकृत बागवानी विकास मिशन (MIDH)',
    },
    summary: {
      en: 'Provides financial assistance for horticulture cultivation and eligible infrastructure projects, including cold storage and pack-houses, to reduce post-harvest losses.',
      hi: 'बागवानी फसलों और कोल्ड स्टोरेज व पैक-हाउस जैसी अवसंरचना के लिए वित्तीय सहायता देकर फसल कटाई के बाद के नुकसान को कम करती है।',
    },
    eligibility: {
      en: 'Farmers, horticulture clusters, and FPOs cultivating fruits, vegetables, and high-value crops.',
      hi: 'फल, सब्जी और बागवानी की खेती करने वाले किसान, क्लस्टर समूह और FPO।',
    },
    documents: {
      en: 'DBT Farmer Registration, Aadhaar, Land Record, Horticulture Cluster/Bank Appraisal Documents.',
      hi: 'DBT किसान पंजीकरण, आधार कार्ड, भूमि दस्तावेज और बागवानी परियोजना विवरण।',
    },
    linkedProblems: [8, 15],
  },
  {
    id: 'KCC',
    code: 'KCC',
    goalKey: 'credit',
    name: {
      en: 'Kisan Credit Card',
      hi: 'किसान क्रेडिट कार्ड (KCC)',
    },
    summary: {
      en: 'Provides timely, affordable short-term institutional credit at subsidized interest rates for purchasing seeds, fertilizers, pesticides, and meeting cultivation expenses.',
      hi: 'बीज, खाद, कीटनाशक खरीदने और खेती के खर्चों को पूरा करने के लिए कम ब्याज दर पर समय पर संस्थागत ऋण उपलब्ध कराती है।',
    },
    eligibility: {
      en: 'Individual/joint cultivator farmers, tenant farmers, oral lessees, and SHGs/dairy/fisheries farmers in Khagaria.',
      hi: 'खगड़िया के व्यक्तिगत/संयुक्त किसान, बटाईदार, पशुपालक और मत्स्य पालक किसान।',
    },
    documents: {
      en: 'Filled KCC Application, Aadhaar & PAN, Land Possession Proof / Lease Agreement, Passport Photos.',
      hi: 'KCC आवेदन पत्र, आधार एवं पैन कार्ड, भूमि स्वामित्व/बटाईदार प्रमाण, पासपोर्ट साइज फोटो।',
    },
    linkedProblems: [5, 10, 12, 15],
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phaseNumber: 1,
    title: {
      en: 'Survey & Problem Identification',
      hi: 'सर्वेक्षण एवं समस्या की पहचान',
    },
    timeline: { en: 'Months 1–2', hi: 'माह 1–2' },
    actions: [
      {
        en: 'Conduct village-level surveys in flood-affected and agricultural panchayats.',
        hi: 'बाढ़ प्रभावित और कृषि गांवों में विस्तृत सर्वेक्षण आयोजित करना।',
      },
      {
        en: 'Identify farmers’ major local problems across Khagaria blocks.',
        hi: 'खगड़िया के प्रखंडों में किसानों की प्रमुख समस्याओं की पहचान करना।',
      },
      {
        en: 'Collect baseline data on soil health, irrigation, crops, and markets.',
        hi: 'मिट्टी, सिंचाई, फसलों और मंडियों की स्थिति का डेटा एकत्र करना।',
      },
      {
        en: 'Map the most vulnerable riverine agricultural areas.',
        hi: 'सबसे अधिक संवेदनशील बाढ़/कटाव प्रभावित कृषि क्षेत्रों को चिन्हित करना।',
      },
    ],
    responsible: {
      en: 'District Administration, Agriculture Department, and Gram Panchayats',
      hi: 'जिला प्रशासन, कृषि विभाग एवं ग्राम पंचायतें',
    },
  },
  {
    phaseNumber: 2,
    title: {
      en: 'Financial & Government Support',
      hi: 'वित्तीय एवं सरकारी सहायता',
    },
    timeline: { en: 'Months 2–4', hi: 'माह 2–4' },
    actions: [
      {
        en: 'Help farmers access government input and machinery subsidies.',
        hi: 'किसानों को सरकारी कृषि आदान और यंत्र सब्सिडी का लाभ दिलाना।',
      },
      {
        en: 'Facilitate affordable short-term agricultural loans via KCC.',
        hi: 'किसान क्रेडिट कार्ड (KCC) के माध्यम से सस्ते कृषि ऋण उपलब्ध कराना।',
      },
      {
        en: 'Increase PMFBY crop insurance registration before monsoon & rabi seasons.',
        hi: 'खरीफ और रबी से पहले फसल बीमा (PMFBY) पंजीकरण बढ़ाना।',
      },
      {
        en: 'Run awareness camps on central and state agricultural schemes.',
        hi: 'सरकारी कृषि योजनाओं की जानकारी के लिए जागरूकता शिविर चलाना।',
      },
    ],
    responsible: {
      en: 'Banks, Agriculture Department, and Government Agencies',
      hi: 'बैंक, कृषि विभाग एवं सरकारी एजेंसियां',
    },
  },
  {
    phaseNumber: 3,
    title: {
      en: 'Infrastructure Development',
      hi: 'बुनियादी ढांचा विकास',
    },
    timeline: { en: 'Months 3–12', hi: 'माह 3–12' },
    actions: [
      {
        en: 'Strengthen river flood protection and embankments.',
        hi: 'नदी तटबंधों और बाढ़ सुरक्षा संरचनाओं को मजबूत करना।',
      },
      {
        en: 'Develop tube wells, solar pumps, and field drainage channels.',
        hi: 'सिंचाई के लिए ट्यूबवेल, सोलर पंप और जल निकासी नालियां बनाना।',
      },
      {
        en: 'Improve rural agricultural link roads for produce transport.',
        hi: 'उपज परिवहन के लिए ग्रामीण कृषि सड़कों का निर्माण और सुधार।',
      },
      {
        en: 'Construct community warehouses and cold-storage facilities.',
        hi: 'गोदामों और स्थानीय कोल्ड स्टोरेज केंद्रों का निर्माण करना।',
      },
    ],
    responsible: {
      en: 'District Administration, Irrigation Department, and Rural Development Department',
      hi: 'जिला प्रशासन, सिंचाई विभाग एवं ग्रामीण विकास विभाग',
    },
  },
  {
    phaseNumber: 4,
    title: {
      en: 'Technology & Modern Farming',
      hi: 'तकनीक एवं आधुनिक खेती',
    },
    timeline: { en: '6–18 Months', hi: '6–18 माह' },
    actions: [
      {
        en: 'Distribute certified quality seeds and shared modern farming machinery.',
        hi: 'प्रमाणित उन्नत बीज और आधुनिक कृषि उपकरण उपलब्ध कराना।',
      },
      {
        en: 'Organize farmer training workshops and field demonstrations.',
        hi: 'किसान प्रशिक्षण कार्यक्रम और खेत प्रदर्शन आयोजित करना।',
      },
      {
        en: 'Promote flood-tolerant and climate-resilient crop varieties.',
        hi: 'जलवायु-सहिष्णु और बाढ़-रोधी फसल किस्मों को बढ़ावा देना।',
      },
      {
        en: 'Introduce soil testing kits and scientific nutrient management.',
        hi: 'मृदा परीक्षण और वैज्ञानिक खेती के तरीकों को लागू करना।',
      },
    ],
    responsible: {
      en: 'Agriculture Department, Krishi Vigyan Kendra (KVK), and Agricultural Experts',
      hi: 'कृषि विभाग, कृषि विज्ञान केंद्र (KVK) एवं कृषि विशेषज्ञ',
    },
  },
  {
    phaseNumber: 5,
    title: {
      en: 'Market Development & Evaluation',
      hi: 'बाजार विकास एवं मूल्यांकन',
    },
    timeline: { en: '12–24 Months', hi: '12–24 माह' },
    actions: [
      {
        en: 'Develop local organised agricultural markets and collection hubs.',
        hi: 'स्थानीय संगठित कृषि मंडियों और संग्रह केंद्रों का विकास करना।',
      },
      {
        en: 'Promote Farmer Producer Organizations (FPOs) for collective bargaining.',
        hi: 'सामूहिक बिक्री और खरीद के लिए किसान उत्पादक संगठन (FPO) बनाना।',
      },
      {
        en: 'Provide digital market price information and e-NAM onboarding.',
        hi: 'डिजिटल मंडी भाव की जानकारी और e-NAM से जुड़ाव सुनिश्चित करना।',
      },
      {
        en: 'Encourage direct selling and monitor farmers’ income and productivity.',
        hi: 'सीधी बिक्री को बढ़ावा देना और किसानों की आय व उत्पादकता की निगरानी करना।',
      },
    ],
    responsible: {
      en: 'Agricultural Marketing Department, FPOs, and Local Authorities',
      hi: 'कृषि विपणन विभाग, FPO एवं स्थानीय प्राधिकरण',
    },
  },
];

export const BUDGET_LINE_ITEMS: BudgetLineItem[] = [
  {
    id: 1,
    title: { en: 'Floods & Soil Erosion', hi: 'बाढ़ एवं मृदा अपरदन' },
    category: 'natural',
    amountInRupees: 1500000,
    amountLabel: { en: '₹15,00,000', hi: '₹15,00,000' },
    purpose: {
      en: 'Repairing embankments and protecting riverbanks to prevent flood damage and erosion.',
      hi: 'बाढ़ से बचाव के लिए तटबंधों की मरम्मत और नदी किनारे की सुरक्षा।',
    },
  },
  {
    id: 7,
    title: { en: 'Lack of Cold Storage', hi: 'कोल्ड स्टोरेज स्थापना' },
    category: 'marketing',
    amountInRupees: 1500000,
    amountLabel: { en: '₹15,00,000', hi: '₹15,00,000' },
    purpose: {
      en: 'Establish small storage and post-harvest facilities to reduce crop wastage.',
      hi: 'फसल बर्बादी रोकने के लिए छोटे कोल्ड स्टोरेज और भंडारण केंद्र।',
    },
  },
  {
    id: 3,
    title: { en: 'Poor Irrigation', hi: 'सिंचाई सुविधा विकास' },
    category: 'infrastructural',
    amountInRupees: 1200000,
    amountLabel: { en: '₹12,00,000', hi: '₹12,00,000' },
    purpose: {
      en: 'Installing tube wells and solar irrigation pumps for regular water supply.',
      hi: 'नियमित सिंचाई के लिए ट्यूबवेल और सौर ऊर्जा पंप लगाना।',
    },
  },
  {
    id: 5,
    title: { en: 'Lack of Modern Technology', hi: 'आधुनिक कृषि तकनीक' },
    category: 'technological',
    amountInRupees: 1000000,
    amountLabel: { en: '₹10,00,000', hi: '₹10,00,000' },
    purpose: {
      en: 'Purchase tractors, seed drills, and shared machinery for farming efficiency.',
      hi: 'ट्रैक्टर, सीड ड्रिल और साझा कृषि उपकरणों की खरीद।',
    },
  },
  {
    id: 2,
    title: { en: 'Waterlogging', hi: 'जलजमाव निकासी' },
    category: 'infrastructural',
    amountInRupees: 800000,
    amountLabel: { en: '₹8,00,000', hi: '₹8,00,000' },
    purpose: {
      en: 'Constructing drainage channels and installing water pumps to clear excess water.',
      hi: 'खेतों से अतिरिक्त पानी निकालने के लिए नालियां और पंप।',
    },
  },
  {
    id: 11,
    title: { en: 'Transportation Problems', hi: 'ग्रामीण सड़क एवं परिवहन' },
    category: 'infrastructural',
    amountInRupees: 800000,
    amountLabel: { en: '₹8,00,000', hi: '₹8,00,000' },
    purpose: {
      en: 'Improve rural roads and transport links so produce reaches markets at lower cost.',
      hi: 'मंडी तक उपज पहुंचाने के लिए ग्रामीण सड़कों और परिवहन में सुधार।',
    },
  },
  {
    id: 4,
    title: { en: 'High Cultivation Costs', hi: 'खेती लागत सब्सिडी' },
    category: 'economic',
    amountInRupees: 500000,
    amountLabel: { en: '₹5,00,000', hi: '₹5,00,000' },
    purpose: {
      en: 'Subsidies and input support for seeds, fertilizers, and essential materials.',
      hi: 'बीज, खाद और अन्य कृषि आदानों पर सब्सिडी एवं सहायता।',
    },
  },
  {
    id: 6,
    title: { en: 'Marketing Problems', hi: 'बाजार एवं विपणन सहायता' },
    category: 'marketing',
    amountInRupees: 400000,
    amountLabel: { en: '₹4,00,000', hi: '₹4,00,000' },
    purpose: {
      en: 'Develop local market facilities and support farmer selling groups.',
      hi: 'बाजार सुविधाएं विकसित करना और किसान समूहों की मदद करना।',
    },
  },
  {
    id: 10,
    title: { en: 'Climate Change & Crop Diseases', hi: 'जलवायु परिवर्तन एवं फसल सुरक्षा' },
    category: 'natural',
    amountInRupees: 300000,
    amountLabel: { en: '₹3,00,000', hi: '₹3,00,000' },
    purpose: {
      en: 'Provide resilient seeds, crop protection measures, and insurance support.',
      hi: 'उन्नत बीज, फसल सुरक्षा उपाय और बीमा सहायता।',
    },
  },
  {
    id: 8,
    title: { en: 'Small Landholdings & FPOs', hi: 'सहकारी खेती एवं FPO' },
    category: 'economic',
    amountInRupees: 200000,
    amountLabel: { en: '₹2,00,000', hi: '₹2,00,000' },
    purpose: {
      en: 'Promote cooperative farming and build Farmer Producer Organisations.',
      hi: 'सहकारी खेती और किसान उत्पादक संगठनों (FPO) का गठन।',
    },
  },
  {
    id: 9,
    title: { en: 'Agricultural Knowledge & Training', hi: 'कृषि प्रशिक्षण एवं जागरूकता' },
    category: 'technological',
    amountInRupees: 200000,
    amountLabel: { en: '₹2,00,000', hi: '₹2,00,000' },
    purpose: {
      en: 'Organise farmer workshops and awareness campaigns on modern practices.',
      hi: 'आधुनिक खेती पर किसान प्रशिक्षण और जागरूकता अभियान।',
    },
  },
  {
    id: 12,
    title: { en: 'Agricultural Credit Facilitation', hi: 'कृषि ऋण जागरूकता' },
    category: 'economic',
    amountInRupees: 100000,
    amountLabel: { en: '₹1,00,000', hi: '₹1,00,000' },
    purpose: {
      en: 'Organise financial literacy camps and facilitate KCC institutional loans.',
      hi: 'KCC और सस्ते बैंक ऋण की सुविधा के लिए वित्तीय जागरूकता।',
    },
  },
];

export const TOTAL_BUDGET_RUPEES = 8500000;

export const EXPECTED_IMPACT_PILLARS: ImpactPillar[] = [
  {
    title: { en: 'Reduction in Flood-Related Losses', hi: 'बाढ़ जनित नुकसान में कमी' },
    points: [
      { en: 'Improved drainage and embankment protection', hi: 'बेहतर जल निकासी और तटबंध सुरक्षा' },
      { en: 'Reduced crop damage due to waterlogging and floods', hi: 'जलजमाव और बाढ़ से फसल क्षति में कमी' },
      { en: 'Increased adoption of climate-resilient crops', hi: 'जलवायु-सहिष्णु फसलों को अपनाने में वृद्धि' },
    ],
  },
  {
    title: { en: 'Improvement in Farmers’ Income', hi: 'किसानों की आय में सुधार' },
    points: [
      { en: 'Better prices for agricultural products', hi: 'कृषि उपज के बेहतर बाजार मूल्य' },
      { en: 'Reduced dependence on middlemen', hi: 'बिचौलियों पर निर्भरता में कमी' },
      { en: 'Increased access to subsidies, loans, and crop insurance', hi: 'सब्सिडी, ऋण और फसल बीमा तक बेहतर पहुंच' },
    ],
  },
  {
    title: { en: 'Development of Agricultural Infrastructure', hi: 'कृषि बुनियादी ढांचे का विकास' },
    points: [
      { en: 'Better rural roads and irrigation facilities', hi: 'बेहतर ग्रामीण सड़कें और सिंचाई सुविधाएं' },
      { en: 'Availability of warehouses and cold storage', hi: 'गोदाम और कोल्ड स्टोरेज की उपलब्धता' },
      { en: 'Reduced post-harvest losses across maize & vegetables', hi: 'मक्का और सब्जियों के कटाई-उपरांत नुकसान में कमी' },
    ],
  },
  {
    title: { en: 'Employment Generation', hi: 'रोजगार सृजन' },
    points: [
      { en: 'Creation of local employment opportunities in agriculture', hi: 'कृषि क्षेत्र में स्थानीय रोजगार के अवसर' },
      { en: 'Development of small agricultural businesses', hi: 'लघु कृषि व्यवसायों का विकास' },
      { en: 'Increased opportunities for rural youth and women', hi: 'ग्रामीण युवाओं और महिलाओं के लिए नए अवसर' },
    ],
  },
  {
    title: { en: 'Promotion of Modern Technology', hi: 'आधुनिक तकनीक का प्रसार' },
    points: [
      { en: 'Increased use of shared agricultural machinery', hi: 'आधुनिक कृषि यंत्रों का बढ़ता उपयोग' },
      { en: 'Improved farming knowledge through KVK training', hi: 'प्रशिक्षण से खेती के ज्ञान में सुधार' },
      { en: 'Greater awareness of digital agricultural services', hi: 'डिजिटल कृषि सेवाओं के प्रति जागरूकता' },
    ],
  },
];

export const SCALABILITY_TIERS: ScalabilityTier[] = [
  {
    step: 1,
    title: { en: 'Village-Level Expansion', hi: 'ग्राम स्तरीय विस्तार' },
    points: [
      { en: 'Initially implement the plan in selected flood-affected villages.', hi: 'शुरुआत में चयनित बाढ़ प्रभावित गांवों में योजना लागू करना।' },
      { en: 'Extend successful activities to neighbouring villages.', hi: 'सफल गतिविधियों को अन्य गांवों तक पहुंचाना।' },
      { en: 'Encourage farmer participation and community involvement.', hi: 'किसानों की भागीदारी और सामुदायिक सहयोग बढ़ाना।' },
    ],
  },
  {
    step: 2,
    title: { en: 'Block-Level Expansion', hi: 'प्रखंड स्तरीय विस्तार' },
    points: [
      { en: 'Expand the project across all 7 blocks of Khagaria district.', hi: 'खगड़िया जिले के सभी 7 प्रखंडों में परियोजना का विस्तार।' },
      { en: 'Establish farmer training and agricultural support centres.', hi: 'किसान प्रशिक्षण और कृषि सहायता केंद्र स्थापित करना।' },
      { en: 'Improve block-wide irrigation, drainage, and storage facilities.', hi: 'सिंचाई, ड्रेनेज और भंडारण सुविधाओं में सुधार।' },
    ],
  },
  {
    step: 3,
    title: { en: 'District-Level Expansion', hi: 'जिला स्तरीय विस्तार' },
    points: [
      { en: 'Apply successful solutions uniformly throughout Khagaria.', hi: 'सफल समाधानों को पूरे खगड़िया जिले में लागू करना।' },
      { en: 'Connect farmers directly with agricultural markets and FPOs.', hi: 'किसानों को मंडियों और FPO से जोड़ना।' },
      { en: 'Develop district-level agricultural infrastructure.', hi: 'जिला स्तरीय कृषि अवसंरचना का निर्माण करना।' },
    ],
  },
  {
    step: 4,
    title: { en: 'Technology-Based Scalability', hi: 'तकनीक आधारित विस्तार' },
    points: [
      { en: 'Introduce mobile applications for weather and market information.', hi: 'मौसम और बाजार भाव के लिए मोबाइल ऐप का उपयोग।' },
      { en: 'Promote digital farming and soil testing services.', hi: 'डिजिटल खेती और मृदा परीक्षण को बढ़ावा देना।' },
      { en: 'Provide online access to government agricultural schemes.', hi: 'सरकारी योजनाओं तक ऑनलाइन पहुंच सुनिश्चित करना।' },
    ],
  },
  {
    step: 5,
    title: { en: 'Financial Scalability', hi: 'वित्तीय विस्तार एवं स्थायित्व' },
    points: [
      { en: 'Utilize central & state government schemes and subsidies.', hi: 'सरकारी कृषि योजनाओं और सब्सिडी का समुचित उपयोग।' },
      { en: 'Encourage cooperation with banks and financial institutions.', hi: 'बैंकों और वित्तीय संस्थानों के साथ समन्वय बढ़ाना।' },
      { en: 'Promote public-private partnerships where appropriate.', hi: 'आवश्यकतानुसार सार्वजनिक-निजी भागीदारी (PPP) को बढ़ावा देना।' },
    ],
  },
];
