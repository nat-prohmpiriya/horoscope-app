# Task Breakdown: ดวงดี (DuangDee)

> Last Updated: 2024-12-24
> Total Estimated Tasks: 85 tasks

---

## Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    TASK OVERVIEW                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Week 1: Foundation ████████░░░░░░░░░░░░░  20 tasks       │
│   Week 2: Core Features ████████░░░░░░░░░░  25 tasks       │
│   Week 3: Features + Polish ██████░░░░░░░░  25 tasks       │
│   Week 4: Testing + Launch ████░░░░░░░░░░░  15 tasks       │
│                                                             │
│   Total: 85 tasks                                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Week 1: Foundation (Day 1-7)

### Day 1-2: Project Setup

#### 1.1 Environment Setup
- [ ] Initialize Git repository
- [ ] Setup `.env.local` with required variables
- [ ] Configure ESLint + Prettier
- [ ] Setup Husky for pre-commit hooks

#### 1.2 Tailwind + Theme Configuration
- [ ] Configure Tailwind with custom colors (pastel palette)
- [ ] Create CSS variables for theme colors
- [ ] Setup dark mode support (optional)
- [ ] Create `tailwind.config.ts` with custom theme

```typescript
// tailwind.config.ts
const config = {
  theme: {
    extend: {
      colors: {
        primary: '#E8D5F2',
        secondary: '#F5E6D3',
        accent: '#D4E8E5',
        fire: '#FFCAD4',
        earth: '#D4E8C7',
        air: '#C9E4F6',
        water: '#E0D4F7',
      }
    }
  }
}
```

#### 1.3 Project Structure
- [ ] Create folder structure as per MVP.md
- [ ] Setup path aliases in `tsconfig.json`
- [ ] Create placeholder pages for all routes

### Day 3-4: i18n Setup

#### 1.4 next-intl Configuration
- [ ] Install `next-intl`
- [ ] Configure middleware for locale detection
- [ ] Setup locale routing (`/th`, `/en`)
- [ ] Create `messages/th.json` with basic UI strings
- [ ] Create `messages/en.json` with basic UI strings

```typescript
// middleware.ts
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['th', 'en'],
  defaultLocale: 'th'
});
```

#### 1.5 Basic Layout
- [ ] Create root layout with locale provider
- [ ] Create header component with language switcher
- [ ] Create footer component
- [ ] Create navigation component
- [ ] Setup metadata for SEO

### Day 5-6: Database + Auth

#### 1.6 Firebase Setup
- [ ] Create Firebase project
- [ ] Enable Firebase Auth (Email + Google)
- [ ] Enable Firestore Database
- [ ] Enable Firebase Storage
- [ ] Setup Firestore security rules
- [ ] Create Firebase config (`lib/firebase/config.ts`)
- [ ] Test Firebase connection

#### 1.7 Firebase Auth Integration
- [ ] Install `firebase`
- [ ] Create auth functions (`lib/firebase/auth.ts`)
- [ ] Implement Google Sign-In
- [ ] Implement Email/Password Sign-In
- [ ] Implement Email/Password Registration
- [ ] Create login page
- [ ] Create register page
- [ ] Create auth context/hooks
- [ ] Create AuthProvider component
- [ ] Test login flow

```typescript
// lib/firebase/config.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

### Day 7: Basic Components

#### 1.8 UI Components
- [ ] Create Button component (variants: primary, secondary, outline)
- [ ] Create Card component
- [ ] Create Input component
- [ ] Create Select component
- [ ] Create DatePicker component
- [ ] Create TimePicker component
- [ ] Create Modal component
- [ ] Create Loading/Spinner component
- [ ] Create Toast/Alert component

---

## Week 2: Core Features (Day 8-14)

### Day 8-9: Daily Horoscope

#### 2.1 Aztro API Integration
- [ ] Create Aztro API client (`lib/astrology/providers/aztro.ts`)
- [ ] Create horoscope types/interfaces
- [ ] Implement getDailyHoroscope function
- [ ] Add error handling and retry logic

#### 2.2 Horoscope API Route
- [ ] Create `/api/horoscope/[sign]/route.ts`
- [ ] Implement caching (Redis/DB cache)
- [ ] Add rate limiting

#### 2.3 Horoscope UI
- [ ] Create ZodiacPicker component (12 signs grid)
- [ ] Create ZodiacCard component
- [ ] Create HoroscopeResult component
- [ ] Create LuckyInfo component (color, number)
- [ ] Create horoscope page (`/horoscope`)
- [ ] Create individual sign page (`/horoscope/[sign]`)
- [ ] Add animations (page transitions)

```typescript
// components/horoscope/ZodiacPicker.tsx
const zodiacSigns = [
  { name: 'Aries', symbol: '♈', element: 'fire' },
  { name: 'Taurus', symbol: '♉', element: 'earth' },
  // ...
];
```

### Day 10-11: Birth Chart (Big Three)

#### 2.4 Prokerala API Integration
- [ ] Sign up for Prokerala API
- [ ] Create Prokerala API client (`lib/astrology/providers/prokerala.ts`)
- [ ] Create birth chart types/interfaces
- [ ] Implement getBirthChart function
- [ ] Implement getPlanetPositions function
- [ ] Add error handling

#### 2.5 Birth Chart API Route
- [ ] Create `/api/birth-chart/route.ts`
- [ ] Implement location geocoding (city to lat/lng)
- [ ] Add timezone detection
- [ ] Implement caching for repeated calculations

#### 2.6 Birth Chart UI
- [ ] Create BirthDataForm component
- [ ] Create CityAutocomplete component
- [ ] Create BigThreeResult component
- [ ] Create SignCard component (for Sun/Moon/Rising)
- [ ] Create birth chart page (`/birth-chart`)
- [ ] Add share functionality

### Day 12-13: Chinese Zodiac

#### 2.7 Chinese Zodiac Calculation
- [ ] Create Chinese zodiac calculator (`lib/astrology/calculations/chinese.ts`)
- [ ] Implement getChineseZodiac function
- [ ] Implement getChineseElement function
- [ ] Create zodiac data (traits, compatibility)

```typescript
// lib/astrology/calculations/chinese.ts
const animals = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
                 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
const elements = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];

export function getChineseZodiac(year: number) {
  const animalIndex = (year - 4) % 12;
  const elementIndex = Math.floor((year - 4) % 10 / 2);
  return {
    animal: animals[animalIndex],
    element: elements[elementIndex],
  };
}
```

#### 2.8 Chinese Zodiac UI
- [ ] Create ChineseZodiacForm component
- [ ] Create AnimalCard component
- [ ] Create ElementBadge component
- [ ] Create CompatibilityList component
- [ ] Create Chinese zodiac page (`/chinese-zodiac`)

### Day 14: Lucky Color/Number

#### 2.9 Lucky Info Integration
- [ ] Extract lucky info from horoscope API
- [ ] Create lucky color mappings
- [ ] Create daily lucky number generator
- [ ] Create LuckyColorDisplay component
- [ ] Create LuckyNumberDisplay component

---

## Week 3: Features + Polish (Day 15-21)

### Day 15-16: Compatibility Feature

#### 3.1 Compatibility Calculation
- [ ] Create compatibility calculator (`lib/astrology/calculations/compatibility.ts`)
- [ ] Implement Sun sign compatibility
- [ ] Implement Chinese zodiac compatibility
- [ ] Create compatibility score algorithm
- [ ] Create compatibility descriptions

#### 3.2 Compatibility API
- [ ] Create `/api/compatibility/route.ts`
- [ ] Accept two birth dates
- [ ] Return combined compatibility data

#### 3.3 Compatibility UI
- [ ] Create CompatibilityForm component (2 date inputs)
- [ ] Create CompatibilityResult component
- [ ] Create ScoreCircle component (animated)
- [ ] Create CompatibilityDetails component
- [ ] Create compatibility page (`/compatibility`)
- [ ] Add share functionality

### Day 17-18: User Profile

#### 3.4 Profile API
- [ ] Create `/api/profile/route.ts` (GET)
- [ ] Create `/api/profile/route.ts` (PUT)
- [ ] Implement save birth data
- [ ] Implement update profile

#### 3.5 Profile UI
- [ ] Create ProfileForm component
- [ ] Create SavedBirthData component
- [ ] Create profile page (`/profile`)
- [ ] Add logout functionality
- [ ] Show saved chart results

### Day 19-20: Translation

#### 3.6 Thai Translation
- [ ] Translate all UI strings to Thai
- [ ] Translate zodiac sign names
- [ ] Translate zodiac descriptions
- [ ] Translate planet names
- [ ] Translate horoscope categories

#### 3.7 English Translation
- [ ] Review all English strings
- [ ] Ensure consistent terminology
- [ ] Add missing translations

#### 3.8 Translation Content
- [ ] Create zodiac sign descriptions (TH/EN)
- [ ] Create Chinese zodiac descriptions (TH/EN)
- [ ] Create element descriptions (TH/EN)
- [ ] Create compatibility messages (TH/EN)

### Day 21: Google AdSense

#### 3.9 AdSense Integration
- [ ] Apply for Google AdSense
- [ ] Create AdSense component
- [ ] Add ad placements (header, between content, footer)
- [ ] Configure ad sizes for mobile/desktop
- [ ] Test ad loading

---

## Week 4: Testing + Launch (Day 22-28)

### Day 22-23: Testing

#### 4.1 Unit Tests
- [ ] Test zodiac calculations
- [ ] Test Chinese zodiac calculations
- [ ] Test compatibility calculations
- [ ] Test API integrations

#### 4.2 Integration Tests
- [ ] Test authentication flow
- [ ] Test profile save/load
- [ ] Test horoscope fetch and cache
- [ ] Test birth chart calculation

#### 4.3 E2E Tests
- [ ] Test user journey: view horoscope
- [ ] Test user journey: calculate birth chart
- [ ] Test user journey: check compatibility
- [ ] Test login and profile save

### Day 24-25: Bug Fixes + Polish

#### 4.4 Bug Fixes
- [ ] Fix any reported bugs
- [ ] Fix edge cases
- [ ] Fix mobile responsiveness issues
- [ ] Fix i18n issues

#### 4.5 UI Polish
- [ ] Add loading states everywhere
- [ ] Add error states
- [ ] Add empty states
- [ ] Improve animations
- [ ] Ensure consistent spacing

### Day 26-27: Performance

#### 4.6 Performance Optimization
- [ ] Optimize images (next/image)
- [ ] Implement lazy loading
- [ ] Add page caching
- [ ] Optimize API response times
- [ ] Run Lighthouse audit
- [ ] Fix performance issues

#### 4.7 SEO
- [ ] Add meta tags to all pages
- [ ] Create sitemap.xml
- [ ] Create robots.txt
- [ ] Add Open Graph tags
- [ ] Add structured data (JSON-LD)

### Day 28: Launch

#### 4.8 Pre-Launch
- [ ] Final testing on staging
- [ ] Verify all environment variables
- [ ] Check error monitoring (Sentry)
- [ ] Setup analytics (GA4)

#### 4.9 Launch
- [ ] Deploy to Vercel production
- [ ] Verify production deployment
- [ ] Test all features in production
- [ ] Monitor for errors

#### 4.10 Post-Launch
- [ ] Announce on social media
- [ ] Monitor user feedback
- [ ] Track analytics
- [ ] Plan next iteration

---

## Task Priority Legend

| Priority | Description |
|----------|-------------|
| 🔴 P0 | Must have - blocks launch |
| 🟡 P1 | Should have - important but not blocking |
| 🟢 P2 | Nice to have - can be added later |

---

## Dependencies

```
┌─────────────────────────────────────────────────────────────┐
│                    TASK DEPENDENCIES                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Project Setup ─────┬───▶ i18n Setup                       │
│                      │                                      │
│                      └───▶ Database Setup ──▶ Auth Setup    │
│                                                             │
│   Auth Setup ────────────▶ Profile Feature                  │
│                                                             │
│   API Integration ───┬───▶ Horoscope Feature                │
│                      ├───▶ Birth Chart Feature              │
│                      └───▶ Compatibility Feature            │
│                                                             │
│   All Features ──────────▶ Testing ──▶ Launch               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Environment Variables Needed

```bash
# .env.local

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Firebase Admin (for server-side)
FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY=

# Prokerala API
PROKERALA_CLIENT_ID=
PROKERALA_CLIENT_SECRET=

# Google
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_ADSENSE_ID=
```

---

## Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-12-24 | Initial task breakdown |
