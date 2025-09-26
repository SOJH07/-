import React, { useEffect } from 'react';
import { WORLDS } from '../constants';
import { location_data_ar } from '../locations';
import EnrichedText from './EnrichedText';

const LocationArchive: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: مدونة المواقع';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    const categoryTranslations: Record<string, string> = {
        cities: "المدن والمراكز الحضرية",
        rural_areas: "المناطق الريفية والمستوطنات",
        natural_landmarks: "المعالم الطبيعية النادرة",
        mysterious_sites: "المواقع الغامضة والأثرية",
        authority_locations: "مواقع السلطة والنظام"
    };

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>مدونة المواقع الكونية</h1>
                    <p className="article-subtitle">أرشيف شامل لجميع المواقع الأساسية الموثقة في العوالم الثمانية.</p>
                </header>
                {WORLDS.map(world => {
                    const worldLocations = location_data_ar[world.id as keyof typeof location_data_ar];
                    if (!worldLocations) return null;
                    
                    return (
                        <section key={world.id} className="article-section">
                            <h3 className="article-section-title" style={{
                                color: world.palette[2],
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                borderBottomColor: `${world.palette[2]}40`
                            }}>
                                <div className="header-icon-small" style={{ color: world.palette[2] }} dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                                <span>{world.name} — {world.description}</span>
                            </h3>
                            {Object.entries(worldLocations).map(([category, locations]) => {
                                if (!Array.isArray(locations) || locations.length === 0) return null;
                                return (
                                    <div key={category} className="location-category-section">
                                        <h4 className="location-category-title">{categoryTranslations[category] || category}</h4>
                                        <div className="entity-grid location-archive-grid">
                                            {locations.map(location => (
                                                <div key={location.name} className="entity-card" style={{ '--realm-accent-color': world.palette[2] } as React.CSSProperties}>
                                                    <h4>{location.name}</h4>
                                                    <p><EnrichedText text={location.description} /></p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })}
                        </section>
                    )
                })}
                <style>{`
                    .header-icon-small {
                        width: 2.5rem;
                        height: 2.5rem;
                        flex-shrink: 0;
                    }
                    .location-category-section {
                        margin-bottom: 2.5rem;
                    }
                    .location-category-title {
                        font-family: var(--font-arabic);
                        font-size: 1.5rem;
                        color: var(--archive-subheader);
                        margin-bottom: 1.5rem;
                        padding-bottom: 0.5rem;
                        border-bottom: 1px solid var(--archive-border-light);
                    }
                    .location-archive-grid .entity-card h4 {
                        font-family: var(--font-arabic);
                        font-weight: 700;
                        font-size: 1.25rem;
                        text-align: right;
                    }
                    .location-archive-grid .entity-card p {
                        font-family: var(--font-arabic);
                        font-size: 1rem;
                    }
                `}</style>
            </article>
        </div>
    );
};

export default LocationArchive;