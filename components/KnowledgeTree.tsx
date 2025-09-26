import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { WORLDS } from '../constants';
import { lorePack } from '../lore';

interface TooltipData {
    content: React.ReactNode;
    x: number;
    y: number;
}

const KnowledgeTree: React.FC = () => {
    const [tooltip, setTooltip] = useState<TooltipData | null>(null);
    const navigate = useNavigate();
    
    useEffect(() => {
        document.title = 'أرشيف: شجرة المعرفة';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    const handleMouseEnter = (e: React.MouseEvent, content: React.ReactNode) => {
        setTooltip({ content, x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
        setTooltip(null);
    };

    const Tooltip: React.FC<{ data: TooltipData | null }> = ({ data }) => {
        if (!data) return null;
        return (
            <div
                className="knowledge-tree-tooltip"
                style={{
                    left: `${data.x + 15}px`,
                    top: `${data.y + 15}px`,
                    transform: 'translateY(-100%)',
                    opacity: 1,
                }}
            >
                {data.content}
            </div>
        );
    };
    
    const center = { x: 500, y: 300 };
    const radius = 220;

    return (
        <div className="card archive-content">
            <header className="archive-article-header">
                <h1>شجرة المعرفة</h1>
                <p className="article-subtitle">تصور بصري للعلاقات بين المفاهيم الأساسية والعوالم الثمانية.</p>
            </header>
            <div className="knowledge-tree-container">
                <svg className="knowledge-tree-svg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
                    <defs>
                        <filter id="line-glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="3" result="blur"/>
                            <feMerge>
                                <feMergeNode in="blur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Tree Branches (Lines and Nodes per realm) */}
                    {WORLDS.map((world, i) => {
                        const angle = (i / WORLDS.length) * 2 * Math.PI;
                        const realmX = center.x + radius * Math.cos(angle);
                        const realmY = center.y + radius * Math.sin(angle);
                        
                        const virtueAngle = angle - Math.PI / 10;
                        const virtueX = realmX + 80 * Math.cos(virtueAngle);
                        const virtueY = realmY + 80 * Math.sin(virtueAngle);

                        const viceAngle = angle + Math.PI / 10;
                        const viceX = realmX + 80 * Math.cos(viceAngle);
                        const viceY = realmY + 80 * Math.sin(viceAngle);
                        
                        return (
                            <g 
                                key={world.id} 
                                className="tree-branch"
                                style={{
                                    '--realm-accent-color': world.virtue_color, 
                                    '--virtue-color': world.virtue_color, 
                                    '--vice-color': world.vice_color
                                } as React.CSSProperties}
                            >
                                {/* Lines first, so nodes are on top */}
                                <line className="tree-line premise-link" x1={center.x} y1={center.y} x2={realmX} y2={realmY} />
                                <line className="tree-line" x1={realmX} y1={realmY} x2={virtueX} y2={virtueY} />
                                <line className="tree-line" x1={realmX} y1={realmY} x2={viceX} y2={viceY} />

                                {/* Nodes */}
                                <g
                                    className="tree-node realm-node"
                                    onClick={() => navigate(`/archive/realms/${world.id.toLowerCase()}`)}
                                    onMouseEnter={(e) => handleMouseEnter(e,
                                        <>
                                            <h4>{world.name}</h4>
                                            <p>{world.lore_summary}</p>
                                        </>
                                    )}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <circle cx={realmX} cy={realmY} r="35" />
                                    <text x={realmX} y={realmY + 5}>{world.name}</text>
                                </g>
                                <g
                                    className="tree-node virtue-node"
                                    onClick={() => navigate(`/archive/realms/${world.id.toLowerCase()}/core-concepts`)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 
                                        <>
                                            <h4 style={{color: world.virtue_color}}>الفضيلة</h4>
                                            <p>{world.virtue_ar}</p>
                                        </>
                                    )}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <circle cx={virtueX} cy={virtueY} r="20" />
                                    <text x={virtueX} y={virtueY + 4}>الفضيلة</text>
                                </g>
                                <g
                                    className="tree-node vice-node"
                                    onClick={() => navigate(`/archive/realms/${world.id.toLowerCase()}/core-concepts`)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 
                                        <>
                                            <h4 style={{color: world.vice_color}}>الرذيلة</h4>
                                            <p>{world.vice_ar}</p>
                                        </>
                                    )}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <circle cx={viceX} cy={viceY} r="20" />
                                    <text x={viceX} y={viceY + 4}>الرذيلة</text>
                                </g>
                            </g>
                        );
                    })}

                    {/* Premise Node (rendered last to be on top of all lines) */}
                    <g
                        className="tree-node premise-node"
                        onClick={() => navigate('/archive/cosmology/premise')}
                        onMouseEnter={(e) => handleMouseEnter(e, 
                            <>
                                <h4>المقدمة</h4>
                                <p>{lorePack.lore_pack.canon.premise}</p>
                            </>
                        )}
                        onMouseLeave={handleMouseLeave}
                    >
                        <rect x={center.x - 70} y={center.y - 30} width="140" height="60" rx="5" />
                        <text x={center.x} y={center.y + 5}>المقدمة الكونية</text>
                    </g>
                </svg>
                <Tooltip data={tooltip} />
            </div>
        </div>
    );
};

export default KnowledgeTree;