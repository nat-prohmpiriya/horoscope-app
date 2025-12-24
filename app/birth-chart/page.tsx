'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { BirthDataForm } from '@/components/birth-chart/BirthDataForm';
import { BirthChartResult, LifePathSection } from '@/components/birth-chart/BirthChartResult';
import { BirthChart, LifeReading } from '@/lib/astrology/types';

export default function BirthChartPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ birthChart: BirthChart; lifeReading: LifeReading } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: {
    birthDate: string;
    birthTime: string;
    birthCity: string;
    latitude: number;
    longitude: number;
    timezone: string;
  }) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/birth-chart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.error || 'Failed to calculate birth chart');
      }

      setResult(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />

      <main className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">
              ดวงชะตา
            </h1>
            <p className="text-text-secondary">
              วิเคราะห์ดวงกำเนิดและทำนายชีวิตจากตำแหน่งดาว
            </p>
          </div>

          {!result ? (
            // Form Section
            <div className="max-w-md mx-auto">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-text-primary mb-4">
                  กรอกข้อมูลวันเกิด
                </h2>

                {error && (
                  <div className="mb-4 p-3 bg-error/20 border border-error/30 rounded-lg text-sm text-red-700">
                    {error}
                  </div>
                )}

                <BirthDataForm onSubmit={handleSubmit} isLoading={isLoading} />
              </div>

              {/* Info Box */}
              <div className="mt-6 p-4 bg-primary/20 rounded-xl">
                <h3 className="font-semibold text-text-primary mb-2">สิ่งที่คุณจะได้รับ</h3>
                <ul className="text-sm text-text-secondary space-y-1">
                  <li>• Big Three (ดวงอาทิตย์, ดวงจันทร์, ลัคนา)</li>
                  <li>• ตำแหน่งดาวทั้ง 10 ดวง</li>
                  <li>• 12 เรือนชีวิต</li>
                  <li>• การทำนายด้านการงาน ความรัก การเงิน สุขภาพ</li>
                  <li>• เส้นทางชีวิตและบทเรียนกรรม</li>
                  <li>• สีมงคล เลขมงคล วันมงคล</li>
                </ul>
              </div>
            </div>
          ) : (
            // Result Section
            <div>
              {/* Back Button */}
              <button
                onClick={handleReset}
                className="mb-6 flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                คำนวณใหม่
              </button>

              {/* Birth Info Summary */}
              <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
                <div className="flex flex-wrap gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">วันเกิด: </span>
                    <span className="font-medium text-text-primary">
                      {(() => {
                        const [year, month, day] = result.birthChart.input.birthDate.split('-').map(Number);
                        const months = ['', 'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
                          'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
                        return `${day} ${months[month]} ${year + 543}`;
                      })()}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-secondary">เวลา: </span>
                    <span className="font-medium text-text-primary">
                      {result.birthChart.input.birthTime} น.
                    </span>
                  </div>
                  <div>
                    <span className="text-text-secondary">สถานที่: </span>
                    <span className="font-medium text-text-primary">
                      {result.birthChart.input.birthCity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Results */}
              <BirthChartResult
                birthChart={result.birthChart}
                lifeReading={result.lifeReading}
              />

              {/* Life Path Section */}
              <div className="mt-8">
                <LifePathSection lifeReading={result.lifeReading} />
              </div>

              {/* Share & Save Buttons */}
              <div className="mt-8 flex gap-4 justify-center">
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'ดวงชะตาของฉัน - ดวงดี',
                        text: `Big Three ของฉัน: ${result.birthChart.sunSign} / ${result.birthChart.moonSign} / ${result.birthChart.risingSign}`,
                        url: window.location.href,
                      });
                    }
                  }}
                  className="px-6 py-3 bg-white border border-gray-200 rounded-xl text-text-primary hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  แชร์
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-primary hover:bg-primary/80 rounded-xl text-text-primary transition-colors"
                >
                  คำนวณใหม่
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-sm text-text-secondary">
        <p>© 2024 ดวงดี - ดูดวงออนไลน์</p>
      </footer>
    </div>
  );
}
