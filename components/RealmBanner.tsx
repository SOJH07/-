import React from 'react';
import type { World } from '../types';

interface RealmBannerProps {
    currentWorld: World;
}

const RealmBanner: React.FC<RealmBannerProps> = ({ currentWorld }) => {
    // Construct a gradient using the world's palette
    const gradient = `radial-gradient(80% 80% at 50% 110%, ${currentWorld.palette[2]}22, transparent),
                      radial-gradient(circle, ${currentWorld.palette[1]}1A, ${currentWorld.palette[0]} 80%)`;

    return (
        <>
            <div className="realm-banner-container card">
                <div className="static-banner-background" style={{ background: gradient }}>
                    <div
                        className="static-banner-sigil"
                        dangerouslySetInnerHTML={{ __html: currentWorld.icon_svg }}
                        style={{ color: currentWorld.palette[2] }}
                        aria-hidden="true"
                    />
                    <div
                        className="static-banner-sigil-glow"
                        dangerouslySetInnerHTML={{ __html: currentWorld.icon_svg }}
                        style={{ color: currentWorld.palette[2] }}
                        aria-hidden="true"
                    />
                </div>
            </div>
            <style>{`
                .static-banner-background {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                }
                .static-banner-sigil, .static-banner-sigil-glow {
                    position: absolute;
                    width: 15%;
                    max-width: 120px;
                    height: auto;
                    opacity: 0.7;
                    animation: fadeIn 1.5s ease-out;
                }
                .static-banner-sigil-glow {
                    opacity: 1;
                    filter: blur(20px) opacity(0.5);
                    animation: fadeIn 1.5s ease-out, sigilPulse 4s infinite ease-in-out;
                }
                
                @keyframes sigilPulse {
                    0%, 100% { transform: scale(1); opacity: 0.4; }
                    50% { transform: scale(1.05); opacity: 0.6; }
                }
            `}</style>
        </>
    );
};

export default RealmBanner;
