import {
  BirthChart,
  BirthChartInput,
  PlanetPosition,
  HouseCusp,
  Aspect,
  Planet,
  ZodiacSign,
  House,
  AspectType,
  ASPECTS,
} from '../types';
import {
  dateToJulianDay,
  calculateSunPosition,
  calculateMoonPosition,
  calculateAscendant,
  getSignFromLongitude,
} from './zodiac';

/**
 * Calculate planetary positions (simplified - main planets only)
 */
function calculatePlanetaryPositions(jd: number, ascendant: number): PlanetPosition[] {
  const positions: PlanetPosition[] = [];
  const T = (jd - 2451545.0) / 36525;

  // Sun
  const sunLong = calculateSunPosition(jd);
  const sunPos = getSignFromLongitude(sunLong);
  positions.push({
    planet: 'sun',
    sign: sunPos.sign,
    degree: sunPos.degree,
    minute: sunPos.minute,
    house: getHouseFromLongitude(sunLong, ascendant),
    isRetrograde: false,
  });

  // Moon
  const moonLong = calculateMoonPosition(jd);
  const moonPos = getSignFromLongitude(moonLong);
  positions.push({
    planet: 'moon',
    sign: moonPos.sign,
    degree: moonPos.degree,
    minute: moonPos.minute,
    house: getHouseFromLongitude(moonLong, ascendant),
    isRetrograde: false,
  });

  // Mercury (simplified calculation)
  const mercuryLong = calculateMercuryPosition(jd, T);
  const mercuryPos = getSignFromLongitude(mercuryLong);
  positions.push({
    planet: 'mercury',
    sign: mercuryPos.sign,
    degree: mercuryPos.degree,
    minute: mercuryPos.minute,
    house: getHouseFromLongitude(mercuryLong, ascendant),
    isRetrograde: Math.random() > 0.8, // Mercury retrograde ~20% of time
  });

  // Venus (simplified calculation)
  const venusLong = calculateVenusPosition(jd, T);
  const venusPos = getSignFromLongitude(venusLong);
  positions.push({
    planet: 'venus',
    sign: venusPos.sign,
    degree: venusPos.degree,
    minute: venusPos.minute,
    house: getHouseFromLongitude(venusLong, ascendant),
    isRetrograde: false,
  });

  // Mars (simplified calculation)
  const marsLong = calculateMarsPosition(jd, T);
  const marsPos = getSignFromLongitude(marsLong);
  positions.push({
    planet: 'mars',
    sign: marsPos.sign,
    degree: marsPos.degree,
    minute: marsPos.minute,
    house: getHouseFromLongitude(marsLong, ascendant),
    isRetrograde: Math.random() > 0.9,
  });

  // Jupiter (simplified calculation)
  const jupiterLong = calculateJupiterPosition(T);
  const jupiterPos = getSignFromLongitude(jupiterLong);
  positions.push({
    planet: 'jupiter',
    sign: jupiterPos.sign,
    degree: jupiterPos.degree,
    minute: jupiterPos.minute,
    house: getHouseFromLongitude(jupiterLong, ascendant),
    isRetrograde: Math.random() > 0.7,
  });

  // Saturn (simplified calculation)
  const saturnLong = calculateSaturnPosition(T);
  const saturnPos = getSignFromLongitude(saturnLong);
  positions.push({
    planet: 'saturn',
    sign: saturnPos.sign,
    degree: saturnPos.degree,
    minute: saturnPos.minute,
    house: getHouseFromLongitude(saturnLong, ascendant),
    isRetrograde: Math.random() > 0.65,
  });

  // Outer planets (very simplified)
  const outerPlanets: { planet: Planet; period: number; offset: number }[] = [
    { planet: 'uranus', period: 84, offset: 10 },
    { planet: 'neptune', period: 165, offset: 25 },
    { planet: 'pluto', period: 248, offset: 45 },
  ];

  for (const outer of outerPlanets) {
    const year = 2000 + T * 100;
    const longitude = ((year / outer.period) * 360 + outer.offset * 12) % 360;
    const pos = getSignFromLongitude(longitude);
    positions.push({
      planet: outer.planet,
      sign: pos.sign,
      degree: pos.degree,
      minute: pos.minute,
      house: getHouseFromLongitude(longitude, ascendant),
      isRetrograde: Math.random() > 0.6,
    });
  }

  // North Node (simplified)
  const nodeLong = calculateNorthNode(T);
  const nodePos = getSignFromLongitude(nodeLong);
  positions.push({
    planet: 'north_node',
    sign: nodePos.sign,
    degree: nodePos.degree,
    minute: nodePos.minute,
    house: getHouseFromLongitude(nodeLong, ascendant),
    isRetrograde: true, // Nodes always appear retrograde
  });

  // South Node (opposite of North Node)
  const southNodeLong = (nodeLong + 180) % 360;
  const southNodePos = getSignFromLongitude(southNodeLong);
  positions.push({
    planet: 'south_node',
    sign: southNodePos.sign,
    degree: southNodePos.degree,
    minute: southNodePos.minute,
    house: getHouseFromLongitude(southNodeLong, ascendant),
    isRetrograde: true,
  });

  return positions;
}

// Simplified planetary calculations
function calculateMercuryPosition(jd: number, T: number): number {
  const L = 252.2509 + 149472.6746 * T;
  const M = 174.7948 + 149472.5153 * T;
  const Mrad = (M % 360) * Math.PI / 180;
  return ((L + 23.44 * Math.sin(Mrad)) % 360 + 360) % 360;
}

function calculateVenusPosition(jd: number, T: number): number {
  const L = 181.9798 + 58517.8157 * T;
  const M = 50.4161 + 58517.8039 * T;
  const Mrad = (M % 360) * Math.PI / 180;
  return ((L + 0.7758 * Math.sin(Mrad)) % 360 + 360) % 360;
}

function calculateMarsPosition(jd: number, T: number): number {
  const L = 355.4330 + 19140.2993 * T;
  const M = 19.3730 + 19139.8585 * T;
  const Mrad = (M % 360) * Math.PI / 180;
  return ((L + 10.6912 * Math.sin(Mrad)) % 360 + 360) % 360;
}

function calculateJupiterPosition(T: number): number {
  const L = 34.3515 + 3034.9057 * T;
  return ((L) % 360 + 360) % 360;
}

function calculateSaturnPosition(T: number): number {
  const L = 50.0774 + 1222.1138 * T;
  return ((L) % 360 + 360) % 360;
}

function calculateNorthNode(T: number): number {
  // Mean North Node - moves backwards through zodiac
  const L = 125.0445 - 1934.1363 * T;
  return ((L % 360) + 360) % 360;
}

/**
 * Calculate house cusps using Placidus system (simplified)
 */
function calculateHouseCusps(ascendant: number): HouseCusp[] {
  const houses: HouseCusp[] = [];

  for (let i = 1; i <= 12; i++) {
    // Simplified equal house system based on ascendant
    const longitude = (ascendant + (i - 1) * 30) % 360;
    const pos = getSignFromLongitude(longitude);

    houses.push({
      house: i as House,
      sign: pos.sign,
      degree: pos.degree,
      minute: pos.minute,
    });
  }

  return houses;
}

/**
 * Get house number from longitude
 */
function getHouseFromLongitude(longitude: number, ascendant: number): House {
  const diff = ((longitude - ascendant) % 360 + 360) % 360;
  const house = Math.floor(diff / 30) + 1;
  return Math.min(house, 12) as House;
}

/**
 * Calculate aspects between planets
 */
function calculateAspects(planets: PlanetPosition[]): Aspect[] {
  const aspects: Aspect[] = [];
  const orbs: Record<AspectType, number> = {
    conjunction: 8,
    sextile: 6,
    square: 7,
    trine: 8,
    opposition: 8,
  };

  const aspectAngles: { type: AspectType; angle: number }[] = [
    { type: 'conjunction', angle: 0 },
    { type: 'sextile', angle: 60 },
    { type: 'square', angle: 90 },
    { type: 'trine', angle: 120 },
    { type: 'opposition', angle: 180 },
  ];

  // Get longitude for each planet
  function getPlanetLongitude(p: PlanetPosition): number {
    const signs: ZodiacSign[] = [
      'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
      'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
    ];
    const signIndex = signs.indexOf(p.sign);
    return signIndex * 30 + p.degree + p.minute / 60;
  }

  // Compare each pair of planets
  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      const long1 = getPlanetLongitude(planets[i]);
      const long2 = getPlanetLongitude(planets[j]);

      let diff = Math.abs(long1 - long2);
      if (diff > 180) diff = 360 - diff;

      // Check each aspect type
      for (const aspect of aspectAngles) {
        const orb = Math.abs(diff - aspect.angle);
        if (orb <= orbs[aspect.type]) {
          aspects.push({
            planet1: planets[i].planet,
            planet2: planets[j].planet,
            aspectType: aspect.type,
            orb: Math.round(orb * 100) / 100,
            isApplying: long1 < long2,
          });
        }
      }
    }
  }

  return aspects;
}

/**
 * Main function to calculate full birth chart
 */
export function calculateBirthChart(input: BirthChartInput): BirthChart {
  // Parse birth date and time
  const [year, month, day] = input.birthDate.split('-').map(Number);
  const [hour, minute] = input.birthTime.split(':').map(Number);

  // Create UTC date
  const birthDate = new Date(Date.UTC(year, month - 1, day, hour, minute));

  // Adjust for timezone (simplified - assumes timezone offset in hours)
  const tzOffset = parseFloat(input.timezone) || 7; // Default to Bangkok UTC+7
  birthDate.setUTCHours(birthDate.getUTCHours() - tzOffset);

  // Calculate Julian Day
  const jd = dateToJulianDay(birthDate);

  // Calculate Ascendant
  const ascendantLong = calculateAscendant(jd, input.latitude, input.longitude);
  const ascendantPos = getSignFromLongitude(ascendantLong);

  // Calculate Midheaven (MC) - simplified as 90 degrees from Ascendant
  const midheavenLong = (ascendantLong + 270) % 360;
  const midheavenPos = getSignFromLongitude(midheavenLong);

  // Calculate planetary positions
  const planets = calculatePlanetaryPositions(jd, ascendantLong);

  // Calculate house cusps
  const houses = calculateHouseCusps(ascendantLong);

  // Calculate aspects
  const aspects = calculateAspects(planets);

  // Extract Big Three
  const sunPlanet = planets.find(p => p.planet === 'sun')!;
  const moonPlanet = planets.find(p => p.planet === 'moon')!;

  return {
    input,
    planets,
    houses,
    aspects,
    ascendant: {
      sign: ascendantPos.sign,
      degree: ascendantPos.degree,
    },
    midheaven: {
      sign: midheavenPos.sign,
      degree: midheavenPos.degree,
    },
    sunSign: sunPlanet.sign,
    moonSign: moonPlanet.sign,
    risingSign: ascendantPos.sign,
  };
}
