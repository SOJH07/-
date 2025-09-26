import React from 'react';

interface InteractiveAmbianceProps {
    palette: string[];
    mousePosition: { x: number; y: number };
}

const InteractiveAmbiance: React.FC<InteractiveAmbianceProps> = ({ palette, mousePosition }) => {
    const style: React.CSSProperties = {
        '--mouse-x': mousePosition.x,
        '--mouse-y': mousePosition.y,
        '--color-1': palette[2] || '#FFFFFF',
        '--color-2': palette[3] || '#FFFFFF',
        '--color-3': palette[4] || '#FFFFFF',
        '--color-4': palette[5] || palette[1] || '#FFFFFF',
    } as React.CSSProperties;

    return <div className="interactive-ambiance" style={style} />;
};

export default InteractiveAmbiance;
