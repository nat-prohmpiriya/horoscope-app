'use client';

import Link from 'next/link';
import { Header } from '@/components/layout/Header';

// Zodiac signs data
const zodiacSigns = [
  { id: 'aries', name: 'ราศีเมษ', emoji: '♈', dates: '21 มี.ค. - 19 เม.ย.', element: 'fire' },
  { id: 'taurus', name: 'ราศีพฤษภ', emoji: '♉', dates: '20 เม.ย. - 20 พ.ค.', element: 'earth' },
  { id: 'gemini', name: 'ราศีเมถุน', emoji: '♊', dates: '21 พ.ค. - 20 มิ.ย.', element: 'air' },
  { id: 'cancer', name: 'ราศีกรกฎ', emoji: '♋', dates: '21 มิ.ย. - 22 ก.ค.', element: 'water' },
  { id: 'leo', name: 'ราศีสิงห์', emoji: '♌', dates: '23 ก.ค. - 22 ส.ค.', element: 'fire' },
  { id: 'virgo', name: 'ราศีกันย์', emoji: '♍', dates: '23 ส.ค. - 22 ก.ย.', element: 'earth' },
  { id: 'libra', name: 'ราศีตุลย์', emoji: '♎', dates: '23 ก.ย. - 22 ต.ค.', element: 'air' },
  { id: 'scorpio', name: 'ราศีพิจิก', emoji: '♏', dates: '23 ต.ค. - 21 พ.ย.', element: 'water' },
  { id: 'sagittarius', name: 'ราศีธนู', emoji: '♐', dates: '22 พ.ย. - 21 ธ.ค.', element: 'fire' },
  { id: 'capricorn', name: 'ราศีมังกร', emoji: '♑', dates: '22 ธ.ค. - 19 ม.ค.', element: 'earth' },
  { id: 'aquarius', name: 'ราศีกุมภ์', emoji: '♒', dates: '20 ม.ค. - 18 ก.พ.', element: 'air' },
  { id: 'pisces', name: 'ราศีมีน', emoji: '♓', dates: '19 ก.พ. - 20 มี.ค.', element: 'water' },
];

const elementColors: Record<string, string> = {
  fire: 'bg-fire',
  earth: 'bg-earth',
  air: 'bg-air',
  water: 'bg-water',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            ดูดวงออนไลน์
          </h1>
          <p className="text-lg text-text-secondary mb-8">
            ค้นพบเส้นทางชีวิตของคุณผ่านดวงดาว ดวงรายวัน ดวงชะตา และเช็คความเข้ากัน
          </p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="pb-12 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/horoscope" className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-left block">
            <div className="text-3xl mb-3">🌟</div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">ดวงรายวัน</h3>
            <p className="text-sm text-text-secondary">ดูดวงประจำวันตามราศีของคุณ</p>
          </Link>
          <Link href="/birth-chart" className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-left block">
            <div className="text-3xl mb-3">🔮</div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">ดวงชะตา</h3>
            <p className="text-sm text-text-secondary">วิเคราะห์ดวงชะตาจากวันเกิด</p>
          </Link>
          <Link href="/compatibility" className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-left block">
            <div className="text-3xl mb-3">💕</div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">เช็คความเข้ากัน</h3>
            <p className="text-sm text-text-secondary">ดูความเข้ากันระหว่างคู่รัก</p>
          </Link>
        </div>
      </section>

      {/* Zodiac Grid */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-text-primary text-center mb-8">
            เลือกราศีของคุณ
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {zodiacSigns.map((sign) => (
              <button
                key={sign.id}
                className={`p-4 rounded-2xl ${elementColors[sign.element]} hover:scale-105 transition-transform text-center`}
              >
                <div className="text-3xl mb-2">{sign.emoji}</div>
                <div className="text-sm font-medium text-text-primary">{sign.name}</div>
                <div className="text-xs text-text-secondary mt-1">{sign.dates}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="pb-16 px-4 bg-bg-secondary py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-text-primary text-center mb-8">
            ระบบโหราศาสตร์ครบวงจร
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-2xl">
              <h3 className="text-lg font-semibold text-text-primary mb-2">🌍 Western Astrology</h3>
              <p className="text-sm text-text-secondary">
                Birth Chart, Transit, Synastry และ Solar Return ตามระบบตะวันตก
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl">
              <h3 className="text-lg font-semibold text-text-primary mb-2">🇹🇭 โหราศาสตร์ไทย</h3>
              <p className="text-sm text-text-secondary">
                ผูกดวง ลัคนา ราศีจักร และการพยากรณ์แบบไทย
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl">
              <h3 className="text-lg font-semibold text-text-primary mb-2">🐲 Chinese Zodiac</h3>
              <p className="text-sm text-text-secondary">
                12 นักษัตร ธาตุทั้ง 5 และการทำนายตามปีเกิด
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl">
              <h3 className="text-lg font-semibold text-text-primary mb-2">🔢 Numerology</h3>
              <p className="text-sm text-text-secondary">
                เลขศาสตร์ วิเคราะห์เลขนำโชค และความหมายของตัวเลข
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-sm text-text-secondary">
        <p>© 2024 ดวงดี - ดูดวงออนไลน์</p>
      </footer>
    </div>
  );
}
