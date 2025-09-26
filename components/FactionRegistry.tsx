
import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { WORLDS } from '../constants';
import { FACTION_DATA_AR } from '../factions';
import EnrichedText from './EnrichedText';

const FactionRegistry: React.FC = () => {
    const { realmSlug } = useParams<{ realmSlug?: string }>();
    const world = useMemo(() => WORLDS.find(w => w.id.toLowerCase() === realmSlug), [realmSlug]);

    useEffect(() => {
        if (world) {
            document.title = `أرشيف: فصائل ${world.name}`;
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

    return (
        <>
            <article dir="rtl">
                <header className="archive-article-header">
                    <div className="header-with-icon">
                        <div className="header-icon" style={{color: world.virtue_color}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                        <div>
                            <h1 dir="rtl">فصائل {world.name}</h1>
                            <p className="article-subtitle">{world.description}</p>
                        </div>
                    </div>
                </header>
                <section className="article-section">
                    <div className="faction-grid">
                        {(FACTION_DATA_AR[world.id] || []).map(faction => (
                            <div key={faction.name_ar} className="faction-card">
                                <h4 style={{ color: world.virtue_color }}>{faction.name_ar}</h4>
                                <div className="faction-details">
                                    <dl>
                                        <dt>الأيديولوجيا الأساسية</dt>
                                        <dd><EnrichedText text={faction.ideology_ar} /></dd>
                                        <dt>الهيكل التنظيمي</dt>
                                        <dd><EnrichedText text={faction.structure_ar} /></dd>
                                        <dt>الدور في الصراع المركزي</dt>
                                        <dd><EnrichedText text={faction.role_in_conflict_ar} /></dd>
                                    </dl>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </article>
            <style>{`
                .header-icon-small {
                    width: 2.5rem;
                    height: 2.5rem;
                    flex-shrink: 0;
                }
                .realm-faction-section {
                    background-color: var(--color-bg);
                    padding: 2rem;
                    border-radius: 8px;
                    margin-bottom: 2rem !important;
                    border: 1px solid var(--archive-border-light);
                }
                .faction-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                    gap: 1.5rem;
                }
                .faction-card {
                    background-color: var(--color-surface);
                    border: 1px solid var(--archive-border);
                    border-radius: 8px;
                    padding: 1.5rem;
                }
                .faction-card h4 {
                    font-family: var(--font-arabic);
                    font-size: 1.75rem;
                    margin-bottom: 1.5rem;
                    font-weight: 700;
                }
                .faction-details dt {
                    font-family: var(--font-arabic);
                    font-weight: 700;
                    font-size: 1rem;
                    color: var(--archive-subheader);
                    margin-bottom: 0.5rem;
                }
                .faction-details dd {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    line-height: 1.7;
                    color: var(--archive-text);
                    margin: 0 0 1.5rem 0;
                    padding-right: 1rem;
                    border-right: 2px solid var(--archive-border-light);
                }
                 .faction-details dd:last-child {
                    margin-bottom: 0;
                 }
            `}</style>
        </>
    );
};

export default FactionRegistry;
