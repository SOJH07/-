import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import type { GenerationResult, FullPackResult, World, CharacterConfiguration } from '../types';
import { WORLDS, DEFAULT_SECTION, SECTION_GROUPS } from '../constants';
import { generateContent, BatchRequestItem } from '../services/geminiService';
import ResultDisplay from './ResultDisplay';
import Header from './Header';
import ControlPanel from './ControlPanel';
import SectionSidebar from './SectionSidebar';
import RealmCodex from './RealmCodex';
import LoreModal from './LoreModal';
import { SUBSECTION_DATA } from '../subsections';
import { lorePack } from '../lore';
import { location_data } from '../locations';

// Helper function for parsing API errors into user-friendly messages.
const parseApiError = (error: unknown): string => {
    if (error instanceof Error) {
        if (error.message.includes("API_KEY")) {
            return "Gemini API key is not configured or is invalid. Please ensure the API_KEY environment variable is set correctly.";
        }
        if (error.message.includes("SAFETY")) {
            return "The request was blocked by the API's safety settings. Please adjust the prompt or try a different request.";
        }
        if (error.message.includes("400")) {
            return "The API received an invalid request. This may be due to a malformed prompt or an unsupported configuration. Please try again.";
        }
        if (error.message.includes("429")) {
            return "The API is currently overloaded or rate limits have been exceeded. Please wait a moment before trying again.";
        }
        if (error.message.includes("500") || error.message.includes("503")) {
            return "The Gemini API is currently experiencing server issues. We apologize for the inconvenience. Please try again later.";
        }
        return `An API error occurred: ${error.message}`;
    }
    return 'An unknown error occurred. Please check the browser console for more details.';
};

// Type for the state object saved to localStorage
interface RealmState {
    result: GenerationResult | FullPackResult | null;
    error: string | null;
    activeView: string;
    batchSelections: [string, string[]][]; // Serializable format for Map
    timestamp: number;
}

const HISTORY_LIMIT = 100; // Max number of history entries

const addToHistory = (entryData: {
    worldId: string;
    section: string;
    json_prompt: string;
    arabic_commentary: string;
}) => {
    try {
        const newHistoryEntry = { ...entryData, id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`, timestamp: Date.now() };
        let history = JSON.parse(localStorage.getItem('worldsmithHistory') || '[]');
        history.unshift(newHistoryEntry);
        if (history.length > HISTORY_LIMIT) {
            history = history.slice(0, HISTORY_LIMIT);
        }
        localStorage.setItem('worldsmithHistory', JSON.stringify(history));
    } catch (e) {
        console.error("Failed to update generation history:", e);
    }
};

const getSubSectionsForWorld = (sectionSlug: string, worldId: string): { name: string; slug: string }[] => {
    if (sectionSlug === 'world-location-generator') {
        const locationCategories = location_data[worldId as keyof typeof location_data];
        if (!locationCategories) return [];
        
        const allLocations = Object.values(locationCategories).flat().map(loc => ({
            name: loc.name,
            slug: loc.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
        }));
        return allLocations;
    }

    if (sectionSlug === 'artifacts') {
        const artifacts = lorePack.lore_pack.registry[worldId as keyof typeof lorePack.lore_pack.registry]?.artifacts || [];
        return artifacts.map(name => ({ name, slug: name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') }));
    }

    const characterTypeMap: Record<string, keyof typeof lorePack.lore_pack.registry[keyof typeof lorePack.lore_pack.registry]> = {
        'ruler-portraits': 'ruler_triptych', 'inhabitant-portraits': 'inhabitants',
        'army-portraits': 'army', 'elite-portraits': 'elites',
        'ruler-pose-library': 'ruler_triptych', 'silhouette-test': 'inhabitants'
    };
    const registryKey = characterTypeMap[sectionSlug];
    if (registryKey) {
        const names = lorePack.lore_pack.registry[worldId as keyof typeof lorePack.lore_pack.registry]?.[registryKey] as string[] || [];
        return names.map(name => ({ name, slug: name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') }));
    }

    return SUBSECTION_DATA[sectionSlug] || [];
};


const RealmPage: React.FC = () => {
    const { worldId } = useParams<{ worldId: string }>();
    const findWorld = useCallback(() => WORLDS.find(w => w.id === worldId) || WORLDS[0], [worldId]);

    const [currentWorld, setCurrentWorld] = useState<World>(findWorld());
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<GenerationResult | FullPackResult | null>(null);
    const [activeView, setActiveView] = useState<string>(DEFAULT_SECTION);
    const [batchSelections, setBatchSelections] = useState<Map<string, Set<string>>>(new Map());
    const [combineIntoOnePanel, setCombineIntoOnePanel] = useState<boolean>(true);
    const [isLoreModalOpen, setIsLoreModalOpen] = useState<boolean>(false);
    
    const containerRef = useRef<HTMLDivElement>(null);
    const sidebarLeftRef = useRef<HTMLElement>(null);
    // FIX: The type for a <main> element ref should be HTMLElement.
    const mainContentRef = useRef<HTMLElement>(null);
    const sidebarRightRef = useRef<HTMLElement>(null);

    const saveState = useCallback(() => {
        const stateToSave = {
            result,
            error,
            activeView,
            batchSelections: Array.from(batchSelections.entries()).map(([key, value]) => [key, Array.from(value)]),
            timestamp: Date.now()
        };
        try {
            localStorage.setItem(`realmState_${currentWorld.id}`, JSON.stringify(stateToSave));
        } catch (e) {
            console.error("Failed to save state to localStorage:", e);
        }
    }, [currentWorld.id, result, error, activeView, batchSelections]);

    useEffect(() => {
        saveState();
    }, [result, error, activeView, batchSelections, saveState]);

    useEffect(() => {
        const newWorld = findWorld();
        setCurrentWorld(newWorld);
        
        try {
            const savedStateJSON = localStorage.getItem(`realmState_${newWorld.id}`);
            if (savedStateJSON) {
                const savedState: RealmState = JSON.parse(savedStateJSON);
                setResult(savedState.result || null);
                setError(savedState.error || null);
                setActiveView(savedState.activeView || DEFAULT_SECTION);
                setBatchSelections(new Map(savedState.batchSelections.map(([key, value]) => [key, new Set(value)])) || new Map());
            } else {
                setResult(null);
                setError(null);
                setActiveView(DEFAULT_SECTION);
                setBatchSelections(new Map());
            }
        } catch (e) {
            console.error("Failed to parse saved realm state:", e);
            localStorage.removeItem(`realmState_${newWorld.id}`);
        }

        document.documentElement.style.setProperty('--realm-accent-color', newWorld.virtue_color);
        document.documentElement.style.setProperty('--virtue-color', newWorld.virtue_color);
        document.documentElement.style.setProperty('--vice-color', newWorld.vice_color);
        localStorage.setItem('lastRealmId', newWorld.id);
    }, [worldId, findWorld]);

    // Keyboard shortcut navigation effect
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Use Alt key as modifier for accessibility, as Ctrl can conflict with browser/AT shortcuts.
            if (event.altKey && !event.shiftKey && !event.ctrlKey) {
                let target: HTMLElement | null = null;
                switch (event.key) {
                    case '1':
                        target = sidebarLeftRef.current;
                        break;
                    case '2':
                        target = mainContentRef.current;
                        break;
                    case '3':
                        target = sidebarRightRef.current;
                        break;
                    default:
                        return; // Exit if not one of our shortcuts
                }

                if (target) {
                    event.preventDefault();
                    // Find the first focusable element within the target container
                    const focusable = target.querySelector<HTMLElement>(
                        'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), details, [tabindex]:not([tabindex="-1"])'
                    );
                    // If a focusable element is found, focus it
                    if (focusable) {
                        focusable.focus();
                    }
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        // Cleanup the event listener on component unmount
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []); // Empty dependency array means this effect runs once on mount and cleans up on unmount.

    const allSections = useMemo(() => SECTION_GROUPS.flatMap(g => g.sections), []);

    const handleSectionSelect = useCallback((slug: string) => {
        setActiveView(slug);
        setResult(null);
        setError(null);
        
        const isComplex = allSections.some(s => s.slug === slug && s.type === 'complex');
        if(isComplex) {
            setBatchSelections(new Map());
        }
    }, [allSections]);

    const handleBatchChange = useCallback((sectionSlug: string, subSlugs: string[], isChecked: boolean) => {
        // FIX: Explicitly typing `prev` corrects the type inference for `get`, ensuring `currentSectionSubs` is a Set.
        setBatchSelections((prev: Map<string, Set<string>>) => {
            const newSelections = new Map(prev);
            
            if (sectionSlug === 'full-world-pack' && isChecked) {
                newSelections.clear();
                newSelections.set('full-world-pack', new Set(['full-world-pack']));
                return newSelections;
            } else if (sectionSlug === 'full-world-pack' && !isChecked) {
                newSelections.delete('full-world-pack');
                return newSelections;
            }
            
            if (newSelections.has('full-world-pack')) {
                newSelections.delete('full-world-pack');
            }

            const currentSectionSubs = newSelections.get(sectionSlug) || new Set<string>();

            if (isChecked) {
                subSlugs.forEach(slug => currentSectionSubs.add(slug));
            } else {
                subSlugs.forEach(slug => currentSectionSubs.delete(slug));
            }

            if (currentSectionSubs.size === 0) {
                newSelections.delete(sectionSlug);
            } else {
                newSelections.set(sectionSlug, currentSectionSubs);
            }

            if (newSelections.size > 0 && activeView !== 'batch-result') {
                 const isComplex = allSections.some(s => s.slug === activeView && s.type === 'complex');
                 if (isComplex) {
                    setActiveView('Overview');
                 }
            }
            return newSelections;
        });
        setResult(null);
        setError(null);
    }, [activeView, allSections]);

    const handleGenerateCharacter = useCallback(async (figureType: string, characters: CharacterConfiguration[]) => {
        setIsLoading(true);
        setError(null);
        setResult(null);
        setActiveView('custom-character-portrait');

        try {
            const sectionSlug = characters.length > 1 ? "CUSTOM CHARACTER LINEUP" : "SINGLE FIGURE PORTRAIT";
            const response = await generateContent(
                currentWorld.id,
                undefined,
                { figureType, characters },
                sectionSlug
            );
            setResult(response);
            if ('json_prompt' in response) {
                addToHistory({
                    worldId: currentWorld.id,
                    section: `${figureType}: ${characters.map(c => c.name).join(', ')}`,
                    json_prompt: response.json_prompt,
                    arabic_commentary: response.arabic_commentary,
                });
            }
        } catch (e) {
            setError(parseApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, [currentWorld.id]);

    const handleBatchGenerate = useCallback(async () => {
        if (batchSelections.size === 0) {
            setError("Please select at least one item to generate.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);
        setActiveView('batch-result'); 

        const batchRequest: BatchRequestItem[] = [];
        
        batchSelections.forEach((subSlugs, sectionSlug) => {
            const sectionInfo = allSections.find(s => s.slug === sectionSlug);
            if (!sectionInfo) return;

            if (sectionSlug === 'full-world-pack') {
                 batchRequest.push({ sectionSlug, isAll: true, selections: new Set() });
                 return;
            }
            
            // Treat simple types as a selection of one item for unified logic
            if (sectionInfo.type === 'simple') {
                batchRequest.push({ sectionSlug, isAll: true, selections: subSlugs });
            } else if (sectionInfo.type === 'multi') {
                const allSubSectionSlugs = getSubSectionsForWorld(sectionSlug, currentWorld.id).map(s => s.slug);
                const isAll = subSlugs.size === allSubSectionSlugs.length;
                batchRequest.push({ sectionSlug, isAll, selections: subSlugs });
            }
        });
        
        try {
            const response = await generateContent(currentWorld.id, batchRequest, undefined, undefined, combineIntoOnePanel);
            setResult(response);
            
            if ('full_pack_results' in response) {
                response.full_pack_results.forEach(item => {
                     addToHistory({
                        worldId: currentWorld.id,
                        section: item.section_name_ar || item.section_slug,
                        json_prompt: item.json_prompt,
                        arabic_commentary: item.arabic_commentary
                    });
                });
            }

        } catch (e) {
            setError(parseApiError(e));
        } finally {
            setIsLoading(false);
        }
    }, [batchSelections, currentWorld.id, combineIntoOnePanel, allSections]);
    
    const handleRetry = useCallback(() => {
        if (batchSelections.size > 0) {
            handleBatchGenerate();
        } else {
            setError("Cannot retry. Please make a selection for batch generation or re-submit from a specific generator.");
        }
    }, [batchSelections, handleBatchGenerate]);

    return (
        <div className={`realm-page-container realm-page-container--${currentWorld.id}`} ref={containerRef}>
            <Header />
            <ControlPanel
                batchSelections={batchSelections}
                isLoading={isLoading}
                onGenerate={handleBatchGenerate}
                combineIntoOnePanel={combineIntoOnePanel}
                onCombineToggle={() => setCombineIntoOnePanel(prev => !prev)}
            />
            <div className="realm-page-layout">
                <aside className="realm-sidebar-left" ref={sidebarLeftRef}>
                     <SectionSidebar
                        currentWorld={currentWorld}
                        activeView={activeView}
                        batchSelections={batchSelections}
                        onSectionSelect={handleSectionSelect}
                        onBatchChange={handleBatchChange}
                        isLoading={isLoading}
                    />
                </aside>
                <main className="realm-main-content-center" ref={mainContentRef}>
                    <ResultDisplay
                        isLoading={isLoading}
                        error={error}
                        result={result}
                        onRetry={handleRetry}
                        selectedSection={activeView}
                        currentWorld={currentWorld}
                        onGenerateCharacter={handleGenerateCharacter}
                    />
                </main>
                <aside className="realm-sidebar-right" ref={sidebarRightRef}>
                    <div className="sidebar-right-sticky-content">
                        <RealmCodex currentWorld={currentWorld} onOpenLoreModal={() => setIsLoreModalOpen(true)} />
                    </div>
                </aside>
            </div>
            <LoreModal
                isOpen={isLoreModalOpen}
                onClose={() => setIsLoreModalOpen(false)}
                world={currentWorld}
            />
            <style>{`
                .realm-page-container {
                    display: flex;
                    flex-direction: column;
                    min-height: 100vh;
                    overflow-x: hidden;
                    position: relative;
                }
                .realm-page-layout {
                    display: grid;
                    grid-template-columns: 340px 1fr 380px;
                    gap: 1.5rem;
                    padding: 1.5rem;
                    padding-top: 6rem; /* Make space for the fixed toolbar */
                    flex-grow: 1;
                    width: 100%;
                    max-width: 1800px;
                    margin: 0 auto;
                    align-items: flex-start;
                }
                .realm-sidebar-left, .realm-main-content-center, .realm-sidebar-right {
                    min-width: 0;
                }
                .realm-sidebar-right {
                    position: relative;
                }
                .sidebar-right-sticky-content {
                    position: sticky;
                    top: 6rem; /* Adjust for toolbar */
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .card {
                    background-color: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 8px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.05);
                    animation: fadeInRise 0.8s ease-out backwards;
                }
                @media (max-width: 1300px) {
                    .realm-page-layout {
                        grid-template-columns: 320px 1fr;
                    }
                    .realm-sidebar-right {
                        grid-column: 1 / -1;
                        order: 3;
                    }
                    .sidebar-right-sticky-content {
                        position: static;
                        flex-direction: row;
                        align-items: flex-start;
                    }
                    .sidebar-right-sticky-content > * {
                        flex: 1;
                    }
                }
                @media (max-width: 900px) {
                    .realm-page-layout {
                        grid-template-columns: 1fr;
                        padding: 1rem;
                        padding-top: 6rem;
                    }
                    .realm-main-content-center { order: 1; }
                    .realm-sidebar-left { order: 2; }
                    .realm-sidebar-right { order: 3; }
                    .sidebar-right-sticky-content {
                        flex-direction: column;
                    }
                }
            `}</style>
        </div>
    );
};

export default RealmPage;