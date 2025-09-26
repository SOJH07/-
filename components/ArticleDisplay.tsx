import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { WORLDS, EXPANDED_LORE, SECTION_GROUPS } from '../constants';
import { lorePack, section_lore, GLYPH_DATA } from '../lore';
import type { World } from '../types';
import Spinner from './Spinner';
import EnrichedText from './EnrichedText';
import CharacterRegistry from './CharacterRegistry';
import FactionRegistry from './FactionRegistry';
import LocationArchive from './LocationArchive';
import LoreTermsCodex from './LoreTermsCodex';
import LocationRegistry from './LocationRegistry';
import BestiaryRegistry from './BestiaryRegistry';
import SocialHierarchy from './SocialHierarchy';
import CoreConcepts from './CoreConcepts';
import LogosAndSigils from './LogosAndSigils';
import EchoOfSin from './EchoOfSin';
import AlchemicalTransformation from './AlchemicalTransformation';
import RulersGallery from './RulersGallery';
import VirtueViceAxis from './VirtueViceAxis';
import ArchitectureArchive from './ArchitectureArchive';
import SeeAlso from './SeeAlso';
import SideNote from './SideNote';
import KnowledgeTree from './KnowledgeTree';
import CharacterArchetypes from './CharacterArchetypes';

// Helper Component: GlyphSheet (moved outside ArticleDisplay for better structure)
const GlyphSheet: React.FC<{ world: World }> = ({ world }) => {
    const glyphs = GLYPH_DATA[world.id];

    if (!glyphs) {
        return (
            <div className="card archive-content">
                <p>No glyph data available for {world.name}.</p>
            </div>
        );
    }
    
    return (
        <>
            <div className="card archive-content glyph-sheet-container" style={{'--realm-accent-color': world.virtue_color} as React.CSSProperties}>
                 <header className="archive-article-header">
                    <div className="header-with-icon">
                        <div className="header-icon" style={{color: world.virtue_color}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                        <div>
                            <h1 dir="rtl">ورقة الرموز والأنماط</h1>
                            <p className="article-subtitle">{world.name} — {world.description}</p>
                        </div>
                    </div>
                </header>
                <div className="glyph-sheet-layout">
                    <div className="main-sigils-section">
                        <div className="sigil-display-card">
                            <div className="sigil-svg-main" dangerouslySetInnerHTML={{ __html: glyphs.mainSigil.svg }} />
                            <div className="sigil-label">{glyphs.mainSigil.name}</div>
                        </div>
                        <div className="sigil-display-card">
                            <div className="sigil-svg-main" dangerouslySetInnerHTML={{ __html: glyphs.secondarySigil.svg }} />
                            <div className="sigil-label">{glyphs.secondarySigil.name}</div>
                        </div>
                    </div>
                    <div className="thematic-glyphs-section">
                        <h4 className="glyph-section-title">Thematic Glyphs</h4>
                        <div className="thematic-grid">
                             {glyphs.thematicGlyphs.map(glyph => (
                                <div key={glyph.name} className="sigil-display-card small">
                                    <div className="sigil-svg-small" dangerouslySetInnerHTML={{ __html: glyph.svg }} />
                                    <div className="sigil-label small">{glyph.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="pattern-section">
                        <h4 className="glyph-section-title">{glyphs.pattern.name}</h4>
                        <div className="pattern-swatch" dangerouslySetInnerHTML={{ __html: glyphs.pattern.svg }} />
                    </div>
                </div>
            </div>
            <style>{`
                /* Styles remain the same, just moved outside the main component */
                .glyph-sheet-container { background-color: var(--color-bg); }
                .glyph-sheet-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; padding: 1.5rem 0; }
                .main-sigils-section { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; border-bottom: 1px solid var(--archive-border); padding-bottom: 2rem; }
                .thematic-glyphs-section { border-right: 1px solid var(--archive-border); padding-right: 2rem; }
                .glyph-section-title { font-family: var(--font-mono); font-size: 1rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--archive-subheader); margin-bottom: 1.5rem; text-align: center; }
                .sigil-display-card { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background-color: var(--color-surface); border: 1px solid var(--archive-border-light); border-radius: 8px; padding: 2rem; }
                .sigil-svg-main { width: 150px; height: 150px; color: var(--realm-accent-color); }
                .sigil-label { font-weight: 600; color: var(--archive-text); }
                .thematic-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
                .sigil-display-card.small { padding: 1rem; }
                .sigil-svg-small { width: 60px; height: 60px; color: var(--archive-text); }
                .sigil-label.small { font-size: 0.9rem; font-family: var(--font-mono); color: var(--archive-subheader); }
                .pattern-section { display: flex; flex-direction: column; }
                .pattern-swatch { flex-grow: 1; border-radius: 8px; background-color: var(--color-surface); border: 1px solid var(--archive-border-light); min-height: 200px; }
            `}</style>
        </>
    );
};

// Helper Component: SimpleLoreArticle (moved outside ArticleDisplay)
const SimpleLoreArticle: React.FC<{
    title: string;
    subtitle?: string;
    content: React.ReactNode;
}> = ({ title, subtitle, content }) => {
    useEffect(() => {
        document.title = `أرشيف: ${title}`;
    }, [title]);

    return (
         <div className="card archive-content">
            <header className="archive-article-header">
                <h1>{title}</h1>
                {subtitle && <p className="article-subtitle">{subtitle}</p>}
            </header>
            {content}
            <SeeAlso />
        </div>
    );
};

const ArticleDisplay: React.FC = () => {
    const { realmSlug, sectionSlug, slug } = useParams<{ realmSlug?: string; sectionSlug?: string; slug?: string }>();
    const [content, setContent] = useState<React.ReactNode | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadContent = async () => {
            setIsLoading(true);
            setError(null);
            
            // Simulate network delay to show loading state
            await new Promise(res => setTimeout(res, 150));

            try {
                let pageTitle: string;
                let loadedContent: React.ReactNode;
                
                if (slug) {
                    // Case 1: Codex and specific Cosmology pages
                    switch (slug) {
                        case 'location-archive': loadedContent = <LocationArchive />; pageTitle = 'مدونة المواقع'; break;
                        case 'architecture': loadedContent = <ArchitectureArchive />; pageTitle = 'موسوعة العمارة'; break;
                        case 'logos-and-sigils': loadedContent = <LogosAndSigils />; pageTitle = 'الشعارات والرموز'; break;
                        case 'echo-of-sin': loadedContent = <EchoOfSin />; pageTitle = 'صدى الخطيئة'; break;
                        case 'alchemical-transformation': loadedContent = <AlchemicalTransformation />; pageTitle = 'التحول الكيميائي'; break;
                        case 'rulers-gallery': loadedContent = <RulersGallery />; pageTitle = 'معرض الحكام'; break;
                        case 'virtue-vice-axis': loadedContent = <VirtueViceAxis />; pageTitle = 'محور الفضيلة والرذيلة'; break;
                        case 'knowledge-tree': loadedContent = <KnowledgeTree />; pageTitle = 'شجرة المعرفة'; break;
                        case 'lore-terms': loadedContent = <LoreTermsCodex />; pageTitle = 'فهرس المصطلحات'; break;
                        case 'character-archetypes': loadedContent = <CharacterArchetypes />; pageTitle = 'سجل النماذج الشخصية'; break;
                        case 'premise':
                            const premiseText = lorePack.lore_pack.canon.premise;
                            const splitIndex = premiseText.indexOf('من يعبر');
                            const premisePart1 = premiseText.substring(0, splitIndex);
                            const premisePart2 = premiseText.substring(splitIndex);
                            loadedContent = <SimpleLoreArticle title="المقدمة" subtitle="نظرة عامة على فرضية عالم الأبعاد الثمانية" content={<section className="article-section"><div className="article-body-with-sidenotes"><div className="main-text"><p><EnrichedText text={premisePart1} /></p><p><EnrichedText text={premisePart2} /></p></div><SideNote><strong>ملاحظة المطور:</strong> "العتبة" ليست بوابة مادية، بل هي حالة ذهنية. إنها اللحظة الدقيقة التي يتحول فيها الصراع الداخلي إلى وضوح، مما يجعل الانتقال ممكنًا.</SideNote></div></section>} />;
                            pageTitle = 'المقدمة';
                            break;
                        case 'canon-rules':
                            loadedContent = <SimpleLoreArticle title="القوانين الكونية" subtitle="القواعد الأساسية التي تحكم العوالم والتنقل بينها" content={<section className="article-section"><p><EnrichedText text={lorePack.lore_pack.canon.canon_rules} /></p><SeeAlso /></section>} />;
                            pageTitle = 'القوانين الكونية';
                            break;
                        case 'dramatic-arc':
                             loadedContent = <SimpleLoreArticle title={lorePack.lore_pack.dramatic_arc.title} subtitle={lorePack.lore_pack.dramatic_arc.description} content={<><ol className="dramatic-arc-list">{lorePack.lore_pack.dramatic_arc.steps.map(step => (<li key={step.stage}><strong>{step.stage}:</strong> <EnrichedText text={step.description} /></li>))}</ol><SeeAlso /></>} />;
                            pageTitle = lorePack.lore_pack.dramatic_arc.title;
                            break;
                        case 'prologue':
                            loadedContent = <SimpleLoreArticle title={lorePack.lore_pack.prologue.title} content={<section className="article-section"><p><EnrichedText text={lorePack.lore_pack.prologue.text} /></p><SeeAlso /></section>} />;
                            pageTitle = lorePack.lore_pack.prologue.title;
                            break;
                        default:
                            throw new Error('المحتوى الذي تبحث عنه غير متوفر.');
                    }
                } else {
                    const currentWorld = realmSlug ? WORLDS.find(w => w.id.toLowerCase() === realmSlug) : undefined;
                    
                    if (currentWorld && sectionSlug) {
                        // Case 2: Realm Section page
                        const section = SECTION_GROUPS.flatMap(g => g.sections).find(s => s.slug === sectionSlug);
                        pageTitle = `${section?.name_ar || sectionSlug} - ${currentWorld.name}`;

                        if (sectionSlug === 'character-registry') { loadedContent = <CharacterRegistry />; }
                        else if (sectionSlug === 'faction-registry') { loadedContent = <FactionRegistry />; }
                        else if (sectionSlug === 'location-registry') { loadedContent = <LocationRegistry />; }
                        else if (sectionSlug === 'bestiary-flora-codex') { loadedContent = <BestiaryRegistry />; }
                        else if (sectionSlug === 'social-hierarchy-doctrines') { loadedContent = <SocialHierarchy />; }
                        else if (sectionSlug === 'glyph-patterns') { loadedContent = <GlyphSheet world={currentWorld} />; }
                        else if (sectionSlug === 'core-concepts') { loadedContent = <CoreConcepts />; }
                        else {
                            const sectionContent = section_lore[currentWorld.id as keyof typeof section_lore]?.[sectionSlug ?? ''];
                            loadedContent = <div className="card archive-content"><header className="archive-article-header" style={{'--realm-accent-color': currentWorld.virtue_color} as React.CSSProperties}><div className="header-with-icon"><div className="header-icon" style={{color: currentWorld.virtue_color}} dangerouslySetInnerHTML={{__html: currentWorld.icon_svg}} /><div><h1 dir="rtl">{section?.name_ar || sectionSlug}</h1><p className="article-subtitle">{currentWorld.name} — {currentWorld.description}</p></div></div></header><section className="article-section">{sectionContent ? (<p><EnrichedText text={sectionContent} /></p>) : (<p>المحتوى لهذا القسم غير متوفر حاليًا.</p>)}</section><SeeAlso /></div>;
                        }
                    } else if (currentWorld) {
                        // Case 3: Realm overview page
                        pageTitle = currentWorld.name;
                        const lore = EXPANDED_LORE[currentWorld.id as keyof typeof EXPANDED_LORE];
                        loadedContent = <div className="card archive-content"><header className="archive-article-header" style={{'--realm-accent-color': currentWorld.virtue_color} as React.CSSProperties}><div className="header-with-icon"><div className="header-icon" style={{color: currentWorld.virtue_color}} dangerouslySetInnerHTML={{__html: currentWorld.icon_svg}} /><div><h1>{currentWorld.name}</h1><p className="article-subtitle">{currentWorld.description}</p></div></div></header><section className="article-section"><p><EnrichedText text={lore} /></p></section><SeeAlso /></div>;
                    } else {
                        // Case 4: Archive index page
                        pageTitle = 'أرشيف سومنيس';
                        loadedContent = <div className="card archive-content"><header className="archive-article-header"><h1>مرحباً بك في أرشيف سومنيس</h1><p className="article-subtitle">المستودع الكوني لكل ما هو معروف وما هو منسي. تصفح الفهرس لاكتشاف أسرار العوالم الثمانية.</p></header><section className="article-section"><h3 className="article-section-title">المقدمة</h3><p><EnrichedText text={lorePack.lore_pack.canon.premise} /></p></section><div className="decorative-hr"></div><section className="article-section"><h3 className="article-section-title">كيفية الاستخدام</h3><p>استخدم الشريط الجانبي للتنقل بين العوالم، أو استكشاف القوانين الكونية، أو الغوص في السجلات المفصلة للشخصيات والفصائل والمواقع. كل إدخال يمثل قطعة من نسيج الواقع الأكبر.</p></section><SeeAlso /></div>;
                    }
                }
                
                document.title = pageTitle === 'Worldsmith for the Eight Realms' ? pageTitle : `أرشيف: ${pageTitle}`;
                setContent(loadedContent);

            } catch (e) {
                const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred while loading content.';
                setError(errorMessage);
                document.title = 'أرشيف: خطأ';
            } finally {
                setIsLoading(false);
            }
        };

        loadContent();
    }, [realmSlug, sectionSlug, slug]);

    if (isLoading) {
        return (
            <div className="archive-content-wrapper">
                <div className="card archive-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '500px' }}>
                    <Spinner />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="archive-content-wrapper">
                <SimpleLoreArticle title="حدث خطأ" content={<p>{error}</p>} />
            </div>
        );
    }

    return (
        <div className="archive-content-wrapper">
            {content}
        </div>
    );
};

export default ArticleDisplay;