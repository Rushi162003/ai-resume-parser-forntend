"use client"

import { useState, useEffect } from 'react';

interface City {
    id: number;
    name: string;
    country: string;
    displayName: string;
}

async function searchCities(query: string): Promise<City[]> {
    if (!query || query.trim().length < 2) {
        return [];
    }

    const url = `http://geodb-free-service.wirefreethought.com/v1/geo/cities?namePrefix=${encodeURIComponent(query)}&limit=10`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        return data.data?.map((city: any) => ({
            id: city.id,
            name: city.name,
            country: city.country,
            displayName: `${city.name}, ${city.country}`
        })) || [];
    } catch (error) {
        console.error('Error fetching cities:', error);
        return [];
    }
}

export function useSearchCity(searchQuery: string, debounceMs: number = 300) {
    const [cities, setCities] = useState<City[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!searchQuery || searchQuery.trim().length < 2) {
            setCities([]);
            return;
        }

        const debounceTimer = setTimeout(async () => {
            setLoading(true);
            setError(null);
            try {
                const results = await searchCities(searchQuery);
                setCities(results);
            } catch (err) {
                setError('Failed to fetch cities');
                setCities([]);
            } finally {
                setLoading(false);
            }
        }, debounceMs);

        return () => clearTimeout(debounceTimer);
    }, [searchQuery, debounceMs]);

    return { cities, loading, error };
}