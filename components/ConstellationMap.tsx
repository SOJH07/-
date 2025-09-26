import React, { useState, useMemo } from 'react';
import type { World } from '../types';

const sigilPositions = [
    { top: '20%', left: '25%' }, // Pyrren
    { top: '15%', left: '60%' }, // Somnis
    { top: '35%', left: '80%' }, // Vaelith
    { top: '55%', left: '15%' }, // Lureth
    { top: '75%', left: '30%' }, // Choros
    { top: '60%', left: '55%' }, // Draven
    { top: '85%', left: '75%' }, // Malvora
    { top: '40%', left: '40%' }, // Nihyra
];

const connections = [
    [0, 1], [0, 3], [0, 7], // Pyrren
    [1, 2], [1, 7],         // Somnis
    [2, 6],                 // Vaelith
    [3, 4],                 // Lureth
    [4, 5],                 // Choros
    [5, 6], [5, 7],         // Draven
];

interface ConstellationMapProps {
    allWorlds: World[];
    visibleWorlds: World[];
    hoveredWorld: World | null;
    onWorldHover: (world: World | null) => void;
    onWorldClick: (world: World) => void;
}

const ConstellationMap: React.FC<ConstellationMapProps> = ({ allWorlds, visibleWorlds, hoveredWorld, onWorldHover, onWorldClick }) => {
    const [activeConnections, setActiveConnections] = useState<string[]>([]);
    
    const visibleWorldIds = useMemo(() => new Set(visibleWorlds.map(w => w.id)), [visibleWorlds]);
    const hasActiveFilter = allWorlds.length !== visibleWorlds.length;

    const handleMouseEnter = (world: World) => {
        onWorldHover(world);
        const worldIndex = allWorlds.findIndex(w => w.id === world.id);
        const connectedIds = connections
            .filter(c => c[0] === worldIndex || c[1] === worldIndex)
            .flatMap(c => [allWorlds[c[0]].id, allWorlds[c[1]].id])
            .filter(id => id !== world.id);
        setActiveConnections([...new Set(connectedIds)]);
    };

    const handleMouseLeave = () => {
        onWorldHover(null);
        setActiveConnections([]);
    };

    const getNodeClass = (world: World) => {
        const worldId = world.id;
        if (hasActiveFilter && !visibleWorldIds.has(worldId)) {
            return 'is-filtered-out';
        }
    
        if (!hoveredWorld) return 'is-visible';
        if (worldId === hoveredWorld.id) return 'active is-visible';
        if (activeConnections.includes(worldId)) return 'connected is-visible';
        return 'inactive is-visible';
    };

    const getLineClass = (startWorld: World, endWorld: World) => {
        if (hasActiveFilter && (!visibleWorldIds.has(startWorld.id) || !visibleWorldIds.has(endWorld.id))) {
            return 'is-filtered-out';
        }
        
        if (!hoveredWorld) return '';
        if (startWorld.id === hoveredWorld.id || endWorld.id === hoveredWorld.id) return 'active';
        return 'inactive';
    };

    return (
        <main className="constellation-map" onMouseLeave={handleMouseLeave}>
            <svg className="constellation-svg" aria-hidden="true">
                {connections.map(([startIdx, endIdx], i) => {
                    const startWorld = allWorlds[startIdx];
                    const endWorld = allWorlds[endIdx];
                    const startPos = sigilPositions[startIdx];
                    const endPos = sigilPositions[endIdx];
                    return (
                        <g key={`${startWorld.id}-${endWorld.id}`}>
                            <line
                                className={`constellation-line ${getLineClass(startWorld, endWorld)}`}
                                x1={startPos.left} y1={startPos.top}
                                x2={endPos.left} y2={endPos.top}
                                style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                            />
                            <line
                                className={`constellation-line-flow ${getLineClass(startWorld, endWorld)}`}
                                x1={startPos.left} y1={startPos.top}
                                x2={endPos.left} y2={endPos.top}
                            />
                        </g>
                    );
                })}
            </svg>
            
            <div className="constellation-container">
                {allWorlds.map((world, index) => (
                    <button
                        onClick={(e) => { e.preventDefault(); onWorldClick(world); }}
                        key={world.id}
                        className={`sigil-node ${getNodeClass(world)}`}
                        style={{
                            top: sigilPositions[index].top,
                            left: sigilPositions[index].left,
                            animationDelay: `${1 + index * 0.1}s`,
                            color: world.virtue_color
                        }}
                        onMouseEnter={() => handleMouseEnter(world)}
                        aria-label={`عرض تفاصيل عالم ${world.name}`}
                    >
                        <div className="sigil-icon" dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                        <div className="sigil-tooltip">
                            <span className="sigil-name">{world.name}</span>
                            <div className="sigil-description-block">
                                <span className="sigil-desc-en">{world.hub_description_en}</span>
                                <span className="sigil-desc-ar">{world.hub_description_ar}</span>
                            </div>
                             <div className="sigil-axis">
                                <div className="sigil-pole virtue" style={{'--pole-color': world.virtue_color} as React.CSSProperties}>
                                    <span className="pole-title-en">{world.virtue_en}</span>
                                </div>
                                <div className="sigil-pole-divider"></div>
                                <div className="sigil-pole vice" style={{'--pole-color': world.vice_color} as React.CSSProperties}>
                                    <span className="pole-title-en">{world.vice_en}</span>
                                </div>
                            </div>
                            <div className="sigil-details">
                                <div><strong lang="ar">العاصمة:</strong> {world.capital_ar}</div>
                                <div><strong lang="ar">الحاكم:</strong> {world.ruler_ar}</div>
                            </div>
                            <p className="sigil-flavor">{world.hub_flavor_text_ar}</p>
                        </div>
                    </button>
                ))}
            </div>
            <style>{`
                 @keyframes draw-line {
                    from { stroke-dashoffset: 1; }
                    to { stroke-dashoffset: 0; }
                }
                @keyframes flow {
                    to { stroke-dashoffset: -40; }
                }
                @keyframes pulse-glow {
                    0%, 100% { filter: drop-shadow(0 0 2px color-mix(in srgb, var(--color-border) 70%, transparent)); }
                    50% { filter: drop-shadow(0 0 5px color-mix(in srgb, var(--color-border) 90%, transparent)); }
                }
                @keyframes pulse-glow-active {
                    0%, 100% {
                        stroke-width: 2px;
                        filter: drop-shadow(0 0 4px var(--realm-accent-color));
                    }
                    50% {
                        stroke-width: 3px;
                        filter: drop-shadow(0 0 12px var(--realm-accent-color));
                    }
                }
                @keyframes pulse-border {
                    0% {
                        transform: scale(0.95);
                        opacity: 0.8;
                    }
                    70% {
                        transform: scale(1.2);
                        opacity: 0;
                    }
                    100% {
                        transform: scale(1.2);
                        opacity: 0;
                    }
                }
                /* Constellation map and SVG lines */
                .constellation-map {
                    position: absolute;
                    inset: 0;
                }
                .constellation-svg {
                    position: absolute;
                    inset: 0;
                    width: 100%; height: 100%;
                    overflow: visible;
                    pointer-events: none;
                }
                .constellation-line {
                    stroke: var(--color-border);
                    stroke-width: 1px;
                    stroke-dasharray: 1;
                    stroke-dashoffset: 1;
                    animation: draw-line 1s ease-out forwards, pulse-glow 4s infinite ease-in-out;
                    transition: all 0.4s ease;
                    vector-effect: non-scaling-stroke;
                }
                body.dark-theme .constellation-line {
                    stroke: color-mix(in srgb, var(--color-border) 60%, transparent);
                }
                .constellation-line.is-filtered-out {
                    opacity: 0.05 !important;
                    stroke-width: 0.5px;
                    animation: none;
                }
                .constellation-line.inactive {
                    stroke: color-mix(in srgb, var(--color-border) 40%, transparent);
                    animation: none;
                }
                .constellation-line.active {
                    stroke: var(--realm-accent-color);
                    animation: pulse-glow-active 2s infinite ease-in-out;
                }
                .constellation-line-flow {
                    stroke: color-mix(in srgb, var(--realm-accent-color) 80%, white);
                    stroke-dasharray: 2 18;
                    stroke-dashoffset: 0;
                    stroke-width: 2px;
                    opacity: 0;
                    transition: opacity 0.4s ease;
                    pointer-events: none;
                    animation: flow 2s linear infinite;
                    filter: drop-shadow(0 0 5px var(--realm-accent-color));
                }
                .constellation-line-flow.is-filtered-out {
                    opacity: 0 !important;
                    animation: none;
                }
                .constellation-line-flow.active {
                    opacity: 1;
                }

                /* Sigil nodes and interaction states */
                .constellation-container {
                    position: absolute;
                    inset: 0;
                    animation: fadeIn 1.5s 0.5s ease-out backwards;
                }
                .sigil-node {
                    position: absolute;
                    transform: translate(-50%, -50%);
                    width: 70px; height: 70px;
                    display: flex; align-items: center; justify-content: center;
                    cursor: pointer;
                    transition: all var(--transition-speed-med) cubic-bezier(0.2, 0.8, 0.2, 1);
                    border-radius: 50%;
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    color: var(--color-text-secondary);
                    animation: fadeInRise 0.8s ease-out backwards;
                }
                .sigil-node.is-filtered-out {
                    opacity: 0.1;
                    filter: grayscale(100%);
                    pointer-events: none;
                    transform: translate(-50%, -50%) scale(0.7);
                }
                .sigil-node::before {
                    content: '';
                    position: absolute;
                    inset: -4px;
                    border: 2px solid transparent;
                    border-radius: 50%;
                    transition: all var(--transition-speed-med) cubic-bezier(0.2, 0.8, 0.2, 1);
                }
                .sigil-node::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    border: 1px solid currentColor;
                    border-radius: 50%;
                    animation: pulse-border 2.5s infinite ease-out;
                    opacity: 0;
                }
                .sigil-node.inactive {
                    opacity: 0.3;
                    filter: grayscale(80%);
                    transform: translate(-50%, -50%) scale(0.8);
                }
                .sigil-node:hover,
                .sigil-node.active {
                    transform: translate(-50%, -50%) scale(1.15);
                    border-color: currentColor;
                    box-shadow: 0 0 20px color-mix(in srgb, currentColor 30%, transparent);
                }
                .sigil-node.active {
                    color: var(--realm-accent-color);
                }
                .sigil-node.active::before {
                    border-color: var(--realm-accent-color);
                    transform: scale(1.2);
                    opacity: 0;
                }
                .sigil-node.active::after {
                    animation-play-state: running;
                }
                .sigil-icon {
                    width: 50%; height: 50%;
                    transition: transform 0.4s ease;
                }
                .sigil-node:hover .sigil-icon,
                .sigil-node.active .sigil-icon {
                    transform: scale(1.2);
                }
                /* Tooltip Redesign */
                .sigil-tooltip {
                    position: absolute;
                    bottom: 120%;
                    left: 50%;
                    background: var(--color-surface);
                    color: var(--color-text-primary);
                    padding: 1rem 1.25rem;
                    border-radius: 8px;
                    border: 1px solid currentColor;
                    box-shadow: 0 6px 20px rgba(0,0,0,0.1);
                    text-align: center;
                    width: max-content;
                    max-width: 320px;
                    opacity: 0;
                    visibility: hidden;
                    transform: translateX(-50%);
                    transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
                    pointer-events: none;
                    z-index: 20;
                }
                .sigil-node:hover .sigil-tooltip,
                .sigil-node.active .sigil-tooltip {
                    opacity: 1;
                    visibility: visible;
                    transform: translateX(-50%) translateY(-10px);
                }
                .sigil-name {
                    display: block;
                    font-family: var(--font-display);
                    font-size: 1.75rem;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                }
                .sigil-description-block {
                    margin-bottom: 1rem;
                }
                .sigil-desc-en {
                    display: block;
                    font-family: var(--font-body);
                    font-weight: 600;
                    font-size: 1rem;
                    color: var(--color-text-primary);
                    line-height: 1.4;
                }
                .sigil-desc-ar { 
                    display: block;
                    font-size: 1rem; 
                    font-family: var(--font-arabic); 
                    color: var(--color-text-secondary); 
                    line-height: 1.5;
                    margin-top: 0.25rem;
                }
                .sigil-axis {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 0.75rem;
                    padding: 0.75rem 0;
                    margin: 0.75rem 0;
                    border-top: 1px solid var(--archive-border-light);
                    border-bottom: 1px solid var(--archive-border-light);
                }
                .sigil-pole {
                    text-align: center;
                    flex: 1;
                }
                .pole-title-en {
                    display: block;
                    font-family: var(--font-body);
                    font-weight: 700;
                    font-size: 0.9rem;
                    color: var(--pole-color);
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }
                .sigil-pole-divider {
                    width: 1px;
                    height: 2.5rem;
                    background-color: var(--archive-border-light);
                }
                 .sigil-details {
                    font-size: 0.9rem;
                    font-family: var(--font-arabic);
                    color: var(--color-text-secondary);
                    text-align: right;
                    direction: rtl;
                }
                .sigil-details strong {
                    font-weight: 700;
                    color: var(--color-text-primary);
                    margin-left: 0.5ch;
                }
                .sigil-flavor {
                    font-size: 0.9rem;
                    font-family: var(--font-arabic);
                    font-style: italic;
                    color: var(--color-text-secondary);
                    margin-top: 1rem;
                    border-top: 1px solid var(--archive-border-light);
                    padding-top: 1rem;
                }

                @media (max-width: 1200px) {
                    .constellation-map { position: relative; width: 100%; height: 60vh; margin-top: 3rem; right: auto; }
                }

                 @media (max-width: 768px) {
                    .constellation-map { height: 50vh; }
                    .sigil-node { width: 50px; height: 50px; }
                }
            `}</style>
        </main>
    );
};

export default ConstellationMap;