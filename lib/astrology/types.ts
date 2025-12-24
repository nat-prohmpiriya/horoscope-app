// Zodiac Signs
export type ZodiacSign =
  | 'aries' | 'taurus' | 'gemini' | 'cancer'
  | 'leo' | 'virgo' | 'libra' | 'scorpio'
  | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export const ZODIAC_SIGNS: Record<ZodiacSign, {
  name: string;
  nameTh: string;
  symbol: string;
  element: 'fire' | 'earth' | 'air' | 'water';
  ruling_planet: string;
  dates: string;
}> = {
  aries: { name: 'Aries', nameTh: 'ราศีเมษ', symbol: '♈', element: 'fire', ruling_planet: 'Mars', dates: '21 มี.ค. - 19 เม.ย.' },
  taurus: { name: 'Taurus', nameTh: 'ราศีพฤษภ', symbol: '♉', element: 'earth', ruling_planet: 'Venus', dates: '20 เม.ย. - 20 พ.ค.' },
  gemini: { name: 'Gemini', nameTh: 'ราศีเมถุน', symbol: '♊', element: 'air', ruling_planet: 'Mercury', dates: '21 พ.ค. - 20 มิ.ย.' },
  cancer: { name: 'Cancer', nameTh: 'ราศีกรกฎ', symbol: '♋', element: 'water', ruling_planet: 'Moon', dates: '21 มิ.ย. - 22 ก.ค.' },
  leo: { name: 'Leo', nameTh: 'ราศีสิงห์', symbol: '♌', element: 'fire', ruling_planet: 'Sun', dates: '23 ก.ค. - 22 ส.ค.' },
  virgo: { name: 'Virgo', nameTh: 'ราศีกันย์', symbol: '♍', element: 'earth', ruling_planet: 'Mercury', dates: '23 ส.ค. - 22 ก.ย.' },
  libra: { name: 'Libra', nameTh: 'ราศีตุลย์', symbol: '♎', element: 'air', ruling_planet: 'Venus', dates: '23 ก.ย. - 22 ต.ค.' },
  scorpio: { name: 'Scorpio', nameTh: 'ราศีพิจิก', symbol: '♏', element: 'water', ruling_planet: 'Pluto', dates: '23 ต.ค. - 21 พ.ย.' },
  sagittarius: { name: 'Sagittarius', nameTh: 'ราศีธนู', symbol: '♐', element: 'fire', ruling_planet: 'Jupiter', dates: '22 พ.ย. - 21 ธ.ค.' },
  capricorn: { name: 'Capricorn', nameTh: 'ราศีมังกร', symbol: '♑', element: 'earth', ruling_planet: 'Saturn', dates: '22 ธ.ค. - 19 ม.ค.' },
  aquarius: { name: 'Aquarius', nameTh: 'ราศีกุมภ์', symbol: '♒', element: 'air', ruling_planet: 'Uranus', dates: '20 ม.ค. - 18 ก.พ.' },
  pisces: { name: 'Pisces', nameTh: 'ราศีมีน', symbol: '♓', element: 'water', ruling_planet: 'Neptune', dates: '19 ก.พ. - 20 มี.ค.' },
};

// Planets
export type Planet =
  | 'sun' | 'moon' | 'mercury' | 'venus' | 'mars'
  | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto'
  | 'north_node' | 'south_node' | 'chiron';

export const PLANETS: Record<Planet, {
  name: string;
  nameTh: string;
  symbol: string;
  meaning: string;
  meaningTh: string;
}> = {
  sun: { name: 'Sun', nameTh: 'ดวงอาทิตย์', symbol: '☉', meaning: 'Identity & Ego', meaningTh: 'ตัวตน บุคลิกภาพหลัก' },
  moon: { name: 'Moon', nameTh: 'ดวงจันทร์', symbol: '☽', meaning: 'Emotions & Inner Self', meaningTh: 'อารมณ์ ความรู้สึกภายใน' },
  mercury: { name: 'Mercury', nameTh: 'ดาวพุธ', symbol: '☿', meaning: 'Communication & Thinking', meaningTh: 'การสื่อสาร ความคิด' },
  venus: { name: 'Venus', nameTh: 'ดาวศุกร์', symbol: '♀', meaning: 'Love & Beauty', meaningTh: 'ความรัก ความงาม' },
  mars: { name: 'Mars', nameTh: 'ดาวอังคาร', symbol: '♂', meaning: 'Action & Energy', meaningTh: 'การกระทำ พลังงาน' },
  jupiter: { name: 'Jupiter', nameTh: 'ดาวพฤหัสบดี', symbol: '♃', meaning: 'Growth & Luck', meaningTh: 'การเติบโต โชคลาภ' },
  saturn: { name: 'Saturn', nameTh: 'ดาวเสาร์', symbol: '♄', meaning: 'Discipline & Responsibility', meaningTh: 'วินัย ความรับผิดชอบ' },
  uranus: { name: 'Uranus', nameTh: 'ดาวยูเรนัส', symbol: '♅', meaning: 'Innovation & Change', meaningTh: 'นวัตกรรม การเปลี่ยนแปลง' },
  neptune: { name: 'Neptune', nameTh: 'ดาวเนปจูน', symbol: '♆', meaning: 'Dreams & Intuition', meaningTh: 'ความฝัน สัญชาตญาณ' },
  pluto: { name: 'Pluto', nameTh: 'ดาวพลูโต', symbol: '♇', meaning: 'Transformation & Power', meaningTh: 'การเปลี่ยนแปลง อำนาจ' },
  north_node: { name: 'North Node', nameTh: 'ราหู', symbol: '☊', meaning: 'Life Purpose', meaningTh: 'เป้าหมายชีวิต' },
  south_node: { name: 'South Node', nameTh: 'เกตุ', symbol: '☋', meaning: 'Past Life Karma', meaningTh: 'กรรมจากอดีต' },
  chiron: { name: 'Chiron', nameTh: 'ไครอน', symbol: '⚷', meaning: 'Healing & Wounds', meaningTh: 'การเยียวยา บาดแผล' },
};

// Houses
export type House = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export const HOUSES: Record<House, {
  name: string;
  nameTh: string;
  meaning: string;
  meaningTh: string;
  lifeArea: string;
  lifeAreaTh: string;
}> = {
  1: { name: '1st House', nameTh: 'เรือน 1', meaning: 'Self & Identity', meaningTh: 'ตัวตน', lifeArea: 'Appearance, Personality', lifeAreaTh: 'รูปร่าง บุคลิกภาพ' },
  2: { name: '2nd House', nameTh: 'เรือน 2', meaning: 'Money & Possessions', meaningTh: 'ทรัพย์สิน', lifeArea: 'Finances, Values', lifeAreaTh: 'การเงิน คุณค่า' },
  3: { name: '3rd House', nameTh: 'เรือน 3', meaning: 'Communication', meaningTh: 'การสื่อสาร', lifeArea: 'Learning, Siblings', lifeAreaTh: 'การเรียนรู้ พี่น้อง' },
  4: { name: '4th House', nameTh: 'เรือน 4', meaning: 'Home & Family', meaningTh: 'ครอบครัว', lifeArea: 'Roots, Mother', lifeAreaTh: 'รากเหง้า แม่' },
  5: { name: '5th House', nameTh: 'เรือน 5', meaning: 'Creativity & Romance', meaningTh: 'ความคิดสร้างสรรค์', lifeArea: 'Children, Fun', lifeAreaTh: 'ลูก ความสนุก' },
  6: { name: '6th House', nameTh: 'เรือน 6', meaning: 'Health & Work', meaningTh: 'สุขภาพ', lifeArea: 'Daily Routine, Service', lifeAreaTh: 'กิจวัตร การบริการ' },
  7: { name: '7th House', nameTh: 'เรือน 7', meaning: 'Partnerships', meaningTh: 'คู่ครอง', lifeArea: 'Marriage, Business Partners', lifeAreaTh: 'การแต่งงาน หุ้นส่วน' },
  8: { name: '8th House', nameTh: 'เรือน 8', meaning: 'Transformation', meaningTh: 'การเปลี่ยนแปลง', lifeArea: 'Death, Rebirth, Shared Resources', lifeAreaTh: 'มรดก ทรัพย์สินร่วม' },
  9: { name: '9th House', nameTh: 'เรือน 9', meaning: 'Philosophy & Travel', meaningTh: 'ปรัชญา', lifeArea: 'Higher Education, Foreign Lands', lifeAreaTh: 'การศึกษาสูง ต่างประเทศ' },
  10: { name: '10th House', nameTh: 'เรือน 10', meaning: 'Career & Status', meaningTh: 'อาชีพ', lifeArea: 'Public Image, Father', lifeAreaTh: 'ชื่อเสียง พ่อ' },
  11: { name: '11th House', nameTh: 'เรือน 11', meaning: 'Friends & Goals', meaningTh: 'มิตรภาพ', lifeArea: 'Community, Hopes', lifeAreaTh: 'สังคม ความหวัง' },
  12: { name: '12th House', nameTh: 'เรือน 12', meaning: 'Spirituality & Secrets', meaningTh: 'จิตวิญญาณ', lifeArea: 'Hidden Self, Karma', lifeAreaTh: 'ตัวตนซ่อนเร้น กรรม' },
};

// Aspects
export type AspectType = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';

export const ASPECTS: Record<AspectType, {
  name: string;
  nameTh: string;
  symbol: string;
  angle: number;
  nature: 'harmonious' | 'challenging' | 'neutral';
  meaning: string;
  meaningTh: string;
}> = {
  conjunction: { name: 'Conjunction', nameTh: 'ร่วม', symbol: '☌', angle: 0, nature: 'neutral', meaning: 'Fusion of energies', meaningTh: 'การรวมพลังงาน' },
  sextile: { name: 'Sextile', nameTh: 'เซ็กซ์ไทล์', symbol: '⚹', angle: 60, nature: 'harmonious', meaning: 'Opportunities', meaningTh: 'โอกาส' },
  square: { name: 'Square', nameTh: 'จัตุรัส', symbol: '□', angle: 90, nature: 'challenging', meaning: 'Tension & Growth', meaningTh: 'ความตึงเครียด การเติบโต' },
  trine: { name: 'Trine', nameTh: 'ตรีโกณ', symbol: '△', angle: 120, nature: 'harmonious', meaning: 'Natural talents', meaningTh: 'พรสวรรค์' },
  opposition: { name: 'Opposition', nameTh: 'ตรงข้าม', symbol: '☍', angle: 180, nature: 'challenging', meaning: 'Balance needed', meaningTh: 'ต้องการสมดุล' },
};

// Birth Chart Input
export interface BirthChartInput {
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  birthCity: string;
  birthCountry: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

// Planet Position
export interface PlanetPosition {
  planet: Planet;
  sign: ZodiacSign;
  degree: number;
  minute: number;
  house: House;
  isRetrograde: boolean;
}

// House Cusp
export interface HouseCusp {
  house: House;
  sign: ZodiacSign;
  degree: number;
  minute: number;
}

// Aspect
export interface Aspect {
  planet1: Planet;
  planet2: Planet;
  aspectType: AspectType;
  orb: number; // deviation from exact angle
  isApplying: boolean; // approaching exact aspect
}

// Full Birth Chart Result
export interface BirthChart {
  input: BirthChartInput;
  planets: PlanetPosition[];
  houses: HouseCusp[];
  aspects: Aspect[];
  ascendant: {
    sign: ZodiacSign;
    degree: number;
  };
  midheaven: {
    sign: ZodiacSign;
    degree: number;
  };
  // Big Three shortcut
  sunSign: ZodiacSign;
  moonSign: ZodiacSign;
  risingSign: ZodiacSign;
}

// Life Reading Interpretation
export interface LifeReading {
  // Core Identity
  personality: string;
  emotionalNature: string;
  publicImage: string;

  // Life Areas
  career: {
    strengths: string[];
    challenges: string[];
    bestFields: string[];
    advice: string;
  };
  love: {
    loveStyle: string;
    idealPartner: string;
    challenges: string[];
    advice: string;
  };
  money: {
    earningStyle: string;
    spendingHabits: string;
    wealthPotential: string;
    advice: string;
  };
  health: {
    strengths: string[];
    vulnerabilities: string[];
    advice: string;
  };

  // Life Purpose
  lifePath: string;
  karmaLessons: string[];
  gifts: string[];

  // Key Themes
  majorThemes: string[];
  luckyFactors: {
    colors: string[];
    numbers: number[];
    days: string[];
  };
}

// Chinese Zodiac
export type ChineseAnimal =
  | 'rat' | 'ox' | 'tiger' | 'rabbit' | 'dragon' | 'snake'
  | 'horse' | 'goat' | 'monkey' | 'rooster' | 'dog' | 'pig';

export type ChineseElement = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export interface ChineseZodiac {
  animal: ChineseAnimal;
  element: ChineseElement;
  yinYang: 'yin' | 'yang';
  traits: string[];
  compatible: ChineseAnimal[];
  incompatible: ChineseAnimal[];
}
