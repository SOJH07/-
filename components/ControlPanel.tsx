import React from 'react';

interface ControlPanelProps {
    batchSelections: Map<string, Set<string>>;
    isLoading: boolean;
    onGenerate: () => void;
    combineIntoOnePanel: boolean;
    onCombineToggle: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    batchSelections,
    isLoading,
    onGenerate,
    combineIntoOnePanel,
    onCombineToggle,
}) => {
    // FIX: Explicitly typed the arguments for the `reduce` callback function.
    // TypeScript was unable to infer the types of `acc` and `currentSet`, resulting in `selectionCount` being of type `unknown`.
    const selectionCount = Array.from(batchSelections.values()).reduce(
        (acc: number, currentSet: Set<string>) => acc + currentSet.size,
        0
    );
    const hasSelections = selectionCount > 0;
    const itemText = selectionCount === 1 ? 'عنصرًا' : 'عناصر';
    const buttonText = isLoading ? 'جاري التوليد...' : `ولّد ${selectionCount} ${itemText}`;

    return (
        <div className={`generation-toolbar ${hasSelections ? 'visible' : ''}`}>
            <div className="toolbar-content card">
                <div className="selection-info">
                    <span className="selection-count">{selectionCount}</span>
                    <span className="selection-label" lang="ar">{itemText} محددًا</span>
                </div>
                <div className="batch-options">
                    <span className="toggle-label" lang="ar">دمج في لوحة واحدة</span>
                    <label className="toggle-switch">
                        <input
                            type="checkbox"
                            checked={combineIntoOnePanel}
                            onChange={onCombineToggle}
                            disabled={isLoading}
                        />
                        <span className="slider"></span>
                    </label>
                </div>
                <button onClick={onGenerate} disabled={isLoading} className="btn generate-button">
                    {buttonText}
                </button>
            </div>
        </div>
    );
};

export default ControlPanel;