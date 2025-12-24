# Database Schema: ดวงดี (DuangDee)

> Version: 2.0.0
> Last Updated: 2024-12-24
> Database: Firebase Firestore

---

## 1. Schema Overview

```
┌─────────────────────────────────────────────────────────────┐
│                 FIRESTORE COLLECTIONS                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   users/{uid}                                               │
│   ├── profile (subcollection or field)                      │
│   ├── birthCharts/{chartId}                                 │
│   └── readings/{readingId}                                  │
│                                                             │
│   horoscopeCache/{cacheId}                                  │
│                                                             │
│   compatibilityCache/{cacheId}                              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Collections

### 2.1 Users Collection

```typescript
// Collection: users/{uid}
// Document ID: Firebase Auth UID

interface User {
  // Basic info (from Firebase Auth)
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;

  // Auth provider
  provider: 'email' | 'google';
  emailVerified: boolean;

  // App settings
  locale: 'th' | 'en' | 'zh' | 'ja';
  timezone: string;  // e.g., "Asia/Bangkok"

  // Subscription (for future)
  subscriptionTier: 'free' | 'basic' | 'premium' | 'vip';
  subscriptionExpiresAt: Timestamp | null;

  // Profile data (embedded for easy access)
  profile: UserProfile | null;

  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastLoginAt: Timestamp;
}

interface UserProfile {
  // Birth data
  birthDate: Timestamp;
  birthTime: string | null;      // "HH:mm" format or null
  birthTimeKnown: boolean;

  // Birth location
  birthCity: string | null;
  birthCountry: string | null;
  birthLat: number | null;
  birthLng: number | null;
  birthTimezone: string | null;

  // Calculated signs (cached)
  sunSign: string | null;        // "Aries", "Taurus", etc.
  moonSign: string | null;
  risingSign: string | null;     // null if birthTime not known

  // Chinese zodiac
  chineseAnimal: string | null;  // "Rat", "Ox", etc.
  chineseElement: string | null; // "Wood", "Fire", etc.

  // Numerology
  lifePathNumber: number | null;
}

// Example document
const exampleUser = {
  uid: "abc123",
  email: "user@example.com",
  displayName: "John Doe",
  photoURL: "https://...",
  provider: "google",
  emailVerified: true,
  locale: "th",
  timezone: "Asia/Bangkok",
  subscriptionTier: "free",
  subscriptionExpiresAt: null,
  profile: {
    birthDate: Timestamp.fromDate(new Date("1990-03-15")),
    birthTime: "14:30",
    birthTimeKnown: true,
    birthCity: "Bangkok",
    birthCountry: "Thailand",
    birthLat: 13.7563,
    birthLng: 100.5018,
    birthTimezone: "Asia/Bangkok",
    sunSign: "Pisces",
    moonSign: "Cancer",
    risingSign: "Leo",
    chineseAnimal: "Horse",
    chineseElement: "Metal",
    lifePathNumber: 1
  },
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  lastLoginAt: Timestamp.now()
};
```

### 2.2 Birth Charts Collection (Subcollection)

```typescript
// Collection: users/{uid}/birthCharts/{chartId}
// For storing full birth chart calculations

interface BirthChart {
  // Chart metadata
  chartType: 'natal' | 'transit' | 'solar_return' | 'synastry';
  houseSystem: 'placidus' | 'whole_sign' | 'equal' | 'koch';

  // Birth data (snapshot at calculation time)
  birthData: {
    date: Timestamp;
    time: string | null;
    lat: number;
    lng: number;
    timezone: string;
  };

  // Planet positions
  planets: {
    sun: PlanetPosition;
    moon: PlanetPosition;
    mercury: PlanetPosition;
    venus: PlanetPosition;
    mars: PlanetPosition;
    jupiter: PlanetPosition;
    saturn: PlanetPosition;
    uranus: PlanetPosition;
    neptune: PlanetPosition;
    pluto: PlanetPosition;
    northNode?: PlanetPosition;
    chiron?: PlanetPosition;
  };

  // House cusps
  houses: {
    [key: string]: HouseCusp;  // "1" to "12"
  };

  // Aspects
  aspects: Aspect[];

  // Raw API response (for debugging)
  rawData?: object;

  // Timestamps
  calculatedAt: Timestamp;
}

interface PlanetPosition {
  sign: string;         // "Aries", "Taurus", etc.
  degree: number;       // 0-29.99
  minute: number;       // 0-59
  house: number;        // 1-12
  retrograde: boolean;
  longitude: number;    // 0-359.99 (full ecliptic longitude)
}

interface HouseCusp {
  sign: string;
  degree: number;
}

interface Aspect {
  planet1: string;
  planet2: string;
  type: 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';
  orb: number;
  applying: boolean;
}
```

### 2.3 Horoscope Cache Collection

```typescript
// Collection: horoscopeCache/{cacheId}
// Document ID format: {sign}_{date}_{locale}
// Example: "aries_2024-12-24_th"

interface HoroscopeCache {
  // Cache key components
  sign: string;        // "aries", "taurus", etc. (lowercase)
  date: string;        // "YYYY-MM-DD"
  locale: string;      // "th", "en"

  // Horoscope content
  content: {
    overall: number;   // 1-5 rating
    love: string;
    career: string;
    finance: string;
    health: string;
    luckyColor: string;
    luckyNumber: number[];
    luckyTime?: string;
    mood?: string;
    summary?: string;
  };

  // Metadata
  source: 'aztro' | 'prokerala' | 'generated';

  // Timestamps
  createdAt: Timestamp;
  expiresAt: Timestamp;
}

// Example document
const exampleHoroscope = {
  sign: "aries",
  date: "2024-12-24",
  locale: "th",
  content: {
    overall: 4,
    love: "วันนี้ความรักของคุณราบรื่น...",
    career: "มีโอกาสดีในการทำงาน...",
    finance: "ระวังเรื่องการใช้จ่าย...",
    health: "สุขภาพแข็งแรงดี...",
    luckyColor: "แดง",
    luckyNumber: [7, 16, 25],
    mood: "มีความสุข"
  },
  source: "aztro",
  createdAt: Timestamp.now(),
  expiresAt: Timestamp.fromDate(new Date("2024-12-25"))
};
```

### 2.4 Readings Collection (Subcollection)

```typescript
// Collection: users/{uid}/readings/{readingId}
// Stores user's reading history

interface Reading {
  // Reading type
  readingType:
    | 'daily_horoscope'
    | 'birth_chart'
    | 'compatibility'
    | 'chinese_zodiac'
    | 'numerology'
    | 'tarot';

  // Input data (varies by type)
  inputData: {
    // For horoscope
    sign?: string;
    date?: string;

    // For birth chart
    birthDate?: Timestamp;
    birthTime?: string;
    birthPlace?: string;

    // For compatibility
    person1?: { birthDate: Timestamp };
    person2?: { birthDate: Timestamp };

    // For numerology
    numbers?: string[];
  };

  // Result data (varies by type)
  result: object;

  // User actions
  isSaved: boolean;     // User marked as favorite
  isShared: boolean;    // User shared this reading

  // Payment (for paid readings)
  isPaid: boolean;
  price: number | null;

  // Metadata
  locale: string;
  source: 'web' | 'mobile' | 'api';

  // Timestamps
  createdAt: Timestamp;
}
```

### 2.5 Compatibility Cache Collection

```typescript
// Collection: compatibilityCache/{cacheId}
// Document ID format: {sign1}_{sign2}_{type}
// Example: "aries_leo_zodiac"

interface CompatibilityCache {
  // Signs (always stored in alphabetical order)
  sign1: string;
  sign2: string;
  compatibilityType: 'zodiac' | 'chinese' | 'combined';

  // Result
  score: number;        // 0-100
  details: {
    overall: string;
    strengths: string[];
    challenges: string[];
    advice: string;

    // Category scores
    love: number;
    friendship: number;
    communication: number;
    trust: number;
  };

  // Timestamps
  createdAt: Timestamp;
}
```

---

## 3. Security Rules

```javascript
// firestore.rules

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }

    function isOwner(uid) {
      return request.auth.uid == uid;
    }

    function isValidUser() {
      return request.resource.data.keys().hasAll(['email', 'createdAt']);
    }

    // Users collection
    match /users/{uid} {
      // Users can read their own data
      allow read: if isAuthenticated() && isOwner(uid);

      // Users can create their own document
      allow create: if isAuthenticated() && isOwner(uid) && isValidUser();

      // Users can update their own data
      allow update: if isAuthenticated() && isOwner(uid);

      // Users cannot delete (soft delete only)
      allow delete: if false;

      // Birth charts subcollection
      match /birthCharts/{chartId} {
        allow read, write: if isAuthenticated() && isOwner(uid);
      }

      // Readings subcollection
      match /readings/{readingId} {
        allow read: if isAuthenticated() && isOwner(uid);
        allow create: if isAuthenticated() && isOwner(uid);
        allow update: if isAuthenticated() && isOwner(uid);
        allow delete: if false;
      }
    }

    // Horoscope cache - public read, no public write
    match /horoscopeCache/{cacheId} {
      allow read: if true;  // Public read
      allow write: if false; // Server-side only (Admin SDK)
    }

    // Compatibility cache - public read, no public write
    match /compatibilityCache/{cacheId} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

---

## 4. Storage Rules

```javascript
// storage.rules

rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {

    // User profile images
    match /users/{uid}/profile/{fileName} {
      // Only owner can read/write their profile image
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if request.auth != null
                   && request.auth.uid == uid
                   && request.resource.size < 5 * 1024 * 1024  // 5MB max
                   && request.resource.contentType.matches('image/.*');
    }

    // Chart images (exported charts)
    match /users/{uid}/charts/{fileName} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if request.auth != null
                   && request.auth.uid == uid
                   && request.resource.size < 2 * 1024 * 1024;  // 2MB max
    }

    // Shared readings (public)
    match /shared/{shareId}/{fileName} {
      allow read: if true;  // Public read for shared content
      allow write: if false; // Server-side only
    }
  }
}
```

---

## 5. Indexes

```javascript
// firestore.indexes.json

{
  "indexes": [
    // Horoscope cache lookup
    {
      "collectionGroup": "horoscopeCache",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "sign", "order": "ASCENDING" },
        { "fieldPath": "date", "order": "ASCENDING" },
        { "fieldPath": "locale", "order": "ASCENDING" }
      ]
    },

    // User readings by type and date
    {
      "collectionGroup": "readings",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "readingType", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },

    // User saved readings
    {
      "collectionGroup": "readings",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "isSaved", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },

    // Horoscope cache expiry cleanup
    {
      "collectionGroup": "horoscopeCache",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "expiresAt", "order": "ASCENDING" }
      ]
    }
  ]
}
```

---

## 6. TypeScript Types

```typescript
// types/firestore.ts

import { Timestamp } from 'firebase/firestore';

// Zodiac types
export type ZodiacSign =
  | 'aries' | 'taurus' | 'gemini' | 'cancer'
  | 'leo' | 'virgo' | 'libra' | 'scorpio'
  | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export type ChineseAnimal =
  | 'rat' | 'ox' | 'tiger' | 'rabbit' | 'dragon' | 'snake'
  | 'horse' | 'goat' | 'monkey' | 'rooster' | 'dog' | 'pig';

export type ChineseElement = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export type Locale = 'th' | 'en' | 'zh' | 'ja';

export type SubscriptionTier = 'free' | 'basic' | 'premium' | 'vip';

export type AuthProvider = 'email' | 'google';

// User types
export interface User {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  provider: AuthProvider;
  emailVerified: boolean;
  locale: Locale;
  timezone: string;
  subscriptionTier: SubscriptionTier;
  subscriptionExpiresAt: Timestamp | null;
  profile: UserProfile | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastLoginAt: Timestamp;
}

export interface UserProfile {
  birthDate: Timestamp;
  birthTime: string | null;
  birthTimeKnown: boolean;
  birthCity: string | null;
  birthCountry: string | null;
  birthLat: number | null;
  birthLng: number | null;
  birthTimezone: string | null;
  sunSign: ZodiacSign | null;
  moonSign: ZodiacSign | null;
  risingSign: ZodiacSign | null;
  chineseAnimal: ChineseAnimal | null;
  chineseElement: ChineseElement | null;
  lifePathNumber: number | null;
}

// Horoscope types
export interface HoroscopeContent {
  overall: number;
  love: string;
  career: string;
  finance: string;
  health: string;
  luckyColor: string;
  luckyNumber: number[];
  luckyTime?: string;
  mood?: string;
  summary?: string;
}

export interface HoroscopeCache {
  sign: string;
  date: string;
  locale: Locale;
  content: HoroscopeContent;
  source: 'aztro' | 'prokerala' | 'generated';
  createdAt: Timestamp;
  expiresAt: Timestamp;
}

// Birth chart types
export interface PlanetPosition {
  sign: ZodiacSign;
  degree: number;
  minute: number;
  house: number;
  retrograde: boolean;
  longitude: number;
}

export interface BirthChart {
  chartType: 'natal' | 'transit' | 'solar_return' | 'synastry';
  houseSystem: 'placidus' | 'whole_sign' | 'equal' | 'koch';
  birthData: {
    date: Timestamp;
    time: string | null;
    lat: number;
    lng: number;
    timezone: string;
  };
  planets: Record<string, PlanetPosition>;
  houses: Record<string, { sign: string; degree: number }>;
  aspects: Array<{
    planet1: string;
    planet2: string;
    type: 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';
    orb: number;
    applying: boolean;
  }>;
  calculatedAt: Timestamp;
}

// Reading types
export type ReadingType =
  | 'daily_horoscope'
  | 'birth_chart'
  | 'compatibility'
  | 'chinese_zodiac'
  | 'numerology'
  | 'tarot';

export interface Reading {
  readingType: ReadingType;
  inputData: Record<string, unknown>;
  result: Record<string, unknown>;
  isSaved: boolean;
  isShared: boolean;
  isPaid: boolean;
  price: number | null;
  locale: Locale;
  source: 'web' | 'mobile' | 'api';
  createdAt: Timestamp;
}
```

---

## 7. Helper Functions

```typescript
// lib/firebase/firestore.ts

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';
import type { User, UserProfile, HoroscopeCache } from '@/types/firestore';

// User functions
export async function getUser(uid: string): Promise<User | null> {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() as User : null;
}

export async function createUser(uid: string, data: Partial<User>): Promise<void> {
  const docRef = doc(db, 'users', uid);
  await setDoc(docRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  });
}

export async function updateUserProfile(
  uid: string,
  profile: UserProfile
): Promise<void> {
  const docRef = doc(db, 'users', uid);
  await updateDoc(docRef, {
    profile,
    updatedAt: serverTimestamp(),
  });
}

// Horoscope cache functions
export async function getCachedHoroscope(
  sign: string,
  date: string,
  locale: string
): Promise<HoroscopeCache | null> {
  const cacheId = `${sign}_${date}_${locale}`;
  const docRef = doc(db, 'horoscopeCache', cacheId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  const data = docSnap.data() as HoroscopeCache;

  // Check if expired
  if (data.expiresAt.toDate() < new Date()) {
    return null;
  }

  return data;
}

export async function setCachedHoroscope(
  sign: string,
  date: string,
  locale: string,
  content: HoroscopeCache['content'],
  source: HoroscopeCache['source']
): Promise<void> {
  const cacheId = `${sign}_${date}_${locale}`;
  const docRef = doc(db, 'horoscopeCache', cacheId);

  // Expire at midnight next day
  const tomorrow = new Date(date);
  tomorrow.setDate(tomorrow.getDate() + 1);

  await setDoc(docRef, {
    sign,
    date,
    locale,
    content,
    source,
    createdAt: serverTimestamp(),
    expiresAt: Timestamp.fromDate(tomorrow),
  });
}

// Calculate zodiac sign from date
export function calculateSunSign(birthDate: Date): string {
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
  return 'pisces';
}

// Calculate Chinese zodiac
export function calculateChineseZodiac(year: number): { animal: string; element: string } {
  const animals = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake',
                   'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
  const elements = ['wood', 'fire', 'earth', 'metal', 'water'];

  const animalIndex = (year - 4) % 12;
  const elementIndex = Math.floor(((year - 4) % 10) / 2);

  return {
    animal: animals[animalIndex],
    element: elements[elementIndex],
  };
}
```

---

## Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-12-24 | Initial schema (PostgreSQL) |
| 2.0.0 | 2024-12-24 | Migrated to Firestore |
