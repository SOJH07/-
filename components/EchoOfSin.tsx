import React, { useEffect } from 'react';
import { WORLDS } from '../constants';
import { ECHO_OF_SIN_DATA } from '../codex';
import EnrichedText from './EnrichedText';

const EchoOfSin: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: صدى الخطيئة';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-destructive)');
    }, []);

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>صدى الخطيئة</h1>
                    <p className="article-subtitle">معرض فني للعواقب النهائية إذا انتصرت الرذيلة بشكل كامل في كل عالم.</p>
                </header>

                <div className="echo-gallery">
                    {WORLDS.map(world => {
                        const data = ECHO_OF_SIN_DATA[world.id];
                        if (!data) return null;

                        return (
                            <div key={world.id} className="echo-card" style={{ '--realm-accent-color': world.vice_color } as React.CSSProperties}>
                                <div className="echo-card-header">
                                    <div className="header-icon-small" dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                                    <div>
                                        <h3 className="echo-card-title">{world.name}</h3>
                                        <p className="echo-card-subtitle">{world.vice_ar}</p>
                                    </div>
                                </div>
                                <div className="echo-card-body">
                                    <h4 className="echo-scene-title">{data.title}</h4>
                                    <p className="echo-scene-description"><EnrichedText text={data.scene} /></p>
                                    <blockquote className="echo-commentary">
                                        <EnrichedText text={data.commentary} />
                                    </blockquote>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </article>
            <style>{`
                .echo-gallery {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: 1.5rem;
                }
                .echo-card {
                    background-color: var(--color-bg);
                    border: 1px solid var(--archive-border-light);
                    border-left: 4px solid var(--realm-accent-color);
                    border-radius: 8px;
                    display: flex;
                    flex-direction: column;
                    transition: all 0.2s ease-out;
                }
                .echo-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 5px 20px -5px color-mix(in srgb, var(--realm-accent-color) 20%, transparent);
                }
                .echo-card-header {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem 1.5rem;
                    border-bottom: 1px solid var(--archive-border-light);
                }
                .header-icon-small {
                    width: 2.5rem;
                    height: 2.5rem;
                    flex-shrink: 0;
                    color: var(--realm-accent-color);
                }
                .echo-card-title {
                    font-family: var(--font-display);
                    font-size: 1.5rem;
                    color: var(--color-text-primary);
                }
                .echo-card-subtitle {
                    font-family: var(--font-arabic);
                    color: var(--archive-subheader);
                    font-size: 1rem;
                }
                .echo-card-body {
                    padding: 1.5rem;
                    flex-grow: 1;
                    display: flex;
                    flex-direction: column;
                }
                .echo-scene-title {
                    font-family: var(--font-arabic);
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: var(--realm-accent-color);
                    margin-bottom: 1rem;
                }
                .echo-scene-description {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    line-height: 1.8;
                    flex-grow: 1;
                    margin-bottom: 1.5rem;
                }
                .echo-commentary {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    font-style: italic;
                    color: var(--archive-subheader);
                    margin: 0;
                    padding: 1rem;
                    border-top: 1px solid var(--archive-border-light);
                    background-color: var(--color-surface);
                    border-radius: 0 0 4px 4px;
                }
            `}</style>
        </div>
    );
};

export default EchoOfSin;