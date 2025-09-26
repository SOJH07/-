import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { World } from '../types';

interface RealmDetailModalProps {
    world: World | null;
    onClose: () => void;
}

const RealmDetailModal: React.FC<RealmDetailModalProps> = ({ world, onClose }) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (world) {
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [world, onClose]);

    if (!world) {
        return null;
    }

    return (
        <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="realm-detail-title">
            <div className="modal-content card realm-detail-modal" onClick={e => e.stopPropagation()} style={{ '--realm-accent-color': world.virtue_color } as React.CSSProperties}>
                <button className="modal-close-btn" onClick={onClose} aria-label="إغلاق تفاصيل العالم">&times;</button>
                <header className="realm-detail-header">
                    <div className="realm-detail-sigil" dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                    <h2 id="realm-detail-title">{world.name}</h2>
                    <p>{world.description}</p>
                </header>
                <div className="realm-detail-body">
                    <p className="realm-lore-summary">{world.lore_summary}</p>
                    <div className="realm-metadata-grid">
                        <div>
                            <strong><span lang="ar">العاصمة</span></strong>
                            <p>{world.capital_ar}</p>
                        </div>
                        <div>
                            <strong><span lang="ar">الحاكم</span></strong>
                            <p>{world.ruler_ar}</p>
                        </div>
                    </div>
                    <div className="realm-axis-display">
                        <div className="axis-pole virtue" style={{ '--pole-color': world.virtue_color } as React.CSSProperties}>
                            <span className="pole-title" lang="ar">الفضيلة</span>
                            <span className="pole-text-en">{world.virtue_en}</span>
                            <span className="pole-text-ar">{world.virtue_ar}</span>
                        </div>
                        <div className="axis-divider"></div>
                        <div className="axis-pole vice" style={{ '--pole-color': world.vice_color } as React.CSSProperties}>
                            <span className="pole-title" lang="ar">الرذيلة</span>
                            <span className="pole-text-en">{world.vice_en}</span>
                            <span className="pole-text-ar">{world.vice_ar}</span>
                        </div>
                    </div>
                </div>
                <footer className="realm-detail-footer">
                    <Link to={`/realm/${world.id}`} className="btn enter-realm-btn" style={{ background: world.virtue_color }}>
                        Enter Realm
                    </Link>
                </footer>
            </div>
            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideInUp { from { transform: translateY(30px) scale(0.98); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
                /* General Modal Styles (can be shared) */
                .modal-backdrop {
                    position: fixed;
                    inset: 0;
                    background-color: rgba(26, 26, 30, 0.7);
                    backdrop-filter: blur(8px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    animation: fadeIn 0.3s ease-out;
                }
                body.dark-theme .modal-backdrop {
                    background-color: rgba(26, 26, 30, 0.8);
                }
                .modal-content {
                    position: relative;
                    padding: 0;
                    max-width: 600px;
                    width: 90%;
                    max-height: 90vh;
                    overflow: hidden; /* Hide overflow to let inner content scroll */
                    animation: slideInUp 0.4s ease-out;
                    display: flex;
                    flex-direction: column;
                    border: 1px solid var(--realm-accent-color, var(--color-border));
                }
                .modal-close-btn {
                    position: absolute;
                    top: 0.75rem;
                    right: 0.75rem;
                    background: none;
                    border: none;
                    color: var(--color-text-secondary);
                    font-size: 2rem;
                    line-height: 1;
                    cursor: pointer;
                    transition: color 0.2s ease;
                    z-index: 10;
                }
                .modal-close-btn:hover {
                    color: var(--color-text-primary);
                }

                /* Realm Detail Modal Specifics */
                .realm-detail-header {
                    text-align: center;
                    padding: 3rem 2rem 2rem;
                    position: relative;
                    background: var(--color-bg);
                    border-bottom: 1px solid var(--color-border);
                }
                .realm-detail-sigil {
                    width: 80px;
                    height: 80px;
                    margin: 0 auto 1.5rem;
                    color: var(--realm-accent-color);
                }
                .realm-detail-header h2 {
                    font-family: var(--font-display);
                    font-size: 3rem;
                    color: var(--realm-accent-color);
                    margin: 0;
                }
                .realm-detail-header p {
                    font-family: var(--font-arabic);
                    font-size: 1.1rem;
                    color: var(--color-text-secondary);
                    margin-top: 0.5rem;
                }
                .realm-detail-body {
                    padding: 2rem;
                    overflow-y: auto;
                    flex-grow: 1;
                    background: var(--color-surface);
                }
                .realm-lore-summary {
                    font-family: var(--font-arabic);
                    font-size: 1.15rem;
                    line-height: 1.8;
                    color: var(--color-text-primary);
                    margin-bottom: 2rem;
                    text-align: center;
                }
                .realm-metadata-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1.5rem;
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .realm-metadata-grid strong {
                    font-family: var(--font-arabic);
                    font-size: 0.9rem;
                    color: var(--color-text-secondary);
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }
                .realm-metadata-grid p {
                    font-family: var(--font-display);
                    font-size: 1.5rem;
                    color: var(--color-text-primary);
                    margin-top: 0.25rem;
                }
                .realm-axis-display {
                    display: flex;
                    align-items: stretch;
                    justify-content: space-between;
                    gap: 1.5rem;
                    padding: 1.5rem 0;
                    border-top: 1px solid var(--color-border);
                }
                .realm-axis-display .axis-pole {
                    text-align: center;
                    flex: 1;
                }
                .realm-axis-display .pole-title {
                    display: block;
                    font-family: var(--font-arabic);
                    font-size: 0.9rem;
                    color: var(--color-text-secondary);
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                }
                .realm-axis-display .pole-text-en {
                    display: block;
                    font-family: var(--font-body);
                    font-weight: 700;
                    font-size: 1.1rem;
                    color: var(--pole-color);
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    line-height: 1.3;
                }
                .realm-axis-display .pole-text-ar {
                    display: block;
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    color: var(--color-text-secondary);
                    margin-top: 0.25rem;
                }
                .realm-axis-display .axis-divider {
                    width: 1px;
                    background-color: var(--color-border);
                }

                .realm-detail-footer {
                    padding: 1.5rem;
                    border-top: 1px solid var(--color-border);
                    background: var(--color-bg);
                    display: flex;
                    justify-content: center;
                }
                .enter-realm-btn {
                    width: 100%;
                    max-width: 300px;
                    color: white;
                    font-size: 1.125rem;
                    font-weight: 600;
                    box-shadow: 0 2px 8px 0px color-mix(in srgb, var(--realm-accent-color) 30%, transparent);
                }
                body.dark-theme .enter-realm-btn {
                    color: var(--color-bg);
                }
            `}</style>
        </div>
    );
};

export default RealmDetailModal;
