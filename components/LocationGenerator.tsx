import React, { useState, useMemo, useEffect } from 'react';
import type { World } from '../types';
import { location_data } from '../locations';

interface LocationGeneratorProps {
    currentWorld: World;
    onGenerate: (locations: string[]) => void;
    isLoading: boolean;
}

const LocationGenerator: React.FC<LocationGeneratorProps> = ({ currentWorld, onGenerate, isLoading }) => {
    
    const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

    const locationsForWorld = useMemo(() => {
        const locationCategories = location_data[currentWorld.id as keyof typeof location_data];
        if (!locationCategories) return [];
        return Object.values(locationCategories).flat().map(loc => loc.name);
    }, [currentWorld.id]);

    useEffect(() => {
        setSelectedLocations([]);
    }, [currentWorld.id]);

    const handleLocationToggle = (name: string) => {
        setSelectedLocations(prev => {
            if (prev.includes(name)) {
                return prev.filter(loc => loc !== name);
            } else {
                return [...prev, name];
            }
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedLocations.length > 0) {
            onGenerate(selectedLocations);
        }
    };

    return (
        <div className="location-generator-container">
            <h3 lang="ar">مولد العوالم والمواقع</h3>
            <p lang="ar">اختر موقعًا أو أكثر لتوليد لوحة فنية للمشهد الطبيعي أو ورقة مفهوم معمارية. جميع الصور ستكون خالية من الشخصيات.</p>
            <form onSubmit={handleSubmit} className="location-generator-form">
                <div className="form-group">
                    <label lang="ar">1. اختر موقعًا (مواقع)</label>
                    <div className="location-grid" role="group" aria-label="Location selection">
                        {locationsForWorld.map(name => (
                            <button
                                key={name}
                                type="button"
                                role="checkbox"
                                aria-checked={selectedLocations.includes(name)}
                                className={`loc-card ${selectedLocations.includes(name) ? 'active' : ''}`}
                                onClick={() => handleLocationToggle(name)}
                                disabled={isLoading}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
                
                <button type="submit" className="btn generate-button" disabled={isLoading || selectedLocations.length === 0}>
                    {isLoading ? 'جاري التوليد...' : `ولّد ${selectedLocations.length > 1 ? `${selectedLocations.length} مواقع` : 'المشهد'}`}
                </button>
            </form>
            <style>{`
                .location-generator-container {
                    text-align: center;
                    color: var(--color-text-secondary);
                    margin: auto;
                    max-width: 800px;
                    animation: fadeInRise 0.5s ease-out;
                }
                .location-generator-container h3 {
                    font-size: 1.5rem;
                    color: var(--color-text-primary);
                    font-family: var(--font-display);
                }
                 .location-generator-container h3[lang="ar"], .location-generator-container p[lang="ar"] {
                    font-family: var(--font-arabic);
                }
                .location-generator-container p {
                    margin-top: 0.5rem;
                    margin-bottom: 2rem;
                    font-size: 1rem;
                }
                .location-generator-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .form-group {
                    text-align: left;
                }
                .form-group label {
                    display: block;
                    font-weight: 600;
                    color: var(--color-text-primary);
                    margin-bottom: 0.75rem;
                    font-size: 1rem;
                }
                 .form-group label[lang="ar"] {
                    font-family: var(--font-arabic);
                    text-align: right;
                 }
                .location-generator-form .generate-button {
                    margin-top: 1rem;
                }
                
                .location-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
                    gap: 0.75rem;
                }
                
                .loc-card {
                    padding: 0.75rem;
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    background-color: var(--color-surface);
                    color: var(--color-text-secondary);
                    cursor: pointer;
                    transition: all 0.2s ease;
                    font-size: 0.875rem;
                    font-weight: 600;
                    font-family: var(--font-body);
                    text-align: center;
                    line-height: 1.4;
                }
                .loc-card:hover:not(.active) {
                    background-color: var(--color-bg);
                    color: var(--color-text-primary);
                    border-color: var(--color-text-secondary);
                }
                .loc-card.active {
                    background-color: var(--realm-accent-color);
                    color: var(--color-surface);
                    border-color: var(--realm-accent-color);
                    transform: scale(1.05);
                    box-shadow: 0 2px 10px color-mix(in srgb, var(--realm-accent-color) 20%, transparent);
                }
                body.dark-theme .loc-card.active {
                    color: var(--color-bg);
                }
            `}</style>
        </div>
    );
};

export default LocationGenerator;