import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SECTION_GROUPS, WORLDS } from '../constants';
import { SUBSECTION_DATA } from '../subsections';
import { lorePack } from '../lore';
import type { World } from '../types';
import { location_data } from '../locations';

interface Section {
    name: string;
    name_ar: string;
    slug: string;
    description_ar: string;
    type: 'simple' | 'complex' | 'multi';
    variants?: number;
}

interface SectionSidebarProps {
    currentWorld: World;
    activeView: string;
    batchSelections: Map<string, Set<string>>;
    onSectionSelect: (slug: string) => void;
    onBatchChange: (sectionSlug: string, subSlugs: string[], isChecked: boolean) => void;
    isLoading: boolean;
}

const getSubSectionsForWorld = (sectionSlug: string, world: World): { name: string; slug: string }[] => {
    if (sectionSlug === 'world-location-generator') {
        const locationCategories = location_data[world.id as keyof typeof location_data];
        if (!locationCategories) return [];
        
        const allLocations = Object.values(locationCategories).flat().map(loc => ({
            name: loc.name,
            slug: loc.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
        }));
        return allLocations;
    }
    if (sectionSlug === 'artifacts') {
        const artifacts = lorePack.lore_pack.registry[world.id as keyof typeof lorePack.lore_pack.registry]?.artifacts || [];
        return artifacts.map(name => ({ name, slug: name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') }));
    }

    const characterTypeMap: Record<string, keyof typeof lorePack.lore_pack.registry[keyof typeof lorePack.lore_pack.registry]> = {
        'ruler-portraits': 'ruler_triptych', 'inhabitant-portraits': 'inhabitants',
        'army-portraits': 'army', 'elite-portraits': 'elites',
        'ruler-pose-library': 'ruler_triptych', 'silhouette-test': 'inhabitants'
    };
    const registryKey = characterTypeMap[sectionSlug];
    if (registryKey) {
        const names = lorePack.lore_pack.registry[world.id as keyof typeof lorePack.lore_pack.registry]?.[registryKey] as string[] || [];
        return names.map(name => ({ name, slug: name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') }));
    }

    return SUBSECTION_DATA[sectionSlug] || [];
};

const categoryTranslations: Record<string, string> = {
    cities: "المدن والمراكز الحضرية",
    rural_areas: "المناطق الريفية والمستوطنات",
    natural_landmarks: "المعالم الطبيعية النادرة",
    mysterious_sites: "المواقع الغامضة والأثرية",
    authority_locations: "مواقع السلطة والنظام"
};

const WorldSwitcher: React.FC<{ currentWorld: World }> = ({ currentWorld }) => {
    const [isOpen, setIsOpen] = useState(false);
    const switcherRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (switcherRef.current && !switcherRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="world-switcher-container" ref={switcherRef}>
            <button
                className="world-switcher-trigger"
                onClick={() => setIsOpen(prev => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <div className="switcher-current-icon" style={{ color: currentWorld.palette[2] }} dangerouslySetInnerHTML={{ __html: currentWorld.icon_svg }} />
                <div className="switcher-current-text">
                    <span className="switcher-current-name">{currentWorld.name}</span>
                    <span className="switcher-current-desc">{currentWorld.description_en}</span>
                </div>
                <svg className={`world-switcher-arrow ${isOpen ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
            </button>
            {isOpen && (
                <div className="world-switcher-dropdown" role="listbox">
                    <ul className="world-switcher-list">
                        {WORLDS.map(world => (
                            <li key={world.id}>
                                <Link
                                    to={`/realm/${world.id}`}
                                    className={`world-switcher-item ${currentWorld.id === world.id ? 'active' : ''}`}
                                    onClick={() => setIsOpen(false)}
                                    style={{'--item-accent-color': world.palette[2]} as React.CSSProperties}
                                >
                                    <div className="switcher-item-icon" dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                                    <div className="switcher-item-text">
                                        <span className="switcher-item-name">{world.name}</span>
                                        <span className="switcher-item-desc">{world.description_en}</span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

const SectionSidebar: React.FC<SectionSidebarProps> = ({ currentWorld, activeView, batchSelections, onSectionSelect, onBatchChange, isLoading }) => {
    const [openGroup, setOpenGroup] = useState<string | null>(SECTION_GROUPS[0].title);
    const [expandedMultiSections, setExpandedMultiSections] = useState<Set<string>>(new Set());
    const [expandedLocationCategories, setExpandedLocationCategories] = useState<Set<string>>(new Set());

    const handleToggleGroup = (title: string) => setOpenGroup(prev => (prev === title ? null : title));
    
    const handleToggleMultiSection = (slug: string) => {
        setExpandedMultiSections(prev => {
            const newSet = new Set(prev);
            if (newSet.has(slug)) newSet.delete(slug);
            else newSet.add(slug);
            return newSet;
        });
    };

    const handleToggleLocationCategory = (categoryKey: string) => {
        setExpandedLocationCategories(prev => {
            const newSet = new Set(prev);
            if (newSet.has(categoryKey)) newSet.delete(categoryKey);
            else newSet.add(categoryKey);
            return newSet;
        });
    };

    const handleSimpleClick = (section: Section) => {
        // Toggle selection for simple batch items
        const currentSelection = batchSelections.get(section.slug) || new Set();
        const isSelected = currentSelection.has(section.slug);
        onBatchChange(section.slug, [section.slug], !isSelected);
    };

    const renderBatchItem = (section: Section) => {
        if (section.slug === 'world-location-generator') {
            const locationCategories = location_data[currentWorld.id as keyof typeof location_data];
            if (!locationCategories) return null;

            const allLocations = Object.values(locationCategories).flat();
            const allLocationSlugs = allLocations.map(loc => loc.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''));
            
            const selectedSubs = batchSelections.get(section.slug) || new Set();
            const isAllSelected = allLocationSlugs.length > 0 && selectedSubs.size === allLocationSlugs.length;
            const isIndeterminate = selectedSubs.size > 0 && selectedSubs.size < allLocationSlugs.length;
            const isExpanded = expandedMultiSections.has(section.slug);

            return (
                <div className="multi-section-container">
                    <div className="multi-section-header">
                        <label className="multi-main-label" data-tooltip-ar={section.description_ar}>
                            <input 
                                type="checkbox" 
                                checked={isAllSelected} 
                                ref={el => { if (el) el.indeterminate = isIndeterminate; }}
                                onChange={() => onBatchChange(section.slug, allLocationSlugs, !isAllSelected)} 
                                disabled={isLoading} 
                            />
                            <button
                                onClick={() => handleToggleMultiSection(section.slug)}
                                disabled={isLoading}
                                className="section-name-button"
                                aria-expanded={isExpanded}
                            >
                                <span className="section-name">{section.name} (x{allLocations.length})</span>
                                <svg className={`accordion-arrow ${isExpanded ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            </button>
                        </label>
                    </div>
                    {isExpanded && (
                        <div className="sub-section-list location-categories-list">
                            {Object.entries(locationCategories).map(([categoryKey, locations]) => {
                                if (!Array.isArray(locations) || locations.length === 0) return null;

                                const categorySlugs = locations.map(loc => loc.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''));
                                const selectedInCategoryCount = categorySlugs.filter(slug => selectedSubs.has(slug)).length;
                                const isCategoryAllSelected = categorySlugs.length > 0 && selectedInCategoryCount === categorySlugs.length;
                                const isCategoryIndeterminate = selectedInCategoryCount > 0 && selectedInCategoryCount < categorySlugs.length;
                                const isCategoryExpanded = expandedLocationCategories.has(categoryKey);

                                return (
                                    <div key={categoryKey} className="location-category-item">
                                        <div className="location-category-header">
                                            <label className="multi-main-label">
                                                <input
                                                    type="checkbox"
                                                    checked={isCategoryAllSelected}
                                                    ref={el => { if (el) el.indeterminate = isCategoryIndeterminate; }}
                                                    onChange={() => onBatchChange(section.slug, categorySlugs, !isCategoryAllSelected)}
                                                    disabled={isLoading}
                                                />
                                                <button onClick={() => handleToggleLocationCategory(categoryKey)} className="section-name-button" aria-expanded={isCategoryExpanded}>
                                                    <span className="location-category-name">{categoryTranslations[categoryKey as keyof typeof categoryTranslations] || categoryKey} (x{locations.length})</span>
                                                    <svg className={`accordion-arrow ${isCategoryExpanded ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                                                </button>
                                            </label>
                                        </div>
                                        {isCategoryExpanded && (
                                            <ul className="sub-section-list location-items-list">
                                                {locations.map(loc => {
                                                    const locSlug = loc.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
                                                    return (
                                                        <li key={locSlug}>
                                                            <label>
                                                                <input type="checkbox" checked={selectedSubs.has(locSlug)} onChange={(e) => onBatchChange(section.slug, [locSlug], e.target.checked)} disabled={isLoading} />
                                                                <span className="sub-section-name">{loc.name}</span>
                                                            </label>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            );
        }

        if (section.type === 'multi') {
            const subSections = getSubSectionsForWorld(section.slug, currentWorld);
            const selectedSubs = batchSelections.get(section.slug) || new Set();
            const isAllSelected = subSections.length > 0 && selectedSubs.size === subSections.length;
            const isIndeterminate = selectedSubs.size > 0 && selectedSubs.size < subSections.length;
            const isExpanded = expandedMultiSections.has(section.slug);

            return (
                <div className="multi-section-container">
                    <div className="multi-section-header">
                        <label className="multi-main-label" data-tooltip-ar={section.description_ar}>
                            <input 
                                type="checkbox" 
                                checked={isAllSelected} 
                                ref={el => { if (el) el.indeterminate = isIndeterminate; }}
                                onChange={() => onBatchChange(section.slug, subSections.map(s => s.slug), !isAllSelected)} 
                                disabled={isLoading} 
                            />
                            <button
                                onClick={() => handleToggleMultiSection(section.slug)}
                                disabled={isLoading}
                                className="section-name-button"
                                aria-expanded={isExpanded}
                            >
                                <span className="section-name">{section.name} (x{subSections.length || section.variants})</span>
                                <svg className={`accordion-arrow ${isExpanded ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            </button>
                        </label>
                    </div>
                    {isExpanded && (
                        <div className="sub-section-list">
                            <ul>
                                {subSections.map(sub => (
                                    <li key={sub.slug}>
                                        <label>
                                            <input type="checkbox" checked={selectedSubs.has(sub.slug)} onChange={(e) => onBatchChange(section.slug, [sub.slug], e.target.checked)} disabled={isLoading} />
                                            <span className="sub-section-name">{sub.name}</span>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            );
        }

        const isSelected = batchSelections.has(section.slug);
        const isActive = activeView === section.slug;

        return (
             <li className={`section-item-wrapper ${isSelected ? 'selected' : ''} ${isActive ? 'active' : ''}`}>
                 <label className="simple-section-label" data-tooltip-ar={section.description_ar}>
                     <input 
                         type="checkbox" 
                         checked={isSelected} 
                         onChange={() => handleSimpleClick(section)} 
                         disabled={isLoading}
                     />
                    <span className="section-name">{section.name}</span>
                </label>
            </li>
        );
    };

    return (
        <nav className="card realm-section-nav" aria-label="Content Sections" style={{'--animation-delay': '0.3s'} as React.CSSProperties}>
            <WorldSwitcher currentWorld={currentWorld} />
            <button 
                onClick={() => onSectionSelect("Overview")} 
                disabled={isLoading} 
                className={`overview-button ${activeView === "Overview" ? 'active' : ''}`}
                data-tooltip-ar="عرض نظرة عامة على العالم وملخصه الأساسي."
            >
                Overview
            </button>
            <div className="section-accordion">
                {SECTION_GROUPS.map((group) => {
                    const isOpen = openGroup === group.title;
                    const selectionCount = group.sections.reduce((acc, s) => {
                        const sectionSelection = batchSelections.get(s.slug);
                        if (!sectionSelection) return acc;
                        // For simple types, a non-empty set means 1 selection. For multi, it's the size.
                        if (s.type === 'simple') return acc + (sectionSelection.size > 0 ? 1 : 0);
                        return acc + sectionSelection.size;
                    }, 0);
                    return (
                        <div key={group.title} className="accordion-item">
                            <button onClick={() => handleToggleGroup(group.title)} className="accordion-header" aria-expanded={isOpen}>
                                <div className="accordion-title">
                                    <span dangerouslySetInnerHTML={{ __html: group.icon }} />
                                    <span>{group.title}</span>
                                    {selectionCount > 0 && <span className="selection-badge">{selectionCount}</span>}
                                </div>
                                <svg xmlns="http://www.w3.org/2000/svg" className={`accordion-arrow ${isOpen ? 'open' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            </button>
                            <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                                <ul>
                                    {group.sections.map((section) => (
                                        section.type === 'complex' ? (
                                            <li key={section.slug}>
                                                <button onClick={() => onSectionSelect(section.slug)} disabled={isLoading} className={`section-item complex-item ${activeView === section.slug ? 'active' : ''}`} data-tooltip-ar={section.description_ar}>
                                                    <span className="section-name">{section.name}</span>
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                                                </button>
                                            </li>
                                        ) : (
                                            <li key={section.slug}>{renderBatchItem(section as Section)}</li>
                                        )
                                    ))}
                                </ul>
                            </div>
                        </div>
                    );
                })}
            </div>
            <style>{`
                .realm-section-nav { 
                    padding: 0.75rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                .overview-button { width: 100%; padding: 0.85rem 1.25rem; border-radius: 6px; text-align: left; background-color: var(--color-surface); border: 1px solid var(--color-border); cursor: pointer; font-weight: 600; font-size: 1.1rem; color: var(--color-text-primary); transition: all 0.2s ease; }
                .overview-button:disabled { opacity: 0.5; cursor: not-allowed; }
                .overview-button:hover:not(.active) { background-color: var(--color-bg); border-color: var(--color-text-secondary); }
                .overview-button.active { background-color: var(--realm-accent-color); border-color: var(--realm-accent-color); color: var(--color-surface); box-shadow: 0 2px 10px color-mix(in srgb, var(--realm-accent-color) 20%, transparent); }
                body.dark-theme .overview-button.active { color: var(--color-bg); }

                /* New World Switcher Styles */
                .world-switcher-container { position: relative; }
                .world-switcher-trigger {
                    display: flex; align-items: center; gap: 1rem; width: 100%;
                    padding: 0.75rem 1rem; background-color: var(--color-surface);
                    border: 1px solid var(--color-border); border-radius: 8px;
                    cursor: pointer; transition: all 0.2s ease; text-align: left;
                }
                .world-switcher-trigger:hover {
                    border-color: var(--realm-accent-color);
                    box-shadow: 0 0 10px color-mix(in srgb, var(--realm-accent-color) 20%, transparent);
                }
                .switcher-current-icon { width: 2.5rem; height: 2.5rem; flex-shrink: 0; }
                .switcher-current-text { flex-grow: 1; min-width: 0; }
                .switcher-current-name {
                    display: block; font-family: var(--font-display); font-size: 1.5rem;
                    color: var(--color-text-primary); line-height: 1.2; font-weight: 700;
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .switcher-current-desc {
                    display: block; font-size: 0.85rem; color: var(--color-text-secondary);
                    font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .world-switcher-arrow {
                    width: 1.5rem; height: 1.5rem; color: var(--color-text-secondary);
                    transition: transform 0.3s ease; flex-shrink: 0;
                }
                .world-switcher-arrow.open { transform: rotate(180deg); }
                .world-switcher-dropdown {
                    position: absolute; top: calc(100% + 0.5rem); left: 0; right: 0; z-index: 100;
                    background-color: var(--color-surface); border: 1px solid var(--color-border);
                    border-radius: 8px; box-shadow: 0 8px 30px rgba(0,0,0,0.1);
                    max-height: 400px; overflow-y: auto;
                    animation: fadeInRiseDropdown 0.3s ease-out;
                }
                body.dark-theme .world-switcher-dropdown { box-shadow: 0 8px 30px rgba(0,0,0,0.3); }
                .world-switcher-list { list-style: none; padding: 0.5rem; }
                .world-switcher-item {
                    display: flex; align-items: center; gap: 1rem; padding: 0.75rem 1rem;
                    border-radius: 6px; text-decoration: none;
                    transition: background-color 0.2s ease, border-color 0.2s ease;
                    border: 2px solid transparent;
                }
                .world-switcher-item:hover { background-color: var(--color-bg); border-color: var(--item-accent-color); }
                .world-switcher-item.active {
                    background-color: color-mix(in srgb, var(--realm-accent-color) 15%, transparent);
                    border-color: var(--realm-accent-color);
                }
                .switcher-item-icon { width: 2rem; height: 2rem; flex-shrink: 0; color: var(--item-accent-color); }
                .switcher-item-text { flex-grow: 1; min-width: 0; }
                .switcher-item-name {
                    display: block; font-size: 1.1rem; font-weight: 700; color: var(--color-text-primary);
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .switcher-item-desc {
                    display: block; font-size: 0.8rem; color: var(--color-text-secondary);
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .world-switcher-item.active .switcher-item-name { color: var(--realm-accent-color); }

                .section-accordion { border: 1px solid var(--color-border); border-radius: 6px; overflow: hidden; }
                .accordion-item:not(:last-child) { border-bottom: 1px solid var(--color-border); }
                .accordion-header { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 0.9rem 1rem; background-color: var(--color-surface); border: none; cursor: pointer; text-align: left; transition: background-color 0.2s ease; }
                .accordion-header:hover { background-color: var(--color-bg); }
                .accordion-title { display: flex; align-items: center; gap: 0.75rem; font-weight: 600; font-size: 1rem; color: var(--color-text-primary); }
                .accordion-title svg { width: 1.1rem; height: 1.1rem; color: var(--color-text-secondary); }
                .accordion-arrow { height: 1.25rem; width: 1.25rem; color: var(--color-text-secondary); transition: transform 0.3s ease; }
                .accordion-arrow.open { transform: rotate(180deg); }
                .accordion-content { max-height: 0; overflow: hidden; transition: max-height 0.4s ease-in-out; background-color: var(--color-bg); }
                .accordion-content.open { max-height: 600px; overflow-y: auto; }
                .accordion-content ul { list-style: none; padding: 0.5rem; }
                .accordion-content ul li { margin-bottom: 0.25rem; }
                
                .section-item { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: 4px; text-align: left; background: none; border: none; cursor: pointer; font-weight: 400; font-size: 0.95rem; color: var(--color-text-secondary); transition: all 0.2s ease; }
                .section-item.complex-item:hover { background-color: var(--color-bg-light); color: var(--color-text-primary); }
                .section-item.complex-item.active { background-color: color-mix(in srgb, var(--realm-accent-color) 10%, transparent); color: var(--realm-accent-color); font-weight: 600; }
                .section-item.complex-item svg { width: 1rem; height: 1rem; }
                
                .selection-badge { background-color: var(--realm-accent-color); color: white; font-size: 0.75rem; font-weight: bold; padding: 2px 6px; border-radius: 8px; line-height: 1; }
                body.dark-theme .selection-badge { color: var(--color-bg); }

                /* Unified Checkbox Styles */
                input[type="checkbox"] { accent-color: var(--realm-accent-color); width: 16px; height: 16px; flex-shrink: 0; margin-right: 0.25rem; }
                .simple-section-label, .multi-main-label { display: flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1rem; border-radius: 4px; transition: background-color 0.2s ease; cursor: pointer; width: 100%; }
                .simple-section-label:hover { background-color: var(--color-bg-light); }
                .section-item-wrapper.selected .simple-section-label { background-color: color-mix(in srgb, var(--realm-accent-color) 10%, transparent); }
                .section-item-wrapper.selected .section-name, .multi-main-label:has(input:checked) .section-name { color: var(--realm-accent-color); font-weight: 600; }

                .multi-section-container { display: flex; flex-direction: column; }
                .multi-section-header { display: flex; }
                .multi-main-label { padding-right: 0.5rem; }
                .multi-main-label:hover { background-color: var(--color-bg-light); }
                .section-name-button { display: flex; flex-grow: 1; justify-content: space-between; align-items: center; background: none; border: none; padding: 0; margin: 0; text-align: left; cursor: pointer; }
                .section-name { color: var(--color-text-secondary); transition: color 0.2s ease; font-size: 0.95rem; }
                
                .sub-section-list { padding: 0.25rem 0.5rem 0.5rem 2.25rem; background: var(--color-bg-light); }
                .sub-section-list ul { list-style: none; margin: 0; padding: 0; }
                .sub-section-list li label { display: flex; align-items: center; gap: 0.75rem; padding: 0.6rem 0.5rem; border-radius: 4px; cursor: pointer; transition: background-color 0.2s ease; }
                .sub-section-list li label:hover { background-color: var(--color-surface); }
                .sub-section-name { font-size: 0.9rem; color: var(--color-text-primary); }
                .sub-section-name[lang="ar"] { font-family: var(--font-arabic); }

                /* New styles for categorized location generator */
                .location-categories-list { padding: 0.5rem; background-color: var(--color-surface); }
                .location-category-item { background: var(--color-bg); border-radius: 4px; margin-bottom: 0.25rem; }
                .location-category-header .multi-main-label { padding: 0.5rem; gap: 0.5rem; }
                .location-category-header .multi-main-label:hover { background-color: var(--color-bg-light); }
                .location-category-name {
                    font-family: var(--font-arabic);
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: var(--color-text-primary);
                }
                .location-category-header .section-name-button { padding: 0; }
                .location-category-header .accordion-arrow { width: 1rem; height: 1rem; }
                .location-items-list {
                    background-color: var(--color-bg-light);
                    border-top: 1px solid var(--color-border);
                    padding-left: 1.5rem !important;
                }
            `}</style>
        </nav>
    );
};

export default SectionSidebar;