import React from 'react';
import type { World } from '../types';

interface RealmAmbianceProps {
    hoveredWorld: World | null;
}

const RealmAmbiance: React.FC<RealmAmbianceProps> = ({ hoveredWorld }) => {
    const getAmbianceStyle = (): React.CSSProperties => {
        if (!hoveredWorld) {
            return { opacity: 0 };
        }
        
        const [, , primaryAccent, secondaryAccent, tertiaryAccent] = hoveredWorld.palette;
        
        return {
            background: `
                radial-gradient(at 15% 25%, ${secondaryAccent} 0px, transparent 40%),
                radial-gradient(at 80% 30%, ${tertiaryAccent} 0px, transparent 40%),
                radial-gradient(at 70% 85%, ${primaryAccent} 0px, transparent 50%)
            `,
            opacity: 0.2,
            transform: 'translate(-50%, -50%) scale(1.5)',
            filter: 'blur(120px)',
        };
    };

    return <div className="realm-ambiance" style={getAmbianceStyle()} />;
};

export default RealmAmbiance;