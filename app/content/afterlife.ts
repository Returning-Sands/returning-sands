/**
 * "Returning Sands: An Afterlife" (Access Art Space, Cairo, 18 to 20 Dec 2026).
 * Exhibition guide for the /afterlife page, reached from the QR code at the
 * show. Essay and artist biographies are transcribed from the exhibition
 * booklet (RS TO PRINT A4-2.pdf); the artworks from the artworks list
 * (ARTWOKRS LIST_ RS_ An Afterlife01.pdf). Keep the artists' wording as is.
 *
 * Artwork details stay in English in both editions, as in the list.
 */

export type AfterlifeLocale = "en" | "ar";

export type AfterlifeArtist = {
  /** Non-translatable anchor id. */
  readonly id: string;
  readonly name: { readonly en: string; readonly ar: string };
  readonly bio: { readonly en: readonly string[]; readonly ar: readonly string[] };
};

export type AfterlifeWork = {
  /** Number on the gallery wall label. */
  readonly n: number;
  /** AfterlifeArtist id. */
  readonly artist: string;
  readonly title?: string;
  readonly details: string;
  /** Null when the list gives no price. */
  readonly price: string | null;
};

export const afterlifeUi = {
  en: {
    pageTitle: "Returning Sands: An Afterlife · Exhibition guide",
    pageDescription:
      "Exhibition guide for Returning Sands: An Afterlife at Access Art Space, Cairo, 18 to 20 December 2026: curatorial essay, artists and artworks.",
    kicker: "Exhibition guide",
    title: "Returning Sands: An Afterlife",
    dates: "18 to 20 December 2026",
    venue: "Access Art Space, 10 Al Nabrawi, off Champollion St, Cairo",
    curator: "Curated by Reem Aljeally",
    jump: { essay: "Essay", artists: "Artists", works: "Artworks" },
    essayHeading: "About the exhibition",
    artistsHeading: "Artists",
    worksHeading: "Artworks",
    salesNote:
      "All artwork sales, and any donations to the artists, are arranged directly with the artists themselves.",
    contactLead: "For more details, email",
    priceOnRequest: "Price on request",
    booklet: "Download the exhibition booklet (PDF, English and Arabic)",
    languageSwitch: { href: "/ar/afterlife", label: "العربية" },
    support: "Presented with Access Art Space, with the support of the British Council.",
    website: "Returning Sands website",
    instagram: "Instagram",
    workAlt: "Artwork {n} by {artist}",
  },
  ar: {
    pageTitle: "عودة الرمال: حياة أخرى · دليل المعرض",
    pageDescription:
      "دليل معرض «عودة الرمال: حياة أخرى» في Access Art Space بالقاهرة، 18 إلى 20 ديسمبر 2026: النص القيّمي والفنانون والأعمال.",
    kicker: "دليل المعرض",
    title: "عودة الرمال: حياة أخرى",
    dates: "18 إلى 20 ديسمبر 2026",
    venue: "\u2066Access Art Space\u2069، شارع النبراوي رقم 10، متفرّع من شارع شامبليون، القاهرة",
    curator: "المعرض من تنسيق ريم الجعيلي",
    jump: { essay: "النص", artists: "الفنانون", works: "الأعمال" },
    essayHeading: "عن المعرض",
    artistsHeading: "الفنانون",
    worksHeading: "الأعمال الفنية",
    salesNote: "تتم جميع مبيعات الأعمال الفنية، وأي تبرعات للفنانين، مباشرةً مع الفنانين أنفسهم.",
    contactLead: "للمزيد من التفاصيل، راسلونا على",
    priceOnRequest: "السعر عند الطلب",
    booklet: "حمّل كتيّب المعرض (PDF، بالعربية والإنجليزية)",
    languageSwitch: { href: "/afterlife", label: "English" },
    support: "بالتعاون مع \u2066Access Art Space\u2069، وبدعم من المجلس الثقافي البريطاني.",
    website: "موقع عودة الرمال",
    instagram: "إنستغرام",
    workAlt: "العمل رقم {n} للفنان {artist}",
  },
} as const;

export const afterlifeEssay: { readonly en: readonly string[]; readonly ar: readonly string[] } = {
  en: [
    "The group exhibition Returning Sands: An Afterlife brings together works by Sudanese and Egyptian contemporary artists to examine the complex relationship between displacement, memory, materiality and return. Situated within the intersections of historical and contemporary Sudanese cultural and socio-political scenes as well as discourses around heritage, materiality and commercialisation, the exhibition examines the idea of return further than movement towards a point of origin and through an unsettled process shaped by time, memory, materiality and transformation.",
    "Returning Sands: An Afterlife emerges from two significant moments in Sudan’s ongoing war that erupted in April 2023: the anticipated and ongoing return of displaced civilians to Sudan and specifically the capital Khartoum after its liberation by the Sudanese Army Forces in 2025, and the return of more than 500 Sudanese artefacts, looted during the war from the National Museum of Sudan, in early 2026. Although these movements involve fundamentally different forms of displacement, they bring into focus a shared set of questions concerning uprooting, belonging and historical continuity.",
    "The notion of the afterlife provides a framework for considering the implications of rupture and the passage of time on our understanding of meaning and the shaping of an identity that persists beyond displacement, destruction and commercialisation. In this positioning, material remains an active evidence and resource through which alternative relationships with home, history and belonging can be imagined. The artworks in this exhibition negotiate absence and presence in temporality, collective memory, reconstruction of narratives and propose possibilities beyond the conditions of the present.",
    "Here, the understanding of return moves beyond geographical movement or acts of restoration, it is an ongoing approach of internal negotiation between past, present and future. Central to this inquiry is the relationship between material culture and lived experience, considering how objects, images, fragments, personal belongings and surroundings accumulate meanings through their circulation, preservation and encounters with different environments. The artists in this exhibition consider the everyday practices through which people maintain relationships with absent places and adapt to new environments; through acts of observation, collective remembering and gestures that sustain cultural knowledge and personal histories in exile. Returning Sands: An Afterlife explores the intermediate space between rupture and return, the transformations that occur within exile and the constant reconstruction of experience and identity.",
  ],
  ar: [
    "يطرح المعرض الجماعي عودة الرمال: حياةٌ أخرى أعمالاً لفنانين وفنانات معاصرين من السودان ومصر، لاستكشاف العلاقة المعقّدة بين النزوح والذاكرة والمادية والعودة. انطلاقاً من تقاطعات المشهد الثقافي والاجتماعي والسياسي السوداني، تاريخياً ومعاصراً، ومن السياقات المرتبطة بالتراث والمادية والتسليع التجاري، يتناول المعرض مفهوم العودة بما يتجاوز الحركة باتجاه نقطة الأصل، بوصفها عملية غير مستقرة تتشكّل عبر الزمن والذاكرة والمادة والتحوّل.",
    "يتشكل معرض عودة الرمال: حياةٌ أخرى من لحظتين مفصليتين في سياق الحرب المستمرة في السودان، التي اندلعت في أبريل ٢٠٢٣: الأولى، العودة المرتقبة والمتواصلة للمدنيين النازحين إلى السودان، وتحديداً إلى العاصمة الخرطوم، عقب استعادتها بواسطة القوات المسلحة السودانية في عام ٢٠٢٥. والثانية، عودة أكثر من ٥٠٠ قطعة أثرية سودانية، نُهبت من المتحف القومي السوداني، في مطلع عام ٢٠٢٦. وعلى الرغم من اختلاف طبيعة الحركة في هذين السياقين اختلافاً جوهرياً، فإنهما يطرحان مجموعة مشتركة من التساؤلات حول الاقتلاع والانتماء والاستمرارية التاريخية.",
    "يتيح مفهوم الحياة الأخرى (\u2066Afterlife\u2069) إطاراً للتفكير في تداعيات الانقطاع ومرور الزمن على فهمنا للمعنى، وعلى تشكّل هوية تستمر وتتبدّل بما يتجاوز النزوح والدمار والتسليع التجاري. وضمن هذا التصوّر، تظل المادة شاهداً حياً ومصدراً فاعلاً يمكن من خلاله تخيّل علاقات بديلة مع الوطن والتاريخ والانتماء. تتفاوض الأعمال الفنية المشاركة في المعرض مع مفاهيم الغياب والحضور ضمن أبعاد زمنية متعددة، والذاكرة الجمعية، وإعادة بناء السرديات، كما تقترح إمكانات تتجاوز شروط الواقع الراهن.",
    "هنا، يتجاوز فهم العودة الحركة الجغرافية أو أفعال الاستعادة والترميم، ليصبح مساراً مستمراً من التفاوض الداخلي بين الماضي والحاضر والمستقبل. ويتمحور هذا التساؤل حول العلاقة بين الثقافة المادية والتجربة المعاشة، من خلال النظر في الكيفية التي تكتسب بها الأشياء والصور والشذرات والمقتنيات الشخصية والمحيط المادي دلالات متجددة عبر تداولها وصونها واحتكاكها ببيئات مختلفة. ويتأمل الفنانون والفنانات المشاركون في المعرض الممارسات اليومية التي يحافظ من خلالها الأفراد على صلاتهم بأماكن غائبة، ويتكيفون مع بيئات جديدة؛ وذلك عبر أفعال المراقبة والتذكّر الجماعي والإيماءات التي تسهم في صون المعرفة الثقافية والتواريخ الشخصية في المنفى. يستكشف معرض عودة الرمال: حياةٌ أخرى المساحة البينية بين الانقطاع والعودة، والتحوّلات التي تحدث في سياق المنفى، وإعادة التشكيل المستمرة للتجربة والهوية.",
  ],
};

/** In booklet order (alphabetical by first name). */
export const afterlifeArtists: readonly AfterlifeArtist[] = [
  {
    id: "ahmed-shawky-hassan",
    name: { en: "Ahmed Shawky Hassan", ar: "أحمد شوقي حسن" },
    bio: {
      en: [
        "Ahmed Shawky Hassan is an artist, curator, and author, born in 1989 in Ismailia, Egypt. His research-based practice explores how historical and contemporary narratives shape dominant perceptions of art, questioning the forms of authority that consolidate them within contemporary art. He works across text, video, photography, drawing, sculptural objects, installation and artists’ books.",
        "In 2024 he received the Egyptian Ministry of Culture’s State Encouragement Award for his book The Video Museum (2020). He is also the author of the novel The Collapse of the Contemporary Art Factory (2022), supported by AFAC. His grants include Pro Helvetia research trips to Switzerland (2018, 2025) and a residency at the Cité Internationale des Arts, Paris (2017), and in 2025 he curated the book Care Storehouses.",
        "His solo exhibitions include Contemporary Art as Contemporary Art at the Contemporary Image Collective (CIC), Cairo (2025), +99 Free Art Objects at Cairo Gallery (2025) and An Object Resembling an Artwork at Townhouse Gallery (2017). He has given lectures and workshops on art writing at the American University in Cairo, the Diriyah Contemporary Art Biennale and the Islamic Arts Biennale in Jeddah.",
      ],
      ar: [
        "أحمد شوقي حسن فنان وقيّم فني ومؤلف، وُلد عام 1989 في الإسماعيلية، مصر. تستكشف ممارسته الفنية القائمة على البحث تأثير السرديات التاريخية والمعاصرة في تشكيل التصورات السائدة حول الفن. وتنشغل مشاريعه بتتبّع تداول هذه السرديات وانتشارها داخل حقل الفن المعاصر، متسائلًا عن أشكال السلطة التي تسهم في ترسيخها. يعمل عبر وسائط متعددة تشمل النصوص والفيديو والتصوير الفوتوغرافي والرسوم والمجسمات والتركيبات الفنية وكتب الفنانين.",
        "حصل عام 2024 على جائزة الدولة التشجيعية من وزارة الثقافة المصرية عن كتابه «متحف الفيديو» (2020). كما صدرت له رواية «انهيار مصنع الفن المعاصر» (2022) بدعم من الصندوق العربي للثقافة والفنون (آفاق)، ونشرتها دار المحروسة. ونال عدة منح دولية، منها رحلتان بحثيتان إلى سويسرا بدعم من بروهلفتسيا (2018 و2025)، وإقامة فنية في المدينة الدولية للفنون بباريس (2017). وعمل قيّمًا فنيًا لكتاب «مخازن الرعاية» (2025).",
        "أقام شوقي عددًا من المعارض الفردية، منها «الفن المعاصر كفن معاصر» في مركز الصورة المعاصرة بالقاهرة (2025)، و«+99 قطعة فنية مجانية» في كايرو جاليري بالقاهرة (2025)، و«معرض» في مؤسسة أرض للفنون بالقاهرة (2023)، و«مُنتَج يشبه قطعة فنية» في جاليري تاون هاوس بالقاهرة (2017). كما قدّم محاضرات وورش عمل ودروسًا متخصصة حول الكتابة الفنية وممارسات الفن المعاصر في عدد من المؤسسات والفعاليات الفنية والأكاديمية، من بينها الجامعة الأمريكية بالقاهرة، وبينالي الدرعية للفن المعاصر بالرياض، وبينالي الفنون الإسلامية بجدة.",
      ],
    },
  },
  {
    id: "ahmed-qabel",
    name: { en: "Ahmed Qabel", ar: "أحمد قابل" },
    bio: {
      en: [
        "Ahmed Qabel is an Egypt-based documentary photographer. His first project, Cairo Return, received a grant from the Arab Documentary Photography Program (ADPP) of the Arab Fund for Arts and Culture (AFAC) in 2021 and won the Canon Student Development Programme in 2023. His second long-term project, The Land, received the 2026 ADPP Alumni Fellowship.",
        "His work has been exhibited at Roznama 8, organised by Medrar and the Contemporary Image Collective (CIC) in Cairo (2021), and at Africa Foto Fair in Côte d’Ivoire (2023). He has worked with the Financial Times, Muwatin Media Network and Airbnb.",
      ],
      ar: [
        "أحمد قابل مصوّر وثائقي مقيم في مصر. حصل مشروعه الأول «القاهرة، عودة» على منحة من البرنامج العربي للتصوير الوثائقي التابع للصندوق العربي للثقافة والفنون (آفاق) عام 2021، وفاز ببرنامج كانون لتطوير الطلاب عام 2023. ونال مشروعه الطويل الثاني «الأرض» زمالة خرّيجي البرنامج العربي للتصوير الوثائقي لعام 2026.",
        "عُرضت أعماله في «روزنامة 8» التي نظّمتها مؤسسة مدرار ومركز الصورة المعاصرة (\u2066CIC\u2069) في القاهرة (2021)، وفي معرض أفريقيا فوتو فير في كوت ديفوار (2023). وتعاون مع فاينانشال تايمز، وشبكة مواطن الإعلامية، وإير بي إن بي.",
      ],
    },
  },
  {
    id: "awab-elmisbah",
    name: { en: "Awab Elmisbah", ar: "أوّاب المصباح" },
    bio: {
      en: [
        "Awab Elmisbah is a Sudanese photographer from Omdurman, currently studying Business Administration at the University of Science and Technology. He began his photography journey in 2015, documenting everyday life and Sudanese communities through street photography, portraiture and visual storytelling.",
        "His practice explores human and social narratives, documenting the transformations experienced by individuals and communities. He has worked on several visual storytelling projects addressing humanitarian and social issues. His ongoing personal project explores displacement, loss and the psychological impact of war, using photography as a means of preserving memory and telling human stories.",
      ],
      ar: [
        "أوّاب المصباح مصوّر فوتوغرافي سوداني من أم درمان، يدرس إدارة الأعمال في جامعة العلوم والتقانة. بدأ رحلته مع التصوير عام 2015، موثّقًا الحياة اليومية والمجتمعات السودانية عبر تصوير الشارع والبورتريه والسرد البصري.",
        "تستكشف ممارسته الفنية السرديات الإنسانية والاجتماعية، موثّقةً التحولات التي يعيشها الأفراد والمجتمعات. عمل على عدة مشاريع للسرد البصري تتناول قضايا إنسانية واجتماعية. ويستكشف مشروعه الشخصي الجاري النزوح والفقد والأثر النفسي للحرب، متخذًا من التصوير وسيلةً لحفظ الذاكرة ورواية الحكايات الإنسانية.",
      ],
    },
  },
  {
    id: "duha-muhammed",
    name: { en: "Duha Muhammed", ar: "ضحى محمد" },
    bio: {
      en: [
        "Duha Muhammed is a Sudanese visual artist who began her journey as an industrial designer. She has been practising photography for over a decade.",
        "Through her photographs, Duha explores her inner world, trying to analyse the world from within herself. Her work mostly revolves around emotions, thoughts and mental states, seeking a visual interpretation of her ever-wondering mind in her ever-wandering world.",
        "She has taken part in group exhibitions in Khartoum, Cairo and Arles, France, and has curated and co-curated photography exhibitions in both Sudan and France.",
      ],
      ar: [
        "ضحى محمد فنانة بصرية سودانية بدأت رحلتها مصمّمةً صناعية، وتمارس التصوير الفوتوغرافي منذ أكثر من عقد.",
        "من خلال صورها، تستكشف ضحى عالمها الداخلي، محاوِلةً تحليل العالم عبر منظور ذاتي. يدور عملها في الغالب حول المشاعر والأفكار والحالات الذهنية، ساعيًا إلى تأويل بصري لعقلٍ لا يكفّ عن التساؤل، في عالمٍ لا يكفّ عن الترحال.",
        "شاركت في معارض جماعية في الخرطوم والقاهرة وآرل بفرنسا، كما نظّمت وشاركت في تنظيم معارض للتصوير الفوتوغرافي في السودان وفرنسا.",
      ],
    },
  },
  {
    id: "laila-adam",
    name: { en: "Laila Adam", ar: "ليلى آدم" },
    bio: {
      en: [
        "Dr. Laila Mokhtar Ahmed Adam is an Associate Professor of Ceramics at the College of Fine and Applied Arts, Sudan University of Science and Technology. Since 1999 her academic and professional experience has encompassed the teaching and artistic practice of ceramics as both an academic discipline and an expressive art form.",
        "Her artistic practice explores Sudanese cultural identity, collective memory, and historical and human roots, with a particular interest in Nubian ceramics as a visual and cultural space that carries profound meanings of human expression.",
        "Her work is rooted in reinterpreting traditional cultural elements and visual symbols and reimagining them through contemporary artistic perspectives. She seeks to move beyond the functional boundaries of ceramic objects, transforming material, form, texture and the human face into expressive tools through which she explores memory, identity and human transformations.",
      ],
      ar: [
        "د. ليلى مختار أحمد آدم أستاذة مشاركة في الخزف بكلية الفنون الجميلة والتطبيقية، جامعة السودان للعلوم والتكنولوجيا. تمتد خبرتها الأكاديمية والمهنية منذ عام 1999، وتشمل تدريس الخزف وممارسته فنيًا بوصفه تخصصًا أكاديميًا وفنًا تعبيريًا في آن.",
        "تستكشف ممارستها الفنية الهوية الثقافية السودانية والذاكرة الجمعية والجذور التاريخية والإنسانية، مع اهتمام خاص بالخزف النوبي بوصفه فضاءً بصريًا وثقافيًا يحمل معاني عميقة للتعبير الإنساني.",
        "تنطلق أعمالها من إعادة تأويل العناصر الثقافية التقليدية والرموز البصرية، وإعادة تخيّلها من منظور فني معاصر. وتسعى إلى تجاوز الحدود الوظيفية للقطعة الخزفية، محوّلةً الخامة والشكل والملمس والوجه الإنساني إلى أدوات تعبيرية تستكشف من خلالها الذاكرة والهوية والتحولات الإنسانية.",
      ],
    },
  },
  {
    id: "hiba-alamin",
    name: { en: "Hiba Alamin", ar: "هبة الأمين" },
    bio: {
      en: [
        "Hiba Alamin is a Sudanese visual artist who graduated from the College of Fine Arts at Sudan University, where she studied Graphic Design.",
        "Her artworks combine abstraction and expressionism, using colours and shapes to express deep human emotions. She studies women in different states and creates a connection between them and the psychology of sunflowers, mimicking their vital nature. She also draws inspiration from Sudanese and African culture through various symbols. Through her art, she seeks to create an emotional and intellectual interaction with the viewer.",
        "She has exhibited in group exhibitions in Khartoum, including the UNDP workshop exhibition Freedom, Peace and Justice (2019), the International Women’s Day exhibition at the Salon of Creativity (2021) and the Feminist Open Day group exhibition (2022).",
      ],
      ar: [
        "هبة الأمين فنانة بصرية سودانية، تخرّجت في كلية الفنون الجميلة بجامعة السودان، حيث درست التصميم الجرافيكي.",
        "تجمع أعمالها بين التجريد والتعبيرية، مستخدمةً الألوان والأشكال للتعبير عن مشاعر إنسانية عميقة. تدرس المرأة في حالاتها المختلفة، وتنسج صلةً بينها وبين سيكولوجية زهرة عبّاد الشمس، محاكيةً طبيعتها النابضة بالحياة. كما تستلهم الثقافة السودانية والأفريقية عبر رموز متنوعة. وتسعى من خلال فنها إلى خلق تفاعل عاطفي وفكري مع المتلقي.",
        "عرضت أعمالها في عدة معارض جماعية في الخرطوم، منها معرض ورشة برنامج الأمم المتحدة الإنمائي «حرية، سلام وعدالة» (2019)، ومعرض اليوم العالمي للمرأة في صالون الإبداع (2021)، والمعرض الجماعي لليوم النسوي المفتوح (2022).",
      ],
    },
  },
  {
    id: "mahmoud-talaat",
    name: { en: "Mahmoud Talaat", ar: "محمود طلعت" },
    bio: {
      en: [
        "Mahmoud Talaat is an Egyptian visual artist who graduated from the Painting Department at the Faculty of Fine Arts, Helwan University, in 2020. His practice is rooted in the relationship between image, memory and place.",
        "He works with images he captures in the spaces he moves through (streets, alleys and everyday environments), then deconstructs and reconstructs them through drawing and manual intervention, so that different moments, places and emotional states exist together in a single work.",
        "In 2023 he represented North Africa in Afreximbank’s Art Across Borders project, shown at ArtX Lagos and REA Art Fair in Milan, and held his first solo exhibition, REM, at Ubuntu Art Gallery. In 2024 he completed a Goethe-Institut residency in Leipzig as a winner of the Roznama Competition. He also received an award from EUNIC at Sard during Cairo Photo Week. His second solo exhibition, There, Man Walks Through Forests of Symbols, followed at Ubuntu Gallery in 2025.",
      ],
      ar: [
        "محمود طلعت فنان بصري مصري، تخرّج في قسم التصوير بكلية الفنون الجميلة، جامعة حلوان، عام 2020. تتجذّر ممارسته في العلاقة بين الصورة والذاكرة والمكان.",
        "يعمل على صور يلتقطها من الأماكن التي يتنقّل فيها، الشوارع والأزقة والبيئات اليومية، ثم يفكّكها ويعيد بناءها عبر الرسم والتدخل اليدوي، فتتعايش لحظات وأماكن وحالات شعورية مختلفة داخل العمل الواحد.",
        "في عام 2023 مثّل شمال أفريقيا في مشروع «فن عبر الحدود» برعاية أفريكسيم بنك، الذي عُرض في آرت إكس لاغوس ومعرض ريا للفنون في ميلانو، وأقام معرضه الفردي الأول «\u2066REM\u2069» في أوبونتو آرت جاليري. وفي 2024 أتمّ إقامة فنية في لايبزيغ بدعم من معهد غوته بوصفه أحد الفائزين في مسابقة روزنامة. كما نال جائزة من شبكة \u2066EUNIC\u2069 في «سرد» ضمن أسبوع القاهرة للصورة. وفي 2025 أقام معرضه الفردي الثاني «هناك، يعبر الإنسان غاباتٍ من الرموز» في أوبونتو آرت جاليري.",
      ],
    },
  },
  {
    id: "mozafar-ramadan",
    name: { en: "Mozafar Ramadan", ar: "مظفّر رمضان" },
    bio: {
      en: [
        "Mozafar Ramadan is a Sudanese visual artist and writer interested in the literature of art in Sudan. He graduated from the Painting Department at the College of Fine and Applied Arts, Sudan University, in October 2007.",
        "He is currently working on the meanings that occupy every place and distinguish it from others, adopting “the semiotics of space” as a structure that can be worked on and linked to what is real or imagined.",
      ],
      ar: [
        "مظفّر رمضان فنان بصري وكاتب سوداني، مهتم بأدب الفن في السودان. تخرّج في قسم التلوين بكلية الفنون الجميلة والتطبيقية، جامعة السودان، في أكتوبر 2007.",
        "يعمل حاليًا على المعاني التي تسكن كل مكانٍ وتميّزه عمّا سواه، متبنّيًا «سيميائية المكان» بنيةً يمكن الاشتغال عليها وربطها بما هو واقعي أو متخيَّل.",
      ],
    },
  },
  {
    id: "siddig-alhadi",
    name: { en: "Siddig Alhadi", ar: "صدّيق الهادي" },
    bio: {
      en: [
        "Siddig Alhadi is a Sudanese ethnographic photographer and filmmaker. He is a sociology and anthropology graduate and a student of the Sudan Film Institute. Passionate about photography and visual archiving, he focuses on visual anthropology and its impact on art, culture and society.",
        "He began his documentary photography career during the December 2019 revolution, which deepened his interest in filmmaking, particularly anthropology. He took part in the film To You, My Country, Peace, screened at the Ismailia International Festival for Short Documentary Films. Through his artistic work and research, he seeks to understand the dynamics of Sudanese society and visually reflect its social narratives.",
      ],
      ar: [
        "صدّيق الهادي مصوّر وصانع أفلام إثنوغرافي سوداني، تخرج من قسم علم الاجتماع والأنثروبولوجيا، ودرس كذلك في معهد السودان للسينما. شغوف بالتصوير والأرشفة البصرية، ويركّز على الأنثروبولوجيا البصرية وأثرها في الفن والثقافة والمجتمع.",
        "بدأ مسيرته في التصوير الوثائقي خلال ثورة ديسمبر 2019، التي عمّقت اهتمامه بصناعة الأفلام، ولا سيما الأنثروبولوجية منها. شارك في فيلم «إليكِ يا بلادي السلام» الذي عُرض في مهرجان الإسماعيلية الدولي للأفلام التسجيلية والقصيرة. ويسعى من خلال عمله الفني وبحثه إلى فهم ديناميات المجتمع السوداني وعكس سردياته الاجتماعية بصريًا.",
      ],
    },
  },
  {
    id: "tibian-bahari",
    name: { en: "Tibian Bahari", ar: "تبيان بحاري" },
    bio: {
      en: [
        "Tibian Bahari is a self-taught multidisciplinary conceptual artist whose practice examines the terrains of identity, geography and politics. Rooted in intuition and research, her work navigates the spiritual and emotional landscapes that shape Sudan and its diaspora. A graduate in International Relations from the University of Sharjah, she approaches art as an investigative framework bridging land, embodiment and the unseen.",
        "Working across textiles, printmaking, installation, performance and land art, she charts topographies of displacement, belonging and transformation, drawing on oral history, mapping traditions and spiritual cosmology to create works that are both documentation and invocation. She has exhibited across Sudan, the UAE, Saudi Arabia, Qatar, Egypt, Uganda, Kenya, Brussels and New York.",
        "Beyond the studio, she leads women-led healing circles and founded The ABCs of Love Initiative, a creative therapeutic programme centred on emotional literacy and communal healing. In all facets of her work, she seeks to reconnect land, lineage and the self.",
      ],
      ar: [
        "تبيان بحاري فنانة مفاهيمية متعددة التخصصات، علّمت نفسها بنفسها، تتفحّص ممارستها تضاريس الهوية والجغرافيا والسياسة. تتجذّر أعمالها في الحدس والبحث معًا، لتعبر المشاهد الروحية والعاطفية التي تشكّل السودان وشتاته. وبحكم دراستها للعلاقات الدولية في جامعة الشارقة، تقارب الفن بوصفه إطارًا استقصائيًا يصل بين الأرض والجسد واللامرئي.",
        "تعمل عبر النسيج والطباعة والتجهيز والأداء وفن الأرض، راسمةً تضاريس النزوح والانتماء والتحوّل، ومستلهمةً التاريخ الشفهي وتقاليد رسم الخرائط والكونيات الروحية لتصنع أعمالًا هي توثيقٌ وابتهالٌ في آن واحد. عرضت أعمالها في السودان والإمارات والسعودية وقطر ومصر وأوغندا وكينيا وبروكسل ونيويورك.",
        "خارج المرسم، تقود دوائر شفاء نسائية، وأسّست مبادرة «أبجديات الحب» (\u2066The ABCs of Love\u2069)، وهي برنامج علاجي إبداعي يتمحور حول الثقافة العاطفية والشفاء الجماعي. وفي كل أوجه عملها، تسعى إلى إعادة وصل الأرض والنَّسَب والذات.",
      ],
    },
  },
];

const FAISAL = "From the series (Faisal Gardens)";
const LINO = "Linocut printmaking on paper, 21 x 29 cm, 2026";
const DUHA_PRINT = "Photographic print on matte paper, 50 x 120 cm, 2026";
const QABEL_PRINT = "Photographic print on matte paper, 50 x 37.5 cm, 2026";
const AWAB_PRINT = "Photographic print on fabric, 170 x 120 cm, 2026";
const ZIKR = "Zikr, Divine Remembrance";
const ZIKR_D = "Mixed media on rice paper, 28 x 38 cm, 2026";
const HIBA = "The Shape of Absence";
const HIBA_D = "Acrylic on paper, 42 x 29.7 cm, 2026";

/** From the artworks list. Numbers 7 and 8 are not in the list. */
export const afterlifeWorks: readonly AfterlifeWork[] = [
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ n, artist: "mozafar-ramadan", title: FAISAL, details: LINO, price: "USD 200" })),
  { n: 9, artist: "mahmoud-talaat", details: "Watercolour on paper, 25 x 35 cm, 2026", price: "USD 400" },
  ...[10, 11, 12].map((n) => ({ n, artist: "mahmoud-talaat", details: "Watercolour on paper, 45 x 35 cm, 2026", price: "USD 450" })),
  { n: 13, artist: "duha-muhammed", title: "Untitled, Almansoriya, Giza, Cairo, November 2025", details: DUHA_PRINT, price: "USD 250" },
  { n: 14, artist: "duha-muhammed", title: "Untitled 2, Grand Egyptian Museum, Giza, Cairo, May 2025", details: DUHA_PRINT, price: "USD 250" },
  { n: 15, artist: "duha-muhammed", title: "Parallel lives, November 2025", details: DUHA_PRINT, price: "USD 250" },
  { n: 16, artist: "duha-muhammed", title: "Mis/Displaced, Pyramids Gardens, Giza, Cairo, June 2025", details: DUHA_PRINT, price: "USD 250" },
  { n: 17, artist: "laila-adam", title: "Who Gets Ahead, Who Gets Ahead", details: "Ceramic sculpture, 18 x 25 x 28 cm, 2024", price: "USD 500" },
  { n: 18, artist: "ahmed-shawky-hassan", title: "FAO-C001", details: "Collage incorporating images from Tharwat Okasha’s Encyclopedia of Art History and prints of open-source 3D models, 21 x 29.7 cm, 2025", price: "USD 650" },
  { n: 19, artist: "ahmed-shawky-hassan", title: "FAO-S-2C", details: "Hand-painted sculpture produced using 3D printing in polylactic acid (PLA), 9 x 14 x 10 cm, 2025", price: "USD 950" },
  { n: 20, artist: "ahmed-qabel", title: "A flock of crows flying over the train tracks, Egypt 2020", details: "Photographic print on matte paper, 100 x 66 cm, 2026", price: null },
  { n: 21, artist: "ahmed-qabel", title: "“Taha” lost his legs when he was 10 years old in a train accident, Egypt 2022", details: QABEL_PRINT, price: null },
  { n: 22, artist: "ahmed-qabel", title: "Due to the train being dark at night, the train’s vendors use lamps to lighten up the place, Egypt 2021", details: QABEL_PRINT, price: null },
  { n: 23, artist: "ahmed-qabel", title: "Handprints left by passengers on the wall of a train carriage. The text is a conversation between two passengers after a man was injured while trying to board the train, Egypt 2021", details: QABEL_PRINT, price: null },
  { n: 24, artist: "ahmed-qabel", title: "Train Ticket", details: "6.5 x 3 cm, 2022", price: null },
  { n: 25, artist: "awab-elmisbah", title: "The Marks of Time", details: AWAB_PRINT, price: "USD 500" },
  { n: 26, artist: "awab-elmisbah", title: "The Two Birds: A Story of Waiting", details: AWAB_PRINT, price: "USD 500" },
  { n: 27, artist: "awab-elmisbah", title: "What Remains of Our Photographs", details: AWAB_PRINT, price: "USD 500" },
  ...[28, 29, 30, 31].map((n) => ({ n, artist: "tibian-bahari", title: ZIKR, details: ZIKR_D, price: "USD 625" })),
  ...[32, 33, 34].map((n) => ({ n, artist: "hiba-alamin", title: HIBA, details: HIBA_D, price: "USD 300" })),
  { n: 35, artist: "siddig-alhadi", title: "The Journey of a Travelling Memory", details: "Video installation, produced first with the “Extended Cities: Khartoum - Portsudan - Cairo” residency by The Muse multi studios, funded by the production fund from Goethe Institute, 2024", price: null },
];

/** Image for each work, extracted from the artworks list. */
export const workImage = (n: number) => `/afterlife/work-${String(n).padStart(2, "0")}.jpg`;

export const AFTERLIFE_BOOKLET = "/afterlife/returning-sands-an-afterlife-booklet.pdf";
