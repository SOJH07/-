import React, { useState, useEffect, useCallback } from 'react';
import type { GenerationResult, World } from '../types';
import { WORLDS } from '../constants';
import CodeBlock from './CodeBlock';

interface FavoriteItem extends GenerationResult {
    id: string; // Using json_prompt as a unique ID
    worldId: string;
    section: string;
    timestamp: number;
}

interface FavoritesModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const FavoritesModal: React.FC<FavoritesModalProps> = ({ isOpen, onClose }) => {
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

    useEffect(() => {
        if (isOpen) {
            const savedFavorites = JSON.parse(localStorage.getItem('worldsmithFavorites') || '[]') as FavoriteItem[];
            setFavorites(savedFavorites.sort((a, b) => b.timestamp - a.timestamp));
        }
    }, [isOpen]);

    const removeFromFavorites = (id: string) => {
        const updatedFavorites = favorites.filter(fav => fav.id !== id);
        localStorage.setItem('worldsmithFavorites', JSON.stringify(updatedFavorites));
        setFavorites(updatedFavorites);
    };

    const copyJson = (json_prompt: string) => {
        navigator.clipboard.writeText(json_prompt);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content card" onClick={e => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose} aria-label="إغلاق نافذة المفضلة">&times;</button>
                <div className="modal-header">
                    <h2 className="modal-title" lang="ar">المفضلة المحفوظة</h2>
                </div>
                <div className="favorites-list">
                    {favorites.length > 0 ? (
                        favorites.map(fav => {
                            const world = WORLDS.find(w => w.id === fav.worldId);
                            return (
                                <div key={fav.id} className="favorite-item">
                                    <div className="favorite-item-header">
                                        {world && (
                                            <div className="fav-world-info">
                                                <div className="fav-icon" style={{color: world.palette[2]}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                                                <div>
                                                    <strong>{world.name}</strong> - <span>{fav.section}</span>
                                                </div>
                                            </div>
                                        )}
                                        <div className="fav-actions">
                                            <button onClick={() => copyJson(fav.json_prompt)} className="btn-small" lang="ar" aria-label={`نسخ موجه JSON للمفضلة: ${world?.name} - ${fav.section}`}>نسخ JSON</button>
                                            <button onClick={() => removeFromFavorites(fav.id)} className="btn-small btn-destructive" lang="ar" aria-label={`إزالة المفضلة: ${world?.name} - ${fav.section}`}>إزالة</button>
                                        </div>
                                    </div>
                                    <details className="favorite-item-details">
                                        <summary lang="ar">عرض التفاصيل</summary>
                                        <div className="fav-details-content">
                                            <div className="fav-commentary" lang="ar" dir="rtl">{fav.arabic_commentary.split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>
                                            <CodeBlock code={JSON.stringify(JSON.parse(fav.json_prompt), null, 2)} />
                                        </div>
                                    </details>
                                </div>
                            );
                        })
                    ) : (
                        <p className="empty-favorites-message" lang="ar">لم تحفظ أي مفضلات بعد. استخدم أيقونة النجمة على نتيجة مولدة لحفظها.</p>
                    )}
                </div>
            </div>
             <style>{`
                .modal-backdrop { position: fixed; inset: 0; background-color: rgba(247, 245, 242, 0.8); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 1000; animation: fadeIn 0.3s ease-out; }
                body.dark-theme .modal-backdrop { background-color: rgba(26, 26, 30, 0.8); }
                .modal-content { position: relative; padding: 2.5rem; max-width: 900px; width: 90%; max-height: 80vh; overflow-y: auto; animation: slideInUp 0.4s ease-out; display: flex; flex-direction: column; }
                .modal-close-btn { position: absolute; top: 0.75rem; right: 0.75rem; background: none; border: none; color: var(--color-text-secondary); font-size: 2rem; line-height: 1; cursor: pointer; transition: color 0.2s ease; }
                .modal-close-btn:hover { color: var(--color-text-primary); }
                .modal-header { margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--color-border); }
                .modal-title { color: var(--color-text-primary); font-size: 2.5rem; }
                .modal-title[lang="ar"] { font-family: var(--font-arabic); }
                
                .favorites-list { overflow-y: auto; flex-grow: 1; }
                .empty-favorites-message { color: var(--color-text-secondary); text-align: center; padding: 3rem 1rem; }
                .empty-favorites-message[lang="ar"] { font-family: var(--font-arabic); }

                .favorite-item {
                    background-color: var(--color-bg);
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    margin-bottom: 1rem;
                    overflow: hidden;
                }
                .favorite-item-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 1.5rem;
                    gap: 1rem;
                }
                .fav-world-info { display: flex; align-items: center; gap: 1rem; }
                .fav-icon { width: 2.5rem; height: 2.5rem; flex-shrink: 0; }
                .fav-world-info strong { font-weight: 600; color: var(--color-text-primary); }
                .fav-world-info span { color: var(--color-text-secondary); }
                .fav-actions { display: flex; gap: 0.5rem; flex-shrink: 0; }
                
                .btn-small {
                    padding: 0.4rem 0.8rem;
                    font-size: 0.875rem;
                    background: var(--color-surface);
                    color: var(--color-text-secondary);
                    border: 1px solid var(--color-border);
                    font-weight: 400;
                    border-radius: 4px;
                }
                .btn-small[lang="ar"] {
                    font-family: var(--font-arabic);
                }
                .btn-small:hover { background-color: var(--color-bg-light); color: var(--color-text-primary); }
                .btn-small.btn-destructive { color: var(--color-destructive); }
                .btn-small.btn-destructive:hover { background-color: color-mix(in srgb, var(--color-destructive) 10%, transparent); }

                .favorite-item-details { background-color: var(--color-surface); }
                .favorite-item-details summary { cursor: pointer; padding: 0.75rem 1.5rem; font-weight: 600; color: var(--color-text-secondary); background: var(--color-bg); border-top: 1px solid var(--color-border); }
                .favorite-item-details summary[lang="ar"] {
                    font-family: var(--font-arabic);
                }
                .favorite-item-details[open] summary { background-color: var(--color-bg-light); }
                .fav-details-content { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding: 1.5rem; }
                .fav-commentary { font-family: var(--font-arabic); max-height: 300px; overflow-y: auto; border-right: 2px solid var(--color-border); padding-right: 1rem; }
                .fav-commentary p { margin-bottom: 1rem; line-height: 1.8; }
                
                 @media (max-width: 768px) {
                    .fav-details-content { grid-template-columns: 1fr; }
                    .fav-commentary { border-right: none; border-bottom: 2px solid var(--color-border); padding-right: 0; padding-bottom: 1rem; }
                 }

                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideInUp { from { transform: translateY(30px) scale(0.98); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
            `}</style>
        </div>
    );
};

export default FavoritesModal;