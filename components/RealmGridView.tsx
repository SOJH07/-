import React from 'react';
import type { World } from '../types';

interface RealmGridViewProps {
    visibleWorlds: World[];
    onWorldHover: (world: World | null) => void;
    onWorldClick: (world: World) => void;
}

const RealmGridView: React.FC<RealmGridViewProps> = ({ visibleWorlds, onWorldHover, onWorldClick }) => {
    return (
        <div className="realm-grid-view" onMouseLeave={() => onWorldHover(null)}>
            {visibleWorlds.map(world => (
                <button
                    key={world.id}
                    className="realm-grid-card"
                    onMouseEnter={() => onWorldHover(world)}
                    onClick={() => onWorldClick(world)}
                    style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}
                >
                    <div className="realm-grid-card-sigil" dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                    <div className="realm-grid-card-text">
                        <h3 className="realm-grid-card-name">{world.name}</h3>
                        <p className="realm-grid-card-desc-en">{world.description_en}</p>
                        <p className="realm-grid-card-desc-ar">{world.hub_flavor_text_ar}</p>
                    </div>
                </button>
            ))}
        </div>
    );
};

export default RealmGridView;
