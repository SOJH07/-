import React from 'react';

interface FilterPanelProps {
    virtues: string[];
    vices: string[];
    activeFilter: { type: 'virtue' | 'vice', value: string } | null;
    onFilterChange: (type: 'virtue' | 'vice', value: string) => void;
    onClear: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ virtues, vices, activeFilter, onFilterChange, onClear }) => {
    const handleFilterClick = (type: 'virtue' | 'vice', value: string) => {
        if (activeFilter?.type === type && activeFilter.value === value) {
            onClear();
        } else {
            onFilterChange(type, value);
        }
    };

    return (
        <>
            <div className="filter-panel card">
                <div className="filter-header">
                    <h3 lang="ar">تصفية حسب المحور الفلسفي</h3>
                    {activeFilter && (
                        <button onClick={onClear} className="clear-filter-btn">
                            <span lang="ar">مسح الفلتر</span> &times;
                        </button>
                    )}
                </div>
                <div className="filter-group">
                    <h4 lang="ar">الفضائل</h4>
                    <div className="filter-tags">
                        {virtues.map(virtue => (
                            <button 
                                key={virtue} 
                                className={`filter-tag ${activeFilter?.type === 'virtue' && activeFilter.value === virtue ? 'active' : ''}`}
                                onClick={() => handleFilterClick('virtue', virtue)}
                                style={activeFilter?.type === 'virtue' && activeFilter.value === virtue ? { backgroundColor: 'var(--realm-accent-color)', borderColor: 'var(--realm-accent-color)' } : {}}
                            >
                                {virtue}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="filter-group">
                    <h4 lang="ar">الرذائل</h4>
                    <div className="filter-tags">
                        {vices.map(vice => (
                            <button 
                                key={vice} 
                                className={`filter-tag ${activeFilter?.type === 'vice' && activeFilter.value === vice ? 'active' : ''}`}
                                onClick={() => handleFilterClick('vice', vice)}
                                style={activeFilter?.type === 'vice' && activeFilter.value === vice ? { backgroundColor: 'var(--realm-accent-color)', borderColor: 'var(--realm-accent-color)' } : {}}
                            >
                                {vice}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
             <style>{`
                .filter-panel {
                    margin-top: 2rem;
                    padding: 1.5rem;
                    background-color: color-mix(in srgb, var(--color-surface) 70%, transparent);
                    border: 1px solid var(--color-border);
                    animation: fadeInRise 1s ease-out 0.6s backwards;
                }
                .filter-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1rem;
                }
                .filter-header h3 {
                    font-family: var(--font-arabic);
                    font-size: 1.25rem;
                    color: var(--color-text-primary);
                    margin: 0;
                }
                .clear-filter-btn {
                    background: none;
                    border: none;
                    color: var(--color-text-secondary);
                    font-size: 0.9rem;
                    cursor: pointer;
                    transition: color 0.2s ease;
                }
                .clear-filter-btn span {
                     font-family: var(--font-arabic);
                }
                .clear-filter-btn:hover {
                    color: var(--color-destructive);
                }
                .filter-group {
                    margin-bottom: 1rem;
                }
                .filter-group:last-child {
                    margin-bottom: 0;
                }
                .filter-group h4 {
                    font-family: var(--font-arabic);
                    font-size: 1rem;
                    font-weight: 700;
                    color: var(--color-text-secondary);
                    margin-bottom: 0.75rem;
                    padding-bottom: 0.5rem;
                    border-bottom: 1px solid var(--color-border-light);
                }
                .filter-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }
                .filter-tag {
                    padding: 0.3rem 0.8rem;
                    border: 1px solid var(--color-border);
                    border-radius: 1rem;
                    background-color: var(--color-surface);
                    color: var(--color-text-secondary);
                    cursor: pointer;
                    transition: all 0.2s ease;
                    font-size: 0.8rem;
                    font-weight: 600;
                }
                .filter-tag:hover {
                    border-color: var(--color-text-primary);
                    color: var(--color-text-primary);
                }
                .filter-tag.active {
                    color: var(--color-surface);
                }
                body.dark-theme .filter-tag.active {
                    color: var(--color-bg);
                }
            `}</style>
        </>
    );
};

export default FilterPanel;
