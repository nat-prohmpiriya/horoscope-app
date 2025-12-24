'use client';

import { BirthChart, LifeReading, ZODIAC_SIGNS, PLANETS, HOUSES } from '@/lib/astrology/types';

interface BirthChartResultProps {
  birthChart: BirthChart;
  lifeReading: LifeReading;
}

export function BirthChartResult({ birthChart, lifeReading }: BirthChartResultProps) {
  return (
    <div className="space-y-8">
      {/* Big Three Section */}
      <BigThreeSection
        sunSign={birthChart.sunSign}
        moonSign={birthChart.moonSign}
        risingSign={birthChart.risingSign}
      />

      {/* Core Identity */}
      <CoreIdentitySection lifeReading={lifeReading} />

      {/* Planet Positions */}
      <PlanetPositionsSection planets={birthChart.planets} />

      {/* Houses */}
      <HousesSection houses={birthChart.houses} />

      {/* Life Areas */}
      <LifeAreasSection lifeReading={lifeReading} />

      {/* Lucky Factors */}
      <LuckyFactorsSection luckyFactors={lifeReading.luckyFactors} />
    </div>
  );
}

// Big Three Component
function BigThreeSection({ sunSign, moonSign, risingSign }: { sunSign: string; moonSign: string; risingSign: string }) {
  const bigThree = [
    { label: 'ดวงอาทิตย์', labelEn: 'Sun Sign', sign: sunSign, symbol: '☉', color: 'bg-fire', description: 'ตัวตนและบุคลิกภาพหลัก' },
    { label: 'ดวงจันทร์', labelEn: 'Moon Sign', sign: moonSign, symbol: '☽', color: 'bg-water', description: 'อารมณ์และความรู้สึกภายใน' },
    { label: 'ลัคนา', labelEn: 'Rising Sign', sign: risingSign, symbol: '↑', color: 'bg-air', description: 'ภาพลักษณ์และความประทับใจแรก' },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">
        Big Three ของคุณ
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {bigThree.map((item) => {
          const signInfo = ZODIAC_SIGNS[item.sign as keyof typeof ZODIAC_SIGNS];
          return (
            <div
              key={item.label}
              className={`p-6 rounded-2xl ${item.color} text-center`}
            >
              <div className="text-4xl mb-2">{item.symbol}</div>
              <div className="text-sm text-text-secondary mb-1">{item.label}</div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {signInfo?.nameTh || item.sign}
              </div>
              <div className="text-3xl mb-2">{signInfo?.symbol}</div>
              <div className="text-xs text-text-secondary">{item.description}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Core Identity Component
function CoreIdentitySection({ lifeReading }: { lifeReading: LifeReading }) {
  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-text-primary mb-4">
        ตัวตนของคุณ
      </h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-text-primary mb-2">บุคลิกภาพหลัก (Sun)</h3>
          <p className="text-text-secondary">{lifeReading.personality}</p>
        </div>
        <div>
          <h3 className="font-semibold text-text-primary mb-2">ธรรมชาติทางอารมณ์ (Moon)</h3>
          <p className="text-text-secondary">{lifeReading.emotionalNature}</p>
        </div>
        <div>
          <h3 className="font-semibold text-text-primary mb-2">ภาพลักษณ์ต่อคนอื่น (Rising)</h3>
          <p className="text-text-secondary">{lifeReading.publicImage}</p>
        </div>
      </div>
    </section>
  );
}

// Planet Positions Component
function PlanetPositionsSection({ planets }: { planets: BirthChart['planets'] }) {
  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-text-primary mb-4">
        ตำแหน่งดาวทั้งหมด
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {planets.map((planet) => {
          const planetInfo = PLANETS[planet.planet];
          const signInfo = ZODIAC_SIGNS[planet.sign];
          return (
            <div
              key={planet.planet}
              className="p-3 bg-bg-secondary rounded-xl"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{planetInfo?.symbol}</span>
                <span className="font-medium text-text-primary text-sm">
                  {planetInfo?.nameTh}
                </span>
                {planet.isRetrograde && (
                  <span className="text-xs text-red-500">℞</span>
                )}
              </div>
              <div className="flex items-center gap-1 text-sm text-text-secondary">
                <span>{signInfo?.symbol}</span>
                <span>{signInfo?.nameTh}</span>
                <span className="text-xs">
                  {planet.degree}°{planet.minute}'
                </span>
              </div>
              <div className="text-xs text-text-secondary mt-1">
                เรือน {planet.house}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Houses Section Component
function HousesSection({ houses }: { houses: BirthChart['houses'] }) {
  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-text-primary mb-4">
        12 เรือนชีวิต
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {houses.map((house) => {
          const houseInfo = HOUSES[house.house];
          const signInfo = ZODIAC_SIGNS[house.sign];
          return (
            <div
              key={house.house}
              className="p-3 bg-bg-secondary rounded-xl"
            >
              <div className="font-semibold text-text-primary mb-1">
                เรือน {house.house}
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span>{signInfo?.symbol}</span>
                <span className="text-text-secondary">{signInfo?.nameTh}</span>
              </div>
              <div className="text-xs text-text-secondary mt-1">
                {houseInfo?.meaningTh}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Life Areas Section Component
function LifeAreasSection({ lifeReading }: { lifeReading: LifeReading }) {
  const areas = [
    {
      icon: '💼',
      title: 'การงานและอาชีพ',
      content: lifeReading.career,
      type: 'career',
    },
    {
      icon: '💕',
      title: 'ความรักและความสัมพันธ์',
      content: lifeReading.love,
      type: 'love',
    },
    {
      icon: '💰',
      title: 'การเงินและทรัพย์สิน',
      content: lifeReading.money,
      type: 'money',
    },
    {
      icon: '💪',
      title: 'สุขภาพ',
      content: lifeReading.health,
      type: 'health',
    },
  ];

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-text-primary">
        การทำนายด้านต่างๆ
      </h2>
      {areas.map((area) => (
        <div key={area.type} className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="text-2xl">{area.icon}</span>
            {area.title}
          </h3>
          {area.type === 'career' && (
            <div className="space-y-3">
              <div>
                <span className="font-medium text-text-primary">สายอาชีพที่เหมาะ: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.career).bestFields.join(', ')}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">จุดแข็ง: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.career).strengths.join(', ')}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">คำแนะนำ: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.career).advice}
                </span>
              </div>
            </div>
          )}
          {area.type === 'love' && (
            <div className="space-y-3">
              <div>
                <span className="font-medium text-text-primary">สไตล์ความรัก: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.love).loveStyle}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">คู่ครองในอุดมคติ: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.love).idealPartner}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">คำแนะนำ: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.love).advice}
                </span>
              </div>
            </div>
          )}
          {area.type === 'money' && (
            <div className="space-y-3">
              <div>
                <span className="font-medium text-text-primary">สไตล์การหาเงิน: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.money).earningStyle}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">ศักยภาพความมั่งคั่ง: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.money).wealthPotential}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">คำแนะนำ: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.money).advice}
                </span>
              </div>
            </div>
          )}
          {area.type === 'health' && (
            <div className="space-y-3">
              <div>
                <span className="font-medium text-text-primary">จุดแข็ง: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.health).strengths.join(', ')}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">จุดที่ควรระวัง: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.health).vulnerabilities.join(', ')}
                </span>
              </div>
              <div>
                <span className="font-medium text-text-primary">คำแนะนำ: </span>
                <span className="text-text-secondary">
                  {(area.content as typeof lifeReading.health).advice}
                </span>
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

// Lucky Factors Section
function LuckyFactorsSection({ luckyFactors }: { luckyFactors: LifeReading['luckyFactors'] }) {
  return (
    <section className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6">
      <h2 className="text-xl font-bold text-text-primary mb-4">
        สิ่งที่เป็นมงคล
      </h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl mb-2">🎨</div>
          <div className="font-medium text-text-primary text-sm mb-1">สีมงคล</div>
          <div className="text-xs text-text-secondary">
            {luckyFactors.colors.join(', ')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl mb-2">🔢</div>
          <div className="font-medium text-text-primary text-sm mb-1">เลขมงคล</div>
          <div className="text-xs text-text-secondary">
            {luckyFactors.numbers.join(', ')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl mb-2">📅</div>
          <div className="font-medium text-text-primary text-sm mb-1">วันมงคล</div>
          <div className="text-xs text-text-secondary">
            {luckyFactors.days.join(', ')}
          </div>
        </div>
      </div>
    </section>
  );
}

// Life Path Section
export function LifePathSection({ lifeReading }: { lifeReading: LifeReading }) {
  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-text-primary mb-4">
        เส้นทางชีวิตและบทเรียน
      </h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-text-primary mb-2">เส้นทางชีวิต</h3>
          <p className="text-text-secondary">{lifeReading.lifePath}</p>
        </div>
        <div>
          <h3 className="font-semibold text-text-primary mb-2">บทเรียนกรรม</h3>
          <ul className="list-disc list-inside text-text-secondary space-y-1">
            {lifeReading.karmaLessons.map((lesson, i) => (
              <li key={i}>{lesson}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-text-primary mb-2">พรสวรรค์ติดตัว</h3>
          <ul className="list-disc list-inside text-text-secondary space-y-1">
            {lifeReading.gifts.map((gift, i) => (
              <li key={i}>{gift}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-text-primary mb-2">ธีมหลักในชีวิต</h3>
          <div className="flex flex-wrap gap-2">
            {lifeReading.majorThemes.map((theme, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-primary/30 rounded-full text-sm text-text-primary"
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
