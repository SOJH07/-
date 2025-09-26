
import React, { useState, useEffect, useCallback } from 'react';
import type { World } from '../types';
import { WORLDS } from '../constants';
import CodeBlock from './CodeBlock';

interface HistoryItem {
    id: string;
    worldId: string;
    section: string;
    timestamp: number;
    json_prompt: string;
    arabic_commentary: string;
}

interface HistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose }) => {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [copiedStates, setCopiedStates] = useState<Record<string, 'json' | 'commentary' | null>>({});

    useEffect(() => {
        if (isOpen) {
            try {
                const savedHistory = JSON.parse(localStorage.getItem('worldsmithHistory') || '[]');
                setHistory(savedHistory);
            } catch (e) {
                console.error("Failed to load or parse history from localStorage:", e);
                setHistory([]);
            }
        }
    }, [isOpen]);

    const handleCopy = (id: string, type: 'json' | 'commentary', content: string) => {
        let contentToCopy = content;
        if (type === 'json') {
            try {
                contentToCopy = JSON.stringify(JSON.parse(content), null, 2);
            } catch { /* Use original if it fails */ }
        }
        navigator.clipboard.writeText(contentToCopy);
        setCopiedStates(prev => ({ ...prev, [id]: type }));
        setTimeout(() => {
            setCopiedStates(prev => ({ ...prev, [id]: null }));
        }, 2000);
    };

    const handleDelete = (id: string) => {
        if (window.confirm("هل أنت متأكد من أنك تريد حذف هذا السجل؟")) {
            const updatedHistory = history.filter(item => item.id !== id);
            localStorage.setItem('worldsmithHistory', JSON.stringify(updatedHistory));
            setHistory(updatedHistory);
        }
    };

    const handleClearAll = () => {
        if (window.confirm("هل أنت متأكد من أنك تريد مسح سجل التوليد بالكامل؟ لا يمكن التراجع عن هذا الإجراء.")) {
            localStorage.removeItem('worldsmithHistory');
            setHistory([]);
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content card" onClick={e => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose} aria-label="إغلاق نافذة السجل">&times;</button>
                <div className="modal-header">
                    <h2 className="modal-title" lang="ar">سجل التوليد</h2>
                    {history.length > 0 && (
                        <button onClick={handleClearAll} className="btn-small btn-destructive" lang="ar">مسح الكل</button>
                    )}
                </div>
                <div className="history-list">
                    {history.length > 0 ? (
                        history.map(item => {
                            const world = WORLDS.find(w => w.id === item.worldId);
                            const copiedType = copiedStates[item.id];
                            return (
                                <div key={item.id} className="history-item">
                                    <div className="history-item-header">
                                        {world && (
                                            <div className="hist-world-info">
                                                <div className="hist-icon" style={{color: world.palette[2]}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                                                <div>
                                                    <strong>{world.name}</strong> - <span>{item.section}</span>
                                                    <time>{new Date(item.timestamp).toLocaleString()}</time>
                                                </div>
                                            </div>
                                        )}
                                        <div className="hist-actions">
                                            <button onClick={() => handleCopy(item.id, 'json', item.json_prompt)} className="btn-small" disabled={copiedType === 'json'}>
                                                {copiedType === 'json' ? 'تم النسخ!' : 'نسخ JSON'}
                                            </button>
                                            <button onClick={() => handleCopy(item.id, 'commentary', item.arabic_commentary)} className="btn-small" disabled={copiedType === 'commentary'}>
                                                {copiedType === 'commentary' ? 'تم النسخ!' : 'نسخ التعليق'}
                                            </button>
                                            <button onClick={() => handleDelete(item.id)} className="btn-small btn-destructive" aria-label={`حذف سجل: ${world?.name} - ${item.section}`}>حذف</button>
                                        </div>
                                    </div>
                                    <details className="history-item-details">
                                        <summary lang="ar">عرض التفاصيل</summary>
                                        <div className="hist-details-content">
                                            <div className="hist-commentary" lang="ar" dir="rtl">{item.arabic_commentary.split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>
                                            <CodeBlock code={JSON.stringify(JSON.parse(item.json_prompt), null, 2)} />
                                        </div>
                                    </details>
                                </div>
                            );
                        })
                    ) : (
                        <p className="empty-history-message" lang="ar">لا يوجد سجل توليد بعد. سيتم تسجيل النتائج الناجحة هنا.</p>
                    )}
                </div>
            </div>
             <style>{`
                .modal-backdrop { position: fixed; inset: 0; background-color: rgba(247, 245, 242, 0.8); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 1000; animation: fadeIn 0.3s ease-out; }
                body.dark-theme .modal-backdrop { background-color: rgba(26, 26, 30, 0.8); }
                .modal-content { position: relative; padding: 2.5rem; max-width: 900px; width: 90%; max-height: 80vh; overflow-y: auto; animation: slideInUp 0.4s ease-out; display: flex; flex-direction: column; }
                .modal-close-btn { position: absolute; top: 0.75rem; right: 0.75rem; background: none; border: none; color: var(--color-text-secondary); font-size: 2rem; line-height: 1; cursor: pointer; transition: color 0.2s ease; }
                .modal-close-btn:hover { color: var(--color-text-primary); }
                .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--color-border); }
                .modal-title { color: var(--color-text-primary); font-size: 2.5rem; }
                .modal-title[lang="ar"] { font-family: var(--font-arabic); }
                
                .history-list { overflow-y: auto; flex-grow: 1; }
                .empty-history-message { color: var(--color-text-secondary); text-align: center; padding: 3rem 1rem; font-family: var(--font-arabic); }

                .history-item {
                    background-color: var(--color-bg);
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    margin-bottom: 1rem;
                    overflow: hidden;
                }
                .history-item-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 1.5rem;
                    gap: 1rem;
                    flex-wrap: wrap;
                }
                .hist-world-info { display: flex; align-items: center; gap: 1rem; }
                .hist-icon { width: 2.5rem; height: 2.5rem; flex-shrink: 0; }
                .hist-world-info strong { font-weight: 600; color: var(--color-text-primary); display: block; }
                .hist-world-info span { color: var(--color-text-secondary); font-family: var(--font-arabic); }
                .hist-world-info time { font-size: 0.8rem; color: var(--color-text-secondary); opacity: 0.7; display: block; margin-top: 0.25rem;}
                .hist-actions { display: flex; gap: 0.5rem; flex-shrink: 0; }
                
                .btn-small {
                    padding: 0.4rem 0.8rem;
                    font-size: 0.875rem;
                    background: var(--color-surface);
                    color: var(--color-text-secondary);
                    border: 1px solid var(--color-border);
                    font-weight: 400;
                    border-radius: 4px;
                    font-family: var(--font-arabic);
                    cursor: pointer;
                }
                .btn-small:hover { background-color: var(--color-bg-light); color: var(--color-text-primary); }
                .btn-small:disabled { opacity: 0.7; cursor: default; background: color-mix(in srgb, var(--color-accent) 20%, transparent); color: var(--color-accent); border-color: transparent;}
                .btn-small.btn-destructive { color: var(--color-destructive); }
                .btn-small.btn-destructive:hover { background-color: color-mix(in srgb, var(--color-destructive) 10%, transparent); }

                .history-item-details { background-color: var(--color-surface); }
                .history-item-details summary { cursor: pointer; padding: 0.75rem 1.5rem; font-weight: 600; color: var(--color-text-secondary); background: var(--color-bg); border-top: 1px solid var(--color-border); font-family: var(--font-arabic); }
                .history-item-details[open] summary { background-color: var(--color-bg-light); }
                .hist-details-content { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding: 1.5rem; }
                .hist-commentary { max-height: 300px; overflow-y: auto; border-right: 2px solid var(--color-border); padding-right: 1rem; }
                .hist-commentary p { margin-bottom: 1rem; line-height: 1.8; }
                
                 @media (max-width: 768px) {
                    .history-item-header { flex-direction: column; align-items: flex-start; }
                    .hist-details-content { grid-template-columns: 1fr; }
                    .hist-commentary { border-right: none; border-bottom: 2px solid var(--color-border); padding-right: 0; padding-bottom: 1rem; }
                 }

                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideInUp { from { transform: translateY(30px) scale(0.98); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
            `}</style>
        </div>
    );
};

export default HistoryModal;