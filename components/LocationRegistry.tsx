import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { WORLDS } from '../constants';
import { location_data_ar } from '../locations';
import EnrichedText from './EnrichedText';

const LocationRegistry: React.FC = () => {
    const { realmSlug } = useParams<{ realmSlug?: string }>();
    const world = useMemo(() => WORLDS.find(w => w.id.toLowerCase() === realmSlug), [realmSlug]);

    useEffect(() => {
        if (world) {
            document.title = `أرشيف: سجل مواقع ${world.name}`;
            document.documentElement.style.setProperty('--realm-accent-color', world.virtue_color);
        }
    }, [world]);

    if (!world) {
        return (
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>لم يتم العثور على العالم</h1>
                    <p className="article-subtitle">تعذر العثور على العالم المحدد في السجل.</p>
                </header>
            </article>
        );
    }

    const locations = location_data_ar[world.id as keyof typeof location_data_ar] || {};
    const categoryTranslations: Record<string, string> = {
        cities: "المدن والمراكز الحضرية",
        rural_areas: "المناطق الريفية والمستوطنات",
        natural_landmarks: "المعالم الطبيعية النادرة",
        mysterious_sites: "المواقع الغامضة والأثرية",
        authority_locations: "مواقع السلطة والنظام"
    };

    return (
        <>
            <article dir="rtl">
                <header className="archive-article-header">
                    <div className="header-with-icon">
                        <div className="header-icon" style={{color: world.virtue_color}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                        <div>
                            <h1 dir="rtl">سجل مواقع {world.name}</h1>
                            <p className="article-subtitle">{world.description}</p>
                        </div>
                    </div>
                </header>
                {Object.entries(locations).map(([category, locationList]) => {
                    if (!Array.isArray(locationList) || locationList.length === 0) return null;
                    return (
                        <section className="article-section" key={category}>
                            <h3 className="article-section-title">{categoryTranslations[category] || category}</h3>
                            <div className="entity-grid">
                                {locationList.map((location) => (
                                    <div key={location.name} className="entity-card" style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}>
                                        <h4 className="location-name">{location.name}</h4>
                                        <p><EnrichedText text={location.description} /></p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )
                })}
            </article>
            <style>{`
                .entity-card h4.location-name {
                    font-family: var(--font-arabic);
                    font-weight: 700;
                    font-size: 1.25rem;
                }
                .entity-card p {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                }
            `}</style>
        </>
    );
};

export default LocationRegistry;