'use client';

import { useState } from 'react';

interface BirthDataFormProps {
  onSubmit: (data: {
    birthDate: string;
    birthTime: string;
    birthCity: string;
    latitude: number;
    longitude: number;
    timezone: string;
  }) => void;
  isLoading?: boolean;
}

// Popular Thai cities with coordinates
const THAI_CITIES = [
  { name: 'กรุงเทพมหานคร', lat: 13.7563, lng: 100.5018 },
  { name: 'เชียงใหม่', lat: 18.7883, lng: 98.9853 },
  { name: 'ขอนแก่น', lat: 16.4419, lng: 102.8360 },
  { name: 'นครราชสีมา', lat: 14.9799, lng: 102.0978 },
  { name: 'ภูเก็ต', lat: 7.8804, lng: 98.3923 },
  { name: 'หาดใหญ่', lat: 7.0086, lng: 100.4747 },
  { name: 'อุดรธานี', lat: 17.4156, lng: 102.7872 },
  { name: 'เชียงราย', lat: 19.9105, lng: 99.8406 },
  { name: 'พัทยา', lat: 12.9236, lng: 100.8825 },
  { name: 'อื่นๆ (กรอกพิกัด)', lat: 0, lng: 0 },
];

export function BirthDataForm({ onSubmit, isLoading = false }: BirthDataFormProps) {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [customLat, setCustomLat] = useState('');
  const [customLng, setCustomLng] = useState('');
  const [knowBirthTime, setKnowBirthTime] = useState(true);

  const handleCityChange = (cityName: string) => {
    setSelectedCity(cityName);
    const city = THAI_CITIES.find(c => c.name === cityName);
    if (city && city.lat !== 0) {
      setCustomLat(city.lat.toString());
      setCustomLng(city.lng.toString());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lat = parseFloat(customLat) || 13.7563; // Default to Bangkok
    const lng = parseFloat(customLng) || 100.5018;

    onSubmit({
      birthDate,
      birthTime: knowBirthTime ? birthTime : '12:00', // Default to noon if unknown
      birthCity: selectedCity || 'กรุงเทพมหานคร',
      latitude: lat,
      longitude: lng,
      timezone: '7', // Thailand UTC+7
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Birth Date */}
      <div>
        <label htmlFor="birthDate" className="block text-sm font-medium text-text-primary mb-2">
          วันเกิด
        </label>
        <input
          id="birthDate"
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white"
        />
      </div>

      {/* Birth Time */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="birthTime" className="block text-sm font-medium text-text-primary">
            เวลาเกิด
          </label>
          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              checked={!knowBirthTime}
              onChange={(e) => setKnowBirthTime(!e.target.checked)}
              className="rounded border-gray-300"
            />
            ไม่ทราบเวลาเกิด
          </label>
        </div>
        <input
          id="birthTime"
          type="time"
          value={birthTime}
          onChange={(e) => setBirthTime(e.target.value)}
          disabled={!knowBirthTime}
          required={knowBirthTime}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white disabled:bg-gray-100 disabled:text-gray-400"
        />
        {!knowBirthTime && (
          <p className="mt-1 text-xs text-text-secondary">
            * จะใช้เวลาเที่ยงวัน (12:00) ลัคนาอาจไม่แม่นยำ
          </p>
        )}
      </div>

      {/* Birth City */}
      <div>
        <label htmlFor="birthCity" className="block text-sm font-medium text-text-primary mb-2">
          สถานที่เกิด
        </label>
        <select
          id="birthCity"
          value={selectedCity}
          onChange={(e) => handleCityChange(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white"
        >
          <option value="">เลือกจังหวัด</option>
          {THAI_CITIES.map((city) => (
            <option key={city.name} value={city.name}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      {/* Custom Coordinates (if "อื่นๆ" is selected) */}
      {selectedCity === 'อื่นๆ (กรอกพิกัด)' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="lat" className="block text-sm font-medium text-text-primary mb-2">
              ละติจูด
            </label>
            <input
              id="lat"
              type="number"
              step="0.0001"
              value={customLat}
              onChange={(e) => setCustomLat(e.target.value)}
              placeholder="13.7563"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label htmlFor="lng" className="block text-sm font-medium text-text-primary mb-2">
              ลองจิจูด
            </label>
            <input
              id="lng"
              type="number"
              step="0.0001"
              value={customLng}
              onChange={(e) => setCustomLng(e.target.value)}
              placeholder="100.5018"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || !birthDate || (knowBirthTime && !birthTime)}
        className="w-full py-4 bg-primary hover:bg-primary/80 text-text-primary font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            กำลังคำนวณ...
          </span>
        ) : (
          'ดูดวงชะตา'
        )}
      </button>
    </form>
  );
}
