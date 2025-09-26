import React, { useEffect, useState } from 'react';
import { WORLDS } from '../constants';
import { VIRTUE_VICE_SIGIL_PROMPTS } from '../lore';
import CodeBlock from './CodeBlock';
import EnrichedText from './EnrichedText';

const LogosAndSigils: React.FC = () => {
    const [openWorld, setOpenWorld] = useState<string | null>(WORLDS[0].id);

    useEffect(() => {
        document.title = 'أرشيف: الشعارات والرموز';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    const handleToggleWorld = (worldId: string) => {
        setOpenWorld(prev => (prev === worldId ? null : worldId));
    };

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>الشعارات والرموز</h1>
                    <p className="article-subtitle">مجموعة من الموجهات المفاهيمية لتوليد رموز الفضائل والرذائل لكل عالم.</p>
                </header>
                
                <div className="sigil-accordion">
                    {WORLDS.map(world => {
                        const sigilPrompts = VIRTUE_VICE_SIGIL_PROMPTS[world.id];
                        if (!sigilPrompts) return null;
                        
                        const isOpen = openWorld === world.id;

                        return (
                            <div key={world.id} className="sigil-accordion-item">
                                <button
                                    onClick={() => handleToggleWorld(world.id)}
                                    className="sigil-accordion-header"
                                    aria-expanded={isOpen}
                                    style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}
                                >
                                    <div className="sigil-header-content">
                                        <div className="header-icon-small" dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                                        <span>{world.name}</span>
                                    </div>
                                    <svg xmlns="http://www.w3.org/2000/svg" className={`accordion-arrow ${isOpen ? 'open' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                                </button>
                                {isOpen && (
                                    <div className="sigil-accordion-content">
                                        <div className="sigil-prompt-pair">
                                            {/* Virtue Sigil */}
                                            <div className="sigil-prompt-card">
                                                <h4 className="sigil-type-title" style={{ color: world.virtue_color }}>رمز الفضيلة: {world.virtue_ar}</h4>
                                                <div className="sigil-commentary"><EnrichedText text={sigilPrompts.virtue.arabic_commentary} /></div>
                                                <CodeBlock code={JSON.stringify(JSON.parse(sigilPrompts.virtue.json_prompt), null, 2)} />
                                            </div>
                                            {/* Vice Sigil */}
                                            <div className="sigil-prompt-card">
                                                <h4 className="sigil-type-title" style={{ color: world.vice_color }}>رمز الرذيلة: {world.vice_ar}</h4>
                                                <div className="sigil-commentary"><EnrichedText text={sigilPrompts.vice.arabic_commentary} /></div>
                                                <CodeBlock code={JSON.stringify(JSON.parse(sigilPrompts.vice.json_prompt), null, 2)} />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </article>
            <style>{`
                .sigil-accordion {
                    border: 1px solid var(--archive-border);
                    border-radius: 8px;
                    overflow: hidden;
                }
                .sigil-accordion-item:not(:last-child) {
                    border-bottom: 1px solid var(--archive-border);
                }
                .sigil-accordion-header {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 1.5rem;
                    background-color: var(--color-surface);
                    border: none;
                    cursor: pointer;
                    text-align: right;
                    transition: all 0.2s ease;
                    font-family: var(--font-display);
                    font-size: 1.5rem;
                    color: var(--color-text-primary);
                }
                .sigil-accordion-header:hover {
                    background-color: var(--color-bg);
                    color: var(--realm-accent-color);
                }
                .sigil-header-content {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                .header-icon-small {
                    width: 2rem;
                    height: 2rem;
                }
                .accordion-arrow {
                    height: 1.25rem;
                    width: 1.25rem;
                    color: var(--archive-subheader);
                    transition: transform 0.3s ease;
                }
                .accordion-arrow.open {
                    transform: rotate(180deg);
                }
                .sigil-accordion-content {
                    background-color: var(--color-bg);
                    padding: 1.5rem;
                }
                .sigil-prompt-pair {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1.5rem;
                }
                .sigil-prompt-card {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .sigil-type-title {
                    font-family: var(--font-arabic);
                    font-size: 1.25rem;
                    font-weight: 700;
                    padding-bottom: 0.75rem;
                    border-bottom: 1px solid var(--archive-border-light);
                }
                .sigil-commentary {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    line-height: 1.7;
                    background: var(--color-surface);
                    padding: 1rem;
                    border-radius: 6px;
                    border: 1px solid var(--archive-border-light);
                    flex-grow: 1;
                }
                .sigil-prompt-card .code-block {
                    min-height: 400px;
                }
                @media (max-width: 900px) {
                    .sigil-prompt-pair {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default LogosAndSigils;