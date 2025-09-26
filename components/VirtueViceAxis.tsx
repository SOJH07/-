import React, { useEffect } from 'react';
import { WORLDS } from '../constants';
import { CORE_CONCEPTS } from '../lore';
import EnrichedText from './EnrichedText';

const VirtueViceAxis: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: محور الفضيلة والرذيلة';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    const ViceIcon = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l2.5 6.5L22 9.5l-5 4.5 1.5 7L12 17.5 5.5 21l1.5-7-5-4.5 7.5-1L12 2z" />
        </svg>
    );

    const VirtueIcon = () => (
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>محور الفضيلة والرذيلة</h1>
                    <p className="article-subtitle">استكشاف الصراعات الفلسفية الأساسية التي تحدد كل عالم.</p>
                </header>
                
                <div className="axis-gallery-container">
                    {WORLDS.map(world => {
                        const concept = CORE_CONCEPTS[world.id];
                        return (
                            <section key={world.id} className="axis-section">
                                <header className="axis-header">
                                    <div className="header-icon" style={{color: world.virtue_color}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                                    <div>
                                        <h2>{world.name}</h2>
                                        <p>{concept ? concept.title : world.description}</p>
                                    </div>
                                </header>
                                <div className="axis-display">
                                    <div className="axis-pole" style={{'--pole-color': world.virtue_color} as React.CSSProperties}>
                                        <VirtueIcon />
                                        <div>
                                            <h3>{world.virtue_ar}</h3>
                                            <span>{world.virtue_en}</span>
                                        </div>
                                    </div>
                                    <div className="axis-divider">
                                        <div className="divider-line"></div>
                                    </div>
                                    <div className="axis-pole" style={{'--pole-color': world.vice_color} as React.CSSProperties}>
                                        <ViceIcon />
                                        <div>
                                            <h3>{world.vice_ar}</h3>
                                            <span>{world.vice_en}</span>
                                        </div>
                                    </div>
                                </div>
                                {concept && (
                                    <div className="axis-concept-summary">
                                        <EnrichedText text={concept.content} />
                                    </div>
                                )}
                            </section>
                        );
                    })}
                </div>
            </article>
            <style>{`
                .axis-gallery-container {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                }
                .axis-section {
                    background-color: var(--color-bg);
                    padding: 2rem;
                    border-radius: 8px;
                    border: 1px solid var(--archive-border-light);
                }
                .axis-header {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }
                .axis-header .header-icon {
                    width: 3rem;
                    height: 3rem;
                    flex-shrink: 0;
                }
                .axis-header h2 {
                    font-size: 2rem;
                    color: var(--color-text-primary);
                }
                .axis-header p {
                    font-family: var(--font-arabic);
                    color: var(--archive-subheader);
                }

                .axis-display {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                }
                .axis-pole {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    border-radius: 6px;
                    background-color: var(--color-surface);
                    border: 1px solid var(--archive-border);
                }
                .axis-pole:last-child {
                    flex-direction: row-reverse;
                    text-align: left;
                }
                .axis-pole svg {
                    width: 2.5rem;
                    height: 2.5rem;
                    color: var(--pole-color);
                    flex-shrink: 0;
                }
                .axis-pole h3 {
                    font-family: var(--font-arabic);
                    font-size: 1.5rem;
                    color: var(--pole-color);
                    margin: 0;
                }
                .axis-pole span {
                    font-family: var(--font-body);
                    font-size: 0.9rem;
                    color: var(--archive-subheader);
                    text-transform: uppercase;
                }

                .axis-divider {
                    flex: 0 0 auto;
                    width: 50px;
                }
                .divider-line {
                    height: 2px;
                    background: var(--archive-border);
                }

                .axis-concept-summary {
                    margin-top: 2rem;
                    padding: 1.5rem;
                    background: var(--color-surface);
                    border-radius: 6px;
                    border: 1px solid var(--archive-border-light);
                    font-family: var(--font-arabic);
                    font-size: 1.1rem;
                    line-height: 1.8;
                }
                 @media (max-width: 768px) {
                    .axis-display {
                        flex-direction: column;
                    }
                     .axis-pole, .axis-pole:last-child {
                        width: 100%;
                     }
                    .axis-divider {
                        width: 100%;
                        height: 30px;
                        display: flex;
                        align-items: center;
                    }
                    .divider-line {
                        width: 100%;
                    }
                }
            `}</style>
        </div>
    );
};

export default VirtueViceAxis;