import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { WORLDS } from '../constants';
import { BESTIARY_DATA } from '../bestiary';

const BestiaryRegistry: React.FC = () => {
    const { realmSlug } = useParams<{ realmSlug?: string }>();
    const world = useMemo(() => WORLDS.find(w => w.id.toLowerCase() === realmSlug), [realmSlug]);

    useEffect(() => {
        if (world) {
            document.title = `أرشيف: سجل الكائنات والنباتات - ${world.name}`;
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

    const worldBestiary = BESTIARY_DATA[world.id] || [];
    const creatures = worldBestiary.filter(entry => entry.type === 'creature');
    const flora = worldBestiary.filter(entry => entry.type === 'flora');

    return (
        <article dir="rtl" className="bestiary-registry-article">
            <header className="archive-article-header">
                <div className="header-with-icon">
                    <div className="header-icon" style={{color: world.virtue_color}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                    <div>
                        <h1 dir="rtl">سجل الكائنات والنباتات</h1>
                        <p className="article-subtitle">{world.name} — {world.description}</p>
                    </div>
                </div>
            </header>
            
            <section className="article-section">
                <h3 className="article-section-title">الكائنات</h3>
                <div className="entity-grid">
                    {creatures.map(entry => (
                        <div key={entry.name} className="entity-card" style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}>
                            <h4>{entry.name}</h4>
                            <p>{entry.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="article-section">
                <h3 className="article-section-title">النباتات</h3>
                 <div className="entity-grid">
                    {flora.map(entry => (
                        <div key={entry.name} className="entity-card" style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}>
                            <h4>{entry.name}</h4>
                            <p>{entry.description}</p>
                        </div>
                    ))}
                </div>
            </section>
            <style>{`
                .bestiary-registry-article .entity-card h4 {
                    font-family: var(--font-arabic);
                    font-weight: 700;
                    font-size: 1.25rem;
                }
                .bestiary-registry-article .entity-card p {
                    /* The description is in English, so we override the default arabic font */
                    font-family: var(--font-body);
                    font-size: 1rem;
                    text-align: left;
                    direction: ltr;
                }
            `}</style>
        </article>
    );
};

export default BestiaryRegistry;