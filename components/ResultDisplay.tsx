

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import type { GenerationResult, World, CharacterConfiguration, FullPackResult } from '../types';
import InteractiveJsonEditor from './InteractiveJsonEditor';
import Spinner from './Spinner';
import CharacterGenerator from './CharacterGenerator';
import LocationGenerator from './LocationGenerator';
import { SECTION_GROUPS } from '../constants';
import CodeBlock from './CodeBlock';
import EnrichedText from './EnrichedText';

const CHARACTER_SECTIONS = [
    "ruler-portraits",
    "inhabitant-portraits",
    "army-portraits",
    "elite-portraits",
];

interface ResultDisplayProps {
    isLoading: boolean;
    error: string | null;
    result: GenerationResult | FullPackResult | null;
    onRetry: () => void;
    selectedSection: string;
    currentWorld: World;
    onGenerateCharacter: (figureType: string, characters: CharacterConfiguration[]) => void;
}

function isFullPackResult(result: GenerationResult | FullPackResult | null): result is FullPackResult {
    return result !== null && 'full_pack_results' in result;
}

const FormattedCommentary: React.FC<{ commentary: string }> = React.memo(({ commentary }) => {
    const parseInlineBold = (text: string) => {
        const parts = text.split('**');
        return parts.map((part, index) => index % 2 === 1 ? <strong key={index}>{part}</strong> : part);
    };

    const elements = useMemo(() => {
        const lines = commentary.split('\n').filter(line => line.trim() !== '');
        const renderedElements: React.ReactNode[] = [];
        let listBuffer: React.ReactNode[] = [];
        let listType: 'ol' | 'ul' | null = null;

        const flushList = () => {
            if (listBuffer.length > 0 && listType) {
                const ListComponent = listType;
                renderedElements.push(<ListComponent key={`list-${renderedElements.length}`}>{listBuffer}</ListComponent>);
                listBuffer = [];
                listType = null;
            }
        };

        lines.forEach((line, index) => {
            if (line.startsWith('### //')) {
                flushList();
                renderedElements.push(<h3 key={index}>{line.replace(/### \/\/|\/\//g, '').trim()}</h3>);
            } else if (line.startsWith('<hr>')) {
                flushList();
                renderedElements.push(<hr key={index} />);
            } else if (line.startsWith('> ')) {
                flushList();
                renderedElements.push(<blockquote key={index}>{line.substring(2)}</blockquote>);
            } else if (line.startsWith('*   **')) {
                if (listType !== 'ul') flushList();
                listType = 'ul';
                const match = line.match(/\*   \*\*(.*?):\*\* (.*)/);
                if (match) {
                    listBuffer.push(<li key={index}><strong>{match[1]}:</strong> {parseInlineBold(match[2])}</li>);
                }
            } else if (line.match(/^\d+\.\s/)) {
                if (listType !== 'ol') flushList();
                listType = 'ol';
                const match = line.match(/^\d+\.\s+\*\*(.*?):\*\* (.*)/);
                if (match) {
                    listBuffer.push(<li key={index}><strong>{match[1]}:</strong> {parseInlineBold(match[2])}</li>);
                } else {
                     listBuffer.push(<li key={index}>{parseInlineBold(line.replace(/^\d+\.\s+/, ''))}</li>);
                }
            } else {
                flushList();
                renderedElements.push(<p key={index}>{parseInlineBold(line)}</p>);
            }
        });

        flushList();
        return renderedElements;
    }, [commentary]);

    return <div lang="ar" dir="rtl" className="formatted-commentary">{elements}</div>;
});

const ResultDisplay: React.FC<ResultDisplayProps> = ({ 
    isLoading, error, result, onRetry, selectedSection, currentWorld, onGenerateCharacter
}) => {
    const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});
    const [isFavorite, setIsFavorite] = useState(false);
    const [editableJsonString, setEditableJsonString] = useState<string | null>(null);

    // State for Full Pack UI
    const [isAllCopied, setIsAllCopied] = useState(false);
    const [openSection, setOpenSection] = useState<string | null>(null);

    const handleCopyJson = useCallback(async (jsonString: string, id: string) => {
        if (!jsonString) return;
        
        let contentToCopy = jsonString;
        try {
            // Prettify JSON before copying, especially for non-edited prompts
            contentToCopy = JSON.stringify(JSON.parse(jsonString), null, 2);
        } catch {
            // It might be already prettified from the editor, or invalid. Copy as-is.
        }
    
        try {
            await navigator.clipboard.writeText(contentToCopy);
            setCopiedStates(prev => ({ ...prev, [id]: true }));
            setTimeout(() => {
                setCopiedStates(prev => ({ ...prev, [id]: false }));
            }, 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    }, []);

    useEffect(() => {
        if (result) {
            if (isFullPackResult(result)) {
                if (result.full_pack_results.length > 0) {
                    setOpenSection(result.full_pack_results[0].section_slug);
                }
            } else {
                setIsFavorite(false);
                setEditableJsonString(null);
                
                const favorites = JSON.parse(localStorage.getItem('worldsmithFavorites') || '[]');
                const isAlreadySaved = favorites.some((fav: any) => fav.id === result.json_prompt);
                setIsFavorite(isAlreadySaved);

                try {
                    const parsed = JSON.parse(result.json_prompt);
                    const formatted = JSON.stringify(parsed, null, 2);
                    setEditableJsonString(formatted);
                } catch {
                    setEditableJsonString(result.json_prompt);
                }
            }
        }
    }, [result]);
    
    const handleToggleFavorite = () => {
        if (result && !isFullPackResult(result)) {
            let favorites = JSON.parse(localStorage.getItem('worldsmithFavorites') || '[]');
            const resultId = result.json_prompt; 

            if (isFavorite) {
                favorites = favorites.filter((fav: any) => fav.id !== resultId);
                setIsFavorite(false);
            } else {
                const newFavorite = {
                    ...result,
                    id: resultId,
                    worldId: currentWorld.id,
                    section: selectedSection,
                    timestamp: Date.now(),
                };
                favorites.push(newFavorite);
                setIsFavorite(true);
            }
            localStorage.setItem('worldsmithFavorites', JSON.stringify(favorites));
        }
    };

    const handleCopyAll = useCallback(() => {
        if (!result || !isFullPackResult(result)) return;
        const allContent = result.full_pack_results
            .map(item => {
                let formattedJson = item.json_prompt;
                try {
                    formattedJson = JSON.stringify(JSON.parse(item.json_prompt), null, 2);
                } catch {}
                
                return [
                    `// Section: ${item.section_name_ar} (${item.section_slug})`,
                    `// -------------------------------------------------`,
                    `// JSON Prompt:`,
                    formattedJson,
                    `\n// Arabic Commentary:`,
                    item.arabic_commentary
                ].join('\n');
            })
            .join('\n\n// ====================================================================\n\n');
        
        navigator.clipboard.writeText(allContent);
        setIsAllCopied(true);
        setTimeout(() => setIsAllCopied(false), 2000);
    }, [result]);

    const renderContent = () => {
        if (isLoading) {
            return <div className="result-state-container"><Spinner svgString={currentWorld.icon_svg} /></div>;
        }
        if (error) {
            return (
                <div className="result-state-container error-state" role="alert" aria-live="assertive">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
                    <h3 lang="ar">فشل التوليد</h3>
                    <p>{error}</p>
                    <button onClick={onRetry} className="btn retry-button">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.18-3.185m-3.181-4.995L12 12.01M12 12.01L8.82 8.82m3.181 3.191L19.007 3.965" /></svg>
                        <span lang="ar">إعادة المحاولة</span>
                    </button>
                </div>
            );
        }

        // Complex generator views
        const specificCharacterSection = SECTION_GROUPS.flatMap(g => g.sections).find(s => s.slug === selectedSection && CHARACTER_SECTIONS.includes(s.slug));
        if (specificCharacterSection) {
            const characterTypeMap: Record<string, string> = {
                "ruler-portraits": 'ruler_triptych', "inhabitant-portraits": 'inhabitants',
                "army-portraits": 'army', "elite-portraits": 'elites',
            };
            return <div className="result-state-container"><CharacterGenerator currentWorld={currentWorld} onGenerate={onGenerateCharacter} isLoading={isLoading} characterType={characterTypeMap[selectedSection]} /></div>;
        }
        if (selectedSection === "custom-character-portrait") {
            return <div className="result-state-container"><CharacterGenerator currentWorld={currentWorld} onGenerate={onGenerateCharacter} isLoading={isLoading} /></div>;
        }

        if (selectedSection === "Overview") {
             return (
                <div className="overview-container-redesigned">
                    <div className="overview-banner-background" style={{ 
                        background: `radial-gradient(80% 80% at 50% 110%, ${currentWorld.palette[2]}22, transparent), radial-gradient(circle, ${currentWorld.palette[1]}1A, ${currentWorld.palette[0]} 80%)` 
                    }}>
                        <div className="overview-banner-sigil" dangerouslySetInnerHTML={{ __html: currentWorld.icon_svg }} style={{ color: currentWorld.palette[2] }}/>
                        <div className="overview-banner-sigil-glow" dangerouslySetInnerHTML={{ __html: currentWorld.icon_svg }} style={{ color: currentWorld.palette[2] }}/>
                    </div>
                    <div className="overview-content-redesigned">
                        <h2 className="overview-title">{currentWorld.name}</h2>
                        <p className="overview-description">{currentWorld.description}</p>
                        <p className="overview-summary"><EnrichedText text={currentWorld.lore_summary || "No summary available for this realm."} /></p>
                    </div>
                </div>
            );
        }
        
        if (result) {
            if (isFullPackResult(result)) {
                return (
                    <div className="full-pack-container">
                        <div className="result-header">
                            <h2 lang="ar">نتائج التوليد المجمع</h2>
                            <button onClick={handleCopyAll} disabled={isAllCopied} className="btn copy-button">
                                {isAllCopied ? (<><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg><span lang="ar">تم النسخ!</span></>) : (<><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg><span lang="ar">نسخ الكل</span></>)}
                            </button>
                        </div>
                        <div className="full-pack-accordion">
                            {result.full_pack_results.map(item => {
                                let formattedJson = item.json_prompt;
                                try { formattedJson = JSON.stringify(JSON.parse(item.json_prompt), null, 2); } catch {}
                                const isOpen = openSection === item.section_slug;
                                const isCopied = copiedStates[item.section_slug] || false;

                                return (
                                    <div key={item.section_slug} className="pack-accordion-item">
                                        <div className="pack-accordion-header">
                                            <button className="pack-accordion-toggle" onClick={() => setOpenSection(isOpen ? null : item.section_slug)} aria-expanded={isOpen}>
                                                <span>{item.section_name_ar}</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" className={`accordion-arrow ${isOpen ? 'open' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                            <button onClick={(e) => { e.stopPropagation(); handleCopyJson(item.json_prompt, item.section_slug); }} disabled={isCopied} className="btn copy-button header-copy-btn">
                                                {isCopied ? (<><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg><span lang="ar">تم النسخ!</span></>) : (<><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25V5.25m7.332 0l-1.262 1.262M3.84 6.324a2.25 2.25 0 012.25-2.25h3.834a2.25 2.25 0 012.25 2.25v6.176a2.25 2.25 0 01-2.25 2.25H6.09a2.25 2.25 0 01-2.25-2.25V6.324z" /></svg><span lang="ar">نسخ الموجه</span></>)}
                                            </button>
                                        </div>
                                        {isOpen && (
                                            <div className="pack-accordion-content">
                                                <div className="result-grid">
                                                    <div>
                                                        <h3 lang="ar" className="result-subheader">موجه JSON</h3>
                                                        <CodeBlock code={formattedJson} />
                                                    </div>
                                                    <div>
                                                        <h3 lang="ar" className="result-subheader">التعليق</h3>
                                                        <div className="commentary-container">
                                                            <FormattedCommentary commentary={item.arabic_commentary} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            }
            
            if (editableJsonString) {
                const isCopied = copiedStates['single-result'] || false;
                return (
                    <div className="result-wrapper">
                        <div className="result-grid">
                            <div>
                                <div className="result-header">
                                    <h2 lang="ar">موجه JSON المولد</h2>
                                    <div className="result-actions">
                                        <button onClick={handleToggleFavorite} className={`btn favorite-button ${isFavorite ? 'is-favorite' : ''}`} aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
                                        </button>
                                        <button onClick={() => handleCopyJson(editableJsonString, 'single-result')} disabled={isCopied} className="btn copy-button" aria-label="نسخ موجه JSON">
                                            {isCopied ? (<><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg><span lang="ar">تم النسخ!</span></>) : (<><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg><span lang="ar">نسخ JSON</span></>)}
                                        </button>
                                    </div>
                                </div>
                                <InteractiveJsonEditor
                                    jsonString={editableJsonString}
                                    onJsonChange={setEditableJsonString}
                                />
                            </div>
                            <div>
                                <div className="result-header"><h2 lang="ar">التعليق العربي</h2></div>
                                <div className="commentary-container"><FormattedCommentary commentary={(result as GenerationResult).arabic_commentary} /></div>
                            </div>
                        </div>
                    </div>
                );
            }
        }

        return (
            <div className="result-state-container">
                <h3 lang="ar">جاهز للتوليد</h3>
                <p lang="ar">اختر عالمًا وقسمًا للبدء.</p>
            </div>
        );
    };

    return (
        <div className="card result-display-container">
            {renderContent()}
            <style>{`
                /* styles for overview, error, spinner, results etc. */
                .result-display-container { padding: 0; min-height: 500px; display: flex; flex-direction: column; background-color: var(--color-bg-light); border: none; overflow: hidden; }
                .result-state-container { text-align: center; color: var(--color-text-secondary); margin: auto; padding: 2rem; }
                .result-wrapper, .full-pack-container { padding: 2rem; }
                
                /* New Overview Styles */
                .overview-container-redesigned { display: flex; flex-direction: column; height: 100%; text-align: center; border-radius: 8px; overflow: hidden; animation: fadeInRise 0.5s ease-out; }
                .overview-banner-background { height: 250px; flex-shrink: 0; position: relative; display: flex; align-items: center; justify-content: center; }
                .overview-banner-sigil, .overview-banner-sigil-glow { position: absolute; width: 120px; height: 120px; opacity: 0.7; animation: fadeIn 1.5s ease-out; }
                .overview-banner-sigil-glow { opacity: 1; filter: blur(20px) opacity(0.5); animation: fadeIn 1.5s ease-out, sigilPulse 4s infinite ease-in-out; }
                @keyframes sigilPulse { 0%, 100% { transform: scale(1); opacity: 0.4; } 50% { transform: scale(1.05); opacity: 0.6; } }
                .overview-content-redesigned { padding: 2rem; flex-grow: 1; background-color: var(--color-surface); direction: rtl; }
                .overview-title { font-family: var(--font-display); font-size: 3rem; color: var(--color-text-primary); }
                .overview-description { font-family: var(--font-arabic); font-size: 1.25rem; color: var(--color-text-secondary); margin-top: 0.5rem; margin-bottom: 1.5rem; }
                .overview-summary { font-family: var(--font-arabic); font-size: 1.15rem; line-height: 1.9; color: var(--color-text-primary); max-width: 65ch; margin: 0 auto; }

                .result-state-container h3 { font-size: 1.5rem; color: var(--color-text-primary); font-family: var(--font-display); }
                .result-state-container p { margin-top: 0.5rem; font-size: 1rem; }
                .error-state { background: color-mix(in srgb, var(--color-destructive) 10%, transparent); border: 1px solid color-mix(in srgb, var(--color-destructive) 30%, transparent); border-radius: 8px; }
                .error-state svg { height: 2.5rem; width: 2.5rem; color: var(--color-destructive); margin: 0 auto 1rem; }
                .error-state p { max-width: 40rem; margin: 0.5rem auto 0; color: var(--color-text-primary); }
                .retry-button { margin-top: 1.5rem; border: 1px solid var(--color-destructive); color: var(--color-destructive); background: color-mix(in srgb, var(--color-destructive) 20%, transparent); font-weight: 600; }
                .retry-button:hover { background: color-mix(in srgb, var(--color-destructive) 30%, transparent); }
                .retry-button svg { height: 1rem; width: 1rem; margin-right: 0.5rem; }
                .result-wrapper { display: flex; flex-direction: column; gap: 1.5rem; width: 100%; }
                .result-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 1.5rem; animation: fadeInRise 0.6s ease-out; }
                .result-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
                .result-header h2 { font-size: 1.25rem; color: var(--color-text-primary); font-family: var(--font-display); }
                [lang="ar"].result-header h2 { font-family: var(--font-arabic); }
                .result-subheader { font-size: 1.1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--color-text-secondary); font-family: var(--font-arabic); text-align: right; }
                .result-actions { display: flex; align-items: center; gap: 0.5rem; }
                .copy-button { padding: 0.4rem 0.8rem; font-size: 0.875rem; font-family: var(--font-mono); background: var(--color-surface); color: var(--color-text-secondary); border: 1px solid var(--color-border); font-weight: 400; display: inline-flex; align-items: center; gap: 0.5rem;}
                .copy-button:hover { background-color: var(--color-bg); color: var(--color-text-primary); }
                .copy-button svg { height: 1rem; width: 1rem; }
                .copy-button:disabled { background: color-mix(in srgb, var(--color-accent) 20%, transparent); color: var(--color-accent); border-color: var(--color-accent); }
                .copy-button:disabled svg { color: var(--color-accent); }
                .favorite-button { padding: 0.4rem; background: var(--color-surface); color: var(--color-text-secondary); border: 1px solid var(--color-border); }
                .favorite-button:hover { background-color: var(--color-bg); color: var(--color-text-primary); }
                .favorite-button svg { width: 1.25rem; height: 1.25rem; }
                .favorite-button.is-favorite { color: #E6C658; border-color: #E6C658; }
                .commentary-container { background: var(--color-surface); padding: 1.5rem; border-radius: 6px; border: 1px solid var(--color-border); height: 100%; }
                .formatted-commentary { text-align: right; font-family: var(--font-arabic); font-size: 1.15rem; line-height: 1.9; color: var(--color-text-primary); }
                .formatted-commentary h3 { font-family: var(--font-arabic); font-size: 1.6rem; font-weight: 700; color: var(--realm-accent-color); margin-bottom: 1rem; }
                .formatted-commentary hr { border: 0; height: 1px; background: var(--color-border); margin: 1.5rem 0; }
                .formatted-commentary ul, .formatted-commentary ol { padding-right: 1.5rem; margin: 1rem 0; }
                .formatted-commentary ul { list-style-type: '— '; }
                .formatted-commentary li { margin-bottom: 0.75rem; padding-right: 0.5rem; }
                .formatted-commentary p { margin-bottom: 1rem; }
                .formatted-commentary p:last-child { margin-bottom: 0; }
                .formatted-commentary blockquote { margin: 1.5rem 0; padding: 1rem 1.5rem; border-right: 4px solid var(--realm-accent-color); background: var(--color-bg); font-style: italic; }
                
                .full-pack-container { animation: fadeInRise 0.6s ease-out; }
                .full-pack-accordion { border: 1px solid var(--color-border); border-radius: 8px; overflow: hidden; }
                .pack-accordion-item:not(:last-child) { border-bottom: 1px solid var(--color-border); }
                
                .pack-accordion-header { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0.5rem 0.5rem 1.5rem; background-color: var(--color-surface); transition: background-color 0.2s ease; }
                .pack-accordion-header:hover { background-color: var(--color-bg); }
                .pack-accordion-toggle { flex-grow: 1; display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 1rem; background: none; border: none; cursor: pointer; text-align: right; font-family: var(--font-arabic); font-size: 1.25rem; font-weight: 700; color: var(--color-text-primary); }
                .header-copy-btn { flex-shrink: 0; }
                .header-copy-btn span[lang="ar"] { font-family: var(--font-arabic); }

                .accordion-arrow { height: 1.25rem; width: 1.25rem; color: var(--color-text-secondary); transition: transform 0.3s ease; }
                .accordion-arrow.open { transform: rotate(-180deg); }
                .pack-accordion-content { background-color: var(--color-bg); padding: 1.5rem; }
            `}</style>
        </div>
    );
};

export default ResultDisplay;
