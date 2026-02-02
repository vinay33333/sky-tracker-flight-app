import { NextResponse } from 'next/server';
import { mockFlights } from '@/data/flights';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const flightNumber = searchParams.get('flightNumber');

    if (!flightNumber) {
        return NextResponse.json({ error: 'Flight number is required' }, { status: 400 });
    }

    // Simulate networking delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const filteredFlights = mockFlights.filter((flight) =>
        flight.flightNumber.toLowerCase().includes(flightNumber.toLowerCase())
    );

    return NextResponse.json(filteredFlights);
}
