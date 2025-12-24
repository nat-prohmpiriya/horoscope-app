import { ZodiacSign, ZODIAC_SIGNS } from '../types';

// Zodiac sign date ranges (approximate - for Sun sign calculation)
const ZODIAC_DATES: { sign: ZodiacSign; startMonth: number; startDay: number; endMonth: number; endDay: number }[] = [
  { sign: 'aries', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
  { sign: 'taurus', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
  { sign: 'gemini', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
  { sign: 'cancer', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
  { sign: 'leo', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
  { sign: 'virgo', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
  { sign: 'libra', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
  { sign: 'scorpio', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
  { sign: 'sagittarius', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 },
  { sign: 'capricorn', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
  { sign: 'aquarius', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
  { sign: 'pisces', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
];

/**
 * Get Sun sign from birth date
 */
export function getSunSign(birthDate: Date): ZodiacSign {
  const month = birthDate.getMonth() + 1; // JavaScript months are 0-indexed
  const day = birthDate.getDate();

  for (const zodiac of ZODIAC_DATES) {
    // Handle Capricorn which spans year boundary
    if (zodiac.sign === 'capricorn') {
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
        return 'capricorn';
      }
      continue;
    }

    // Check if date falls within this zodiac's range
    if (
      (month === zodiac.startMonth && day >= zodiac.startDay) ||
      (month === zodiac.endMonth && day <= zodiac.endDay)
    ) {
      return zodiac.sign;
    }
  }

  return 'aries'; // Default fallback
}

/**
 * Get zodiac sign from ecliptic longitude (degrees 0-360)
 */
export function getSignFromLongitude(longitude: number): { sign: ZodiacSign; degree: number; minute: number } {
  const normalizedLongitude = ((longitude % 360) + 360) % 360;
  const signIndex = Math.floor(normalizedLongitude / 30);
  const degreeInSign = normalizedLongitude % 30;
  const degree = Math.floor(degreeInSign);
  const minute = Math.floor((degreeInSign - degree) * 60);

  const signs: ZodiacSign[] = [
    'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
    'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
  ];

  return {
    sign: signs[signIndex],
    degree,
    minute,
  };
}

/**
 * Convert date to Julian Day Number
 */
export function dateToJulianDay(date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hour = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;

  let y = year;
  let m = month;

  if (m <= 2) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);

  const jd = Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day + hour / 24 + b - 1524.5;

  return jd;
}

/**
 * Calculate the position of the Sun at a given Julian Day
 * Returns ecliptic longitude in degrees
 */
export function calculateSunPosition(jd: number): number {
  // Days since J2000.0
  const T = (jd - 2451545.0) / 36525;

  // Mean longitude of the Sun
  let L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  L0 = ((L0 % 360) + 360) % 360;

  // Mean anomaly of the Sun
  let M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  M = ((M % 360) + 360) % 360;
  const Mrad = M * Math.PI / 180;

  // Equation of center
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);

  // Sun's true longitude
  let sunLongitude = L0 + C;
  sunLongitude = ((sunLongitude % 360) + 360) % 360;

  return sunLongitude;
}

/**
 * Calculate the position of the Moon at a given Julian Day
 * Returns ecliptic longitude in degrees (simplified calculation)
 */
export function calculateMoonPosition(jd: number): number {
  // Days since J2000.0
  const T = (jd - 2451545.0) / 36525;

  // Moon's mean longitude
  let L = 218.3165 + 481267.8813 * T;

  // Moon's mean anomaly
  let M = 134.9634 + 477198.8675 * T;

  // Moon's argument of latitude
  let F = 93.2721 + 483202.0175 * T;

  // Sun's mean anomaly
  let Ms = 357.5291 + 35999.0503 * T;

  // Moon's mean elongation
  let D = 297.8502 + 445267.1115 * T;

  // Convert to radians
  L = ((L % 360) + 360) % 360;
  M = ((M % 360) + 360) % 360 * Math.PI / 180;
  F = ((F % 360) + 360) % 360 * Math.PI / 180;
  Ms = ((Ms % 360) + 360) % 360 * Math.PI / 180;
  D = ((D % 360) + 360) % 360 * Math.PI / 180;

  // Corrections (simplified)
  let longitude = L +
    6.289 * Math.sin(M) -
    1.274 * Math.sin(2 * D - M) +
    0.658 * Math.sin(2 * D) -
    0.214 * Math.sin(2 * M) -
    0.186 * Math.sin(Ms);

  longitude = ((longitude % 360) + 360) % 360;

  return longitude;
}

/**
 * Calculate the Ascendant (Rising Sign)
 */
export function calculateAscendant(jd: number, latitude: number, longitude: number): number {
  // Local Sidereal Time
  const T = (jd - 2451545.0) / 36525;
  let GMST = 280.46061837 + 360.98564736629 * (jd - 2451545.0) +
    0.000387933 * T * T - T * T * T / 38710000;
  GMST = ((GMST % 360) + 360) % 360;

  // Local Sidereal Time
  let LST = GMST + longitude;
  LST = ((LST % 360) + 360) % 360;

  // Obliquity of the ecliptic
  const epsilon = 23.4393 - 0.0000004 * (jd - 2451545.0);
  const epsilonRad = epsilon * Math.PI / 180;
  const latRad = latitude * Math.PI / 180;
  const LSTrad = LST * Math.PI / 180;

  // Calculate Ascendant
  const y = -Math.cos(LSTrad);
  const x = Math.sin(epsilonRad) * Math.tan(latRad) + Math.cos(epsilonRad) * Math.sin(LSTrad);
  let ascendant = Math.atan2(y, x) * 180 / Math.PI;

  ascendant = ((ascendant % 360) + 360) % 360;

  return ascendant;
}

/**
 * Get zodiac sign info
 */
export function getZodiacInfo(sign: ZodiacSign) {
  return ZODIAC_SIGNS[sign];
}

/**
 * Get all zodiac signs as array
 */
export function getAllZodiacSigns(): ZodiacSign[] {
  return Object.keys(ZODIAC_SIGNS) as ZodiacSign[];
}
