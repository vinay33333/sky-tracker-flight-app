'use client';

import { useState } from 'react';
import styles from './SearchBar.module.css';

interface SearchBarProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <div className={styles.searchContainer}>
            <form onSubmit={handleSubmit} className={`${styles.searchWrapper} glass`}>
                <div className={styles.searchIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </div>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Enter Flight Number (e.g. AA123)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value.toUpperCase())}
                />
                {isLoading && <div className={styles.loadingSpinner}></div>}
                <button type="submit" className={styles.searchButton}>
                    Search
                </button>
            </form>
        </div>
    );
}
