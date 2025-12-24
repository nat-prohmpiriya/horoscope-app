# MVP Specification: ดวงดี (DuangDee)

> Version: 1.0.0
> Last Updated: 2024-12-24
> Target Launch: 4 Weeks

---

## 1. MVP Overview

### 1.1 MVP Goal
สร้างแอปดูดวงที่ใช้งานได้จริง มี core features ครบ และสามารถ validate market ได้

### 1.2 MVP Scope

```
┌─────────────────────────────────────────────────────────────┐
│                      MVP SCOPE                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ✅ IN SCOPE (MVP)                                         │
│   ├── Daily Horoscope (12 ราศี)                             │
│   ├── Birth Chart (Big Three)                               │
│   ├── Lucky Color & Number                                  │
│   ├── Basic Compatibility                                   │
│   ├── Chinese Zodiac                                        │
│   ├── LINE Login                                            │
│   ├── Multi-language (TH/EN)                                │
│   ├── Google AdSense                                        │
│   └── Responsive Web                                        │
│                                                             │
│   ❌ OUT OF SCOPE (Later)                                   │
│   ├── Full Birth Chart (houses, aspects)                    │
│   ├── Transit Calendar                                      │
│   ├── Solar Return                                          │
│   ├── Payment / Subscription                                │
│   ├── LINE LIFF                                             │
│   ├── Push Notifications                                    │
│   ├── Chinese/Japanese language                             │
│   ├── Tarot                                                 │
│   └── AI Chatbot                                            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. MVP Features

### 2.1 Feature List

| Feature | Priority | Effort | Value |
|---------|----------|--------|-------|
| Daily Horoscope | P0 | Low | High |
| Big Three (Sun/Moon/Rising) | P0 | Medium | High |
| Lucky Color/Number | P0 | Low | Medium |
| Chinese Zodiac | P0 | Low | Medium |
| Basic Compatibility | P0 | Medium | High |
| Firebase Auth (Email/Google) | P0 | Medium | High |
| i18n (TH/EN) | P0 | Medium | Medium |
| User Profile | P1 | Low | Medium |
| Save Birth Data | P1 | Low | High |
| Google AdSense | P1 | Low | Medium |

### 2.2 Feature Details

#### 2.2.1 Daily Horoscope

```
┌─────────────────────────────────────────┐
│           Daily Horoscope               │
├─────────────────────────────────────────┤
│                                         │
│  Input:                                 │
│  - Zodiac Sign (select or from profile) │
│                                         │
│  Output:                                │
│  - Overall rating (1-5 stars)           │
│  - Love forecast                        │
│  - Career forecast                      │
│  - Finance forecast                     │
│  - Health tip                           │
│  - Lucky color                          │
│  - Lucky number                         │
│                                         │
│  Source: Aztro API (free)               │
│                                         │
└─────────────────────────────────────────┘
```

#### 2.2.2 Big Three

```
┌─────────────────────────────────────────┐
│             Big Three                   │
├─────────────────────────────────────────┤
│                                         │
│  Input:                                 │
│  - Birth Date                           │
│  - Birth Time                           │
│  - Birth Place (city)                   │
│                                         │
│  Output:                                │
│  - ☉ Sun Sign (personality)            │
│  - ☽ Moon Sign (emotions)              │
│  - ↑ Rising Sign (first impression)    │
│  - Brief description for each          │
│                                         │
│  Source: Prokerala API                  │
│                                         │
└─────────────────────────────────────────┘
```

#### 2.2.3 Chinese Zodiac

```
┌─────────────────────────────────────────┐
│           Chinese Zodiac                │
├─────────────────────────────────────────┤
│                                         │
│  Input:                                 │
│  - Birth Year                           │
│                                         │
│  Output:                                │
│  - Animal Sign (12 นักษัตร)             │
│  - Element (5 ธาตุ)                     │
│  - Personality traits                   │
│  - Compatible signs                     │
│  - Incompatible signs                   │
│  - Lucky numbers                        │
│                                         │
│  Source: Self-calculation               │
│                                         │
└─────────────────────────────────────────┘
```

#### 2.2.4 Basic Compatibility

```
┌─────────────────────────────────────────┐
│         Basic Compatibility             │
├─────────────────────────────────────────┤
│                                         │
│  Input:                                 │
│  - Person 1: Birth Date                 │
│  - Person 2: Birth Date                 │
│                                         │
│  Output:                                │
│  - Compatibility Score (%)              │
│  - Sun Sign compatibility               │
│  - Chinese Zodiac compatibility         │
│  - Summary                              │
│                                         │
│  Source: Self-calculation + API         │
│                                         │
└─────────────────────────────────────────┘
```

---

## 3. User Stories

### 3.1 Core User Stories

```gherkin
Feature: Daily Horoscope
  As a user
  I want to see my daily horoscope
  So that I can plan my day

  Scenario: View daily horoscope
    Given I am on the home page
    When I select my zodiac sign
    Then I should see today's horoscope
    And I should see lucky color and number

Feature: Birth Chart
  As a user
  I want to know my Big Three
  So that I can understand myself better

  Scenario: Get Big Three
    Given I am logged in
    When I enter my birth date, time, and place
    Then I should see my Sun, Moon, and Rising signs
    And I should see a description for each

Feature: Compatibility
  As a user
  I want to check compatibility with someone
  So that I can understand our relationship

  Scenario: Check compatibility
    Given I am on the compatibility page
    When I enter two birth dates
    Then I should see the compatibility score
    And I should see a compatibility summary
```

### 3.2 Authentication Stories

```gherkin
Feature: Firebase Auth
  As a user
  I want to login with Email or Google
  So that I can save my profile

  Scenario: Login with Google
    Given I am on the login page
    When I click "Login with Google"
    Then I should be redirected to Google auth
    And I should be logged in after authorization

  Scenario: Login with Email
    Given I am on the login page
    When I enter my email and password
    And I click "Login"
    Then I should be logged in

  Scenario: Register with Email
    Given I am on the register page
    When I enter my email and password
    And I click "Register"
    Then I should receive a verification email
    And I should be able to login after verification

Feature: Save Profile
  As a logged-in user
  I want to save my birth data
  So that I don't have to enter it again

  Scenario: Save birth data
    Given I am logged in
    When I enter my birth data
    And I click "Save"
    Then my data should be saved to Firestore
    And I should see it pre-filled next time
```

---

## 4. MVP Pages

### 4.1 Page List

| Page | Route | Auth Required | Description |
|------|-------|---------------|-------------|
| Home | `/` | No | Landing + Daily Horoscope |
| Daily Horoscope | `/horoscope` | No | Daily horoscope by sign |
| Birth Chart | `/birth-chart` | No* | Big Three calculator |
| Compatibility | `/compatibility` | No | Love compatibility |
| Chinese Zodiac | `/chinese-zodiac` | No | Chinese zodiac lookup |
| Profile | `/profile` | Yes | User profile + settings |
| Login | `/login` | No | Login page |

*Can use without login, but login to save data

### 4.2 Page Wireframes

#### Home Page
```
┌─────────────────────────────────────────┐
│  🌙 ดวงดี              [TH|EN]  [Login] │
├─────────────────────────────────────────┤
│                                         │
│         ✨ ดวงวันนี้ของคุณ ✨            │
│                                         │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐  │
│  │♈ │ │♉ │ │♊ │ │♋ │ │♌ │ │♍ │  │
│  └───┘ └───┘ └───┘ └───┘ └───┘ └───┘  │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐  │
│  │♎ │ │♏ │ │♐ │ │♑ │ │♒ │ │♓ │  │
│  └───┘ └───┘ └───┘ └───┘ └───┘ └───┘  │
│                                         │
│  ─────────────────────────────────────  │
│                                         │
│  🔮 Features                            │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│  │  Birth  │ │ Chinese │ │  Love   │   │
│  │  Chart  │ │ Zodiac  │ │  Match  │   │
│  └─────────┘ └─────────┘ └─────────┘   │
│                                         │
│  ─────────────────────────────────────  │
│  │            [Ad Space]             │  │
│  ─────────────────────────────────────  │
│                                         │
└─────────────────────────────────────────┘
```

#### Daily Horoscope Page
```
┌─────────────────────────────────────────┐
│  ← Back                      [TH|EN]   │
├─────────────────────────────────────────┤
│                                         │
│              ♈ Aries                   │
│           March 21 - April 19           │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │     Today's Rating: ⭐⭐⭐⭐☆      │   │
│  └─────────────────────────────────┘   │
│                                         │
│  💕 Love                                │
│  ──────────────────────────────────    │
│  Venus brings positive energy to       │
│  your relationships today...           │
│                                         │
│  💼 Career                              │
│  ──────────────────────────────────    │
│  A good day for important meetings...  │
│                                         │
│  💰 Finance                             │
│  ──────────────────────────────────    │
│  Be careful with spending today...     │
│                                         │
│  🍀 Lucky                               │
│  ──────────────────────────────────    │
│  Color: 🟣 Purple                      │
│  Number: 7, 16                         │
│                                         │
│  ─────────────────────────────────────  │
│  │            [Ad Space]             │  │
│  ─────────────────────────────────────  │
│                                         │
│  [← Previous Day]    [Next Day →]      │
│                                         │
└─────────────────────────────────────────┘
```

#### Birth Chart Page
```
┌─────────────────────────────────────────┐
│  ← Back                      [TH|EN]   │
├─────────────────────────────────────────┤
│                                         │
│         🌟 Your Big Three 🌟            │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  📅 Birth Date                   │   │
│  │  [      Select Date       ]     │   │
│  │                                  │   │
│  │  🕐 Birth Time                   │   │
│  │  [      Select Time       ]     │   │
│  │                                  │   │
│  │  📍 Birth Place                  │   │
│  │  [      Search City       ]     │   │
│  │                                  │   │
│  │  [    Calculate Chart    ]      │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ─── Results ───────────────────────   │
│                                         │
│  ☉ Sun Sign: Pisces                    │
│     Your core personality...            │
│                                         │
│  ☽ Moon Sign: Cancer                   │
│     Your emotional nature...            │
│                                         │
│  ↑ Rising Sign: Libra                  │
│     How others see you...               │
│                                         │
│  [Save to Profile]  [Share]            │
│                                         │
└─────────────────────────────────────────┘
```

---

## 5. Technical MVP

### 5.1 Tech Stack (MVP)

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Firebase Firestore |
| Auth | Firebase Auth (Email + Google) |
| Storage | Firebase Storage |
| API | Prokerala (50/day free) + Aztro (free) |
| i18n | next-intl |
| Hosting | Vercel |
| Ads | Google AdSense |

### 5.2 Project Structure

```
/app
├── /[locale]
│   ├── layout.tsx
│   ├── page.tsx              # Home
│   ├── /horoscope
│   │   ├── page.tsx          # Sign selection
│   │   └── /[sign]
│   │       └── page.tsx      # Daily horoscope
│   ├── /birth-chart
│   │   └── page.tsx          # Birth chart calculator
│   ├── /compatibility
│   │   └── page.tsx          # Love compatibility
│   ├── /chinese-zodiac
│   │   └── page.tsx          # Chinese zodiac
│   ├── /profile
│   │   └── page.tsx          # User profile
│   ├── /login
│   │   └── page.tsx          # Login page
│   └── /register
│       └── page.tsx          # Register page
├── /api
│   ├── /horoscope
│   │   └── /[sign]
│   │       └── route.ts
│   ├── /birth-chart
│   │   └── route.ts
│   └── /compatibility
│       └── route.ts
/components
├── /ui                       # Basic UI components
├── /auth                    # Auth components
├── /horoscope               # Horoscope components
├── /birth-chart             # Birth chart components
└── /layout                  # Layout components
/lib
├── /firebase
│   ├── config.ts            # Firebase config
│   ├── auth.ts              # Auth functions
│   ├── firestore.ts         # Firestore functions
│   └── storage.ts           # Storage functions
├── /astrology
│   ├── providers/           # API providers
│   ├── calculations/        # Self calculations
│   └── types.ts
└── /utils
/messages
├── th.json
└── en.json
```

### 5.3 Database Schema (MVP) - Firestore

```typescript
// Firestore Collections Structure

// Collection: users/{uid}
interface User {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  provider: 'email' | 'google';
  locale: string;           // 'th' | 'en'
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Collection: users/{uid}/profile
interface Profile {
  birthDate: Timestamp;
  birthTime: string | null;  // "HH:mm" or null
  birthTimeKnown: boolean;
  birthCity: string | null;
  birthCountry: string | null;
  birthLat: number | null;
  birthLng: number | null;
  birthTimezone: string | null;
  sunSign: string | null;
  moonSign: string | null;
  risingSign: string | null;
  chineseAnimal: string | null;
  chineseElement: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Collection: horoscopeCache/{sign}_{date}_{locale}
interface HoroscopeCache {
  sign: string;
  date: string;            // "YYYY-MM-DD"
  locale: string;
  content: {
    overall: number;       // 1-5
    love: string;
    career: string;
    finance: string;
    health: string;
    luckyColor: string;
    luckyNumber: number[];
  };
  source: string;
  createdAt: Timestamp;
  expiresAt: Timestamp;
}

// Collection: readings/{readingId}
interface Reading {
  userId: string | null;   // null for anonymous
  readingType: string;     // 'daily_horoscope' | 'birth_chart' | 'compatibility'
  inputData: object;
  result: object;
  isSaved: boolean;
  locale: string;
  createdAt: Timestamp;
}
```

### 5.4 API Endpoints (MVP)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/horoscope/[sign]` | Get daily horoscope |
| POST | `/api/birth-chart` | Calculate birth chart |
| POST | `/api/compatibility` | Check compatibility |
| GET | `/api/chinese-zodiac/[year]` | Get Chinese zodiac |
| GET | `/api/profile` | Get user profile |
| PUT | `/api/profile` | Update user profile |

---

## 6. MVP Timeline

### 6.1 Week 1: Foundation

| Day | Tasks |
|-----|-------|
| 1-2 | Project setup, Tailwind config, Pastel theme |
| 3-4 | i18n setup (next-intl), basic layout |
| 5-6 | Firebase setup (Auth + Firestore + Storage) |
| 7 | Basic components (buttons, cards, inputs) |

### 6.2 Week 2: Core Features

| Day | Tasks |
|-----|-------|
| 1-2 | Daily Horoscope (Aztro API) |
| 3-4 | Birth Chart - Big Three (Prokerala API) |
| 5-6 | Chinese Zodiac (self-calculation) |
| 7 | Lucky color/number integration |

### 6.3 Week 3: Features + Polish

| Day | Tasks |
|-----|-------|
| 1-2 | Compatibility feature |
| 3-4 | User profile + save birth data |
| 5-6 | Translation (TH/EN) |
| 7 | Google AdSense integration |

### 6.4 Week 4: Testing + Launch

| Day | Tasks |
|-----|-------|
| 1-2 | Testing all features |
| 3-4 | Bug fixes, polish |
| 5-6 | Performance optimization |
| 7 | Deploy to production |

---

## 7. Success Criteria

### 7.1 MVP Launch Criteria

- [ ] All P0 features working
- [ ] No critical bugs
- [ ] Page load < 3 seconds
- [ ] Mobile responsive
- [ ] TH/EN languages working
- [ ] Firebase Auth working (Email + Google)
- [ ] AdSense approved

### 7.2 MVP Success Metrics (30 days post-launch)

| Metric | Target |
|--------|--------|
| Users | 1,000+ |
| DAU | 100+ |
| Session Duration | > 2 min |
| Bounce Rate | < 60% |
| Ad Revenue | > ฿500 |

---

## 8. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| API rate limit hit | High | Cache aggressively, use free tier wisely |
| LINE login issues | Medium | Have email login backup |
| Low traffic | High | SEO, social sharing, LINE OA |
| AdSense rejection | Low | Follow guidelines strictly |

---

## 9. Post-MVP Roadmap

### Immediate (Month 2)
- Payment integration
- Full birth chart
- Push notifications

### Short-term (Month 3-4)
- LINE LIFF
- Transit calendar
- Subscription plans

### Medium-term (Month 5-6)
- Chinese/Japanese languages
- Solar Return
- Tarot reading

### Long-term (Month 7+)
- AI chatbot
- Self-hosted calculations
- Community features

---

## Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-12-24 | Initial MVP spec |
