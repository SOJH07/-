
import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { WORLDS } from '../constants';
import { SOCIETY_DATA_AR } from '../society';
import EnrichedText from './EnrichedText';

const SocialHierarchy: React.FC = () => {
    const { realmSlug } = useParams<{ realmSlug?: string }>();
    const world = useMemo(() => WORLDS.find(w => w.id.toLowerCase() === realmSlug), [realmSlug]);

    useEffect(() => {
        if (world) {
            document.title = `أرشيف: الهيكل الاجتماعي - ${world.name}`;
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

    const society = SOCIETY_DATA_AR[world.id];

    if (!society) {
         return (
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>لا توجد بيانات مجتمعية</h1>
                    <p className="article-subtitle">لم يتم تحديد الهيكل الاجتماعي لهذا العالم بعد.</p>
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
                            <h1 dir="rtl">الهيكل الاجتماعي والمذاهب</h1>
                            <p className="article-subtitle">{world.name} — {world.description}</p>
                        </div>
                    </div>
                </header>
                <section className="article-section society-overview">
                    <h3 className="article-section-title">{society.name_ar}</h3>
                    <blockquote className="society-doctrine">
                        <EnrichedText text={society.doctrine_ar} />
                    </blockquote>
                </section>

                <section className="article-section">
                    <div className="blueprint-container">
                        <div className="blueprint-row">
                            <h4>نظام الحكم</h4>
                            <p><EnrichedText text={society.governance_ar} /></p>
                        </div>
                        <div className="blueprint-row">
                            <h4>الأعراف والتقاليد</h4>
                            <p><EnrichedText text={society.cultural_notes_ar} /></p>
                        </div>
                    </div>
                </section>

                <section className="article-section">
                    <h3 className="article-section-title">التسلسل الهرمي الاجتماعي</h3>
                     <div className="hierarchy-grid">
                        {society.hierarchy_ar.map(tier => (
                            <div key={tier.name_ar} className="tier-card">
                                <h4 style={{ color: world.virtue_color }}>{tier.name_ar}</h4>
                                <div className="tier-details">
                                    <dl>
                                        <dt>الدور في المجتمع</dt>
                                        <dd><EnrichedText text={tier.role_ar} /></dd>
                                        <dt>التبرير الفلسفي</dt>
                                        <dd><EnrichedText text={tier.justification_ar} /></dd>
                                    </dl>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </article>
            <style>{`
                .society-overview {
                    background-color: var(--color-bg);
                    padding: 2rem;
                    border-radius: 8px;
                    margin-bottom: 2rem !important;
                    border: 1px solid var(--archive-border-light);
                }
                .society-doctrine {
                    margin: 1rem 0 0 0;
                    padding: 1rem 1.5rem;
                    border-right: 4px solid var(--realm-accent-color, var(--archive-header));
                    background: var(--color-surface);
                    font-size: 1.1rem;
                    font-style: italic;
                    line-height: 1.8;
                    font-family: var(--font-arabic);
                }
                .hierarchy-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }
                .tier-card {
                    background-color: var(--color-surface);
                    border: 1px solid var(--archive-border);
                    border-radius: 8px;
                    padding: 1.5rem 2rem;
                }
                .tier-card h4 {
                    font-family: var(--font-arabic);
                    font-weight: 700;
                    font-size: 1.75rem;
                    margin-bottom: 1.5rem;
                }
                .tier-details dt {
                    font-family: var(--font-arabic);
                    font-weight: 700;
                    font-size: 1rem;
                    color: var(--archive-subheader);
                    margin-bottom: 0.5rem;
                }
                .tier-details dd {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    line-height: 1.7;
                    color: var(--archive-text);
                    margin: 0 0 1.5rem 0;
                    padding-right: 1rem;
                    border-right: 2px solid var(--archive-border-light);
                }
                 .tier-details dd:last-child {
                    margin-bottom: 0;
                 }
            `}</style>
        </>
    );
};

export default SocialHierarchy;
