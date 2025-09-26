export interface BestiaryEntry {
    name: string;
    type: 'creature' | 'flora';
    description: string;
}

export const BESTIARY_DATA: Record<string, BestiaryEntry[]> = {
    "Pyrren": [
        { name: "سائر الصهارة", type: 'creature', description: "Tall, insectoid creatures with obsidian legs that allow them to skate across molten rivers. They herd schools of pure heat and are essential to regulating the thermal currents of the realm." },
        { name: "حارس البازلت", type: 'creature', description: "Golem-like beings whose bodies are a living mosaic of cooling rock patterns. Their emotional state is visible in these patterns; perfect stillness indicates perfect control, while agitated patterns signify inner turmoil." },
        { name: "جناح الجمر", type: 'creature', description: "Bat-like creatures with wings made from membranes of shimmering, weightless ash. They hunt not by sound, but by sensing the uncontrolled emotional heat signatures of their prey." },
        { name: "سمندر اللهب الهادئ", type: 'creature', description: "Small, cool-skinned salamanders that dwell within the great forges. They absorb excess, chaotic heat, preventing explosions. Their presence is a sign of a well-disciplined and safe forge." },
        { name: "سلحفاة اللب الحديدي", type: 'creature', description: "Ancient, slow-moving creatures with shells of pure black iron. It is said that within their shells, they contain a miniature, perfectly stable star of pure energy, a testament to ultimate containment." },
        { name: "زهرة الزجاج", type: 'flora', description: "Crystalline flowers that grow directly on obsidian plains. They collect ambient heat during the day and release it at night as a soft, harmonic hum, acting as the realm's natural chimes." },
        { name: "جذر الجمر", type: 'flora', description: "A root vegetable that grows deep underground near magma veins. It stores immense geothermal energy and is the primary, calorie-rich food source for the Pyrreni, providing both warmth and sustenance." },
        { name: "طحلب السخام", type: 'flora', description: "A velvety black moss that covers cooler rock formations. It purifies the air by absorbing excess carbon and ash, playing a vital role in the ecosystem's delicate balance and ensuring the air remains breathable." }
    ],
    "Somnis": [
        { name: "هائم الذرة", type: 'creature', description: "Jellyfish-like beings that float through the archive's halls, feeding on stray motes of forgotten memories. Their bells show faint, shifting images of the memories they have recently consumed." },
        { name: "كلب الفهرس", type: 'creature', description: "Sleek, silent hunters made of bound vellum that track down contradictory or 'loud' memories that disrupt the archive's silence. They are the immune system of the library." },
        { name: "علقة الهامش", type: 'creature', description: "Tiny, worm-like creatures that live on the edges of pages, consuming only the footnotes, annotations, and marginalia, ensuring only the core, redacted text remains." },
        { name: "ناسج السرد", type: 'creature', description: "Spider-like beings that spin webs from pure narrative thread. They find books whose stories are starting to physically unravel from existence and weave them back together, preserving their physical form but not their content." },
        { name: "حارس المجلد", type: 'creature', description: "Massive, ancient beings that resemble walking lecterns. They are the living guardians of entire sections of the archive, and to pass them, one must offer a memory they are willing to forget." },
        { name: "بتلة الشبح", type: 'flora', description: "Translucent flowers that bloom for only a few hours in the shape of a forgotten concept—a lost invention, a dead language's script. Their scent is said to be the smell of pure nostalgia." },
        { name: "فطر غطاء الحبر", type: 'flora', description: "Fungi that grow on the spines of old books. They can be squeezed to produce an ink that writes words which slowly fade from the page over the course of exactly one day." },
        { name: "شجرة لحاء الرق", type: 'flora', description: "Trees whose bark peels off in perfect, script-ready sheets. They grow in absolute silence, their roots drawing sustenance from the collective weight of forgotten lore that has seeped into the ground." }
    ],
    "Vaelith": [
        { name: "سلطعون المنشور", type: 'creature', description: "Crustaceans with carapaces of pure, flawless crystal. When threatened, they precisely refract light into a single, blinding, disorienting flash. Their ecological role is to clean the mirror plains, consuming any dust that would mar the perfect reflections." },
        { name: "صقر القياس المنطقي", type: 'creature', description: "Birds of prey made of solidified logic, their wings forming sharp, geometric angles. They hunt by identifying logical fallacies in their prey's movements, striking at the exact moment of contradiction." },
        { name: "ثعبان الانكسار", type: 'creature', description: "Serpentine creatures that live in pools of liquid light. They can bend their crystalline bodies at precise angles to focus ambient light into cutting beams, both for defense and for carving their homes." },
        { name: "غول البديهية", type: 'creature', description: "Guardians formed from fundamental truths given physical shape. They are nearly indestructible unless one can present them with a true paradox, which causes them to temporarily destabilize." },
        { name: "المراقب الذي لا يرمش", type: 'creature', description: "Floating, multi-faceted crystalline orbs that act as extensions of the Axiomatic Court's perception. They see only objective reality, and their recordings of events are considered infallible evidence." },
        { name: "زهرة العدسة", type: 'flora', description: "Flowers whose petals are perfectly formed, biological lenses. They track Vaelith's central star, focusing its light onto the ground to incubate light-sensitive crystal seeds." },
        { name: "جذر الحقيقة", type: 'flora', description: "A plant whose root system grows in a perfect geometric lattice underground. Consuming a small part of it is said to make a person physically incapable of speaking a lie for one hour." },
        { name: "طحلب التركيز", type: 'flora', description: "A type of moss that grows in perfect, shimmering fractal patterns. It absorbs ambient, chaotic light and re-emits it as a single, pure, coherent beam, acting as a natural laser." }
    ],
    "Lureth": [
        { name: "عثة الهمس", type: 'creature', description: "Moths whose shimmering wing patterns form hypnotic, alluring illusions of the viewer's deepest desires. The dust from their wings is a powerful social lubricant and a dangerous component in illusion-craft." },
        { name: "عفريت الميثاق", type: 'creature', description: "Small, mischievous gremlins made of sealing wax and parchment. They are drawn to the act of making a bargain, and serve as unseen witnesses who remember every clause and delight in tormenting those who break their word." },
        { name: "جعران مذهب", type: 'creature', description: "Beetles with shells of pure, gleaming gold. They are drawn to the psychic scent of intense greed, making them excellent, if unsubtle, trackers for debt collectors and the Gilded Syndicate." },
        { name: "السائر الحريري", type: 'creature', description: "Elegant, spider-like creatures that trail threads of incredibly strong, near-invisible silk. Walking through their paths can feel like making an unspoken promise, and the silk is harvested to weave binding contracts." },
        { name: "كلب الصفقات", type: 'creature', description: "Canine beasts that hunt not by scent of flesh, but by the 'scent' of an unfulfilled contract. Their howls sound like the lament of broken promises and can instill deep anxiety in anyone with an outstanding debt." },
        { name: "اللوتس المذهب", type: 'flora', description: "A flower that promises an intoxicatingly beautiful scent but only releases it once a single drop of blood—a small sacrifice—is given to the thorns at its base." },
        { name: "كرمة الإغراء", type: 'flora', description: "A climbing plant that grows a fruit which, to the eater, tastes exactly like whatever they desire most. However, the fruit is utterly without nutritional value, a metaphor for empty promises." },
        { name: "شجرة ورقة العقد", type: 'flora', description: "A tree whose large, tough, leathery leaves are the preferred material for writing magically binding contracts. Once a contract is written on a leaf, the leaf cannot be burned or torn until the terms are met." }
    ],
    "Choros": [
        { name: "خنفساء الموكب", type: 'creature', description: "Large, grey insects that march in perfectly straight, synchronized lines across the plains. A single beetle moving out of step is immediately and dispassionately cannibalized by its peers, ensuring the perfection of the procession." },
        { name: "السرب التوافقي", type: 'creature', description: "A hive mind of tiny, flying insects that collectively create a constant, low, resonant hum. The frequency of this hum enforces mental conformity and dampens individualistic thought in a wide area." },
        { name: "كلب الإيقاع", type: 'creature', description: "Predators made of interlocking plates that hunt by sensing arrhythmic movements. They are functionally blind to any creature that is either perfectly still or moving in time with the realm's fundamental pulse." },
        { name: "الكركي المردد", type: 'creature', description: "Tall, slender, bird-like creatures that do not have their own call. Instead, they perfectly mimic the pulse of the Metronome Spires, their synchronized calls amplifying the signal of conformity across the plains." },
        { name: "الوحل المدمج", type: 'creature', description: "A vast, slow-moving slime mold that covers parts of the plains. It absorbs any organic creature that cannot match its slow, pulsing rhythm, incorporating its biomass into the silent, unthinking collective." },
        { name: "عشب الشبكة", type: 'flora', description: "A species of tough, grey grass that grows in perfect, evenly spaced tufts, creating a natural, living grid across the entire landscape." },
        { name: "برعم الرتابة", type: 'flora', description: "A pale, leafless plant. Every sprout in a given field is genetically identical and grows to the exact same height before ceasing all growth simultaneously, creating a perfectly uniform field." },
        { name: "قصب الرنين", type: 'flora', description: "Hollow reeds that grow in concentric circles around the Metronome Spires. They vibrate in perfect sympathy with the spires' pulse, amplifying and broadcasting the signal of conformity." }
    ],
    "Draven": [
        { name: "سائر الحزن", type: 'creature', description: "Towering, mournful, six-legged creatures that carry the petrified remains of their ancestors on their backs. This is a self-imposed, hereditary burden, and their long necks are permanently bowed from the weight." },
        { name: "سلحفاة جيود العهد", type: 'creature', description: "Ancient tortoises whose shells grow new crystalline layers for every promise or oath they witness. The oldest among them carry immense, beautiful, and impossibly heavy shells of solidified responsibility." },
        { name: "عثة المسؤولية", type: 'creature', description: "Moths whose wings are as heavy and dense as slate. They can barely fly, and their short, laborious, fluttering journeys are a celebrated symbol of performing one's duty despite extreme difficulty." },
        { name: "دودة المرساة", type: 'creature', description: "Massive, slow-moving worms that burrow through the unstable earth, anchoring loose rock and preventing landslides. They silently take on the burden of the land's geological stability." },
        { name: "الحمّال الصامت", type: 'creature', description: "Stoic, ape-like beings who willingly seek out and carry the burdens of others, whether they be physical rocks or symbolic markers of guilt, until they collapse from exhaustion. It is the highest calling in their culture." },
        { name: "شوك التاج", type: 'flora', description: "A thorny, metallic plant that grows in the shape of a discarded crown. It is a constant, painful reminder of abdicated responsibility and the duties left undone." },
        { name: "زهرة الصبر", type: 'flora', description: "A flower that takes a full century to gather the energy to blossom, only to remain open for a single, quiet day. Its entire existence is an exercise in profound endurance and perseverance." },
        { name: "شجرة اللحاء الحجري", type: 'flora', description: "Trees with bark as heavy and dense as granite. They grow agonizingly slowly, but are nearly impossible to fell, embodying the virtue of unyielding fortitude." }
    ],
    "Malvora": [
        { name: "الخابط التروسي", type: 'creature', description: "Insectoid machines that consume scrap metal and slag. They refine these materials within their furnace-like bodies, excreting perfect, standardized gears and cogs for the realm's great forges." },
        { name: "دبور الحقد", type: 'creature', description: "Wasps that inject a complex biochemical venom which doesn't poison, but induces intense paranoia and aggression in the victim, making allies turn on each other. Their hives are made of sharpened metal shavings." },
        { name: "كلب الخبث", type: 'creature', description: "Canine predators made of molten industrial waste held together by a malevolent, electromagnetic will. They hunt by sensing inefficiency and waste, which they are compelled to violently recycle." },
        { name: "علقة العقد", type: 'creature', description: "Mechanical leeches that attach to war machines, feeding on the negative emotional energy (hatred, fear) of the pilot to repair their own host machine. They turn battlefield morale into armor." },
        { name: "سمندر الأفران", type: 'creature', description: "Reptilian creatures that live within the industrial furnaces, consuming coal and raw spite. They are the living pilot lights of the forges, exhaling jets of superheated, toxic gas to regulate temperature." },
        { name: "كرمة الأسلاك الشائكة", type: 'flora', description: "A metallic, vine-like plant covered in industrial barbs that grows with terrifying speed over structures. It acts as a natural defense, and actively corrodes any metal it touches that is not of Malvoran origin." },
        { name: "زهرة الزيت", type: 'flora', description: "A sickly, iridescent flower that grows in pools of industrial runoff. It produces a highly flammable, viscous nectar that is both a potent fuel and a deadly corrosive." },
        { name: "جذر الكلنكر", type: 'flora', description: "A plant with a powerful root system that can break down rock and industrial slag, leaching out pure, refined ore in the process. It is essential to Malvora's relentless mining and production operations." }
    ],
    "Nihyra": [
        { name: "العثة الهندسية", type: 'creature', description: "Moths whose flight paths are not random, but trace perfect, invisible geometric shapes—squares, triangles, circles. They do not feed; they simply enact mathematical principles until their energy is spent and they vanish." },
        { name: "هلام العدم", type: 'creature', description: "Gelatinous, perfectly transparent creatures that drift silently through the void. They absorb any sound or energy they encounter, converting it into perfect, information-dead silence within their bodies." },
        { name: "وحش البديهية", type: 'creature', description: "A singular, crystalline creature that is the physical manifestation of a core mathematical axiom (e.g., 'A straight line is the shortest distance between two points'). It cannot be killed, only disproven by presenting it with a situation where its axiom fails." },
        { name: "كركي الهدوء", type: 'creature', description: "Elegant, silent cranes that create zones of absolute silence with their wing beats. They are seen as the physical agents of Aevyros's will, calmly erasing sound from existence." },
        { name: "خدم المكعبات", type: 'creature', description: "Perfectly cubic beings that move by unfolding and refolding their sides. They do not build, but rather organize all matter they encounter into perfect, information-dead cubes, acting as the ground troops of simplification." },
        { name: "زهرة الفراغ", type: 'flora', description: "A flower with petals made of pure absence. It does not reflect light, creating a small, disturbing hole in one's vision. It feeds on complexity, slowly simplifying the area around it." },
        { name: "طحلب الصمت", type: 'flora', description: "A perfectly white, smooth moss that absorbs all vibration. It grows in areas where a sound has been erased, a beautiful scar marking a victory for silence." },
        { name: "شجرة المعادلة", type: 'flora', description: "A tree whose branches grow in perfect, fractal patterns that represent a fundamental mathematical truth. It bears no fruit, only the silent, sterile beauty of pure logic." }
    ]
};