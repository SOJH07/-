import { GoogleGenAI, Type } from "@google/genai";
// FIX: Corrected import paths for constants and lore data.
import { getMasterPromptForWorld, WORLDS, EXPANDED_LORE, SECTION_GROUPS } from '../constants';
import { VIRTUE_VICE_SIGIL_PROMPTS, lorePack, entity_lore } from '../lore';
import { location_data } from '../locations';
import { SUBSECTION_DATA } from "../subsections";
import type { GenerationResult, World, CharacterConfiguration, FullPackResult } from '../types';

let ai: GoogleGenAI | null = null;

const BANNER_DESCRIPTIONS: Record<string, string> = {
    "Pyrren": "A majestic, intimidating landscape of polished obsidian plains under a hazy, orange sky. In the distance, the monolithic Emberhold fortress is carved into a dormant volcano, its black iron walls radiating disciplined power. Slow-moving rivers of magma glow faintly, etching paths across the dark glass.",
    "Somnis": "An endless, silent library aisle stretching into a dusty, twilight-shrouded vanishing point. Colossal shelves carved from bone-white stone are filled with innumerable, grey-bound books. Motes of memory-dust drift in the faint beams of light slanting down from unseen heights.",
    "Vaelith": "A breathtaking, sterile landscape of towering crystal spires and geometric quartz plains. Every surface is a flawless mirror, reflecting a cold, white central star. The scene is one of beautiful, unbearable clarity, where light is refracted into a billion unwavering truths and there are no shadows.",
    "Lureth": "A perpetual twilight bazaar, viewed from a high vantage point. The scene is a labyrinth of silk tents and twisting brass towers, lit by the strange glow of countless lanterns. The air is thick with a visible, perfumed haze of purple and gold, hinting at the intoxicating promises within.",
    "Choros": "A vast, featureless grey plain under a uniform grey sky. The Great Procession, a perfectly synchronized mass of identical figures, marches in unison, forming a hypnotic, unending pattern across the landscape. The only structures are the distant, monolithic Metronome Spires pulsing with a silent rhythm.",
    "Draven": "A land of perpetual dusk, with a heavy, bruised sky. The landscape is groaning and weary, featuring mountains made of abdicated crowns and a forest of petrified trees bound in ancient chains. The scene evokes a profound sense of endurance and the immense weight of history.",
    "Malvora": "A hellish, industrial landscape choked with yellow, sulfuric smoke. Towering, spike-covered forges belch black fire into the sky, connected by a maze of pipes that pulse with a toxic green energy. Rivers of industrial sludge carve paths through the blighted ground.",
    "Nihyra": "An absolute, sterile white void governed by the principles of elegant mathematics. The 'landscape' is a silent, featureless plain where the only features are faint, geometric lines and the occasional, perfect crystalline structure that forms and dissolves according to unseen laws. It is the terrifying peace of absolute nothingness."
};

/**
 * Lazily initializes and returns the GoogleGenAI client.
 * Throws an error if the API key is not available.
 */
const getAiClient = (): GoogleGenAI => {
    if (ai) {
        return ai;
    }

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("Gemini API key is not configured. Please ensure the API_KEY environment variable is set.");
    }

    ai = new GoogleGenAI({ apiKey });
    return ai;
};

/**
 * Extracts a JSON object from a string, handling markdown code blocks.
 */
const extractJson = (text: string): string => {
    let jsonText = text.trim();
    const markdownMatch = jsonText.match(/```json\n([\s\S]*?)\n```/);
    if (markdownMatch && markdownMatch[1]) {
        jsonText = markdownMatch[1];
    } else {
        const firstBrace = jsonText.indexOf('{');
        const lastBrace = jsonText.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace > firstBrace) {
            jsonText = jsonText.substring(firstBrace, lastBrace + 1);
        }
    }
    return jsonText;
}

// Helper to get sub-section names for prompt construction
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
    // For character sections, get names from registry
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

export interface BatchRequestItem {
    sectionSlug: string;
    isAll: boolean;
    selections: Set<string>;
}

export const generateContent = async (
    worldId: string,
    batchRequest?: BatchRequestItem[],
    characterRequest?: { figureType: string, characters: CharacterConfiguration[] },
    singleSectionSlug?: string,
    combineIntoOnePanel: boolean = true
): Promise<GenerationResult | FullPackResult> => {

    const allSections = SECTION_GROUPS.flatMap(g => g.sections);

    // Handle multi-section batch generation
    if (batchRequest && batchRequest.length > 0) {
        const isFullPack = batchRequest.some(item => item.sectionSlug === 'full-world-pack');
        
        let userRequest: string;
        if (isFullPack) {
            const sectionsToGenerate = allSections.filter(s => s.slug !== 'full-world-pack' && s.type !== 'complex');
            const sectionList = sectionsToGenerate.map(s => `"${s.slug}" (${s.name})`).join(', ');
            userRequest = `User has requested a FULL WORLD PACK for world: "${worldId}". Generate a JSON prompt and a corresponding arabic_commentary for EACH of the following sections: ${sectionList}. The output must be a single JSON object with a key "full_pack_results". Ensure every section is included. IMPORTANT: The "json_prompt" field must be English-only and conform to the 'json_prompt_schema'. For sections with multiple variants (like Artifacts or character groups), create a single, cohesive multi-panel prompt for all variants together. When generating for character groups (e.g., Ruler Portraits, Elites), you MUST populate the 'relationship_dynamics' field to describe their power hierarchies and interactions based on their established lore.`;
        } else {
             if (combineIntoOnePanel) {
                const requestDetails = batchRequest.map(item => {
                    const sectionInfo = allSections.find(s => s.slug === item.sectionSlug);
                    if (!sectionInfo) return '';

                    if (sectionInfo.slug === 'world-map') {
                        const locationCategories = location_data[worldId as keyof typeof location_data];
                        const allLocationNames = Object.values(locationCategories).flat().map(loc => `"${loc.name}"`).join(', ');
                
                        const mapStyles: Record<string, string> = {
                            "Pyrren": "An ancient map etched onto a massive, cooling obsidian slab. Routes are glowing lava fissures, and location names are branded runes.",
                            "Somnis": "A cartographer's dream-journal; a faded, fragmented manuscript where locations are annotations, and redacted areas are impassable voids. Some routes are visible only under a specific light.",
                            "Vaelith": "A crystalline, geometric projection map. Locations are nodes in a lattice, and routes are beams of pure, refracted light. The entire map is a complex, beautiful crystal.",
                            "Lureth": "A rich, velvet tapestry map. Locations are embroidered with gold and jewels, and routes are woven silk threads of varying colors, representing risk and temptation.",
                            "Choros": "Not a map, but a perfect, featureless grey schematic grid. Locations are marked only by their coordinates. The only route is the single, unwavering path of the Great Procession.",
                            "Draven": "A heavy, worn leather map, weighed down with small, leaden tokens marking locations. Topography is shown not by height, but by the symbolic 'weight' and difficulty of the terrain.",
                            "Malvora": "A grimy, complex industrial blueprint. Locations are factories and resource nodes, connected by a maze of pipelines, conveyor belts, and smog-choked service tunnels.",
                            "Nihyra": "An abstract, minimalist diagram of points and vectors in a white void. There is no terrain, only the conceptual relationship and 'distance' between points of order."
                        };
                        const mapStyle = mapStyles[worldId] || "A standard fantasy map.";
                        
                        return `- For the 'World Map', generate a prompt with this style: ${mapStyle}. The map must artistically render and clearly label all of the following canonical locations, showing their relative positions and key routes: ${allLocationNames}. This is a beautiful, lore-rich piece of art, not a simple topographical chart. Use the 'WORLD MAP' template and the 'json_prompt_schema', ensuring all labels are present, clear, and thematically appropriate.`;
                    }

                    const isCharacterSection = ['ruler-portraits', 'inhabitant-portraits', 'army-portraits', 'elite-portraits', 'ruler-pose-library', 'silhouette-test'].includes(sectionInfo.slug);

                    if (sectionInfo.type === 'simple') {
                        return `- A single prompt for the section: "${sectionInfo.name}".`;
                    }
                    
                    if (item.isAll) {
                        let instruction = `- For section "${sectionInfo.name}", generate a single, cohesive multi-panel prompt for all ${sectionInfo.variants || 1} variants together.`;
                        if (isCharacterSection) {
                            instruction += ` Define their interactions and power dynamics in the 'relationship_dynamics' field.`;
                        }
                        return instruction;
                    }
                    if (item.selections.size > 0) {
                        const allSubSections = getSubSectionsForWorld(item.sectionSlug, worldId);
                        const selectedNames = Array.from(item.selections).map(slug => {
                            const sub = allSubSections.find(s => s.slug === slug);
                            return sub ? `"${sub.name}"` : `"${slug}"`;
                        }).join(', ');

                        if (sectionInfo.type === 'multi' && item.selections.size > 1) {
                             let instruction = `- For section "${sectionInfo.name}", generate a single prompt for these specific items in a multi-panel format: ${selectedNames}.`;
                             if (isCharacterSection) {
                                 instruction += ` Define their interactions and power dynamics in the 'relationship_dynamics' field.`;
                             }
                             if (item.sectionSlug === 'world-location-generator') {
                                 instruction += ` All panels must be character-free environment concept art.`;
                             }
                             return instruction;
                        } else { // This handles a single selection from a 'multi' section
                            let instruction = `- For section "${sectionInfo.name}", generating for: ${selectedNames}.`;
                            if (item.sectionSlug === 'world-location-generator') {
                                instruction += ` The image must be a character-free environment concept art.`;
                            }
                            return instruction;
                        }
                    }
                    return '';
                }).filter(Boolean).join('\n');
                userRequest = `User has requested a CUSTOM BATCH for world: "${worldId}". Generate a JSON prompt and a corresponding arabic_commentary for EACH of the following requests:\n${requestDetails}\nThe output must be a single JSON object with a key "full_pack_results". Each request should be a separate entry in the results array. IMPORTANT: The "json_prompt" must be English-only and conform to the 'json_prompt_schema'.`;
             } else {
                const individualPrompts: string[] = [];
                batchRequest.forEach(item => {
                    const sectionInfo = allSections.find(s => s.slug === item.sectionSlug);
                    if (!sectionInfo) return;

                    let selectionsToProcess: string[];
                    if (item.isAll) {
                        if (sectionInfo.type === 'simple') {
                             selectionsToProcess = [sectionInfo.slug]; // Simple sections have one item
                        } else {
                            const allSubSections = getSubSectionsForWorld(item.sectionSlug, worldId);
                            selectionsToProcess = allSubSections.map(s => s.slug);
                        }
                    } else {
                        selectionsToProcess = Array.from(item.selections);
                    }

                    const allSubSectionsForNames = getSubSectionsForWorld(item.sectionSlug, worldId);
                    
                    selectionsToProcess.forEach(slug => {
                        if (sectionInfo.type === 'simple') {
                            individualPrompts.push(`- A single, individual prompt for the section: "${sectionInfo.name}".`);
                        } else {
                            const subInfo = allSubSectionsForNames.find(s => s.slug === slug);
                            const name = subInfo ? subInfo.name : slug;
                            let instruction = `- A single, individual prompt for the item "${name}" from the section "${sectionInfo.name}".`;
                            if (item.sectionSlug === 'world-location-generator') {
                                instruction += ' The image must be a character-free environment concept art.';
                            }
                            individualPrompts.push(instruction);
                        }
                    });
                });
                
                const requestDetails = individualPrompts.join('\n');
                userRequest = `User has requested a CUSTOM BATCH for world: "${worldId}" with each item generated separately. Generate a separate and distinct JSON prompt and corresponding arabic_commentary for EACH of the following items:\n${requestDetails}\nThe output must be a single JSON object with a key "full_pack_results". Each item should be a separate entry in the results array. IMPORTANT: The "json_prompt" must be English-only and conform to the 'json_prompt_schema'.`;
             }
        }
        return executeGeneration(worldId, userRequest, true);
    }
    
    // Handle single section generation (mostly for complex views like Character/Location pickers)
    const section = singleSectionSlug || "unknown";
    let userRequest: string;

    if (section === "realm-banner") {
        const bannerDescription = BANNER_DESCRIPTIONS[worldId] || "A panoramic, evocative landscape that captures the essence of the world.";
        userRequest = `Generate the JSON prompt for a single, definitive, character-free, panoramic 'Realm Banner' concept art for world "${worldId}". This piece must be a powerful visual metaphor for the world's core theme, acting as an establishing shot. Use the following description as the primary inspiration for the 'subject' field: "${bannerDescription}". The image must have a 16:9 aspect ratio. Strictly use the 'ENVIRONMENT CONCEPT' template and the 'json_prompt_schema'.`;
    } else if (section === "celestial-sigil") {
        const locationCategories = location_data[worldId as keyof typeof location_data];
        const keyLandmarks = [
            locationCategories?.natural_landmarks[0]?.name || '',
            locationCategories?.natural_landmarks[1]?.name || '',
            locationCategories?.cities[0]?.name || ''
        ].filter(Boolean).join(', ');
        userRequest = `Generate the JSON prompt for a single, definitive 'Celestial Sigil' concept art for the world: "${worldId}". This piece will depict the entire world as a unique planet seen from space. The planet's appearance must be a powerful visual metaphor for the world's core theme, visibly incorporating its major geographical features such as ${keyLandmarks}. The JSON 'subject' must describe the planet from space and explicitly state "Absolutely no characters, figures, or spacecraft." Strictly use the 'CELESTIAL SIGIL' template and the 'json_prompt_schema'.`;
    } else if (section === "world-map") {
        const locationCategories = location_data[worldId as keyof typeof location_data];
        const allLocationNames = Object.values(locationCategories).flat().map(loc => `"${loc.name}"`).join(', ');

        const mapStyles: Record<string, string> = {
            "Pyrren": "An ancient map etched onto a massive, cooling obsidian slab. Routes are glowing lava fissures, and location names are branded runes.",
            "Somnis": "A cartographer's dream-journal; a faded, fragmented manuscript where locations are annotations, and redacted areas are impassable voids. Some routes are visible only under a specific light.",
            "Vaelith": "A crystalline, geometric projection map. Locations are nodes in a lattice, and routes are beams of pure, refracted light. The entire map is a complex, beautiful crystal.",
            "Lureth": "A rich, velvet tapestry map. Locations are embroidered with gold and jewels, and routes are woven silk threads of varying colors, representing risk and temptation.",
            "Choros": "Not a map, but a perfect, featureless grey schematic grid. Locations are marked only by their coordinates. The only route is the single, unwavering path of the Great Procession.",
            "Draven": "A heavy, worn leather map, weighed down with small, leaden tokens marking locations. Topography is shown not by height, but by the symbolic 'weight' and difficulty of the terrain.",
            "Malvora": "A grimy, complex industrial blueprint. Locations are factories and resource nodes, connected by a maze of pipelines, conveyor belts, and smog-choked service tunnels.",
            "Nihyra": "An abstract, minimalist diagram of points and vectors in a white void. There is no terrain, only the conceptual relationship and 'distance' between points of order."
        };
        const mapStyle = mapStyles[worldId] || "A standard fantasy map.";
        
        userRequest = `Generate the JSON prompt for a single, definitive 'World Map' for world "${worldId}". The map style must be a powerful visual metaphor for the world's core theme: ${mapStyle}. The map must artistically render and clearly label all of the following canonical locations, showing their relative positions and key routes: ${allLocationNames}. This is a beautiful, lore-rich piece of art, not a simple topographical chart. Use the 'WORLD MAP' template and the 'json_prompt_schema', ensuring all labels are present, clear, and thematically appropriate.`;
    } else if (section === "SINGLE FIGURE PORTRAIT" && characterRequest && characterRequest.characters.length === 1) {
        const character = characterRequest.characters[0];
        const figureTypeName = characterRequest.figureType.replace(/_/g, ' ').replace('triptych', '');
        const characterLore = entity_lore[worldId as keyof typeof entity_lore]?.[character.name] || 'No detailed canonical lore available.';
        const variationsText = character.variations ? `Apply the following artistic variations: ${character.variations}.` : 'Generate the purest canonical representation.';
        
        userRequest = `Generate the JSON prompt for a single, full-body portrait of: "${character.name}" (${figureTypeName}) from world "${worldId}". Lore: ${characterLore}. ${variationsText} This is a single character portrait on a neutral backdrop. Use the 'SINGLE FIGURE PORTRAIT' template and the 'json_prompt_schema'.`;
    } else if (section === "CUSTOM CHARACTER LINEUP" && characterRequest && characterRequest.characters.length > 1) {
        const { characters, figureType } = characterRequest;
        const count = characters.length;
        const verifiedNames = characters.map(c => `"${c.name}"`).join(', ');
        
        const characterLoreBlocks = characters.map(c => {
            const lore = entity_lore[worldId as keyof typeof entity_lore]?.[c.name] || 'No detailed lore.';
            const variations = c.variations ? `Variations: ${c.variations}` : '';
            return `- Name: ${c.name}. ${variations} Lore: ${lore}`;
        }).join('\n');

        userRequest = `Create a multi-figure lineup sheet for ${count} figures from world "${worldId}". Group: "${figureType.replace(/_/g, ' ')}". Briefings: \n${characterLoreBlocks}\n. Based on the lore, define their interactions in the 'relationship_dynamics' field, describing power hierarchies, emotional undercurrents, and implicit tensions. Enforce anti-similarity rules. Use the 'Multi-Figure Lineup' template and the 'json_prompt_schema'. Set "required_subject_count" to ${count} and "verified_names" to [${verifiedNames}].`;
    } else {
        const sectionInfo = allSections.find(s => s.slug === section);
        const sectionName = sectionInfo ? sectionInfo.name : section;
        userRequest = `User has requested the section "${sectionName}" for the world: "${worldId}". IMPORTANT: The "json_prompt" field must contain NO Arabic text whatsoever, conform to the 'json_prompt_schema', and be entirely in English.`;
    }

    return executeGeneration(worldId, userRequest, false);
};

async function executeGeneration(worldId: string, userRequest: string, isBatch: boolean): Promise<GenerationResult | FullPackResult> {
    const masterPrompt = getMasterPromptForWorld(worldId);
    const fullPrompt = `${masterPrompt}\n\n[START USER REQUEST]\n${userRequest}\n[END USER REQUEST]`;

    const singleSchema = {
        type: Type.OBJECT,
        properties: {
            json_prompt: { type: Type.STRING, description: "The generated JSON prompt string for the image generator, conforming to the 'json_prompt_schema'." },
            arabic_commentary: { type: Type.STRING, description: "Vivid, precise Arabic commentary tailored to the generated JSON content." }
        },
        required: ['json_prompt', 'arabic_commentary']
    };

    const batchSchema = {
        type: Type.OBJECT,
        properties: {
            full_pack_results: {
                type: Type.ARRAY,
                description: "An array containing the generated content for each section.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        section_slug: { type: Type.STRING, description: "The slug of the section." },
                        section_name_ar: { type: Type.STRING, description: "The Arabic name of the section." },
                        json_prompt: { type: Type.STRING, description: "The generated JSON prompt string for the image generator, conforming to the 'json_prompt_schema'." },
                        arabic_commentary: { type: Type.STRING, description: "Vivid, precise Arabic commentary tailored to the generated JSON content." }
                    },
                    required: ['section_slug', 'section_name_ar', 'json_prompt', 'arabic_commentary']
                }
            }
        },
        required: ['full_pack_results']
    };

    try {
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: isBatch ? batchSchema : singleSchema
            }
        });
        const resultText = extractJson(response.text);
        return JSON.parse(resultText);
    } catch (e) {
        console.error("Error generating content:", e);
        throw e;
    }
}

export const generateExpandedLore = async (world: World): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const lore = EXPANDED_LORE[world.id];
    if (lore) {
        return lore;
    }
    throw new Error(`Expanded lore for "${world.name}" not found.`);
};

export const determineAlignment = async (
    responseText: string,
    dilemma: string
): Promise<{ worldId: string }> => {
    const worldSummaries = WORLDS.map(w =>
        `- ${w.id} (${w.name}): ${w.description_en}. Core Essence: ${EXPANDED_LORE[w.id].split('.')[0]}.`
    ).join('\n');

    const prompt = `You are the Alignment Oracle. Analyze the user's response to the given dilemma and determine which of the Eight Realms their philosophy resonates with most.

Realms:
${worldSummaries}

Dilemma:
"${dilemma}"

User's Response:
"${responseText}"

Based *only* on the user's response and the world descriptions, determine the single best fit. Respond with ONLY a valid JSON object containing the ID of the most aligned realm.`;

    try {
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        worldId: {
                            type: Type.STRING,
                            description: "The ID of the world that best aligns with the user's response.",
                            enum: WORLDS.map(w => w.id),
                        },
                    },
                    required: ['worldId'],
                },
            },
        });
        const resultText = extractJson(response.text);
        return JSON.parse(resultText) as { worldId: string };
    } catch (e) {
        console.error("Error determining alignment:", e);
        throw e;
    }
};

export const generateLogoPrompt = async (
    targetType: 'realm' | 'virtue' | 'vice',
    world: World,
    name?: string // This parameter is now mostly for the fallback logic
): Promise<GenerationResult> => {
    // Prioritize expert-crafted, pre-defined sigil prompts for virtues and vices
    const sigilData = VIRTUE_VICE_SIGIL_PROMPTS[world.id];

    if (targetType === 'virtue' && sigilData?.virtue) {
        return Promise.resolve(sigilData.virtue);
    }
    
    if (targetType === 'vice' && sigilData?.vice) {
        return Promise.resolve(sigilData.vice);
    }

    // Fallback to dynamic generation for 'realm' logos or if data is missing
    const masterPrompt = getMasterPromptForWorld(world.id);
    
    let userRequest: string;
    let targetName: string;

    switch(targetType) {
        case 'realm':
            targetName = world.name;
            userRequest = `Generate a JSON prompt for a minimalist, modern vector emblem representing the realm of "${targetName}". The logo must be symbolic, clean, and feel like a faction emblem from a mature, sophisticated anime.`;
            break;
        default:
            console.warn(`No pre-defined sigil prompt found for ${targetType} of ${world.name}. Falling back to dynamic generation.`);
            targetName = (targetType === 'virtue' ? (name || world.virtue_en) : (name || world.vice_en));
            userRequest = `Generate a JSON prompt for a minimalist, abstract sigil representing the ${targetType} of "${targetName}" from the realm of "${world.name}". The sigil should embody the realm's core conflict and visually contrast its opposing pole.`;
            break;
    }
    
    const fullPrompt = `${masterPrompt}\n\n[START USER REQUEST]\n${userRequest}\n\nIMPORTANT: The 'json_prompt' field you generate MUST conform to the 'logo_prompt_schema' structure provided in the World Bible. It must be a valid JSON string and entirely in English.\n[END USER REQUEST]`;

    const schema = {
        type: Type.OBJECT,
        properties: {
            json_prompt: { type: Type.STRING, description: `The generated JSON prompt string for the logo generator, strictly following the 'logo_prompt_schema'.` },
            arabic_commentary: { type: Type.STRING, description: `Vivid, precise Arabic commentary explaining the symbolism and design choices for the ${targetType} "${targetName}".` }
        },
        required: ['json_prompt', 'arabic_commentary']
    };

    try {
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: schema
            }
        });
        const resultText = extractJson(response.text);
        const parsedResult = JSON.parse(resultText);
        // Validate the inner json_prompt before returning
        JSON.parse(parsedResult.json_prompt);
        return parsedResult;
    } catch (e) {
        console.error(`Error generating logo prompt for ${targetType} ${targetName}:`, e);
        throw e;
    }
};