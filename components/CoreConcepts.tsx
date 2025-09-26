import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { WORLDS } from '../constants';
import { CORE_CONCEPTS } from '../lore';
import EnrichedText from './EnrichedText';

const CoreConcepts: React.FC = () => {
    const { realmSlug } = useParams<{ realmSlug?: string }>();
    const world = useMemo(() => WORLDS.find(w => w.id.toLowerCase() === realmSlug), [realmSlug]);

    useEffect(() => {
        if (world) {
            document.title = `أرشيف: مفاهيم وفلسفة ${world.name}`;
            document.documentElement.style.setProperty('--realm-accent-color', world.virtue_color);
        }
    }, [world]);

     if (!world) {
        return (
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>لم يتم العثور على العالم</h1>
                    <p className="article-subtitle">تعذر العثور على العالم المحدد في السجل.</p>
                </header>
            </article>
        );
    }

    const concepts = CORE_CONCEPTS[world.id];

    if (!concepts) {
         return (
            <article dir="rtl">
                <header className="archive-article-header">
                    <h1>لا توجد بيانات مفاهيمية</h1>
                    <p className="article-subtitle">لم يتم تحديد المفاهيم الأساسية لهذا العالم بعد.</p>
                </header>
            </article>
        );
    }

    return (
        <article dir="rtl">
            <header className="archive-article-header">
                <div className="header-with-icon">
                    <div className="header-icon" style={{color: world.virtue_color}} dangerouslySetInnerHTML={{__html: world.icon_svg}} />
                    <div>
                        <h1 dir="rtl">المفاهيم الأساسية والفلسفة</h1>
                        <p className="article-subtitle">{world.name} — {world.description}</p>
                    </div>
                </div>
            </header>
            <section className="article-section">
                <div className="blueprint-container">
                    <div className="blueprint-row">
                        <h4>المفهوم الأساسي</h4>
                        <p><strong>{concepts.title}</strong></p>
                    </div>
                    <div className="blueprint-row">
                        <h4>الفلسفة الكامنة (جهاد النفس)</h4>
                        <p><EnrichedText text={concepts.content} /></p>
                    </div>
                </div>
            </section>
        </article>
    );
};

export default CoreConcepts;
