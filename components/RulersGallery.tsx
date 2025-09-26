import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WORLDS } from '../constants';
import { lorePack, entity_lore_ar } from '../lore';
import EnrichedText, { parseArabicLore } from './EnrichedText';

const RulersGallery: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: معرض الحكام';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>معرض الحكام</h1>
                    <p className="article-subtitle">نظرة مقارنة على الهياكل القيادية الثلاثية للعوالم الثمانية.</p>
                </header>
                
                <div className="rulers-gallery-container">
                    {WORLDS.map(world => {
                        const worldRegistry = lorePack.lore_pack.registry[world.id as keyof typeof lorePack.lore_pack.registry];
                        if (!worldRegistry || !worldRegistry.ruler_triptych) return null;

                        return (
                            <section key={world.id} className="realm-ruler-section" style={{'--realm-accent-color': world.virtue_color} as React.CSSProperties}>
                                <header className="realm-ruler-header">
                                    <div className="header-icon" dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                                    <h2>{world.name}</h2>
                                </header>
                                <div className="ruler-triptych-grid">
                                    {worldRegistry.ruler_triptych.map(name => {
                                        const lore = entity_lore_ar[world.id as keyof typeof entity_lore_ar]?.[name] || "لا يوجد وصف متوفر.";
                                        const { title: loreTitle, description } = parseArabicLore(lore);
                                        const shortName = name.split(' — ')[0];

                                        return (
                                            <div key={name} className="entity-card">
                                                <h5>{shortName}</h5>
                                                {loreTitle && <h6>{loreTitle}</h6>}
                                                <p><EnrichedText text={description} /></p>
                                            </div>
                                        );
                                    })}
                                </div>
                                <Link to={`/archive/realms/${world.id.toLowerCase()}/character-registry`} className="view-full-registry-link">
                                    عرض سجل الشخصيات الكامل
                                </Link>
                            </section>
                        );
                    })}
                </div>
            </article>
            <style>{`
                .rulers-gallery-container {
                    display: flex;
                    flex-direction: column;
                    gap: 3rem;
                }
                .realm-ruler-section {
                    background-color: var(--color-bg);
                    padding: 2rem;
                    border-radius: 8px;
                    border: 1px solid var(--archive-border-light);
                }
                .realm-ruler-header {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                    padding-bottom: 1.5rem;
                    border-bottom: 1px solid var(--archive-border-light);
                }
                .realm-ruler-header .header-icon {
                    width: 3rem;
                    height: 3rem;
                    color: var(--realm-accent-color);
                }
                .realm-ruler-header h2 {
                    font-size: 2.5rem;
                    color: var(--color-text-primary);
                }
                .ruler-triptych-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 1.5rem;
                }

                .entity-card h5 {
                    font-family: var(--font-display);
                    font-size: 1.4rem;
                    color: var(--realm-accent-color, var(--archive-header));
                    margin-bottom: 0.25rem;
                }
                .entity-card h6 {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    color: var(--archive-subheader);
                    font-weight: normal;
                    margin-top: 0;
                    margin-bottom: 1rem;
                }
                .entity-card p {
                    font-size: 1rem;
                    line-height: 1.7;
                    font-family: var(--font-arabic);
                    flex-grow: 1;
                }
                .view-full-registry-link {
                    display: block;
                    margin-top: 2rem;
                    text-align: center;
                    font-weight: 700;
                    color: var(--archive-subheader);
                    text-decoration: none;
                }
                .view-full-registry-link:hover {
                    color: var(--realm-accent-color);
                }
            `}</style>
        </div>
    );
};

export default RulersGallery;
