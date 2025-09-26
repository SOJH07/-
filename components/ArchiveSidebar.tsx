import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useParams, useNavigate } from 'react-router-dom';
import { WORLDS, SECTION_GROUPS } from '../constants';

const Accordion: React.FC<{
    group: { title_ar: string; icon: string; sections: { name_ar: string, slug: string }[] };
    realmSlug: string;
    isOpen: boolean;
    onToggle: () => void;
}> = ({ group, realmSlug, isOpen, onToggle }) => (
    <div className="archive-nav-accordion">
        <button onClick={onToggle} className="archive-accordion-header" aria-expanded={isOpen}>
            <div className="archive-accordion-title">
                <span dangerouslySetInnerHTML={{ __html: group.icon }} />
                <span>{group.title_ar}</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" className={`archive-accordion-arrow ${isOpen ? 'open' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
        </button>
        <div className={`archive-accordion-content ${isOpen ? 'open' : ''}`} style={{ maxHeight: isOpen ? '500px' : '0' }}>
            <ul className="archive-nav-list">
                {group.sections.map(section => (
                    <li key={section.slug}>
                        <NavLink to={`/archive/realms/${realmSlug}/${section.slug}`}>{section.name_ar}</NavLink>
                    </li>
                ))}
            </ul>
        </div>
        <style>{`
            .archive-nav-accordion { border-bottom: 1px solid var(--archive-border); }
            .archive-accordion-header { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 0.9rem 0.5rem; text-align: right; transition: background-color 0.2s ease; cursor: pointer; background: none; border: none; color: var(--archive-text); }
            .archive-accordion-header:hover { background-color: var(--color-bg); }
            .archive-accordion-title { display: flex; align-items: center; gap: 0.75rem; font-weight: 700; font-size: 1.1rem; font-family: var(--font-arabic); }
            .archive-accordion-title svg { width: 1.1rem; height: 1.1rem; color: var(--color-text-secondary); }
            .archive-accordion-arrow { height: 1.25rem; width: 1.25rem; color: var(--archive-subheader); transition: transform 0.3s ease; }
            .archive-accordion-arrow.open { transform: rotate(-180deg); }
            .archive-accordion-content { overflow: hidden; transition: max-height 0.3s ease-in-out; background-color: var(--color-bg); }
        `}</style>
    </div>
);

// FIX: Changed to a named export to resolve import issues.
export const ArchiveSidebar: React.FC = () => {
    const { realmSlug, sectionSlug, slug } = useParams<{ realmSlug?: string; sectionSlug?: string, slug?: string }>();
    const navigate = useNavigate();
    const currentWorld = WORLDS.find(w => w.id.toLowerCase() === realmSlug);
    
    const findInitialOpenAccordion = () => {
        if (!currentWorld) return null;
        if (sectionSlug) {
            return SECTION_GROUPS.findIndex(g => g.sections.some(s => s.slug === sectionSlug));
        }
        return 0; // Default to first accordion open if on a realm page
    };
    
    const [openAccordion, setOpenAccordion] = useState<number | null>(findInitialOpenAccordion());
    
    const sidebarRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const sidebarElement = sidebarRef.current;
        if (!sidebarElement) return;

        const scrollContainer = sidebarElement.parentElement;
        if (!scrollContainer) return;
        
        // Use a short delay to allow for accordion animations and DOM updates
        const timer = setTimeout(() => {
            const activeLink = sidebarElement.querySelector<HTMLElement>('a.active');

            if (activeLink) {
                const containerRect = scrollContainer.getBoundingClientRect();
                const linkRect = activeLink.getBoundingClientRect();

                // Check if the link is fully visible
                const isVisible = (
                    linkRect.top >= containerRect.top &&
                    linkRect.bottom <= containerRect.bottom
                );

                if (!isVisible) {
                    activeLink.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                    });
                }
            }
        }, 300); // Delay allows for accordion transition

        return () => clearTimeout(timer);
    }, [realmSlug, sectionSlug, slug, openAccordion]); // Rerun when the active route or accordion state changes


    const handleAccordionToggle = (index: number) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    const handleSurpriseMe = () => {
        // Filter out complex sections that require user input
        const simpleSections = SECTION_GROUPS.flatMap(g => g.sections).filter(s => s.type !== 'complex');
        
        const randomWorld = WORLDS[Math.floor(Math.random() * WORLDS.length)];
        const randomSection = simpleSections[Math.floor(Math.random() * simpleSections.length)];
        
        navigate(`/archive/realms/${randomWorld.id.toLowerCase()}/${randomSection.slug}`);
    };

    return (
        <nav dir="rtl" ref={sidebarRef}>
            <div className="archive-sidebar-header">
                {/* FIX: Corrected invalid 'text - decoration' property to 'textDecoration' for React inline styles. */}
                <Link to="/archive" style={{ color: 'inherit', textDecoration: 'none' }}>
                    <h2>أرشيف سومنيс</h2>
                    <p>فهرس الشريعة</p>
                </Link>
            </div>
            
            <Link to="/atlas" className="archive-to-atlas-link">
                <span>العودة إلى الأطلس</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 12h14" /></svg>
            </Link>

            {/* If no specific realm is selected, show the overview */}
            {!currentWorld ? (
                <>
                    <div className="archive-nav-group">
                        <button onClick={handleSurpriseMe} className="surprise-me-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.456-2.456L12.5 18l1.178-.398a3.375 3.375 0 002.456-2.456L16.5 14.25l.398 1.178a3.375 3.375 0 002.456 2.456L20.25 18l-1.178.398a3.375 3.375 0 00-2.456 2.456z" /></svg>
                            <span>فاجئني!</span>
                        </button>
                    </div>
                    <div className="archive-nav-group">
                        <h3 className="archive-nav-heading">العوالم الثمانية</h3>
                        <div className="archive-realm-grid">
                            {WORLDS.map(world => (
                                <NavLink
                                    to={`/archive/realms/${world.id.toLowerCase()}`}
                                    key={world.id}
                                    className="archive-realm-sigil"
                                    aria-label={`تصفح أرشيف عالم ${world.name}`}
                                    style={({isActive}) => ({ color: isActive ? world.palette[2] : 'var(--archive-subheader)'})}
                                >
                                    <div dangerouslySetInnerHTML={{ __html: world.icon_svg }} />
                                </NavLink>
                            ))}
                        </div>
                    </div>
                     <div className="archive-nav-group">
                        <h3 className="archive-nav-heading">علم الكون</h3>
                        <ul className="archive-nav-list">
                           <li><NavLink to="/archive/cosmology/premise">المقدمة</NavLink></li>
                           <li><NavLink to="/archive/cosmology/canon-rules">القوانين الكونية</NavLink></li>
                           <li><NavLink to="/archive/cosmology/dramatic-arc">القوس الدرامي</NavLink></li>
                           <li><NavLink to="/archive/cosmology/prologue">افتتاحية القصة</NavLink></li>
                           <li><NavLink to="/archive/cosmology/lore-terms">فهرس المصطلحات</NavLink></li>
                        </ul>
                    </div>
                     <div className="archive-nav-group">
                        <h3 className="archive-nav-heading">الفهرس</h3>
                        <ul className="archive-nav-list">
                           <li><NavLink to="/archive/codex/knowledge-tree">شجرة المعرفة</NavLink></li>
                           <li><NavLink to="/archive/codex/character-archetypes">سجل النماذج الشخصية</NavLink></li>
                           <li><NavLink to="/archive/codex/location-archive">مدونة المواقع</NavLink></li>
                           <li><NavLink to="/archive/codex/architecture">موسوعة العمارة</NavLink></li>
                           <li><NavLink to="/archive/codex/logos-and-sigils">الشعارات والرموز</NavLink></li>
                           <li><NavLink to="/archive/codex/echo-of-sin">صدى الخطيئة</NavLink></li>
                           <li><NavLink to="/archive/codex/alchemical-transformation">التحول الكيميائي</NavLink></li>
                           <li><NavLink to="/archive/codex/rulers-gallery">معرض الحكام</NavLink></li>
                           <li><NavLink to="/archive/codex/virtue-vice-axis">محور الفضيلة والرذيلة</NavLink></li>
                        </ul>
                    </div>
                </>
            ) : (
                 <>
                    <div className="archive-nav-group">
                        <NavLink to="/archive" className="archive-back-link" lang="ar">
                            &larr; العودة إلى الفهرس الرئيسي
                        </NavLink>
                        <h3 className="archive-nav-heading" style={{ color: currentWorld.virtue_color, marginTop: '1rem' }}>
                            {currentWorld.name}
                        </h3>
                    </div>
                    {SECTION_GROUPS.map((group, index) => (
                        <Accordion
                            key={group.title_ar}
                            group={group}
                            realmSlug={realmSlug!}
                            isOpen={openAccordion === index}
                            onToggle={() => handleAccordionToggle(index)}
                        />
                    ))}
                </>
            )}
            <style>{`
                .surprise-me-btn {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    border-radius: 6px;
                    border: 1px solid var(--archive-border);
                    background-color: var(--color-surface);
                    color: var(--archive-text);
                    font-size: 1.1rem;
                    font-weight: 700;
                    font-family: var(--font-arabic);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.75rem;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .surprise-me-btn:hover {
                    background-color: var(--color-bg);
                    color: var(--archive-header);
                    border-color: var(--archive-header);
                }
                .surprise-me-btn svg {
                    width: 1.25rem;
                    height: 1.25rem;
                }
                .archive-back-link {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: var(--archive-subheader);
                }
                .archive-back-link:hover {
                    color: var(--archive-header);
                }
            `}</style>
        </nav>
    );
};