import type { GenerationResult } from './types';

// FIX: Export VIRTUE_VICE_SIGIL_PROMPTS to resolve import errors.
// The object is empty, allowing the application's fallback logic to function as intended.
export const VIRTUE_VICE_SIGIL_PROMPTS: Record<string, { virtue: GenerationResult; vice: GenerationResult; }> = {};

export const GLYPH_DATA: Record<string, { mainSigil: { name: string; svg: string; }; secondarySigil: { name: string; svg: string; }; thematicGlyphs: { name: string; svg: string; }[]; pattern: { name: string; svg: string; }; }> = {
    "Malvora": {
        mainSigil: {
            name: "Forgemasters' Accord Sigil",
            svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 2L55 22H78L62 35L68 55L50 42L32 55L38 35L22 22H45L50 2Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
                    <path d="M50 98L45 78H22L38 65L32 45L50 58L68 45L62 65L78 78H55L50 98Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M50 63C53.866 63 57 59.866 57 56C57 52.134 53.866 49 50 49C46.134 49 43 52.134 43 56C43 59.866 46.134 63 50 63ZM50 72C56.6274 72 62 66.6274 62 60V52C62 45.3726 56.6274 40 50 40C43.3726 40 38 45.3726 38 52V60C38 66.6274 43.3726 72 50 72Z" fill="currentColor"/>
                </svg>`
        },
        secondarySigil: {
            name: "Rust Cultist Sigil",
            svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M84 24L76 16L60 26L58 12L42 12L40 26L24 16L16 24L26 40L12 42V58L26 60L16 76L24 84L40 74L42 88H58L60 74L76 84L84 76L74 60L88 58V42L74 40L84 24Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
                    <path d="M36 36L64 64M64 36L36 64" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M50 28C50 37 43 44 34 44M72 50C63 50 56 57 56 66" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
                </svg>`
        },
        thematicGlyphs: [
            { name: "Spike", svg: `<svg viewBox="0 0 100 100"><path d="M50 20L65 80L35 80L50 20Z" fill="currentColor"/></svg>` },
            { name: "Chain Link", svg: `<svg viewBox="0 0 100 100"><path d="M25 20H75L85 50L75 80H25L15 50L25 20ZM33 40H67L71 50L67 60H33L29 50L33 40Z" fill="currentColor"/></svg>` },
            { name: "Furnace", svg: `<svg viewBox="0 0 100 100"><path d="M20 80H80V60C80 30 65 20 50 20C35 20 20 30 20 60V80ZM40 50C40 45 45 40 50 40C55 40 60 45 60 50V80H40V50Z" fill="currentColor"/></svg>` },
            { name: "Treaty Seal", svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="4" fill="none"/><path d="M35 35L65 65M38 60L40 62L60 42L62 40M45 38L38 45L55 62L62 55" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>` }
        ],
        pattern: {
            name: "Industrial Lattice Pattern",
            svg: `<svg width="100%" height="100%">
                    <defs>
                        <pattern id="malvoraPattern" patternUnits="userSpaceOnUse" width="60" height="60" patternTransform="scale(1.5)">
                            <path d="M10 0 L0 10 L10 20 L20 10 Z" fill="currentColor" opacity="0.1"/>
                            <path d="M40 30 L30 40 L40 50 L50 40 Z" fill="currentColor" opacity="0.1"/>
                            <path d="M0 40L10 30L20 40L10 50Z" fill="currentColor" opacity="0.05"/>
                            <path d="M30 10L40 0L50 10L40 20Z" fill="currentColor" opacity="0.05"/>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#malvoraPattern)" />
                </svg>`
        }
    }
};

export const lorePack = {
  "lore_pack": {
    "version": "Worldsmith Lore Bible v2.0",
    "canon": {
      "logline": "حين تهتزّ النفس على Aureth—كوكبنا الواقعي—تنشقّ عتبة خفية إلى أبعادٍ تجسّد عيوب الإنسان. هناك يتعلّم Zyren أن القوة لا تُثبت بالبطش، بل بفضائل تُصاغ في الداخل ثم تُرى آثارها في العالم الحقيقي.",
      "premise": "Aureth هو المسرح الواقعي: مدن معاصرة، ناس، عمل، شاشات. لكن تحت نسيجه المرئي، شبكة عتبات لا تُرى إلا عند ألمٍ نفسيّ حاد أو اختيارٍ أخلاقيّ كبير. لحظة الصدق والصبر تفتح الشقّ ثوانٍ معدودة؛ الاستسلام يطفئ الرؤية فورًا. من يعبر يجد نفسه في بعدٍ تربويّ: عالم رمزيّ يجسّد عيبًا نفسيًا ومعه فضيلة مضادّة. لكل بعد حاكمٌ فلسفيّ، شعب وجيش، واختبارات. الانتصار = اكتساب فضيلة تُغيّر السلوك والنظرة على Aureth. الإخفاق يترك وسوسةً مقابلة وندبةً هادئة في الداخل.",
      "canon_rules": "Aureth قاعدة القصة: العتبات تُفتح على Aureth فقط، ولا تُفتح داخل الأبعاد. لا تمدّد زمني: ما تتعلّمه هناك يظهر أثره هنا فورًا. قانون العتبة: صبر + نية إصلاح = فتح. استسلام = انطفاء. أثر المعصم: دفء خافت حول المعصم قبيل الاختيار. قانون الصدى: كل فضيلة تُكتسب تولّد وسوسةً مقابلة؛ التوازن جزء من النظام. المفاتيح: كل بعد يهب مفتاحًا معرفيًا. جمع المفاتيح المتقابلة يفتح باب القرين (الظلّ الداخلي). القرين: نسخة شيطانية من الذات؛ لا تُرى إلا بعد معاناة صادقة وعبور أبعادٍ كبرى. الانتصار عليها يذيب قناع الزيف قطعةً قطعة.",
      "meta_goal": "اقتراب «التطابق العظيم»: حدث كونيّ إمّا يوحّد رنين الآليات الثمانية في قانون كوني واحد ومتجاوز، أو يحطّم صداها محدثًا انهيارًا نشازًا للواقع في فراغ من الصمت الصارخ الأبدي."
    },
    "dramatic_arc": {
      "title": "القوس الدرامي العام",
      "description": "مسار رحلة البطل عبر الصراعات الداخلية والخارجية.",
      "steps": [
        { "stage": "الانطلاق", "description": "صدمةٌ على Aureth تُشعل أثر المعصم وتفتح أول عتبة." },
        { "stage": "التشكّل", "description": "عبور أبعادٍ متقابلة واكتساب مفاتيح معرفية (فضائل) تعود آثارها إلى الحياة اليومية على Aureth." },
        { "stage": "التعقيد", "description": "قانون الصدى ينغرس؛ كل فضيلة تولّد وسوسةً جديدة، ومجلس السؤال الدائم يقترب." },
        { "stage": "الانكشاف", "description": "المفاتيح المتقابلة تفتح باب القرين." },
        { "stage": "المواجهة", "description": "نزاعٌ صامت في صحن الصمت (رمز Nihyra): التسليم الواعي مع سعيٍ نشط يذيب القناع." },
        { "stage": "الخاتمة المفتوحة", "description": "العودة إلى Aureth بنظرة أخرى… لأن كل معنى حقيقي يولّد امتحانًا جديدًا." }
      ]
    },
    "prologue": {
        "title": "افتتاحية قصيرة (مشهد على Aureth)",
        "text": "ليلٌ ساكن على Aureth. شاشة هاتف تنطفئ، خبرٌ سيئ يهبط كحجر في صدر Zyren. ترتجف أنفاسه، ويشتعل دفءٌ حول معصمه. يسكنُ كلّ شيء للحظة؛ الشارع يفقد ضوضاءه، ألوان اللوحة الإعلانية تبطؤ، ويظهر تموّج خافت على حافة الجدار—شقّ لا يشبه بابًا ولا نافذة.\n\nيعرف أن خيارًا ينتظره: أن يستسلم لراحة العدم، أو يثبّت نيته على الصبر والإصلاح. يهمس: «اللهم قوّةً على ما يرضيك». يهدأ صدره، فيتّسع الشقّ كعطفة ضوء، ويسقط عبره إلى أرضٍ تتنفس جمرةً صامتة… Pyrren.\n\nسيعود بعد ساعات… لا بوسامٍ على كتفه، بل بسعةٍ في صدره يراها الناس على Aureth في صبره عند الزحام، وفي هدوئه أمام الاستفزاز. سيفهم تدريجيًا أن ما بين العتبة والشارع خيطٌ واحد: أن تنتصر في الداخل ليهدأ العالم من حولك."
    },
    "master_style": "Mythic Metaphorical Anime + Metaphysical Anime Realism — mature, epic, and philosophical (strictly non-childish, non-kawaii, non-cutesy). Clean anime linework with variable 2–4 px inked outlines; disciplined cel-shading with subtle painterly secondary gradients; heroic rim-light and gentle bounce; high local contrast with restrained chroma. Hard avoid: photoreal look, 3D/game-engine shading, cinematic DOF/bokeh/lens flare, western muddy medieval grit, film grain, chibi/cute tropes, or any juvenile aesthetics.",
    "global_rules": {
      "non_human_only": true,
      "triptych_ruler": "Ruler(x3) = exactly 3 (center ruler + two distinct wings). No merges/background figures.",
      "counts": {
        "inhabitants": 5,
        "army": 5,
        "elites": 5,
        "artifacts": 12,
        "ritual_panels": 6
      },
      "anti_similarity": "يجب اختلاف الخط الخارجي والمواد وطبيعة الأطراف بين أي شخصيتين في اللوحة الواحدة.",
      "utilize_space": "لا مساحات فارغة: استخدم الأركان والهوامش برموز وبراويز وأشرطة تسميات.",
      "labels": "لوحات أسماء Title Case واضحة وجميلة ومتوافقة لونًا وخطًا مع ثيم العالم.",
      "naming": "استخدم السجل الرسمي للأسماء فقط؛ يمنع اختراع أسماء جديدة.",
      "aevyros_note": "Veynar ليس متعدد الوجوه. الحكام كلهم ذكور الطابع (demonoid) لكن غير بشريين شكلاً."
    },
    "palettes": {
      "Pyrren": ["#0B0B0D","#E7E2D8","#C54A2A","#B08A3B","#5C636B","#E6C658"],
      "Somnis": ["#111116","#E9E2D1","#D4B65A","#B38B5A","#D7443E","#EFE9DA"],
      "Vaelith": ["#0F1014","#EDEDF4","#69D1E3","#E6C85E","#9B6FE3","#68727D"],
      "Lureth": ["#1A1A1E","#EDE2D2","#D9A441","#1B6E6E","#5A3A2C","#9E3B5B"],
      "Choros": ["#6E7279","#3C4147","#D9D6CF","#B49B63","#B2443C","#0F1012"],
      "Draven": ["#131416","#D6D3CC","#8C4B3E","#6A543E","#494E52","#A58B5C"],
      "Malvora": ["#0A0B0C","#C13932","#77B06A","#C39B3A","#6B6E72","#E4DED6"],
      "Nihyra": ["#0A0A0B","#ECEEF0","#5E6369","#D9DBDE","#AEB6BF","#14161B"]
    },
    "registry": {
      "Pyrren": {
        "ruler_triptych": ["Ignyral — The Held Flame","Breathsmith","Scoria Juggernaut"],
        "inhabitants": ["Spark Menders","Calm-Treaders","Fume Heralds","Ember Sages","Scoria Hounds"],
        "army": ["Quench Wall","Breath Drummers","Ember Lancers","Cinder Engineers","Stillness Netters"],
        "elites": ["The Quiet Anvil","The Coal Abbot","The Fuse Surgeon","The Still Tide","The Tongue Quencher"],
        "artifacts": ["Breath Beads","Quench Ladle","Cinder Veil","Trident Brazier","Calm Tile","Scoria Clamp","Ember Ampulla","Ash Ledger","Bellows Wing","Slag Knife","Soot Seal","Hush Coin"]
      },
      "Somnis": {
        "ruler_triptych": ["Oblivor — The Archivist of Nothing","Index-Wight","Redaction Seraph"],
        "inhabitants": ["Palimpsests","Quillwights","Mothcloaks","Margin Serpents","Errata Imps"],
        "army": ["Quiet Bailiffs","Siphon Scribes","Margin Riders","Revision Gongs","Errata Bombard"],
        "elites": ["Grand Excerptor","Keeper of Margins","Censor of Dust","Lamp of Recollection","Binder of Oaths"],
        "artifacts": ["Null Codex","Sable Lantern","Gilt Bookmark","Silence Bell","Redaction Shears","Palim Knife","Ink Ampulla","Margin Weight","Glyph Compass","Quill Crown","Errata Seal","Dust Rosary"]
      },
      "Vaelith": {
        "ruler_triptych": ["Mirrath — The Auric Statute","Prism Arbiter","Mirror Ordinal"],
        "inhabitants": ["Edict Colossi","Prism Bailiffs","Mirror Legates","Sun-Scales","Credence Drones","Resonance Wardens","Logic Weavers","Symmetry Scribes","Focus Sentinels","Parallax Seekers"],
        "army": ["Verdict Phalanx","Obelisk Riders","Ray Lancers","Mirror Netters","Gavel Engines"],
        "elites": ["The Aurum Statute","The Prism Regent","The Oath Sun","The Reflector-Major","The Ray Inquisitor"],
        "artifacts": ["Decree Obelisk Chip","Aurum Scale","Prism Gavel","Mandate Seal","Edict Chain","Oath Lens","Sun-Coin","Reflective Vellum","Order Whistle","Credence Ampulla","Signature Knife","Statute Key"]
      },
      "Lureth": {
        "ruler_triptych": ["Velmor — The Honeyed Ledger","Saffron Djinn","Ribbon Broker"],
        "inhabitants": ["Silk-Speakers","Lantern-Bearers","Ribbon-Scribes","Perfume Carvers","Masquerade Healers"],
        "army": ["Incense Siege","Contract Lashers","Coin Carnival","Veil Netters","Bell Barkers"],
        "elites": ["The Amber Mouth","The Ledger Knife","The Velvet Mandate","The Saffron Eclipse","The Perfume Oracle"],
        "artifacts": ["Oath Vials","Mask of Price","Ribbon Seal","Coin Fan","Scent Ledger","Whisper Bell","Weighted Scale","Lantern of Lure","Honeyed Tongue","Silk Contract","Carnival Token","Velvet Anchor"]
      },
      "Choros": {
        "ruler_triptych": ["Veynar — The Procession Creed","Banner Magistrate","Chain Cantor"],
        "inhabitants": ["Standard Pilasters","Chorus Drays","Tribunal Nodes","Verdict Kites"," Drum Standards"],
        "army": ["Procession Blocks","Chain Standards","Banner Lancers","Verdict Engines","Echo Drummers"],
        "elites": ["The March Judge","The Chain Prior","The Banner Abbot","The Stadium Warden","The Echo Chancellor"],
        "artifacts": ["Procession Coin","Verdict Bell","Chain Rosary","Banner Seal","Stadium Token","Echo Horn","March Ledger","Cantor Rod","Tribunal Scale","Oath Ribbon","Tier Key","Drum Mallet"]
      },
      "Draven": {
        "ruler_triptych": ["Kaelmor — The Burdened Throne","Fetter Angel","Anchor Walker"],
        "inhabitants": ["Chain Hermits","Oath Porters","Burden Stags","Penance Lamps","Dust Confessors"],
        "army": ["Surrender Courts","Anchor Phalanx","Burden Carts","Rope Engineers","Quiet Bearers"],
        "elites": ["The Last Release","The Anchor Prior","The Rope Surgeon","The Dust Abbot","The Quiet Bailiff"],
        "artifacts": ["Fetter Key","Anchor Stone","Rope Seal","Burden Scales","Penance Bowl","Dust Veil","Confession Coin","Release Bell","Knot Knife","Oath Hook","Court Tablet","Road Token"]
      },
      "Malvora": {
        "ruler_triptych": ["Drevalis — The Engine of Malice","Treaty Maw","Venom Charter"],
        "inhabitants": ["Spike Wrights","Tar Wraiths","Furnace Scales","Venom Readers","Oath Leeches"],
        "army": ["Treaty Forges","Malice Riders","Tar Netters","Fang Engines","Coal Bailiffs"],
        "elites": ["The Black Accord","The Venom Notary","The Spike Apostle","The Coal Prior","The Oath Predator"],
        "artifacts": ["Black Treaty","Tar Coin","Venom Ampulla","Spike Seal","Furnace Gavel","Maw Token","Chain Ink","Iron Ledger","Fang Key","Coal Stamp","Treaty Scale","Ember Bile"]
      },
      "Nihyra": {
        "ruler_triptych": ["Aevyros — The Quiet Null","Orthant Seraph","Event Warden"],
        "inhabitants": ["Cube Serfs","Null Looms","Orthant Mites","Hush Cranes","Void Sails"],
        "army": ["Silence Arrays","Orthant Shields","Void Riders","Cube Siege","Snow Veil Corps"],
        "elites": ["The Event Prior","The Hush Canon","The Orthant Regent","The White Bailiff","The Null Auditor"],
        "artifacts": ["Null Coin","Orthant Ruler","Hush Lamp","Event Seal","Void Ampulla","Cube Key","Snow Veil","Quiet Bell","Absence Ledger","Axis Pin","White Ink","Zero Tablet"]
      }
    },
    "realm_details": {
        "Pyrren": { "spirit": "استفزازٌ دائم، جمرة تحت كل صخرة.", "minor_trial": "اختيارات يومية صغيرة تُختبر فيها النية.", "major_trial": "صمتٌ منضبط أمام الاستفزاز؛ نصرةُ مظلوم وأنت في قوّة دون تشفٍ.", "reward": "سعة صدر، بطء حكيم لردود الفعل.", "failure": "انطفاء الرؤية، تراكم وساوس مقابلة.", "ruler_profile": "Volcran (Pyrren) — بركان يمشي: يظنّ ضبط الغضب ضعفًا ويخاف صمتًا أقوى من النار.", "capital": "Emberhold" },
        "Somnis": { "spirit": "ضبابٌ يمحو الأسماء، وصمت يبتلع الذكرى.", "minor_trial": "تذكر المهام اليومية.", "major_trial": "إنقاذ روحٍ بذكر اسمها الحقّ؛ كشفُ ذكرى مغرية زائفة ببرهانٍ واقعي.", "reward": "حضورٌ ذهني، انتباه للأولويات.", "failure": "تراكم النسيان والغفلة.", "ruler_profile": "Oblivor (Somnis) — ناسخ الفراغ: يزعم أن النسيان رحمة ويخشى محو اسمه.", "capital": "Basin of Names" },
        "Vaelith": { "spirit": "مرايا لا تنتهي وصور مثالية خانقة.", "minor_trial": "الصدق في التفاصيل الصغيرة.", "major_trial": "اعترافٌ علني بخطأ مع إصلاح فوري؛ ترك فرصة ثمينة لغيرك بصدق.", "reward": "راحةٌ في خدمة الخفاء، هدوء أمام المديح.", "failure": "الوقوع في فخ المظاهر.", "ruler_profile": "Mirrath (Vaelith) — سيد الواجهة: يريد الجوهر ويهرب من رؤيته.", "capital": "Mirrorhall" },
        "Lureth": { "spirit": "بريقٌ يذوب، ألوانٌ تُغري ثم تتلاشى.", "minor_trial": "كف النظر عن المحرمات.", "major_trial": "تحويل رغبةٍ آنية إلى فعل نافع؛ استبدال عادة خفية بعادة طاهرة مستمرّة.", "reward": "نقاءٌ داخلي وتوازنٌ في النظر والكلام.", "failure": "الانغماس في الرغبات الآنية.", "ruler_profile": "Velmor (Lureth) — ناثر اللمع: يظنّ الحرمان موتًا ويخاف حقيقة العفّة.", "capital": "Velmor Bazaar" },
        "Choros": { "spirit": "أصواتٌ تذيب الفرد في الجموع.", "minor_trial": "اتخاذ قرار فردي صغير.", "major_trial": "إعلان حُجّة صحيحة والصمود تحت الضغط؛ وقوفٌ منفرد على الحقّ مع تضحية عملية.", "reward": "حرّيةٌ داخلية، قرارٌ مستقلّ ضدّ “الترند”.", "failure": "الذوبان في رأي الأغلبية.", "ruler_profile": "Veynar (Choros) — ناسج الأصوات: يعرف أن الحق لا يحتاج جمهورًا ويخشى الوحدة.", "capital": "Forum of Mirrors" },
        "Draven": { "spirit": "دوائر تكرّر ذاتها؛ إغراء التأجيل.", "minor_trial": "إكمال مهمة صغيرة فورًا.", "major_trial": "إنهاء ما أُجِّل؛ إعادة العمل الشاق حتى يُصبح عادة.", "reward": "انضباطٌ عمليّ، إكمال ما يبدأ.", "failure": "تراكم المهام المؤجلة.", "ruler_profile": "Kaelmor (Draven) — قاطع العهود: يريد نهوضًا أخيرًا ويتهيب الفشل.", "capital": "Square of Rising" },
        "Malvora": { "spirit": "أرشيف جراحٍ يُطالِب بثأرٍ لا ينتهي.", "minor_trial": "العفو عن خطأ صغير.", "major_trial": "إنصافُ خصمٍ في غيابه؛ ردُّ حقٍّ بميزانٍ عادل وكفّ اليد عن الانتقام.", "reward": "رحمةٌ منضبطة، علاقاتٌ أهدأ.", "failure": "الوقوع في دوامة الانتقام.", "ruler_profile": "Drevalis (Malvora) — حافظ الضغائن: يساوي العدالة بالانتقام ويعلم أن الرحمة أعدل.", "capital": "Court of Ashes" },
        "Nihyra": { "spirit": "بياضٌ يبتلع الأصوات، أسئلة “ما الجدوى؟”.", "minor_trial": "إيجاد معنى في عمل صغير.", "major_trial": "عمل صالح خفي بلا جمهور؛ إكمال مشروعٍ نافع طويل وسط العبث.", "reward": "يقينٌ هادئ ومعنى يقاوم عدوى العدم.", "failure": "فقدان المعنى والغاية.", "ruler_profile": "Aevyros (Nihyra) — واعظ العبث: يقنع بالعدم ويخشى أن المعنى أمامه وهو أعمى عنه.", "capital": "Plaza of Silence" }
    },
    "world_lore": {
      "Pyrren_ar": "عالم من الزجاج البركاني والحديد الأسود، تتحوّل فيه شرارة الغضب إلى وقود مُهذّب عبر طقوس النفس. تُتهنْدس الأرض بخطوط العدّ وتُغطّى الفوّهات بقلانس نحاسية، وكل نفس يُوزن وكل كلمة تُسقى بملعقة التسكين.",
      "Somnis_ar": "أرشيف من الضباب الكريمي، حيث تُنحت الذاكرة بالمحو. الوحدات المعمارية كهوامش وأقواس، والكائنات تولد من الكتب: قُلوع من هوامش، أجنحة فراشية من تراب.",
      "Vaelith_ar": "قانون من ضوء منشور؛ الأبراج مرايا تُعيد توجيه الإرادة. العدالة هندسة قاسية، والبوابات لا تنفتح إلا حين يتساوى الظل والنور في الداخل.",
      "Lureth_ar": "أسواق الإغواء المنضبط: العطر ثمن، والكلمة قناع. الأروقة مُضاءة بالفوانيس والحرير، وكل عقد يُختم برائحة تخصّه.",
      "Choros_ar": "المواكب لا تتوقف؛ الفرد صوت ضمن جوقة. النجاة في الاصطفاف، والنشاز يُعاد ضبطه بإيقاع الطبول.",
      "Draven_ar": "لا حرية بلا ثِقل. الطرق حبال، والمحاكم مسارح تسليم. من يحمل خطأه يُمنح حق السير.",
      "Malvora_ar": "محركات الخُبث: النيّة السوداء تُشحّم التروس. الشرّ مقنّن ومؤسّس، وكل غدر يُكافأ إن خدم التوازن.",
      "Nihyra_ar": "سكون أبيض ذو أشكال صارمة. الضجيج يُقسّم حتى يذوب، والبوابات تظهر كحدود متكسّرة حين تصمت الأسماء."
    },
    "json_prompt_schema": {
      "_description": "This is the required schema for the 'json_prompt' string. Adhere to it strictly.",
      "title": { "_description": "The title of the generation request, following the format 'W — SECTION[(xN)]'." },
      "compositional_metaphor": { "_description": "A guiding artistic metaphor for the entire image composition (e.g., 'A pressure cooker: immense energy contained within rigid structures')." },
      "subject": { "_description": "A brief, narrative description of the scene or character. For environment concepts, it must explicitly state 'Absolutely no characters'." },
      "time_and_atmosphere": {
          "_description": "Describes the specific time, weather, and atmospheric conditions of a scene.",
          "time_of_day": { "_description": "e.g., 'perpetual, bruised twilight', 'harsh noon'." },
          "weather": { "_description": "e.g., 'a gentle fall of warm, fine ash', 'clear and sterile'." },
          "atmospheric_phenomena": { "_description": "e.g., 'shimmering heat-haze', 'auroral ripples'." }
      },
      "narrative_moment": { "_description": "Describes what just happened or is about to happen in the scene to imply a story (e.g., 'The great gates have just closed after a legion's return')." },
      "sensory_details": {
          "_description": "Non-visual sensory cues to inform the visual representation.",
          "soundscape": { "_description": "e.g., 'a low, rhythmic hiss of steam', 'absolute silence'." },
          "scent": { "_description": "e.g., 'hot metal, sulfur, and ozone', 'fading paper and dust'." },
          "feeling": { "_description": "e.g., 'intense, dry heat radiating from all surfaces', 'a cold, clinical stillness'." }
      },
      "celestial_sigil": {
          "_description": "An object describing the world as a planet or celestial body, viewed from space.",
          "description": { "_description": "The primary narrative description of the planet's appearance, capturing its essence." },
          "surface_features": { "_description": "Dominant and symbolic features visible on the planet's surface." },
          "atmospheric_effects": { "_description": "The appearance of the planet's atmosphere, rings, or surrounding space." },
          "celestial_context": { "_description": "Details about its star, moons, or position in the cosmos." }
      },
      "focal_elements": { "_description": "An optional array of key items or features to emphasize in the scene." },
      "roster": {
          "_description": "An array of objects describing each character or item in a lineup or set.",
          "item_schema": {
            "nameplate": { "_description": "The official, Title-Cased name of the character or item." },
            "silhouette": { "_description": "A conceptual description of the character's outer shape and form." },
            "materials": { "_description": "The distinct set of materials, textures, and substances that compose the character." },
            "motif": { "_description": "A cue for the character's behavior, powers, or associated visual effects." },
            "state_and_context": {
                "_description": "The character's current physical and emotional state, and what they are doing.",
                "emotional_state": { "_description": "e.g., 'meditative stillness', 'coiled violence'." },
                "physical_state": { "_description": "e.g., 'seated on an obsidian throne', 'radiating contained heat'." },
                "action": { "_description": "e.g., 'silently observing the molten heart of the capital'." }
            },
            "symbolic_aura": { "_description": "A subtle, metaphorical visual effect representing their power or inner state (e.g., 'a shimmering heat-haze distorts the air around it')." },
            "kinetic_state": { "_description": "For artifacts/items, describes if it is in use, glowing with power, etc. (e.g., 'glowing with a soft amber light, pulsing in sync with breathing')." },
            "symbolic_interaction": { "_description": "For rituals, describes the metaphorical meaning of the action, not just the action itself (e.g., 'The collective will manifests as a visible wave of psychic energy')." }
          }
      },
      "relationship_dynamics": { "_description": "For multi-character images, describes the power dynamics and relationships between them (e.g., 'Ignyral is the anchor of authority; the Breathsmith stands in deferential servitude, a loyal tool. The Scoria Juggernaut is a mindless threat, ignored by both until commanded.'). Capture power hierarchies, emotional undercurrents (trust, fear, resentment), and implicit tensions. Example for Lureth: 'Velmor is the silent creditor, radiating possessive authority. The Saffron Djinn is the charismatic performer, its posture deferential but its eyes holding independent cunning. The Ribbon Broker is an impassive threat, its presence enforcing the contract.'" },
      "layout_and_labels": {
          "_description": "Instructions for the overall composition and labeling of the image.",
          "headline": { "_description": "The main title text for the generated image." },
          "slot_layout": { "_description": "Describes the arrangement of panels or figures (e.g., '3x2 grid', 'triptych')." },
          "nameplate_system": { "_description": "Rules for how nameplates should be rendered." },
          "panel_dividers": { "_description": "The style of dividers between panels or figures." }
      },
      "multi_subject_guardrails": {
          "_description": "Strict rules to enforce when generating multiple subjects.",
          "required_subject_count": { "_description": "The exact number of subjects that must be rendered." },
          "nameplate_enforcement": { "_description": "Rules ensuring all required nameplates are rendered correctly and without duplicates." },
          "count_guard": { "_description": "A guardrail to ensure exactly N subjects are generated, with no extras or background figures." },
          "anti_similarity_rules": { "_description": "Rules to ensure visual distinction between subjects in the same image." },
          "spellcheck_enforcement": { "_description": "Enforces correct spelling using a verified name list and prevents typos." },
          "utilize_space": { "_description": "Instructions on how to fill empty space with thematic symbols or borders." }
      },
      "characters_count_check": { "_description": "An optional secondary check for the number of characters in a lineup." },
      "palette": { "_description": "A list of HEX color codes from the world's official palette that must be used." },
      "style": { "_description": "The master style string, which must be copied verbatim from the world bible." },
      "camera": { "_description": "Optional instructions for camera angle, lens, and perspective (e.g., 'dynamic low-angle shot')." },
      "export": {
          "_description": "Specifications for the final image export.",
          "canvas": { "_description": "The target resolution of the image (e.g., '8000x4500')." },
          "file_naming": { "_description": "The required file naming convention (e.g., 'World_Section[_xN].png')." }
      }
    },
    "logo_prompt_schema": {
        "_description": "This is the required schema for a logo/sigil design prompt. Adhere to it strictly.",
        "logo_type": { "enum": ["emblem", "sigil"] },
        "concept": "A short, evocative concept for the logo (e.g., 'The contained inferno of a disciplined will'). English only.",
        "style_keywords": "A comma-separated string of keywords. E.g., 'Minimalist, vector, emblem, 2D flat, clean lines, geometric, symbolic, mature anime aesthetic'. English only.",
        "symbolism": {
            "primary_motif": "Detailed description of the main, central symbol and what it represents. English only.",
            "secondary_elements": "Description of any supporting visual elements and their meaning. Can be empty. English only.",
            "negative_space_usage": "How negative space should be used symbolically (e.g., 'The space within the anvil shape should form a flickering flame'). English only."
        },
        "color_palette": {
            "primary": "HEX code from the world's official palette, with a brief justification for its use. English only.",
            "secondary": "HEX code from the world's official palette, with justification. English only.",
            "accent": "HEX code from the world's official palette, with justification. English only.",
            "background": "A neutral HEX code (e.g., #FFFFFF or #1A1A1E)."
        },
        "composition_rules": {
            "rule_1": "Primary motif must be the clear focal point.",
            "rule_2": "Maintain symmetry or deliberate asymmetry as conceptually required.",
            "rule_3": "Ensure high contrast and readability at small sizes."
        },
        "strict_avoidances": "A comma-separated string of things to strictly avoid. E.g., 'Literal fire, human figures, complex gradients, photorealism, text'. English only."
    },
    "quality_gates": [
      "Counts Gate: تحقق من التطابق الصارم بين required_subject_count/characters_count_check وبين واقع الإخراج.",
      "Name Gate: يجب أن تكون كل nameplate ضمن verified_names للعالم المحدد.",
      "Style Gate: نص master_style يُلصق حرفيًا دون اختصار.",
      "Space Gate: وجود utilize_space غير فارغ وبوصف فعّال.",
      "Anti-Similarity Gate: تواجد الحقول الثلاثة وملؤها بنصوص واضحة.",
      "Palette Lock: HEX من لوحة العالم فقط.",
      "FileName Gate: التسمية World_Section[_xN].png."
    ],
    "export_defaults": {
      "LOGO": "6000x6000",
      "WORLD": "8000x5333",
      "RULER_x3": "8000x4500",
      "LINEUP_x5": "8000x5333",
      "ARTIFACTS_12": "6000x4500",
      "PANELS_6": "7000x3938",
      "TECH_SHEET": "5000x3500",
      "MAPS": "6000x4000"
    }
  }
};

export const entity_lore: Record<string, Record<string, string>> = {
  "Pyrren": {
    "Ignyral — The Held Flame": "A living embodiment of disciplined authority, Ignyral is not so much a ruler as the prison itself. Its body of polished black volcanic glass contains a sun's worth of pure rage. Every movement is a careful calculation, every glance a measure to keep the universe from incinerating. It does not speak; its decisions resonate as radiating heat from its core.",
    "Breathsmith": "The engineer of discipline, a being of polished brass pipes and complex bellows for a torso that slowly pulses. It has no face, only a central grille from which it issues precise, controlled breaths that can calm a crowd, focus an army, or quench a volcano. It is Ignyral's chief strategist, translating the ruler's silent, radiating will into the laws and meditative practices that govern Pyrren. Its loyalty is absolute, for it sees Ignyral as the perfect anchor against the chaos they all contain. It is method personified, hearing every breath in the capital as a symphony and correcting any dissonance before it becomes a conflagration.",
    "Scoria Juggernaut": "The consequence of failure, a massive, indestructible golem of black volcanic slag, crudely formed and constantly shedding hot ash. Fissures in its armor reveal a super-bright magmatic core—the very inferno Ignyral contains. It absorbs all energy directed at it, kinetic and thermal, only to release it in devastating concussive waves. Utterly mindless, it moves only on Ignyral's unspoken command, a living embodiment of the catastrophic wrath that discipline holds at bay. It is the silent, terrifying reminder of what every citizen of Pyrren could become.",
    "Spark Menders": "Spiritual artisans, they repair the micro-fractures in the self-control of Pyrren's citizens. They use tools of chilled brass to 'stitch' stray sparks of temper before they can become a fire. Their own bodies are covered in glowing scars from past failures.",
    "Calm-Treaders": "Graceful beings who move in absolute silence over sharp fields of glass. Their feet never scratch the surface, representing perfect discipline. They are Pyrren's spies and assassins, arriving without warning and leaving without a trace.",
    "Fume Heralds": "Messengers and diplomats, they speak with colored fumes that issue from their porcelain masks. Each color and scent represents a precise part of the message, making deception impossible for those who understand the language of smoke.",
    "Ember Sages": "The wise elders of Pyrren, their bodies are perpetually glowing embers. They hold the history of the world in the patterns of the embers that cover their bodies. They can predict the future by reading the dances of falling ash.",
    "Scoria Hounds": "Hunting beasts made of volcanic slag and sharp obsidian. They do not track by scent, but by disturbances in emotional discipline. Their chase is relentless, their bite turning the victim to a statue of frozen ash.",
    "Quench Wall": "Heavy infantry units, they form a wall of chilled shields that can withstand the most intense thermal blasts. They represent patience and fortitude, able to absorb rage and turn it into defensive strength.",
    "Breath Drummers": "They set the rhythm of battle not with sound, but with focused pulses of air pressure. Each beat can push an enemy back or grant allies a surge of strength. Their rhythm is the law of the battlefield.",
    "Ember Lancers": "Cavalry who wield lances of solidified light. These lances do not burn, but rather pierce the target and steal its internal heat, leaving behind brittle ice.",
    "Cinder Engineers": "Siege engineers, they construct and deconstruct structures using compressed ash that can turn to rock or dust as needed. They can erect a fortress in minutes or turn a wall into a cloud of dust.",
    "Stillness Netters": "They wield nets woven from silence itself. Anything that touches the net immediately loses all momentum and heat, held in a state of absolute stasis.",
    "The Quiet Anvil": "An elite commander, a silent entity shaped like a massive anvil. It issues commands by sending concussive waves through the ground. Its strike is said to be able to silence a volcano.",
    "The Coal Abbot": "A high priest responsible for maintaining the inner fires of Pyrren's citizens. Its body is a cage of black iron ribs, inside which is a heart of pure white coal that absorbs excess rage.",
    "The Fuse Surgeon": "A field medic who specializes in 'amputating' out-of-control emotions. They use precise instruments to remove the explosive fuse of rage from allies before they can harm themselves or others.",
    "The Still Tide": "A battle strategist, it appears as a coherent cloud of black ash. It sees the battlefield as an ebb and flow of energy, and directs its forces to take advantage of moments of calm and chaos.",
    "The Tongue Quencher": "An interrogator who questions prisoners by literally cooling their tongues, making it physically painful to lie. It embodies the cold, hard truth in a world of fire.",
    "Breath Beads": "Small beads worn by Pyrren's citizens, they glow gently to remind them to breathe consciously. If the glow becomes too bright, it is a warning of losing control.",
    "Quench Ladle": "A ceremonial ladle used to douse stray fires or to calm angry spirits. The water it pours never evaporates, but absorbs heat infinitely.",
    "Cinder Veil": "A veil of hot ash, it allows the wearer to see through smoke and ash, but blinds anyone who looks at them directly.",
    "Trident Brazier": "A three-pronged brazier, it burns different types of coal to create fumes that affect the emotional state of those around, either calming or agitating.",
    "Calm Tile": "A small ceramic tile that is always cool to the touch, regardless of the ambient temperature. It is used as a focus point during meditation.",
    "Scoria Clamp": "A punitive device used to immobilize a limb, forcing the person to focus on the pain and discomfort as a way to regain self-discipline.",
    "Ember Ampulla": "A small glass vial containing a single, live ember. It is given to soldiers on long missions as an emergency source of warmth and hope.",
    "Ash Ledger": "A book whose pages are made of compressed ash. It is used to record contracts and agreements, as any attempt to alter the text would cause the page to crumble.",
    "Bellows Wing": "A wearable, mechanical wing that can produce powerful, controlled gusts of air, used for maneuvering or as a defensive weapon.",
    "Slag Knife": "A knife made of rapidly cooled slag, making it brittle but incredibly sharp. It breaks after a single use, symbolizing that violence should be a last resort.",
    "Soot Seal": "A seal used to sign important documents. It leaves a mark of soot that cannot be removed, and is intrinsically linked to the breath of the person who made it.",
    "Hush Coin": "A coin placed on the lips to enforce silence. It becomes incredibly cold if the wearer attempts to speak, making speech impossible."
  },
  "Somnis": {
    "Oblivor — The Archivist of Nothing": "A majestic entity of coherent dust and dried ink. Oblivor does not read books; it inhales their contents, converting the stories to dust preserved within its infinite lungs. Its existence is an act of organized forgetting, ensuring the archive remains pure of unwanted memories.",
    "Index-Wight": "The Detector of Fading, a being of shimmering dust and faded ink that does not touch the shelves, but points with a long finger of light. Its ability is to 'read' the resonance of a memory; when its frequency weakens, it marks it for erasure. It is the archive's passive sensor, Oblivor's faithful hound that sniffs out the weakest memories for its master.",
    "Redaction Seraph": "The Scalpel of Oblivion, a majestic angel of pure vellum, its wings a cascade of censored documents that appear and disappear. Its ability is the final, irreversible act of 'un-writing' a memory from the fabric of Somnis. It is the surgeon who performs the erasure with precision and cold duty, no malice in its action, only the finality of its purpose.",
    "Palimpsests": "Layered, transparent beings, within whom one can see the ghostly old stories fading and overlapping. They are living records of forgetting, each layer a story slowly being erased.",
    "Quillwights": "Small spirits made of worn-out writing quills. They flit silently through the archive, repairing physical damage to the books, but they can never restore the lost words.",
    "Mothcloaks": "Beings who wear cloaks made of the wings of ink-eating moths. They protect the archive from physical decay, but their very presence is a threat of loss and decomposition.",
    "Margin Serpents": "Thin serpents made of marginalia, they slither along the edges of pages. They feed on incomplete thoughts and forgotten footnotes, ensuring only the primary text remains.",
    "Errata Imps": "Mischievous little devils made of typos and grammatical errors. They hop from page to page, causing minor chaos, and reminding the librarians that perfect forgetting is an unattainable ideal.",
    "Quiet Bailiffs": "The guardians of the archive, their bodies are made of thick, leather book covers. They do not speak, but enforce the silence with their heavy, oppressive presence.",
    "Siphon Scribes": "Scribes who wield special quills that do not write, but rather suck the ink off the pages. They are responsible for removing passages marked for erasure, collecting the siphoned ink in large vials.",
    "Margin Riders": "Cavalry who ride steeds made of folded paper. They patrol the endless aisles, ensuring no book is lost or out of place.",
    "Revision Gongs": "Massive gongs that, when struck, produce not a sound, but a wave of silence that erases echoes and lingering memories from the air. The striking of a gong is a ritual of purification for the archive.",
    "Errata Bombard": "Strange artillery that fires projectiles of incoherent, jumbled ink. It is used to disperse any intruders by overwhelming them with a barrage of false and incomplete information.",
    "Grand Excerptor": "The head of the scribes, it has the power to pull a single paragraph from any book without touching it. These excerpts are used as tools of power or knowledge, but they are always missing their original context.",
    "Keeper of Margins": "An entity responsible for maintaining the boundaries between stories. It prevents ideas from bleeding from one book to another, ensuring each story remains separate and contained.",
    "Censor of Dust": "It monitors the distribution of dust in the archive. Each speck of dust is the remnant of a forgotten story, and this entity ensures that not too much dust gathers in one place, which could lead to the spontaneous birth of a new memory.",
    "Lamp of Recollection": "A lamp that emits not light, but darkness. When shone on a blank book, it temporarily reveals the ghost of the text that was erased, but it accelerates the process of permanent forgetting once removed.",
    "Binder of Oaths": "It binds books using thread woven from forgotten promises. These books can only be opened by those who still remember an oath related to the lost story.",
    "Null Codex": "A book that is completely blank, and is said to contain the final story that will be forgotten at the end of time. Merely touching it causes temporary amnesia.",
    "Sable Lantern": "A lantern that emits a black light that absorbs colors and sounds. It is used to create zones of absolute silence and isolation within the archive.",
    "Gilt Bookmark": "A golden bookmark that, when placed in a book, halts the process of decay and forgetting for that one page exactly. It is a precious and rare tool.",
    "Silence Bell": "A small bell that, when rung, produces no sound, but absorbs all surrounding sounds for exactly one minute.",

    "Redaction Shears": "Scissors that do not cut paper, but rather cut the words from the page, leaving behind perfectly blank gaps. The cut words turn to dust instantly.",
    "Palim Knife": "A knife used to scrape away layers of stories from the souls of the Palimpsests, a painful but necessary process to prevent the buildup of too many fading memories.",
    "Ink Ampulla": "A vial containing ink made from liquid shadows. Anything written with this ink slowly fades over the course of exactly one day.",
    "Margin Weight": "A paperweight placed on an open book to prevent it from closing. It is rumored to be made of condensed memory, making it impossibly heavy for its size.",
    "Glyph Compass": "A compass that does not point north, but rather to the nearest story that has not been fully told. It is a dangerous tool that can lead one to forbidden knowledge.",
    "Quill Crown": "A crown worn by Oblivor, made of the quills of all the scribes who have served the archive. It whispers the ghosts of forgotten stories to its wearer.",
    "Errata Seal": "A seal that leaves a mark of unreadable, chaotic text. It is used to mark books that contain dangerous or unstable information.",
    "Dust Rosary": "A rosary made of beads of compressed dust. Each bead is the remnant of a forgotten story, and it is used by the librarians to meditate on the nature of oblivion."
  },
  "Vaelith": {
    "Mirrath — The Auric Statute": "A being of solidified golden light, Mirrath is the law made manifest. It does not rule by decree, but by its very presence; the rays of light it emits are the edicts that govern every aspect of Vaelith life. Its movement is slow and deliberate, each gesture a new principle set into reality.",
    "Prism Arbiter": "The Analyst of Truth, a massive, slowly rotating crystal prism that does not simply reflect light, but forcibly draws it through itself, compelling any person or object in its presence to confess its truth. It is the kingdom's investigator, its very existence an interrogation. Its relationship to Mirrath is one of pure logic; it provides the raw, unadorned data of truth which Mirrath then codifies as law.",
    "Mirror Ordinal": "The Enforcer of Consequence, an entity of liquid mercury contained in a humanoid energy field, creating a constantly shifting, perfectly reflective surface. Its ability is to reflect not just attacks, but intent. Approach with deceit, and you see your own lies made monstrous. It is the ultimate deterrent and the final test in Vaelith, serving as Mirrath's silent bodyguard and the living embodiment of the kingdom's primary law: you are what you do.",
    "Edict Colossi": "Massive colossi of white quartz, they carve the edicts directly into the landscape. They are the silent builders of Vaelith, ensuring the laws are not just words, but are an integral part of the world's structure.",
    "Prism Bailiffs": "Law enforcement officers who carry prism-staves. They do not fight, but rather surround deviants and shine a focused light on them that temporarily separates their spirit from their body, forcing them to confront their inner truth.",
    "Mirror Legates": "Diplomats and ambassadors, their faces are polished mirrors that show no expression of their own, only reflecting the face of whomever they are speaking to. This makes negotiations with them a disconcerting experience, as one is forced to confront one's own intentions.",
    "Sun-Scales": "Small, reptilian creatures whose scales are fragments of mirror that constantly reflect the sunlight. They serve as a living surveillance system, ensuring there are no shadows where deceit can hide.",
    "Credence Drones": "Small, silently hovering constructs that record every oath and every promise. They are a constant witness, ensuring every word spoken is a binding contract.",
    "Resonance Wardens": "Guardians of the resonating oath chamber. Beings made of interlocking crystal plates that vibrate and hum with the oaths they protect. They are silent and communicate through harmonic resonance.",
    "Logic Weavers": "Metaphysical engineers who maintain the flawless Orrery. They appear as beings of pure light filaments, weaving and repairing the light-paths of the celestial model.",
    "Symmetry Scribes": "Bureaucrats and historians that record events. They do not write, but instead create perfectly symmetrical crystal tablets where history is encoded in fractal patterns. Their bodies are perfectly symmetrical, often having multiple limbs arranged radially.",
    "Focus Sentinels": "Guards who project fields of focused light. They appear as tall, slender figures with a large, lens-like structure for a head, which can issue beams of calming or paralyzing light.",
    "Parallax Seekers": "Investigators who uncover hidden truths by observing subjects from multiple perspectives at once. They have multiple floating crystal eyes that orbit their main body, allowing them to perceive things from different angles simultaneously.",
    "Verdict Phalanx": "The heart of Vaelith's army, infantry who carry massive mirror shields and spears of solidified light. They advance in perfect formation, reflecting any attack and blinding their enemies with the glare of absolute truth.",
    "Obelisk Riders": "Cavalry who ride flying obelisks, each inscribed with a fundamental law. They strike from above, enforcing the edicts by dropping geometric energy fields on the enemy.",
    "Ray Lancers": "Mobile units who wield lances that fire focused beams of sunlight. These beams do not burn, but rather 'erase' the target by forcing it into compliance with the law of purity, causing it to disintegrate.",
    "Mirror Netters": "Capture specialists, they wield nets woven from liquid light. These nets do not restrain the body, but the soul, forcing the captive to confront a reflection of their own worst fears.",
    "Gavel Engines": "Massive siege engines shaped like judicial gavels. They do not destroy walls, but rather strike them with harmonic sound waves that rearrange their molecular structure to align with Vaelith's laws, causing them to peacefully collapse.",
    "The Aurum Statute": "An elite commander, a living statue of pure gold, representing the immutable perfection of the law. It can liquefy and reshape itself, showing that the law can be flexible but is always precious.",
    "The Prism Regent": "Mirrath's advisor, a multi-faceted entity that sees all possibilities at once. Its job is to analyze the future and ensure all new laws will lead to a more perfect order.",
    "The Oath Sun": "A glowing, spherical being that serves as the witness to all oaths and vows. Anyone who breaks an oath made in its presence is marked with an irremovable black light, making them a permanent outcast.",
    "The Reflector-Major": "The general of the army, its body is a mosaic of mirrors which it can individually angle. It can reflect thousands of attacks at once or focus the sunlight into a single, devastating beam.",
    "The Ray Inquisitor": "An interrogator who uses gentle beams of light to extract confessions. These beams do not cause pain, but rather fill the target with an overwhelming sense of clarity, making it psychologically impossible to hide the truth.",
    "Decree Obelisk Chip": "A small chip from a legal obelisk, it carries the weight of an entire decree. It can be used to temporarily enforce a law in a small area.",
    "Aurum Scale": "A scale of pure gold, it does not weigh mass, but truth. When two conflicting statements are placed on its pans, it dips towards the one that is more true.",
    "Prism Gavel": "A crystal gavel that, when struck, emits a wave of colored light that makes all lies in its vicinity sound dissonant and audibly jarring.",
    "Mandate Seal": "A seal that, when pressed to a document, inscribe its words directly into the memory of all who read it, making it impossible to 'forget' a decree.",
    "Edict Chain": "A chain, each link of which represents a law. It is used to bind criminals, and the more they lie, the heavier and tighter the chain becomes.",
    "Oath Lens": "A lens that, when looked through, reveals the invisible bonds and oaths that connect people and things.",
    "Sun-Coin": "A coin that always reflects the face of the last person who made an honest deal with it. It is a currency based on absolute trust.",
    "Reflective Vellum": "A vellum that, whatever is written on it, can only be read by looking at its reflection. This ensures the reader reflects on the meaning before absorbing it.",
    "Order Whistle": "A whistle that, when blown, emits a frequency that can only be heard by those who are in violation of an order, causing them great discomfort.",
    "Credence Ampulla": "A vial containing liquid light. When poured over a contract, it makes it physically and spiritually unbreakable.",
    "Signature Knife": "A knife used to sign the most important laws. It does not cut the paper, but leaves a trail of solidified light that cannot be forged.",
    "Statute Key": "A key that can 'unlock' or 'lock' the application of a specific law in an area. It is a tool of absolute authority, used only by Mirrath."
  },
  "Lureth": {
    "Velmor — The Honeyed Ledger": "An elegant entity of gilded contract-paper and liquid amber. Velmor is the bargain itself. It does not speak; its offers manifest as fragrant whispers on the air. All who enter a pact with it find a piece of their signature woven into Velmor's ever-shifting cloak.",
    "Saffron Djinn": "The purveyor of illusion, a swirling mass of saffron smoke, its eyes glowing embers. Its illusions are not mere images, but full sensory experiences that tap into a target's deepest desires, letting them feel the pleasure or success they crave. It is the ultimate salesman, Velmor's 'closer'. Its loyalty is not to Velmor, but to the art of the bargain itself.",
    "Ribbon Broker": "The notary of the contract, a tall, slender figure completely covered in countless silk ribbons. It never speaks. Its ability is to manifest the metaphysical weight of a contract; the more ribbons it adds to its body, the greater the atmospheric pressure around it becomes. It is the living embodiment of obligation, Velmor's notary and enforcer who ensures the letter of every law is followed.",
    "Silk-Speakers": "Diplomats with mouths covered in silk, they speak a language of whispers that can only be understood through desire. They weave words as a spider weaves a web, each sentence a tempting trap.",
    "Lantern-Bearers": "Guides who carry lanterns that emit not light, but specific scents. Each scent leads to a different type of merchant or deal, from the metallic smell of regret to the sweet scent of hope.",
    "Ribbon-Scribes": "Scribes who write contracts not with ink, but with colored silk threads on black velvet paper. Once a contract is woven, it is impossible to alter without destroying the entire fabric.",
    "Perfume Carvers": "Artisans who sculpt solid perfumes. These small sculptures, when carried, slowly release a scent that influences the emotions and perceptions of those around the wearer, an essential tool in negotiations.",
    "Masquerade Healers": "Doctors who do not treat the body, but broken desires. They help clients identify what they truly want, often at a great cost, setting them up for a deal with Velmor.",
    "Incense Siege": "Siege units that use massive censers to release clouds of calming or panic-inducing smoke. They do not break down walls, but the will of the defenders.",
    "Contract Lashers": "Soldiers who wield whips made of leathery contract strips. Each strike inflicts not only physical pain but also a spiritual burden, forcing the victim to feel the weight of broken promises.",
    "Coin Carnival": "Fast, distracting units that throw enchanted coins that create brief but vivid illusions. They sow chaos and confusion in the enemy ranks, making it difficult to distinguish friend from foe.",
    "Veil Netters": "Specialists who use nets of nearly invisible silk. These nets are not physically strong, but they cling to desires, and the more a captive struggles, the stronger the net becomes.",
    "Bell Barkers": "Battlefield criers, they use small bells whose chimes can only be heard by those with outstanding debts or obligations, distracting them and filling them with dread.",
    "The Amber Mouth": "An elite commander, a massive mouth of amber that floats in the air. It speaks all languages at once, and its words have the power to become tangible reality. It is the ultimate negotiator.",
    "The Ledger Knife": "Lureth's accountant, it carries a knife that does not cut flesh, but obligations. It can free someone from a contract, but it always takes something of equal value in return.",
    "The Velvet Mandate": "A judge who wears a robe of velvet that absorbs all light and sound. Its judgments are final and silent, and are enforced not by force, but by the quiet removal of one of the convicted's most prized assets.",
    "The Saffron Eclipse": "An elite assassin, it moves as a shadow scented with saffron. It does not kill its victims, but rather steals their most cherished memory or ambition, leaving them empty husks.",
    "The Perfume Oracle": "A seer who inhales complex blends of perfumes to predict the future. Each vision comes at a cost, as it must give up a part of its own senses for each glimpse of the future.",
    "Oath Vials": "Small glass vials in which a spoken oath is 'trapped'. If the oath is broken, the vial shatters, releasing a curse related to the nature of the oath.",
    "Mask of Price": "A mask that, when worn, shows the wearer the true cost of any person's desires, not in currency, but in personal loss and sacrifice.",
    "Ribbon Seal": "A wax seal that uses a silk thread instead of wax. Once a contract is sealed, the thread can only be broken by the fulfillment of the agreement.",
    "Coin Fan": "A fan made of thin metal coins. When waved, it creates a breeze that carries whispers of offers and missed opportunities, an effective distraction tactic.",
    "Scent Ledger": "A ledger that contains not numbers, but compressed scents. Each scent represents a debt or a credit, and only a master perfumer can read the records.",
    "Whisper Bell": "A bell that, when rung, captures all the whispers in an area and turns them into a single, clear tone, revealing secrets and plots.",
    "Weighted Scale": "A scale that does not weigh objects, but the value of desires. It is used to determine a fair price for a deal, ensuring both parties give up something of equal value.",
    "Lantern of Lure": "A lantern whose light does not illuminate, but attracts. Anyone who gazes into its light feels an irresistible urge to approach, even if it means walking into danger.",
    "Honeyed Tongue": "A charm in the shape of a tongue made of amber. The holder can speak with incredibly sweet and persuasive words, but every lie they tell leaves a permanent bitter taste in their mouth.",
    "Silk Contract": "A contract written on translucent silk. Its terms are only visible when viewed at a certain angle, symbolizing the hidden nature of true bargains.",
    "Carnival Token": "A metal token that, when flipped, creates a brief, joyful illusion. It is used as a currency for entertainment and distraction in Lureth's markets.",
    "Velvet Anchor": "A small velvet anchor. It does not stop ships, but negotiations. When placed on a table, no party can leave the deal until an agreement is reached."
  },
  "Choros": {
    "Veynar — The Procession Creed": "Not a leader, but the rhythm itself. Veynar is a massive, geometric entity of grey obsidian, slowly and steadily rotating at the center of Choros. Its rotation is what sets the pace of the Great Procession, each pulse from its core an order to continue.",
    "Banner Magistrate": "The Compass of the Procession, a featureless metal pylon bearing no markings save a single, unblinking light that pulses in time with the march. It does not move on its own, but is pushed by the collective will, yet it dictates their path—a paradox of leadership. It is the focal point, the unthinking compass for the collective, and the physical anchor for Veynar's abstract rhythm.",
    "Chain Cantor": "The Engineer of Unity, a network of vibrating chains that creates a 'compliance field.' Within this field, creative thought becomes physically painful, while synchronized thought feels like bliss. It is the kingdom's priest and choir director, turning individuals into notes in a single, monotonous chord. It serves Veynar as the active agent of mental unification.",
    "Standard Pilasters": "Tall, slender beings that serve as living markers in the Procession. They stand at perfectly equal intervals, and their presence ensures the perfect formation is maintained. They do not move, but rather appear and disappear to maintain order.",
    "Chorus Drays": "Massive carts pulled by teams of identical beings. They carry no cargo, but rather speakers that echo the ringing of the Chain Cantor, ensuring the unifying frequency reaches every corner of Choros.",
    "Tribunal Nodes": "Floating platforms that monitor the Procession from above. If any irregularity is detected - a step out of rhythm, an unsynchronized movement - they emit a beam of energy that 'resets' the offending being, wiping its short-term memory and returning it to harmony.",
    "Verdict Kites": "Large kites made of grey leather, they fly above the Procession. They are not guided by the wind, but by the consensus of the collective. Any deviation in their flight indicates the beginning of a dissident thought, prompting the intervention of the Tribunal Nodes.",
    "Drum Standards": "Bearers of massive drums, but their drums make no sound. Instead, each beat is a concussive wave that travels through the ground, forcing everyone's feet to move in perfect unison. Their rhythm is not heard, but felt.",
    "Procession Blocks": "The infantry units, they move in perfect square blocks. Their shields interlock to form an impenetrable wall. They are not individuals, but parts of a larger war machine.",
    "Chain Standards": "Special units who carry long chains that link the different blocks together. These chains ensure the spacing between units is maintained, and are also used to trip up and disrupt enemy formations.",
    "Banner Lancers": "Cavalry who attack not with physical spears, but with energy projections in the shape of banners. These banners impose order on chaos, forcing enemy troops to move in predictable patterns.",
    "Verdict Engines": "Siege engines that fire projectiles that impose silence. Any area they hit becomes devoid of all sound, creating confusion and cutting off communication among the enemy.",
    "Echo Drummers": "Drummers who repeat the main rhythm of the Procession. They act as amplifiers, ensuring there is no place where one can escape the unifying pulse of Choros.",
    "The March Judge": "An elite commander, an entity that sits on a moving throne at the heart of the Procession. It does not pass judgments, but embodies them. Anyone brought before it is measured against the rhythm of the Procession, and if found wanting, is absorbed into the throne itself.",
    "The Chain Prior": "Responsible for maintaining the Chain Cantor. It constantly tunes the resonant frequency to ensure no chance of independent thought can emerge.",
    "The Banner Abbot": "Responsible for maintaining the perfect path of the Banner Magistrate. It sees the future as a single, geometric path, and removes any obstacles before the Procession reaches them.",
    "The Stadium Warden": "An entity that surrounds the battlefield with a temporary wall of energy. This wall ensures no one can escape the 'lesson' in harmony that is being administered.",
    "The Echo Chancellor": "The diplomat of Choros, it does not negotiate, but simply repeats the collective's position over and over again until the other party gives in to exhaustion and agrees.",
    "Procession Coin": "A coin, both sides of which are identical. It symbolizes the idea that there is no choice, only one path.",
    "Verdict Bell": "A bell that only rings when there is perfect consensus. Its silence is a sign of dissent.",
    "Chain Rosary": "A rosary of small chain links, used to meditate on the concept of unity and interconnectedness.",
    "Banner Seal": "A seal that leaves a mark of a perfectly straight line, symbolizing the one true path.",
    "Stadium Token": "A token that grants the bearer permission to watch the 're-harmonization' of dissidents, serving as a stark warning.",
    "Echo Horn": "A horn that does not produce its own sound, but only repeats the last sound made in the area, symbolizing the absence of originality.",
    "March Ledger": "A ledger, all pages of which are blank except for a single, continuous line that runs through them all, representing the eternal Procession.",
    "Cantor Rod": "A rod used to fine-tune the frequency of the Chain Cantor, a tool of immense power.",
    "Tribunal Scale": "A scale, both pans of which are perfectly balanced and can never move, symbolizing that justice is not a matter of balancing, but of conforming to a single standard.",
    "Oath Ribbon": "A ribbon that, when tied, can only be untied by moving in a perfectly synchronized pattern with another person wearing a matching ribbon.",
    "Tier Key": "A key that does not open doors, but rather determines one's level in the Procession's hierarchy.",
    "Drum Mallet": "A drum mallet that, when struck on any surface, causes it to emit the same rhythmic pulse as the ground, spreading the rhythm of Choros."
  },
  "Draven": {
    "Kaelmor — The Burdened Throne": "The throne itself is the ruler. Kaelmor is not a being that sits on the throne, but the empty throne itself, made of abdicated crowns and oathstones. Its immense weight is what anchors Draven, and every broken oath adds another layer to its substance.",
    "Fetter Angel": "The jailer of duty, an angel whose face is a massive, keyless, rusted lock, weeping a constant stream of oil that smells of regret. Its ability is to make others feel the weight of their broken promises as a physical burden. It is the kingdom's confessor and warden, reminding all of the price of abdication, and serves as Kaelmor's living conscience.",
    "Anchor Walker": "The foundation of the kingdom, a geologic being like a massive, walking anchor, its slow, inexorable steps causing seismic tremors. Its ability is to stabilize reality through sheer inertia. Wherever it walks, the dust settles and the groaning of the world quiets. It is the ultimate foundation, serving Kaelmor by being the very ground the burdened throne rests upon, ensuring the kingdom does not collapse.",
    "Chain Hermits": "Wise sages who live in isolation, their bodies voluntarily bound by massive chains. Each link in the chain represents a burden or an oath they have willingly accepted. They are advisors, offering wisdom through the perspective of absolute responsibility.",
    "Oath Porters": "Strong, determined beings whose sole function is to carry the physical rocks that represent unfulfilled promises made by others. They walk endless paths, their backs bent under the weight of others' failures.",
    "Burden Stags": "Majestic stags, their antlers are not bone, but petrified wood that carry abdicated crowns. They roam the wastelands, serving as moving monuments to abandoned authority.",
    "Penance Lamps": "Lanterns carried by the repentant, their fuel is not oil, but guilt. The stronger the guilt, the brighter the light, illuminating the path for others but at the cost of the bearer.",
    "Dust Confessors": "Ghostly beings made of dust, they listen to the confessions whispered on the wind. They carry the secrets of the world, and their presence is a constant reminder that every action leaves a trace.",
    "Surrender Courts": "Army units that fight not for victory, but to enforce responsible surrender. They use weapons that do not kill, but rather bind and weigh down the enemy, forcing them to accept the consequences of their actions.",
    "Anchor Phalanx": "Heavy infantry who carry anchor-shaped shields. They root themselves into the ground, becoming immovable points on the battlefield, forcing the enemy to either confront them or break themselves against them.",
    "Burden Carts": "Siege carts that do not fire projectiles, but rather spiritual 'burdens'. These burdens are fields of energy that weigh down the enemy, making them slow and unable to fight effectively.",
    "Rope Engineers": "Specialists who use ropes and knots to solve problems on the battlefield. They can build bridges of oath-bound rope or create complex traps that symbolize the entanglements of duty.",
    "Quiet Bearers": "Elite units who carry empty coffins into battle. These coffins are for the enemy, and they symbolize that the outcome of the battle is not death, but the acceptance of the ultimate responsibility.",
    "The Last Release": "An elite commander, a being who wears a cloak made of countless keys. It has the power to release anyone from any burden, but only if someone else is willing to take that burden on voluntarily.",
    "The Anchor Prior": "The keeper of the Anchor Walker, it ensures that it always remains in the deepest parts of Draven. It carries the greatest burden, the responsibility of keeping the entire world stable.",
    "The Rope Surgeon": "A specialist in 'untying' or 're-tying' oaths. It can alter the terms of a commitment, but it does so only in the most dire circumstances, as every alteration has far-reaching consequences.",
    "The Dust Abbot": "The head of the Dust Confessors, it is the only entity that can understand all the confessions carried on the wind. It carries the sorrow of the entire world in its heart.",
    "The Quiet Bailiff": "A law enforcement officer who does not punish, but rather accompanies the guilty on their journey to take responsibility. Its silent presence is a constant reminder of duty.",
    "Fetter Key": "A key that does not unlock locks, but rather adds a new link to the chain of someone who has committed a wrong. It symbolizes that every action has a lasting consequence.",
    "Anchor Stone": "A small stone that, when held, becomes impossibly heavy if the holder attempts to abandon a responsibility.",
    "Rope Seal": "A seal that uses a knotted rope instead of wax. The document can only be opened by untying the complex knot, which requires patience and dedication.",
    "Burden Scales": "A scale that weighs the heaviness of a person's responsibilities against their ability to bear them. It is used to determine if a person is fit for a task.",
    "Penance Bowl": "A bowl that, when drunk from, allows a person to taste the regret of another, fostering empathy and understanding.",
    "Dust Veil": "A veil of dust that, when worn, allows the person to see the ghosts of past actions that took place in a location.",
    "Confession Coin": "A coin that, when flipped, lands not on heads or tails, but on its edge, forcing the person to make a decision rather than leave it to chance.",
    "Release Bell": "A bell that, when rung, does not make a sound, but temporarily alleviates the weight of one burden, granting the bearer a moment of respite.",
    "Knot Knife": "A knife that does not cut ropes, but rather impossible knots, symbolizing that some problems can only be solved with decisive action.",
    "Oath Hook": "A hook used to 'catch' an oath that is about to be broken, giving the person one last chance to fulfill their commitment.",
    "Court Tablet": "A stone tablet on which the judgments of the Surrender Courts are recorded. The writing can never be erased, serving as a permanent record.",
    "Road Token": "A small token that grants the bearer the strength to keep walking, even when under a crushing burden. It is a symbol of perseverance."
  },
  "Malvora": {
    "Drevalis — The Engine of Malice": "Drevalis is not a living being, but the massive furnace-heart of the engine that is Malvora. It is a pulsing, black furnace, consuming raw hatred and converting it into pure, regulated energy. Every beat sends a wave of regulated malevolence through the world, fueling everything.",
    "Treaty Maw": "The lawyer of the engine, a mechanical jaw that grinds as it consumes contracts, emitting acrid smoke containing the distilled and weaponized 'legalese' of the agreement. Its ability is to find and exploit the loopholes in any pact, turning them into vulnerabilities. It is the system's attorney and architect, turning hatred into schematics.",
    "Venom Charter": "The Venom Charter, a living, leathery parchment whose toxic words writhe and reorder themselves to form new clauses of hatred. Its fumes not only enhance efficiency, but suppress empathy and incite paranoia. It is the kingdom's propagandist and poisoner, writing the toxic doctrines that fuel the great engine.",
    "Spike Wrights": "Architects who build structures not with bricks, but with spikes and barbed wire. Every building in Malvora is designed to inflict maximum discomfort and pain, fostering an environment of constant hostility.",
    "Tar Wraiths": "Ghosts made of hot, industrial tar. They serve as a secret police, slithered through cracks and listening for any talk of empathy or mercy, 'fixing' such deviations by encasing the offender in tar.",
    "Furnace Scales": "Armadillo-like creatures whose scales are small furnace doors. They consume coal and hatred to maintain their internal temperature, and serve as mobile forges for the army.",
    "Venom Readers": "Bureaucrats who read the future in the patterns of venom dripped into water. Their predictions are always worst-case scenarios, ensuring Malvora is always prepared for the worst.",
    "Oath Leeches": "Small creatures that attach to those who make an oath. They feed not on blood, but on the malicious intent behind the oath. The more selfish the oath, the stronger the leech becomes.",
    "Treaty Forges": "The heart of the army, they are mobile factories that forge weapons directly on the battlefield. They use the wreckage and suffering of the enemy as raw materials.",
    "Malice Riders": "Cavalry who ride war machines powered by pure hatred. The more the rider hates their enemy, the faster and more powerful their machine becomes.",
    "Tar Netters": "Specialists who fire nets of sticky tar. These nets not only restrain the enemy, but also begin to slowly corrode their armor and flesh.",
    "Fang Engines": "Siege engines shaped like massive jaws. They do not smash walls, but slowly 'chew' through them, reducing fortifications to rubble.",

    "Coal Bailiffs": "Law enforcement officers who carry red-hot shovels. They enforce discipline by 'feeding' offenders coal, forcing them to internalize more of the system's malevolent energy.",
    "The Black Accord": "An elite commander, a living contract that floats in the air. It embodies the core agreement of Malvora: maximize efficiency through malice. It can rewrite itself to exploit any weakness in the enemy.",
    "The Venom Notary": "A notary who authenticates all treaties with a drop of its own poisonous blood. Its signature makes a treaty irrevocably binding, and any attempt to break it results in a slow, painful spiritual poisoning.",
    "The Spike Apostle": "A preacher who spreads the gospel of pain and hatred. Its spikes are not for torture, but are focus points that help others channel their malice more effectively.",
    "The Coal Prior": "Responsible for distributing fuel (both coal and hatred) throughout Malvora. It ensures that no amount of malice is ever wasted.",
    "The Oath Predator": "An entity that hunts for and detects weaknesses in enemy oaths. It does not break them itself, but rather creates the circumstances for the enemy to break their own promises.",
    "Black Treaty": "A physical copy of the core contract of Malvora. Merely touching it fills a person with feelings of hatred and paranoia.",
    "Tar Coin": "A coin that, when spent, leaves a small, black stain on the recipient's hand. This stain can never be washed off, and serves as a mark of participation in Malvora's economy.",
    "Venom Ampulla": "A vial containing a single drop of pure venom. It does not kill, but rather brings out the worst character traits of the person who drinks it.",
    "Spike Seal": "A seal that leaves a mark of a sharp spike. It symbolizes that every agreement in Malvora is both painful and binding.",
    "Furnace Gavel": "A judge's gavel that, when struck, heats up any metals in the area, making armor and weapons uncomfortably hot to use.",
    "Maw Token": "A token that grants the bearer permission to feed the Treaty Maw directly, a dangerous but prestigious task.",
    "Chain Ink": "Ink made from the ground-up rust of chains. Anything written with it feels like a binding order.",
    "Iron Ledger": "A ledger in which debts are recorded not in numbers, but in degrees of pain.",
    "Fang Key": "A key that can open any lock, but it always leaves a sharp scratch.",
    "Coal Stamp": "A stamp that leaves a mark of coal dust that cannot be removed.",
    "Treaty Scale": "A scale that weighs the malice of two parties. The more malicious party 'wins' the negotiation.",
    "Ember Bile": "A bitter liquid that, when drunk, grants a person the ability to withstand extreme temperatures, but extinguishes all positive emotions."
  },
  "Nihyra": {
    "Aevyros — The Quiet Null": "Aevyros is the void personified, the absolute zero point. It is not a being, but an absence of being. It appears as a distortion in space, a hole in reality that quietly absorbs everything around it - light, sound, thought - and reduces it to perfect stillness.",
    "Orthant Seraph": "The Divider of Being, a shimmering, impossibly folded structure of light and shadow, impossibly organized. Its ability is 'ontological division'—it does not just cut physical things, but separates their very concepts. It can separate 'heat' from 'fire' or 'meaning' from 'word.' It is the kingdom's philosopher and mathematician, reducing all of existence to a set of sterile axioms for Aevyros to absorb.",
    "Event Warden": "The Editor of Reality, a sphere of absolute black that neither reflects nor emits light. It does not just absorb energy, but 'un-happens' the events that touch its surface. A rock thrown at it does not stop; it was never thrown. It is the guardian against the 'noise' of existence, Aevyros's shield that protects perfect nothingness from the contamination of causality.",
    "Cube Serfs": "Silent servants in the shape of perfect cubes. They do not perform tasks, but rather fill empty spaces, ensuring there is no disorganized vacuum in Nihyra. Their existence is an act of passive order.",
    "Null Looms": "Massive looms that do not weave fabric, but rather weave nothingness. They take threads of possibility and weave them into a fabric of pure void, removing potential universes from existence before they can even begin.",
    "Orthant Mites": "Microscopic creatures that live in the corners of reality. They consume geometric imperfections, ensuring every angle is perfectly 90 degrees, every line perfectly straight.",
    "Hush Cranes": "Elegant, white cranes that make no sound. Their flight is a form of moving meditation, and anyone who sees their flocks is filled with a profound sense of peace and meaninglessness.",
    "Void Sails": "Massive sails that float in Nihyra's empty sky. They do not catch wind, but rather stray thoughts, and use them to propel themselves across the void, removing them from the cosmic consciousness.",
    "Silence Arrays": "The basic army formations, they are fields of sound-absorbing rods. They create zones of absolute silence on the battlefield, cutting off communication and causing profound disorientation.",
    "Orthant Shields": "Perfectly square shields that can block any attack by infinitely dividing it at the point of impact, distributing its force until it is zero.",
    "Void Riders": "Cavalry who ride 'voids' - small, contained areas of absolute nothingness. They do not attack, but rather place these voids in the enemy's path, causing parts of the enemy army to simply cease to exist.",
    "Cube Siege": "Siege engines that fire cubes of compressed space. Upon impact, these cubes expand, replacing whatever was there with a perfect cube of inert matter.",
    "Snow Veil Corps": "Specialized units that create silent snowstorms. Each snowflake is designed to absorb a specific type of energy, rendering the battlefield cold and inert.",
    "The Event Prior": "An elite commander, it is responsible for monitoring the Event Warden. Its job is to identify potential events that may be too powerful for the Warden to absorb, and to take pre-emptive action to nullify them.",
    "The Hush Canon": "A high priest who enforces the doctrine of silence. It communicates through subtle gestures that are only meaningful in the context of absolute void.",
    "The Orthant Regent": "The master of geometry, it is responsible for maintaining the perfect geometric order of Nihyra. It can reshape space itself to ensure everything remains perfectly ordered.",
    "The White Bailiff": "A law enforcement officer that 'arrests' concepts, not people. It can isolate an idea like 'hope' or 'rage' and prevent it from affecting anyone in its vicinity.",
    "The Null Auditor": "An accountant that audits the 'budget' of existence. If it finds something is too 'complex' or 'inefficient', it recommends it for erasure.",
    "Null Coin": "A coin with a hole in the middle. Its value is not in what it is, but in what it is not. It represents the value of emptiness.",
    "Orthant Ruler": "A ruler that measures distances not in units, but in degrees of deviation from geometric perfection.",
    "Hush Lamp": "A lamp that emits a darkness that absorbs light. It is used to create zones of visual void.",
    "Event Seal": "A seal that, when applied, prevents any significant event from occurring in the sealed area for 24 hours.",
    "Void Ampulla": "A vial containing pure vacuum. When opened, it absorbs all air and sound in its immediate vicinity.",
    "Cube Key": "A key that can 'flatten' any 3D object into a 2D representation, removing its depth and complexity.",
    "Snow Veil": "A veil that, when worn, renders the wearer imperceptible to all forms of observation, as it absorbs all energy directed at it.",
    "Quiet Bell": "A bell that, when rung, creates a wave of silence that expands outwards, nullifying all sounds in its path.",
    "Absence Ledger": "A ledger that records things that no longer exist. It is a history of forgetting.",
    "Axis Pin": "A small pin that can fix an object in place, preventing it from moving or changing. It enforces stasis at a molecular level.",
    "White Ink": "Ink that writes not by adding color, but by removing the existing color from the page, leaving behind pure white text.",
    "Zero Tablet": "A stone tablet with only the number zero carved on it. It is the holiest artifact in Nihyra, and is used to meditate on the nature of nothingness."
  }
};
export const section_lore: Record<string, Record<string, string>> = {
  "Pyrren": {
    "full-world-pack": "شعار بيرين هو لهب منمق محمول داخل مجمرة من الحديد الأسود، ويرمز إلى الفلسفة الأساسية للقوة المكتومة. يمثل الحديد الانضباط الذي لا يتزعزع، بينما يدل اللهب على الغضب الداخلي الهائل الذي يجب إتقانه. إنه ليس رمزًا للعدوان، بل للسيطرة الكاملة والخطيرة.",
    "prophecies-legends": "تتناقل الأجيال في بيرين نبوءة 'الهمسة الأخيرة'، وهي أسطورة تحكي عن يوم سيهدأ فيه أنين البراكين، وتبرد فيه كل جمرة. يعتقد البعض أنها نبوءة سلام أبدي، بينما يخشى آخرون أنها تمثل الصمت البارد للموت والانضباط المطلق الذي يخمد كل أشكال الحياة. تروي الأساطير حكايات الأبطال الذين حاولوا إما تحقيق هذه النبوءة أو منعها، لتشكل قصصهم نسيجًا من التضحية والتحذير.",
    "rituals-laws": "القانون الأسمى في بيرين هو 'قانون التنفس المتحكم فيه'، حيث يعتبر كل شهيق وزفير فعلاً تأمليًا مقدسًا. من بين الطقوس الرئيسية 'طقس إرواء الجمر'، وهو احتفال سنوي يتم فيه تهدئة بركان صغير بشكل جماعي من خلال التأمل المتزامن، مما يرمز إلى انتصار الإرادة الجماعية على الفوضى الداخلية.",
    "failure-states-codex": "مخطوطة حالات الفشل، المعروفة باسم 'سجل الرماد'، توثق العواقب المروعة لفقدان السيطرة. تصف المخطوطة 'الاحتراق العظيم'، وهو حدث تاريخي كارثي تحول فيه بطل من أبطال بيرين إلى جحيم حي ودمر مدنًا بأكملها. تُستخدم هذه القصص كحكايات تحذيرية صارمة للأجيال الشابة.",
    "economy-infographic": "يعتمد اقتصاد بيرين على 'العملة الحرارية'. يتم تقييم السلع والخدمات بناءً على كمية الطاقة المنضبطة اللازمة لإنتاجها. الإشارات غير اللفظية، مثل شدة التوهج الخافت في راحة اليد أو درجة حرارة قطعة معدنية مقدمة، تنقل النية والقيمة في المفاوضات الصامتة.",
    "world-location-generator": "المشهد الطبيعي هو منظر صارخ لسهول من الحديد الأسود تحت سماء يختنقها ضباب كهرماني. أنهار من الحمم البركانية البطيئة الحركة تشق طرقها عبر حقول من زجاج السبج الحاد. تهيمن البراكين الصامتة الضخمة على الأفق، وقممها مغطاة ليس بالثلج، بل بتيجان من الدخان والرماد المتصلب. العمارة ضخمة، وحشية، ومصقولة من حديد الأرض نفسه، ومصممة لتحمل ضغوطًا داخلية وخارجية هائلة.",
    "celestial-sigil": "يُرى بيرين من بعيد كجمرة محتضرة، كرة من زجاج السبج الأسود المتصدع الذي تنبض من خلال شقوقه شبكة من الضوء البرتقالي. يحيط به حلقة واحدة مثالية من شظايا الحديد الأسود، مثبتة في مدار لا يتزعزع بفعل الإرادة المطلقة، مما يرمز إلى الانضباط الذي يحتوي على الفوضى الكونية.",
    "architectural-blueprints": "الهياكل ضخمة وذات جدران سميكة، وغالبًا ما تكون مبنية جزئيًا تحت الأرض لاحتواء الضغط. الأشكال وحشية ووظيفية: أفران، غرف احتواء، قاعات تأمل. الأقواس نادرة؛ والبناء بنظام الأعمدة والعوارض مع عوارض حديدية ضخمة هو الشائع، مما يؤكد على الوزن والاستقرار.",
    "battle-arenas": "ساحات المعارك في بيرين ليست حقولًا مفتوحة، بل هي شبكات من الأخاديد الضيقة والكهوف البركانية. تجبر هذه التضاريس المتقاتلين على مواجهات قريبة، حيث لا تكون القوة الغاشمة هي مفتاح النصر، بل الانضباط الدقيق والقدرة على استخدام البيئة الخطرة لصالحهم.",
    "portal-threshold-atlas": "تظهر بوابات بيرين كتموجات حرارية في الهواء، مثل تلك التي تُرى فوق الأسفلت الساخن. لا يمكن عبورها إلا من خلال تهدئة التنفس ومطابقة إيقاعه مع تردد البوابة. أي اضطراب عاطفي يجعل البوابة غير مستقرة وخطيرة للغاية.",
    "portal-mechanisms": "آليات البوابات ليست ميكانيكية، بل بيولوجية-نفسية. 'مفتاح التنفس' هو القدرة على إبطاء معدل ضربات القلب والتنفس إلى حالة شبه تأملية. 'مرساة الإرادة' هي تركيز ذهني يثبت البوابة. 'مقياس الحرارة العاطفي' هو إدراك داخلي لتقلبات البوابة. 'ختم السكون' هو لحظة الصمت الداخلي المطلق التي تسمح بالعبور الآمن.",
    "route-maps": "لا تُرسَم الخرائط في بيرين بالحبر، بل تُنقش كخطوط حرارية على ألواح من البازلت. تظهر الطرق الأكثر أمانًا كخطوط باردة، بينما تتوهج المناطق الخطرة بحرارة خافتة. لا يمكن قراءة هذه الخرائط إلا باللمس، مما يتطلب تركيزًا وانضباطًا لفهمها.",
    "realm-logo": "شعار بيرين هو لهب منمق محمول داخل مجمرة من الحديد الأسود، ويرمز إلى الفلسفة الأساسية للقوة المكتومة. يمثل الحديد الانضباط الذي لا يتزعزع، بينما يدل اللهب على الغضب الداخلي الهائل الذي يجب إتقانه. إنه ليس رمزًا للعدوان، بل للسيطرة الكاملة والخطيرة.",
    "glyph-patterns": "أنماط بيرين مستوحاة من الهياكل البلورية للجاج البركاني والأنماط الإيقاعية الدقيقة للتنفس المتحكم فيه. الرموز حادة وزاوية، وغالبًا ما تشبه الجمر أو شظايا السبج. تُستخدم لنقش قوانين الانضباط على جدران المعابد وعلامات الحدادة على الأسلحة.",
    "color-materials": `{
  "title": "Pyrren — COLOR & MATERIAL PALETTE",
  "compositional_metaphor": "A pressure cooker: immense, volatile energy contained within rigid, unyielding structures.",
  "subject": "A concept art board presenting the definitive color and material palette for the world of Pyrren. The board is divided into two sections: Colors and Materials.",
  "layout_and_labels": {
    "headline": "Pyrren: Palette & Materials",
    "slot_layout": "2x4 grid. Top row for Primary Colors (4 swatches). Bottom row for Primary Materials (4 swatches).",
    "nameplate_system": "Clean, sans-serif labels in all-caps beneath each swatch."
  },
  "roster": [
    {
      "nameplate": "#0B0B0D - Polished Obsidian",
      "motif": "The color of disciplined control and the vast, reflective plains."
    },
    {
      "nameplate": "#E7E2D8 - Ashfall White",
      "motif": "The color of fine volcanic ash and the sterile purity of forbearance."
    },
    {
      "nameplate": "#C54A2A - Contained Inferno",
      "motif": "The primary accent. The glowing heart of rage, seen only through cracks in black iron armor."
    },
    {
      "nameplate": "#E6C658 - Just Warmth",
      "motif": "The virtuous secondary accent. The color of controlled fire, providing light and warmth, not destruction."
    },
    {
      "nameplate": "Black Iron",
      "materials": "Heavy, matte, and unadorned black iron, often showing signs of immense internal pressure and heat stress.",
      "motif": "Represents the unyielding discipline required to contain inner turmoil."
    },
    {
      "nameplate": "Volcanic Glass (Obsidian)",
      "materials": "Sharp, reflective, brittle black glass. Its surface reflects not just images, but the emotional state of the observer.",
      "motif": "Represents the sharp, cutting nature of uncontrolled rage and the reflective self-examination required by discipline."
    },
    {
      "nameplate": "Cooled Basalt",
      "materials": "Porous, grey volcanic rock, often formed into hexagonal columns. It is strong but can fracture under extreme stress.",
      "motif": "Represents the foundational structure of Pyrreni society, built upon the cooled aftermath of past outbursts."
    },
    {
      "nameplate": "Chilled Brass",
      "materials": "Dull, heavy brass used for tools of control and meditative instruments. It is always cool to the touch.",
      "motif": "Represents the tools of discipline and the calming influence of ritual and control."
    }
  ],
  "style": "Mythic Metaphorical Anime + Metaphysical Anime Realism — mature, epic, and philosophical (strictly non-childish, non-kawaii, non-cutesy). Clean anime linework with variable 2–4 px inked outlines; disciplined cel-shading with subtle painterly secondary gradients; heroic rim-light and gentle bounce; high local contrast with restrained chroma. Hard avoid: photoreal look, 3D/game-engine shading, cinematic DOF/bokeh/lens flare, western muddy medieval grit, film grain, chibi/cute tropes, or any juvenile aesthetics.",
  "export": {
    "canvas": "5000x3500",
    "file_naming": "Pyrren_Color_Materials.png"
  }
}`,
    "artifacts": "القطع الأثرية في بيرين هي أدوات للانضباط والتأمل. 'خرز التنفس' الذي يتوهج بلطف لمراقبة هدوء حامله. 'مغرفة الإرواء' الطقسية التي يمكنها تهدئة نوبة غضب. 'بلاط السكون' المصنوع من السيراميك الذي يظل باردًا دائمًا كنقطة تركيز للتأمل."
  },
  "Somnis": {
    "full-world-pack": "شعار سومنيس هو كتاب مفتوح تذوب صفحاته في غبار وعث. إنه يمثل عملية النسيان النشطة والمنسقة. الكتاب هو المعرفة، لكن تحلله إلى غبار هو الغاية النهائية للأرشيف: التنقيح الهادئ للذاكرة إلى عدم وجود كامل وأبدي.",
    "prophecies-legends": "أسطورة 'الكلمة الأخيرة' هي الأكثر انتشارًا في سومنيس. تقول الأسطورة أنه في نهاية الزمان، سيبقى كتاب واحد فقط، يحتوي على الكلمة التي، عند نسيانها، ستؤدي إلى تفكك الواقع بأكمله إلى صمت أبدي. يعمل أمناء الأرشيف بلا كلل لتحديد هذا الكتاب وحمايته من النسيان المبكر.",
    "rituals-laws": "الطقس الأساسي هو 'التنقيح العظيم'، حيث تُنسى قصة رسميًا. يتضمن ذلك كاتبًا ماصًا يمتص الحبر، وسرافًا منقحًا يفرغ الصفحة، وأوبليفور نفسه يستنشق غبار الذاكرة. القانون الوحيد هو أنه لا يجوز إنشاء معرفة جديدة داخل جدران الأرشيف.",
    "failure-states-codex": "يُطلق على مخطوطة الفشل اسم 'فهرس الأصداء'. إنه يوثق حالات 'الذكريات الشبحية'، حيث تقاوم قصة تم محوها النسيان وتتجلى كصدى خطير ومشوه، مما يتسبب في حدوث تناقضات في الواقع. مطاردة هذه الأصداء وإخمادها هي المهمة الأكثر خطورة لأمناء الأرشيف.",
    "economy-infographic": "اقتصاد سومنيس لا يعتمد على العملة، بل على 'وزن الذاكرة'. يتم تبادل المعلومات والخدمات مقابل ذكريات شخصية. الإشارات غير اللفظية، مثل إغماض العينين لفترة طويلة (عرض ذاكرة عميقة) أو لمس الصدغ (عرض فكرة عابرة)، هي جزء لا يتجزأ من كل معاملة.",
    "world-location-generator": "مكتبة لا نهاية لها تحت سماء من الضوء الباهت والمنتشر. تمتد الرفوف المنحوتة من الحجر الأبيض العظمي إلى ما لا نهاية ضبابية، وتحمل عددًا لا يحصى من الكتب المغلفة بالجلد الرمادي المترب. الهواء ساكن ورائحته ورق جاف وحبر باهت والزمن نفسه. لا توجد أصوات باستثناء حفيف الصفحات الناعم واستقرار الغبار اللطيف.",
    "celestial-sigil": "سومنيس ليس كوكبًا صلبًا، بل عملاق غازي حزين من الغبار المخطوطي والضباب الحبري. طبقاته الخارجية تتلاشى باستمرار في الفضاء، وتدور حوله حلقات رقيقة من المخطوطات والرق المتفتتة. في قلبه، يومض ضوء خافت ووحيد، مثل مصباح على وشك الانطفاء.",
    "architectural-blueprints": "العمارة هي امتداد لأرفف الكتب نفسها. الممرات عبارة عن فجوات بين الأكوام الشاهقة، والأسقف هي ظهور الكتب الضخمة. الهياكل الوحيدة المتميزة هي 'غرف القراءة' الصامتة، وهي عبارة عن تجاويف منحوتة في أكوام من الورق المتحجر.",
    "battle-arenas": "لا يوجد قتال جسدي في سومنيس. المعارك هي 'حروب تنقيح' تدور في ساحات مفاهيمية. يستخدم المتقاتلون قوتهم لإجبار بعضهم البعض على النسيان، والفائز هو من يبقى متمسكًا بذاكرته وهويته.",
    "portal-threshold-atlas": "تظهر البوابات في سومنيس كصفحات فارغة تمامًا في كتب عشوائية. النظر إلى الصفحة هو الشعور بجاذبية لطيفة، وإذا لم يقاوم المرء، يتم سحبه بهدوء عبر الورق إلى عالم آخر، تاركًا وراءه قصة منسية.",
    "portal-mechanisms": "آليات البوابات هي مفاهيمية: 'مفتاح الفراغ' هو القدرة على إفراغ العقل تمامًا من الفكر. 'مرساة النية' هي التمسك بذاكرة واحدة وواضحة للوجهة. 'مقياس الصدى' هو الشعور بـ 'صحة' الصفحة الفارغة. 'ختم الصمت' هو الفعل النهائي لقلب الصفحة، وختم النسيان على نقطة الدخول.",
    "route-maps": "الخرائط في سومنيس ليست جغرافية، بل هي فهارس مفاهيمية. للتنقل، يتبع المرء 'سلسلة استشهادات' من كتاب إلى آخر، كل منها يحتوي على إشارة خفية إلى التالي. الضياع يعني أن تصبح مرجعًا غير موجود في الفهرس، وتتلاشى ببطء.",
    "realm-logo": "شعار سومنيس هو كتاب مفتوح تذوب صفحاته في غبار وعث. إنه يمثل عملية النسيان النشطة والمنسقة. الكتاب هو المعرفة، لكن تحلله إلى غبار هو الغاية النهائية للأرشيف: التنقيح الهادئ للذاكرة إلى عدم وجود كامل وأبدي.",
    "glyph-patterns": "الرموز والأنماط مستوحاة من علامات الترقيم المحذوفة، وحواشي الكتب الملطخة، وأشكال غبار الكتب. الأنماط دقيقة ومعقدة، وغالبًا ما تشبه بصمات الأصابع أو الأوردة في ورقة جافة، وترمز إلى التفاصيل المنسية.",
    "color-materials": `{
  "title": "Somnis — COLOR & MATERIAL PALETTE",
  "compositional_metaphor": "A forgotten photograph: details fading at the edges, a central image holding on against the decay of time.",
  "subject": "A concept art board presenting the definitive color and material palette for the world of Somnis. The board is divided into two sections: Colors and Materials.",
  "layout_and_labels": {
    "headline": "Somnis: Palette & Materials",
    "slot_layout": "2x4 grid. Top row for Primary Colors (4 swatches). Bottom row for Primary Materials (4 swatches).",
    "nameplate_system": "Elegant, serif labels in a faded, ink-like font beneath each swatch."
  },
  "roster": [
    {
      "nameplate": "#111116 - Inkwell Black",
      "motif": "The color of forgotten ink, the void of erased memories, and the perpetual twilight of the archive."
    },
    {
      "nameplate": "#E9E2D1 - Vellum White",
      "motif": "The color of aged, brittle paper and the bone-white stone of the archive's shelves. The canvas of stories waiting to be forgotten."
    },
    {
      "nameplate": "#D4B65A - Faded Gilt",
      "motif": "The primary accent. The tarnished gold leaf on the spine of a forgotten tome, a hint of past importance now decaying."
    },
    {
      "nameplate": "#B38B5A - Memory-Dust Brown",
      "motif": "The color of dust motes in a sliver of light, the residue of countless erased narratives."
    },
    {
      "nameplate": "Aged Parchment",
      "materials": "Dry, brittle, and fragile paper, often showing water stains and foxing. Its texture is delicate and whispers of decay.",
      "motif": "Represents the fragility of memory and the physical vessel of forgotten lore."
    },
    {
      "nameplate": "Bone-White Stone",
      "materials": "A smooth, cold, non-porous stone that forms the colossal shelves of the archive. It is unnaturally silent, absorbing all sound.",
      "motif": "Represents the sterile, permanent structure of oblivion, the framework that holds the fading stories."
    },
    {
      "nameplate": "Tarnished Brass",
      "materials": "Dull, oxidized brass used for library lamps, astrolabes, and locking mechanisms. It is cool and carries the scent of old metal and dust.",
      "motif": "Represents knowledge that has become an artifact rather than a living tool, its utility fading over time."
    },
    {
      "nameplate": "Congealed Ink",
      "materials": "Thick, semi-solid ink, sometimes forming crystalline structures. It is the physical manifestation of a memory that has been redacted but not fully erased.",
      "motif": "Represents the stubbornness of powerful memories and the difficulty of achieving true, perfect oblivion."
    }
  ],
  "style": "Mythic Metaphorical Anime + Metaphysical Anime Realism — mature, epic, and philosophical (strictly non-childish, non-kawaii, non-cutesy). Clean anime linework with variable 2–4 px inked outlines; disciplined cel-shading with subtle painterly secondary gradients; heroic rim-light and gentle bounce; high local contrast with restrained chroma. Hard avoid: photoreal look, 3D/game-engine shading, cinematic DOF/bokeh/lens flare, western muddy medieval grit, film grain, chibi/cute tropes, or any juvenile aesthetics.",
  "export": {
    "canvas": "5000x3500",
    "file_naming": "Somnis_Color_Materials.png"
  }
}`,
    "artifacts": "التحف في سومنيس هي أدوات للذاكرة والنسيان. 'مقص التنقيح' الذي يقطع الكلمات من الواقع. 'فانوس الذاكرة' الذي يكشف مؤقتًا النص المحذوف. 'مسبحة الغبار' التي تهمس ببدايات القصص المنسية عند عد حباتها."
  },
  "Vaelith": {
    "full-world-pack": "شعار فيليث هو بلورة مثالية ذات ثمانية أوجه، تعكس وتكسر الضوء في طيف لا نهاية له ولكن منظم. إنه يمثل الحقيقة المطلقة كقوة متعددة الأوجه ولكنها في النهاية متماسكة. كل وجه هو جانب من جوانب القانون، وكل شعاع منكسر هو حكم.",
    "prophecies-legends": "أسطورة 'الظل الوحيد' تحكي عن وقت سيظهر فيه كائن نقي لدرجة أنه لا يلقي بظلال، مما يتحدى قوانين الضوء ذاتها. البعض يفسر هذا على أنه وصول الكمال النهائي، بينما يخشى آخرون أنه يمثل كذبة مطلقة قادرة على تحطيم واقعهم.",
    "rituals-laws": "الطقس الأكثر أهمية هو 'المحاكمة بالانكسار'، حيث يتم وضع المتهمين في مناشير بلورية للكشف عن حقيقتهم. القانون الأساسي هو 'مبدأ الانعكاس': كل فعل ينعكس على فاعله بنفس القوة والنوايا تمامًا.",
    "failure-states-codex": "يُطلق على مخطوطة الفشل اسم 'معرض التحطيم'. إنه يسجل تاريخ 'الانشقاق العظيم'، حيث أدت كذبة قوية إلى تحطيم مرآة أساسية، مما خلق منطقة من الانعكاسات المتناقضة والجنون الذي لا يزال يمثل تهديدًا للعالم.",
    "economy-infographic": "اقتصاد فيليث لا يستخدم العملة، بل 'الثقة'. يتم تسهيل التجارة من خلال 'عملات الشمس'، وهي عملات معدنية تعكس بصدق وجه آخر شخص نزيه لمسها. الإشارات غير اللفظية، مثل النظر المباشر في العين (علامة على الصدق) أو تجنب الانعكاس (علامة على الخداع)، هي أمور حيوية.",
    "world-location-generator": "عالم من البلورات الشاهقة والسهول المصقولة من الكوارتز. كل سطح هو مرآة، والهندسة حادة ونظيفة. لا توجد ألوان تقريبًا، فقط البياض المبهر للضوء النقي، والظلال الحادة التي يلقيها، والطيف اللامع المنكسر عبر الأبراج البلورية. إنه مكان ذو جمال صارخ لا يرحم.",
    "celestial-sigil": "يظهر فيليث كجوهرة مصقولة تمامًا في الفضاء، ربما ماسة ذات أوجه، تدور ببطء وتعكس ضوء النجوم في أنماط هندسية مبهرة. تحيط به هالة رقيقة من الضوء المنكسر، قوس قزح كوني يمثل هالة قانونه المطلق.",
    "architectural-blueprints": "العمارة هي فن البصريات. تم تصميم المباني لتوجيه الضوء وتركيزه. العدسات والمرايا والمناشير الضخمة ليست للزينة، بل هي مكونات وظيفية في البنية التحتية للمدينة، حيث توجه الضوء للطاقة والاتصالات والحكم.",
    "battle-arenas": "المعارك تدور في 'متاهات الانكسار'، وهي ساحات من المرايا المتحركة والعدسات التي تشوه الإدراك. النصر يعتمد على فهم مسار الضوء الحقيقي، وليس على القوة الغاشمة. الخداع البصري هو السلاح الأساسي.",
    "portal-threshold-atlas": "تظهر البوابات كعيوب بصرية، مثل السراب أو الانحناء الغريب للضوء. لتفعيلها، يجب على المرء أن يجد الزاوية الدقيقة التي يصبح فيها الانعكاس حقيقة، مما يسمح له بالمرور عبر السطح العاكس.",
    "portal-mechanisms": "الآليات بصرية ومنطقية. 'محاذاة المنظور' هي العثور على الموضع المادي الصحيح. 'تركيز النية' هو شكل من أشكال التأمل الذي يطابق الأفكار مع مبادئ العالم. 'مفتاح الطيف' هو القدرة على إدراك ترددات الضوء غير المرئية. 'العبور العاكس' هو فعل المرور عبر الانعكاس.",
    "route-maps": "الخرائط في فيليث هي مخططات بصرية. إنها تظهر مسارات الضوء عبر تضاريس العالم. للتنقل، يتبع المرء مسارات الضوء، ويتجنب الظلال والمناطق ذات الانكسار الفوضوي.",
    "realm-logo": "شعار فيليث هو بلورة مثالية ذات ثمانية أوجه، تعكس وتكسر الضوء في طيف لا نهاية له ولكن منظم. إنه يمثل الحقيقة المطلقة كقوة متعددة الأوجه ولكنها في النهاية متماسكة. كل وجه هو جانب من جوانب القانون، وكل شعاع منكسر هو حكم.",
    "glyph-patterns": "الرموز هي تمثيلات مجردة للهندسة البلورية ومسارات الضوء. إنها زاوية وحادة، وغالبًا ما تكون متناظرة. تُستخدم هذه الرموز لنقش القوانين على المسلات وتحديد نقاط التركيز البصري.",
    "color-materials": "اللوحة هي في الأساس غياب اللون: الأبيض، الشفاف، والفضي العاكس. الألوان تظهر فقط كانكسارات طيفية. المواد هي البلور، والكوارتز، والزجاج، والذهب المصقول، والفضة.",
    "artifacts": "القطع الأثرية هي أدوات للوضوح والحقيقة. 'مطرقة المنشور' التي تصدر موجة من الضوء تكشف الأكاذيب. 'ميزان الذهب' الذي لا يزن الكتلة بل يزن صدق العبارة. 'عدسة القسم' التي تظهر الالتزامات غير المرئية كخيوط من الضوء."
  },
  "Lureth": {
    "full-world-pack": "شعار لوريث هو قناع مزخرف معلق من ميزان غير متوازن. يمثل القناع الإغراء والأسرار الكامنة في كل صفقة، بينما يرمز الميزان إلى المفاوضات الدقيقة والمحفوفة بالمخاطر بشأن الرغبة والتكلفة. إنه رمز للوعد والمخاطر.",
    "prophecies-legends": "أسطورة 'الصفقة الأخيرة' هي حكاية تحذيرية عن عقد سيقدم رغبة لا يمكن تصورها - القدرة على إعادة تشكيل الواقع - ولكن بتكلفة نهائية: فقدان القدرة على الرغبة مرة أخرى، والوجود في حالة من الرضا الفارغ الأبدي.",
    "rituals-laws": "الطقس المركزي هو 'نسج العقد'، حيث يتم تحويل الاتفاقات إلى منسوجات حريرية ملزمة من قبل كتبة الشرائط. القانون الأسمى هو 'قانون الدفع': لكل رغبة ثمن، ويجب دفع هذا الثمن، سواء بالعملة أو بالذاكرة أو بالخدمة.",
    "failure-states-codex": "يُعرف سجل الإخفاقات باسم 'برج العهود المنكوثة'. إنه يروي قصص أولئك الذين حاولوا الغش في صفقاتهم وتحولوا إلى تماثيل من الندم المتبلور، وهي بمثابة تذكير دائم ولامع بأن كل دين يتم تحصيله في النهاية.",
    "economy-infographic": "اقتصاد لوريث هو شبكة معقدة من المقايضة والمساومة، حيث يمكن أن تكون العملة أي شيء من الذكريات إلى الخدمات إلى الأسرار. الإشارات غير اللفظية، مثل إيماءة مقنعة، أو وميض فانوس، أو إطلاق رائحة معينة، هي جزء لا يتجزأ من فن التفاوض.",
    "world-location-generator": "بازار أبدي تحت شفق معطر. العمارة عبارة عن مزيج من الخيام الحريرية الفخمة، والأبراج الملتوية من النحاس المطروق، والممرات المتاهية المضاءة بفوانيس غريبة. الهواء كثيف برائحة التوابل والبخور والعطور التي لا تعد ولا تحصى، كل منها يحمل وعدًا أو تحذيرًا.",
    "celestial-sigil": "من الفضاء، يبدو لوريث ككرة مخملية داكنة ملفوفة في سديم متلألئ من الضوء الذهبي والأرجواني، مثل جوهرة في صندوق تاجر. تدور حوله حلقات رقيقة من الغبار اللامع، بقايا الصفقات الكونية التي تمت منذ دهور.",
    "architectural-blueprints": "الهياكل مؤقتة وقابلة للتكيف، مثل أكشاك السوق. تُستخدم الأقمشة الفاخرة والشبكات المعقدة والمنحوتات العطرية لإنشاء مساحات مغرية وخاصة. لا يوجد شيء مبني ليدوم، فكل شيء قابل للتفاوض وإعادة التشكيل.",
    "battle-arenas": "النزاعات لا تحل بالقتال، بل بـ 'مزادات النفوذ'. تدور هذه المواجهات في غرف مساومة مزخرفة، حيث يستخدم المتنافسون كل ما لديهم من دهاء وثروة ونفوذ للتغلب على خصومهم في حرب مزايدة نفسية.",
    "portal-threshold-atlas": "تظهر البوابات كأبواب غير مميزة أو ستائر مخملية في أركان منسية من البازار. للانفتاح، يجب على المرء أن يقدم عرضًا - همسًا لرغبة سرية، أو ترك عملة معدنية لامعة. إذا تم قبول العرض، تفتح البوابة للحظات.",
    "portal-mechanisms": "الآليات هي معاملات. 'مفتاح الرغبة' هو التعبير عن رغبة حقيقية. 'مرساة العقد' هي الموافقة على تكلفة غير معروفة للعبور. 'مقياس الإغراء' هو مقاومة العروض الزائفة التي تحرس البوابة. 'ختم الصفقة' هو فعل المرور، الذي يختم الاتفاق.",
    "route-maps": "لا توجد خرائط ثابتة في لوريث، فالبازار يتغير باستمرار. بدلاً من ذلك، يستخدم المسافرون 'بوصلات الرائحة' التي تشير إلى اتجاه رائحة معينة، أو يتبعون 'خيوط الهمس'، وهي شائعات تقودهم عبر الممرات المتغيرة.",
    "realm-logo": "شعار لوريث هو قناع مزخرف معلق من ميزان غير متوازن. يمثل القناع الإغراء والأسرار الكامنة في كل صفقة، بينما يرمز الميزان إلى المفاوضات الدقيقة والمحفوفة بالمخاطر بشأن الرغبة والتكلفة. إنه رمز للوعد والمخاطر.",
    "glyph-patterns": "الرموز مستوحاة من العملات الغريبة، والتوقيعات المعقدة، وأنماط نسج الحرير. إنها متدفقة ومزخرفة، وغالبًا ما تحتوي على حلزونات وعقد، وترمز إلى الطبيعة الملزمة والمعقدة للعقود.",
    "color-materials": "اللوحة غنية ومظلمة: الأرجواني الداكن، والذهبي، والأخضر الزمردي، والأحمر الياقوتي. المواد فاخرة: المخمل، والحرير، والنحاس المصقول، والعنبر، والأخشاب الداكنة المعطرة.",
    "artifacts": "القطع الأثرية هي أدوات للتجارة والتفاوض. 'قناع السعر' الذي يكشف التكلفة الحقيقية لرغبة شخص ما. 'ميزان الأوزان' الذي يوازن قيمة المفاهيم المجردة. 'جرس الهمس' الذي يلتقط الأسرار من الهواء."
  },
  "Choros": {
    "full-world-pack": "شعار كوروس هو سلسلة من الدوائر متحدة المركز، تمثل الفرد الممتص بالكامل داخل الجماعة الأكبر. إنه يمثل الوحدة المطلقة، والتناغم المثالي، وغياب الفردية. لا توجد بداية أو نهاية، فقط الإيقاع الأبدي للمسيرة.",
    "prophecies-legends": "الأسطورة الوحيدة المسموح بها هي 'نبوءة الصمت الأخير'، والتي تتنبأ بيوم ستتوقف فيه المسيرة أخيرًا، ليس بسبب الفوضى، بل لأن الوحدة ستكون كاملة لدرجة أن الحركة لن تكون ضرورية بعد الآن. سيصبح الكون بأكمله كائنًا واحدًا ثابتًا ومتناغمًا.",
    "rituals-laws": "الطقس الوحيد هو 'المسيرة الكبرى' المستمرة. القانون الوحيد هو 'قانون الإيقاع': يجب أن يتوافق كل فكر وكل فعل مع النبض الأساسي للعالم. أي شيء آخر هو نشاز، ويتم تصحيحه على الفور.",
    "failure-states-codex": "لا توجد مخطوطة للفشل، لأن مفهوم الفشل الفردي غير موجود. يتم التعامل مع المنشقين ليس كأعداء، بل كـ 'نغمات خاطئة' يتم إعادة ضبطها وامتصاصها مرة أخرى في الجوقة. تاريخهم ببساطة يتوقف عن الوجود.",
    "economy-infographic": "لا يوجد اقتصاد في كوروس. يتم توزيع الموارد بالتساوي وبشكل منهجي حسب الحاجة التي تحددها الجماعة. لا توجد تجارة أو ملكية شخصية. الإشارات غير اللفظية تقتصر على الحفاظ على التشكيل والإيقاع، وتعتبر أي إيماءات فردية أخرى انحرافًا.",
    "world-location-generator": "سهل رمادي لا نهاية له تحت سماء رمادية لا معالم لها. الأرض مسطحة تمامًا ومقسمة بشبكة باهتة. الهياكل الوحيدة هي 'أبراج المترونوم' التي تنبض بإيقاع صامت. لا يوجد شيء فريد، لا شيء يكسر الرتابة. إنه منظر طبيعي للوظيفة المطلقة.",
    "celestial-sigil": "من بعيد، كوروس هو كرة رمادية ناعمة ومثالية، خالية من أي سمات سطحية. لا تدور، بل تنبض ببطء بضوء رمادي خافت، وهو النبض المرئي لإيقاعها الداخلي. إنه النظام المثالي في شكل كوكبي.",
    "architectural-blueprints": "الهياكل بسيطة ومتطابقة وهندسية بحتة: مكعبات، أهرامات، مسلات. تم تصميم كل شيء لتسهيل حركة المسيرة وتعزيز الشعور بالوحدة. لا توجد زخرفة، لا يوجد فن، فقط وظيفة.",
    "battle-arenas": "تحدث المعارك في 'ملاعب التقارب'، وهي مدرجات ضخمة حيث لا يكون الهدف هو تدمير العدو، بل استيعابه. يحيط جيش كوروس بخصومه ويجبرهم ببطء على التوافق مع إيقاعهم حتى ينضموا إلى المسيرة.",
    "portal-threshold-atlas": "تظهر البوابات كاضطرابات مؤقتة في نمط المسيرة. عندما تتعثر الجماعة بأكملها للحظة، تفتح فجوة في الواقع. العبور يتطلب الانضمام إلى المسيرة والمشي عبر الفجوة قبل أن يصحح الإيقاع نفسه.",
    "portal-mechanisms": "الآليات جماعية. 'مفتاح التزامن' هو التوافق التام مع إيقاع المسيرة. 'مرساة الامتثال' هي التخلي عن الإرادة الفردية. 'مقياس التناغم' هو الشعور باللحظة الدقيقة التي تفتح فيها البوابة. 'ختم الوحدة' هو فعل العبور كجزء من الجماعة.",
    "route-maps": "لا توجد خرائط. هناك مسار واحد فقط: المسار الذي تسلكه المسيرة الكبرى. الانحراف عن المسار مستحيل وغير وارد.",
    "realm-logo": "شعار كوروس هو سلسلة من الدوائر متحدة المركز، تمثل الفرد الممتص بالكامل داخل الجماعة الأكبر. إنه رمز للوحدة المطلقة، والتناغم المثالي، وغياب الفردية. لا توجد بداية أو نهاية، فقط الإيقاع الأبدي للمسيرة.",
    "glyph-patterns": "الرموز الوحيدة هي الخطوط المستقيمة والدوائر المثالية. الأنماط هي تكرارات لا نهاية لها لهذه الأشكال، مما يخلق شبكات وفسيفساء تعكس النظام الصارم للعالم. لا يوجد شيء غير متماثل أو عضوي.",
    "color-materials": "اللوحة أحادية اللون: درجات لا نهاية لها من الرمادي. المواد ناعمة وموحدة: الخرسانة المصقولة، والمعدن غير اللامع، والحجر الأملس. لا يوجد نسيج، لا يوجد عيب.",
    "artifacts": "القطع الأثرية هي أدوات للتوحيد. 'جرس الحكم' الذي لا يرن إلا عندما يكون هناك إجماع تام. 'مسبحة السلسلة' التي تساعد على التأمل في الترابط. 'عملة الموكب' التي لها نفس الوجه على كلا الجانبين."
  },
  "Draven": {
    "full-world-pack": "شعار درافين هو تاج مكسور يلتف حوله حبل مربوط بعقدة معقدة. يمثل التاج السلطة المتخلى عنها والواجب المهجور، بينما يرمز الحبل إلى العبء الدائم والمسؤولية التي لا يمكن الهروب منها. إنه رمز للشرف في التحمل.",
    "prophecies-legends": "أسطورة 'التحرير الأخير' تتحدث عن فرد سيتحمل طواعية كل أعباء العالم، وبالتالي يحرر الجميع من أقسامهم. البعض يرى هذا على أنه الخلاص النهائي، بينما يجادل آخرون بأنه سيسرق من الناس هدفهم ويتركهم فارغين.",
    "rituals-laws": "الطقس الرئيسي هو 'طقس تحمل العبء'، حيث يقبل الأفراد الجدد طواعية مسؤولية لم يف بها شخص آخر. القانون الأساسي هو 'قانون الاستمرارية': لا يمكن التخلي عن عبء، بل يمكن فقط نقله إلى شخص آخر عن طيب خاطر.",
    "failure-states-codex": "يُعرف سجل الفشل باسم 'محفوظات التنازل'. إنه يسجل قصص أولئك الذين انهاروا تحت وطأة أعبائهم، وأصبحوا أشباحًا من الغبار تهمس بتحذيرات لأولئك الذين ما زالوا يمشون.",
    "economy-infographic": "الاقتصاد يعتمد على 'الديون الشرفية'. يتم تبادل الخدمات والسلع بناءً على الالتزامات والوعود. الإشارة غير اللفظية الأكثر شيوعًا هي وضع حجر صغير على كتف شخص ما، وهو عرض صامت لتحمل جزء من عبئه مقابل شيء ما.",
    "world-location-generator": "أرض ذات غسق دائم تحت سماء رمادية مثقلة بالغيوم. التضاريس قاحلة وصخرية، والمسارات تآكلت بفعل أقدام أجيال من حاملي الأعباء. أشجار متحجرة ومنحنية، تبدو وكأنها تجمدت في منتصف الانهيار. الصمت ثقيل، يقطعه فقط صوت الرياح التي تشبه الأنين.",
    "celestial-sigil": "درافين هو كوكب صخري كثيف ذو جاذبية عالية، محاط بحلقة سميكة من الغبار والحطام - بقايا العوالم التي انهارت تحت وطأة مسؤولياتها الخاصة. إنه يدور ببطء، وكأنه يتردد في مواجهة يوم جديد.",
    "architectural-blueprints": "العمارة مبنية لتحمل الوزن الهائل. الهياكل منخفضة وواسعة وذات جدران سميكة من الحجر الخام. الدعامات والأقواس الضخمة هي السمات السائدة. لا يوجد شيء دقيق أو مزخرف، فقط قوة التحمل الخام.",
    "battle-arenas": "النزاعات لا تحل بالقتال، بل بـ 'محاكمات التحمل'. يتنافس الخصوم لمعرفة من يمكنه تحمل عبء رمزي أثقل لفترة أطول. النصر ليس مسألة قوة، بل مسألة ثبات لا يتزعزع.",
    "portal-threshold-atlas": "تظهر البوابات كأقواس حجرية قديمة ومهدمة تبدو وكأنها لا تؤدي إلى أي مكان. لتفعيلها، يجب على المرء أن يحمل عبئًا ماديًا أو روحيًا عبرها، وفي تلك اللحظة، تتحول الفتحة إلى بوابة متلألئة.",
    "portal-mechanisms": "الآليات تتعلق بالتحمل. 'مفتاح العبء' هو قبول مسؤولية جديدة. 'مرساة القسم' هي تجديد التزام قديم. 'مقياس الإرادة' هو القدرة على اتخاذ خطوة أخرى تحت ضغط ساحق. 'ختم المثابرة' هو فعل العبور، الذي يثبت قدرة الشخص على التحمل.",
    "route-maps": "الخرائط منقوشة على ألواح حجرية ثقيلة. إنها لا تظهر فقط المسارات، بل تصف أيضًا 'وزن' كل طريق - المخاطر الروحية والمادية التي ينطوي عليها. السفر يتطلب اختيار العبء الذي يرغب المرء في حمله.",
    "realm-logo": "شعار درافين هو تاج مكسور يلتف حوله حبل مربوط بعقدة معقدة. يمثل التاج السلطة المتخلى عنها والواجب المهجور، بينما يرمز الحبل إلى العبء الدائم والمسؤولية التي لا يمكن الهروب منها. إنه رمز للشرف في التحمل.",
    "glyph-patterns": "الرموز مستوحاة من العقد المعقدة، والسلاسل، وأنماط الإجهاد في الحجر الحامل للوزن. إنها سميكة وقوية وزاوية، وترمز إلى ثقل الواجب والمسؤولية.",
    "color-materials": "اللوحة ترابية وصامتة: درجات البني، والرمادي، والأوكر. المواد خام وغير مكتملة: الحجر الخام، والخشب المتحجر، والحديد الصدئ، والحبال الخشنة.",
    "artifacts": "القطع الأثرية هي أدوات للمساعدة في التحمل. 'حجر المرساة' الذي يمنح حامله ثباتًا روحيًا. 'ميزان العبء' الذي يساعد على تقييم مسؤوليات الشخص. 'جرس الإفراج' الذي يخفف العبء للحظات."
  },
  "Malvora": {
    "full-world-pack": "شعار مالفورا هو ترس مسنن أسود يتساقط منه قطرة واحدة من السم الأخضر. يمثل الترس الكفاءة الصناعية التي لا ترحم، بينما يرمز السم إلى الحقد المحسوب الذي يغذيه. إنه رمز للتقدم القاسي.",
    "prophecies-legends": "نبوءة 'الصدأ الهادئ' تتنبأ بيوم سيتوقف فيه المحرك العظيم، ليس بسبب الدمار، بل لأن الكراهية ستستهلك نفسها بالكامل، ولن يتبقى شيء لتغذيته. ستصمت مالفورا، وستتآكل ببطء في سلام سام.",
    "rituals-laws": "الطقس الأكثر أهمية هو 'تغذية المحرك'، حيث يتم تقديم عقود الكراهية والاتفاقات الخبيثة إلى قلب دريفاليس. القانون الأعلى هو 'مبدأ الكفاءة الخبيثة': أي فعل، بغض النظر عن قسوته، يكون مبررًا إذا أدى إلى زيادة الإنتاج أو ميزة استراتيجية.",
    "failure-states-codex": "يُعرف سجل الفشل باسم 'سجل الخبث'. إنه يوثق حالات 'الانهيارات التعاطفية'، حيث أدت لحظة من الرحمة أو الشفقة إلى فشل كارثي في الآلات، مما تسبب في حوادث صناعية مروعة. تُستخدم هذه القصص لإظهار الخطر الكامن في المشاعر غير المنتجة.",
    "economy-infographic": "الاقتصاد هو نظام صناعي بحت. العملة هي 'وحدات الحقد المكرر'. يتم تقييم كل شيء بناءً على إمكاناته لإلحاق الضرر أو خلق ميزة. الإشارات غير اللفظية عدائية ومباشرة: قبضة مشدودة هي عرض للقوة، وابتسامة بطيئة هي تهديد.",
    "world-location-generator": "منظر طبيعي صناعي وكابوسي. السماء مغطاة بدخان أصفر سام من مداخن لا حصر لها. أبراج من الحديد الأسود الملتوي تخترق السحب، متصلة بأنابيب تنبض بسائل سام. أنهار من الحمأة الكيميائية تقطع الأرض الملوثة. الهواء له طعم معدني ومر.",
    "celestial-sigil": "من الفضاء، مالفورا هي كرة من الحديد الصدئ والملطخ بالنفط، تنبعث منها هالة خضراء مريضة. يبدو وكأنه كوكب يموت من مرض صناعي، وهو شهادة كونية على كفاءته السامة.",
    "architectural-blueprints": "العمارة معادية وعدائية. الهياكل مغطاة بالمسامير والأسلاك الشائكة ليس للدفاع، بل كبيان فلسفي. تم تصميم كل شيء ليكون فعالاً، لا يرحم، وغير مريح. لا يوجد اعتبار للجماليات، فقط للوظيفة القاسية.",
    "battle-arenas": "المعارك تدور في 'مناطق الخردة' الصناعية، وهي متاهات من الآلات المكسورة والنفايات السامة. الهدف ليس فقط هزيمة العدو، بل استغلال هزيمته. يتم تفكيك الآلات الحربية المعادية واستخدامها كوقود للمصانع المتنقلة.",
    "portal-threshold-atlas": "تظهر البوابات كتسريبات في الأنابيب الصناعية الضخمة، حيث يتسرب سائل سام متوهج. للعبور، يجب على المرء أن يغمر نفسه طواعية في السائل السام، وأن يثبت أن حقده نقي بما يكفي لتحمل العبور.",
    "portal-mechanisms": "الآليات كيميائية وعدائية. 'مفتاح السم' هو استيعاب جرعة صغيرة من حقد العالم. 'مرساة العقد' هي توقيع اتفاقية خبيثة. 'مقياس الفساد' هو تحمل الطبيعة السامة للبوابة. 'ختم الخبث' هو فعل الخروج من الجانب الآخر، ملوثًا ولكن أقوى.",
    "route-maps": "الخرائط هي مخططات صناعية معقدة لشبكة الأنابيب. لا توجد طرق، فقط ممرات خدمة وممرات صيانة. التنقل يتطلب فهمًا لتدفق الطاقة والنفايات عبر العالم.",
    "realm-logo": "شعار مالفورا هو ترس مسنن أسود يتساقط منه قطرة واحدة من السم الأخضر. يمثل الترس الكفاءة الصناعية التي لا ترحم، بينما يرمز السم إلى الحقد المحسوب الذي يغذيه. إنه رمز للتقدم القاسي.",
    "glyph-patterns": "الرموز مستوحاة من التروس، والمسامير، ومخططات الأنابيب. إنها حادة، وميكانيكية، ووظيفية. تُستخدم لختم العقود، ووضع علامات على الآلات، وتحديد المناطق الخطرة.",
    "color-materials": "اللوحة مريضة وصناعية: الأسود، والصدأ، والأخضر السام، والأصفر الكبريتي. المواد قاسية وباردة: الحديد، والنحاس الملوث، والقطران، والزجاج المكسور.",
    "artifacts": "القطع الأثرية هي أدوات للكفاءة الخبيثة. 'المعاهدة السوداء' التي تلزم الموقعين على الخيانة المتبادلة. 'مقياس المعاهدة' الذي يوازن مستوى خبث طرفين. 'عملة القطران' التي تترك علامة لا تمحى على كل من يستخدمها."
  },
  "Nihyra": {
    "full-world-pack": "شعار نيهيرا هو مربع أبيض مثالي، وفي مركزه فراغ يتلاشى ببطء. يمثل المربع النظام المطلق والهندسة العقيمة، بينما يمثل الفراغ الهدف النهائي: الإزالة الهادئة والمنظمة لكل شيء إلى حالة من العدم النقي.",
    "prophecies-legends": "لا توجد نبوءات، فالنبوءات تعني مستقبلًا غير مؤكد. في نيهيرا، المستقبل هو حقيقة رياضية واحدة: التبسيط الكامل. الأسطورة الوحيدة هي 'صدى البداية'، وهي ذكرى باهتة لوقت كان فيه شيء ما بدلاً من لا شيء، وتُعامل كقصة تحذيرية عن فوضى الخلق.",
    "rituals-laws": "الطقس الوحيد هو 'التبسيط'، وهو عملية مستمرة لمحو التعقيد. القانون الأساسي هو 'قانون الإنتروبيا المعكوسة': يجب أن يتحرك كل شيء نحو حالة من النظام الأعلى والبساطة، وليس الفوضى.",
    "failure-states-codex": "لا يوجد سجل للفشل، بل 'سجل الانحرافات'. إنه يوثق الحالات النادرة التي ينشأ فيها التعقيد بشكل عفوي. لا يُنظر إلى هذه الحالات على أنها إخفاقات، بل كمشكلات رياضية يجب حلها من خلال تطبيق المزيد من مبادئ العدم.",
    "economy-infographic": "لا يوجد اقتصاد، فلا يوجد شيء لتبادله. لا توجد حاجة، لا توجد رغبة. لا توجد إشارات غير لفظية، فالتواصل غير ضروري عندما يكون الهدف النهائي هو الصمت المطلق.",
    "world-location-generator": "سهل لانهائي من البياض المطلق تحت سماء بيضاء مطلقة. لا توجد معالم، لا توجد تضاريس، لا يوجد أفق. إنه فراغ نقي ومنظم. في بعض الأحيان، قد تظهر 'حدائق الأرباع'، وهي هياكل بلورية مثالية تنمو وتتلاشى وفقًا لمبادئ رياضية.",
    "celestial-sigil": "نيهيرا ليست كوكبًا، بل هي ثقب في نسيج الفضاء. من بعيد، تبدو كمنطقة من السواد المطلق لا تعكس أي ضوء. إنها غياب، صمت كوني يمتص بهدوء النجوم المجاورة.",
    "architectural-blueprints": "العمارة هي هندسة مفاهيمية. الهياكل الوحيدة هي 'أنوال العدم' و'قاعات التلاشي'، وهي أماكن يُفكك فيها الواقع ويُعاد ترتيبه إلى أشكال أبسط. إنها ليست مبانٍ بقدر ما هي معادلات رياضية تتخذ شكلاً مؤقتًا.",
    "battle-arenas": "النزاعات هي عمليات حل للمشكلات. تحدث 'المعارك' في 'ساحات المحو'، حيث لا يهاجم جيش نيهيرا، بل يمحو ببساطة وجود العدو من خلال تطبيق المبادئ الأساسية للعدم. لا يوجد عنف، فقط إزالة هادئة.",
    "portal-threshold-atlas": "تظهر البوابات كأخطاء في النمط، لحظات عابرة من عدم الكمال في الفراغ الأبيض. قد تكون ظلًا حيث لا ينبغي أن يكون، أو خطًا ليس مستقيمًا تمامًا. العبور يتطلب إدراك الخطأ وتصحيحه عقليًا، مما يؤدي إلى انهيار الواقع المحلي وفتح ممر.",
    "portal-mechanisms": "الآليات رياضية ومفاهيمية. 'مفتاح المحو' هو القدرة على فهم مفهوم الصفر المطلق. 'مرساة الفراغ' هي التخلي عن كل المرفقات. 'مقياس التناظر' هو إدراك الانحرافات عن الكمال. 'ختم العدم' هو فعل تصحيح الخطأ، وبالتالي العبور.",
    "route-maps": "لا توجد خرائط، فلا توجد وجهات. الحركة في نيهيرا هي رحلة مفاهيمية نحو البساطة، وليست رحلة جغرافية.",
    "realm-logo": "شعار نيهيرا هو مربع أبيض مثالي، وفي مركزه فراغ يتلاشى ببطء. يمثل المربع النظام المطلق والهندسة العقيمة، بينما يمثل الفراغ الهدف النهائي: الإزالة الهادئة والمنظمة لكل شيء إلى حالة من العدم النقي.",
    "glyph-patterns": "الرموز الوحيدة هي الأشكال الهندسية الأساسية: المربع، الدائرة، المثلث. لا توجد زخرفة، لا يوجد تعقيد. الأنماط هي تكرارات لهذه الأشكال، وتُستخدم لتمثيل القوانين الرياضية التي تحكم العالم.",
    "color-materials": "اللوحة هي البياض والأسود والفراغ بينهما. المواد ليست مادية، بل هي مفاهيمية: الضوء النقي، والظلام النقي، والصمت المتصلب، والهندسة المثالية.",
    "artifacts": "القطع الأثرية هي أدوات للتبسيط. 'عملة العدم' التي لها قيمة سالبة. 'مسطرة الأرباع' التي تقيس الانحرافات عن الكمال الهندسي. 'جرس الهدوء' الذي لا يصدر صوتًا بل يمحو الصوت."
  }
};

interface LoreEntry {
    title: string;
    content: string;
}

export const HISTORICAL_EVENTS: Record<string, LoreEntry> = {
    "Pyrren": {
        title: "The Day of Ash and Sorrow",
        content: "Before the Stillness became law, the Pyrreni lived in a state of passionate, chaotic expression. Their greatest champion was a warrior named Kaelen, whose inner fire burned brighter than any other. In a fit of righteous fury defending his city, Kaelen's control shattered. He did not simply explode; he 'Unmade,' becoming a self-consuming inferno of pure wrath. For a day and a night, he was a walking catastrophe, his very presence melting the black iron walls and turning the obsidian plains to bubbling glass. When his fire finally consumed him, all that was left was a crater of weeping ash and a permanent, sorrowful silence. This event became the foundational trauma of Pyrreni society, proving that even the noblest wrath, if untamed, leads only to ruin. From that day, the path of Forbearance was no longer a philosophy, but a necessity for survival."
    },
    // ... placeholders for other worlds
};

export const CULTURAL_PRACTICES: Record<string, LoreEntry> = {
    "Pyrren": {
        title: "The Rite of the Quenched Heart",
        content: "Once every cycle, as the great volcano Mount Volcran begins its slow, rumbling ascent towards eruption, the entire population of Pyrren partakes in the Rite of the Quenched Heart. It is not a festival of celebration, but of solemn, collective duty. For three days, all work ceases. The Pyrreni gather in their city squares and on the obsidian plains, facing the mountain. As one, they begin the deep, rhythmic breathing of the Stillness. It is a silent concert of millions of souls, each breath a focused wave of calm directed at the heart of the mountain. The air grows heavy and still as their collective will dampens the seismic fury beneath the earth. By the third day, the rumbling ceases, the mountain's fiery heart is 'quenched' for another cycle. The Rite is the ultimate expression of their virtue: a testament that true power is not in unleashing fire, but in the shared, quiet strength to command its peace."
    },
    // ... placeholders for other worlds
};

export const CORE_CONCEPTS: Record<string, { title: string; content: string; }> = {
    "Pyrren": {
        title: "النار في الداخل: الانضباط مقابل الفناء",
        content: "الصراع الأساسي في بيرين هو معركة ميتافيزيقية مباشرة ضد 'النفس الأمارة بالسوء' — الروح التي تأمر بالفوضى — والتي تتجلى داخل كل بيريني كجحيم كارثي يلتهم ذاته. المجتمع بأكمله، من عمارته الوحشية إلى طقوسه الصامتة، هو شكل من أشكال التمرين الروحي المصمم لترويض هذه النار الداخلية. فضيلة الحلم ليست إطفاء هذه الجمرة الداخلية، بل تحويل إمكاناتها المدمرة ببراعة إلى مصدر للدفء العادل والنور الهادي. إنها فن تحويل نواة نجم إلى موقد. على النقيض من ذلك، فإن رذيلة الغضب هي الاستسلام لهذه الفوضى الداخلية، وهو فشل في الإرادة يؤدي إلى 'التفكك' — عملية مرعبة يذوب فيها الفرد ليصبح كارثة متنقلة، ويتحول إلى رماد وندبة على الأرض. هذا جهاد يتطلب يقظة مستمرة مع كل نفس، حرب لا تُخاض في ساحة معركة، بل داخل بوتقة الذات."
    },
    "Somnis": {
        title: "ميزان الذكرى: اليقظة مقابل الغفلة",
        content: "الصراع هنا هو ضد الغفلة، وهي الرذيلة الروحية المتمثلة في نسيان الغاية والحقيقة. الأرشيف نفسه هو استعارة للعقل. يعتقد 'المنقحون' أن تهذيب الذكريات المؤلمة يؤدي إلى السلام، وهو شكل من أشكال التجرد الروحي. بينما يرى 'المتذكرون' أن هذا انتحار روحي، لأن اليقظة الحقيقية تتطلب احتضان التاريخ بأكمله، خيره وشره. جهاد النفس هو معركة لتذكر ما يهم حقًا مقابل السلام المغري للنسيان."
    },
    "Vaelith": {
        title: "انعكاس الحقيقة: التواضع مقابل الكِبر",
        content: "فيليث يجعل الباطن ظاهرًا. رذيلة الكِبر هي رؤية نسخة مشوهة ومضخمة من الذات. هذا مستحيل في فيليث، حيث تعكس المرايا الحقيقة الموضوعية. جهاد النفس هنا هو مواءمة الذات الداخلية (الباطن) مع الحقيقة النقية المنعكسة خارجيًا (الظاهر). فضيلة التواضع ليست ضعفًا، بل هي التطابق الكامل بين إدراك الذات والواقع. يجادل 'علماء الظل' بأنه حتى الحقيقة الموضوعية لها ظلال، مما يشير إلى الحاجة إلى فهم أعمق وأكثر دقة."
    },
    "Lureth": {
        title: "بوصلة النية: العفة مقابل الشهوة",
        content: "لوريث هو ساحة معركة الشهوة. كل معاملة هي اختبار للنية. يرى 'اتحاد المذهبين' أن توجيه الرغبة من خلال العقود يوفر النظام. بينما يرى 'غير المقيدين' أن هذا تقييد للروح. جهاد النفس الحقيقي هو تنقية الرغبات، والسعي وراء ما هو نافع وطاهر (العفة وصدق النية) بدلاً مما هو ممتع آنيًا. العقد المكسور هو تجسيد لنية فاسدة."
    },
    "Choros": {
        title: "صدى الجماعة: الامتنان مقابل الحسد",
        content: "هذا العالم هو حل جذري لرذيلة الحسد. من خلال القضاء على الفردية، فإنه يقضي على المقارنة، وهي أصل الحسد. جهاد النفس ليس فرديًا بل جماعيًا: الحفاظ على الوحدة المثالية ورفض أي فكرة تقول 'أريد ما لديهم'، لأنه لا يوجد 'هم'. الفضيلة هي شكل من أشكال الشكر على النظام المثالي، والرضا بدور الفرد كجزء من الكل. مأساة كوروس هي أنها تحقق هذه الفضيلة من خلال إفناء الذات التي من المفترض أن تجاهد."
    },
    "Draven": {
        title: "ميزان الأمانة: المثابرة مقابل الكسل",
        content: "درافين هو تجسيد للأمانة والمسؤولية. الرذيلة هي الكسل، أي التخلي عن الواجبات. صراع السكان هو صراع الصبر والمثابرة والاستقامة. إنهم يتعلمون أن القوة الحقيقية ليست في تجنب الأعباء بل في حملها برشاقة. جهاد النفس لديهم هو الاختيار اليومي لاتخاذ خطوة أخرى، ورفع الثقل مرة أخرى، والعثور على النبل الروحي ليس في النصر، بل في فعل التحمل من أجل عهد."
    },
    "Malvora": {
        title: "وقود الضغينة: النزاهة مقابل الجشع",
        content: "مالفورا تسلح رذيلة الجشع والحقد. يجادل النظام بأن هذه هي الكفاءة المطلقة. الصراع الداخلي هو ضد منطق هذا النظام. فضيلة النزاهة هي التصرف بعدل حتى عندما تكون القسوة 'أكثر إنتاجية'. فضيلة القناعة هي رفض الاستهلاك اللامتناهي الذي يطالب به العالم. جهاد النفس في مالفورا هو تمرد داخلي صامت: أداء فعل نزيه غيري في نظام يُمَوِّل الكراهية."
    },
    "Nihyra": {
        title: "معادلة الغاية: السكينة مقابل الفراغ",
        content: "نيهيرا تقدم الاختبار الروحي النهائي: الصراع ضد العدمية والفراغ. يرى 'معماريو العدم' التعقيد والوجود كعيوب، ويسعون إلى سلام عقيم في العدم. هذا هو الشكل النهائي للهروب. جهاد النفس هنا هو الصراع من أجل إيجاد الغاية والتمسك بها في مواجهة الفراغ المطلق. الفضيلة هي السكينة، وهي سلام داخلي عميق لا يأتي من الفراغ، بل من غاية متجذرة يمكنها مقاومة نداء العدم. 'الأصداء' هي آخر بقايا هذا الصراع."
    }
};

// Arabic Lore
export const EXPANDED_LORE_AR: Record<string, string> = {
    "Pyrren": "الحياة في بيرين هي مفاوضات مستمرة وصامتة مع الذات. الأرض نفسها، وهي سهول شاسعة من السبج المصقول بفعل الرياح البركانية، تعكس سماءً مصابة بكدمات دائمة من ضباب الطاقة المكبوتة. هنا، لا تُصاغ الحضارة بالمطارق، بل بالإرادة المركزة لسكانها، البيرينيين. إنهم كائنات من الصهارة الحية المغلفة بأصداف من الحديد الأسود، وتتمحور ثقافتهم بأكملها حول 'السكون'—انضباط مطلق على النار الداخلية الكارثية التي تشتعل بداخلهم. كل هيكل، من حصن الجمر الضخم إلى الأديرة الشبيهة بالإبر التي تخترق السماء الضبابية، مصمم كمساحة تأملية. العمارة نفسها تذكير مادي دائم بعواقب الفشل. فقدان السيطرة، لحظة من الغضب غير المروض، لا يؤدي فقط إلى انفجار؛ بل يؤدي إلى 'التفكك'، حيث يذوب البيريني في جحيم يلتهم نفسه، كارثة متنقلة يمكن أن تترك ندوبًا في المشهد لقرون. الحياة اليومية هادئة ومتوترة. المحادثات مقتصدة، والمشاعر تُنقل من خلال التغير الدقيق في التوهج تحت دروعهم الحديدية. كل نفس هو انتصار، وكل نظرة مشتركة هي ميثاق معقد من القوة المكبوتة والاحترام المتبادل للإمكانات التدميرية الهائلة التي يحملها كل فرد.",
    "Somnis": "الوجود في سومنيس هو الشعور بثقل النسيان. العالم ضريح كبير وصامت للأشياء المنسية، يتنفس في حالة من الشفق الدائم والمغبر. ليست مكتبة للمعرفة، بل أرشيف شاسع لدرجة أن له مناخه الخاص من الصمت ورائحة الورق المتحلل. كل كتاب على أرففه التي لا نهاية لها هو قصة تم محوها بالكامل من جميع الحقائق الأخرى، ومفاهيمها وشخصياتها موجودة الآن فقط كحبر باهت على ورق هش. الحفظة، المعروفون بعباءات العث، لا يقرؤون؛ بل يحافظون على السلامة المادية للكتب. قراءة قصة منسية هي المخاطرة بالاندماج في سردها المنسي، حيث يتم فك كتابة تاريخك ببطء حتى تصبح مجلدًا صامتًا ومغبرًا آخر على رف منسي. الهواء كثيف بالهمسات النفسية للآلهة الميتة والأبطال الساقطين. العملة الوحيدة هي الذاكرة نفسها، يتم تداولها مقابل ممر آمن أو لحظة بصيرة. المشي في ممرات سومنيس هو فهم أن النهاية المطلقة ليست الموت، بل المحو الكامل لحقيقة وجودك على الإطلاق.",
    "Vaelith": "فيليث عالم من الوضوح الجميل الذي لا يطاق. مناظره الطبيعية هي مستويات هندسية من الكوارتز الخالي من العيوب والأبراج البلورية التي تكسر الضوء الأبيض البارد لنجمها المركزي إلى مليار حقيقة لا تتزعزع. لا توجد ظلال هنا، لأن الخداع لا يمكن أن يوجد حيث كل سطح هو مرآة مثالية، لا تعكس صورة المرء فحسب، بل نواياه وطبيعته الحقيقية. المجتمع شبكة صارمة من المنطق، والقوانين ليست مكتوبة، بل هي خصائص متأصلة في الضوء نفسه. العدالة لا تُناقش؛ بل تُلاحظ كظاهرة فيزيائية. الفيليثيون، كائنات من الضوء المتصلب، يواجهون باستمرار ذواتهم الداخلية. التفاعل الاجتماعي هو رقصة لا تشوبها شائبة ومرعبة من الشفافية المطلقة، حيث يمكن لفكرة واحدة غير نقية أن تتموج عبر السهول المرآوية كوصمة مرئية. الخصوصية مفهوم غريب، والعزلة لا توجد في الاختباء، بل في تحقيق حالة من النقاء الداخلي المثالي بحيث لا يكون لدى المرء ما يخفيه. إنه عالم من الجمال الصارخ والمؤلم، حيث التواضع هو الطريق الوحيد للسلام.",
    "Lureth": "الهواء نفسه عملة في شفق لوريث الدائم، كثيف برائحة الاحتمالات والصفقات التي تنتظر أن تُعقد. البازار الكبير ليس مكانًا، بل كيان حي ومتنفس للتجارة، حيث لا يمكن للمرء شراء السلع فحسب، بل الذكريات والعواطف وأجزاء من القدر. كل صفقة هي عقد ملزم، منسوج في الواقع من قبل كتبة الشرائط الغامضين والصامتين. نادرًا ما يكون الدفع بالعملة المعدنية؛ العملة الحقيقية هي التضحية—ذاكرة عزيزة مقابل لحظة مجد، بصيص أمل مقابل لمسة قوة. التجار، غالبًا ما يكونون كائنات شبيهة بالجن من الدخان والإقناع، ينسجون الأوهام من الدخان المعطر التي تظهر لك تحقيق رغبتك المثالي، مما يجعل الثمن، مهما كان باهظًا، يبدو تافهًا. الحياة هنا مفاوضات مستمرة، على حافة السكين بين الإنجاز والخراب. الشوارع هي نشاز من الوعود الهامسة، ورنين الأجراس غير المرئية، وحفيف عقود الحرير، حيث تكون أعمق رغباتك هي المفتاح والقفل لقفصك الخاص.",
    "Choros": "كوروس عالم بلا أفق، سهل رمادي لا معالم له تحت سماء رمادية لا معالم لها حيث المعلم الوحيد هو الموكب العظيم نفسه: جميع السكان يتحركون كواحد في مسيرة بطيئة لا نهاية لها ومتزامنة تمامًا. هنا، تم استئصال 'الأنا' جراحيًا من النفس؛ لا يوجد سوى 'نحن'. الفردية ليست مجرد جريمة، بل استحالة منطقية، نغمة نشاز يصححها الإيقاع الجماعي ويمتصها على الفور. السكان، وجوههم ناعمة ومتطابقة، هم عقد في وعي واحد، وأفكارهم محكومة بالنبض دون الصوتي المنبعث من أبراج المترونوم التي تنتشر في السهل. لا يوجد فن، لا حب، لا طموح يتجاوز كمال الخطوة. بالنسبة للغريب، إنه عالم من الرعب المطلق. بالنسبة لسكانه، إنه سلام مطلق، وحدة مثالية خالية من آلام الحسد والوحدة والاختيار. المعارضة هي أن تُمحى ليس بالقوة، بل بالوزن الساحق واللطيف للانسجام التام.",
    "Draven": "سماء درافين كدمة دائمة من الشفق، والهواء نفسه يبدو ثقيلاً، كثيفًا بغبار العصور والوزن النفسي للمسؤولية المتخلى عنها. هذا عالم من العواقب، حيث المشهد الطبيعي نفسه نصب تذكاري للوعود المكسورة. سكانه، حاملو الأعباء الصابرون، يتم تعريفهم بالأحمال الهائلة، غالبًا ما تكون مادية، التي يحملونها على ظهورهم—تجسيدات لعهود لم يقطعوها وواجبات تخلى عنها ملوك منسيون. غابة أنين مصنوعة من أشجار مقيدة بالأرض بوعود قديمة؛ جبل هو كومة من التيجان التي تنازل عنها حكام جبناء. يجد أهل درافين نبلًا هادئًا وعميقًا في هذه المثابرة التي لا نهاية لها. ثقافتهم ليست ثقافة فرح، بل ثقافة تحمل عميق لا يتزعزع. إنهم يعتقدون أن القوة الحقيقية ليست في الفوز، بل في الفعل البسيط والمقدس المتمثل في عدم السقوط، في اتخاذ خطوة أخرى تحت عبء من شأنه أن يسحق أي روح أخرى. أغانيهم هي أناشيد منخفضة وإيقاعية تهدف إلى تنسيق الجهد، وأسمى أشكال فنهم هي العقدة المعقدة التي يمكن أن تتحمل أثقل حمولة.",
    "Malvora": "مالفورا ليست عالمًا؛ إنها مصنع مسلح على شكل كوكب، يعمل تحت سماء يختنقها دخان أصفر كبريتي. قلبها هو المحرك العظيم، فرن لا يعمل على الفحم، بل على الحقد المكرر من الدرجة الصناعية. الهواء يصرخ بصوت الآلات وطعمه حمضي. مواثيق الكراهية تُوقع بالدم والدخان، وشروطها تفرضها آلات سامة. السكان هم آلات أكثر من كونهم لحمًا، أجسادهم بها ندوب ومُحسنة، وعواطفهم مجردة حتى لا يبقى سوى حقد بارد ومحسوب. المجتمع هو جدارة قاسية من الكفاءة. التعاطف هو عيب في التصميم. القسوة هي الأداة الأكثر فعالية للتقدم. الأرض نفسها سامة، مسمومة بجريان الاستياء النقي والمسلح. إنها مجتمع أتقن فن الصراع، وينظر إلى كل شيء وكل شخص كمورد يجب استهلاكه في السعي الدؤوب لتحقيق هدف صناعي مظلم وغير محدد.",
    "Nihyra": "نيهيرا هي الإجابة النهائية والهادئة على سؤال الوجود الفوضوي. إنه عالم من البياض المثالي والمعقم، فراغ لا تحكمه الفيزياء، بل القوانين الأنيقة التي لا يمكن دحضها للرياضيات. هنا، القوة الأساسية هي 'التبسيط'—دافع هادئ لا يرحم لتقليص كل التعقيد إلى حالته الأساسية والأكثر تنظيمًا. الصوت واللون والعاطفة وحتى الحياة تُرى كمتغيرات فوضوية يجب إلغاؤها، تاركة وراءها فقط حقيقة المعادلة الصامتة. سكانه، معماريو العدم، هم كائنات من الهندسة الخالصة لا يبنون، بل يفككون، ويمحون الشذوذ بشكل منهجي من فراغهم المثالي. زيارة نيهيرا هي الشعور بالسلام العميق والمرعب للعدم المطلق. إنه الهدوء المغري لمشكلة تم حلها، الإفراج النهائي عن التبسيط إلى الصفر. إنه فهم أن النظام النهائي هو غياب كل شيء."
};

export const entity_lore_ar: Record<string, Record<string, string>> = {
  "Pyrren": {
    "Ignyral — The Held Flame": "إغنيرال — اللهب المكبوت، تجسيد حي للسلطة المنضبطة، إغنيرال ليس حاكمًا بل هو السجن نفسه. جسده المكون من زجاج بركاني أسود مصقول يحبس في داخله شمسًا من الغضب الخالص. كل حركة هي حساب دقيق، وكل نظرة هي ميزان يمنع الكون من الاحتراق. لا يتكلم، بل يتردد صدى قراراته كحرارة مشعة من صدره.",
    "Breathsmith": "صانع الأنفاس، مهندس الانضباط، كيان مصنوع من أنابيب نحاسية مصقولة ومنافيخ معقدة تشكل جذعًا ينبض ببطء. ليس له وجه، بل مجرد شبكة مركزية يصدر منها أنفاسًا دقيقة ومضبوطة يمكنها تهدئة حشد، أو تركيز جيش، أو إطفاء بركان. إنه الاستراتيجي الرئيسي لإغنيرال، حيث يترجم إرادة الحاكم الصامتة والمشعة إلى قوانين وممارسات تأملية تحكم بيرين.",
    "Scoria Juggernaut": "جلمود الخبث، عاقبة الفشل، جلمود ضخم غير قابل للتدمير من خبث بركاني أسود، خشن التكوين ويتساقط منه الرماد الساخن باستمرار. تكشف الشقوق في درعه المنيع عن نواة صهارية شديدة السطوع—الجحيم ذاته الذي يكبح جماحه إغنيرال. خالٍ تمامًا من العقل، لا يتحرك إلا بأمر إغنيرال غير المنطوق، وهو تجسيد حي للغضب الكارثي.",
    "Spark Menders": "مصلحو الشرر، حرفيون روحيون، يقومون بإصلاح التصدعات الدقيقة في ضبط النفس لدى سكان بيرين. يستخدمون أدوات من النحاس المبرد لـ 'خياطة' الشرر الطائش قبل أن يتحول إلى حريق.",
    "Calm-Treaders": "السائرون الهادئون، كائنات رشيقة تتحرك بصمت مطلق فوق حقول الزجاج الحادة. أقدامهم لا تخدش السطح أبدًا، مما يمثل الانضباط المثالي. إنهم جواسيس وقَتَلة بيرين.",
    "Fume Heralds": "مبشرو الدخان، رسل ودبلوماسيون، يتحدثون بأبخرة ملونة تخرج من أقنعتهم الخزفية. كل لون ورائحة يمثلان جزءًا دقيقًا من الرسالة، مما يجعل الخداع مستحيلاً.",
    "Ember Sages": "حكماء الجمر، حكماء بيرين، أجسادهم من الفحم المتوهج بشكل دائم. يحتفظون بتاريخ العالم في أنماط الجمر التي تغطي أجسادهم.",
    "Scoria Hounds": "كلاب الخبث، وحوش صيد مصنوعة من الخبث البركاني والسبج الحاد. لا تتبع الرائحة، بل تتبع الاضطرابات في الانضباط العاطفي.",
    "Quench Wall": "جدار الإخماد، وحدات المشاة الثقيلة، يشكلون جدارًا من الدروع المبردة التي يمكن أن تصمد أمام أعنف الانفجارات الحرارية.",
    "Breath Drummers": "قارعو طبول الأنفاس، يحددون إيقاع المعركة ليس بالصوت، بل بنبضات مركزة من الضغط الهوائي. كل ضربة يمكن أن تدفع العدو إلى الوراء أو تمنح الحلفاء دفعة من القوة.",
    "Ember Lancers": "رماحو الجمر، فرسان يستخدمون رماحًا من الضوء المتجمد. هذه الرماح لا تحرق، بل تخترق الهدف وتسرق حرارته الداخلية، تاركة وراءها جليدًا هشًا.",
    "Cinder Engineers": "مهندسو الرماد، مهندسو الحصار، يقومون ببناء وتفكيك الهياكل باستخدام رماد مضغوط يتحول إلى صخر أو غبار حسب الحاجة.",
    "Stillness Netters": "صائدو السكون، يستخدمون شباكًا منسوجة من الصمت. أي شيء يلمس الشبكة يفقد كل زخمه وحرارته على الفور، ويُحتجز في حالة من السكون المطلق.",
    "The Quiet Anvil": "السندان الهادئ، قائد النخبة، كيان صامت يشبه سندانًا ضخمًا. يصدر أوامره عن طريق إرسال موجات ارتجاجية عبر الأرض. يُقال إن ضربته يمكن أن تسكت بركانًا.",
    "The Coal Abbot": "راهب الفحم، كاهن أعلى مسؤول عن الحفاظ على النيران الداخلية لسكان بيرين. جسده عبارة عن قفص صدري من الحديد الأسود، وفي داخله قلب من الفحم الأبيض النقي الذي يمتص الغضب الزائد.",
    "The Fuse Surgeon": "جراح الفتيل، طبيب ميداني متخصص في 'بتر' المشاعر الخارجة عن السيطرة. يستخدم أدوات دقيقة لإزالة فتيل الغضب المتفجر من الحلفاء.",
    "The Still Tide": "المد الهادئ، استراتيجي المعركة، يظهر كسحابة من الرماد الأسود المتماسك. يرى ساحة المعركة كمد وجزر من الطاقة، ويوجه قواته للاستفادة من لحظات الهدوء والفوضى.",
    "The Tongue Quencher": "مخمد اللسان، محقق يستجوب الأسرى عن طريق تبريد ألسنتهم حرفيًا، مما يجعل الكذب مؤلمًا جسديًا."
  }
};