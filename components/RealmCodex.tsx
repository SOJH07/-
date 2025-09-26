import React from 'react';
import type { World } from '../types';
import EnrichedText from './EnrichedText';

const RealmCodex: React.FC<{
    currentWorld: World;
    onOpenLoreModal: () => void;
}> = ({ currentWorld, onOpenLoreModal }) => {

    const ViceIcon = () => (
        <svg className="pole-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l2.5 6.5L22 9.5l-5 4.5 1.5 7L12 17.5 5.5 21l1.5-7-5-4.5 7.5-1L12 2z" />
        </svg>
    );

    const VirtueIcon = () => (
         <svg className="pole-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );


    return (
        <div className="card realm-codex" style={{'--animation-delay': '0.1s'} as React.CSSProperties}>
            <div className="codex-header">
                <div className="codex-static-header">
                    <div className="codex-icon" style={{ color: currentWorld.palette[2] }} dangerouslySetInnerHTML={{ __html: currentWorld.icon_svg }} />
                    <h2 className="codex-title">{currentWorld.name}</h2>
                </div>
                <p className="codex-description-en">{currentWorld.description_en}</p>
                <p className="codex-description">{currentWorld.description}</p>
                 <div className="codex-details">
                    <div><strong lang="ar">العاصمة:</strong> {currentWorld.capital_ar}</div>
                    <div><strong lang="ar">الحاكم:</strong> {currentWorld.ruler_ar}</div>
                </div>
            </div>
            <div className="codex-blueprint">
                <h4 className="codex-section-title" lang="ar">المخطط الميتافيزيقي</h4>
                <div className="blueprint-grid">
                    <div className="blueprint-item">
                        <span className="blueprint-label" lang="ar">الجوهر</span>
                        <span className="blueprint-value">{currentWorld.essence_ar}</span>
                    </div>
                    <div className="blueprint-item">
                        <span className="blueprint-label" lang="ar">القطبية</span>
                        <span className="blueprint-value">{currentWorld.polarity_ar}</span>
                    </div>
                    <div className="blueprint-item">
                        <span className="blueprint-label" lang="ar">الرنين</span>
                        <span className="blueprint-value">{currentWorld.resonance_ar}</span>
                    </div>
                </div>
            </div>
            
            <div className="codex-moral-compass">
                <div className="compass-pole vice" style={{'--pole-color': currentWorld.vice_color} as React.CSSProperties}>
                    <div className="pole-icon-wrapper">
                       <ViceIcon />
                    </div>
                    <div className="pole-text">
                        <span className="pole-title">الرذيلة</span>
                        <h4 className="pole-name">{currentWorld.vice_ar}</h4>
                        <p className="pole-desc-en">{currentWorld.vice_en}</p>
                    </div>
                </div>
                <div className="compass-divider"></div>
                <div className="compass-pole virtue" style={{'--pole-color': currentWorld.virtue_color} as React.CSSProperties}>
                     <div className="pole-text">
                        <span className="pole-title">الفضيلة</span>
                        <h4 className="pole-name">{currentWorld.virtue_ar}</h4>
                        <p className="pole-desc-en">{currentWorld.virtue_en}</p>
                    </div>
                    <div className="pole-icon-wrapper">
                        <VirtueIcon />
                    </div>
                </div>
            </div>

            <div className="codex-body">
                 <p className="codex-summary-title" lang="ar">ملخص العالم</p>
                 <p className="codex-summary"><EnrichedText text={currentWorld.lore_summary} /></p>
                <button onClick={onOpenLoreModal} className="read-more-btn" lang="ar" aria-label={`عرض القصة الكاملة لعالم ${currentWorld.name}`}>توسيع القصة...</button>
            </div>
            <div className="codex-footer">
                 <p lang="ar">لوحة الألوان</p>
                <div className="codex-palette">
                    {currentWorld.palette.map((color) => (
                        <div key={color} style={{ backgroundColor: color }} title={color} />
                    ))}
                </div>
            </div>
            <style>{`
                :root {
                    --virtue-color: var(--color-accent);
                    --vice-color: var(--color-destructive);
                }

                /* Codex Card */
                .realm-codex { padding: 0; overflow: hidden; }
                .codex-header { padding: 1.5rem; }
                
                /* New Static Header */
                .codex-static-header {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    margin-bottom: 1rem;
                }
                .codex-title {
                    font-family: var(--font-display);
                    font-size: 2.5rem;
                    color: var(--color-text-primary);
                    line-height: 1.1;
                    font-weight: 700;
                    flex-grow: 1;
                }
                .codex-icon { width: 4rem; height: 4rem; margin: 0; flex-shrink: 0; color: var(--realm-accent-color); }
                
                .codex-description-en {
                    text-align: center;
                    font-family: var(--font-body);
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: var(--color-text-primary);
                    margin-top: 0.5rem;
                }
                .codex-description { 
                    text-align: center; 
                    font-family: var(--font-arabic); 
                    font-size: 1rem; 
                    color: var(--color-text-secondary); 
                    margin-top: 0.25rem; 
                }
                .codex-details {
                    font-size: 0.9rem;
                    font-family: var(--font-arabic);
                    color: var(--color-text-secondary);
                    margin-top: 1rem;
                    border-top: 1px solid var(--color-border);
                    padding-top: 1rem;
                    text-align: center;
                    display: flex;
                    justify-content: space-around;
                }
                .codex-details strong {
                    font-weight: 700;
                    color: var(--color-text-primary);
                    margin-left: 0.5ch;
                }

                /* Metaphysical Blueprint Section */
                .codex-section-title {
                    font-family: var(--font-arabic);
                    font-size: 0.75rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    color: var(--color-text-secondary);
                    text-align: center;
                    margin-bottom: 0.75rem;
                }
                .codex-blueprint {
                    padding: 1rem 1.5rem;
                    border-top: 1px solid var(--color-border);
                    background: var(--color-bg);
                }
                .blueprint-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 0.5rem;
                }
                .blueprint-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 0.9rem;
                    padding: 0.25rem 0;
                }
                .blueprint-label {
                    font-family: var(--font-arabic);
                    font-weight: 600;
                    color: var(--color-text-secondary);
                }
                .blueprint-value {
                    font-family: var(--font-arabic);
                    font-weight: 600;
                    color: var(--color-text-primary);
                    text-align: left;
                }

                /* New Moral Compass */
                .codex-moral-compass {
                    display: flex;
                    align-items: stretch;
                    background: var(--color-bg);
                    border-top: 1px solid var(--color-border);
                    border-bottom: 1px solid var(--color-border);
                }
                .compass-pole {
                    flex: 1;
                    padding: 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    position: relative;
                    overflow: hidden;
                }
                .compass-pole::before { /* color glow */
                    content: '';
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 200px;
                    height: 200px;
                    background: radial-gradient(circle, var(--pole-color) 0%, transparent 70%);
                    opacity: 0.1;
                    filter: blur(50px);
                }
                body.dark-theme .compass-pole::before {
                    opacity: 0.2;
                }
                .compass-pole.vice::before { left: -100px; }
                .compass-pole.virtue::before { right: -100px; }
                .compass-pole.virtue { text-align: right; flex-direction: row-reverse; }

                .pole-icon-wrapper {
                    width: 48px;
                    height: 48px;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    border: 2px solid var(--pole-color);
                    background: var(--color-surface);
                    z-index: 1;
                }
                .pole-icon {
                    width: 24px;
                    height: 24px;
                    color: var(--pole-color);
                }
                .pole-text { flex-grow: 1; z-index: 1; }
                .pole-title {
                    font-family: var(--font-arabic);
                    font-size: 0.8rem;
                    text-transform: uppercase;
                    color: var(--color-text-secondary);
                }
                .pole-name {
                    font-family: var(--font-arabic);
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--pole-color);
                }
                .pole-desc-en {
                    font-size: 0.9rem;
                    color: var(--color-text-primary);
                    line-height: 1.3;
                    margin-top: 0.25rem;
                    font-weight: 600;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .compass-divider {
                    width: 1px;
                    background: var(--color-border);
                }

                .codex-body { padding: 1.5rem; }
                .codex-summary-title { font-weight: 600; color: var(--color-text-primary); margin-bottom: 0.5rem; text-align: center;}
                .codex-summary { color: var(--color-text-secondary); font-size: 0.95rem; text-align: center; line-height: 1.7; font-family: var(--font-arabic); }
                .read-more-btn { background: color-mix(in srgb, var(--realm-accent-color) 10%, transparent); border: 1px solid color-mix(in srgb, var(--realm-accent-color) 20%, transparent); color: var(--realm-accent-color); text-decoration: none; cursor: pointer; font-family: var(--font-body); font-size: 1rem; font-weight: 600; padding: 0.5rem 1rem; margin-top: 1rem; display: block; margin-left: auto; margin-right: auto; border-radius: 6px; transition: all 0.2s ease; }
                .read-more-btn:hover { background: color-mix(in srgb, var(--realm-accent-color) 20%, transparent); transform: translateY(-2px); box-shadow: 0 2px 8px color-mix(in srgb, var(--realm-accent-color) 20%, transparent); text-decoration: none; }
                .codex-footer { padding: 1rem; background: var(--color-bg); border-top: 1px solid var(--color-border); text-align: center;}
                .codex-footer p { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-secondary); margin-bottom: 0.5rem; }
                .codex-footer p[lang="ar"] {
                    font-family: var(--font-arabic);
                }
                .codex-palette { display: flex; justify-content: center; gap: 0.5rem; }
                .codex-palette > div { width: 1.5rem; height: 1.5rem; border-radius: 4px; border: 1px solid var(--color-border); }
            `}</style>
        </div>
    );
};

export default RealmCodex;
