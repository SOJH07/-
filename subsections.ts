
export interface SubSection {
    name: string;
    slug: string;
}

export const SUBSECTION_DATA: Record<string, SubSection[]> = {
    'rituals-laws': [
        { name: "The Primary Doctrine", slug: "primary-doctrine" },
        { name: "The Core Ritual", slug: "core-ritual" },
        { name: "The Law of Social Conduct", slug: "social-conduct-law" },
        { name: "The Ceremonial Edict", slug: "ceremonial-edict" },
        { name: "The Foundational Taboo", slug: "foundational-taboo" },
        { name: "The Law of Exception", slug: "exception-law" }
    ],
    'failure-states-codex': [
        { name: "The Great Schism", slug: "great-schism" },
        { name: "The Withering", slug: "withering" },
        { name: "The Resonant Cascade", slug: "resonant-cascade" },
        { name: "The Silent Apostasy", slug: "silent-apostasy" },
        { name: "The Corrupted Core", slug: "corrupted-core" },
        { name: "The Final Paradox", slug: "final-paradox" }
    ],
    'portal-mechanisms': [
        { name: "Resonant Key", slug: "resonant-key" },
        { name: "Willful Anchor", slug: "willful-anchor" },
        { name: "Conceptual Suture", slug: "conceptual-suture" },
        { name: "Reflective Passage", slug: "reflective-passage" }
    ],
};
