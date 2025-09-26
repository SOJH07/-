
export interface SocialTier {
    name: string;
    role: string;
    justification: string;
}

export interface Society {
    name: string;
    doctrine: string;
    hierarchy: SocialTier[];
}

export interface SocialTierAR {
    name_ar: string;
    role_ar: string;
    justification_ar: string;
}

export interface SocietyAR {
    name_ar: string;
    doctrine_ar: string;
    governance_ar: string;
    cultural_notes_ar: string;
    hierarchy_ar: SocialTierAR[];
}

export const SOCIETY_DATA: Record<string, Society> = {
    "Pyrren": {
        name: "The Crucible of Stillness",
        doctrine: "Social standing is not a right, but a direct measure of one's mastery over their inner inferno. The closer to perfect stillness, the higher one's purpose, for they are the pillars that prevent the world from burning.",
        hierarchy: [
            { name: "The Quiet Anvils", role: "Rulers and arbiters who have achieved near-perfect emotional stasis. They govern through silent, resonant commands felt as waves of pressure.", justification: "They embody the Virtue of Forbearance. Their stillness is a gift to all, maintaining the stability required for existence." },
            { name: "Breathsmiths", role: "Engineers, teachers, and artisans who design the meditative practices and physical structures of society.", justification: "They are the architects of discipline, actively guiding others away from the Vice of Wrath toward controlled expression." },
            { name: "Calm-Treaders", role: "The general populace, who dedicate their lives to the daily practice of control. Their work, from mining to forging, is a form of active meditation.", justification: "They are the body of the world, their collective effort representing the constant struggle between discipline and chaos." },
            { name: "The Unquenched", role: "Outcasts and failures who have lost control. They are not punished, but quarantined in volcanic pits where their uncontrolled energy is siphoned off to power the forges, a grim reminder of the price of failure.", justification: "They are a living manifestation of Wrath, a resource to be used but also a cautionary tale for all." }
        ]
    },
    "Somnis": {
        name: "The Lexicon Order",
        doctrine: "One's value is determined by their relationship to memory. To curate the archive is to serve reality; to be archived is to have served it. To be forgotten is the final, peaceful state.",
        hierarchy: [
            { name: "The Redactors", role: "The highest caste, including Oblivor. They decide which memories are preserved and which are erased, shaping the canon of existence.", justification: "They embody Mindful Remembrance by protecting reality from the chaos of contradictory or painful memories, combating the Vice of Forgetfulness." },
            { name: "Mothcloaks & Scribes", role: "The librarian class, responsible for the physical and metaphysical maintenance of the archives. They preserve, but do not pass judgment.", justification: "They are the hands of memory, performing the sacred duty of tending to the truth as decided by the Redactors." },
            { name: "The Palimpsests", role: "A transient class of beings who are living repositories of fading memories. Their existence is a slow, graceful slide into being archived themselves.", justification: "They are a living lesson on the gentle nature of oblivion, a necessary stage before the final peace of being forgotten." },
            { name: "The Echoes", role: "The lowest state, not a class but a condition. These are fragmented, forgotten memories that haunt the stacks, lacking the coherence to be archived. They are seen as tragic figures.", justification: "They represent the danger of Forgetfulness—memories that have lost their context and now only serve to create noise and confusion." }
        ]
    },
    "Vaelith": {
        name: "The Reflective Lattice",
        doctrine: "Hierarchy is a function of clarity. The more perfectly a being reflects the absolute truth of the Axiomatic Court, the higher their station. Social mobility is achieved by purifying one's own nature.",
        hierarchy: [
            { name: "The Auric Statutes", role: "The ruling class, led by Mirrath. They are beings of pure, solidified light whose every action is a literal law of physics and logic.", justification: "They embody Clean Justice and are the source of all truth, standing as the ultimate bulwark against the Vice of Pride, which seeks to create its own truth." },
            { name: "Prism Arbiters", role: "Judges, inquisitors, and philosophers who interpret and enforce the light of the law. They refract the pure truth of the rulers into understandable precepts for the lower classes.", justification: "They are the lens of truth, practicing Humility by serving the absolute law rather than their own interpretations." },
            { name: "The Sun-Scales", role: "The common populace, beings with mirrored hides who perform the daily functions of the realm. Their primary social duty is to reflect the law perfectly in their daily lives.", justification: "Their collective reflection creates the stable, ordered reality of Vaelith. A flawed reflection in one can cause a distortion for all." },
            { name: "The Shadowed", role: "Outcasts who have committed acts of deceit. Their mirrored surfaces are permanently tarnished or cracked, unable to perfectly reflect the light of truth. They live in the few shadows the realm possesses.", justification: "They are a living manifestation of Pride's distortion, a constant reminder that to lie is to break oneself against the unbending nature of reality." }
        ]
    },
    "Lureth": {
        name: "The Ledger of Desire",
        doctrine: "Social standing is a direct reflection of one's balance sheet of desire. Those who grant wishes hold power; those who owe wishes serve. All relationships are transactions, and the greatest virtue is a perfectly balanced ledger.",
        hierarchy: [
            { name: "The Gilded Syndicate", role: "The creditor class, led by Velmor. They are the master dealmakers who hold the contracts of others. Their power comes from the desires owed to them.", justification: "They embody Honest Intent by ensuring every desire has a clear and agreed-upon price, preventing the chaos of the Vice of Lust (uncontrolled, unpaid-for desire)." },
            { name: "The Ribbon Brokers", role: "The merchant and artisan class. They facilitate deals, craft temptations, and act as intermediaries. They may be creditors to some and debtors to others.", justification: "They are the engines of the bazaar, practicing a form of Chastity by focusing desire into structured, productive transactions rather than chaos." },
            { name: "The Masked", role: "The debtor class. They have traded promises, memories, or services for fulfilled desires and now work to pay off their metaphysical debts.", justification: "Their service is a necessary part of the cycle of desire, a living testament to the fact that every wish has a cost." },
            { name: "The Forsworn", role: "Individuals who have broken their contracts. They are not imprisoned, but are psychically severed from the bazaar. They can no longer make deals, feel desire, or experience fulfillment, existing as ghosts in a world of temptation.", justification: "They are the ultimate consequence of Lust—a desire so great it led to dishonesty, resulting in being permanently cut off from the source of all fulfillment." }
        ]
    },
    "Choros": {
        name: "The Perfect Unison",
        doctrine: "True hierarchy is the absence of hierarchy. All are equal components of a single, perfect organism. Status is measured not by height, but by one's proximity to the center—to the perfect, unwavering rhythm of the collective.",
        hierarchy: [
            { name: "The Core Cadence (Veynar)", role: "The source of the rhythm. Not a leader, but the central, regulating principle of the entire world.", justification: "It is the source of all stability and identity, the ultimate expression of the Virtue of a Stable Identity." },
            { name: "The Chain Cantors", role: "The inner circle. They do not command, but they are closest to the Core Cadence, responsible for maintaining the purity of the unifying signal.", justification: "They are the guardians of harmony, expressing Gratitude for the perfection of the system by ensuring its flawless operation." },
            { name: "The Procession", role: "The entirety of the populace. All are equal, their role defined by their position in the Great March. There is no upward mobility, only the collective movement forward.", justification: "The body of the collective. Their perfect synchronicity is a constant rejection of the Vice of Envy, as there is nothing to covet when all are one." },
            { name: "The Dissonant", role: "Not a class, but a momentary state. Any individual who falls out of step is immediately re-absorbed and re-tuned by the collective. They are a problem to be solved, not a person to be punished.", justification: "They are the manifestation of Envy—the desire to be different—and are corrected to restore the health of the whole." }
        ]
    },
    "Draven": {
        name: "The Great Chain of Being",
        doctrine: "Social status is determined by the magnitude and significance of the burden one willingly carries. To shoulder a great responsibility is to be noble; to shirk one's duty is to be nothing.",
        hierarchy: [
            { name: "The Unseated Throne (Kaelmor)", role: "The symbolic head of society is an empty throne, representing the ultimate burden—leadership—which is too great for any single individual to bear.", justification: "It embodies Trust-in-Action, a faith that the collective will carry the burden of governance. It is the antithesis to the Vice of Sloth, which is the abdication of this duty." },
            { name: "The Anchorites", role: "A council of the oldest and most heavily burdened individuals. They do not rule, but their wisdom, earned through centuries of endurance, is sought to resolve disputes.", justification: "They are the living embodiment of Gentle Perseverance, their continued existence a testament to the strength found in endurance." },
            { name: "The Oath Porters", role: "The working class of Draven. Each individual carries a physical token representing their duties and the promises of their ancestors.", justification: "They form the foundation of society, their daily labor a constant, active rejection of Sloth." },
            { name: "The Dust-Walkers", role: "Outcasts who have abandoned their burdens. They are weightless and untethered, drifting aimlessly through the realm, unable to interact with the burdened society.", justification: "They have succumbed to Sloth, and their punishment is not imprisonment, but meaninglessness. They have no weight, and therefore, no place in the world." }
        ]
    },
    "Malvora": {
        name: "The Engine of Progress",
        doctrine: "One's worth is measured by their output. Society is a grand, efficient machine, and every citizen is a cog. The more productive and ruthlessly efficient a cog is, the more vital its position.",
        hierarchy: [
            { name: "The Forgemasters' Accord", role: "A technocratic council of the most brilliant and ruthless engineers and strategists. They direct the flow of resources and malice to achieve maximum industrial output.", justification: "They embody a twisted form of Integrity—an unwavering commitment to the system's core principle of efficiency—as a shield against the wasteful Vice of Greed (hoarding resources for personal gain)." },
            { name: "The Spike Wrights", role: "The engineers, architects, and managers who design and oversee the factories and supply chains. Their innovations in cruelty and efficiency are rewarded with greater resources.", justification: "They are the agents of Contentment, not through peace, but by finding satisfaction in a perfectly optimized, productive system." },
            { name: "The Ignited", role: "The labor class. They are the living fuel of the great machine, their spite and resentment channeled directly into the forges to power the realm.", justification: "Their raw, unrefined malice is a necessary resource. They are taught that personal greed is inefficient, but collective hatred is productive." },
            { name: "The Rusted", role: "Defective or inefficient individuals. They are not executed, but are cast into the slag heaps to be slowly, inefficiently reprocessed by Rust Cultists, serving as a warning against unproductivity.", justification: "They are the manifestation of Greed—a desire for rest or personal gain that disrupts the system—and are thus recycled." }
        ]
    },
    "Nihyra": {
        name: "The Great Simplification",
        doctrine: "The ultimate hierarchy is the progression toward nothingness. True status is measured by one's lack of complexity, one's proximity to the perfect, silent state of the void.",
        hierarchy: [
            { name: "The Quiet Null (Aevyros)", role: "The conceptual center. Not a ruler, but the endpoint of all existence, the state of perfect zero to which all things aspire.", justification: "It is the ultimate expression of Temperance and Serenity, the balanced and final state free from the chaos of existence." },
            { name: "The Null Architects", role: "The highest order of beings. They actively un-make reality, simplifying complex systems and erasing chaotic information. They are the priests of the void.", justification: "They are the agents of the great cosmic Temperance, calmly correcting the excesses of creation and focusing all things on the final Meaning of silence." },
            { name: "The Geometric", role: "A class of beings who have been simplified into perfect, geometric forms. They no longer act, but simply exist as monuments to the beauty of pure order.", justification: "They have achieved a state of Serenity, free from the messy complexities of life and emotion." },
            { name: "The Echoes", role: "The lowest state of being. These are the last, fading remnants of complex ideas, emotions, and objects that have not yet been fully erased.", justification: "They represent the Vice of Emptiness in its chaotic form—meaningless complexity, noise without a signal—and are the final targets of the Great Simplification." }
        ]
    }
};

export const SOCIETY_DATA_AR: Record<string, SocietyAR> = {
    "Pyrren": {
        name_ar: "بوتقة السكون",
        doctrine_ar: "المكانة الاجتماعية ليست حقًا، بل مقياس مباشر لإتقان المرء لجحيمه الداخلي. كلما اقترب المرء من السكون المثالي، ارتفعت غايته، فهم أعمدة تمنع العالم من الاحتراق.",
        governance_ar: "حكم ثيوقراطي فلسفي. لا توجد قوانين مكتوبة، بل مبادئ يفرضها 'مجلس السندان الهادئ' من خلال الرنين النفسي. القرارات جماعية وتستغرق وقتًا طويلاً، حيث يجب تحقيق الإجماع الكامل للحفاظ على الاستقرار.",
        cultural_notes_ar: "الحياة اليومية هي تأمل نشط. المحادثات مقتضبة، والتعبير العاطفي يُعتبر من المحرمات. الفن موجود في أشكال منضبطة: الخطوط الدقيقة في الحدادة، الأنماط الإيقاعية في العمارة، والصمت المتناغم في التجمعات. الزواج هو 'رباط التبريد'، حيث يوازن شريكان متضادان حرارتهما العاطفية.",
        hierarchy_ar: [
            { name_ar: "السندان الهادئ", role_ar: "حكام وحكماء حققوا سكونًا عاطفيًا شبه كامل. يحكمون من خلال أوامر رنانة صامتة تُشعر بها كموجات ضغط.", justification_ar: "يجسدون فضيلة الحِلم. سكونهم هبة للجميع، يحافظ على الاستقرار المطلوب للوجود." },
            { name_ar: "صانعو الأنفاس", role_ar: "مهندسون ومعلمون وحرفيون يصممون ممارسات التأمل والهياكل المادية للمجتمع.", justification_ar: "هم مهندسو الانضباط، يوجهون الآخرين بنشاط بعيدًا عن رذيلة الغضب نحو التعبير المتحكم فيه." },
            { name_ar: "السائرون الهادئون", role_ar: "عامة الشعب، الذين يكرسون حياتهم للممارسة اليومية للسيطرة. عملهم، من التعدين إلى الحدادة، هو شكل من أشكال التأمل النشط.", justification_ar: "هم جسد العالم، وجهدهم الجماعي يمثل الصراع المستمر بين الانضباط والفوضى." },
            { name_ar: "غير المطفئين", role_ar: "منبوذون وفاشلون فقدوا السيطرة. لا يعاقبون، بل يتم عزلهم في حفر بركانية حيث يتم امتصاص طاقتهم الفوضوية لتشغيل الأفران، وهو تذكير قاتم بثمن الفشل.", justification_ar: "هم تجسيد حي للغضب، مورد يجب استخدامه ولكن أيضًا حكاية تحذيرية للجميع." }
        ]
    },
    "Somnis": {
        name_ar: "نظام المعجم",
        doctrine_ar: "قيمة المرء تحددها علاقته بالذاكرة. تنظيم الأرشيف هو خدمة للواقع؛ أن تكون مؤرشفًا يعني أنك خدمته. أن تُنسى هي الحالة النهائية والسلمية.",
        governance_ar: "بيروقراطية أرشيفية. يحكم أوبليفور من خلال 'مراسيم التنقيح'، التي تحدد الذكريات التي تشكل تهديدًا للوضوح الكوني. لا توجد سياسة، فقط إدارة معلومات هادئة وفعالة.",
        cultural_notes_ar: "التفاعل الاجتماعي يدور حول تبادل الذكريات. التحية الشائعة هي مشاركة ذكرى صغيرة وغير مهمة. الخصوصية هي مفهوم مقدس، حيث أن ذكريات المرء هي أثمن ممتلكاته. الفن هو فن 'الخلاصة'، وهو القدرة على تقطير قصة معقدة إلى جوهرها الأكثر إيجازًا وجمالاً.",
        hierarchy_ar: [
            { name_ar: "المنقحون", role_ar: "الطبقة العليا، بما في ذلك أوبليفور. يقررون أي الذكريات تُحفظ وأيها تُمحى، ويشكلون شريعة الوجود.", justification_ar: "يجسدون اليقظة من خلال حماية الواقع من فوضى الذكريات المتناقضة أو المؤلمة، ومحاربة رذيلة الغفلة." },
            { name_ar: "عباءات العث والكتبة", role_ar: "طبقة أمناء المكتبات، المسؤولة عن الصيانة المادية والميتافيزيقية للمحفوظات. يحافظون، لكنهم لا يصدرون أحكامًا.", justification_ar: "هم أيادي الذاكرة، يؤدون الواجب المقدس لرعاية الحقيقة كما يقررها المنقحون." },
            { name_ar: "الرق", role_ar: "طبقة عابرة من الكائنات التي هي مستودعات حية للذكريات الباهتة. وجودهم هو انزلاق بطيء ورشيق نحو الأرشفة بأنفسهم.", justification_ar: "هم درس حي عن الطبيعة اللطيفة للنسيان، مرحلة ضرورية قبل السلام النهائي للنسيان." },
            { name_ar: "الأصداء", role_ar: "أدنى حالة، ليست طبقة بل حالة. هذه ذكريات مجزأة ومنسية تطارد الأكوام، وتفتقر إلى التماسك الذي يسمح بأرشفتها. يُنظر إليهم كشخصيات مأساوية.", justification_ar: "يمثلون خطر الغفلة - ذكريات فقدت سياقها والآن لا تخدم إلا في خلق الضوضاء والارتباك." }
        ]
    },
    "Vaelith": {
        name_ar: "الشبكة العاكسة",
        doctrine_ar: "التسلسل الهرمي هو دالة للوضوح. كلما عكس الكائن الحقيقة المطلقة للمحكمة البديهية بشكل أكثر كمالاً، ارتفعت مكانته. يتم تحقيق الحراك الاجتماعي من خلال تنقية طبيعة المرء.",
        governance_ar: "حكم منطقي مطلق. لا يتم التصويت على القوانين، بل يتم 'إثباتها' كبديهيات رياضية من قبل المحكمة. التنفيذ فوري ومطلق، حيث أن القانون هو خاصية من خصائص الواقع نفسه.",
        cultural_notes_ar: "لا يوجد فن ذاتي؛ الجمال يُعرف بالتماثل والوضوح الهندسي. المحادثات مباشرة وخالية من الغموض. الخداع ليس فقط غير قانوني، بل يعتبر علامة على الجنون - محاولة لإنكار قوانين الفيزياء. العلاقات مبنية على الشفافية المطلقة، مما يجعلها قوية بشكل لا يصدق ولكنها خالية من أي غموض.",
        hierarchy_ar: [
            { name_ar: "التماثيل الذهبية", role_ar: "الطبقة الحاكمة، بقيادة ميراث. هم كائنات من ضوء نقي متصلب، كل فعل منهم هو قانون حرفي للفيزياء والمنطق.", justification_ar: "يجسدون العدل النقي وهم مصدر كل حقيقة، ويقفون كحصن نهائي ضد رذيلة الكبر، التي تسعى لخلق حقيقتها الخاصة." },
            { name_ar: "حكام المنشور", role_ar: "قضاة ومحققون وفلاسفة يفسرون ويفرضون ضوء القانون. يكسرون الحقيقة النقية للحكام إلى مبادئ مفهومة للطبقات الدنيا.", justification_ar: "هم عدسة الحقيقة، يمارسون التواضع من خلال خدمة القانون المطلق بدلاً من تفسيراتهم الخاصة." },
            { name_ar: "حراشف الشمس", role_ar: "عامة الشعب، كائنات بجلود مرآوية تؤدي الوظائف اليومية للعالم. واجبهم الاجتماعي الأساسي هو عكس القانون بشكل مثالي في حياتهم اليومية.", justification_ar: "انعكاسهم الجماعي يخلق واقع فايليث المستقر والمنظم. انعكاس معيب في واحد يمكن أن يسبب تشويهًا للجميع." },
            { name_ar: "المظللون", role_ar: "منبوذون ارتكبوا أعمال خداع. أسطحهم المرآوية ملطخة أو متصدعة بشكل دائم، غير قادرة على عكس ضوء الحقيقة بشكل مثالي. يعيشون في الظلال القليلة التي يمتلكها العالم.", justification_ar: "هم تجسيد حي لتشويه الكبر، تذكير دائم بأن الكذب هو تحطيم النفس ضد طبيعة الواقع التي لا تنحني." }
        ]
    },
    "Lureth": {
        name_ar: "سجل الرغبة",
        doctrine_ar: "المكانة الاجتماعية هي انعكاس مباشر لميزانية رغبة المرء. أولئك الذين يمنحون الأمنيات يمتلكون السلطة؛ أولئك الذين يدينون بالأمنيات يخدمون. جميع العلاقات هي معاملات، وأعظم فضيلة هي سجل متوازن تمامًا.",
        governance_ar: "أوليغارشية تعاقدية. تحكم النقابة المذهبة من خلال سيطرتها على غالبية 'الديون الروحية'. لا توجد قوانين، فقط شروط وأحكام العقود التي تشكل نسيج المجتمع. النزاعات تُحل من خلال 'مزادات النفوذ' الملزمة.",
        cultural_notes_ar: "كل شيء قابل للتفاوض. لغة الجسد، واختيار العطور، ونسيج الملابس كلها إشارات في مساومة مستمرة. حسن الضيافة هو عرض سخي لإغراء مؤقت. الثقة نادرة وقيمة للغاية، وغالبًا ما تكون أغلى سلعة يمكن شراؤها.",
        hierarchy_ar: [
            { name_ar: "النقابة المذهبة", role_ar: "طبقة الدائنين، بقيادة فيلمور. هم سادة عقد الصفقات الذين يمتلكون عقود الآخرين. قوتهم تأتي من الرغبات المستحقة لهم.", justification_ar: "يجسدون صدق النية من خلال ضمان أن لكل رغبة ثمن واضح ومتفق عليه، مما يمنع فوضى رذيلة الشهوة (الرغبة غير المنضبطة وغير المدفوعة)." },
            { name_ar: "سماسرة الشرائط", role_ar: "طبقة التجار والحرفيين. يسهلون الصفقات، ويصنعون الإغراءات، ويعملون كوسطاء. قد يكونون دائنين للبعض ومدينين للبعض الآخر.", justification_ar: "هم محركات البازار، يمارسون شكلاً من أشكال العفة من خلال تركيز الرغبة في معاملات منظمة ومنتجة بدلاً من الفوضى." },
            { name_ar: "المقنعون", role_ar: "طبقة المدينين. لقد استبدلوا الوعود أو الذكريات أو الخدمات برغبات محققة ويعملون الآن على سداد ديونهم الميتافيزيقية.", justification_ar: "خدمتهم جزء ضروري من دورة الرغبة، شهادة حية على حقيقة أن كل أمنية لها ثمن." },
            { name_ar: "الحانثون باليمين", role_ar: "أفراد خالفوا عقودهم. لا يُسجنون، بل يُقطعون نفسيًا عن البازار. لم يعودوا قادرين على عقد صفقات أو الشعور بالرغبة أو تجربة الإنجاز، ويعيشون كأشباح في عالم من الإغراء.", justification_ar: "هم النتيجة النهائية للشهوة - رغبة عظيمة لدرجة أنها أدت إلى عدم الأمانة، مما أدى إلى قطعهم بشكل دائم عن مصدر كل إنجاز." }
        ]
    },
    "Choros": {
        name_ar: "الوحدة المثالية",
        doctrine_ar: "التسلسل الهرمي الحقيقي هو غياب التسلسل الهرمي. الجميع مكونات متساوية لكائن حي واحد ومثالي. لا تقاس المكانة بالارتفاع، بل بقرب المرء من المركز - إلى الإيقاع المثالي والثابت للجماعة.",
        governance_ar: "وعي جماعي. لا توجد حكومة، فقط الإرادة الموحدة للمسيرة. الاتجاه يُحدد بالإجماع الغريزي، والانحرافات تُصحح ذاتيًا على الفور. إنه الشكل النهائي للديمقراطية المباشرة، مع ناخب واحد فقط.",
        cultural_notes_ar: "لا توجد ثقافة فردية. الأغنية الوحيدة هي همهمة الجماعة. الرقصة الوحيدة هي خطوة المسيرة. لا توجد أسماء، فقط تسميات مكانية. الهدف ليس السعادة الشخصية، بل الانسجام التام للنظام.",
        hierarchy_ar: [
            { name_ar: "الإيقاع الأساسي (فينار)", role_ar: "مصدر الإيقاع. ليس قائدًا، بل المبدأ التنظيمي المركزي للعالم بأسره.", justification_ar: "هو مصدر كل استقرار وهوية، التعبير النهائي عن فضيلة الهوية المستقرة." },
            { name_ar: "منشدو السلاسل", role_ar: "الدائرة الداخلية. لا يأمرون، لكنهم الأقرب إلى الإيقاع الأساسي، ومسؤولون عن الحفاظ على نقاء الإشارة الموحدة.", justification_ar: "هم حراس الانسجام، يعبرون عن الامتنان لكمال النظام من خلال ضمان تشغيله الخالي من العيوب." },
            { name_ar: "الموكب", role_ar: "جميع السكان. الجميع متساوون، ودورهم يحدده موقعهم في المسيرة الكبرى. لا يوجد ارتقاء، فقط الحركة الجماعية إلى الأمام.", justification_ar: "جسد الجماعة. تزامنهم المثالي هو رفض مستمر لرذيلة الحسد، حيث لا يوجد ما يطمع فيه عندما يكون الجميع واحدًا." },
            { name_ar: "النشاز", role_ar: "ليست طبقة، بل حالة لحظية. أي فرد يخرج عن الخط يتم استيعابه وإعادة ضبطه على الفور من قبل الجماعة. هم مشكلة يجب حلها، وليس شخصًا يجب معاقبته.", justification_ar: "هم تجسيد للحسد - الرغبة في أن تكون مختلفًا - ويتم تصحيحهم لاستعادة صحة الكل." }
        ]
    },
    "Draven": {
        name_ar: "سلسلة الوجود العظيمة",
        doctrine_ar: "تُحدد المكانة الاجتماعية بحجم وأهمية العبء الذي يحمله المرء طواعية. أن تتحمل مسؤولية عظيمة هو أن تكون نبيلاً؛ أن تتهرب من واجبك هو أن تكون لا شيء.",
        governance_ar: "جيرونتوقراطية (حكم كبار السن) من الحكمة المكتسبة. 'النساك السلسليون'، أولئك الذين تحملوا أعباءهم لأطول فترة، يقدمون المشورة ولكن لا يصدرون أوامر. الاحترام يُكتسب، ولا يُطالب به، ويُمنح لأولئك الذين أظهروا أعظم قدر من التحمل.",
        cultural_notes_ar: "الثقافة مبنية على الصبر والتحمل. الأغاني هي أناشيد عمل إيقاعية وبطيئة. الفن الأعلى هو 'فن العقدة'، حيث ترمز العقد المعقدة إلى المسؤوليات المعقدة المحمولة بأمان. الصمت المشترك بين شخصين يحملان أعباء ثقيلة يعتبر شكلاً عميقًا من أشكال التواصل.",
        hierarchy_ar: [
            { name_ar: "العرش الشاغر (كيلمور)", role_ar: "الرأس الرمزي للمجتمع هو عرش فارغ، يمثل العبء النهائي - القيادة - وهو أعظم من أن يتحمله فرد واحد.", justification_ar: "يجسد الثقة الفاعلة، إيمان بأن الجماعة ستحمل عبء الحكم. هو نقيض رذيلة الكسل، وهو التنازل عن هذا الواجب." },
            { name_ar: "النساك السلسليون", role_ar: "مجلس من أقدم الأفراد وأكثرهم تحملًا للأعباء. لا يحكمون، ولكن حكمتهم، المكتسبة عبر قرون من التحمل، مطلوبة لحل النزاعات.", justification_ar: "هم التجسيد الحي للمثابرة اللطيفة، ووجودهم المستمر شهادة على القوة الموجودة في التحمل." },
            { name_ar: "حمالو العهد", role_ar: "الطبقة العاملة في درافين. يحمل كل فرد رمزًا ماديًا يمثل واجباته ووعود أسلافه.", justification_ar: "يشكلون أساس المجتمع، وعملهم اليومي رفض نشط ومستمر للكسل." },
            { name_ar: "السائرون في الغبار", role_ar: "منبوذون تخلوا عن أعباءهم. هم عديمو الوزن وغير مقيدين، يهيمون بلا هدف عبر العالم، غير قادرين على التفاعل مع المجتمع المثقل بالأعباء.", justification_ar: "لقد استسلموا للكسل، وعقابهم ليس السجن، بل انعدام المعنى. ليس لديهم وزن، وبالتالي لا مكان لهم في العالم." }
        ]
    },
    "Malvora": {
        name_ar: "محرك التقدم",
        doctrine_ar: "قيمة المرء تقاس بإنتاجه. المجتمع آلة عظيمة وفعالة، وكل مواطن ترس فيها. كلما كان الترس أكثر إنتاجية وفعالية لا ترحم، زادت أهمية موقعه.",
        governance_ar: "تكنوقراطية صناعية. تحكم 'اتفاقية سادة المسبك' من خلال التحليل المنطقي والبارد للإنتاجية. لا توجد سياسة، فقط حسابات الكفاءة. القوانين هي معايير إنتاج، والعقاب هو 'إعادة التدوير'.",
        cultural_notes_ar: "الثقافة معادية. الجماليات تُعتبر هدراً. الموسيقى هي الضجيج الإيقاعي للآلات. التفاعلات الاجتماعية هي مفاوضات حول الموارد والنفوذ. الشكوى علامة على عدم الكفاءة، والتعاطف عيب في التصميم.",
        hierarchy_ar: [
            { name_ar: "اتفاقية سادة المسبك", role_ar: "مجلس تكنوقراطي من ألمع المهندسين والاستراتيجيين وأكثرهم قسوة. يوجهون تدفق الموارد والحقد لتحقيق أقصى إنتاج صناعي.", justification_ar: "يجسدون شكلاً ملتويًا من النزاهة - التزام لا يتزعزع بالمبدأ الأساسي للنظام المتمثل في الكفاءة - كدرع ضد رذيلة الجشع المهدرة (تخزين الموارد لتحقيق مكاسب شخصية)." },
            { name_ar: "مهندسو المسامير", role_ar: "المهندسون والمعماريون والمديرون الذين يصممون ويشرفون على المصانع وسلاسل التوريد. ابتكاراتهم في القسوة والكفاءة تكافأ بموارد أكبر.", justification_ar: "هم عملاء القناعة، ليس من خلال السلام، بل من خلال إيجاد الرضا في نظام مُحسَّن ومنتج تمامًا." },
            { name_ar: "المشعلون", role_ar: "طبقة العمال. هم الوقود الحي للآلة العظيمة، حيث يتم توجيه حقدهم واستيائهم مباشرة إلى الأفران لتشغيل العالم.", justification_ar: "حقدهم الخام وغير المكرر هو مورد ضروري. يُعلمون أن الجشع الشخصي غير فعال، لكن الكراهية الجماعية منتجة." },
            { name_ar: "الصدئون", role_ar: "أفراد معيبون أو غير فعالين. لا يتم إعدامهم، بل يُلقى بهم في أكوام الخبث ليتم إعادة معالجتهم ببطء وعدم كفاءة من قبل عبدة الصدأ، ليكونوا بمثابة تحذير ضد عدم الإنتاجية.", justification_ar: "هم تجسيد للجشع - رغبة في الراحة أو مكسب شخصي تعطل النظام - وبالتالي يتم إعادة تدويرهم." }
        ]
    },
    "Nihyra": {
        name_ar: "التبسيط العظيم",
        doctrine_ar: "التسلسل الهرمي النهائي هو التقدم نحو العدم. لا تقاس المكانة الحقيقية بتعقيد المرء، بل بقربه من الحالة المثالية والصامتة للفراغ.",
        governance_ar: "لا يوجد حكم، حيث لا يوجد شيء ليُحكم. 'معماريو العدم' لا يحكمون، بل يعملون كقوة طبيعية، مثل التآكل أو الإنتروبيا. إرادتهم الجماعية هي القانون الفيزيائي الوحيد.",
        cultural_notes_ar: "غياب الثقافة هو الثقافة. لا يوجد فن، لا لغة، لا طقوس. الهدف هو التوقف عن الوجود. التواصل الوحيد هو من خلال الصمت المتبادل والتفاهم الهندسي. السعي وراء المعرفة هو السعي وراء معادلات أبسط.",
        hierarchy_ar: [
            { name_ar: "العدم الهادئ (أيفيروس)", role_ar: "المركز المفاهيمي. ليس حاكمًا، بل نقطة النهاية لكل وجود، حالة الصفر المثالية التي تطمح إليها كل الأشياء.", justification_ar: "هو التعبير النهائي عن الاتزان والسكينة، الحالة المتوازنة والنهائية الخالية من فوضى الوجود." },
            { name_ar: "معماريو العدم", role_ar: "أعلى رتبة من الكائنات. يقومون بنشاط بتفكيك الواقع، وتبسيط الأنظمة المعقدة ومحو المعلومات الفوضوية. هم كهنة الفراغ.", justification_ar: "هم عملاء الاتزان الكوني العظيم، يصححون بهدوء تجاوزات الخلق ويركزون كل الأشياء على المعنى النهائي للصمت." },
            { name_ar: "الهندسيون", role_ar: "طبقة من الكائنات تم تبسيطها إلى أشكال هندسية مثالية. لم يعودوا يتصرفون، بل يوجدون ببساطة كآثار لجمال النظام الخالص.", justification_ar: "لقد حققوا حالة من السكينة، خالية من التعقيدات الفوضوية للحياة والعاطفة." },
            { name_ar: "الأصداء", role_ar: "أدنى حالة من الوجود. هذه هي آخر البقايا الباهتة للأفكار والعواطف والأشياء المعقدة التي لم تُمحَ بالكامل بعد.", justification_ar: "يمثلون رذيلة الفراغ في شكلها الفوضوي - تعقيد لا معنى له، ضوضاء بدون إشارة - وهم الأهداف النهائية للتبسيط العظيم." }
        ]
    }
};