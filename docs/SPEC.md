# Product Specification: ดวงดี (DuangDee)

> Version: 2.0.0
> Last Updated: 2024-12-24
> Status: Draft

## Executive Summary

**DuangDee** เป็นแพลตฟอร์มดูดวงออนไลน์แบบครบวงจร รองรับทั้ง Western Astrology, Thai/Vedic Astrology และ Chinese Zodiac พร้อมรองรับ 4 ภาษา (ไทย, English, 中文, 日本語) ผ่าน Web และ LINE

### Key Highlights
- 🌍 **Multi-System**: Western + Thai + Chinese Astrology
- 🌐 **Multi-Language**: TH / EN / ZH / JA
- 📱 **Multi-Platform**: Web + LINE LIFF
- 🎨 **Design**: Pastel & Minimal UI
- 💰 **Monetization**: Ads + One-time + Subscription

---

## 1. Product Overview

### 1.1 Product Name
**ดวงดี (DuangDee)** - แอปดูดวงออนไลน์สำหรับคนไทย

### 1.2 Tagline
"ดูดวงง่ายๆ ทุกที่ ทุกเวลา ผ่าน LINE"

### 1.3 Product Type
- Web Application (Next.js)
- LINE LIFF Application
- LINE Official Account (Chatbot)

---

## 2. Vision & Mission

### 2.1 Vision
เป็นแพลตฟอร์มดูดวงอันดับ 1 ของไทย ที่คนไทยนึกถึงเป็นอันดับแรก

### 2.2 Mission
- ทำให้การดูดวงเข้าถึงง่าย ราคาถูก และสะดวก
- นำเสนอข้อมูลดวงชะตาที่ถูกต้องตามหลักโหราศาสตร์
- สร้างประสบการณ์ที่สนุกและมีคุณค่าให้ผู้ใช้

---

## 3. Problem Statement

### 3.1 Pain Points ของผู้ใช้

| ปัญหา | รายละเอียด |
|-------|-----------|
| **เข้าถึงยาก** | ต้องเดินทางไปหาหมอดู รอคิวนาน |
| **ราคาแพง** | ดูดวงครั้งละ 500-2,000 บาท |
| **ไม่สะดวก** | ต้องนัดเวลา ไม่ยืดหยุ่น |
| **ไม่รู้จะเชื่อใคร** | หมอดูเยอะ คุณภาพไม่แน่นอน |
| **ข้อมูลกระจัดกระจาย** | ต้องหาหลายที่ (ดวงรายวัน, ฤกษ์, เลขมงคล) |

### 3.2 Market Opportunity
- คนไทย 70%+ เชื่อเรื่องดวง/โชคลาง
- ตลาดดูดวงออนไลน์โตต่อเนื่อง
- LINE มีผู้ใช้ในไทย 50+ ล้านคน
- ยังไม่มี "Super App" ด้านดูดวงที่ครบวงจร

---

## 4. Solution

### 4.1 Core Value Proposition

```
┌─────────────────────────────────────────────────────────┐
│                      ดวงดี (DuangDee)                    │
├─────────────────────────────────────────────────────────┤
│  ✓ ดูดวงได้ทุกที่ ทุกเวลา ผ่าน LINE                       │
│  ✓ ฟรี + จ่ายตามใช้ (ไม่ต้องจ่ายแพงทีเดียว)               │
│  ✓ ครบจบในที่เดียว (ดวง, ฤกษ์, เลข, ความรัก)              │
│  ✓ ข้อมูลถูกต้องตามหลักโหราศาสตร์ไทย                     │
└─────────────────────────────────────────────────────────┘
```

### 4.2 Key Differentiators
1. **LINE-First** - ใช้งานผ่าน LINE ไม่ต้องโหลดแอปใหม่
2. **Personalized** - ดวงเฉพาะตัวจากวันเกิด/เวลาเกิด
3. **All-in-One** - รวมทุกอย่าง (ราศี, นักษัตร, เลข, ฤกษ์)
4. **AI-Powered** - วิเคราะห์ด้วย AI ให้คำแนะนำเฉพาะบุคคล
5. **Social Features** - เช็คความเข้ากัน แชร์ได้

---

## 5. Target Users

### 5.1 Primary Persona

**คุณแก้ม - พนักงานออฟฟิศ**
| Attribute | Detail |
|-----------|--------|
| อายุ | 25-35 ปี |
| อาชีพ | พนักงานบริษัท |
| รายได้ | 20,000-50,000 บาท/เดือน |
| พฤติกรรม | ใช้ LINE ทุกวัน, ดูดวงรายวันตอนเช้า |
| Pain Point | อยากรู้ดวงแต่ไม่มีเวลาไปหาหมอดู |
| Goal | รู้ดวงเพื่อวางแผนชีวิต, หาความมั่นใจ |

### 5.2 Secondary Personas

**คุณต้น - นักศึกษา**
- อายุ 18-24 ปี
- งบจำกัด ต้องการของฟรี
- สนใจเรื่องความรัก, การเรียน

**คุณนิด - แม่บ้าน**
- อายุ 35-50 ปี
- ดูดวงให้ครอบครัว
- สนใจฤกษ์มงคล, เลขมงคล

**คุณบอส - เจ้าของธุรกิจ**
- อายุ 30-50 ปี
- ยอมจ่ายเพื่อข้อมูลที่ดี
- สนใจฤกษ์เปิดร้าน, ทิศมงคล

### 5.3 User Demographics
- **เพศ**: หญิง 65% / ชาย 35%
- **อายุ**: 18-45 ปี (หลัก), 45+ ปี (รอง)
- **ที่อยู่**: ทั่วประเทศ (เน้น กทม. และหัวเมือง)
- **Device**: Mobile 85% / Desktop 15%

---

## 6. Core Features

### 6.1 Feature Priority Matrix

| Feature | Priority | Revenue | Effort |
|---------|----------|---------|--------|
| ดวงรายวัน (ราศี) | P0 | Low | Low |
| สีมงคลประจำวัน | P0 | Low | Low |
| เช็คความเข้ากัน (คู่รัก) | P0 | Medium | Medium |
| ดวงรายปี | P1 | High | Medium |
| วิเคราะห์เลขมงคล | P1 | High | Medium |
| ฤกษ์มงคล | P1 | High | Medium |
| ไพ่ทาโรต์ | P2 | Medium | Medium |
| ผูกดวงแบบไทย | P2 | High | High |
| ปรึกษาหมอดู AI | P2 | High | High |

### 6.2 Feature Details

#### 6.2.1 ดวงรายวัน (Daily Horoscope) - FREE
```
Input:  วันเกิด (หรือราศี)
Output:
  - ดวงโดยรวมวันนี้ (1-5 ดาว)
  - ด้านการงาน
  - ด้านการเงิน
  - ด้านความรัก
  - ด้านสุขภาพ
  - สีมงคล / เลขมงคล
  - คำแนะนำวันนี้
```

#### 6.2.2 สีมงคลประจำวัน - FREE
```
Input:  วันเกิด
Output:
  - สีมงคลวันนี้
  - สีควรหลีกเลี่ยง
  - ทิศมงคล
```

#### 6.2.3 เช็คความเข้ากัน (Love Match) - FREE/PAID
```
Input:  วันเกิดทั้ง 2 คน
Output (Free):
  - คะแนนความเข้ากัน (%)
  - สรุปสั้นๆ
Output (Paid):
  - วิเคราะห์ละเอียดทุกด้าน
  - จุดแข็ง / จุดอ่อนของคู่
  - คำแนะนำสำหรับคู่
```

#### 6.2.4 ดวงรายปี - PAID
```
Input:  วันเกิด + เวลาเกิด (optional)
Output:
  - ภาพรวมดวงปีนี้
  - ช่วงเวลาดี / ควรระวัง
  - การงาน ตลอดปี
  - การเงิน ตลอดปี
  - ความรัก ตลอดปี
  - สุขภาพ ตลอดปี
  - คำแนะนำสำหรับปีนี้
```

#### 6.2.5 วิเคราะห์เลขมงคล - PAID
```
Input:  เบอร์โทร / ทะเบียนรถ / เลขบ้าน
Output:
  - ความหมายของเลข
  - พลังงานของเลข (ดี/กลาง/ไม่ดี)
  - ความเหมาะสมกับตัวผู้ใช้
  - คำแนะนำ
```

#### 6.2.6 ฤกษ์มงคล - PAID
```
Input:  ประเภทงาน + ช่วงเวลาที่ต้องการ
ประเภท:
  - ออกรถใหม่
  - แต่งงาน
  - เปิดกิจการ
  - ขึ้นบ้านใหม่
  - เริ่มงานใหม่
Output:
  - วันฤกษ์ดี 3-5 วัน
  - เวลามงคล
  - สิ่งที่ควรทำ / ควรเลี่ยง
```

### 6.3 Western Astrology Features (NEW)

#### 6.3.1 Birth Chart / Natal Chart - FREE/PAID
```
Input:  วันเกิด + เวลาเกิด + สถานที่เกิด
Output (Free):
  - Big Three: Sun Sign, Moon Sign, Rising Sign
  - Planet positions overview
Output (Paid):
  - Full chart wheel visualization
  - All 10 planets in signs & houses
  - Aspects between planets
  - Detailed interpretation
```

#### 6.3.2 Daily Transit - FREE
```
Input:  User's birth chart
Output:
  - Current planet positions
  - How transits affect your chart today
  - Key aspects forming
  - Daily guidance based on transits
```

#### 6.3.3 Synastry (Relationship Compatibility) - PAID
```
Input:  Birth data of 2 people
Output:
  - Compatibility score by category
  - Aspect analysis between charts
  - Strengths & challenges
  - Relationship advice
```

#### 6.3.4 Solar Return (Birthday Chart) - PAID
```
Input:  Birth data + Year to analyze
Output:
  - Theme of the year
  - Key opportunities & challenges
  - Month-by-month overview
  - Important dates to watch
```

#### 6.3.5 Transit Calendar - PREMIUM
```
Input:  User's birth chart
Output:
  - Calendar view of major transits
  - Alert for significant planetary movements
  - Best dates for activities
  - Long-term forecast (3-12 months)
```

### 6.4 Chinese Astrology Features

#### 6.4.1 Chinese Zodiac Profile - FREE
```
Input:  Birth year
Output:
  - Animal sign (12 นักษัตร)
  - Element (5 ธาตุ)
  - Personality traits
  - Compatible/incompatible signs
```

#### 6.4.2 BaZi (Four Pillars) - PAID
```
Input:  วันเกิด + เวลาเกิด
Output:
  - Year, Month, Day, Hour pillars
  - Element balance analysis
  - Luck cycles
  - Career & relationship insights
```

### 6.5 Additional Features

#### 6.5.1 Numerology - FREE/PAID
```
Input:  วันเกิด / ชื่อ / เบอร์โทร
Output (Free):
  - Life Path Number
  - Basic meaning
Output (Paid):
  - Full numerology profile
  - Name analysis
  - Lucky numbers
```

#### 6.5.2 Tarot Reading - FREE/PAID
```
Input:  Question (optional)
Output (Free):
  - Single card reading
  - Basic interpretation
Output (Paid):
  - 3-card spread
  - Celtic cross spread
  - Detailed interpretation
```

---

## 7. User Journey

### 7.1 First-Time User Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  เจอ LINE OA  │────▶│  Add Friend  │────▶│   Welcome    │
│   (Ads/Share) │     │              │     │   Message    │
└──────────────┘     └──────────────┘     └──────────────┘
                                                  │
                                                  ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  ดูดวงรายวัน  │◀────│   กรอกวันเกิด │◀────│   เปิด LIFF  │
│    (Free)    │     │              │     │              │
└──────────────┘     └──────────────┘     └──────────────┘
                                                  │
                                                  ▼
                                          ┌──────────────┐
                                          │  สร้าง Account│
                                          │  (LINE Login)│
                                          └──────────────┘
```

### 7.2 Daily Active User Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Push ดวงเช้า  │────▶│   เปิดอ่าน   │────▶│  แชร์/บันทึก  │
│  (8:00 AM)   │     │              │     │              │
└──────────────┘     └──────────────┘     └──────────────┘
```

### 7.3 Purchase Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  เลือก Feature│────▶│  เห็น Preview │────▶│   กดซื้อ     │
│   (ดวงปี)     │     │   + ราคา     │     │              │
└──────────────┘     └──────────────┘     └──────────────┘
                                                  │
                                                  ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   ดูผลลัพธ์   │◀────│  ชำระเงิน    │◀────│  เลือกวิธีจ่าย│
│              │     │   สำเร็จ      │     │ (LINE Pay)   │
└──────────────┘     └──────────────┘     └──────────────┘
```

---

## 8. Technical Architecture

### 8.1 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14+ (App Router), TypeScript, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Firebase Firestore |
| Auth | Firebase Auth (Email + Google) |
| Storage | Firebase Storage |
| Payment | Omise (Credit Card) / PromptPay |
| Hosting | Vercel |
| Analytics | Google Analytics, Firebase Analytics |
| Ads | Google AdSense |
| i18n | next-intl (TH/EN/ZH/JA) |
| Astrology API | Prokerala (Primary), Aztro (Backup) |
| Astrology Lib | Swiss Ephemeris (Future self-host) |

### 8.2 API Strategy (Hybrid Approach)

```
┌─────────────────────────────────────────────────────────────┐
│                    HYBRID API STRATEGY                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Phase 1: API First (Month 1-4)                            │
│   ├── Prokerala API (Primary)                               │
│   │   └── Birth Chart, Planets, Houses, Transit             │
│   │   └── Free: 50 req/day | Paid: $10/mo = 5K req          │
│   ├── Aztro API (Backup - Free)                             │
│   │   └── Daily Horoscope                                   │
│   └── Self-calculation                                      │
│       └── Chinese Zodiac, Numerology, Tarot                 │
│                                                             │
│   Phase 2: Hybrid (Month 5-8)                               │
│   ├── Start building local calculation                      │
│   ├── Use Swiss Ephemeris (WASM)                            │
│   └── Reduce API dependency                                 │
│                                                             │
│   Phase 3: Self-Hosted (Month 9+)                           │
│   ├── Full local calculation                                │
│   ├── API cost = ฿0                                         │
│   └── Keep API as backup only                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### API Provider Details

| Provider | Features | Free Tier | Paid | Accuracy |
|----------|----------|-----------|------|----------|
| **Prokerala** | Western + Vedic + Chinese | 50/day | $10/5K | 99.1% |
| **Aztro** | Daily Horoscope only | Unlimited | - | 95%+ |
| **Swiss Ephemeris** | Full calculation | Free (lib) | - | 99.9% |

#### API Wrapper Architecture

```typescript
// Abstraction layer for easy provider switching
interface AstrologyProvider {
  getBirthChart(date: Date, time: string, location: Location): Promise<BirthChart>;
  getDailyHoroscope(sign: ZodiacSign): Promise<DailyHoroscope>;
  getTransit(birthChart: BirthChart, date: Date): Promise<Transit>;
  getSynastry(chart1: BirthChart, chart2: BirthChart): Promise<Synastry>;
}

// Current: API Provider
class ProkeralaProvider implements AstrologyProvider { }

// Future: Local Provider
class SwissEphemerisProvider implements AstrologyProvider { }
```

### 8.3 Multi-Language Support

#### Supported Languages

| Code | Language | Market | Priority |
|------|----------|--------|----------|
| `th` | ไทย | Thailand | P0 (Primary) |
| `en` | English | Global | P0 |
| `zh` | 中文 | China, Taiwan, Singapore | P1 |
| `ja` | 日本語 | Japan | P1 |

#### i18n Structure

```
/messages
├── th.json     # Thai (default)
├── en.json     # English
├── zh.json     # Chinese Simplified
└── ja.json     # Japanese

Content to translate:
├── UI strings (~300 keys)
├── Zodiac descriptions (12 signs × 4 languages)
├── Planet meanings (10 planets × 4 languages)
├── House meanings (12 houses × 4 languages)
├── Aspect interpretations (~50 × 4 languages)
└── Daily horoscope (generated or pre-written)
```

#### Translation Strategy

| Content Type | Strategy |
|--------------|----------|
| UI strings | Manual translation |
| Zodiac/Planet | Manual + AI assist |
| Interpretations | AI generation + Human review |
| Daily horoscope | AI generation |

### 8.4 UI Design Direction

#### Design Principles

```
┌─────────────────────────────────────────────────────────────┐
│                    DESIGN DIRECTION                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Style:      Minimal & Clean                               │
│   Palette:    Pastel colors                                 │
│   Typography: Modern, readable                              │
│   Mood:       Calm, mystical, trustworthy                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Color Palette (Pastel)

```css
:root {
  /* Primary Colors */
  --primary:        #E8D5F2;  /* Soft Lavender */
  --secondary:      #F5E6D3;  /* Warm Cream */
  --accent:         #D4E8E5;  /* Mint Green */

  /* Text Colors */
  --text-primary:   #4A4A4A;  /* Soft Black */
  --text-secondary: #7A7A7A;  /* Gray */

  /* Background */
  --bg-primary:     #FBF9FC;  /* Off White */
  --bg-secondary:   #F5F3F7;  /* Light Lavender */

  /* Element Colors (Zodiac) */
  --fire:           #FFCAD4;  /* Soft Coral */
  --earth:          #D4E8C7;  /* Sage Green */
  --air:            #C9E4F6;  /* Baby Blue */
  --water:          #E0D4F7;  /* Soft Purple */

  /* Status Colors */
  --success:        #C8E6C9;  /* Soft Green */
  --warning:        #FFF9C4;  /* Soft Yellow */
  --error:          #FFCDD2;  /* Soft Red */
}
```

#### UI Components Style

```
┌─────────────────────────────────────────┐
│  Cards: Rounded corners (16px)          │
│  Shadows: Soft, minimal                 │
│  Buttons: Rounded, pastel colors        │
│  Icons: Line style, simple              │
│  Charts: Minimal, clean lines           │
│  Animations: Subtle, smooth             │
└─────────────────────────────────────────┘
```

### 8.5 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENTS                              │
├──────────────────┬──────────────────┬───────────────────────┤
│   LINE LIFF App  │    Web Browser   │   LINE Chat (Bot)     │
└────────┬─────────┴────────┬─────────┴───────────┬───────────┘
         │                  │                     │
         ▼                  ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│                      NEXT.JS APP (Vercel)                   │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Pages     │  │  API Routes │  │  LINE Webhook       │  │
│  │  (Frontend) │  │  (Backend)  │  │  Handler            │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
         │                  │                     │
         ▼                  ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                       │
├───────────────┬───────────────┬───────────────┬─────────────┤
│   Firebase    │  Prokerala   │    Omise      │  OpenAI     │
│ (Auth/DB/Store)│  (Astrology) │   (Payment)   │  (AI)       │
└───────────────┴───────────────┴───────────────┴─────────────┘
```

### 8.3 Database Schema (High-Level)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    users     │────▶│   profiles   │────▶│   readings   │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id           │     │ user_id (FK) │     │ user_id (FK) │
│ line_id      │     │ birthdate    │     │ type         │
│ email        │     │ birth_time   │     │ result       │
│ created_at   │     │ zodiac_sign  │     │ created_at   │
└──────────────┘     │ chinese_sign │     └──────────────┘
                     └──────────────┘
                            │
                            ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   payments   │     │ subscriptions│     │   purchases  │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id           │     │ user_id (FK) │     │ user_id (FK) │
│ user_id (FK) │     │ plan_type    │     │ product_type │
│ amount       │     │ status       │     │ price        │
│ method       │     │ expires_at   │     │ created_at   │
│ status       │     └──────────────┘     └──────────────┘
└──────────────┘
```

---

## 9. Monetization Strategy

### 9.1 Revenue Streams

```
                    ┌─────────────────┐
                    │   Total Revenue │
                    └────────┬────────┘
           ┌─────────────────┼─────────────────┐
           ▼                 ▼                 ▼
    ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
    │    Ads      │   │  One-Time   │   │Subscription │
    │   (30%)     │   │   (40%)     │   │   (30%)     │
    └─────────────┘   └─────────────┘   └─────────────┘
```

### 9.2 Pricing Structure

#### Free Tier
- ดวงรายวัน (มีโฆษณา)
- สีมงคลประจำวัน
- เช็คความเข้ากัน (เบื้องต้น)

#### One-Time Purchase
| Product | Price |
|---------|-------|
| ดวงรายปีละเอียด | ฿99 |
| วิเคราะห์เบอร์มงคล | ฿29 |
| ฤกษ์มงคล (1 เรื่อง) | ฿49 |
| วิเคราะห์คู่ครองละเอียด | ฿59 |
| ผูกดวงแบบไทย | ฿199 |

#### Subscription Plans
| Plan | Price | Features |
|------|-------|----------|
| **Basic** | ฿59/เดือน | ไม่มีโฆษณา, ดวงรายวันละเอียด |
| **Premium** | ฿149/เดือน | Basic + ฤกษ์ไม่จำกัด, ดวงรายเดือน |
| **VIP** | ฿299/เดือน | Premium + ปรึกษา AI ไม่จำกัด, ผูกดวงรายปี |

---

## 10. Success Metrics (KPIs)

### 10.1 User Metrics
| Metric | Target (6 months) | Target (1 year) |
|--------|-------------------|-----------------|
| Total Users | 50,000 | 200,000 |
| MAU | 20,000 | 80,000 |
| DAU | 5,000 | 20,000 |
| DAU/MAU Ratio | 25% | 25% |

### 10.2 Engagement Metrics
| Metric | Target |
|--------|--------|
| Session Duration | > 3 min |
| Sessions per User/Day | > 1.5 |
| Push Open Rate | > 15% |
| Feature Usage Rate | > 40% |

### 10.3 Revenue Metrics
| Metric | Target (6 months) | Target (1 year) |
|--------|-------------------|-----------------|
| Monthly Revenue | ฿50,000 | ฿300,000 |
| Paid Conversion Rate | 3% | 5% |
| ARPU | ฿10 | ฿20 |
| Subscriber % | 1% | 3% |

### 10.4 Technical Metrics
| Metric | Target |
|--------|--------|
| Page Load Time | < 2s |
| API Response Time | < 500ms |
| Uptime | > 99.5% |
| Error Rate | < 1% |

---

## 11. Competitive Analysis

### 11.1 Competitors

| Competitor | Strengths | Weaknesses |
|------------|-----------|------------|
| **Horoworld** | หมอดูเยอะ, ชื่อเสียง | UI เก่า, ไม่มี LINE |
| **Sanook ดูดวง** | Traffic สูง, ฟรี | ไม่ personalize, มี ads เยอะ |
| **หมอช้าง** | ชื่อเสียง, เชื่อถือ | เน้น content, ไม่ interactive |
| **แอปดูดวงทั่วไป** | หลากหลาย | กระจัดกระจาย, คุณภาพไม่แน่นอน |

### 11.2 Our Competitive Advantage
1. **LINE Integration** - ไม่ต้องโหลดแอปเพิ่ม
2. **All-in-One** - ครบทุกอย่างในที่เดียว
3. **Modern UX** - UI สวย ใช้ง่าย
4. **Personalization** - ดวงเฉพาะตัวจริงๆ
5. **AI-Powered** - คำแนะนำที่ฉลาด

---

## 12. Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| LINE API เปลี่ยน | High | Low | แยก business logic, ทำ Web รองรับ |
| คู่แข่งทำตาม | Medium | Medium | เน้น UX และ community |
| User ไม่ยอมจ่าย | High | Medium | ทำ free tier ดีพอ, ราคาถูก |
| ข้อมูลดวงไม่แม่น | Medium | Low | ใช้แหล่งข้อมูลน่าเชื่อถือ, มี disclaimer |
| ปัญหา legal (gambling) | High | Low | หลีกเลี่ยงเลขเด็ด/หวย, มี disclaimer |

---

## 13. Roadmap Overview

### Phase 1: MVP (Month 1-2)
- [ ] ดวงรายวัน 12 ราศี
- [ ] LINE Login + Profile
- [ ] สีมงคลประจำวัน
- [ ] เช็คความเข้ากัน (Basic)
- [ ] Google AdSense

### Phase 2: Monetization (Month 3-4)
- [ ] ดวงรายปี (Paid)
- [ ] วิเคราะห์เลขมงคล (Paid)
- [ ] Payment integration
- [ ] Subscription system

### Phase 3: Growth (Month 5-6)
- [ ] ฤกษ์มงคล
- [ ] ไพ่ทาโรต์
- [ ] Push notifications
- [ ] Referral program

### Phase 4: Advanced (Month 7+)
- [ ] AI หมอดู chatbot
- [ ] ผูกดวงแบบไทยละเอียด
- [ ] Community features
- [ ] Premium content

---

## 14. Appendix

### 14.1 Glossary
| Term | Definition |
|------|------------|
| ราศี | Zodiac sign based on birth month |
| นักษัตร | Chinese zodiac based on birth year |
| ลัคนา | Ascendant sign in Thai astrology |
| ฤกษ์ | Auspicious timing |
| LIFF | LINE Front-end Framework |

### 14.2 References
- LINE LIFF Documentation
- Thai Astrology Principles
- Next.js Documentation
- Supabase Documentation

---

## Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2024-12-24 | - | Initial draft |
