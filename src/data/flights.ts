export interface Flight {
    id: string;
    flightNumber: string;
    airline: string;
    airlineLogo: string;
    departure: {
        airport: string;
        city: string;
        terminal: string;
        gate: string;
        scheduledTime: string;
        actualTime: string;
        timezone: string;

    };
    arrival: {
        airport: string;
        city: string;
        terminal: string;
        gate: string;
        scheduledTime: string;
        actualTime: string;
        timezone: string;
    };
    status: 'Scheduled' | 'On Time' | 'Delayed' | 'Landed' | 'Cancelled';
    duration: string;
    aircraft: string;
}

export const mockFlights: Flight[] = [
    {
        id: '1',
        flightNumber: 'AA123',
        airline: 'American Airlines',
        airlineLogo: 'https://www.google.com/s2/favicons?sz=64&domain=aa.com',
        departure: {
            airport: 'JFK',
            city: 'New York',
            terminal: '8',
            gate: 'A12',
            scheduledTime: '2026-02-03T08:00:00',
            actualTime: '2026-02-03T08:05:00',
            timezone: 'EST (UTC-5)',
        },
        arrival: {
            airport: 'LHR',
            city: 'London',
            terminal: '3',
            gate: 'B45',
            scheduledTime: '2026-02-03T20:15:00',
            actualTime: '2026-02-03T20:10:00',
            timezone: 'GMT (UTC+0)',
        },
        status: 'On Time',
        duration: '7h 15m',
        aircraft: 'Boeing 777-300ER',
    },
    {
        id: '2',
        flightNumber: 'BA245',
        airline: 'British Airways',
        airlineLogo: 'https://www.google.com/s2/favicons?sz=64&domain=britishairways.com',
        departure: {
            airport: 'LHR',
            city: 'London',
            terminal: '5',
            gate: 'C56',
            scheduledTime: '2026-02-03T10:30:00',
            actualTime: '2026-02-03T10:30:00',
            timezone: 'GMT (UTC+0)',
        },
        arrival: {
            airport: 'DXB',
            city: 'Dubai',
            terminal: '1',
            gate: 'D10',
            scheduledTime: '2026-02-03T21:45:00',
            actualTime: '2026-02-03T21:45:00',
            timezone: 'GST (UTC+4)',
        },
        status: 'Scheduled',
        duration: '7h 15m',
        aircraft: 'Airbus A380-800',
    },
    {
        id: '3',
        flightNumber: 'EK202',
        airline: 'Emirates',
        airlineLogo: 'https://www.google.com/s2/favicons?sz=64&domain=emirates.com',
        departure: {
            airport: 'DXB',
            city: 'Dubai',
            terminal: '3',
            gate: 'A1',
            scheduledTime: '2026-02-03T14:00:00',
            actualTime: '2026-02-03T14:20:00',
            timezone: 'GST (UTC+4)',
        },
        arrival: {
            airport: 'JFK',
            city: 'New York',
            terminal: '4',
            gate: 'B32',
            scheduledTime: '2026-02-04T19:30:00',
            actualTime: '2026-02-04T19:50:00',
            timezone: 'EST (UTC-5)',
        },
        status: 'Delayed',
        duration: '13h 30m',
        aircraft: 'Boeing 777-300ER',
    },
    {
        id: '4',
        flightNumber: 'LH456',
        airline: 'Lufthansa',
        airlineLogo: 'https://www.google.com/s2/favicons?sz=64&domain=lufthansa.com',
        departure: {
            airport: 'FRA',
            city: 'Frankfurt',
            terminal: '1',
            gate: 'Z13',
            scheduledTime: '2026-02-03T13:45:00',
            actualTime: '2026-02-03T13:45:00',
            timezone: 'CET (UTC+1)',
        },
        arrival: {
            airport: 'SFO',
            city: 'San Francisco',
            terminal: 'I',
            gate: 'G98',
            scheduledTime: '2026-02-03T16:20:00',
            actualTime: '2026-02-03T16:20:00',
            timezone: 'PST (UTC-8)',
        },
        status: 'On Time',
        duration: '11h 35m',
        aircraft: 'Airbus A350-900',
    },
];
