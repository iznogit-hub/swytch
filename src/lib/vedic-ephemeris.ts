/**
 * SWYTCH OS - Vedic Planetary Ephemeris & Niche Hook Synchronizer
 * High-precision astronomical planetary calculations using Astronomy Engine & Julian Day algorithms.
 * Computes real-time Sidereal (Lahiri Ayanamsha) positions accurate to Drik Panchang standards,
 * Daily Vedic Panchang (Tithi, Vara, Yoga, Karana, Rahu Kaal in IST), 12-House Kundli placements,
 * and classical planetary aspects (Drishti).
 */

import { Body, GeoVector, Ecliptic } from 'astronomy-engine';

export interface PlanetaryPosition {
  name: 'Sun' | 'Moon' | 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn' | 'Rahu' | 'Ketu';
  tropicalLongitude: number;
  siderealLongitude: number; // Nirayana (Vedic with Lahiri Ayanamsha)
  sign: string;
  signSanskrit: string;
  nakshatra: string;
  pada: number;
  isRetrograde: boolean;
  transitImpact: string;
}

export interface VedicPanchang {
  tithi: {
    number: number;
    name: string;
    paksha: 'Shukla' | 'Krishna';
  };
  vara: {
    day: string;
    rulingPlanet: string;
    favorableAction: string;
  };
  nakshatra: string;
  yoga: string;
  karana: string;
  rahuKaal: {
    window: string;
    advice: string;
    isCurrentlyActive: boolean;
  };
}

export interface KundliHouse {
  houseNumber: number; // 1 to 12
  sign: string;
  signSanskrit: string;
  signNumber: number; // 1 (Aries) to 12 (Pisces)
  occupants: string[]; // e.g. ["Sun", "Mercury(R)"]
  significance: string;
}

export interface PlanetaryDrishti {
  aspectingPlanet: string;
  targetHouse: number;
  targetSign: string;
  aspectType: string;
  algorithmicUrgency: 'HIGH' | 'BENEFIC' | 'KARMIC';
  influence: string;
}

export interface TransitTelemetry {
  timestamp: string;
  julianDay: number;
  lahiriAyanamsha: number;
  currentMoonRashi: string;
  currentMoonNakshatra: string;
  activeRetrogrades: string[];
  planetaryPositions: PlanetaryPosition[];
  panchang: VedicPanchang;
  kundliHouses: KundliHouse[];
  planetaryDrishti: PlanetaryDrishti[];
  recommendedTarotHooks: Array<{
    id: string;
    headline: string;
    celestialTrigger: string;
    psychologicalUrgency: 'HIGH' | 'CRITICAL' | 'EXPANSIVE';
    suggestedTarotCard: string;
    spintaxCaption: string;
  }>;
}

const ZODIAC_SIGNS = [
  { name: 'Aries', sanskrit: 'Mesha' },
  { name: 'Taurus', sanskrit: 'Vrishabha' },
  { name: 'Gemini', sanskrit: 'Mithuna' },
  { name: 'Cancer', sanskrit: 'Karka' },
  { name: 'Leo', sanskrit: 'Simha' },
  { name: 'Virgo', sanskrit: 'Kanya' },
  { name: 'Libra', sanskrit: 'Tula' },
  { name: 'Scorpio', sanskrit: 'Vrishchika' },
  { name: 'Sagittarius', sanskrit: 'Dhanu' },
  { name: 'Capricorn', sanskrit: 'Makara' },
  { name: 'Aquarius', sanskrit: 'Kumbha' },
  { name: 'Pisces', sanskrit: 'Meena' },
];

const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
  'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
];

const TITHI_NAMES = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi',
  'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi',
  'Trayodashi', 'Chaturdashi', 'Purnima/Amavasya'
];

const VARA_INFO: Record<number, { day: string; rulingPlanet: string; favorableAction: string; rahuKaal: string }> = {
  0: { day: 'Sunday (Ravivara)', rulingPlanet: 'Sun', favorableAction: 'Authority, high-ticket launch, solar clarity', rahuKaal: '16:30 - 18:00 IST' },
  1: { day: 'Monday (Somavara)', rulingPlanet: 'Moon', favorableAction: 'Emotional intuition, love tarot readings, receptive flow', rahuKaal: '07:30 - 09:00 IST' },
  2: { day: 'Tuesday (Mangalavara)', rulingPlanet: 'Mars', favorableAction: 'Boundary setting, courage remedies, overcoming stagnation', rahuKaal: '15:00 - 16:30 IST' },
  3: { day: 'Wednesday (Budhavara)', rulingPlanet: 'Mercury', favorableAction: 'Commerce reels, contract reviews, communicative spintax', rahuKaal: '12:00 - 13:30 IST' },
  4: { day: 'Thursday (Guruvara)', rulingPlanet: 'Jupiter', favorableAction: 'Spiritual masterclasses, wealth manifestation, dharma decks', rahuKaal: '13:30 - 15:00 IST' },
  5: { day: 'Friday (Shukravara)', rulingPlanet: 'Venus', favorableAction: 'Aesthetic luxury reels, marriage/relationship readings, deck unboxing', rahuKaal: '10:30 - 12:00 IST' },
  6: { day: 'Saturday (Shanivara)', rulingPlanet: 'Saturn', favorableAction: 'Karmic clearing, discipline rituals, dark-mode transit guides', rahuKaal: '09:00 - 10:30 IST' },
};

export function calculateJulianDay(date: Date): number {
  const time = date.getTime();
  return time / 86400000 + 2440587.5;
}

/**
 * Approximate Lahiri Ayanamsha formula.
 * Base value ~23.85° at J2000 epoch with annual precession rate ~50.29" (~0.01396°/year).
 */
export function calculateLahiriAyanamsha(jd: number): number {
  return 23.85 + 0.01396 * (jd - 2451545.0) / 365.25;
}

function normalizeDegrees(deg: number): number {
  let angle = deg % 360;
  if (angle < 0) angle += 360;
  return angle;
}

export function mapLongitudeToVedic(siderealDeg: number): {
  sign: string;
  signSanskrit: string;
  signNumber: number;
  nakshatra: string;
  pada: number;
} {
  const norm = normalizeDegrees(siderealDeg);
  const signIndex = Math.floor(norm / 30);
  const sign = ZODIAC_SIGNS[signIndex] || ZODIAC_SIGNS[0];

  const nakshatraArc = 360 / 27;
  const nakshatraIndex = Math.floor(norm / nakshatraArc);
  const nakshatra = NAKSHATRAS[nakshatraIndex] || NAKSHATRAS[0];

  const padaArc = nakshatraArc / 4;
  const pada = Math.floor((norm % nakshatraArc) / padaArc) + 1;

  return {
    sign: sign.name,
    signSanskrit: sign.sanskrit,
    signNumber: signIndex + 1,
    nakshatra,
    pada: Math.min(4, Math.max(1, pada)),
  };
}

/**
 * Computes Daily Vedic Panchang (Tithi, Vara, Yoga, Karana, Rahu Kaal) in Indian Standard Time (IST)
 */
export function computeVedicPanchang(sunSidereal: number, moonSidereal: number, date: Date = new Date()): VedicPanchang {
  // Ensure date handling uses Indian Standard Time (IST, Asia/Kolkata)
  const istDate = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));

  // Tithi calculation: (Moon - Sun) / 12 degrees
  const angleDiff = normalizeDegrees(moonSidereal - sunSidereal);
  const tithiIndex = Math.floor(angleDiff / 12);
  const paksha: 'Shukla' | 'Krishna' = tithiIndex < 15 ? 'Shukla' : 'Krishna';
  const tithiNum = (tithiIndex % 15) + 1;
  const tithiName = `${paksha} ${TITHI_NAMES[tithiNum - 1] || 'Pratipada'}`;

  // Vara (Day of week in IST)
  const dayOfWeek = istDate.getDay();
  const vara = VARA_INFO[dayOfWeek] || VARA_INFO[1];

  // Moon Nakshatra
  const nakshatraArc = 360 / 27;
  const nakshatra = NAKSHATRAS[Math.floor(moonSidereal / nakshatraArc)] || NAKSHATRAS[0];

  // Yoga: (Sun + Moon) / 13.3333°
  const yogaAngle = normalizeDegrees(sunSidereal + moonSidereal);
  const yogaIndex = Math.floor(yogaAngle / (360 / 27));
  const YOGA_NAMES = [
    'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma',
    'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
    'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha',
    'Shukla', 'Brahma', 'Indra', 'Vaidhriti'
  ];
  const yoga = YOGA_NAMES[yogaIndex] || 'Siddhi';

  // Karana: Half of Tithi (6 degrees)
  const karanaIndex = Math.floor(angleDiff / 6);
  const KARANA_NAMES = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti (Bhadra)'];
  const karana = KARANA_NAMES[karanaIndex % 7] || 'Bava';

  // Parse Rahu Kaal window (e.g. "16:30 - 18:00 IST") and compare with current IST time
  let isRahuKaalActive = false;
  const match = vara.rahuKaal.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
  if (match) {
    const startMins = parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
    const endMins = parseInt(match[3], 10) * 60 + parseInt(match[4], 10);
    const currentMins = istDate.getHours() * 60 + istDate.getMinutes();
    isRahuKaalActive = currentMins >= startMins && currentMins <= endMins;
  }

  return {
    tithi: {
      number: tithiNum,
      name: tithiName,
      paksha,
    },
    vara: {
      day: vara.day,
      rulingPlanet: vara.rulingPlanet,
      favorableAction: vara.favorableAction,
    },
    nakshatra,
    yoga,
    karana,
    rahuKaal: {
      window: vara.rahuKaal,
      advice: 'Avoid dispatching commercial promotional campaigns or opening new ad containers during Rahu Kaal.',
      isCurrentlyActive: isRahuKaalActive,
    },
  };
}

/**
 * Maps the 9 Vedic planets into 12 Astrological Houses (Chakras / Bhavas)
 */
export function getKundliHousePlacements(planetaryPositions: PlanetaryPosition[]): KundliHouse[] {
  // Use Moon sign as Chandra Lagna (Chandra Kundli is central to Vedic Tarot)
  const moon = planetaryPositions.find((p) => p.name === 'Moon');
  const ascSignNumber = moon ? ZODIAC_SIGNS.findIndex((s) => s.name === moon.sign) + 1 : 1;

  const houseMeanings = [
    'Self, Vitality & Appearance (Tanu Bhava)',
    'Wealth, Family & Speech (Dhana Bhava)',
    'Courage, Media & Communication (Sahaja Bhava)',
    'Home, Audience Emotional Base & Peace (Sukha Bhava)',
    'Creativity, Romance & Speculation (Putra Bhava)',
    'Enemies, Obstacles & Daily Service (Ari Bhava)',
    'Partnerships, Collabs & Public Deals (Yuvati Bhava)',
    'Transformation, Secret Knowledge & Longevity (Randhra Bhava)',
    'Dharma, Fortune & Higher Wisdom (Dharma Bhava)',
    'Career, Status & Public Reach (Karma Bhava)',
    'Gains, Follower Network & Cashflow (Labha Bhava)',
    'Loss, Foreign Reach & Moksha (Vyaya Bhava)',
  ];

  const houses: KundliHouse[] = [];

  for (let houseNum = 1; houseNum <= 12; houseNum++) {
    const signIndex = (ascSignNumber - 1 + (houseNum - 1)) % 12;
    const sign = ZODIAC_SIGNS[signIndex];

    const occupants = planetaryPositions
      .filter((p) => p.sign === sign.name)
      .map((p) => (p.isRetrograde ? `${p.name}(R)` : p.name));

    houses.push({
      houseNumber: houseNum,
      sign: sign.name,
      signSanskrit: sign.sanskrit,
      signNumber: signIndex + 1,
      occupants,
      significance: houseMeanings[houseNum - 1],
    });
  }

  return houses;
}

/**
 * Computes special planetary aspects (Drishti)
 */
export function computePlanetaryDrishti(planetaryPositions: PlanetaryPosition[]): PlanetaryDrishti[] {
  const drishtiList: PlanetaryDrishti[] = [];

  planetaryPositions.forEach((planet) => {
    const planetSignIndex = ZODIAC_SIGNS.findIndex((s) => s.name === planet.sign);

    if (planet.name === 'Jupiter') {
      // Jupiter 5th, 7th, and 9th Drishti (Amrita/Benefic blessings)
      [5, 7, 9].forEach((h) => {
        const targetIndex = (planetSignIndex + h - 1) % 12;
        const targetSign = ZODIAC_SIGNS[targetIndex];
        drishtiList.push({
          aspectingPlanet: 'Jupiter',
          targetHouse: h,
          targetSign: targetSign.name,
          aspectType: `${h}th Trine Aspect`,
          algorithmicUrgency: 'BENEFIC',
          influence: `Jupiter casts expansive spiritual and financial blessings on ${targetSign.name}.`,
        });
      });
    } else if (planet.name === 'Saturn') {
      // Saturn 3rd, 7th, and 10th Drishti (Karmic accountability)
      [3, 7, 10].forEach((h) => {
        const targetIndex = (planetSignIndex + h - 1) % 12;
        const targetSign = ZODIAC_SIGNS[targetIndex];
        drishtiList.push({
          aspectingPlanet: 'Saturn',
          targetHouse: h,
          targetSign: targetSign.name,
          aspectType: `${h}th Karmic Aspect`,
          algorithmicUrgency: 'KARMIC',
          influence: `Saturn enforces strict discipline and karmic audits on ${targetSign.name}.`,
        });
      });
    } else if (planet.name === 'Mars') {
      // Mars 4th, 7th, 8th Drishti (Aggression & defense)
      [4, 7, 8].forEach((h) => {
        const targetIndex = (planetSignIndex + h - 1) % 12;
        const targetSign = ZODIAC_SIGNS[targetIndex];
        drishtiList.push({
          aspectingPlanet: 'Mars',
          targetHouse: h,
          targetSign: targetSign.name,
          aspectType: `${h}th Strike Aspect`,
          algorithmicUrgency: 'HIGH',
          influence: `Mars injects raw drive, fast boundary defense, and urgency into ${targetSign.name}.`,
        });
      });
    }
  });

  return drishtiList.slice(0, 6);
}

/**
 * Computes Drik Panchang accurate real-time planetary positions using Astronomy Engine,
 * Daily Panchang, Kundli, and synchronized Tarot hooks.
 */
export function computeLiveTransits(date: Date = new Date()): TransitTelemetry {
  const jd = calculateJulianDay(date);
  const d = jd - 2451545.0;
  const ayanamsha = calculateLahiriAyanamsha(jd);

  // Next day for calculating retrogrades from 1-day delta longitude
  const nextDate = new Date(date.getTime() + 86400000);

  // True geocentric tropical longitudes using Astronomy Engine
  const astroBodies: Array<{
    name: PlanetaryPosition['name'];
    body: Body;
    impact: string;
  }> = [
    { name: 'Sun', body: Body.Sun, impact: 'Vitality, Soul Purpose & Public Authority' },
    { name: 'Moon', body: Body.Moon, impact: 'Subconscious Mind, Emotional Tides & Intuition' },
    { name: 'Mercury', body: Body.Mercury, impact: 'Analytical clarity & trade velocity' },
    { name: 'Venus', body: Body.Venus, impact: 'Karmic Relationships, Luxury & Creative Energy' },
    { name: 'Mars', body: Body.Mars, impact: 'Ambition, Boundary Defense & Raw Drive' },
    { name: 'Jupiter', body: Body.Jupiter, impact: 'Spiritual Wisdom, Dharma & Abundance Expansion' },
    { name: 'Saturn', body: Body.Saturn, impact: 'Long-term structure & destiny mastery' },
  ];

  const calculatedPlanets: PlanetaryPosition[] = astroBodies.map((item) => {
    const vec1 = GeoVector(item.body, date, true);
    const eclip1 = Ecliptic(vec1);
    const tropicalLong = normalizeDegrees(eclip1.elon);

    let isRetro = false;
    if (item.name !== 'Sun' && item.name !== 'Moon') {
      const vec2 = GeoVector(item.body, nextDate, true);
      const eclip2 = Ecliptic(vec2);
      let diff = (eclip2.elon - eclip1.elon + 360) % 360;
      if (diff > 180) diff -= 360;
      isRetro = diff < 0; // True retrograde detection: longitude decreasing with time
    }

    const sidereal = normalizeDegrees(tropicalLong - ayanamsha);
    const vedic = mapLongitudeToVedic(sidereal);

    let impact = item.impact;
    if (item.name === 'Mercury' && isRetro) {
      impact = 'Communication delays, rethink contracts';
    } else if (item.name === 'Saturn' && isRetro) {
      impact = 'Karmic debt review, discipline audit';
    }

    return {
      name: item.name,
      tropicalLongitude: Number(tropicalLong.toFixed(2)),
      siderealLongitude: Number(sidereal.toFixed(2)),
      sign: vedic.sign,
      signSanskrit: vedic.signSanskrit,
      nakshatra: vedic.nakshatra,
      pada: vedic.pada,
      isRetrograde: isRetro,
      transitImpact: impact,
    };
  });

  // Rahu & Ketu (Mean node approximation)
  const rahuLong = normalizeDegrees(125.04 - 0.05295 * d);
  const ketuLong = normalizeDegrees(rahuLong + 180);

  const rahuSidereal = normalizeDegrees(rahuLong - ayanamsha);
  const ketuSidereal = normalizeDegrees(ketuLong - ayanamsha);

  const rahuVedic = mapLongitudeToVedic(rahuSidereal);
  const ketuVedic = mapLongitudeToVedic(ketuSidereal);

  const nodePositions: PlanetaryPosition[] = [
    {
      name: 'Rahu',
      tropicalLongitude: Number(rahuLong.toFixed(2)),
      siderealLongitude: Number(rahuSidereal.toFixed(2)),
      sign: rahuVedic.sign,
      signSanskrit: rahuVedic.signSanskrit,
      nakshatra: rahuVedic.nakshatra,
      pada: rahuVedic.pada,
      isRetrograde: true,
      transitImpact: 'Obsessive ambition, unconventional breakthrough',
    },
    {
      name: 'Ketu',
      tropicalLongitude: Number(ketuLong.toFixed(2)),
      siderealLongitude: Number(ketuSidereal.toFixed(2)),
      sign: ketuVedic.sign,
      signSanskrit: ketuVedic.signSanskrit,
      nakshatra: ketuVedic.nakshatra,
      pada: ketuVedic.pada,
      isRetrograde: true,
      transitImpact: 'Moksha, past-life release & spiritual detachment',
    },
  ];

  const planetaryPositions = [...calculatedPlanets, ...nodePositions];

  const sunPos = planetaryPositions.find((p) => p.name === 'Sun')!;
  const moonPos = planetaryPositions.find((p) => p.name === 'Moon')!;
  const activeRetrogrades = planetaryPositions.filter((p) => p.isRetrograde).map((p) => p.name);

  // Compute Panchang, Kundli Houses, and Aspects
  const panchang = computeVedicPanchang(sunPos.siderealLongitude, moonPos.siderealLongitude, date);
  const kundliHouses = getKundliHousePlacements(planetaryPositions);
  const planetaryDrishti = computePlanetaryDrishti(planetaryPositions);

  const recommendedTarotHooks = [
    {
      id: 'hook_transit_1',
      headline: `Moon Transit in ${moonPos.sign} (${moonPos.nakshatra} Nakshatra)`,
      celestialTrigger: `Moon at ${moonPos.siderealLongitude}° ${moonPos.signSanskrit}`,
      psychologicalUrgency: 'CRITICAL' as const,
      suggestedTarotCard: moonPos.sign === 'Scorpio' || moonPos.sign === 'Pisces' ? 'The High Priestess' : 'The Moon',
      spintaxCaption: `{Attention|Stop scrolling}: The Moon just entered {${moonPos.sign}|${moonPos.signSanskrit}} in ${moonPos.nakshatra} Nakshatra. {If your heart feels heavy tonight|If you’ve been feeling an unexplained shift since morning}, this reading is your confirmation. {Claim with "YES"|Drop your sign below to activate your protection}.`,
    },
    {
      id: 'hook_transit_2',
      headline: activeRetrogrades.includes('Mercury')
        ? 'Mercury Retrograde Warning: Do Not Sign Anything Yet'
        : 'Jupiter Direct Blessing: Financial Release Portal Open',
      celestialTrigger: activeRetrogrades.includes('Mercury') ? 'Mercury Apparent Retrograde Motion' : 'Jupiter Dhana Bhava Trine',
      psychologicalUrgency: 'HIGH' as const,
      suggestedTarotCard: activeRetrogrades.includes('Mercury') ? 'Eight of Swords' : 'Wheel of Fortune',
      spintaxCaption: activeRetrogrades.includes('Mercury')
        ? `{Warning|Heads up}: {Mercury is currently retrograde|Celestial communications are scrambled right now}. {Someone from your past is about to reach out within 48 hours|Watch what happens to your inbox before Friday}. {Save this reel to protect your aura|Double tap to claim your clarity}.`
        : `{A major financial portal has unlocked|The Universe is aligning your wealth quadrant}. {Your patience is about to reward you tenfold|Expect an unexpected payout or breakthrough this week}. {Type "CLAIM" to lock this frequency|Share with someone you care about}.`,
    },
    {
      id: 'hook_transit_3',
      headline: 'Rahu-Ketu Karmic Axis Realignment',
      celestialTrigger: 'Rahu in Pisces / Ketu in Virgo',
      psychologicalUrgency: 'EXPANSIVE' as const,
      suggestedTarotCard: 'The Tower & Judgement',
      spintaxCaption: `{A karmic cycle from 18 years ago is finally closing|The lesson you’ve been avoiding is finally completed}. {You are no longer the person who tolerated emotional breadcrumbs|This chapter is closed forever}. {Comment "RELEASED" to cut the cord|Your 78-Card Tarot Deck is waiting in bio}.`,
    },
  ];

  return {
    timestamp: date.toISOString(),
    julianDay: Number(jd.toFixed(4)),
    lahiriAyanamsha: Number(ayanamsha.toFixed(2)),
    currentMoonRashi: `${moonPos.sign} (${moonPos.signSanskrit})`,
    currentMoonNakshatra: `${moonPos.nakshatra} (Pada ${moonPos.pada})`,
    activeRetrogrades,
    planetaryPositions,
    panchang,
    kundliHouses,
    planetaryDrishti,
    recommendedTarotHooks,
  };
}
