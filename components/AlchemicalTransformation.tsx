import React, { useEffect } from 'react';
import { WORLDS } from '../constants';
import { ALCHEMICAL_TRANSFORMATION_DATA } from '../codex';
import EnrichedText from './EnrichedText';

const AlchemicalTransformation: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: التحول الكيميائي';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    const svgs: Record<string, React.ReactNode> = {
        Pyrren: (
            <svg viewBox="0 0 100 100">
                <path className="vice-shape" d="M50 10 L55 35 L80 30 L65 50 L90 60 L60 65 L70 90 L50 75 L30 90 L40 65 L10 60 L35 50 L20 30 L45 35 Z" />
                <circle className="virtue-shape" cx="50" cy="50" r="35" />
                <circle className="virtue-glow" cx="50" cy="50" r="35" />
            </svg>
        ),
        Somnis: (
            <svg viewBox="0 0 100 100">
                <text x="50" y="55" textAnchor="middle" fontSize="30" className="vice-shape">GHOST</text>
                <text x="50" y="55" textAnchor="middle" fontSize="30" className="virtue-shape">TRUTH</text>
            </svg>
        ),
        Vaelith: (
            <svg viewBox="0 0 100 100">
                <circle className="pride-main" cx="50" cy="50" r="25" />
                <circle className="pride-orb" cx="20" cy="20" r="8" />
                <circle className="pride-orb" cx="80" cy="30" r="10" />
                <circle className="pride-orb" cx="30" cy="80" r="12" />
                <g className="humility-orbs">
                    <circle cx="50" cy="25" r="10" />
                    <circle cx="71.6" cy="39.1" r="10" />
                    <circle cx="71.6" cy="60.9" r="10" />
                    <circle cx="50" cy="75" r="10" />
                    <circle cx="28.4" cy="60.9" r="10" />
                    <circle cx="28.4" cy="39.1" r="10" />
                </g>
            </svg>
        ),
        Lureth: (
            <svg viewBox="0 0 100 100">
                <defs><path id="lust-path" d="M10 50 C 40 10, 60 90, 90 50" /></defs>
                <circle cx="50" cy="50" r="5" className="lust-center"/>
                <use href="#lust-path" className="vice-shape" />
                <use href="#lust-path" className="vice-shape" transform="rotate(60 50 50)" />
                <use href="#lust-path" className="vice-shape" transform="rotate(120 50 50)" />
                <g className="virtue-shape">
                    <path d="M10 25 L 90 25" />
                    <path d="M10 50 L 90 50" />
                    <path d="M10 75 L 90 75" />
                </g>
            </svg>
        ),
        Choros: (
            <svg viewBox="0 0 100 100">
                <g className="envy-points">
                    <circle cx="30" cy="30" r="5" />
                    <circle cx="70" cy="30" r="5" />
                    <circle cx="30" cy="70" r="5" />
                    <circle cx="70" cy="70" r="5" />
                </g>
                <g className="envy-lines">
                    <path d="M30 30 L 70 70" />
                    <path d="M70 30 L 30 70" />
                    <path d="M30 30 L 70 30" />
                </g>
                <circle className="gratitude-aura" cx="50" cy="50" r="35" />
            </svg>
        ),
        Draven: (
            <svg viewBox="0 0 100 100">
                <g className="sloth-arch">
                    <path d="M20 80 L 30 50" />
                    <path d="M80 80 L 70 50" />
                    <path className="keystone" d="M45 40 L 55 40 L 58 50 L 42 50 Z" />
                </g>
                <path className="perseverance-arch" d="M20 80 C 20 40, 80 40, 80 80" />
            </svg>
        ),
        Malvora: (
            <svg viewBox="0 0 100 100">
                 <circle className="greed-hole" cx="50" cy="50" r="15" />
                 <path className="greed-pull" d="M50 50 L 10 10" />
                 <path className="greed-pull" d="M50 50 L 90 20" />
                 <path className="greed-pull" d="M50 50 L 20 85" />
                 <path className="greed-pull" d="M50 50 L 80 90" />
                 <g className="integrity-core">
                    <circle cx="50" cy="50" r="10" />
                    <circle className="integrity-glow" cx="50" cy="50" r="10" />
                 </g>
            </svg>
        ),
        Nihyra: (
            <svg viewBox="0 0 100 100">
                <defs>
                    <filter id="noise">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch"/>
                    </filter>
                </defs>
                <rect className="emptiness-noise" x="10" y="10" width="80" height="80" filter="url(#noise)" />
                <circle className="serenity-orb" cx="50" cy="50" r="35" />
            </svg>
        )
    };

    return (
        <div className="card archive-content">
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>التحول الكيميائي</h1>
                    <p className="article-subtitle">مخططات بيانية متحركة توضح العملية الميتافيزيقية لتحويل الرذيلة إلى فضيلة.</p>
                </header>

                <div className="alchemy-gallery">
                    {WORLDS.map(world => {
                        const data = ALCHEMICAL_TRANSFORMATION_DATA[world.id];
                        if (!data) return null;

                        return (
                            <div key={world.id} className="alchemy-card" style={{ '--realm-accent-color': world.virtue_color, '--realm-vice-color': world.vice_color } as React.CSSProperties}>
                                <div className="alchemy-infographic">
                                    {svgs[world.id]}
                                </div>
                                <div className="alchemy-text">
                                    <h3 className="alchemy-title">{data.title}</h3>
                                    <p className="alchemy-description">
                                        <EnrichedText text={data.description} />
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </article>
            <style>{`
                .alchemy-gallery {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                }
                .alchemy-card {
                    display: grid;
                    grid-template-columns: 200px 1fr;
                    align-items: center;
                    gap: 2rem;
                    background-color: var(--color-bg);
                    padding: 2rem;
                    border-radius: 8px;
                    border: 1px solid var(--archive-border-light);
                }
                .alchemy-infographic {
                    width: 200px;
                    height: 200px;
                    border: 1px solid var(--archive-border);
                    border-radius: 8px;
                    background: var(--color-surface);
                    padding: 1rem;
                }
                .alchemy-infographic svg {
                    width: 100%;
                    height: 100%;
                    overflow: visible;
                }
                .alchemy-title {
                    font-family: var(--font-arabic);
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--color-text-primary);
                    margin-bottom: 1rem;
                }
                .alchemy-description {
                    font-family: var(--font-arabic);
                    font-size: 1.1rem;
                    line-height: 1.8;
                }

                /* --- Animations --- */
                .alchemy-card svg * {
                    transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
                }

                /* Pyrren */
                .alchemy-card .vice-shape { fill: var(--realm-vice-color); }
                .alchemy-card .virtue-shape, .alchemy-card .virtue-glow { fill: var(--realm-accent-color); opacity: 0; }
                .alchemy-card:hover .vice-shape { transform-origin: 50% 50%; transform: scale(0.5); opacity: 0; }
                .alchemy-card:hover .virtue-shape { opacity: 1; }
                .alchemy-card:hover .virtue-glow { opacity: 0.5; animation: pulse 2s infinite ease-in-out; }

                /* Somnis */
                .alchemy-card .vice-shape { fill: var(--archive-subheader); opacity: 0.3; }
                .alchemy-card .virtue-shape { fill: var(--realm-accent-color); opacity: 0; }
                .alchemy-card:hover .vice-shape { opacity: 0; }
                .alchemy-card:hover .virtue-shape { opacity: 1; filter: drop-shadow(0 0 5px var(--realm-accent-color)); }

                /* Vaelith */
                .alchemy-card .pride-main { fill: var(--realm-vice-color); }
                .alchemy-card .pride-orb { fill: var(--archive-subheader); }
                .alchemy-card .humility-orbs { opacity: 0; }
                .alchemy-card .humility-orbs circle { fill: var(--realm-accent-color); }
                .alchemy-card:hover .pride-main { transform-origin: 50% 50%; transform: scale(0.4); }
                .alchemy-card:hover .pride-orb { opacity: 0; }
                .alchemy-card:hover .humility-orbs { opacity: 1; }

                /* Lureth */
                .alchemy-card .lust-center { fill: var(--realm-vice-color); }
                .alchemy-card #lust-path { stroke: var(--archive-subheader); stroke-width: 2; fill: none; }
                .alchemy-card .virtue-shape path { stroke: var(--realm-accent-color); stroke-width: 3; opacity: 0; transform: scaleX(0); transform-origin: 50% 50%; }
                .alchemy-card:hover .lust-center { transform: scale(0); }
                .alchemy-card:hover #lust-path { stroke-dasharray: 5; stroke-dashoffset: 20; animation: dash 2s linear infinite; opacity: 0.2; }
                .alchemy-card:hover .virtue-shape path { opacity: 1; transform: scaleX(1); }
                .alchemy-card:hover .virtue-shape path:nth-child(2) { transition-delay: 0.1s; }
                .alchemy-card:hover .virtue-shape path:nth-child(3) { transition-delay: 0.2s; }

                /* Choros */
                .alchemy-card .envy-points circle { fill: var(--archive-subheader); }
                .alchemy-card .envy-lines path { stroke: var(--realm-vice-color); stroke-width: 1; }
                .alchemy-card .gratitude-aura { stroke: var(--realm-accent-color); fill: none; stroke-width: 2; opacity: 0; transform-origin: 50% 50%; transform: scale(0.5); }
                .alchemy-card:hover .envy-lines { opacity: 0; }
                .alchemy-card:hover .envy-points circle:nth-child(1) { transform: translate(20px, 20px); }
                .alchemy-card:hover .envy-points circle:nth-child(2) { transform: translate(-20px, 20px); }
                .alchemy-card:hover .envy-points circle:nth-child(3) { transform: translate(20px, -20px); }
                .alchemy-card:hover .envy-points circle:nth-child(4) { transform: translate(-20px, -20px); }
                .alchemy-card:hover .gratitude-aura { opacity: 1; transform: scale(1); filter: drop-shadow(0 0 5px var(--realm-accent-color)); }

                /* Draven */
                .alchemy-card .sloth-arch path { fill: var(--archive-subheader); }
                .alchemy-card .sloth-arch .keystone { fill: var(--realm-vice-color); }
                .alchemy-card .perseverance-arch { fill: none; stroke: var(--realm-accent-color); stroke-width: 4; stroke-dasharray: 200; stroke-dashoffset: 200; }
                .alchemy-card:hover .sloth-arch { opacity: 0; }
                .alchemy-card:hover .perseverance-arch { stroke-dashoffset: 0; }

                /* Malvora */
                .alchemy-card .greed-hole { fill: var(--realm-vice-color); }
                .alchemy-card .greed-pull { stroke: var(--archive-subheader); stroke-width: 1; transform-origin: 50% 50%; }
                .alchemy-card .integrity-core { opacity: 0; }
                .alchemy-card .integrity-core circle { fill: var(--realm-accent-color); }
                .alchemy-card .integrity-glow { animation: pulse 2s infinite ease-in-out; }
                .alchemy-card:hover .greed-hole { transform: scale(0); }
                .alchemy-card:hover .greed-pull:nth-child(2) { transform: rotate(180deg) translateX(40px); opacity: 0; }
                .alchemy-card:hover .greed-pull:nth-child(3) { transform: rotate(180deg) translateX(40px); opacity: 0; transition-delay: 0.1s; }
                .alchemy-card:hover .greed-pull:nth-child(4) { transform: rotate(180deg) translateX(40px); opacity: 0; transition-delay: 0.2s; }
                .alchemy-card:hover .greed-pull:nth-child(5) { transform: rotate(180deg) translateX(40px); opacity: 0; transition-delay: 0.3s; }
                .alchemy-card:hover .integrity-core { opacity: 1; transition-delay: 0.4s; }

                /* Nihyra */
                .alchemy-card .emptiness-noise { fill: var(--archive-subheader); opacity: 0.5; }
                .alchemy-card .serenity-orb { fill: var(--realm-accent-color); opacity: 0; transform-origin: 50% 50%; transform: scale(0.5); }
                .alchemy-card:hover .emptiness-noise { opacity: 0; }
                .alchemy-card:hover .serenity-orb { opacity: 1; transform: scale(1); filter: drop-shadow(0 0 10px var(--realm-accent-color)); }
                
                @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 0.3; } }
                @keyframes dash { to { stroke-dashoffset: 0; } }

                @media (max-width: 768px) {
                    .alchemy-card {
                        grid-template-columns: 1fr;
                        text-align: center;
                    }
                    .alchemy-infographic {
                        margin: 0 auto;
                    }
                }
            `}</style>
        </div>
    );
};

export default AlchemicalTransformation;