import React from 'react';
import LoreTooltip from './LoreTooltip';
import { loreTermMap, parseArabicLore } from '../utils/loreUtils';

// Pre-build the regex from the sorted lore keys for efficiency.
// The keys are sorted by length descending to match longer phrases first (e.g., "The Quiet Anvil" before "Anvil").
const sortedLoreKeys = Array.from(loreTermMap.keys()).sort((a, b) => b.length - a.length);
const escapedLoreKeys = sortedLoreKeys.map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const loreRegex = new RegExp(`\\b(${escapedLoreKeys.join('|')})\\b`, 'g');


const EnrichedText: React.FC<{ text?: string | null }> = ({ text }) => {
    if (!text) {
        return <>{text}</>;
    }

    const elements: React.ReactNode[] = [];
    let lastIndex = 0;

    // Use matchAll to find all occurrences of lore terms in the text.
    // This is more robust than split() as it preserves the matched terms.
    try {
        for (const match of text.matchAll(loreRegex)) {
            const term = match[0];
            const index = match.index!;

            // Add the plain text part that comes before the matched term.
            if (index > lastIndex) {
                elements.push(text.substring(lastIndex, index));
            }

            // Get the corresponding lore data from our pre-built map.
            const loreData = loreTermMap.get(term);
            if (loreData) {
                // If a match is found, wrap the term in our interactive LoreTooltip component.
                elements.push(
                    <LoreTooltip key={`${index}-${term}`} term={term} loreData={loreData}>
                        <span className="lore-term" tabIndex={0}>{term}</span>
                    </LoreTooltip>
                );
            } else {
                // Should not happen with this regex, but as a fallback, render the term as plain text.
                elements.push(term);
            }
            
            lastIndex = index + term.length;
        }
    } catch (e) {
        console.error("Error matching lore terms in EnrichedText:", e);
        // In case of a regex error, return the original text to prevent crashing.
        return <>{text}</>;
    }

    // Add any remaining plain text after the last match.
    if (lastIndex < text.length) {
        elements.push(text.substring(lastIndex));
    }

    return <>{elements}</>;
};

export default EnrichedText;
export { parseArabicLore }; // Re-export for use in other components