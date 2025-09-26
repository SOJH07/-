import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { WORLDS, SECTION_GROUPS } from '../constants';

const SeeAlso: React.FC = () => {
    const { realmSlug, sectionSlug, slug } = useParams<{ realmSlug?: string; sectionSlug?: string, slug?: string }>();

    const getRelatedLinks = () => {
        if (!realmSlug) return []; // No context for suggestions
        
        const world = WORLDS.find(w => w.id.toLowerCase() === realmSlug);
        if (!world) return [];

        const currentPath = sectionSlug || slug || 'overview';
        const suggestions = new Map<string, string>();

        // Add a random link for discovery
        const simpleSections = SECTION_GROUPS.flatMap(g => g.sections).filter(s => s.type !== 'complex');
        const randomSection = simpleSections[Math.floor(Math.random() * simpleSections.length)];
        suggestions.set(`/archive/realms/${world.id.toLowerCase()}/${randomSection.slug}`, `استكشف: ${randomSection.name_ar}`);


        // Contextual links
        switch (currentPath) {
            case 'core-concepts':
            case 'social-hierarchy-doctrines':
            case 'faction-registry':
                suggestions.set(`/archive/realms/${realmSlug}/core-concepts`, 'المفاهيم الأساسية');
                suggestions.set(`/archive/realms/${realmSlug}/social-hierarchy-doctrines`, 'الهيكل الاجتماعي');
                suggestions.set(`/archive/realms/${realmSlug}/faction-registry`, 'الفصائل');
                break;
            case 'character-registry':
                suggestions.set(`/archive/codex/rulers-gallery`, 'معرض الحكام المقارن');
                suggestions.set(`/archive/realms/${realmSlug}/faction-registry`, `فصائل ${world.name}`);
                break;
             case 'architecture':
                suggestions.set(`/archive/realms/${realmSlug}/location-registry`, `مواقع ${world.name}`);
                break;
            default:
                suggestions.set(`/archive/realms/${realmSlug}/core-concepts`, `فلسفة ${world.name}`);
                suggestions.set(`/archive/realms/${realmSlug}/character-registry`, `شخصيات ${world.name}`);
                break;
        }

        // Filter out the current page
        const currentFullPath = `/archive/realms/${realmSlug}/${currentPath}`;
        const cosmologyFullPath = `/archive/cosmology/${currentPath}`;
        const codexFullPath = `/archive/codex/${currentPath}`;

        suggestions.delete(currentFullPath);
        suggestions.delete(cosmologyFullPath);
        suggestions.delete(codexFullPath);

        // Add a link to the main cosmology page
        suggestions.set('/archive/cosmology/premise', 'مقدمة الكون');

        return Array.from(suggestions.entries());
    };

    const relatedLinks = getRelatedLinks();
    if (relatedLinks.length === 0) return null;

    return (
        <div className="see-also-box">
            <h4>انظر أيضاً</h4>
            <ul>
                {relatedLinks.map(([path, label]) => (
                    <li key={path}>
                        <Link to={path}>{label}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SeeAlso;