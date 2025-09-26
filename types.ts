



export interface GenerationResult {
    json_prompt: string;
    arabic_commentary: string;
}

export interface FullPackResult {
    full_pack_results: {
        section_slug: string;
        section_name_ar: string;
        json_prompt: string;
        arabic_commentary: string;
    }[];
}

export interface World {
    id: string;
    name: string;
    hub_description_en: string;
    hub_description_ar: string;
    hub_flavor_text_ar: string;
    description_en: string;
    description: string;
    lore_summary: string;
    palette: string[];
    icon_svg: string;
    vice_en: string;
    vice_ar: string;
    virtue_en: string;
    virtue_ar: string;
    capital_ar: string;
    ruler_ar: string;
    virtue_color: string;
    vice_color: string;
    essence_en: string;
    essence_ar: string;
    polarity_en: string;
    polarity_ar: string;
    resonance_en: string;
    resonance_ar: string;
}

export interface MetaphysicsGlobal {
    gate_rules: string;
    entry_signal: string;
    earth_vs_realm: string;
    counterwhisper: string;
    non_game_nature: string;
}

export interface CharacterConfiguration {
    name: string;
    variations: string;
}