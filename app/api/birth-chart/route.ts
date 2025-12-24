import { NextRequest, NextResponse } from 'next/server';
import { calculateBirthChart } from '@/lib/astrology/calculations/birthChart';
import { generateLifeReading } from '@/lib/astrology/interpretations';
import { BirthChartInput } from '@/lib/astrology/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { birthDate, birthTime, latitude, longitude, timezone, birthCity, birthCountry } = body;

    if (!birthDate || !birthTime || latitude === undefined || longitude === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: birthDate, birthTime, latitude, longitude' },
        { status: 400 }
      );
    }

    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(birthDate)) {
      return NextResponse.json(
        { error: 'Invalid date format. Use YYYY-MM-DD' },
        { status: 400 }
      );
    }

    // Validate time format
    const timeRegex = /^\d{2}:\d{2}$/;
    if (!timeRegex.test(birthTime)) {
      return NextResponse.json(
        { error: 'Invalid time format. Use HH:mm' },
        { status: 400 }
      );
    }

    // Create birth chart input
    const input: BirthChartInput = {
      birthDate,
      birthTime,
      birthCity: birthCity || 'Unknown',
      birthCountry: birthCountry || 'Unknown',
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      timezone: timezone || '7', // Default to Bangkok UTC+7
    };

    // Calculate birth chart
    const birthChart = calculateBirthChart(input);

    // Generate life reading (default to Thai)
    const acceptLanguage = request.headers.get('Accept-Language') || '';
    const locale: 'th' | 'en' = acceptLanguage.startsWith('en') ? 'en' : 'th';
    const lifeReading = generateLifeReading(birthChart, locale);

    return NextResponse.json({
      success: true,
      data: {
        birthChart,
        lifeReading,
      },
    });
  } catch (error) {
    console.error('Birth chart calculation error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate birth chart' },
      { status: 500 }
    );
  }
}

// GET endpoint for testing
export async function GET() {
  return NextResponse.json({
    message: 'Birth Chart API',
    usage: {
      method: 'POST',
      body: {
        birthDate: 'YYYY-MM-DD (required)',
        birthTime: 'HH:mm (required)',
        latitude: 'number (required)',
        longitude: 'number (required)',
        timezone: 'number (optional, default: 7 for Bangkok)',
        birthCity: 'string (optional)',
        birthCountry: 'string (optional)',
      },
    },
  });
}
