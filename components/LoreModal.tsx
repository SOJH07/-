import React, { useState, useEffect, useCallback } from 'react';
import type { World } from '../types';
import { generateExpandedLore } from '../services/geminiService';
import Spinner from './Spinner';
import EnrichedText from './EnrichedText';

interface LoreModalProps {
    isOpen: boolean;
    onClose: () => void;
    world: World;
}

const LoreModal: React.FC<LoreModalProps> = ({ isOpen, onClose, world }) => {
    const [expandedLore, setExpandedLore] = useState<Record<string, string>>({});
    const [isLoreLoading, setIsLoreLoading] = useState<boolean>(false);
    const [loreError, setLoreError] = useState<string | null>(null);

    const fetchLore = useCallback(async () => {
        if (expandedLore[world.id] || !isOpen) return;

        try {
            setIsLoreLoading(true);
            setLoreError(null);
            const loreText = await generateExpandedLore(world);
            setExpandedLore(prev => ({ ...prev, [world.id]: loreText }));
        } catch (e) {
            setLoreError(e instanceof Error ? e.message : 'Failed to generate lore.');
        } finally {
            setIsLoreLoading(false);
        }
    }, [world, expandedLore, isOpen]);

    useEffect(() => {
        fetchLore();
    }, [fetchLore]);

    if (!isOpen) {
        return null;
    }

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content card" onClick={e => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose} aria-label="إغلاق تفاصيل القصة">&times;</button>
                <div className="modal-header">
                    <div className="codex-icon modal-icon" style={{ color: world.palette[2] }} dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                    <div>
                        <h2 className="modal-title">{world.name}</h2>
                        <p className="modal-subtitle">{world.description}</p>
                    </div>
                </div>
                {isLoreLoading && <Spinner />}
                {loreError && !isLoreLoading && <div className="modal-error"><p><strong lang="ar">فشل تحميل القصة:</strong> {loreError}</p></div>}
                {!isLoreLoading && !loreError && expandedLore[world.id] && <div className="expanded-lore-text" lang="ar" dir="rtl"><EnrichedText text={expandedLore[world.id]} /></div>}
            </div>
            <style>{`
                @keyframes slideInUp { from { transform: translateY(30px) scale(0.98); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
                
                .modal-backdrop {
                    position: fixed; inset: 0; background-color: rgba(26, 26, 30, 0.7);
                    backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 1000;
                    animation: fadeIn 0.3s ease-out;
                }
                body.dark-theme .modal-backdrop { background-color: rgba(26, 26, 30, 0.8); }
                .modal-content {
                    position: relative; padding: 2.5rem; max-width: 800px; width: 90%;
                    max-height: 80vh; overflow-y: auto;
                    animation: slideInUp 0.4s ease-out;
                }
                .modal-close-btn {
                    position: absolute; top: 0.75rem; right: 0.75rem; background: none; border: none;
                    color: var(--color-text-secondary); font-size: 2rem; line-height: 1; cursor: pointer;
                    transition: color 0.2s ease;
                }
                .modal-close-btn:hover { color: var(--color-text-primary); }
                .modal-header { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--color-border); }
                .modal-icon { width: 4rem; height: 4rem; flex-shrink: 0; }
                .modal-title { font-family: var(--font-display); font-size: 2.5rem; color: var(--color-text-primary); }
                .modal-subtitle { font-family: var(--font-arabic); font-size: 1.1rem; color: var(--color-text-secondary); margin-top: 0.25rem; }
                .modal-error { color: var(--color-destructive); text-align: center; padding: 2rem 0; }
                .expanded-lore-text {
                    font-family: var(--font-arabic); font-size: 1.1rem; line-height: 1.9;
                    color: var(--color-text-primary);
                }
            `}</style>
        </div>
    );
};

export default LoreModal;
