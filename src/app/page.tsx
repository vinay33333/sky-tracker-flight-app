'use client';

import { useState } from 'react';
import SearchBar from '@/components/SearchBar';
import FlightCard from '@/components/FlightCard';
import { Flight } from '@/data/flights';
import styles from './page.module.css';

export default function Home() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const res = await fetch(`/api/flights?flightNumber=${query}`);
      const data = await res.json();
      setFlights(data);
    } catch (error) {
      console.error('Search failed:', error);
      setFlights([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className={styles.main}>
      <div className={`${styles.hero} container`}>
        <h1 className={`${styles.title} fade-in`}>
          Sky <span className="text-gradient">Tracker</span>
        </h1>
        <p className={`${styles.subtitle} fade-in`}>
          Real-time flight lookup with premium insights and smooth experience.
        </p>

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        <div className={styles.resultsSection}>
          {flights.length > 0 ? (
            <div className={styles.resultsGrid}>
              {flights.map((flight) => (
                <FlightCard key={flight.id} flight={flight} />
              ))}
            </div>
          ) : hasSearched && !isLoading ? (
            <div className={`${styles.noResults} glass fade-in`}>
              <p>No flights found for this flight number.</p>
              <span>Try something like "AA123", "BA245", "EK202", or "LH456".</span>
            </div>
          ) : null}
        </div>
      </div>

      <div className={styles.backgroundGlow}></div>
      <div className={styles.backgroundGlow2}></div>
    </main>
  );
}
