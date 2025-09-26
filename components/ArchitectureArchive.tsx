import React, { useEffect } from 'react';
import { WORLDS } from '../constants';
import { ARCHITECTURE_DATA } from '../codex';
import EnrichedText from './EnrichedText';

const ArchitectureArchive: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: موسوعة العمارة';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>موسوعة العمارة</h1>
                    <p className="article-subtitle">استعراض مقارن للأنماط المعمارية والمواد الأساسية في العوالم الثمانية.</p>
                </header>
                
                <div className="architecture-gallery">
                    {WORLDS.map(world => {
                        const data = ARCHITECTURE_DATA[world.id];
                        if (!data) return null;

                        return (
                            <div key={world.id} className="architecture-card" style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}>
                                <div className="architecture-card-header">
                                    <div className="header-icon-small" dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                                    <div>
                                        <h3 className="architecture-card-title">{world.name}</h3>
                                        <p className="architecture-card-subtitle">{data.title}</p>
                                    </div>
                                </div>
                                <div className="architecture-card-body">
                                    <dl>
                                        <dt>النمط المعماري</dt>
                                        <dd><EnrichedText text={data.style} /></dd>
                                        <dt>المواد الأساسية</dt>
                                        <dd><EnrichedText text={data.materials} /></dd>
                                    </dl>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </article>
            <style>{`
                .architecture-gallery {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }
                .architecture-card {
                    background-color: var(--color-bg);
                    border: 1px solid var(--archive-border-light);
                    border-left: 4px solid var(--realm-accent-color);
                    border-radius: 8px;
                    overflow: hidden;
                    transition: all 0.2s ease-out;
                }
                 .architecture-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 5px 20px -5px color-mix(in srgb, var(--realm-accent-color) 20%, transparent);
                }
                .architecture-card-header {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem 1.5rem;
                    border-bottom: 1px solid var(--archive-border-light);
                    background-color: var(--color-surface);
                }
                .header-icon-small {
                    width: 2.5rem;
                    height: 2.5rem;
                    flex-shrink: 0;
                    color: var(--realm-accent-color);
                }
                .architecture-card-title {
                    font-family: var(--font-display);
                    font-size: 1.5rem;
                    color: var(--color-text-primary);
                }
                .architecture-card-subtitle {
                    font-family: var(--font-body);
                    color: var(--archive-subheader);
                    font-size: 1rem;
                    font-weight: 600;
                }
                .architecture-card-body {
                    padding: 1.5rem;
                }
                .architecture-card-body dl dt {
                    font-family: var(--font-arabic);
                    font-weight: 700;
                    font-size: 1rem;
                    color: var(--archive-subheader);
                    margin-bottom: 0.5rem;
                }
                 .architecture-card-body dl dd {
                    font-family: var(--font-body);
                    font-size: 1rem;
                    line-height: 1.7;
                    color: var(--archive-text);
                    margin: 0 0 1.5rem 0;
                    padding-right: 1rem;
                    border-right: 2px solid var(--archive-border-light);
                 }
                 .architecture-card-body dl dd:last-child {
                    margin-bottom: 0;
                 }
            `}</style>
        </div>
    );
};

export default ArchitectureArchive;