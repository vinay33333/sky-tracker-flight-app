import { Flight } from '@/data/flights';
import styles from './FlightCard.module.css';

interface FlightCardProps {
    flight: Flight;
}

export default function FlightCard({ flight }: FlightCardProps) {
    const formatTime = (dateString: string) => {
        return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'On Time': return styles.statusOnTime;
            case 'Delayed': return styles.statusDelayed;
            case 'Scheduled': return styles.statusScheduled;
            default: return '';
        }
    };

    return (
        <div className={`${styles.card} glass fade-in`}>
            <div className={styles.header}>
                <div className={styles.airlineInfo}>
                    <img src={flight.airlineLogo} alt={flight.airline} className={styles.logo} />
                    <span className={styles.flightNumber}>{flight.flightNumber}</span>
                    <span className={styles.city}>{flight.airline}</span>
                </div>
                <div className={`${styles.status} ${getStatusClass(flight.status)}`}>
                    {flight.status}
                </div>
            </div>

            <div className={styles.mainDetails}>
                <div className={styles.locationGroup}>
                    <div className={styles.airport}>{flight.departure.airport}</div>
                    <div className={styles.city}>{flight.departure.city}</div>
                    <div className={styles.time}>{formatTime(flight.departure.scheduledTime)}</div>
                    <div className={styles.timezone}>{flight.departure.timezone}</div>
                </div>

                <div className={styles.pathContainer}>
                    <div className={styles.duration}>{flight.duration}</div>
                    <div className={styles.pathLine}>
                        <div className={styles.planeIcon}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                            </svg>
                        </div>
                    </div>
                    <div className={styles.city}>Non-stop</div>
                </div>

                <div className={styles.locationGroup} style={{ textAlign: 'right' }}>
                    <div className={styles.airport}>{flight.arrival.airport}</div>
                    <div className={styles.city}>{flight.arrival.city}</div>
                    <div className={styles.time}>{formatTime(flight.arrival.scheduledTime)}</div>
                    <div className={styles.timezone}>{flight.arrival.timezone}</div>
                </div>
            </div>

            <div className={styles.footer}>
                <div className={styles.footerItem}>
                    <div className={styles.label}>Terminal / Gate</div>
                    <div className={styles.value}>T{flight.departure.terminal} • Gate {flight.departure.gate}</div>
                </div>
                <div className={styles.footerItem} style={{ textAlign: 'center' }}>
                    <div className={styles.label}>Aircraft</div>
                    <div className={styles.value}>{flight.aircraft}</div>
                </div>
                <div className={styles.footerItem} style={{ textAlign: 'right' }}>
                    <div className={styles.label}>Arrival Terminal</div>
                    <div className={styles.value}>T{flight.arrival.terminal} • Gate {flight.arrival.gate}</div>
                </div>
            </div>
        </div>
    );
}
