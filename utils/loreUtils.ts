import { WORLDS } from '../constants';
import { lorePack, entity_lore_ar } from '../lore';

export interface LoreData {
    description: string;
    link: string;
}

// Pre-build a map of all lore terms to their data (description and link) for efficient lookup.
export const loreTermMap = new Map<string, LoreData>();

// Helper function to process and populate the map for different entity types.
const processEntity = (
    worldId: string,
    entityName: string,
    sectionSlug: string
) => {
    const fullDescription = entity_lore_ar[worldId as keyof typeof entity_lore_ar]?.[entityName];
    if (fullDescription) {
        const link = `/archive/realms/${worldId.toLowerCase()}/${sectionSlug}`;
        
        // Add the full name (e.g., "Ignyral — The Held Flame")
        if (!loreTermMap.has(entityName)) {
            loreTermMap.set(entityName, { description: fullDescription, link });
        }
        
        // Add the short name (e.g., "Ignyral") if it's different
        const shortName = entityName.split(' — ')[0];
        if (shortName !== entityName && !loreTermMap.has(shortName)) {
            loreTermMap.set(shortName, { description: fullDescription, link });
        }
    }
};

// Populate the map on module load.
WORLDS.forEach(world => {
    const worldRegistry = lorePack.lore_pack.registry[world.id as keyof typeof lorePack.lore_pack.registry];
    if (worldRegistry) {
        worldRegistry.ruler_triptych.forEach(name => processEntity(world.id, name, 'character-registry'));
        worldRegistry.inhabitants.forEach(name => processEntity(world.id, name, 'character-registry'));
        worldRegistry.army.forEach(name => processEntity(world.id, name, 'character-registry'));
        worldRegistry.elites.forEach(name => processEntity(world.id, name, 'character-registry'));
        // Artifacts link to the 'artifacts' section, which is a simple lore page.
        worldRegistry.artifacts.forEach(name => processEntity(world.id, name, 'artifacts'));
    }
});

// A utility function to parse the title from the full Arabic lore description.
// This is used to display just the description in tooltips.
export const parseArabicLore = (fullText: string): { title: string | null; description: string } => {
    if (!fullText) return { title: null, description: 'لا يوجد وصف مفصل متاح.' };
    
    // Look for common Arabic separators for title/description.
    const separators = ['،', '۔', '.', ':'];
    let separatorIndex = -1;
    for (const sep of separators) {
        const index = fullText.indexOf(sep);
        if (index !== -1) {
            separatorIndex = index;
            break;
        }
    }

    if (separatorIndex !== -1) {
        const title = fullText.substring(0, separatorIndex).trim();
        const description = fullText.substring(separatorIndex + 1).trim();
        if (title && description) {
            return { title, description };
        }
    }
    
    // If no separator is found, assume the whole text is the description.
    return { title: null, description: fullText };
};
