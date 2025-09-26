import React, { useState, useMemo, useEffect } from 'react';
import type { World, CharacterConfiguration } from '../types';
import { lorePack } from '../lore';

interface CharacterGeneratorProps {
    currentWorld: World;
    onGenerate: (figureType: string, characters: CharacterConfiguration[]) => void;
    isLoading: boolean;
    characterType?: string; // This prop is now optional
}

const CharacterGenerator: React.FC<CharacterGeneratorProps> = ({ currentWorld, onGenerate, isLoading, characterType }) => {
    
    const [selectedType, setSelectedType] = useState<string | null>(characterType || null);
    const [selectedCharacters, setSelectedCharacters] = useState<CharacterConfiguration[]>([]);

    const characterTypes = useMemo(() => ([
        { id: 'ruler_triptych', name_ar: 'الحاكم' },
        { id: 'inhabitants', name_ar: 'السكان' },
        { id: 'army', name_ar: 'الجيش' },
        { id: 'elites', name_ar: 'النخبة' },
    ]), []);
    
    // If the component is controlled by a prop, update the internal state
    useEffect(() => {
        setSelectedType(characterType || null);
    }, [characterType]);

    // Derive names from the currently active type (prop or state)
    const namesForType = useMemo(() => {
        if (!selectedType) return [];
        const registry = lorePack.lore_pack.registry[currentWorld.id as keyof typeof lorePack.lore_pack.registry];
        return (registry[selectedType as keyof typeof registry] as string[]) || [];
    }, [selectedType, currentWorld.id]);

    // Reset character selections when the type or world changes
    useEffect(() => {
        setSelectedCharacters([]);
    }, [selectedType, currentWorld.id]);

    const handleNameToggle = (name: string) => {
        setSelectedCharacters(prev => {
            const isSelected = prev.some(c => c.name === name);
            if (isSelected) {
                return prev.filter(c => c.name !== name);
            } else {
                return [...prev, { name, variations: '' }];
            }
        });
    };

    const handleVariationChange = (name: string, newVariations: string) => {
        setSelectedCharacters(prev => 
            prev.map(c => c.name === name ? { ...c, variations: newVariations } : c)
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedCharacters.length > 0 && selectedType) {
            onGenerate(selectedType, selectedCharacters);
        }
    };
    
    const renderTypeSelector = () => {
        // If characterType is passed as a prop, this section is being used for a specific group, so we don't show the selector.
        if (characterType) return null;

        return (
            <div className="form-group">
                <label lang="ar">1. اختر نوع الشخصية</label>
                <div className="character-grid character-type-grid" role="radiogroup">
                    {characterTypes.map(type => (
                        <button
                            key={type.id}
                            type="button"
                            role="radio"
                            aria-checked={selectedType === type.id}
                            className={`char-card ${selectedType === type.id ? 'active' : ''}`}
                            onClick={() => setSelectedType(type.id)}
                            disabled={isLoading}
                        >
                            {type.name_ar}
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="character-generator-container">
            <h3 lang="ar">مولد الشخصيات المخصص</h3>
            <p lang="ar">اختر شخصية أو أكثر، وأضف تعديلات اختيارية لكل منها، ثم قم بتوليد صورتك.</p>
            <form onSubmit={handleSubmit} className="character-generator-form">
                {renderTypeSelector()}

                {selectedType && (
                    <div className="form-group">
                        <label lang="ar">{characterType ? '1.' : '2.'} اختر شخصية (شخصيات)</label>
                         <div className="character-grid" role="group" aria-label="Figure name selection">
                            {namesForType.map(name => (
                                <button
                                    key={name}
                                    type="button"
                                    role="checkbox"
                                    aria-checked={selectedCharacters.some(c => c.name === name)}
                                    className={`char-card ${selectedCharacters.some(c => c.name === name) ? 'active' : ''}`}
                                    onClick={() => handleNameToggle(name)}
                                    disabled={isLoading}
                                >
                                    {name}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {selectedCharacters.length > 0 && (
                    <div className="form-group">
                        <label lang="ar">{characterType ? '2.' : '3.'} أضف تعديلات (اختياري)</label>
                        <div className="selected-characters-configs">
                            {selectedCharacters.map(char => (
                                <div key={char.name} className="config-card">
                                    <label htmlFor={`variations-${char.name}`} className="config-card-label">{char.name}</label>
                                    <textarea
                                        id={`variations-${char.name}`}
                                        className="variations-textarea"
                                        value={char.variations}
                                        onChange={(e) => handleVariationChange(char.name, e.target.value)}
                                        placeholder="مثال: وضعية قتالية، درع متوهج..."
                                        aria-label={`Optional variations for ${char.name}`}
                                        disabled={isLoading}
                                        dir="rtl"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                <button type="submit" className="btn generate-button" disabled={isLoading || selectedCharacters.length === 0 || !selectedType}>
                    {isLoading ? 'جاري التوليد...' : `ولّد ${selectedCharacters.length > 1 ? `${selectedCharacters.length} شخصيات` : 'الصورة'}`}
                </button>
            </form>
            <style>{`
                .character-generator-container {
                    text-align: center;
                    color: var(--color-text-secondary);
                    margin: auto;
                    max-width: 800px;
                    animation: fadeInRise 0.5s ease-out;
                }
                .character-generator-container h3 {
                    font-size: 1.5rem;
                    color: var(--color-text-primary);
                    font-family: var(--font-display);
                }
                 .character-generator-container h3[lang="ar"], .character-generator-container p[lang="ar"] {
                    font-family: var(--font-arabic);
                }
                .character-generator-container p {
                    margin-top: 0.5rem;
                    margin-bottom: 2rem;
                    font-size: 1rem;
                }
                .character-generator-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .form-group {
                    text-align: left;
                }
                .form-group label {
                    display: block;
                    font-weight: 600;
                    color: var(--color-text-primary);
                    margin-bottom: 0.75rem;
                    font-size: 1rem;
                }
                 .form-group label[lang="ar"] {
                    font-family: var(--font-arabic);
                    text-align: right;
                 }
                .character-generator-form .generate-button {
                    margin-top: 1rem;
                }
                
                .character-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
                    gap: 0.75rem;
                }
                .character-type-grid {
                    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
                }
                .char-card {
                    padding: 0.75rem;
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    background-color: var(--color-surface);
                    color: var(--color-text-secondary);
                    cursor: pointer;
                    transition: all 0.2s ease;
                    font-size: 0.875rem;
                    font-weight: 600;
                    font-family: var(--font-body);
                    text-align: center;
                    line-height: 1.4;
                }
                 .char-card[lang="ar"], .character-type-grid .char-card {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                 }
                .char-card:hover:not(.active) {
                    background-color: var(--color-bg);
                    color: var(--color-text-primary);
                    border-color: var(--color-text-secondary);
                }
                .char-card.active {
                    background-color: var(--realm-accent-color);
                    color: var(--color-surface);
                    border-color: var(--realm-accent-color);
                    transform: scale(1.05);
                    box-shadow: 0 2px 10px color-mix(in srgb, var(--realm-accent-color) 20%, transparent);
                }
                body.dark-theme .char-card.active {
                    color: var(--color-bg);
                }

                .selected-characters-configs {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1rem;
                }
                .config-card {
                    background-color: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    padding: 1rem;
                }
                .config-card-label {
                    font-weight: 600;
                    color: var(--color-text-primary);
                    margin-bottom: 0.75rem;
                    display: block;
                    text-align: center;
                }
                .variations-textarea {
                    width: 100%;
                    min-height: 60px;
                    padding: 0.75rem;
                    font-family: var(--font-body);
                    font-size: 0.95rem;
                    color: var(--color-text-primary);
                    background-color: var(--color-bg);
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    resize: vertical;
                }
                .variations-textarea[dir="rtl"] {
                    font-family: var(--font-arabic);
                }
                .variations-textarea:focus {
                    outline: none;
                    border-color: var(--realm-accent-color);
                    box-shadow: 0 0 10px color-mix(in srgb, var(--realm-accent-color) 20%, transparent);
                }
            `}</style>
        </div>
    );
};

export default CharacterGenerator;
