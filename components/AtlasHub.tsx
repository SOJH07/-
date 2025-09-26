import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { WORLDS } from '../constants';
import type { World } from '../types';
import FavoritesModal from './FavoritesModal';
import HistoryModal from './HistoryModal';
import RealmAmbiance from './RealmAmbiance';
import FilterPanel from './FilterPanel';
import RealmDetailModal from './RealmDetailModal';
import RealmGridView from './RealmGridView';

const AtlasIcon: React.FC = () => (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="atlas-header-icon" aria-hidden="true">
        {/* Central core */}
        <circle cx="50" cy="50" r="9" strokeWidth="3" />

        {/* Radiating arms */}
        <g strokeWidth="3" strokeLinecap="round">
            <line x1="50" y1="41" x2="50" y2="15" /> {/* N */}
            <line x1="56.3" y1="43.7" x2="78" y2="22" /> {/* NE */}
            <line x1="59" y1="50" x2="85" y2="50" /> {/* E */}
            <line x1="56.3" y1="56.3" x2="78" y2="78" /> {/* SE */}
            <line x1="50" y1="59" x2="50" y2="85" /> {/* S */}
            <line x1="43.7" y1="56.3" x2="22" y2="78" /> {/* SW */}
            <line x1="41" y1="50" x2="15" y2="50" /> {/* W */}
            <line x1="43.7" y1="43.7" x2="22" y2="22" /> {/* NW */}
        </g>
        
        {/* Realm nodes */}
        <g fill="currentColor" stroke="none">
            <circle cx="50" cy="15" r="4" />
            <circle cx="80" cy="20" r="4" />
            <circle cx="85" cy="50" r="4" />
            <circle cx="80" cy="80" r="4" />
            <circle cx="50" cy="85" r="4" />
            <circle cx="20" cy="80" r="4" />
            <circle cx="15" cy="50" r="4" />
            <circle cx="20" cy="20" r="4" />
        </g>
    </svg>
);

const AurethIcon: React.FC = () => (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="aureth-plaque-icon" aria-hidden="true">
        {/* Planet Core */}
        <circle cx="50" cy="50" r="25" fill="currentColor" opacity="0.1" />
        <circle cx="50" cy="50" r="25" strokeWidth="2" />
        {/* Aura Rings */}
        <circle cx="50" cy="50" r="35" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <circle cx="50" cy="50" r="45" strokeWidth="1" opacity="0.5" />
    </svg>
);

const AurethPlaque: React.FC = () => (
    <div className="aureth-plaque">
        <AurethIcon />
        <div className="aureth-plaque-text">
            <h2 className="aureth-title">Aureth — <span lang="ar">أوريث</span></h2>
            <p className="aureth-subtitle">The Waking World – <span lang="ar">العالم اليقظ</span></p>
            <p className="aureth-description" lang="ar">
                المسرح الواقعي: مدن معاصرة، وشاشات، وضجيج يومي. هنا، عند صدمة نفسية أو اختيار أخلاقي حاد، تتشقق «العتبة» وتفتح بابًا إلى أحد الأبعاد.
            </p>
        </div>
    </div>
);


const AtlasHub: React.FC = () => {
    const [hoveredWorld, setHoveredWorld] = useState<World | null>(null);
    const [lastRealm, setLastRealm] = useState<World | null>(null);
    const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState<{ type: 'virtue' | 'vice', value: string } | null>(null);
    const [selectedWorld, setSelectedWorld] = useState<World | null>(null);

    useEffect(() => {
        const lastRealmId = localStorage.getItem('lastRealmId');
        if (lastRealmId) {
            const world = WORLDS.find(w => w.id === lastRealmId);
            if (world) {
                setLastRealm(world);
                document.documentElement.style.setProperty('--realm-accent-color', world.virtue_color);
            } else {
                document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
            }
        } else {
             document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
        }
    }, []);

    const uniqueVirtues = useMemo(() => [...new Set(WORLDS.map(w => w.virtue_en))], []);
    const uniqueVices = useMemo(() => [...new Set(WORLDS.map(w => w.vice_en))], []);

    const visibleWorlds = useMemo(() => {
        if (!activeFilter) {
            return WORLDS;
        }
        return WORLDS.filter(world => {
            if (activeFilter.type === 'virtue') {
                return world.virtue_en === activeFilter.value;
            }
            if (activeFilter.type === 'vice') {
                return world.vice_en === activeFilter.value;
            }
            return false;
        });
    }, [activeFilter]);

    const handleFilterChange = (type: 'virtue' | 'vice', value: string) => {
        setActiveFilter({ type, value });
    };

    const handleClearFilter = () => {
        setActiveFilter(null);
    };

    const handleMouseEnterWorld = (world: World | null) => {
        setHoveredWorld(world);
        if (world) {
            document.documentElement.style.setProperty('--realm-accent-color', world.virtue_color);
        } else {
            // Revert to last realm color or default
            if (lastRealm) {
                document.documentElement.style.setProperty('--realm-accent-color', lastRealm.virtue_color);
            } else {
                document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
            }
        }
    };

    const handleWorldClick = (world: World) => {
        setSelectedWorld(world);
    };

    const handleCloseModal = () => {
        setSelectedWorld(null);
    };


    return (
        <div className="atlas-container" onMouseLeave={() => handleMouseEnterWorld(null)}>
            <FavoritesModal isOpen={isFavoritesOpen} onClose={() => setIsFavoritesOpen(false)} />
            <HistoryModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />
            <RealmDetailModal world={selectedWorld} onClose={handleCloseModal} />
            <RealmAmbiance hoveredWorld={hoveredWorld} />
            
            <header className="atlas-header">
                <h1 className="header-title">
                    <AtlasIcon />
                    <span lang="ar">أطلس العوالم</span>
                </h1>
                <p className="header-subtitle" lang="ar">
                    أداة "صانع العوالم". اختر عالمًا من الأطلس السماوي لتوليد محتوى أسطوري، أو استشر أرشيف سومنيس للاطلاع على القصة الكونية.
                </p>
                <div className="header-actions">
                    {lastRealm && (
                        <Link to={`/realm/${lastRealm.id}`} className="header-link-btn continue-btn" aria-label={`متابعة جلستك في عالم ${lastRealm.name}`}>
                             <span lang="ar">الاستمرار إلى {lastRealm.name}</span>
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                            </svg>
                        </Link>
                    )}
                     <Link to="/the-threshold" className="header-link-btn">
                        <span lang="ar">عبور العتبة</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </Link>
                    <Link to="/archive" className="header-link-btn">
                        <span lang="ar">أرشيف سومنيس</span>
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    </Link>
                    <button onClick={() => setIsFavoritesOpen(true)} className="header-link-btn" aria-label="عرض المفضلة">
                        <span lang="ar">المفضلة</span>
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
                    </button>
                     <button onClick={() => setIsHistoryOpen(true)} className="header-link-btn" aria-label="عرض سجل التوليد">
                        <span lang="ar">سجل التوليد</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </button>
                </div>
            </header>

            <div className="atlas-body-container">
                <div className="atlas-left-panel">
                    <AurethPlaque />
                    <FilterPanel virtues={uniqueVirtues} vices={uniqueVices} activeFilter={activeFilter} onFilterChange={handleFilterChange} onClear={handleClearFilter} />
                </div>
                 <div className="atlas-main-content">
                    <RealmGridView
                        visibleWorlds={visibleWorlds}
                        onWorldHover={handleMouseEnterWorld}
                        onWorldClick={handleWorldClick}
                    />
                </div>
            </div>
            
            <style>{`
                /* General Atlas Layout */
                .atlas-container {
                    display: flex;
                    flex-direction: column;
                    min-height: 100vh;
                    overflow: hidden;
                    position: relative;
                }
                .atlas-header { text-align: center; padding: 2.5rem 2rem 2rem; position: relative; z-index: 10; }
                .header-title { display: inline-flex; align-items: center; gap: 1.5rem; font-size: 3rem; color: var(--color-text-primary); margin-bottom: 0.75rem; }
                .header-title .atlas-header-icon { height: 2.5rem; width: 2.5rem; }
                .header-title span[lang="ar"] { font-family: var(--font-arabic); }
                .header-subtitle { max-width: 60ch; margin: 0 auto 1.5rem; color: var(--color-text-secondary); line-height: 1.7; font-family: var(--font-arabic); }
                .header-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; }
                .header-link-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 0.6rem 1.2rem;
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    background-color: var(--color-surface);
                    color: var(--color-text-secondary);
                    font-weight: 600;
                    text-decoration: none;
                    transition: all 0.2s ease;
                }
                .header-link-btn:hover {
                    color: var(--color-text-primary);
                    border-color: var(--color-text-secondary);
                    background-color: var(--color-bg);
                }
                 .header-link-btn.continue-btn {
                    color: var(--realm-accent-color);
                    border-color: var(--realm-accent-color);
                    background-color: color-mix(in srgb, var(--realm-accent-color) 15%, transparent);
                }
                .header-link-btn svg { width: 1.25rem; height: 1.25rem; }
                .header-link-btn span[lang="ar"] { font-family: var(--font-arabic); font-size: 1rem; }

                .atlas-body-container {
                    flex-grow: 1;
                    display: flex;
                    position: relative;
                }

                .atlas-left-panel {
                    width: 40%;
                    max-width: 500px;
                    padding: 0 2rem 2rem 2rem;
                    display: flex;
                    flex-direction: column;
                    animation: fadeInRise 1s ease-out 0.2s backwards;
                    overflow-y: auto;
                }
                .atlas-main-content {
                    width: 60%;
                    flex-grow: 1;
                    height: 100%;
                    position: relative;
                }

                .aureth-plaque {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    padding: 1.5rem;
                    border-radius: 8px;
                    background-color: var(--color-bg);
                    border: 1px solid var(--color-border);
                    margin-bottom: 2rem;
                }
                .aureth-plaque-icon { width: 60px; height: 60px; flex-shrink: 0; color: var(--color-text-secondary); }
                .aureth-title { font-family: var(--font-display); font-size: 1.5rem; color: var(--color-text-primary); }
                .aureth-subtitle { font-size: 0.9rem; font-weight: 600; color: var(--color-text-secondary); margin-top: 0.25rem; }
                .aureth-description { font-family: var(--font-arabic); font-size: 0.95rem; color: var(--color-text-secondary); margin-top: 0.75rem; line-height: 1.7; }
                
                @media (max-width: 1200px) {
                    .atlas-body-container { flex-direction: column; }
                    .atlas-left-panel { width: 100%; max-width: none; padding: 1.5rem; }
                    .atlas-main-content { width: 100%; min-height: 60vh; }
                }

                 @media (max-width: 768px) {
                    .header-title { font-size: 2rem; }
                    .header-subtitle { font-size: 1rem; }
                    .atlas-main-content { min-height: 50vh; }
                }
            `}</style>
        </div>
    );
};

export default AtlasHub;