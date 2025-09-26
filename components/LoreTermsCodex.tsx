import React, { useEffect, useMemo } from 'react';
import { entity_lore } from '../lore';
import EnrichedText, { parseArabicLore } from './EnrichedText';

const LoreTermsCodex: React.FC = () => {
    useEffect(() => {
        document.title = 'أرشيف: فهرس المصطلحات';
        document.documentElement.style.setProperty('--realm-accent-color', 'var(--color-accent)');
    }, []);

    const allTerms = useMemo(() => {
        const termsMap = new Map<string, string>();
        Object.values(entity_lore).forEach(worldLore => {
            Object.entries(worldLore).forEach(([name, description]) => {
                if (!termsMap.has(name)) {
                    termsMap.set(name, description);
                }
            });
        });
        return Array.from(termsMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    }, []);

    return (
        <article dir="rtl">
            <header className="archive-article-header">
                <h1>فهرس المصطلحات</h1>
                <p className="article-subtitle">تعريفات لجميع الكيانات والأدوات والمفاهيم الرئيسية الموجودة في العوالم الثمانية.</p>
            </header>
            <section className="article-section">
                <div className="blueprint-container">
                    {allTerms.map(([name, fullLore]) => {
                        const { title, description } = parseArabicLore(fullLore);
                        const shortName = name.split(' — ')[0];
                        return (
                            <div key={name} className="blueprint-row">
                                <h4>{shortName}</h4>
                                <p>
                                    {title && <strong>{title}: </strong>}
                                    <EnrichedText text={description} />
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>
        </article>
    );
};

export default LoreTermsCodex;