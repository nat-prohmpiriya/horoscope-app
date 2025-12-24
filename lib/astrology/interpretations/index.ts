import { ZodiacSign, Planet, House, BirthChart, LifeReading, PlanetPosition, ZODIAC_SIGNS } from '../types';

// Sign interpretations for personality
const SIGN_PERSONALITY: Record<ZodiacSign, { th: string; en: string }> = {
  aries: {
    th: 'คุณเป็นคนกล้าหาญ มีความเป็นผู้นำ ชอบเริ่มต้นสิ่งใหม่ๆ มีพลังและความมุ่งมั่นสูง แต่บางครั้งอาจใจร้อนและหุนหันพลันแล่น',
    en: 'You are brave, a natural leader who loves starting new things. You have high energy and determination, but can sometimes be impatient and impulsive.',
  },
  taurus: {
    th: 'คุณเป็นคนมั่นคง อดทน รักความสบาย มีรสนิยมดี ชอบความหรูหรา มีความมุ่งมั่นในการสร้างความมั่นคงทางการเงิน',
    en: 'You are stable, patient, and comfort-loving with good taste. You appreciate luxury and are determined to build financial security.',
  },
  gemini: {
    th: 'คุณเป็นคนฉลาด ช่างพูด ชอบเรียนรู้สิ่งใหม่ มีความสามารถในการสื่อสาร แต่อาจเปลี่ยนใจง่ายและมีสองบุคลิก',
    en: 'You are intelligent, talkative, and love learning new things. You have great communication skills but may be changeable and have dual personalities.',
  },
  cancer: {
    th: 'คุณเป็นคนอ่อนไหว รักครอบครัว มีสัญชาตญาณแม่ ชอบดูแลคนอื่น มีความจำดี แต่อาจอารมณ์แปรปรวนได้ง่าย',
    en: 'You are sensitive, family-oriented, and nurturing with good memory. You love caring for others but may have mood swings.',
  },
  leo: {
    th: 'คุณเป็นคนมีเสน่ห์ ชอบเป็นจุดสนใจ มีความคิดสร้างสรรค์ ใจกว้าง แต่บางครั้งอาจหยิ่งและต้องการการยอมรับ',
    en: 'You are charismatic, creative, and generous, loving to be the center of attention. You may sometimes be proud and need recognition.',
  },
  virgo: {
    th: 'คุณเป็นคนละเอียด มีระเบียบ ชอบวิเคราะห์ มีความสามารถในการแก้ปัญหา แต่อาจจู้จี้และวิตกกังวลมากเกินไป',
    en: 'You are detail-oriented, organized, analytical, and good at problem-solving. You may be fussy and worry too much.',
  },
  libra: {
    th: 'คุณเป็นคนรักสันติ ชอบความยุติธรรม มีรสนิยมศิลปะ มีเสน่ห์ในการเข้าสังคม แต่อาจลังเลในการตัดสินใจ',
    en: 'You are peace-loving, fair-minded, artistic, and socially charming. You may be indecisive.',
  },
  scorpio: {
    th: 'คุณเป็นคนลึกลับ มีความเข้มข้น มีสัญชาตญาณแรงกล้า ซื่อสัตย์ต่อคนที่รัก แต่อาจหึงหวงและเก็บความแค้น',
    en: 'You are mysterious, intense, intuitive, and loyal to loved ones. You may be jealous and hold grudges.',
  },
  sagittarius: {
    th: 'คุณเป็นคนรักอิสระ ชอบผจญภัย มีความคิดบวก รักการเรียนรู้ แต่อาจไม่ชอบผูกมัดและพูดตรงเกินไป',
    en: 'You are freedom-loving, adventurous, optimistic, and love learning. You may dislike commitment and be too blunt.',
  },
  capricorn: {
    th: 'คุณเป็นคนทะเยอทะยาน มีความรับผิดชอบสูง อดทน มุ่งมั่นสู่เป้าหมาย แต่อาจเครียดและทำงานหนักเกินไป',
    en: 'You are ambitious, responsible, patient, and goal-oriented. You may be stressed and work too hard.',
  },
  aquarius: {
    th: 'คุณเป็นคนมีความคิดล้ำสมัย รักอิสระ ชอบช่วยเหลือสังคม มีความเป็นตัวของตัวเอง แต่อาจดูเย็นชาและแปลกประหลาด',
    en: 'You are innovative, freedom-loving, humanitarian, and independent. You may seem cold and eccentric.',
  },
  pisces: {
    th: 'คุณเป็นคนอ่อนโยน มีจินตนาการสูง มีความเห็นอกเห็นใจ มีพรสวรรค์ทางศิลปะ แต่อาจหนีความจริงและถูกหลอกง่าย',
    en: 'You are gentle, imaginative, compassionate, and artistically gifted. You may escape reality and be easily deceived.',
  },
};

// Moon sign emotional interpretations
const MOON_EMOTIONS: Record<ZodiacSign, { th: string; en: string }> = {
  aries: {
    th: 'คุณมีอารมณ์รุนแรงและตรงไปตรงมา ต้องการความตื่นเต้น แสดงความรู้สึกออกมาอย่างไม่ปิดบัง',
    en: 'You have intense, direct emotions. You need excitement and express feelings openly.',
  },
  taurus: {
    th: 'คุณมีอารมณ์มั่นคง ต้องการความปลอดภัย รู้สึกสบายใจกับสิ่งที่คุ้นเคย',
    en: 'You have stable emotions, need security, and feel comfortable with familiarity.',
  },
  gemini: {
    th: 'คุณมีอารมณ์เปลี่ยนแปลงง่าย ชอบพูดคุยระบายความรู้สึก ต้องการความหลากหลายทางอารมณ์',
    en: 'You have changeable emotions, like talking about feelings, and need emotional variety.',
  },
  cancer: {
    th: 'คุณมีอารมณ์อ่อนไหวลึกซึ้ง ผูกพันกับอดีต ต้องการความรักและการดูแล',
    en: 'You have deep, sensitive emotions, attachment to the past, and need love and nurturing.',
  },
  leo: {
    th: 'คุณมีอารมณ์อบอุ่นและต้องการการชื่นชม รู้สึกพิเศษเมื่อได้รับความสนใจ',
    en: 'You have warm emotions and need appreciation. You feel special when given attention.',
  },
  virgo: {
    th: 'คุณมีอารมณ์ที่ควบคุมได้ ชอบวิเคราะห์ความรู้สึก แสดงความรักผ่านการดูแลเอาใจใส่',
    en: 'You have controlled emotions, analyze feelings, and show love through care and service.',
  },
  libra: {
    th: 'คุณต้องการความสมดุลทางอารมณ์ หลีกเลี่ยงความขัดแย้ง รู้สึกสมบูรณ์เมื่อมีคู่',
    en: 'You need emotional balance, avoid conflict, and feel complete in partnerships.',
  },
  scorpio: {
    th: 'คุณมีอารมณ์เข้มข้นลึกซึ้ง ไม่เปิดเผยง่าย มีความรู้สึกรุนแรงทั้งรักและเกลียด',
    en: 'You have intense, deep emotions, are not easily open, and have strong love and hate feelings.',
  },
  sagittarius: {
    th: 'คุณมีอารมณ์แจ่มใส มองโลกในแง่ดี ต้องการอิสระในการแสดงความรู้สึก',
    en: 'You have cheerful, optimistic emotions and need freedom to express feelings.',
  },
  capricorn: {
    th: 'คุณมีอารมณ์ที่ควบคุมได้ดี ไม่ชอบแสดงความอ่อนแอ รู้สึกปลอดภัยกับความมั่นคง',
    en: 'You have well-controlled emotions, dislike showing weakness, and feel safe with stability.',
  },
  aquarius: {
    th: 'คุณมีอารมณ์เป็นกลาง ชอบมองความรู้สึกอย่างมีเหตุผล ต้องการพื้นที่ส่วนตัว',
    en: 'You have detached emotions, view feelings rationally, and need personal space.',
  },
  pisces: {
    th: 'คุณมีอารมณ์อ่อนไหวมาก รับรู้ความรู้สึกคนอื่นได้ดี มีจินตนาการทางอารมณ์สูง',
    en: 'You have very sensitive emotions, sense others\' feelings well, and have high emotional imagination.',
  },
};

// Rising sign public image
const RISING_IMAGE: Record<ZodiacSign, { th: string; en: string }> = {
  aries: {
    th: 'คนมักมองคุณว่าเป็นคนมีพลัง กล้าหาญ เป็นผู้นำ และตรงไปตรงมา',
    en: 'People see you as energetic, brave, a leader, and direct.',
  },
  taurus: {
    th: 'คนมักมองคุณว่าเป็นคนสงบ น่าเชื่อถือ มีรสนิยม และมั่นคง',
    en: 'People see you as calm, reliable, tasteful, and stable.',
  },
  gemini: {
    th: 'คนมักมองคุณว่าเป็นคนฉลาด ช่างพูด มีเสน่ห์ และน่าสนใจ',
    en: 'People see you as intelligent, talkative, charming, and interesting.',
  },
  cancer: {
    th: 'คนมักมองคุณว่าเป็นคนอบอุ่น เอาใจใส่ มีความเป็นแม่/พ่อ และน่าไว้วางใจ',
    en: 'People see you as warm, caring, nurturing, and trustworthy.',
  },
  leo: {
    th: 'คนมักมองคุณว่าเป็นคนโดดเด่น มีเสน่ห์ ใจกว้าง และมีความมั่นใจ',
    en: 'People see you as prominent, charismatic, generous, and confident.',
  },
  virgo: {
    th: 'คนมักมองคุณว่าเป็นคนเรียบร้อย ฉลาด มีระเบียบ และน่าเชื่อถือ',
    en: 'People see you as neat, smart, organized, and reliable.',
  },
  libra: {
    th: 'คนมักมองคุณว่าเป็นคนสวย/หล่อ มีเสน่ห์ สุภาพ และเข้ากับคนง่าย',
    en: 'People see you as attractive, charming, polite, and sociable.',
  },
  scorpio: {
    th: 'คนมักมองคุณว่าเป็นคนลึกลับ เข้มแข็ง มีพลัง และน่าเกรงขาม',
    en: 'People see you as mysterious, strong, powerful, and intimidating.',
  },
  sagittarius: {
    th: 'คนมักมองคุณว่าเป็นคนร่าเริง เปิดเผย ชอบผจญภัย และมองโลกในแง่ดี',
    en: 'People see you as cheerful, open, adventurous, and optimistic.',
  },
  capricorn: {
    th: 'คนมักมองคุณว่าเป็นคนจริงจัง น่าเชื่อถือ มีความทะเยอทะยาน และมีความรับผิดชอบ',
    en: 'People see you as serious, reliable, ambitious, and responsible.',
  },
  aquarius: {
    th: 'คนมักมองคุณว่าเป็นคนแปลก น่าสนใจ มีความคิดล้ำสมัย และเป็นตัวของตัวเอง',
    en: 'People see you as unique, interesting, innovative, and independent.',
  },
  pisces: {
    th: 'คนมักมองคุณว่าเป็นคนอ่อนโยน ลึกลับ มีเสน่ห์ และมีความเป็นศิลปิน',
    en: 'People see you as gentle, mysterious, charming, and artistic.',
  },
};

// Career advice by 10th house sign
const CAREER_ADVICE: Record<ZodiacSign, {
  fields: string[];
  fieldsTh: string[];
  advice: string;
  adviceTh: string;
}> = {
  aries: {
    fields: ['Entrepreneur', 'Sports', 'Military', 'Sales'],
    fieldsTh: ['ผู้ประกอบการ', 'กีฬา', 'ทหาร', 'งานขาย'],
    advice: 'You excel in competitive environments and leadership roles.',
    adviceTh: 'คุณเก่งในสภาพแวดล้อมที่มีการแข่งขันและตำแหน่งผู้นำ',
  },
  taurus: {
    fields: ['Finance', 'Real Estate', 'Art', 'Food Industry'],
    fieldsTh: ['การเงิน', 'อสังหาริมทรัพย์', 'ศิลปะ', 'อุตสาหกรรมอาหาร'],
    advice: 'You thrive in stable, well-paying jobs that utilize your aesthetic sense.',
    adviceTh: 'คุณเติบโตได้ดีในงานที่มั่นคง รายได้ดี และใช้ความสามารถด้านสุนทรียศาสตร์',
  },
  gemini: {
    fields: ['Media', 'Writing', 'Teaching', 'Marketing'],
    fieldsTh: ['สื่อ', 'เขียน', 'สอน', 'การตลาด'],
    advice: 'Communication-based careers suit you best.',
    adviceTh: 'อาชีพที่ใช้การสื่อสารเหมาะกับคุณที่สุด',
  },
  cancer: {
    fields: ['Healthcare', 'Real Estate', 'Food', 'Childcare'],
    fieldsTh: ['สุขภาพ', 'อสังหาริมทรัพย์', 'อาหาร', 'ดูแลเด็ก'],
    advice: 'Nurturing professions where you can care for others suit you.',
    adviceTh: 'อาชีพที่ได้ดูแลคนอื่นเหมาะกับคุณ',
  },
  leo: {
    fields: ['Entertainment', 'Politics', 'Fashion', 'Management'],
    fieldsTh: ['บันเทิง', 'การเมือง', 'แฟชั่น', 'ผู้บริหาร'],
    advice: 'You shine in roles that put you in the spotlight.',
    adviceTh: 'คุณโดดเด่นในบทบาทที่ได้รับความสนใจ',
  },
  virgo: {
    fields: ['Healthcare', 'Accounting', 'Research', 'Quality Control'],
    fieldsTh: ['สุขภาพ', 'บัญชี', 'วิจัย', 'ควบคุมคุณภาพ'],
    advice: 'Detail-oriented work that helps others is ideal.',
    adviceTh: 'งานที่ต้องใส่ใจรายละเอียดและช่วยเหลือคนอื่นเหมาะที่สุด',
  },
  libra: {
    fields: ['Law', 'Design', 'Diplomacy', 'Counseling'],
    fieldsTh: ['กฎหมาย', 'ออกแบบ', 'การทูต', 'ที่ปรึกษา'],
    advice: 'Careers involving balance, beauty, and partnerships suit you.',
    adviceTh: 'อาชีพที่เกี่ยวกับความสมดุล ความงาม และหุ้นส่วนเหมาะกับคุณ',
  },
  scorpio: {
    fields: ['Psychology', 'Investigation', 'Surgery', 'Finance'],
    fieldsTh: ['จิตวิทยา', 'สืบสวน', 'ศัลยกรรม', 'การเงิน'],
    advice: 'Work that involves depth, transformation, and uncovering truth suits you.',
    adviceTh: 'งานที่ต้องลงลึก เปลี่ยนแปลง และค้นหาความจริงเหมาะกับคุณ',
  },
  sagittarius: {
    fields: ['Travel', 'Education', 'Publishing', 'Philosophy'],
    fieldsTh: ['ท่องเที่ยว', 'การศึกษา', 'สำนักพิมพ์', 'ปรัชญา'],
    advice: 'Careers that expand horizons and involve travel or learning suit you.',
    adviceTh: 'อาชีพที่ขยายมุมมองและเกี่ยวกับการเดินทางหรือการเรียนรู้เหมาะกับคุณ',
  },
  capricorn: {
    fields: ['Business', 'Government', 'Architecture', 'Engineering'],
    fieldsTh: ['ธุรกิจ', 'รัฐบาล', 'สถาปัตยกรรม', 'วิศวกรรม'],
    advice: 'Traditional, structured careers with clear advancement suit you.',
    adviceTh: 'อาชีพแบบดั้งเดิมที่มีโครงสร้างชัดเจนและเติบโตได้เหมาะกับคุณ',
  },
  aquarius: {
    fields: ['Technology', 'Science', 'Social Work', 'Innovation'],
    fieldsTh: ['เทคโนโลยี', 'วิทยาศาสตร์', 'สังคมสงเคราะห์', 'นวัตกรรม'],
    advice: 'Innovative fields that help humanity suit you best.',
    adviceTh: 'สาขาที่มีนวัตกรรมและช่วยเหลือมนุษยชาติเหมาะกับคุณที่สุด',
  },
  pisces: {
    fields: ['Art', 'Music', 'Healing', 'Spirituality'],
    fieldsTh: ['ศิลปะ', 'ดนตรี', 'การรักษา', 'จิตวิญญาณ'],
    advice: 'Creative and healing professions align with your nature.',
    adviceTh: 'อาชีพที่ใช้ความคิดสร้างสรรค์และการเยียวยาตรงกับธรรมชาติของคุณ',
  },
};

// Love style by Venus sign
const LOVE_STYLE: Record<ZodiacSign, { th: string; en: string }> = {
  aries: {
    th: 'คุณรักอย่างเร่าร้อน ตรงไปตรงมา ชอบการไล่ล่า',
    en: 'You love passionately, directly, and enjoy the chase.',
  },
  taurus: {
    th: 'คุณรักอย่างมั่นคง ซื่อสัตย์ ชอบแสดงความรักผ่านสิ่งของและการสัมผัส',
    en: 'You love steadily, loyally, and express love through gifts and touch.',
  },
  gemini: {
    th: 'คุณรักอย่างสนุกสนาน ต้องการการสื่อสารและความหลากหลาย',
    en: 'You love playfully and need communication and variety.',
  },
  cancer: {
    th: 'คุณรักอย่างอ่อนโยน ดูแลเอาใจใส่ และต้องการความมั่นคงทางอารมณ์',
    en: 'You love gently, caringly, and need emotional security.',
  },
  leo: {
    th: 'คุณรักอย่างยิ่งใหญ่ โรแมนติก ต้องการการชื่นชมและความจงรักภักดี',
    en: 'You love grandly, romantically, and need admiration and loyalty.',
  },
  virgo: {
    th: 'คุณรักอย่างเงียบๆ แสดงความรักผ่านการดูแลและช่วยเหลือ',
    en: 'You love quietly and show love through care and service.',
  },
  libra: {
    th: 'คุณรักอย่างโรแมนติก ต้องการความสมดุลและความงามในความสัมพันธ์',
    en: 'You love romantically and need balance and beauty in relationships.',
  },
  scorpio: {
    th: 'คุณรักอย่างเข้มข้น ทุ่มเท ต้องการความลึกซึ้งและความซื่อสัตย์',
    en: 'You love intensely, devotedly, and need depth and loyalty.',
  },
  sagittarius: {
    th: 'คุณรักอย่างอิสระ สนุกสนาน ต้องการพื้นที่และการผจญภัยร่วมกัน',
    en: 'You love freely, fun-lovingly, and need space and shared adventures.',
  },
  capricorn: {
    th: 'คุณรักอย่างจริงจัง ต้องการความมั่นคงและแผนอนาคตที่ชัดเจน',
    en: 'You love seriously and need stability and clear future plans.',
  },
  aquarius: {
    th: 'คุณรักอย่างเป็นเพื่อน ต้องการอิสระและความเคารพในความเป็นตัวตน',
    en: 'You love as friends and need freedom and respect for individuality.',
  },
  pisces: {
    th: 'คุณรักอย่างโรแมนติก ลึกซึ้ง ต้องการการเชื่อมต่อทางจิตวิญญาณ',
    en: 'You love romantically, deeply, and need spiritual connection.',
  },
};

/**
 * Generate full life reading from birth chart
 */
export function generateLifeReading(chart: BirthChart, locale: 'th' | 'en' = 'th'): LifeReading {
  const isThai = locale === 'th';

  // Find relevant planets
  const venus = chart.planets.find(p => p.planet === 'venus');
  const mars = chart.planets.find(p => p.planet === 'mars');
  const jupiter = chart.planets.find(p => p.planet === 'jupiter');
  const saturn = chart.planets.find(p => p.planet === 'saturn');
  const mc = chart.midheaven; // Career (10th house cusp)

  // Get interpretations
  const sunPersonality = SIGN_PERSONALITY[chart.sunSign];
  const moonEmotion = MOON_EMOTIONS[chart.moonSign];
  const risingImage = RISING_IMAGE[chart.risingSign];
  const careerInfo = CAREER_ADVICE[mc.sign];
  const loveStyle = LOVE_STYLE[venus?.sign || chart.sunSign];

  return {
    // Core Identity
    personality: isThai ? sunPersonality.th : sunPersonality.en,
    emotionalNature: isThai ? moonEmotion.th : moonEmotion.en,
    publicImage: isThai ? risingImage.th : risingImage.en,

    // Career
    career: {
      strengths: isThai ? [
        `มีพลังจาก${getElementTh(chart.sunSign)}`,
        `สื่อสารดีจากดาวพุธ`,
        `มีความมุ่งมั่นจากดาวเสาร์`,
      ] : [
        `Energy from ${getElement(chart.sunSign)} element`,
        `Good communication from Mercury`,
        `Determination from Saturn`,
      ],
      challenges: isThai ? [
        `ต้องระวังความใจร้อน`,
        `อาจมีปัญหาในการทำงานเป็นทีม`,
      ] : [
        `Watch out for impatience`,
        `May have challenges in teamwork`,
      ],
      bestFields: isThai ? careerInfo.fieldsTh : careerInfo.fields,
      advice: isThai ? careerInfo.adviceTh : careerInfo.advice,
    },

    // Love
    love: {
      loveStyle: isThai ? loveStyle.th : loveStyle.en,
      idealPartner: isThai
        ? `คนที่เข้าใจความต้องการทางอารมณ์ของคุณ และให้อิสระ`
        : `Someone who understands your emotional needs and gives freedom`,
      challenges: isThai ? [
        `ต้องเรียนรู้การประนีประนอม`,
        `ต้องสื่อสารความต้องการให้ชัดเจน`,
      ] : [
        `Need to learn compromise`,
        `Must communicate needs clearly`,
      ],
      advice: isThai
        ? `ให้ความสำคัญกับการสื่อสารและความเข้าใจซึ่งกันและกัน`
        : `Prioritize communication and mutual understanding`,
    },

    // Money
    money: {
      earningStyle: isThai
        ? `คุณมีแนวโน้มที่จะหาเงินจากความสามารถเฉพาะตัว`
        : `You tend to earn from unique abilities`,
      spendingHabits: isThai
        ? `ควรระวังการใช้จ่ายตามอารมณ์`
        : `Watch out for emotional spending`,
      wealthPotential: jupiter?.sign
        ? (isThai
          ? `ดาวพฤหัสบดีในราศี${ZODIAC_SIGNS[jupiter.sign].nameTh}ให้โชคลาภทาง${getJupiterWealth(jupiter.sign, isThai)}`
          : `Jupiter in ${jupiter.sign} brings fortune through ${getJupiterWealth(jupiter.sign, isThai)}`)
        : '',
      advice: isThai
        ? `สร้างวินัยทางการเงินและลงทุนระยะยาว`
        : `Build financial discipline and invest long-term`,
    },

    // Health
    health: {
      strengths: isThai ? [
        `พลังงานจากธาตุ${getElementTh(chart.sunSign)}`,
        `ความยืดหยุ่นทางอารมณ์`,
      ] : [
        `Energy from ${getElement(chart.sunSign)} element`,
        `Emotional resilience`,
      ],
      vulnerabilities: isThai ? [
        getHealthVulnerability(chart.sunSign, true),
        `ระบบที่เกี่ยวข้องกับธาตุ${getElementTh(chart.sunSign)}`,
      ] : [
        getHealthVulnerability(chart.sunSign, false),
        `Systems related to ${getElement(chart.sunSign)} element`,
      ],
      advice: isThai
        ? `รักษาสมดุลระหว่างการทำงานและการพักผ่อน`
        : `Maintain balance between work and rest`,
    },

    // Life Purpose
    lifePath: isThai
      ? `เส้นทางชีวิตของคุณคือการพัฒนาตัวเองผ่านประสบการณ์และความท้าทาย เรียนรู้จากทั้งความสำเร็จและความล้มเหลว`
      : `Your life path is self-development through experiences and challenges, learning from both success and failure`,
    karmaLessons: isThai ? [
      `เรียนรู้การยอมรับและปล่อยวาง`,
      `พัฒนาความอดทนและความเห็นอกเห็นใจ`,
      `สร้างสมดุลระหว่างตัวเองและคนรอบข้าง`,
    ] : [
      `Learn acceptance and letting go`,
      `Develop patience and compassion`,
      `Balance self and others`,
    ],
    gifts: isThai ? [
      `พรสวรรค์ด้านความคิดสร้างสรรค์`,
      `ความสามารถในการเข้าใจคนอื่น`,
      `ความแข็งแกร่งทางจิตใจ`,
    ] : [
      `Creative talents`,
      `Ability to understand others`,
      `Mental strength`,
    ],

    // Key Themes
    majorThemes: isThai ? [
      `การค้นหาตัวตนและเป้าหมายในชีวิต`,
      `การสร้างความมั่นคงทางการเงินและอาชีพ`,
      `การพัฒนาความสัมพันธ์ที่ลึกซึ้ง`,
      `การเติบโตทางจิตวิญญาณ`,
    ] : [
      `Finding identity and life purpose`,
      `Building financial and career stability`,
      `Developing deep relationships`,
      `Spiritual growth`,
    ],
    luckyFactors: {
      colors: getLuckyColors(chart.sunSign),
      numbers: getLuckyNumbers(chart),
      days: getLuckyDays(chart.sunSign, isThai),
    },
  };
}

// Helper functions
function getElement(sign: ZodiacSign): string {
  const elements: Record<string, ZodiacSign[]> = {
    fire: ['aries', 'leo', 'sagittarius'],
    earth: ['taurus', 'virgo', 'capricorn'],
    air: ['gemini', 'libra', 'aquarius'],
    water: ['cancer', 'scorpio', 'pisces'],
  };
  for (const [element, signs] of Object.entries(elements)) {
    if (signs.includes(sign)) return element;
  }
  return 'fire';
}

function getElementTh(sign: ZodiacSign): string {
  const element = getElement(sign);
  const names: Record<string, string> = {
    fire: 'ไฟ',
    earth: 'ดิน',
    air: 'ลม',
    water: 'น้ำ',
  };
  return names[element] || 'ไฟ';
}

function getJupiterWealth(sign: ZodiacSign, isThai: boolean): string {
  const wealth: Record<ZodiacSign, { th: string; en: string }> = {
    aries: { th: 'การเริ่มต้นธุรกิจใหม่', en: 'starting new ventures' },
    taurus: { th: 'การลงทุนและอสังหาริมทรัพย์', en: 'investments and real estate' },
    gemini: { th: 'การสื่อสารและการค้า', en: 'communication and trade' },
    cancer: { th: 'ธุรกิจครอบครัวและอาหาร', en: 'family business and food' },
    leo: { th: 'บันเทิงและความคิดสร้างสรรค์', en: 'entertainment and creativity' },
    virgo: { th: 'สุขภาพและบริการ', en: 'health and service' },
    libra: { th: 'ศิลปะและความร่วมมือ', en: 'art and partnerships' },
    scorpio: { th: 'การลงทุนและมรดก', en: 'investments and inheritance' },
    sagittarius: { th: 'การศึกษาและต่างประเทศ', en: 'education and foreign lands' },
    capricorn: { th: 'ธุรกิจและตำแหน่งสูง', en: 'business and high positions' },
    aquarius: { th: 'เทคโนโลยีและนวัตกรรม', en: 'technology and innovation' },
    pisces: { th: 'ศิลปะและจิตวิญญาณ', en: 'art and spirituality' },
  };
  return isThai ? wealth[sign].th : wealth[sign].en;
}

function getHealthVulnerability(sign: ZodiacSign, isThai: boolean): string {
  const health: Record<ZodiacSign, { th: string; en: string }> = {
    aries: { th: 'ระวังอาการปวดหัวและความเครียด', en: 'Watch for headaches and stress' },
    taurus: { th: 'ระวังระบบคอและต่อมไทรอยด์', en: 'Watch throat and thyroid' },
    gemini: { th: 'ระวังระบบทางเดินหายใจ', en: 'Watch respiratory system' },
    cancer: { th: 'ระวังระบบย่อยอาหาร', en: 'Watch digestive system' },
    leo: { th: 'ระวังหัวใจและความดันโลหิต', en: 'Watch heart and blood pressure' },
    virgo: { th: 'ระวังระบบประสาทและลำไส้', en: 'Watch nerves and intestines' },
    libra: { th: 'ระวังไตและระบบขับถ่าย', en: 'Watch kidneys and excretory system' },
    scorpio: { th: 'ระวังระบบสืบพันธุ์', en: 'Watch reproductive system' },
    sagittarius: { th: 'ระวังตับและสะโพก', en: 'Watch liver and hips' },
    capricorn: { th: 'ระวังกระดูกและข้อ', en: 'Watch bones and joints' },
    aquarius: { th: 'ระวังระบบไหลเวียนเลือด', en: 'Watch circulation' },
    pisces: { th: 'ระวังเท้าและระบบภูมิคุ้มกัน', en: 'Watch feet and immune system' },
  };
  return isThai ? health[sign].th : health[sign].en;
}

function getLuckyColors(sign: ZodiacSign): string[] {
  const colors: Record<ZodiacSign, string[]> = {
    aries: ['Red', 'Orange', 'White'],
    taurus: ['Green', 'Pink', 'Brown'],
    gemini: ['Yellow', 'Light Blue', 'Green'],
    cancer: ['White', 'Silver', 'Cream'],
    leo: ['Gold', 'Orange', 'Red'],
    virgo: ['Green', 'Brown', 'Navy'],
    libra: ['Pink', 'Light Blue', 'Lavender'],
    scorpio: ['Deep Red', 'Black', 'Purple'],
    sagittarius: ['Purple', 'Blue', 'Orange'],
    capricorn: ['Black', 'Brown', 'Dark Green'],
    aquarius: ['Electric Blue', 'Turquoise', 'Silver'],
    pisces: ['Sea Green', 'Lavender', 'Purple'],
  };
  return colors[sign];
}

function getLuckyNumbers(chart: BirthChart): number[] {
  // Generate based on birth date components
  const dateStr = chart.input.birthDate;
  const parts = dateStr.split('-').map(Number);
  const day = parts[2];
  const month = parts[1];

  const base = [day % 9 + 1, month, (day + month) % 9 + 1];
  return [...new Set(base)].slice(0, 3);
}

function getLuckyDays(sign: ZodiacSign, isThai: boolean): string[] {
  const days: Record<ZodiacSign, { th: string[]; en: string[] }> = {
    aries: { th: ['วันอังคาร', 'วันเสาร์'], en: ['Tuesday', 'Saturday'] },
    taurus: { th: ['วันศุกร์', 'วันจันทร์'], en: ['Friday', 'Monday'] },
    gemini: { th: ['วันพุธ', 'วันอาทิตย์'], en: ['Wednesday', 'Sunday'] },
    cancer: { th: ['วันจันทร์', 'วันพฤหัสบดี'], en: ['Monday', 'Thursday'] },
    leo: { th: ['วันอาทิตย์', 'วันอังคาร'], en: ['Sunday', 'Tuesday'] },
    virgo: { th: ['วันพุธ', 'วันศุกร์'], en: ['Wednesday', 'Friday'] },
    libra: { th: ['วันศุกร์', 'วันจันทร์'], en: ['Friday', 'Monday'] },
    scorpio: { th: ['วันอังคาร', 'วันพฤหัสบดี'], en: ['Tuesday', 'Thursday'] },
    sagittarius: { th: ['วันพฤหัสบดี', 'วันอาทิตย์'], en: ['Thursday', 'Sunday'] },
    capricorn: { th: ['วันเสาร์', 'วันศุกร์'], en: ['Saturday', 'Friday'] },
    aquarius: { th: ['วันเสาร์', 'วันพุธ'], en: ['Saturday', 'Wednesday'] },
    pisces: { th: ['วันพฤหัสบดี', 'วันจันทร์'], en: ['Thursday', 'Monday'] },
  };
  return isThai ? days[sign].th : days[sign].en;
}
