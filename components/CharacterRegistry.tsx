import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { WORLDS } from '../constants';
import { lorePack, entity_lore } from '../lore';
import EnrichedText, { parseArabicLore } from './EnrichedText';
import type { World } from '../types';


const CharacterGroup: React.FC<{
    world: World;
    title: string;
    characterNames: string[];
}> = ({ world, title, characterNames }) => {
    if (!characterNames || characterNames.length === 0) return null;

    return (
        <section className="article-section">
            <h4 className="character-group-title">{title}</h4>
            <div className="entity-grid">
                {characterNames.map(name => {
                    const lore = entity_lore[world.id as keyof typeof entity_lore]?.[name];
                    if (!lore) return null;

                    const { title: loreTitle, description } = parseArabicLore(lore);
                    const shortName = name.split(' — ')[0];

                    return (
                        <div key={name} className="entity-card" style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}>
                            <h5>{shortName}</h5>
                            {loreTitle && <h6>{loreTitle}</h6>}
                            <p><EnrichedText text={description} /></p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};


const CharacterRegistry: React.FC = () => {
    const { realmSlug } = useParams<{ realmSlug?: string }>();
    const world = useMemo(() => WORLDS.find(w => w.id.toLowerCase() === realmSlug), [realmSlug]);

    useEffect(() => {
        if (world) {
            document.title = `أرشيف: سجل شخصيات ${world.name}`;
            document.documentElement.style.setProperty('--realm-accent-color', world.virtue_color);
        }
    }, [world]);

    const registry = lorePack.lore_pack.registry;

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
                            <h1 dir="rtl">سجل شخصيات {world.name}</h1>
                            <p className="article-subtitle">{world.description}</p>
                        </div>
                    </div>
                </header>
                
                <CharacterGroup world={world} title="الحاكم وأجنحته" characterNames={registry[world.id as keyof typeof registry].ruler_triptych} />
                <CharacterGroup world={world} title="السكان" characterNames={registry[world.id as keyof typeof registry].inhabitants} />
                <CharacterGroup world={world} title="الجيش" characterNames={registry[world.id as keyof typeof registry].army} />
                <CharacterGroup world={world} title="النخبة" characterNames={registry[world.id as keyof typeof registry].elites} />

            </article>
            <style>{`
                .header-icon-small {
                    width: 2.5rem;
                    height: 2.5rem;
                    flex-shrink: 0;
                }
                .character-group-title {
                    font-family: var(--font-arabic);
                    font-size: 1.5rem;
                    color: var(--archive-subheader);
                    margin-bottom: 1.5rem;
                    padding-bottom: 0.5rem;
                    border-bottom: 1px solid var(--archive-border-light);
                }
                .entity-card h5 { /* Name */
                    font-family: var(--font-display);
                    font-size: 1.4rem;
                    color: var(--realm-accent-color, var(--archive-header));
                    margin-bottom: 0.25rem;
                }
                .entity-card h5.location-name {
                    font-family: var(--font-arabic);
                }
                .entity-card h6 { /* Title */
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
            `}</style>
        </>
    );
};

export default CharacterRegistry;