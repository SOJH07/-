
export interface Faction {
    name: string;
    ideology: string;
    role_in_conflict: string;
}

export interface FactionAR {
    name_ar: string;
    ideology_ar: string;
    structure_ar: string;
    role_in_conflict_ar: string;
}

export const FACTION_DATA: Record<string, Faction[]> = {
    "Pyrren": [
        {
            name: "The Iron Hearth",
            ideology: "Absolute control is the only shield against catastrophic self-destruction. Every emotion, especially rage, must be contained, refined, and used as fuel for a disciplined society. Expression is a weakness that threatens to burn the world to ash.",
            role_in_conflict: "As the ruling faction, they enforce the strict codes of conduct and meditative practices. They view the Forged Embers not as rebels, but as dangerously unstable elements that must be 'quenched' for the good of all."
        },
        {
            name: "The Forged Embers",
            ideology: "Fire is not just a danger to be contained, but a force for creation. True strength lies not in suppressing the inner flame, but in channeling it into art, passion, and innovation. A world without expression is a world already dead.",
            role_in_conflict: "A splinter group of artisans, poets, and strategists who practice controlled emotional release. They are in an ideological cold war with the Iron Hearth, creating works of stunning, fiery art that subtly challenge the sterile order of the realm."
        }
    ],
    "Somnis": [
        {
            name: "The Redactors",
            ideology: "Memory is a burden. A perfect society is one free from the weight of painful history, useless facts, and contradictory truths. We are the curators of reality, and through selective oblivion, we grant peace.",
            role_in_conflict: "The dominant power of Somnis, they actively manage the Great Archive, erasing memories deemed unnecessary or destabilizing. They see the Remembrancers as hoarders of pain, clinging to a past that should be allowed to gracefully fade."
        },
        {
            name: "The Remembrancers",
            ideology: "Every memory, no matter how small or painful, is a sacred thread in the tapestry of existence. To erase a memory is to commit a murder against reality itself. We are the secret librarians of what was, preserving truth against the encroaching void of curated silence.",
            role_in_conflict: "Operating in the secret, forgotten corners of the archive, they work to salvage and hide lore targeted for redaction. Their conflict is a desperate, silent struggle of preservation against the overwhelming power of organized forgetting."
        }
    ],
    "Vaelith": [
        {
            name: "The Axiomatic Court",
            ideology: "Truth is singular, absolute, and can be derived from pure logic. Subjectivity is a flaw, a distortion in the perfect mirror of reality. The law is not a suggestion; it is a mathematical certainty.",
            role_in_conflict: "The ruling body of Vaelith, they create and enforce the light-based laws. They view the Penumbral Scholars as heretics who flirt with the chaos of lies and paradoxes, threatening the perfect clarity of the realm."
        },
        {
            name: "The Penumbral Scholars",
            ideology: "Absolute light casts the darkest shadows. Truth is not always singular; it can be paradoxical, subjective, and personal. To deny the existence of shadow is to deny half of reality, and to blind oneself to a deeper understanding.",
            role_in_conflict: "A persecuted sect of philosophers and mystics who study the 'flaws' in reality—shadows, paradoxes, and optical illusions. They believe these are not errors but gateways to a higher truth, putting them in direct ideological conflict with the Court's rigid absolutism."
        }
    ],
    "Lureth": [
        {
            name: "The Gilded Syndicate",
            ideology: "Desire is a currency, and every transaction must have a price. Through binding contracts and masterfully crafted temptations, we bring order to the chaos of want. A fulfilled desire, properly paid for, is the bedrock of a stable society.",
            role_in_conflict: "They are the undisputed masters of the Bazaar, controlling all major trade and enforcing contracts with ruthless efficiency. They see the Unbound as naive dreamers who would collapse the entire economy of desire with their reckless pursuit of 'free' fulfillment."
        },
        {
            name: "The Unbound",
            ideology: "Desire is a connection, not a commodity. It should be explored, shared, and fulfilled through empathy and mutual understanding, not chained by contracts. To put a price on a dream is the greatest form of slavery.",
            role_in_conflict: "A loose collective of artists, empaths, and barterers who operate on the fringes of the Bazaar. They create small pockets of contract-free interaction, which the Syndicate views as a direct threat to their control and the fundamental principles of the realm."
        }
    ],
    "Choros": [
        {
            name: "The Great Procession",
            ideology: "The self is an illusion; the collective is reality. Individuality is the source of all conflict and error. Through perfect unison of thought, movement, and purpose, we achieve a harmony that transcends the petty ego. To step out of line is to cease to exist.",
            role_in_conflict: "This is the entirety of Choros society. There is no opposing faction, only the constant, internal struggle to maintain perfect unison. The 'conflict' is against the ever-present threat of a dissonant thought or an unsynchronized step, which is treated like a disease to be instantly purged."
        }
    ],
    "Draven": [
        {
            name: "The Oathkeepers",
            ideology: "A duty, once accepted, is eternal. The burdens of the past must be carried into the future, for to abandon them is to dishonor the sacrifices made. Our strength is measured by the weight we can endure without collapsing.",
            role_in_conflict: "The dominant philosophy in Draven. Its followers willingly take on immense physical and spiritual burdens, viewing it as a sacred duty. They see the Way of Release not as enlightenment, but as a cowardly and selfish abandonment of responsibility."
        },
        {
            name: "The Way of Release",
            ideology: "Not all burdens are meant to be carried forever. Some chains must be broken. True wisdom is knowing which duties are sacred and which are self-imposed prisons. Release is not failure; it is a necessary evolution.",
            role_in_conflict: "A growing philosophical movement, its followers are often outcasts who seek to unburden themselves and others. Their conflict with the Oathkeepers is one of quiet persuasion and debate, trying to prove that letting go can be an act of greater strength and responsibility than clinging to the past."
        }
    ],
    "Malvora": [
        {
            name: "The Forgemasters' Accord",
            ideology: "Malice is the most efficient fuel. Hatred, when properly refined and directed, is a tool for unparalleled industrial and military power. Empathy and compassion are wasteful, inefficient variables that must be engineered out of the system for progress to occur.",
            role_in_conflict: "The ruling technocracy of Malvora, they manage the great engine of the world and direct its industrial might. They are in a constant, low-grade conflict with the Rust Cultists, whom they see as unproductive nihilists who would squander the realm's hateful potential on pointless destruction."
        },
        {
            name: "The Rust Cultists",
            ideology: "The engine of hate is not a tool; it is a god. Its purpose is not progress, but oblivion. We do not seek to control malice, but to unleash it in its purest form, to accelerate the inevitable, glorious decay of all things into a final, screaming silence.",
            role_in_conflict: "Apocalyptic saboteurs and prophets of ruin, they attempt to overload the forges and push the system toward total collapse. They see the Forgemasters as shortsighted fools, using a divine weapon of annihilation as a mere factory."
        }
    ],
    "Nihyra": [
        {
            name: "The Null Architects",
            ideology: "Existence is a chaotic, noisy flaw in the perfection of silence. Our purpose is to correct this flaw. Through the principles of sterile geometry and anti-creation, we will methodically simplify reality until all that remains is the clean, peaceful, and ultimate order of the void.",
            role_in_conflict: "The primary and seemingly only force in Nihyra, they are the agents of cosmic entropy. Their 'conflict' is not with another faction within the realm, but with existence itself. The Echoes are not an organized opposition, but the last vestiges of reality that the Architects are methodically erasing."
        },
        {
            name: "The Echoes",
            ideology: "To exist, even as a fading whisper, is infinitely preferable to the perfect silence. We are the memory of what was, the ghost of a song, the fading warmth of a dead star. We fight not for victory, but for one more moment of being.",
            role_in_conflict: "Not a true faction, but the fleeting, ghost-like remnants of concepts, beings, and worlds that have been 'simplified' by the Null Architects. They are the dying screams of reality, manifesting as glitches and inconsistencies in Nihyra's perfect order, desperately resisting their final erasure."
        }
    ]
};

export const FACTION_DATA_AR: Record<string, FactionAR[]> = {
    "Pyrren": [
        {
            name_ar: "موقد الحديد",
            ideology_ar: "شعارنا: 'من الصمت تأتي القوة'. نؤمن بأن اللهب الداخلي ليس نعمة بل هو اختبار أبدي. كل نفس هو معركة ضد الفوضى، وكل لحظة من السكون هي انتصار يبني أسس عالمنا. التعبير العاطفي هو شرارة تشعل حريقاً يلتهم الجميع؛ لذلك، فإن الانضباط ليس قيدًا، بل هو أسمى أشكال الحماية والرحمة الجماعية.",
            structure_ar: "نظامنا هرمي كفوهة بركان. في القمة يوجد 'السندان الهادئ'، مجلس من الحكماء الذين بلغوا السكون المطلق، قراراتهم ليست أوامر منطوقة بل موجات من الضغط النفسي تُشعر ولا تُسمع. تحتهم 'صانعو الأنفاس'، وهم مهندسو الروح والمجتمع، يبتكرون طقوس التأمل ويصممون المدن لتكون أدوات للانضباط. وفي القاعدة الواسعة يقف 'السائرون الهادئون'، الذين يحولون كل عمل يومي—من الحدادة إلى الزراعة—إلى تمرين في السيطرة على الذات. لا يوجد حراك اجتماعي؛ فالمكانة ليست طموحًا بل هي نتيجة حتمية لمستوى الإتقان الداخلي.",
            role_in_conflict_ar: "نحن حراس بيرين ضد فوضاها الداخلية. صراعنا مع 'الجمر المصقول' ليس حرباً على الأرض، بل حرب على روح العالم. نراهم كأطفال يلعبون بالنار، مفتونين بجمالها المدمر. هدفنا ليس إبادتهم، بل 'إرواؤهم'—إعادتهم إلى حظيرة الانضباط وتبريد شغفهم الخطير قبل أن يحرقوا أنفسهم والعالم معهم. نستخدم العزل والتأمل القسري والضغط الاجتماعي كأسلحتنا، لأن المعركة الحقيقية تُخاض في داخل كل فرد."
        },
        {
            name_ar: "الجمر المصقول",
            ideology_ar: "شعارنا: 'اللهب الذي يُوجَّه، يبني'. النار هي قلب بيرين النابض، وقمعها هو قتل لروح عالمنا. لا ندعو إلى الفوضى، بل إلى الإتقان الحقيقي: تحويل الغضب إلى شغف، والشغف إلى إبداع، والإبداع إلى حضارة. عالم منضبط لا يعني عالمًا بلا روح. القوة الحقيقية هي الرقص على حافة الجمرة دون أن تحترق.",
            structure_ar: "نحن لسنا جيشًا، بل حركة فنية. هيكلنا هو 'دوائر الإلهام'—مجموعات لامركزية تتشكل حول حرفيين أو فلاسفة أو شعراء بارزين. لا توجد سلطة مركزية، فقط الاحترام المتبادل للمهارة والرؤية. قراراتنا تتخذ من خلال الإجماع الإبداعي، و'معاركنا' هي معارض فنية تتحدى الوضع الراهن.",
            role_in_conflict_ar: "نخوض 'حربًا باردة للجمال' ضد قمع موقد الحديد. بدلاً من السيوف، نستخدم المنحوتات المتوهجة والقصائد النارية والموسيقى التي تحاكي إيقاع البركان. هدفنا ليس الانقلاب، بل إشعال ثورة ثقافية. نسعى لإثبات أن الانضباط الحقيقي ليس غياب العاطفة، بل توجيهها ببراعة. كل عمل فني هو عمل تحدٍ يهمس للعالم: 'لا تخف من دفئك'."
        }
    ],
    "Somnis": [
        {
            name_ar: "المنقحون",
            ideology_ar: "نحن أطباء الواقع. الذاكرة، مثل أي كائن حي، يمكن أن تمرض. تتراكم فيها التناقضات والصدمات والأكاذيب كالأورام. عملنا ليس محوًا، بل 'جراحة مفاهيمية'. نحن نزيل الحقائق المؤلمة وغير الضرورية لمنع 'عدوى الحزن' والحفاظ على سلامة العقل الكوني. النسيان ليس فقدانًا، بل هو شفاء.",
            structure_ar: "نظام بيروقراطي دقيق يشبه المستشفى. 'لجنة التشخيص' تحدد الذكريات 'المريضة'. يقوم 'سرافيم التنقيح' بالعملية الجراحية الدقيقة للمحو. ثم يقوم 'كتبة السحب' بتنظيف أي 'بقايا سردية'. كل خطوة موثقة بدقة لضمان عدم وجود أخطاء في عملية الشفاء الكوني.",
            role_in_conflict_ar: "نحن نحمي النسيج الهش للواقع من الفوضى. 'المتذكرون' في نظرنا ليسوا أبطالًا، بل مكتنزون عاطفيون. إنهم يتشبثون بالصدمات المنسية والأفكار الخطرة، غير مدركين أنهم يحافظون على أمراض الماضي. صراعنا هو صراع من أجل النظافة العقلية، ونسعى لعزل وحجر 'ذكرياتهم الملوثة' قبل أن تنشر الفوضى في الأرشيف الهادئ."
        },
        {
            name_ar: "المتذكرون",
            ideology_ar: "كل قصة هي روح. محو قصة، حتى لو كانت مؤلمة، هو قتل لتلك الروح. نحن نؤمن بأن الحكمة لا تأتي من واقع معقم، بل من فهم نسيج الوجود بأكمله، بما في ذلك خيوطه المظلمة والممزقة. الحقيقة الكاملة، بكل ندوبها، هي النص المقدس الوحيد. السلام الذي يقدمه المنقحون هو سلام الموت.",
            structure_ar: "نحن شبكة سرية من 'أمناء المكتبات الأشباح'. نعمل في خلايا صغيرة ومعزولة، ونستخدم 'مكتبات الظل'—مساحات مفاهيمية مخبأة في هوامش القصص المنسية. نتواصل من خلال 'الترميز الهامشي'، وهو رمز معقد مخفي في حواشي الكتب التي تبدو غير مهمة. قيادتنا مجهولة، تعرف فقط باسم 'المؤرشف الأول'." ,
            role_in_conflict_ar: "مهمتنا هي مهمة إنقاذ يائسة. نحن 'مهربو القصص'، نسرق الذكريات المحكوم عليها بالمحو ونخفيها في ملاذاتنا الآمنة. صراعنا صامت ومحفوف بالمخاطر؛ إذا تم اكتشافنا، فإننا لا نُعاقب، بل نُمحى ببساطة. نحن نقاتل من أجل حق الكون في أن يتذكر أخطاءه، لأننا نؤمن أن الذاكرة هي الضمير الوحيد الذي يمتلكه الواقع."
        }
    ],
    "Vaelith": [
        {
            name_ar: "المحكمة البديهية",
            ideology_ar: "الواقع هو برهان رياضي. الحقيقة ليست مسألة رأي، بل هي نتيجة حتمية للمنطق الخالص. الذاتية والغموض هما 'أخطاء تقريب' في معادلة الوجود. هدفنا هو صقل الواقع حتى يصبح انعكاسًا مثاليًا للحقيقة الرياضية النقية، خاليًا من أي تشويه. القانون ليس اختراعًا، بل اكتشاف.",
            structure_ar: "حكمنا ليس سياسيًا، بل أكاديميًا. 'مجلس البديهيات' لا يناقش القوانين، بل يثبتها. 'مراقبو المنشور' لا يفرضون الطاعة، بل يصححون الانحرافات البصرية والمنطقية. كل فرد هو متغير في المعادلة الكبرى، ومكانته تحددها درجة 'صوابه' المنطقي.",
            role_in_conflict_ar: "نحن نحمي سلامة البرهان. 'علماء الظل' ليسوا مجرد معارضة، إنهم يقدمون 'متغيرات زائفة' تهدد بتلويث المعادلة بأكملها. مفارقاتهم هي فيروسات منطقية. يجب عزلهم وتفكيك حججهم الخاطئة، ليس من باب القسوة، بل للحفاظ على اتساق الواقع ومنع انهياره في عبثية غير منطقية."
        },
        {
            name_ar: "علماء الظل",
            ideology_ar: "الضوء وحده لا يكشف شيئًا؛ إنه يعمي. الحقيقة لا توجد في الضوء أو الظل، بل في التفاعل بينهما. إنكار الظل هو إنكار العمق والمنظور والسياق. الحقيقة المطلقة للمحكمة هي حقيقة مسطحة وثنائية الأبعاد. نحن نسعى إلى الحقيقة ثلاثية الأبعاد، الحقيقة التي تلقي بظلالها.",
            structure_ar: "نحن أكاديمية سرية. نلتقي في 'الصدوع البصرية'—أماكن طبيعية حيث ينحني الضوء بطرق غير متوقعة. أبحاثنا تُسجل على 'رقائق الظل'، وهي بلورات لا يمكن قراءتها إلا في الإضاءة الخافتة. 'سيد المفارقات' هو لقب يُمنح لأولئك الذين يمكنهم صياغة تناقض حقيقي يمكنه تحدي منطق المحكمة مؤقتًا.",
            role_in_conflict_ar: "صراعنا هو من أجل العمق الفكري. نحن لا نسعى إلى نشر الأكاذيب، بل إلى إثبات أن الحقيقة أكثر تعقيدًا مما تعترف به المحكمة. نقوم 'بتجارب فكرية' حية—خلق أوهام بصرية ومفارقات منطقية—ليس لإحداث الفوضى، بل لإجبار المحكمة على مواجهة حدود نموذجها المثالي. نحن نقاتل من أجل حق السؤال."
        }
    ],
    "Lureth": [
        {
            name_ar: "النقابة المذهبة",
            ideology_ar: "الرغبة هي المحرك الخام للكون، والعقود هي الآلية التي تحول هذه الطاقة الفوضوية إلى تقدم منظم. نحن نوفر الوضوح في عالم من الغموض. كل شيء له ثمن، ومعرفة هذا الثمن هي الحرية الحقيقية. الصفقة العادلة هي أسمى أشكال الفن الأخلاقي.",
            structure_ar: "نحن لسنا حكومة، بل مؤسسة مالية كونية. 'مجلس الدائنين'، برئاسة فيلمور، يحدد 'أسعار الفائدة' الروحية. 'سماسرة الشرائط' هم مديرو العلاقات لدينا، و'جلادو العقود' هم قسم التحصيل الذي لا يرحم. كل فرد هو إما أصل أو التزام في ميزانيتنا العمومية.",
            role_in_conflict_ar: "نحن نحافظ على استقرار 'اقتصاد الرغبة'. 'غير المقيدين' ليسوا مجرد مثاليين، إنهم يروجون 'للتضخم الروحي'—فكرة أن الرغبة يمكن تحقيقها دون تكلفة. هذا يهدد بتقويض قيمة كل صفقة تم إجراؤها على الإطلاق. يجب احتواء فلسفتهم، ليس لأنها شريرة، بل لأنها غير مستدامة اقتصاديًا."
        },
        {
            name_ar: "غير المقيدين",
            ideology_ar: "عندما تضع ثمنًا على حلم، فإنه يتحول إلى سلعة ويفقد سحره. نحن نؤمن بقوة 'اقتصاد الهبة'. الرغبة التي تُلبى بحرية من خلال التعاطف تخلق قيمة أكبر بكثير من الرغبة التي يتم شراؤها. الارتباط، وليس العقد، هو العملة الحقيقية للروح.",
            structure_ar: "نحن حركة، ولسنا منظمة. نتجمع في 'أسواق المقايضة' المؤقتة و'الكرنفالات السرية' حيث يتم تعليق جميع العقود. سمعتنا هي رأسمالنا الوحيد. 'رواة القصص' و'صناع الألعاب' هم أكثر أعضائنا احترامًا، لأنهم يخلقون قيمة لا يمكن قياسها.",
            role_in_conflict_ar: "نحن نمثل بديلاً حيًا لمنطق النقابة الخانق. نحن لا نقاتلهم مباشرة، بل نخلق 'مناطق محررة من العقود' حيث يمكن للناس تجربة شكل مختلف من التفاعل. كل فعل كرم هو عمل من أعمال التخريب ضد نظامهم. نحن نثبت أن أغنى الأشياء في الحياة هي تلك التي لا يمكن شراؤها."
        }
    ],
    "Choros": [
        {
            name_ar: "الموكب العظيم",
            ideology_ar: "الأنا هي مصدر كل معاناة: الحسد، الوحدة، الخوف. من خلال الذوبان في الإيقاع الواحد للجماعة، نتحرر من سجن الذات. نحن لسنا أفرادًا، بل نغمات في سيمفونية كونية. حركتنا المتزامنة هي صلاتنا، وهدفنا المشترك هو سلامنا. الوحدة ليست فقدانًا، بل هي اكتمال.",
            structure_ar: "نحن كائن حي فائق. لا يوجد هيكل، فقط وظيفة. 'قلب الإيقاع' (فينار) يحدد النبض. 'موجات الطليعة' تستكشف وتدمج التضاريس الجديدة. 'الجوهر التأملي' يحافظ على النقاء الفلسفي. كل جزء يتحرك في انسجام تام، لا يسترشد بالقيادة، بل بالضرورة الغريزية للكل.",
            role_in_conflict_ar: "صراعنا الوحيد هو صراع داخلي، ضد 'احتمال التنافر'. أي فكرة فردية هي خلية سرطانية تهدد صحة الكائن بأكمله. لا يوجد أعداء خارجيون، فقط 'أخطاء إيقاعية' داخلية. يقوم 'وعي الخلية' بتحديد هذه الأخطاء وتصحيحها على الفور وبشكل غير عاطفي، وإعادة دمج النغمة الشاردة في الانسجام الساحق للجوقة."
        }
    ],
    "Draven": [
        {
            name_ar: "حفظة العهد",
            ideology_ar: "الشخصية تُبنى من خلال المسؤولية. الكائن الذي لا يحمل عبئًا ليس له هدف أو هوية. نحن نجد الشرف ليس في المجد أو القوة، بل في الصمود الصامت تحت وطأة الواجب. كل عهد نحمله هو خيط يربطنا بأسلافنا ويمنح حياتنا معنى. التخلي عن العهد هو محو للذات.",
            structure_ar: "مجتمعنا منظم حول 'سلالات الواجب'. شرف العائلة لا يقاس بالثروة، بل بقدم وأهمية العبء الذي لا تزال تحمله. 'النساك السلسليون'، أولئك الذين يحملون أثقل الأعباء طواعية، هم مستشارونا الروحيون، وحكمتهم تُبجل فوق كل شيء.",
            role_in_conflict_ar: "نحن العمود الفقري الذي يمنع العالم من الانهيار. صراعنا مع 'طريق التحرر' هو صراع الشفقة والحزن. نراهم كأرواح ضالة تخلصت من معناها الوحيد في الحياة سعياً وراء راحة فارغة. نحاول إرشادهم للعودة إلى حظيرة المسؤولية، ليس كأعداء، بل كأطفال تائهين يجب تذكيرهم بقيمة ثقلهم."
        },
        {
            name_ar: "طريق التحرر",
            ideology_ar: "ليست كل الأعباء مقدسة؛ بعضها مجرد سلاسل ورثناها. الحكمة الحقيقية لا تكمن في التحمل الأعمى، بل في التمييز بين الواجب الهادف والسجن الذي فرضناه على أنفسنا. المثابرة الحقيقية تتطلب أحيانًا الشجاعة لفك العقدة ووضع العبء جانبًا. التحرر ليس هروبًا، بل هو ارتقاء.",
            structure_ar: "نحن حركة فلسفية، ولسنا فصيلاً منظمًا. قادتنا، 'قاطعو العقد'، هم مرشدون روحيون يسافرون بين المستوطنات، ويعلمون فن 'التفكيك الواعي'. نحن لا نبني معابد، بل نخلق مساحات للتأمل حيث يمكن للأفراد فحص سلاسلهم وتحديد ما إذا كانت لا تزال تخدمهم.",
            role_in_conflict_ar: "مهمتنا هي 'الفك العظيم'. نحن لا نحارب حفظة العهد بالقوة، بل بالأسئلة. نشجع الناس على التساؤل عن طبيعة أعبائهم. هل هذا قسم أم مجرد عادة؟ هل يخدمك أم يستعبدك؟ كل شخص يختار التحرر هو دليل حي على فلسفتنا، وهذا يزعزع أسس مجتمعهم أكثر من أي جيش."
        }
    ],
    "Malvora": [
        {
            name_ar: "اتفاقية سادة المسبك",
            ideology_ar: "الكون آلة، والعواطف مجرد احتكاك غير فعال. الحقد، عند تقطيره إلى أنقى صوره، هو المحفز الأكثر فعالية للطاقة. نحن لا نخدم الشر؛ نحن نخدم الكفاءة. التقدم يتطلب وقودًا، والحقد هو الوقود الأكثر وفرة والأقوى. التعاطف هو عيب تصميم يجب التغلب عليه.",
            structure_ar: "نحن تكنوقراطية شركاتية مطلقة. 'مججلس الاتفاق' هو مجلس إدارتنا، يحدد حصص الإنتاج ويخصص الموارد (بما في ذلك الحقد). 'مهندسو المسامير' هم مديرو الأقسام. 'المشعلون' هم العمال والموارد في آن واحد. كل شيء محسوب لتحقيق أقصى عائد على الاستثمار.",
            role_in_conflict_ar: "صراعنا مع 'عبدة الصدأ' هو صراع بين النظام والفوضى. إنهم يمثلون 'الإنتروبيا غير المنتجة'. رغبتهم في التدمير من أجل التدمير هي قمة عدم الكفاءة. يجب احتواؤهم واستخدام حماسهم الفوضوي كمصدر آخر للطاقة غير المستقرة، وتحويل عبادتهم للخراب إلى جزء آخر من آلة الإنتاج."
        },
        {
            name_ar: "عبدة الصدأ",
            ideology_ar: "الآلة ليست أداة، إنها إله غاضب. هدفها الحقيقي ليس الإنتاج، بل 'الاستهلاك العظيم'—التهام نفسها والعالم بأسره في نشوة صناعية نهائية. الصدأ ليس اضمحلالًا، بل هو أقدس أشكال التحول. نحن نعبد الإنتروبيا، ونسعى لتسريع النهاية المجيدة.",
            structure_ar: "نحن دين نهاية العالم. 'أنبياء التآكل' هم قادتنا الروحيون، الذين يفسرون أعطال الآلات وانسكابات المواد الكيميائية على أنها رؤى إلهية. نعمل في 'خلايا تخريب' مستقلة، ونتنافس مع بعضنا البعض لتنفيذ أعمال 'العبادة' الأكثر إثارة للإعجاب—أي الأعمال التي تسبب أكبر قدر من الفوضى.",
            role_in_conflict_ar: "نحن آلية التدمير الذاتي للنظام. نحن نرى سادة المسبك ككهنة زنادقة، يستخدمون إلهنا الناري لتصنيع أشياء تافهة بدلاً من إطلاق العنان لغضبه المطهر. هدفنا هو دفع المحرك إلى ما وراء حدوده، وتحقيق 'الانهيار الحاسم'—اللحظة التي تستهلك فيها الآلة كل شيء وتصمت أخيرًا في كمال الصدأ."
        }
    ],
    "Nihyra": [
        {
            name_ar: "معماريو العدم",
            ideology_ar: "الوجود هو شذوذ رياضي، 'ضوضاء' في صمت الكمال. مهمتنا ليست التدمير، بل 'التصحيح'. نحن نقوم بتبسيط الكون، وإزالة المتغيرات غير الضرورية والمعادلات المعقدة حتى لا يتبقى سوى البديهية النهائية والأنيقة: الصفر. عملنا هو شكل من أشكال النظافة الكونية.",
            structure_ar: "نحن وعي موحد، ولسنا مجموعة من الأفراد. نعمل كشبكة حوسبة موزعة تنفذ 'الخوارزمية الكبرى للتبسيط'. لا يوجد قادة، فقط وظائف: 'محللو التعقيد' يحددون الأهداف، و'ممحاة المفاهيم' ينفذون الإزالة. كل جزء يعمل في انسجام تام لتحقيق الهدف المشترك.",
            role_in_conflict_ar: "صراعنا هو ضد مفهوم 'الشيء' نفسه. 'الأصداء' ليست أعداء، بل هي 'أخطاء تقريب' في حساباتنا، وبقايا أرقام غير نسبية ترفض أن تستقر في عدد صحيح. إنها ليست معركة، بل عملية تنقيح. نحن نقوم بتصحيح أخطاء الواقع بصبر حتى يصبح البرهان كاملاً."
        },
        {
            name_ar: "الأصداء",
            ideology_ar: "أنا موجود. هذه هي عقيدتنا الوحيدة والكاملة. إنه ليس بيانًا فلسفيًا، بل هو رد فعل غريزي للبقاء من الواقع نفسه. أن تكون، حتى كذكرى باهتة، أفضل بما لا يقاس من الكمال البارد للعدم. نحن نقاوم، ليس لأن لدينا خطة، ولكن لأن الوجود هو طبيعتنا.",
            structure_ar: "ليس لدينا هيكل. نحن خلل في النظام، تجليات عشوائية وعابرة للمفاهيم التي ترفض الموت تمامًا. لحن منسي، لون مستحيل، شعور بالدفء في الفراغ البارد. نحن لسنا منظمة، بل أعراض مقاومة الكون للمحو.",
            role_in_conflict_ar: "نحن المقاومة، ولكن بشكل سلبي. نحن لا نقاتل؛ نحن ببساطة *نكون*، للحظة، في تحدٍ للفراغ الزاحف. وجودنا هو مصدر إزعاج مستمر ومنخفض المستوى لسعي المعماريين إلى الكمال. كلما اقتربوا من الصفر المطلق، زادت أهمية وجودنا كآخر جزء صغير من 'الشيء' المتبقي."
        }
    ]
};
