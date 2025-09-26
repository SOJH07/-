import type { World } from './types';
import { lorePack, entity_lore } from './lore';
import { location_data } from './locations';

const LORE = lorePack.lore_pack;

export const WORLDS: World[] = [
    { id: "Pyrren", name: "Pyrren", hub_description_en: "Discipline", hub_description_ar: "عالم النار المنضبطة", hub_flavor_text_ar: "أرض من زجاج بركاني مصقول ورياح حارقة، حيث الصراع الأعظم ليس ضد عدو خارجي، بل ضد جحيم الغضب المكبوت في كل صدر.", description_en: "The Realm of Disciplined Fire", description: "عالم النار المنضبطة", lore_summary: "عالم من الانضباط القاسي حيث كل نفس هو صراع ضد جحيم الغضب الداخلي. هنا، الفضيلة هي تحويل النار إلى دفء، والرذيلة هي أن يصبح المرء رمادًا.", palette: ["#0B0B0D", "#E7E2D8", "#C54A2A", "#B08A3B", "#5C636B", "#E6C658"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 15L80 40V80L50 95L20 80V40L50 15Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M50 35C40 45 42 60 50 75C58 60 60 45 50 35Z" fill="currentColor"/><path d="M50 35C40 45 42 60 50 75C58 60 60 45 50 35" stroke="currentColor" stroke-width="2"/></svg>`, vice_en: "Wrath", vice_ar: "الغضب", virtue_en: "Forbearance / Just Warmth", virtue_ar: "الحِلم / الدفء العادل", capital_ar: "Emberhold", ruler_ar: "Volcran", virtue_color: "#E6C658", vice_color: "#D7443E", essence_en: "Disciplined Fire", essence_ar: "النار المنضبطة", polarity_en: "Extreme Order", polarity_ar: "النظام الصارم", resonance_en: "Contained Volatility", resonance_ar: "تقلب مكبوت" },
    { id: "Somnis", name: "Somnis", hub_description_en: "Memory", hub_description_ar: "أرشيف الأصداء المتلاشية", hub_flavor_text_ar: "أرشيف لانهائي يكتنفه الشفق، حيث كل كتاب هو قصة ممحية من الوجود. هنا، المعرفة لعنة، والنسيان هو السلام الأسمى.", description_en: "The Archive of Fading Echoes", description: "أرشيف الأصداء المتلاشية", lore_summary: "أرشيف صامت حيث النسيان هو السلام والذكرى هي العبء. جهاد النفس هنا هو الاختيار بين راحة الغفلة وصدق الحقيقة المؤلم.", palette: ["#111116", "#E9E2D1", "#D4B65A", "#B38B5A", "#D7443E", "#EFE9DA"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 15H80V85H20V15Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M50 15V85" stroke="currentColor" stroke-width="4"/><path d="M30 30H45 M30 45H45 M30 60H45 M30 75H45" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M60 30H70" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M60 45H65" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="62" cy="60" r="1.5" fill="currentColor"/><circle cx="68" cy="65" r="1" fill="currentColor" opacity="0.7"/><circle cx="61" cy="75" r="1" fill="currentColor"/><circle cx="72" cy="78" r="0.5" fill="currentColor" opacity="0.5"/></svg>`, vice_en: "Forgetfulness", vice_ar: "الغفلة", virtue_en: "Mindful Remembrance / Truthfulness", virtue_ar: "اليقظة / الصدق", capital_ar: "Basin of Names", ruler_ar: "Oblivor", virtue_color: "#8FA8C2", vice_color: "#A0AEC0", essence_en: "Fading Memory", essence_ar: "الذاكرة المتلاشية", polarity_en: "Neutrality", polarity_ar: "الحياد", resonance_en: "Stable Decay", resonance_ar: "اضمحلال مستقر" },
    { id: "Vaelith", name: "Vaelith", hub_description_en: "Truth", hub_description_ar: "مملكة الحقيقة المرآوية", hub_flavor_text_ar: "مملكة من البلور والضوء النقي حيث كل سطح يعكس ليس فقط الشكل، بل النوايا الحقيقية. لا أسرار هنا، فالنفس هي الخصم والقاضي.", description_en: "The Mirrored Realm of Truth", description: "مملكة الحقيقة المرآوية", lore_summary: "مملكة من المرايا الصادقة حيث الكبرياء هو تشويه قبيح للحقيقة. هنا، الفضيلة هي التواضع النقي - سلام التوافق مع الذات الحقيقية.", palette: ["#0F1014", "#EDEDF4", "#69D1E3", "#E6C85E", "#9B6FE3", "#68727D"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 5L95 27.5V72.5L50 95L5 72.5V27.5L50 5Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M50 5L5 27.5L27.5 40L50 27.5L72.5 40L95 27.5L50 5Z" stroke="currentColor" stroke-width="2"/><path d="M5 72.5L27.5 60L50 72.5L72.5 60L95 72.5" stroke="currentColor" stroke-width="2"/><path d="M27.5 40V60 M72.5 40V60 M50 27.5V72.5" stroke="currentColor" stroke-width="2"/><path d="M40 75L60 80" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`, vice_en: "Pride", vice_ar: "الكِبر", virtue_en: "Humility / Clean Justice", virtue_ar: "التواضع / العدل النقي", capital_ar: "Mirrorhall", ruler_ar: "Mirrath", virtue_color: "#69D1E3", vice_color: "#9B6FE3", essence_en: "Absolute Truth", essence_ar: "الحقيقة المطلقة", polarity_en: "Extreme Order", polarity_ar: "النظام الصارم", resonance_en: "Brittle Stability", resonance_ar: "استقرار هش" },
    { id: "Lureth", name: "Lureth", hub_description_en: "Desire", hub_description_ar: "بازار الرغبات المُلزمة", hub_flavor_text_ar: "بازار أبدي تفوح منه رائحة الإغواء، حيث كل أمنية لها ثمن وكل عقد يُنسج في نسيج الواقع. هنا، روحك هي العملة الأكثر قيمة.", description_en: "The Bazaar of Binding Desires", description: "بازار الرغبات المُلزمة", lore_summary: "بازار أبدي حيث كل رغبة لها ثمن يربط الروح. الفضيلة هي تنقية النية، والسعي وراء ما هو باقٍ بدلاً من الشهوة العابرة.", palette: ["#1A1A1E", "#EDE2D2", "#1B6E6E", "#D9A441", "#5A3A2C", "#9E3A5B"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 35C65 35 75 45 75 55C75 70 60 85 50 85C40 85 25 70 25 55C25 45 35 35 50 35Z" fill="currentColor" opacity="0.2"/><path d="M50 25L60 35M50 25L40 35" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M50 15C50 15 55 20 60 25C65 30 70 32.5 70 40C70 50 60 55 50 55" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M50 15C50 15 45 20 40 25C35 30 30 32.5 30 40C30 50 40 55 50 55" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M30 75C30 75 40 90 50 90C60 90 70 75 70 75" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`, vice_en: "Lust", vice_ar: "الشهوة", virtue_en: "Chastity / Honest Intent", virtue_ar: "العفة / صدق النية", capital_ar: "Velmor Bazaar", ruler_ar: "Velmor", virtue_color: "#B38BB2", vice_color: "#9E3A5B", essence_en: "Binding Desire", essence_ar: "الرغبة الملزمة", polarity_en: "Neutral Chaos", polarity_ar: "الفوضى المحايدة", resonance_en: "Fluctuating", resonance_ar: "متقلب" },
    { id: "Choros", name: "Choros", hub_description_en: "Unison", hub_description_ar: "مسيرة الوحدة الأبدية", hub_flavor_text_ar: "سهل رمادي لا نهائي حيث 'الأنا' قد مُحيت. لا يوجد سوى 'نحن' في مسيرة متزامنة أبدية. هنا، السلام هو فقدان الذات، والنشاز هو الخطيئة الكبرى.", description_en: "The Unending March of Unison", description: "مسيرة الوحدة الأبدية", lore_summary: "مسيرة جماعية لا نهاية لها لمحو الحسد من خلال محو الذات. هنا، الفضيلة هي الامتنان للهوية الفريدة، والرذيلة هي الذوبان في الإيقاع.", palette: ["#6E7279", "#3C4147", "#B2443C", "#B49B63", "#D9D6CF", "#0F1012"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="35" stroke="currentColor" stroke-width="4"/><circle cx="50" cy="50" r="25" stroke="currentColor" stroke-width="2" opacity="0.7"/><g transform="translate(50 50)"><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(0)" fill="currentColor"/><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(45)" fill="currentColor"/><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(90)" fill="currentColor"/><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(135)" fill="currentColor"/><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(185) scale(1.1)" fill="currentColor" opacity="0.5"/><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(225)" fill="currentColor"/><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(270)" fill="currentColor"/><path d="M0 -30L-5 -20L5 -20Z" transform="rotate(315)" fill="currentColor"/></g></svg>`, vice_en: "Envy", vice_ar: "الحسد", virtue_en: "Gratitude / Stable Identity", virtue_ar: "الامتنان / الهوية الثابتة", capital_ar: "Forum of Mirrors", ruler_ar: "Veynar", virtue_color: "#7BB06A", vice_color: "#4a6855", essence_en: "Collective Unison", essence_ar: "الوحدة الجماعية", polarity_en: "Extreme Order", polarity_ar: "النظام الصارم", resonance_en: "Absolute Stability", resonance_ar: "استقرار مطلق" },
    { id: "Draven", name: "Draven", hub_description_en: "Burden", hub_description_ar: "مملكة الأعباء المُتحمَّلة", hub_flavor_text_ar: "عالم تحت غسق دائم، حيث كل جبل هو كومة من التيجان المتخلى عنها. يجد سكانه شرفاً عميقاً ليس في النصر، بل في المثابرة الصامتة تحت وطأة تاريخ لم يصنعوه.", description_en: "The Realm of Endured Burdens", description: "مملكة الأعباء المُتحمَّلة", lore_summary: "أرض من الأعباء الموروثة والواجبات الصامتة. الفضيلة هي المثابرة اللطيفة تحت وطأة المسؤولية، والرذيلة هي كسل التخلي عن العهد.", palette: ["#131416", "#D6D3CC", "#8C4B3E", "#6A543E", "#494E56", "#A58B5C"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 85H80" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M50 20C35 20 25 35 25 50V70H75V50C75 35 65 20 50 20Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M50 20V45" stroke="currentColor" stroke-width="4"/><path d="M35 70V85 M65 70V85" stroke="currentColor" stroke-width="3" /><path d="M25 50H75" fill="currentColor" opacity="0.3"/></svg>`, vice_en: "Sloth", vice_ar: "الكسل", virtue_en: "Gentle Perseverance / Trust-in-Action", virtue_ar: "المثابرة اللطيفة / الثقة الفاعلة", capital_ar: "Square of Rising", ruler_ar: "Kaelmor", virtue_color: "#9E6B5A", vice_color: "#6A543E", essence_en: "Endured Burden", essence_ar: "العبء المحمول", polarity_en: "Neutral Order", polarity_ar: "النظام المحايد", resonance_en: "Stable Pressure", resonance_ar: "ضغط مستقر" },
    { id: "Malvora", name: "Malvora", hub_description_en: "Malice", hub_description_ar: "محْرقة الخُبث المحسوب", hub_flavor_text_ar: "مصنع بحجم كوكب يصرخ بصوت الآلات ويعمل على الحقد المكرر. هنا، القسوة هي الكفاءة، والتعاطف هو عيب يجب تصحيحه في السعي الدؤوب نحو التقدم السام.", description_en: "The Forge of Calculated Malice", description: "محْرقة الخُبث المحسوب", lore_summary: "مصنع بحجم كوكب يعمل على الحقد كوقود. الفضيلة هي النزاهة في مواجهة الجشع المُمَنهج، والقناعة في عالم لا يعرف الشبع.", palette: ["#0A0B0C", "#E4DED6", "#C13932", "#77B06A", "#6B6E72", "#C39B3A"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 15C70 15 85 30 85 50C85 70 70 85 50 85C30 85 15 70 15 50" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M15 50L20 20L35 20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M50 50L68 32M50 50L32 68" stroke="currentColor" stroke-width="3"/><path d="M70 70L75 65M70 70L65 75" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M25 25L30 30L35 25" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`, vice_en: "Greed", vice_ar: "الجشع", virtue_en: "Contentment / Integrity", virtue_ar: "القناعة / النزاهة", capital_ar: "Court of Ashes", ruler_ar: "Drevalis", virtue_color: "#C39B3A", vice_color: "#C13932", essence_en: "Calculated Malice", essence_ar: "الحقد المحسوب", polarity_en: "Extreme Chaos", polarity_ar: "الفوضى الصارمة", resonance_en: "Volatile Industry", resonance_ar: "صناعة متقلبة" },
    { id: "Nihyra", name: "Nihyra", hub_description_en: "Silence", hub_description_ar: "عالم النظام الصامت", hub_flavor_text_ar: "فراغ أبيض معقم تحكمه أناقة الرياضيات. الوجود هنا ليس بناءً، بل 'تبسيط' منهجي لكل شيء إلى سكون العدم المطلق. إنه السلام المرعب للمعادلة النهائية.", description_en: "The Silent Realm of Order", description: "عالم النظام الصامت", lore_summary: "فراغ أبيض يسعى إلى السلام المطلق في العدم. الفضيلة هي إيجاد معنى وغاية في مواجهة الفراغ، والرذيلة هي الاستسلام لجاذبية الصمت الأبدي.", palette: ["#0A0A0B", "#ECEEF0", "#5E6369", "#D9DBDE", "#AEB6BF", "#14161B"], icon_svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 15H85V85H15V15Z" stroke="currentColor" stroke-width="4"/><path d="M85 85L55 85L55 55L85 55" fill="var(--color-bg)" stroke="currentColor" stroke-width="4"/></svg>`, vice_en: "Emptiness", vice_ar: "الفراغ", virtue_en: "Temperance / Serenity / Meaning Focus", virtue_ar: "الاتزان / السكينة / الغاية", capital_ar: "Plaza of Silence", ruler_ar: "Aevyros", virtue_color: "#ECEEF0", vice_color: "#14161B", essence_en: "Silent Null", essence_ar: "الفراغ الصامت", polarity_en: "Absolute Order", polarity_ar: "النظام المطلق", resonance_en: "Static", resonance_ar: "ساكن" }
];

export const SECTION_GROUPS = [
    {
        title: "Foundation & Lore",
        title_ar: "الأساس والتراث",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>`,
        sections: [
            { name: "FULL WORLD PACK", name_ar: "حزمة العالم الكاملة", slug: "full-world-pack", description_ar: "توليد محتوى شامل لكل الأقسام الأساسية للعالم المختار.", type: 'simple' },
            { name: "Prophecies & Legends", name_ar: "النبوءات والأساطير", slug: "prophecies-legends", description_ar: "توليد نبوءات وأساطير أساسية تشكل مصير العالم.", type: 'simple' },
            { name: "Rituals & Laws", name_ar: "الطقوس والقوانين", slug: "rituals-laws", description_ar: "لوحات فنية تصور الطقوس والقوانين الأساسية التي تحكم العالم.", variants: 6, type: 'multi' },
            { name: "Failure States Codex", name_ar: "مخطوطة حالات الفشل", slug: "failure-states-codex", description_ar: "مخطوطة توضح العواقب الكارثية لفشل قوانين العالم.", variants: 6, type: 'multi' },
            { name: "Economy Infographic", name_ar: "مخطط الاقتصاد البياني", slug: "economy-infographic", description_ar: "رسم بياني يوضح النظام الاقتصادي والإشارات غير اللفظية المستخدمة.", type: 'simple' },
            { name: "Social Hierarchy & Doctrines", name_ar: "الهيكل الاجتماعي والمذاهب", slug: "social-hierarchy-doctrines", description_ar: "استكشاف البنية الطبقية والنظام الفلسفي الذي يحكم مجتمع العالم.", type: 'simple' },
            { name: "Bestiary & Flora Codex", name_ar: "سجل الكائنات والنباتات", slug: "bestiary-flora-codex", description_ar: "استكشاف المخلوقات والنباتات الفريدة التي تعيش في العالم ونظامها البيئي.", type: 'simple' }
        ]
    },
    {
        title: "Environment & Architecture",
        title_ar: "البيئة والعمارة",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l.071-.071a2 2 0 012.828 0l.707.707a2 2 0 002.828 0l.707-.707a2 2 0 012.828 0l.071.071M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
        sections: [
            { name: "Realm Banner", name_ar: "لافتة العالم", slug: "realm-banner", description_ar: "توليد لافتة فنية بانورامية تجسد جوهر العالم وأجوائه الفريدة.", type: 'simple' },
            { name: "World & Location Generator", name_ar: "مولد العوالم والمواقع", slug: "world-location-generator", description_ar: "توليد مشاهد بانورامية للعالم أو لمواقع محددة بداخله، بدون أي شخصيات.", type: 'multi', variants: 10 },
            { name: "Celestial Sigil & Orrery", name_ar: "الختم السماوي والمحور", slug: "celestial-sigil", description_ar: "تصور فني للعالم كجرم سماوي، يجسد جوهره في شكل كوكبي فريد.", type: 'simple' },
            { name: "Architectural Blueprints", name_ar: "المخططات المعمارية", slug: "architectural-blueprints", description_ar: "دراسة للنماذج المعمارية والهندسية الأساسية في العالم.", type: 'simple' },
            { name: "Battle Arenas", name_ar: "ساحات المعارك", slug: "battle-arenas", description_ar: "تصور لمشاهد معارك ملحمية ومواقع استراتيجية.", type: 'simple' },
            { name: "Portal & Threshold Atlas", name_ar: "أطلس البوابات والعتبات", slug: "portal-threshold-atlas", description_ar: "أطلس يصور البوابات والمداخل بين العوالم المختلفة.", type: 'simple' },
            { name: "Portal Mechanisms", name_ar: "آليات البوابات", slug: "portal-mechanisms", description_ar: "تصاميم مفصلة لآليات مختلفة للبوابات وكيفية عملها.", variants: 4, type: 'multi' },
            { name: "World Map", name_ar: "خريطة العالم", slug: "world-map", description_ar: "توليد خريطة فنية للعالم توضح مواقع المدن والمعالم الرئيسية بأسلوب فريد يعكس طبيعة العالم.", type: 'simple' }
        ]
    },
    {
        title: "Characters & Factions",
        title_ar: "الشخصيات والفصائل",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>`,
        sections: [
            { name: "Custom Character Portrait", name_ar: "مولد الشخصيات المخصص", slug: "custom-character-portrait", description_ar: "إنشاء صور فردية أو جماعية لأي نوع من الشخصيات مع تعديلات مخصصة.", type: 'complex' },
            { name: "Ruler Portraits", name_ar: "صور الحاكم", slug: "ruler-portraits", description_ar: "توليد صور فردية أو جماعية لحاكم العالم وأجنحته.", variants: 3, type: 'multi' },
            { name: "Inhabitant Portraits", name_ar: "صور السكان", slug: "inhabitant-portraits", description_ar: "توليد صور فردية أو جماعية لسكان العالم.", variants: 5, type: 'multi' },
            { name: "Army Unit Portraits", name_ar: "صور وحدات الجيش", slug: "army-portraits", description_ar: "توليد صور فردية أو جماعية لوحدات جيش العالم.", variants: 5, type: 'multi' },
            { name: "Elite Portraits", name_ar: "صور النخبة", slug: "elite-portraits", description_ar: "توليد صور فردية أو جماعية لنخبة مقاتلي العالم.", variants: 5, type: 'multi' },
            { name: "Ruler Pose Library", name_ar: "مكتبة وقفات الحاكم", slug: "ruler-pose-library", description_ar: "مكتبة وقفات متنوعة للحاكم تظهر جوانب مختلفة من سلطته.", variants: 3, type: 'multi' },
            { name: "Silhouette Test", name_ar: "اختبار الظلال", slug: "silhouette-test", description_ar: "اختبار بصري للظلال لضمان تمايز الشخصيات.", variants: 5, type: 'multi' },
            { name: "Scale Reference Sheet", name_ar: "ورقة مرجع المقياس", slug: "scale-reference-sheet", description_ar: "مرجع بصري لمقارنة أحجام الكائنات المختلفة في العالم.", type: 'simple' }
        ]
    },
    {
        title: "Art Direction & Assets",
        title_ar: "الإخراج الفني والأصول",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2V5a2 2 0 00-2-2h-4a2 2 0 01-2-2V1a2 2 0 00-2-2H7a2 2 0 00-2 2v2a2 2 0 01-2 2H3a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>`,
        sections: [
            { name: "Realm Logo", name_ar: "شعار العالم", slug: "realm-logo", description_ar: "توليد الشعار الرسمي للعالم وتحديد هويته البصرية.", type: 'simple' },
            { name: "Glyph & Pattern Sheet", name_ar: "ورقة الرموز والأنماط", slug: "glyph-patterns", description_ar: "تصميم مجموعة من الرموز والأنماط الفريدة التي تعكس ثقافة العالم.", type: 'simple' },
            { name: "Color & Material Palette", name_ar: "لوحة الألوان والمواد", slug: "color-materials", description_ar: "تحديد لوحة الألوان والمواد الأساسية التي تشكل المظهر البصري للعالم.", type: 'simple' },
            { name: "Artifacts", name_ar: "القطع الأثرية", slug: "artifacts", description_ar: "تصور لقطع أثرية فريدة من نوعها مع أهميتها الثقافية.", variants: 12, type: 'multi' }
        ]
    }
];

export const DEFAULT_SECTION = "Overview";

export const EXPANDED_LORE: Record<string, string> = {
    "Pyrren": "Life in Pyrren is a constant, silent negotiation with the self. The ground itself, vast plains of obsidian polished by volcanic winds, mirrors a sky perpetually bruised with the haze of contained energy. Here, society is forged not by hammers, but by the focused will of its inhabitants, the Pyrreni. They are beings of living magma encased in shells of black iron, and their entire culture revolves around 'The Stillness'—an absolute discipline over the catastrophic inner fire that rages within them. Every structure, from the monolithic Emberhold to the needle-like monasteries piercing the hazy sky, is designed as a meditative space. The architecture itself is a constant, physical reminder of the consequences of failure. A loss of control, a moment of untamed wrath, does not merely result in an outburst; it results in 'Unmaking,' where a Pyrreni dissolves into a self-consuming inferno, a walking catastrophe that can scar the landscape for centuries. Daily life is a quiet, tense affair. Conversations are economical, emotions conveyed through the subtle shift in the glow beneath their iron carapaces. Every breath is a victory, and every shared glance is a complex pact of contained power and mutual respect for the immense, destructive potential each individual holds.",
    "Somnis": "To exist in Somnis is to feel the weight of oblivion. The realm is a grand, silent mausoleum of forgotten things, breathing in a state of perpetual, dusty twilight. It is not a library of knowledge, but an archive so vast it has its own climate of silence and the scent of decaying paper. Every book on its endless shelves is a story that has been completely erased from all other realities, its concepts and characters now existing only as fading ink on brittle paper. The keepers, known as the Mothcloaks, do not read; they preserve the physical integrity of the books. To read a forgotten story is to risk being woven into its forgotten narrative, your own history slowly unwritten until you become another silent, dusty tome on a forgotten shelf. The air is thick with the psychic whispers of dead gods and fallen heroes. The only currency is memory itself, traded for safe passage or a moment's insight. To walk the aisles of Somnis is to understand that the most absolute end is not death, but the complete erasure of the fact you ever existed.",
    "Vaelith": "Vaelith is a realm of unbearable, beautiful clarity. Its landscapes are geometric planes of flawless quartz and crystalline spires that refract the cold, white light of its central star into a billion unwavering truths. There are no shadows here, for deception cannot exist where every surface is a perfect mirror, reflecting not just one's image, but one's intent and true nature. Society is a rigid lattice of logic, and laws are not written, but are inherent properties of the light itself. Justice is not debated; it is observed as a physical phenomenon. The Vaelithi, beings of solidified light, are constantly confronted by their own inner selves. Social interaction is a flawless, terrifying dance of absolute transparency, where a single impure thought can ripple across the mirrored plains like a visible stain. Privacy is a foreign concept, and solitude is found not in hiding, but in achieving a state of inner purity so perfect that one has nothing to hide. It is a world of stark, painful beauty, where humility is the only path to peace.",
    "Lureth": "The air itself is a currency in Lureth's ever-present twilight, thick with the intoxicating scent of possibilities and bargains waiting to be struck. The grand Bazaar is not a place, but a living, breathing entity of trade, where one can buy not just goods, but memories, emotions, and fragments of destiny. Every deal is a binding contract, woven into reality by the enigmatic, silent Ribbon-Scribes. Payment is rarely in coin; the true currency is sacrifice—a cherished memory for a moment of glory, a sliver of hope for a taste of power. The merchants, often Djinn-like beings of smoke and persuasion, weave illusions from perfumed smoke that show you the perfect fulfillment of your wish, making the price, no matter how steep, seem trivial. Life here is a constant negotiation, a razor's edge between fulfillment and ruin. The streets are a cacophony of whispered promises, the chime of unseen bells, and the rustle of silk contracts, where your deepest desires are both the key and the lock to your own cage.",
    "Choros": "Choros is a world without a horizon, a featureless grey plain under a featureless grey sky where the only landmark is the Great Procession itself: the entire population moving as one in a slow, unending, perfectly synchronized march. Here, the 'I' has been surgically removed from the psyche; there is only 'We'. Individuality is not just a crime, but a logical impossibility, a dissonant note that the collective rhythm instantly corrects and absorbs. The inhabitants, their faces smooth and identical, are nodes in a single consciousness, their thoughts governed by the subsonic pulse emanating from the Metronome Spires that dot the plain. There is no art, no love, no ambition beyond the perfection of the step. To an outsider, it is a world of absolute horror. To its inhabitants, it is absolute peace, a perfect unity free from the pains of envy, loneliness, and choice. To dissent is to be erased not by force, but by the crushing, gentle weight of perfect harmony.",
    "Draven": "The sky over Draven is a perpetual bruise of twilight, and the very air feels heavy, thick with the dust of ages and the psychic weight of abdicated responsibility. This is a realm of consequences, where the landscape itself is a monument to broken promises. Its inhabitants, the stoic Burden-Bearers, are defined by the immense, often physical, loads they carry upon their backs—manifestations of oaths they did not make and duties abandoned by forgotten kings. A groaning forest is made of trees chained to the earth by ancient promises; a mountain is a pile of crowns renounced by cowardly rulers. The people of Draven find a quiet, profound nobility in this endless perseverance. Their culture is not one of joy, but of deep, unyielding endurance. They believe that true strength is not in winning, but in the simple, sacred act of not falling down, of taking one more step under a burden that would crush any other soul. Their songs are low, rhythmic chants meant to coordinate effort, and their highest art form is the intricate knot that can bear the heaviest load.",
    "Malvora": "Malvora is not a world; it is a weaponized factory in the shape of a planet, operating under a sky choked with yellow, sulfuric smoke. Its heart is the Great Engine, a furnace that runs not on coal, but on refined, industrial-grade malice. The air shrieks with the sound of machinery and tastes of acid. Pacts of hatred are the legal tender, signed in blood and smoke, their clauses enforced by venomous automata. The inhabitants are more machine than flesh, their bodies scarred and augmented, their emotions stripped away until only a cold, calculating spite remains. Society is a ruthless meritocracy of efficiency. Empathy is a design flaw. Cruelty is the most effective tool for progress. The very ground is toxic, poisoned by the runoff of pure, weaponized resentment. It is a society that has perfected the art of conflict, viewing everything and everyone as a resource to be consumed in the relentless pursuit of a dark, unspecified industrial goal.",
    "Nihyra": "Nihyra is the final, serene answer to the chaotic question of existence. It is a realm of perfect, sterile white, a void governed not by physics, but by the elegant, irrefutable laws of mathematics. Here, the fundamental force is 'simplification'—a quiet, inexorable drive to reduce all complexity to its most basic, ordered state. Sound, color, emotion, and even life are seen as chaotic variables to be canceled out, leaving only the silent truth of the equation. Its inhabitants, the Null Architects, are beings of pure geometry who do not build, but un-build, methodically erasing anomalies from their perfect void. To visit Nihyra is to feel the profound, terrifying peace of absolute nothingness. It is the seductive calm of a solved problem, the final release of being simplified to zero. It is the understanding that the ultimate order is the absence of everything."
};

export const getMasterPromptForWorld = (worldId: string): string => {
    const world = WORLDS.find(w => w.id === worldId);
    if (!world) throw new Error(`World with id ${worldId} not found.`);

    const worldRegistry = lorePack.lore_pack.registry[world.id as keyof typeof lorePack.lore_pack.registry];
    
    // English-only global rules to prevent Arabic leakage into JSON prompts.
    const anti_similarity_en = "The outline, materials, and nature of limbs must differ between any two characters in the same panel.";
    const utilize_space_en = "No empty spaces: use corners and margins for symbols, frames, and label strips.";
    const labels_en = "Nameplates must be clear, beautiful, Title Case, and consistent in color and font with the world's theme.";
    const naming_en = "Use the official registry of names only; inventing new names is forbidden.";

    const prompt = `
[START WORLD BIBLE FOR ${world.name.toUpperCase()}]
// World Identity & Metaphor (English Only)
- World: ${world.name} (${world.id})
- Logline: ${world.description_en}
- Core Metaphor / Summary: ${world.lore_summary}
- Vice: ${world.vice_en}
- Virtue: ${world.virtue_en}

// Visual & Aesthetic Foundation
- Master Style (MANDATORY, COPY VERBATIM): ${lorePack.lore_pack.master_style}
- Palette (Primary Accent is palette[2]): ${world.palette.join(', ')}

// Canon Character & Entity Registry (USE THESE NAMES ONLY)
- Ruler & Wings (Triptych): ${worldRegistry.ruler_triptych.join(', ')}
- Inhabitants (x5): ${worldRegistry.inhabitants.join(', ')}
- Army Units (x5): ${worldRegistry.army.join(', ')}
- Elite Units (x5): ${worldRegistry.elites.join(', ')}
- Artifacts (x12): ${worldRegistry.artifacts.join(', ')}

// Global Generation Rules (MANDATORY, English Only)
- Non-Human Only: ${lorePack.lore_pack.global_rules.non_human_only}
- Ruler Triptych Rule: ${lorePack.lore_pack.global_rules.triptych_ruler}
- Anti-Similarity Rule: ${anti_similarity_en}
- Space Utilization Rule: ${utilize_space_en}
- Labeling Rule: ${labels_en}
- Naming Rule: ${naming_en}

// JSON Prompt Schemas: You will be asked to generate a JSON prompt.
// When you do, you MUST adhere to the appropriate JSON schema provided in the API call's 'responseSchema' parameter.
// The 'json_prompt' field you generate must be a valid JSON string, and it must be in English ONLY.
//
// SCHEMA for SCENE/CHARACTER GENERATION:
${JSON.stringify(lorePack.lore_pack.json_prompt_schema, null, 2)}
//
// SCHEMA for LOGO/SIGIL GENERATION:
${JSON.stringify(lorePack.lore_pack.logo_prompt_schema, null, 2)}

[END WORLD BIBLE]
`;
    return prompt.trim();
};

export const DILEMMAS = [
    {
        dilemma: "قانون مثالي لا يمكن كسره يضمن السلام للجميع، ولكنه يلغي كل حرية فردية. عالم من الحرية المطلقة يسمح بأعظم الانتصارات وأفظع الشرور، دون شبكة أمان. إذا كان عليك أن تختار أساسًا لواقع جديد، فأي منهما سترسخه، ولماذا؟",
        action: {
            count: 3,
            prompt: "القرار يتطلب تركيزًا. ثبّت نيتك. اشحن الختم بثلاثة أنفاس واعية لتفتح العتبة.",
        },
    },
    {
        dilemma: "تراث قديم مقدس يمنح مجتمعك الاستقرار والهوية، ولكنه يمنع أي تقدم أو تغيير. قبول تقنية جديدة غريبة سيحل جميع مشاكل مجتمعك المادية، ولكنه سيمحو ثقافتك إلى الأبد. أي مسار تختار لمستقبل شعبك؟",
        action: {
            count: 3,
            prompt: "الاختيار بين الماضي والمستقبل يتطلب وضوحًا. ركز طاقتك. اشحن الختم بثلاثة أنفاس منضبطة لتأكيد قرارك.",
        },
    },
    {
        dilemma: "لديك القدرة على امتصاص كل آلام شخص تحبه، ولكن هذا الألم سيصبح جزءًا دائمًا منك، مما يقلل من قدرتك على الشعور بالفرح. هل تتحمل عبئهم، مع العلم أنه سيضعف روحك، أم تتركهم يواجهون معاناتهم بأنفسهم، مع الحفاظ على قوتك لمساعدتهم بطرق أخرى؟",
        action: {
            count: 3,
            prompt: "التعاطف قوة. أظهر تصميمك. اشحن الختم بثلاثة أنفاس ثابتة لتجسيد تضحيتك أو حكمتك.",
        },
    },
];
