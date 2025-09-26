import React, { useEffect } from 'react';
import { WORLDS } from '../constants';
import { ARCHETYPE_DATA } from '../archetypes';
import EnrichedText from './EnrichedText';

const CharacterArchetypes: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: سجل النماذج الشخصية';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    const archetypeTranslations: Record<string, string> = {
        ruler: "الحاكم",
        inhabitant: "السكان",
        army: "الجيش",
        elite: "النخبة"
    };

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>سجل النماذج الشخصية</h1>
                    <p className="article-subtitle">تحليل مقارن للنماذج الأساسية التي تشكل مجتمعات العوالم الثمانية.</p>
                </header>
                
                <div className="archetype-gallery-container">
                    {WORLDS.map(world => {
                        const worldArchetypes = ARCHETYPE_DATA[world.id];
                        if (!worldArchetypes) return null;

                        return (
                            <section key={world.id} className="realm-archetype-section" style={{'--realm-accent-color': world.virtue_color} as React.CSSProperties}>
                                <header className="realm-archetype-header">
                                    <div className="header-icon" dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                                    <h2>{world.name}</h2>
                                </header>
                                <div className="archetype-grid">
                                    {Object.entries(worldArchetypes).map(([type, data]) => (
                                        <div key={type} className="archetype-card">
                                            <h4>{archetypeTranslations[type]}</h4>
                                            <dl>
                                                <dt>المظهر</dt>
                                                <dd><EnrichedText text={data.appearance_ar} /></dd>
                                                <dt>الدور الاجتماعي</dt>
                                                <dd><EnrichedText text={data.role_ar} /></dd>
                                                <dt>الدوافع النفسية</dt>
                                                <dd><EnrichedText text={data.motivations_ar} /></dd>
                                            </dl>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </article>
            <style>{`
                .archetype-gallery-container {
                    display: flex;
                    flex-direction: column;
                    gap: 3rem;
                }
                .realm-archetype-section {
                    background-color: var(--color-bg);
                    padding: 2rem;
                    border-radius: 8px;
                    border: 1px solid var(--archive-border-light);
                }
                .realm-archetype-header {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                    padding-bottom: 1.5rem;
                    border-bottom: 1px solid var(--archive-border-light);
                }
                .realm-archetype-header .header-icon {
                    width: 3rem;
                    height: 3rem;
                    color: var(--realm-accent-color);
                }
                .realm-archetype-header h2 {
                    font-size: 2.5rem;
                    color: var(--color-text-primary);
                }
                .archetype-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 1.5rem;
                }
                .archetype-card {
                    background-color: var(--color-surface);
                    border: 1px solid var(--archive-border);
                    border-radius: 8px;
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                }
                .archetype-card h4 {
                    font-family: var(--font-arabic);
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--realm-accent-color);
                    margin-bottom: 1.5rem;
                }
                .archetype-card dl dt {
                    font-family: var(--font-arabic);
                    font-weight: 700;
                    font-size: 1rem;
                    color: var(--archive-subheader);
                    margin-bottom: 0.5rem;
                }
                .archetype-card dl dd {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    line-height: 1.7;
                    color: var(--archive-text);
                    margin: 0 0 1.5rem 0;
                    padding-right: 1rem;
                    border-right: 2px solid var(--archive-border-light);
                }
                 .archetype-card dl dd:last-child {
                    margin-bottom: 0;
                 }
            `}</style>
        </div>
    );
};

export default CharacterArchetypes;