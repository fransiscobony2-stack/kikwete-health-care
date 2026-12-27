/* ============================================================
   KIKWETE HEALTH CARE - Content database (Kiswahili / English)
   All products, health education categories, conditions and
   articles live here, each with Kiswahili (sw) and English (en)
   text side by side. Pages render this data via js/main.js.
   ============================================================ */

var KHC = window.KHC || {};

/* ---------- Official business details (used everywhere) ---------- */
KHC.wa = "255790430953";                 // WhatsApp link format (no + sign)
KHC.phone = "+255 790 430 953";          // Display format
KHC.email = "kikweteboniphace4@gmail.com";
KHC.location = { sw: "Mwanza, Tanzania", en: "Mwanza, Tanzania" };

/* ---------- Shared disclaimer (shown on every article) ---------- */
KHC.disclaimer = {
  sw: "Kikwete Health Care hutoa elimu ya afya kwa jamii. Taarifa hizi hazichukui nafasi ya uchunguzi, ushauri au matibabu kutoka kwa mtaalamu wa afya.",
  en: "Kikwete Health Care provides health education for the public. This information does not replace professional medical diagnosis, advice or treatment."
};

/* ---------- Shared supplement notice (products page) ---------- */
KHC.productNotice = {
  sw: "Virutubisho lishe ni nyongeza ya lishe bora; si badala ya lishe bora wala matibabu yaliyopangwa na mtaalamu wa afya. Endelea na matibabu uliyoshauriwa, na uliza mtaalamu kabla ya kutumia virutubisho, hasa ukiwa mjamzito, unanyonyesha, unatumia dawa au unafikiria kutumia kwa mtoto.",
  en: "Nutritional supplements complement a balanced diet; they are not a replacement for good nutrition or for treatment prescribed by a health professional. Continue any treatment you have been advised to take, and consult a professional before using supplements, especially during pregnancy, while breastfeeding, when taking medication, or when considering them for a child."
};

KHC.productBullets = [
  { sw: "Tunatoa maelezo ya jumla ya bidhaa kwa lugha unayoipenda, Kiswahili au Kiingereza.",
    en: "We provide general product information in your preferred language, Kiswahili or English." },
  { sw: "Kwa taarifa kamili za bidhaa (maelekezo ya matumizi, ukubwa wa kifurushi na maelezo ya mtoa bidhaa), tuma swali lako kupitia WhatsApp.",
    en: "For full product details (directions for use, pack size and supplier information), send your question through WhatsApp." },
  { sw: "Usibadilishe wala usisimamishe matibabu yaliyopangwa na mtaalamu kwa sababu ya virutubisho lishe.",
    en: "Do not change or stop treatment prescribed by a professional because of a nutritional supplement." }
];

/* ============================================================
   HEALTH PRODUCTS - OQATA catalogue
   No prices, ingredients or certifications are stated here;
   customers ask through WhatsApp for full details.
   ============================================================ */
KHC.products = [
  { id: "super-omega-3", name: "Super Omega-3", icon: "\uD83D\uDC1F",
    img: "images/SUPER OMEGA 3.jpg",
    desc: { sw: "Bidhaa ya virutubisho lishe ya OQATA inayojulikana kwa jina la Super Omega-3. Elimu ya lishe huzungumza jukumu la mafuta muhimu ya omega-3 katika afya ya jumla ya mwili.",
            en: "An OQATA nutritional supplement product known as Super Omega-3. Nutrition education discusses the role of omega-3 fatty acids in general health." },
    more: { sw: "Tunakupa maelezo ya jumla ya bidhaa hii pamoja na elimu ya lishe inayohusiana, ili uweze kuuliza maswali sahihi na kufanya maamuzi kwa uelewa.",
            en: "We share general information about this product together with related nutrition education, so you can ask the right questions and decide with understanding." } },

  { id: "resveratrol", name: "Resveratrol", icon: "\uD83C\uDF47",
    img: "images/RESVERATROL.jpg",
    desc: { sw: "Bidhaa ya OQATA inayojulikana kwa jina la Resveratrol. Katika elimu ya lishe, antioxidant huzungumziwa kama sehemu ya mada kubwa ya afya ya jumla na mtindo wa maisha.",
            en: "An OQATA product known as Resveratrol. In nutrition education, antioxidants are discussed as part of the wider topic of general health and lifestyle." },
    more: { sw: "Tunatoa taarifa za bidhaa hii kwa uwazi na tunakupa nafasi ya kuuliza maswali yako moja kwa moja kupitia WhatsApp.",
            en: "We provide open information about this product and give you a direct channel to ask your questions through WhatsApp." } },

  { id: "colon-detox", name: "Colon Detox", icon: "\uD83C\uDF3F",
    img: "images/COLON DETOX.jpg",
    desc: { sw: "Bidhaa ya OQATA inayohusiana na uelewa wa afya ya mfumo wa mmeng'enyo wa chakula. Tazama makala zetu za Elimu ya Afya kujifunza zaidi kuhusu utendaji wa mfumo huu.",
            en: "An OQATA product associated with awareness of digestive system health. Use our Health Education articles to learn more about how this system works." },
    more: { sw: "Kwa taarifa kamili za bidhaa na majibu ya maswali yako, tuma ujumbe wa WhatsApp utakaotaja jina la bidhaa hii.",
            en: "For full product details and answers to your questions, send a WhatsApp message that identifies this product by name." } },

  { id: "trimtone-enhancer", name: "Trimtone Enhancer", icon: "\u26A1",
    img: "images/TRIMTONE ENHACER.jpg",
    desc: { sw: "Bidhaa ya OQATA inayohusiana na mada ya uzito na mtindo wa maisha. Elimu yetu inasisitiza kwamba lishe bora na shughuli za mwili ndiyo msingi wa uzito wa afya.",
            en: "An OQATA product connected to the topic of weight and lifestyle. Our education emphasises that balanced nutrition and physical activity are the foundation of a healthy weight." },
    more: { sw: "Tunakaribisha maswali kuhusu bidhaa hii, na tunatoa pia elimu ya afya kuhusu uzito, lishe na shughuli za mwili.",
            en: "We welcome questions about this product, and we also offer health education on weight, nutrition and physical activity." } },

  { id: "hair-skin-nails", name: "Hair, Skin & Nails", icon: "\uD83D\uDC85",
    img: "images/HAIR, SKIN + NAILS.jpg",
    desc: { sw: "Bidhaa ya OQATA inayohusiana na uangalizi wa nywele, ngozi na kucha. Elimu ya lishe inahusisha virutubisho kadhaa katika mada ya mwonekano na afya ya nje ya mwili.",
            en: "An OQATA product associated with caring for hair, skin and nails. Nutrition education links several nutrients to the topic of appearance and outer body health." },
    more: { sw: "Ulizia maelezo kamili ya bidhaa hii kupitia WhatsApp, pamoja na swali lolote kuhusu matumizi yake ya kawaida.",
            en: "Ask for full details of this product through WhatsApp, along with any question about its typical use." } },

  { id: "liver-care", name: "Liver Care", icon: "\uD83D\uDEE1",
    img: "images/LIVER CARE.jpg",
    desc: { sw: "Bidhaa ya OQATA inayohusiana na uelewa wa afya ya ini. Tuna makala za elimu ya afya kuhusu magonjwa ya ini na hepatitis zinazoweza kukusaidia kujifunza zaidi.",
            en: "An OQATA product associated with liver health awareness. Our health education library includes articles on liver diseases and hepatitis to help you learn more." },
    more: { sw: "Wasiliana nasi kupitia WhatsApp kwa taarifa za bidhaa hii, na soma makala zetu za afya ya ini kwa uelewa wa jukumu la ini mwilini.",
            en: "Contact us on WhatsApp for information about this product, and read our liver health articles to understand the role of the liver in the body." } },

  { id: "femme-brew", name: "Femme Brew", icon: "\uD83C\uDF38",
    img: "images/FEMI-BREW.jpg",
    desc: { sw: "Bidhaa ya OQATA inayoelekezwa kwa wanaojali ustawi wa mwanamke. Tunatoa elimu ya afya ya uzazi na hedhi kwa wanawake kwa lugha rahisi.",
            en: "An OQATA product directed at those who care about women's wellness. We offer accessible education on women's reproductive and menstrual health." },
    more: { sw: "Kwa mabadiliko yoyote yenye kuathiri afya yako, mshauri mtaalamu wa afya kwanza; ukurasa huu ni sehemu ya huduma zetu za taarifa na maswali.",
            en: "For any health change that concerns you, consult a health professional first; this page is part of our information and inquiry service." } },

  { id: "andro-t", name: "Andro-T / Andro Brew", icon: "\uD83D\uDCAA",
    img: "images/ANDRO T.jpg",
    img2: "images/ANDRO BREW CAPCCINO.jpg",
    desc: { sw: "Bidhaa ya OQATA inayoelekezwa kwa wanaume wanaojali ustawi wao. Makala zetu za afya ya uzazi wa mwanaume zinapatikana kwa elimu zaidi.",
            en: "An OQATA product directed at men who care about their wellness. Our men's reproductive health articles are available for further education." },
    more: { sw: "Ulizia maelezo kamili ya bidhaa hii kupitia WhatsApp. Kwa dalili yoyote ya kiafya, wasiliana na mtaalamu wa afya kwanza.",
            en: "Ask for full details of this product on WhatsApp. For any medical symptom, contact a health professional first." } },

  { id: "joint-flex", name: "Joint Flex", icon: "\uD83E\uDDB4",
    img: "images/JOINT FLEX.jpg",
    desc: { sw: "Bidhaa ya OQATA inayohusiana na uelewa wa afya ya mifupa, misuli na viungo. Soma makala zetu kuhusu artritisi na maumivu ya mgongo kwa elimu zaidi.",
            en: "An OQATA product associated with bone, muscle and joint health awareness. Read our articles on arthritis and back pain for further education." },
    more: { sw: "Tunakaribisha maswali kuhusu bidhaa hii, na tunapendekeza kujifunza jinsi ya kudumisha nguvu ya mifupa kwa lishe na shughuli za mwili.",
            en: "We welcome questions about this product, and we encourage learning about keeping bones strong through nutrition and physical activity." } },

  { id: "super-focus", name: "Super Focus", icon: "\uD83E\uDDE0",
    img: "images/SUPER FOCUS.jpg",
    desc: { sw: "Bidhaa ya OQATA inayohusiana na mada ya umakini na afya ya ubongo. Elimu yetu ya afya ya akili inasisitiza usingizi wa kutosha, lishe bora na kupunguza msongo wa mawazo.",
            en: "An OQATA product connected to the topics of concentration and brain health. Our mental health education emphasises adequate sleep, good nutrition and stress reduction." },
    more: { sw: "Ulizia taarifa za bidhaa hii kupitia WhatsApp, na tazama pia makala zetu za afya ya akili na ustawi wa mwili.",
            en: "Ask about this product on WhatsApp, and please see our mental health and wellness articles." } },

  { id: "immuni-kids", name: "Immuni Kids Gummies", icon: "\uD83C\uDF4E",
    img: "images/IMMUNIKIDS GUMMIES.jpg",
    desc: { sw: "Bidhaa ya OQATA ya umbo wa mipira (gummies) inayoelekezwa kwa watoto. Kwa maswali yoyote kuhusu afya ya mtoto, mtaalamu wa afya ndiye chanzo cha kwanza cha ushauri.",
            en: "An OQATA gummy product directed at children. For any question about a child's health, a health professional is the first source of advice." },
    more: { sw: "Tunatoa taarifa za bidhaa hii kwa wazazi na walezi, pamoja na elimu ya lishe ya watoto. Panga ushauri na mtaalamu kabla ya kuanza bidhaa yoyote kwa mtoto.",
            en: "We provide information about this product for parents and guardians, together with child nutrition education. Consult a professional before starting any product for a child." } },

  { id: "gluco-balance", name: "Gluco Balance", icon: "\u2696",
    img: "images/GLUCO BALANCE.jpeg",
    desc: { sw: "Bidhaa ya OQATA inayohusiana na mada ya afya ya jumla. Kumbuka kwa uwazi: virutubisho lishe havitibu kisukari na haviwi badala ya dawa za kisukari wala matibabu yaliyopangwa na mtaalamu.",
            en: "An OQATA product associated with the topic of general health. Stated clearly: supplements do not cure diabetes and are not a replacement for diabetes medicines or professional treatment." },
    more: { sw: "Soma makala zetu za Elimu ya Afya kuhusu kisukari kwa uelewa wa uchunguzi, dalili na kinga. Ulizia taarifa za bidhaa hii kupitia WhatsApp.",
            en: "Read our Health Education article on diabetes to understand assessment, symptoms and prevention. Ask about this product through WhatsApp." } },

  /* ---------- New product 13 ---------- */
  { id: "trimtone-tea", name: "TrimTone Tea", icon: "\uD83C\uDF75",
    img: "images/TRIMTONE-TEA-2.jpg",
    desc: { sw: "Bidhaa ya OQATA inayojulikana kwa jina la TrimTone Tea™. Ni magunia ya chai 30 yanayojumuisha viungo kama chai nyeusi, Garcinia Cambogia, Stevia, majani ya lotus, mbegu za cassia na ndimu, kwa mujibu wa lebo ya bidhaa. Bidhaa hii ni tofauti kabisa na Trimtone Enhancer.",
            en: "An OQATA product known as TrimTone Tea™. It is a 30-tea-bag product containing ingredients including black tea, Garcinia Cambogia, Stevia, lotus leaf, cassia seed and lemon, as shown on the product label. This is a completely separate product from Trimtone Enhancer." },
    more: { sw: "Bidhaa hii ina vyeti vya HACCP, ISO 22000 na Halal kwa mujibu wa lebo yake. Kwa maelezo kamili ya matumizi na taarifa nyingine za bidhaa hii, wasiliana nasi kupitia WhatsApp.",
            en: "This product carries HACCP, ISO 22000 and Halal certifications as shown on its label. For full directions for use and further product details, contact us on WhatsApp." } },

  /* ---------- New product 14 ---------- */
  { id: "total-vitality-blend", name: "Total Vitality Blend", icon: "\uD83D\uDCAA",
    img: "images/TOTAL-VITALITY-BLEND.jpg",
    desc: { sw: "Bidhaa ya OQATA inayojulikana kwa jina la Total Vitality™ Blend. Ni kapsuli 30 zinazoelezwa na lebo kama 'mchanganyiko wa vitamini na madini muhimu' wenye adaptogens, probiotics, antioxidants na CoQ10.",
            en: "An OQATA product known as Total Vitality™ Blend. It is a 30-capsule product described on the label as an all-in-one blend with key vitamins and minerals, containing adaptogens, probiotics, antioxidants and CoQ10." },
    more: { sw: "Kwa taarifa kamili za bidhaa hii na majibu ya maswali yako, tuma ujumbe wako kupitia WhatsApp ukitaja jina la bidhaa.",
            en: "For full details of this product and answers to your questions, send your message on WhatsApp identifying the product by name." } },

  /* ---------- New product 15 ---------- */
  { id: "muscle-bone-care", name: "Muscle-Bone Care", icon: "\uD83E\uDDB4",
    img: "images/MUSCLE BONE CARE.jpg",
    desc: { sw: "Bidhaa ya OQATA inayojulikana kwa jina la Muscle-Bone Care. Ni vidonge 30 vyenye mchanganyiko wa Calcium, Magnesium na Zinc, kwa mujibu wa lebo ya bidhaa. Lebo inasema bidhaa hii inasaidia utendaji wa mishipa ya fahamu na misuli, pamoja na nguvu ya mifupa na meno. Bidhaa hii ni tofauti na Joint Flex.",
            en: "An OQATA product known as Muscle-Bone Care. It is a 30-tablet product containing a Calcium-Magnesium-Zinc formula, as shown on the product label. The label states the product supports nerve and muscle function and supports strong bones and teeth. This product is distinct from Joint Flex." },
    more: { sw: "Kwa taarifa kamili za bidhaa hii, wasiliana nasi kupitia WhatsApp. Usibadilishe wala usisimamishe matibabu yoyote yaliyopangwa na mtaalamu kwa sababu ya virutubisho lishe.",
            en: "For full details of this product, contact us on WhatsApp. Do not change or stop any professionally prescribed treatment because of a nutritional supplement." } }
];

/* ============================================================
   HEALTH EDUCATION LIBRARY - categories and conditions
   Conditions marked with "art" have a full article in
   KHC.articles and open in the article viewer.
   ============================================================ */
KHC.eduCats = [
  { id: "digestive", icon: "\uD83C\uDF7D",
    name: { sw: "Magonjwa ya Mfumo wa Mmeng'enyo wa Chakula", en: "Digestive System Diseases" },
    blurb: { sw: "Magonjwa yanayoathiri tumbo, utumbo, ini, kongosho na nyongo, pamoja na matatizo ya kawaida kama vidonda vya tumbo, kuhara na kukosa choo.",
             en: "Conditions affecting the stomach, intestines, liver, pancreas and gallbladder, including common concerns such as ulcers, diarrhoea and constipation." },
    conds: [
      { sw: "Vidonda vya tumbo (Peptic Ulcers)", en: "Peptic Ulcers", art: "peptic-ulcer" },
      { sw: "Kurudishwa nyuma ya asidi (GERD)", en: "Acid Reflux (GERD)" },
      { sw: "Uvimbe wa utando wa tumbo (Gastritis)", en: "Gastritis" },
      { sw: "Kukosa choo", en: "Constipation" },
      { sw: "Kuhara", en: "Diarrhoea" },
      { sw: "Bawasiri", en: "Hemorrhoids" },
      { sw: "Maambukizi ya mfumo wa chakula", en: "Gastrointestinal Infections" },
      { sw: "Saratani ya tumbo", en: "Stomach Cancer" },
      { sw: "Saratani ya utumbo mpana", en: "Colorectal Cancer" },
      { sw: "Magonjwa ya ini", en: "Liver Diseases" },
      { sw: "Hepatitis B na C", en: "Hepatitis B and C" },
      { sw: "Magonjwa ya kongosho", en: "Pancreatic Diseases" },
      { sw: "Mawe kwenye nyongo", en: "Gallstones" },
      { sw: "Irritable Bowel Syndrome (IBS)", en: "Irritable Bowel Syndrome (IBS)" },
      { sw: "Inflammatory Bowel Disease (IBD)", en: "Inflammatory Bowel Disease (IBD)" }
    ] },

  { id: "womens-health", icon: "\uD83C\uDF6A",
    name: { sw: "Afya ya Uzazi na Mfumo wa Uzazi wa Mwanamke", en: "Women's Reproductive Health" },
    blurb: { sw: "Mada za hedhi, uzazi, ujauzito, kukoma hedhi na magonjwa ya mfumo wa uzazi wa mwanamke, zikitolewa kwa heshima na usiri.",
             en: "Topics on menstruation, fertility, pregnancy, menopause and conditions of the female reproductive system, presented with respect and privacy." },
    conds: [
      { sw: "Uvimbe wa njia za uzazi (PID)", en: "Pelvic Inflammatory Disease (PID)" },
      { sw: "Endometriosis", en: "Endometriosis" },
      { sw: "Uvimbe kwenye kizazi (Fibroids)", en: "Fibroids" },
      { sw: "Uvimbe kwenye ovari (Ovarian Cysts)", en: "Ovarian Cysts" },
      { sw: "PCOS", en: "PCOS" },
      { sw: "Fangasi ukeni", en: "Vaginal Candidiasis" },
      { sw: "Uchafuzi wa bakteria ukeni", en: "Bacterial Vaginosis" },
      { sw: "Maambukizi ya njia ya mkojo (UTI)", en: "Urinary Tract Infections (UTI)", art: "uti" },
      { sw: "Saratani ya shingo ya kizazi", en: "Cervical Cancer", art: "cervical-cancer" },
      { sw: "Saratani ya matiti", en: "Breast Cancer", art: "breast-cancer" },
      { sw: "Changamoto za hedhi", en: "Menstrual Challenges" },
      { sw: "Maumivu wakati wa hedhi", en: "Painful Menstruation" },
      { sw: "Matatizo ya uzazi", en: "Fertility Problems" },
      { sw: "Afya wakati wa ujauzito", en: "Health During Pregnancy" },
      { sw: "Kukoma hedhi (Menopause)", en: "Menopause" }
    ] },

  { id: "mens-health", icon: "\uD83D\uDEE9",
    name: { sw: "Afya ya Uzazi wa Mwanaume", en: "Men's Reproductive Health" },
    blurb: { sw: "Elimu ya afya ya prostati, uwezo wa uzazi na afya ya jumla ya mfumo wa uzazi wa mwanaume.",
             en: "Education on prostate health, fertility and general well-being of the male reproductive system." },
    conds: [
      { sw: "Kuzidi kwa prostati", en: "Prostate Enlargement", art: "prostate-enlargement" },
      { sw: "Saratani ya prostati", en: "Prostate Cancer" },
      { sw: "Kushindwa kusimama kwa uume (ED)", en: "Erectile Dysfunction" },
      { sw: "Kushindwa kwa mwanaume kuwa na watoto", en: "Male Infertility" },
      { sw: "Maambukizi ya mfumo wa uzazi wa mwanaume", en: "Male Reproductive Infections" },
      { sw: "Afya ya korodani", en: "Testicular Health" }
    ] },

  { id: "kidney", icon: "\uD83E\uDEC0",
    name: { sw: "Magonjwa ya Figo na Njia ya Mkojo", en: "Kidney and Urinary Diseases" },
    blurb: { sw: "Elimu ya afya ya figo, mawe ya figo, maambukizi ya njia ya mkojo na dalili za hatari zinazohitaji uchunguzi.",
             en: "Education on kidney health, kidney stones, urinary tract infections and warning signs that need medical assessment." },
    conds: [
      { sw: "Ugonjwa wa figo wa muda mrefu", en: "Chronic Kidney Disease" },
      { sw: "Kushindwa kwa figo", en: "Kidney Failure" },
      { sw: "Mawe ya figo", en: "Kidney Stones" },
      { sw: "Maambukizi ya figo", en: "Kidney Infections" },
      { sw: "Maambukizi ya njia ya mkojo (UTI)", en: "Urinary Tract Infections (UTI)", art: "uti" },
      { sw: "Matatizo ya kukojoa", en: "Urination Problems" },
      { sw: "Dalili za kuharibika kwa figo", en: "Signs of Kidney Damage" }
    ] },

  { id: "heart", icon: "\u2764",
    name: { sw: "Magonjwa ya Moyo na Damu", en: "Heart and Blood Diseases" },
    blurb: { sw: "Elimu ya kisukari, shinikizo kali la damu, upungufu wa damu, magonjwa ya moyo na matatizo ya damu kwa kila mtu.",
             en: "Education on diabetes, high blood pressure, anaemia, heart disease and blood disorders for everyone." },
    conds: [
      { sw: "Shinikizo kali la damu", en: "High Blood Pressure", art: "hypertension" },
      { sw: "Kisukari", en: "Diabetes", art: "diabetes" },
      { sw: "Kiwango kali cha kolestroli", en: "High Cholesterol" },
      { sw: "Kushindwa kwa moyo", en: "Heart Failure" },
      { sw: "Kiharusi", en: "Stroke" },
      { sw: "Upungufu wa damu (Anemia)", en: "Anemia", art: "anemia" },
      { sw: "Ugonjwa wa seli za mundu (Sickle Cell)", en: "Sickle Cell Disease" },
      { sw: "Kuganda kwa damu", en: "Blood Clots" },
      { sw: "Magonjwa ya moyo ya mishipa (Coronary)", en: "Coronary Heart Disease" }
    ] },

  { id: "respiratory", icon: "\uD83E\uDEC1",
    name: { sw: "Magonjwa ya Mapafu na Mfumo wa Upumaji", en: "Respiratory Diseases" },
    blurb: { sw: "Elimu ya pumu, kifua kikuu, nimonia, COPD na maambukizi ya njia za hewa, pamoja na kikohozi cha muda mrefu.",
             en: "Education on asthma, tuberculosis, pneumonia, COPD and airway infections, together with persistent cough symptoms." },
    conds: [
      { sw: "Pumu (Asthma)", en: "Asthma", art: "asthma" },
      { sw: "Nimonia", en: "Pneumonia" },
      { sw: "Kifua kikuu (TB)", en: "Tuberculosis (TB)", art: "tuberculosis" },
      { sw: "COPD", en: "COPD" },
      { sw: "Maambukizi ya njia za upumaji", en: "Respiratory Tract Infections" },
      { sw: "Saratani ya mapafu", en: "Lung Cancer" },
      { sw: "Kikohozi cha muda mrefu", en: "Chronic Cough" }
    ] },

  { id: "brain", icon: "\uD83E\uDDE8",
    name: { sw: "Afya ya Ubongo na Mfumo wa Fahamu", en: "Brain and Nervous System" },
    blurb: { sw: "Elimu ya kiharusi, kifafa, migraine, magonjwa ya ubongo yanayopunguza kumbukumbu na magonjwa ya mishipa ya fahamu.",
             en: "Education on stroke, epilepsy, migraine, memory-decline brain disorders and nerve conditions." },
    conds: [
      { sw: "Kiharusi", en: "Stroke" },
      { sw: "Kifafa", en: "Epilepsy" },
      { sw: "Migraine (maumivu makali ya kichwa)", en: "Migraine" },
      { sw: "Ugonjwa wa Parkinson", en: "Parkinson's Disease" },
      { sw: "Ugonjwa wa Alzheimer", en: "Alzheimer's Disease" },
      { sw: "Ugonjwa wa mishipa za fahamu (Neuropathy)", en: "Neuropathy" },
      { sw: "Kupungua kwa kumbukumbu (Dementia)", en: "Dementia" },
      { sw: "Uvimbe wa utando wa ubongo (Meningitis)", en: "Meningitis" }
    ] },

  { id: "skin", icon: "\uD83E\uDDE1",
    name: { sw: "Magonjwa ya Ngozi na Nywele", en: "Skin and Hair Diseases" },
    blurb: { sw: "Elimu ya magonjwa ya kawaida ya ngozi kama eczema, psoriasis, chunusi na fangasi, pamoja na afya ya nywele na uangalizi wa mabadiliko ya ngozi.",
             en: "Education on common skin conditions such as eczema, psoriasis, acne and fungal infections, plus hair health and watching for skin changes." },
    conds: [
      { sw: "Eczema", en: "Eczema" },
      { sw: "Psoriasis", en: "Psoriasis" },
      { sw: "Chunusi (Acne)", en: "Acne" },
      { sw: "Maambukizi ya fangasi kwenye ngozi", en: "Skin Fungal Infections" },
      { sw: "Maambukizi ya ngozi", en: "Skin Infections" },
      { sw: "Kupoteza nywele", en: "Hair Loss" },
      { sw: "Saratani ya ngozi", en: "Skin Cancer" }
    ] },

  { id: "infectious", icon: "\uD83E\uDEC2",
    name: { sw: "Magonjwa ya Maambukizi", en: "Infectious Diseases" },
    blurb: { sw: "Elimu ya malaria, HIV, hepatitis, typhoid, kipindupindu na magonjwa mengine ya maambukizi yanayopatikana Tanzania na kimataifa.",
             en: "Education on malaria, HIV, hepatitis, typhoid, cholera and other infectious diseases relevant in Tanzania and internationally." },
    conds: [
      { sw: "Malaria", en: "Malaria", art: "malaria" },
      { sw: "Hepatitis B na C", en: "Hepatitis B and C" },
      { sw: "HIV/AIDS", en: "HIV/AIDS", art: "hiv" },
      { sw: "Homa ya matumbo (Typhoid)", en: "Typhoid" },
      { sw: "Kipindupindu (Cholera)", en: "Cholera" },
      { sw: "Homa ya dengue", en: "Dengue Fever" },
      { sw: "Homa ya mafua (Influenza)", en: "Influenza" },
      { sw: "COVID-19", en: "COVID-19" },
      { sw: "Maambukizi mengine ya kawaida", en: "Other Common Infections" }
    ] },

  { id: "bones", icon: "\uD83E\uDDB5",
    name: { sw: "Afya ya Mifupa, Misuli na Viungo", en: "Bone, Muscle and Joint Diseases" },
    blurb: { sw: "Elimu ya artritisi, osteoporosis, gout, maumivu ya viungo na maumivu ya mgongo, pamoja na majeraha ya misuli na mifupa.",
             en: "Education on arthritis, osteoporosis, gout, joint and back pain, together with muscle and bone injuries." },
    conds: [
      { sw: "Artritisi", en: "Arthritis" },
      { sw: "Osteoarthritis", en: "Osteoarthritis" },
      { sw: "Artritisi ya mgando (Rheumatoid)", en: "Rheumatoid Arthritis" },
      { sw: "Osteoporosis", en: "Osteoporosis" },
      { sw: "Maumivu ya mgongo", en: "Back Pain" },
      { sw: "Gout", en: "Gout" },
      { sw: "Maumivu ya viungo", en: "Joint Pain" },
      { sw: "Majeraha ya misuli na mifupa", en: "Musculoskeletal Injuries" }
    ] },

  { id: "senses", icon: "\uD83D\uDC41",
    name: { sw: "Afya ya Masikio, Macho na Kinywa", en: "Eye, Ear and Oral Health" },
    blurb: { sw: "Elimu ya afya ya macho, masikio, meno na fizi, pamoja na dalili zinazohitaji uchunguzi wa haraka.",
             en: "Education on eye, ear, dental and gum health, together with signs that need prompt assessment." },
    conds: [
      { sw: "Glaucoma", en: "Glaucoma" },
      { sw: "Ugonjwa wa wazani (Cataracts)", en: "Cataracts" },
      { sw: "Macho mekundu (Conjunctivitis)", en: "Conjunctivitis" },
      { sw: "Matatizo ya usikizi", en: "Hearing Problems" },
      { sw: "Maambukizi ya masikio", en: "Ear Infections" },
      { sw: "Matatizo ya meno", en: "Dental Problems" },
      { sw: "Magonjwa ya fizi", en: "Gum Diseases" },
      { sw: "Saratani ya kinywa", en: "Oral Cancer" }
    ] },

  { id: "wellness", icon: "\uD83E\uDDD8",
    name: { sw: "Afya ya Akili na Ustawi wa Mwili", en: "Mental Health and General Wellness" },
    blurb: { sw: "Elimu ya msongo wa mawazo, unyogovu, wasiwasi, usingizi, lishe bora, uzito, utapiamlo na mtindo wa maisha wa afya.",
             en: "Education on stress, depression, anxiety, sleep, healthy nutrition, weight, malnutrition and a healthy lifestyle." },
    conds: [
      { sw: "Msongo wa mawazo", en: "Stress" },
      { sw: "Unyogovu", en: "Depression", art: "depression" },
      { sw: "Wasiwasi", en: "Anxiety" },
      { sw: "Matatizo ya usingizi", en: "Sleep Disorders" },
      { sw: "Lishe bora", en: "Healthy Nutrition", art: "nutrition" },
      { sw: "Unene mkubwa (Obesity)", en: "Obesity" },
      { sw: "Utapiamlo", en: "Malnutrition" },
      { sw: "Upungufu wa vitamini na madini", en: "Vitamin and Mineral Deficiencies" },
      { sw: "Shughuli za mwili", en: "Physical Activity" },
      { sw: "Mtindo wa maisha wa afya", en: "Healthy Lifestyle" }
    ] }
];

/* ============================================================
   HEALTH ARTICLES
   Each article has nine standard sections. Section headings
   are shared (KHC.artHeadings) so readers always know the
   structure of every article.
   ============================================================ */
KHC.artHeadings = [
  { sw: "Hali hii ni nini?", en: "What is this condition?" },
  { sw: "Sababu", en: "Causes" },
  { sw: "Mambo yanayoongeza hatari", en: "Risk factors" },
  { sw: "Dalili na vimboti", en: "Signs and symptoms" },
  { sw: "Matatizo yanayoweza kutokea", en: "Possible complications" },
  { sw: "Kuzuia na kupunguza hatari", en: "Prevention and risk reduction" },
  { sw: "Uchunguzi na chaguo za matibabu", en: "Assessment and treatment options" },
  { sw: "Lini upate ushauri wa kitabibu", en: "When to seek medical attention" },
  { sw: "Ishara za dharura", en: "Emergency warning signs" }
];

KHC.articles = [
  /* ---------- Hypertension ---------- */
  { id: "hypertension", cat: "heart", title: { sw: "Shinikizo Kali la Damu (High Blood Pressure)", en: "High Blood Pressure (Hypertension)" },
    summary: { sw: "Shinikizo kali la damu ni hali ambayo damu inasukuma kwa nguvu kali kwenye mishipa ya damu kwa muda mrefu. Mara nyingi haina dalili, kwa hiyo kupima mara kwa mara ni muhimu.",
               en: "High blood pressure is a long-term state in which blood pushes too forcefully through the vessels. It often has no symptoms, which is why regular checks matter." },
    paras: [
      { sw: "Shinikizo kali la damu (hypertension) hutokea shinikizo la damu linapozidi kiwango cha afya kwa muda mrefu. WHO inaita moja ya vyanzo vikubwa vya vifo vinavyoweza kuzuilika duniani, kwa sababu huharibu moyo, figo, ubongo na macho bila dalili za mapema.",
        en: "Hypertension occurs when blood pressure stays above the healthy range over time. The WHO describes it as a leading cause of preventable death worldwide because it quietly damages the heart, kidneys, brain and eyes." },
      { sw: "Aina kubwa ya shinikizo kali la damu haina sababu moja bayana; inahusishwa na mchanganyiko wa urithi na mtindo wa maisha. Aina ndogo inasababishwa na magonjwa mengine kama magonjwa ya figo au matumizi ya dawa fulani.",
        en: "Most hypertension has no single identifiable cause; it reflects a mix of genetics and lifestyle. A smaller share is secondary to other conditions such as kidney disease or certain medicines." },
      { sw: "Hatari huongezeka na chumvi nyingi kwenye chakula, uzito mkubwa, kukosa shughuli za mwili, pombe, sigara, umri na historia ya familia.",
        en: "Risk rises with high salt intake, excess weight, physical inactivity, alcohol, tobacco, older age and a family history." },
      { sw: "Mara nyingi hakuna dalili kabisa; ndiyo maana huitwa 'mgonjwa wa kimya'. Watu wengine huwa na maumivu ya kichwa, hasa nyuma ya kichwa, au kuona kwa utusi.",
        en: "Usually there are no symptoms at all, which is why it is called the silent killer. Some people notice headaches, often at the back of the head, or blurred vision." },
      { sw: "Bila kudhibitiwa, inaweza kusababisha kiharusi, kushindwa kwa moyo, uharibifu wa figo na kupoteza uwezo wa kuona.",
        en: "Uncontrolled, it can lead to stroke, heart failure, kidney damage and vision loss." },
      { sw: "Punguza chumvi, kula lishe yenye mboga na matunda, fanya mazoezi kwa dakika 150 kwa wiki, kudhibiti uzito, acha sigara na pombe, na pima shinikizo la damu mara kwa mara.",
        en: "Reduce salt, eat a vegetable and fruit rich diet, aim for about 150 minutes of activity per week, manage weight, avoid tobacco and excess alcohol, and check your pressure regularly." },
      { sw: "Uchunguzi ni rahisi: kupima shinikizo la damu. Matibabu hupangwa na mtaalamu wa afya kulingana na vipimo vyako na yanahitaji kufuatiliwa; dozi haipangwi na mwenyewe.",
        en: "Assessment is simple: a blood pressure measurement. Treatment is planned by a health professional based on your readings and must be followed up; doses are never adjusted on your own." },
      { sw: "Pata ushauri ikiwa kipimo chako kimekaa juu kwa mara kadhaa, au ukipata maumivu ya kichwa yanayorudia, kuona kwa utusi au kuvuta pumzi.",
        en: "Seek advice if your readings are repeatedly high, or if you have recurring headaches, blurred vision or breathlessness." },
      { sw: "Dharura: maumivu kali ya kifua, kushindwa kusogeza mkono au mguu upande mmoja, kushindwa kuzungumza kwa urahisi, kutapika, maumivu makali ya ghafla ya kichwa au kuchanganyikiwa. Fikia hospitali mara moja.",
        en: "Emergency: crushing chest pain, sudden weakness of one side, slurred speech, vomiting, sudden severe headache or confusion. Reach a hospital immediately." }
    ] },

  /* ---------- Diabetes ---------- */
  { id: "diabetes", cat: "heart", title: { sw: "Kisukari (Diabetes)", en: "Diabetes" },
    summary: { sw: "Kisukari ni hali ambayo mwili hushindwa kuweka kiwango cha sukari (glukosi) damuni katika usawa wa afya. Aina ya 2 ndiyo ya kawaida zaidi na inaweza kuzuilika kwa sehemu kubwa kwa lishe na shughuli za mwili.",
               en: "Diabetes is a condition in which the body cannot keep blood sugar (glucose) in a healthy range. Type 2 is the most common and is largely preventable through diet and activity." },
    paras: [
      { sw: "Kisukari kina aina mbili kuu. Aina ya 1 hutokea mwili usitengeneze insulini kabisa; Aina ya 2, yenye kutokea zaidi, hutokea mwili usitumie insulini vizuri au kutosha. WHO inaonyesha kuwa idadi ya wagonjwa duniani imeongezeka haraka kwa miongo michache iliyopita.",
        en: "Diabetes has two main forms. Type 1 arises when the body produces no insulin at all; type 2, the far more common form, arises when insulin is not used properly or is insufficient. The WHO reports a rapid global rise over recent decades." },
      { sw: "Aina ya 2 hutokana na ukinzani wa insulini unaohusishwa na uzito mkubwa, kukosa shughuli za mwili na urithi. Aina ya 1 ni ugonjwa wa kinga ya mwili unaoharibu seli zinazotengeneza insulini.",
        en: "Type 2 stems from insulin resistance associated with excess weight, inactivity and inheritance. Type 1 is an immune condition that destroys the cells that make insulin." },
      { sw: "Hatari huongezwa na uzito mkubwa hasa kwenye tumbo, kukosa shughuli za mwili, lishe yenye sukari nyingi, historia ya familia, umri na kwa wanawake ambao walipata kisukari cha ujauzito.",
        en: "Risk increases with abdominal obesity, inactivity, sugar-heavy diets, family history, age, and in women who had diabetes in pregnancy." },
      { sw: "Dalili za kawaida ni kiu kali, kukojoa mara nyingi hasa usiku, uchu wa njaa, uchovu, kuona kwa utusi, majeraha yanayopona polepole na maambukizi yanayorudia mara kwa mara.",
        en: "Common symptoms are intense thirst, frequent urination especially at night, hunger, fatigue, blurred vision, slow-healing wounds and repeated infections." },
      { sw: "Kisukari kisichodhibitiwa kinaweza kuharibu mishipa ya damu na fahamu, kusababisha kushindwa kwa figo, kuharibiwa kwa macho, vidonda vya miguu vinavyoweza kuhitaji upasuaji, na kuongeza hatari ya kiharusi na magonjwa ya moyo.",
        en: "Poorly controlled diabetes damages blood vessels and nerves, causing kidney failure, eye damage, foot ulcers that may require surgery, and higher risk of stroke and heart disease." },
      { sw: "Kupunguza uzito kwa hata asilimia ndogo, kula vyakula vya nafaka nzima na mboga, kupunguza vinywaji vyenye sukari, kufanya mazoezi ya kawaida na kupima sukari kwa watu wenye hatari kumeonyesha matokeo mazuri makubwa.",
        en: "Even modest weight loss, whole-grain and vegetable-rich eating, cutting sugary drinks, regular exercise and screening in at-risk people show major benefits." },
      { sw: "Uchunguzi hufanywa kwa vipimo vya glukosi damuni au HbA1c. Matibabu hupangwa na mtaalamu: mabadiliko ya mtindo wa maisha, dawa za kunywa na kwa baadhi ya wagonjwa insulini. Virutubisho lishe haviwi dawa ya kisukari wala badala ya matibabu hayo.",
        en: "Assessment uses blood glucose or HbA1c testing. Treatment is prescribed by professionals: lifestyle change, oral medicines, and insulin for some. Nutritional supplements are not diabetes medicines and do not replace that treatment." },
      { sw: "Pata ushauri ukiwa na dalili zilizoorodheshwa hapo juu, historia ya familia au uzito mkubwa. Watu wote wenye umri zaidi ya miaka 40 wanashauriwa kupima mara kwa mara.",
        en: "Seek advice if you have the symptoms listed above, a family history, or significant obesity. Everyone over about 40 is advised to screen periodically." },
      { sw: "Dharura: kupumua kwa haraka na harufu ya matunda kwenye pumzi, kutokwa jasho na kushuka kwa nguvu, kuchanganyikiwa au kupoteza fahamu vinaweza kuwa ketoacidosis; sukari ya chini kali inasababisha kutetemeka, kutokwa jasho na kuzimika. Haya ni matukio ya dharura.",
        en: "Emergency: heavy fruity-smelling breath with rapid breathing, sweating and collapse, confusion or loss of consciousness may signal ketoacidosis, while severe low sugar causes shaking, sweating and fainting. All are emergencies." }
    ] },

  /* ---------- Peptic ulcer ---------- */
  { id: "peptic-ulcer", cat: "digestive", title: { sw: "Vidonda vya Tumbo (Peptic Ulcers)", en: "Peptic Ulcers" },
    summary: { sw: "Vidonda vya tumbo ni majeraha ya wazi kwenye utando wa tumbo au duodenamu. Husababishwa zaidi na bakteria ya H. pylori na matumizi yasiyo sahihi ya dawa za maumivu za NSAIDs.",
               en: "Peptic ulcers are open sores in the lining of the stomach or duodenum. Most are caused by H. pylori bacteria or regular use of NSAID painkillers." },
    paras: [
      { sw: "Vidonda vya tumbo (peptic ulcer disease) hutokea utando unaolinda tumbo au sehemu ya kwanza ya utumbo (duodenamu) unapoharibika na kuacha majeraha ya wazi yanayoathiriwa na asidi ya tumbo.",
        en: "Peptic ulcer disease occurs when the protective lining of the stomach or the first part of the intestine (duodenum) breaks down, leaving open sores exposed to stomach acid." },
      { sw: "Sababu kuu mbili ni maambukizi ya bakteria ya Helicobacter pylori na matumizi wa mfululizo wa dawa za aina ya NSAIDs kama ibuprofen na aspirin. Mkazo wa kisaikolojia hauisababishi vidonda kama ilivyoaminika zamani, unaweza tu kuongeza maumivu.",
        en: "The two leading causes are infection with Helicobacter pylori bacteria and regular use of NSAID medicines such as ibuprofen or aspirin. Psychological stress does not directly cause ulcers, though it can worsen discomfort." },
      { sw: "Hatari huongezeka na sigara, pombe, umri mkubwa na matumizi ya NSAIDs bila ulinzi; H. pylori huenezwa zaidi katika mazingira yenye upungufu wa usafi wa maji na chakula.",
        en: "Risk rises with smoking, alcohol, older age, and unprotected NSAID use; H. pylori spreads more readily where water and food sanitation are poor." },
      { sw: "Dalili ya kawaida ni maumivu ya kuteketeza au kung'olewa juu ya kitovu, mara nyingi yakiongezeka wakati wa njaa au saa kadhaa baada ya kula, kuvimba kwa tumbo, kichefuchefu na kupoteza hamu ya chakula.",
        en: "Typical symptoms are burning or gnawing pain above the navel, often worse when hungry or a few hours after eating, bloating, nausea and reduced appetite." },
      { sw: "Vidonda vinaweza kutoboka, kusababisha kutokwa damu kwenye tumbo, kusababisha upungufu wa damu wa muda mrefu au kufunga njia ya chakula.",
        en: "Ulcers can bleed, lead to long-term anaemia, perforate the stomach wall, or block the stomach outlet." },
      { sw: "Kuzuia kunahusisha usafi wa maji na chakula, kutotumia NSAIDs bila ushauri, kuepuka sigara na pombe, na kutibu maambukizi ya H. pylori kwa ukamilifu.",
        en: "Prevention involves safe water and food hygiene, avoiding unsupervised NSAID use, not smoking, limiting alcohol, and completing treatment for H. pylori when it is found." },
      { sw: "Uchunguzi hujumuisha kupima H. pylori na wakati mwingine endoskopia. Matibabu yanatolewa na mtaalamu: dawa za kupunguza asidi na kozi ya antibiotiki kwa H. pylori.",
        en: "Assessment may include testing for H. pylori and sometimes endoscopy. Treatment is prescribed by a professional: acid-reducing medicines and an antibiotic course for H. pylori." },
      { sw: "Pata ushauri ikiwa maumivu ya tumbo yanarudia kwa zaidi ya wiki mbili, yakikoma kwa dawa za kawaida, au yakiongeana na kupoteza uzito.",
        en: "Seek advice if stomach pain recurs beyond two weeks, keeps returning after simple remedies, or comes with weight loss." },
      { sw: "Dharura: kutapika damu au utupu wenye rangi ya kahawu, choo cheusi kama lami, maumivu makali ya ghafla ya tumbo yenye tumbo ngumu, au kuzunguzungu na kushuka kwa nguvu. Fikia hospitali mara moja.",
        en: "Emergency: vomiting blood or coffee-ground material, black tarry stools, sudden severe abdominal pain with a rigid abdomen, or fainting and weakness. Go to hospital immediately." }
    ] },

  /* ---------- Anemia ---------- */
  { id: "anemia", cat: "heart", title: { sw: "Upungufu wa Damu (Anemia)", en: "Anemia" },
    summary: { sw: "Upungufu wa damu hutokea mwili usipate hemoglobini ya kutosha kusafirisha oksijeni. Chanzo cha kawaida duniani ni upungufu wa madini ya chuma.",
               en: "Anemia arises when the body lacks enough haemoglobin to carry oxygen. The most common cause worldwide is iron deficiency." },
    paras: [
      { sw: "Upungufu wa damu (anemia) ni hali ambayo idadi au uwezo wa seli nyekundu za damu unapungua, hivyo oksijeni haifiki kwa kutosha kwenye tishu za mwili. WHO inaonyesha kuwa ni tatizo la lishe linaloathiri watu bilioni wawili duniani.",
        en: "Anemia is a state in which the number or oxygen-carrying capacity of red blood cells falls, so tissues receive too little oxygen. The WHO counts it among the most widespread nutritional problems, affecting about two billion people." },
      { sw: "Sababu hujumuisha upungufu wa chuma, vitamini B12 au folati; kupoteza damu (hedhi nzito, vidonda, vimelea vya utumbo); magonjwa ya muda mrefu; na magonjwa ya damu yenyewe.",
        en: "Causes include deficiency of iron, vitamin B12 or folate; blood loss (heavy periods, ulcers, intestinal parasites); chronic disease; and disorders of the blood itself." },
      { sw: "Hatari kubwa iko kwa wanawake wenye hedhi nzito, wajawazito, watoto wanaokua, wenye lishe duni isiyopangwa vizuri, na wenye magonjwa ya muda mrefu.",
        en: "Higher risk applies to women with heavy periods, pregnant women, growing children, people on poorly planned vegetarian diets, and those with chronic illnesses." },
      { sw: "Dalili ni uchovu wa kudumu, rangi ya kijivu ya ngozi na udomo, kuzunguzungu, upungufu wa pumzi unapofanya kazi, kasi ya moyo na maumivu ya kichwa.",
        en: "Symptoms include persistent tiredness, pale skin and inner eyelids, dizziness, breathlessness on effort, a fast heartbeat and headaches." },
      { sw: "Upungufu wa damu wa muda mrefu humlazimisha moyo kufanya kazi kwa uzito zaidi na inaweza kuharibu makuzi ya watoto na uwezo wa kazi ya mtu mzima.",
        en: "Long-standing anaemia strains the heart and can impair children's growth and an adult's capacity to work." },
      { sw: "Lishe yenye vyakula vya chuma kama nyama, maharage, karanga, majani ya machungwa ya kijani na vyakula vilivyoongezewa chuma, pamoja na vyanzo vya vitamini C vinavyosaidia kunyonywa kwa chuma, hupunguza hatari. Kutibu vimelea vya utumbo na kudhibiti hedhi nzito ni hatua za ziada.",
        en: "A diet with iron-rich foods such as meat, beans, groundnuts, dark green leaves and fortified staples, together with vitamin C sources that aid iron absorption, lowers risk; treating intestinal parasites and managing heavy periods further help." },
      { sw: "Uchunguzi ni kipimo cha damu (full blood count) na vipimo vya chuma. Matibabu hutegemea chanzo: virutubisho vya chuma kwa upungufu, kutibu chanzo cha damu kupotea, na mpango maalum kwa magonjwa ya damu.",
        en: "Assessment is by blood tests (full blood count and iron studies). Treatment depends on the cause: iron supplementation for deficiency, treating the source of blood loss, and specific care for blood disorders." },
      { sw: "Pata ushauri ikiwa una uchovu endelevu, rangi ya kijivu, kuzunguzungu mara kwa mara, au ikiwa ni mjamzito au mtoto anayeonyesha uchovu na kukosa hamu.",
        en: "Seek advice for persistent fatigue, paleness, repeated dizziness, or if you are pregnant or your child shows tiredness and poor appetite." },
      { sw: "Dharura: upungufu mkubwa wa pumzi, maumivu ya kifua, kutokwa damu nyingi, kutapuka au kuzimika. Hizi zinahitaji matibabu ya haraka.",
        en: "Emergency: severe breathlessness, chest pain, heavy bleeding, fainting or collapse. These need urgent care." }
    ] },

  /* ---------- Asthma ---------- */
  { id: "asthma", cat: "respiratory", title: { sw: "Pumu (Asthma)", en: "Asthma" },
    summary: { sw: "Pumu ni ugonjwa wa muda mrefu unaofanya njia za hewa kuvimba na kupungua kipenyo, husababisha kukoroma kwa kifua, kikohozi na upungufu wa pumzi. Inadhibitiwa vizuri kwa dawa za kupuliza na kuepuka vichochezi.",
               en: "Asthma is a long-term condition in which airways become inflamed and narrowed, causing wheeze, cough and breathlessness. It is well controlled with inhalers and trigger avoidance." },
    paras: [
      { sw: "Pumu huathiri njia za hewa zinazopeleka hewa kwenda na kutoka mapafuni. Kwa wenye pumu, njia hizi zinaweza kufungwa kwa muda na kusababisha upungufu wa hewa.",
        en: "Asthma affects the airways that carry air to and from the lungs. In asthma these airways react strongly to triggers, tightening temporarily and limiting airflow." },
      { sw: "Pumu inahusishwa na mchanganyiko wa urithi na mazingira; haipatikani kama maambukizi ya kawaida, ingawa maambukizi ya njia ya hewa yanaweza kuzibua mkazo.",
        en: "Asthma reflects a mix of inheritance and environment; it is not contagious, though airway infections can set off an attack." },
      { sw: "Vichochezi vya kawaida ni vumbu, wadudu wadogo, moshi, harufu kali, mazoezi makali kwenye hewa baridi, maambukizi ya njia ya hewa na kwa wengine dawa fulani kama aspirin.",
        en: "Common triggers are dust, house mites, smoke, strong smells, hard exercise in cold air, airway infections and, in some people, medicines such as aspirin." },
      { sw: "Dalili ni kukoroma kwa kifua (wheeze) hasa usiku au asubuhi, kikohozi cha usiku, kukaza kwa kifua na kupumua kwa shida.",
        en: "Symptoms are wheeze heard mainly at night or early morning, night cough, chest tightness and laboured breathing." },
      { sw: "Bila udhibiti, mkazo wa pumu unaweza kuhatarisha maisha; kukosa usingizi na kukosa shule au kazi pia ni matatizo ya kawaida.",
        en: "Without control, attacks can become life-threatening; disturbed sleep and missed school or work are also common consequences." },
      { sw: "Jifunze vichochezi vyako na uwapunguze, epuka moshi wa sigara na kupikia kwa moto wa mbao ndani ya nyumba, jadili chanjo dhidi ya homa ya mafua na mtaalamu, na fuata mpango wako wa matibabu.",
        en: "Learn your triggers and reduce them, avoid tobacco smoke and indoor wood-fire cooking, discuss annual flu vaccination with a professional, and follow your treatment plan." },
      { sw: "Uchunguzi hujumuisha kipimo cha kazi ya mapafu (spirometry). Matibabu hutegemea dawa za kupuliza zilizopangwa na mtaalamu: zinazofungua njia ya hewa haraka kwa mkazo, na zinazodhibiti uvimbe kwa matumizi ya kila siku.",
        en: "Assessment includes lung function testing (spirometry). Treatment relies on professionally prescribed inhalers: a reliever that opens airways quickly during attacks, and a controller that reduces inflammation when used daily." },
      { sw: "Pata ushauri ikiwa unaamka usiku kwa kikohozi au kukoroma kwa kifua, ikiwa unatumia dawa ya haraka zaidi ya mara mbili kwa wiki, au ikiwa shughuli za kawaida zinakupa upungufu wa pumzi.",
        en: "Seek advice if night cough or wheeze wakes you, you need your quick-relief inhaler more than twice a week, or ordinary activity leaves you breathless." },
      { sw: "Dharura: dawa ya haraka isiyosaidia, kushindwa kumaliza sentensi, midomo au kucha kugeuka bluu, au kukaza kwa kifua kwa mkazo mkubwa. Hii ni dharura ya hospitali.",
        en: "Emergency: a reliever inhaler that no longer helps, inability to finish a sentence, blue lips or nails, or severe chest tightness. This is a hospital emergency." }
    ] },

  /* ---------- Tuberculosis ---------- */
  { id: "tuberculosis", cat: "respiratory", title: { sw: "Kifua Kikuu (Tuberculosis)", en: "Tuberculosis (TB)" },
    summary: { sw: "Kifua kikuu ni ugonjwa wa maambukizi unaosambazwa kwa hewa, unaosababishwa na bakteria ya Mycobacterium tuberculosis, hasa ukiathiri mapafu. Unatibuika kwa kozi kamili ya dawa zilizopangwa na mtaalamu.",
               en: "Tuberculosis is an airborne infectious disease caused by Mycobacterium tuberculosis, most often affecting the lungs. It is curable with a full professionally supervised course of medicine." },
    paras: [
      { sw: "Kifua kikuu (TB) ni ugonjwa wa maambukizi unaohusiana na bakteria ya Mycobacterium tuberculosis. Hupatikana zaidi kwenye mapafu lakini unaweza kuathiri viungo vingine. WHO inaonyesha kuwa ni miongoni mwa magonjwa ya maambukizi yanayoongoza kwa vifo duniani.",
        en: "Tuberculosis is an infectious disease caused by Mycobacterium tuberculosis. It usually affects the lungs but can involve other organs, and the WHO counts it among the deadliest infectious diseases worldwide." },
      { sw: "Unasambazwa kwa hewa ya kohoa, cheuo na mate ya mgonjwa wa kifua kikuu cha mapafu; haupatikani kwa kushikana mikono au kushiriki vyombo.",
        en: "It spreads through the air when a person with lung TB coughs, sneezes or speaks; it is not spread by handshakes or sharing utensils." },
      { sw: "Hatari huongezeka kwa walio karibu na mgonjwa kwa muda mrefu, wenye HIV, utapiamlo, kisukari, au wanaoishi katika makao yenye watu wengi na upeo mdogo wa hewa.",
        en: "Risk increases for prolonged close contact with a case, and for people with HIV, malnutrition, diabetes, or crowded poorly ventilated housing." },
      { sw: "Dalili kuu ni kohoa endelevu ya zaidi ya wiki mbili, jasho la usiku, kupoteza uzito bila sababu, homa ya jioni na uchovu; kohoa yenye damu ni ishara ya hatari.",
        en: "Key symptoms are cough lasting longer than two weeks, night sweats, unexplained weight loss, evening fever and fatigue; coughing blood is a danger sign." },
      { sw: "Bila kutibiwa, TB unaharibu mapafu na kuenea kwenye viungo vingine, na unaweza kueneza kwa wengine kwa miezi mingi.",
        en: "Untreated, TB destroys lung tissue, can spread to other organs, and can infect others for many months." },
      { sw: "Kuzuia kunajumuisha upeo wa hewa nyumbani na sehemu za kazi, chanjo ya BCG kwa watoto kwa mujibu wa mpango wa afya, uchunguzi wa mapema kwa walio karibu na mgonjwa, na matibabu ya maambukizi ya HIV.",
        en: "Prevention includes good ventilation at home and work, BCG vaccination for children within national guidelines, early testing of contacts, and treatment of HIV infection." },
      { sw: "Uchunguzi hujumuisha uchunguzi wa kohoa (sputum) na picha za X-ray. Matibabu ni kozi ya dawa kadhaa kwa miezi sita hivi ambayo hutokea bure kupitia mipango ya afya ya umma Tanzania; muhimu kumaliza kozi yote ili kuzuia TB yenye usumaku.",
        en: "Assessment uses sputum tests and chest X-ray. Treatment is a multi-medicine course lasting about six months, provided free through public health programmes in Tanzania; finishing the whole course prevents drug resistance." },
      { sw: "Pata ushauri ukiwa na kohoa ya zaidi ya wiki mbili, jasho la usiku, kupoteza uzito au ukiwa umekuwa karibu na mgonjwa wa TB.",
        en: "Seek advice for cough beyond two weeks, night sweats, weight loss, or known contact with a TB patient." },
      { sw: "Dharura: kohoa yenye damu nyingi, upungufu mkubwa wa pumzi au kushindwa kuvumilia kwa mgonjwa anayetibiwa. Fikia kituo cha afya mara moja.",
        en: "Emergency: heavy coughing of blood, severe breathlessness, or collapse during treatment. Attend a health facility immediately." }
    ] },

  /* ---------- Malaria ---------- */
  { id: "malaria", cat: "infectious", title: { sw: "Malaria", en: "Malaria" },
    summary: { sw: "Malaria ni ugonjwa wa maambukizi unaosambazwa na mbu jike wa Anopheles, unaosababishwa na vimelea vya Plasmodium. Uchunguzi na matibabu ya mapema huzuia vifo.",
               en: "Malaria is a mosquito-borne infectious disease caused by Plasmodium parasites. Early testing and treatment prevent deaths." },
    paras: [
      { sw: "Malaria husababishwa na vimelea vya Plasmodium vinavyoingia mwilini kwa sumu ya mbu jike wa Anopheles. Vimelea vinaathiri ini na seli nyekundu za damu, na dalili huanza wiki moja hadi nne baada ya chungu wa mbu mwenye vimelea.",
        en: "Malaria is caused by Plasmodium parasites injected by female Anopheles mosquitoes. The parasites infect liver cells and red blood cells, and symptoms usually begin one to four weeks after an infective bite." },
      { sw: "Chanzo cha kawaida cha maambukizi ni mbu mwenye vimelea; malaria haipatikani kwa kukaa karibu na mgonjwa, isipokuwa kwa damu isiyosalama au kutoka kwa mama mjamzito kwenda kwa mtoto.",
        en: "The ordinary source of infection is the parasite-carrying mosquito; malaria does not spread by sitting near a patient, except through unsafe blood transfusion or from mother to unborn child." },
      { sw: "Hatari kubwa iko kwa watoto chini ya miaka mitano, wajawazito, wazee na wasafiri wasio na ukinga wanaotoka maeneo yasiyo na malaria.",
        en: "The highest risk falls on infants and children under five, pregnant women, the elderly, and travellers without immunity arriving from non-malaria areas." },
      { sw: "Dalili ni homa, baridi kali yenye kutetemeka, joto kali kisha kutokwa jasho, maumivu ya kichwa, uchovu, maumivu ya misuli na wakati mwingine kutapika. Watoto wadogo wanaweza kuwa na dalili zisizo za kawaida kama kushtuka au usingizi mwingi.",
        en: "Symptoms are fever with shaking chills, high temperature then sweating, headache, fatigue, muscle pain and sometimes vomiting. Young children may instead show seizures or unusual drowsiness." },
      { sw: "Malaria kali inaweza kuharibu ubongo, kusababisha upungufu mkubwa wa damu, kushindwa kwa figo, matatizo ya mapafu na kifo, hasa kwa watoto na wajawazito.",
        en: "Severe malaria can injure the brain, cause profound anaemia, kidney failure, lung complications and death, especially in children and pregnant women." },
      { sw: "Kuzuia kunahusisha kulala chini ya chandarua kilichotiwa dawa, kuondoa maji yaliyotuama karibu na nyumba, dawa za kufukuza mbu kwa ushauri wa mtaalamu, na kwa wasafiri, dawa za kuzuia kwa mujibu wa mtaalamu kabla ya safari.",
        en: "Prevention includes sleeping under insecticide-treated nets, removing standing water near homes, repellents as advised, and for travellers, preventive medicines prescribed before the journey." },
      { sw: "Uchunguzi ni kipimo cha damu (mRDT au kipimo cha maabara). Matibabu hutegemea aina ya vimelea na uzito wa ugonjwa, na hupangwa na mtaalamu wa afya; malaria kali inahitaji hospitali.",
        en: "Assessment is a blood test (rapid test or microscopy). Treatment depends on the parasite species and severity, is prescribed by a health professional, and severe malaria requires hospital admission." },
      { sw: "Pata ushauri ikiwa homa imeshatokea wewe au mtoto, hasa msimu wa mvua, au baada ya kutembelea eneo lenye malaria. Usisubiri dalili ziwe kali.",
        en: "Seek advice for any fever in yourself or a child, especially in the rainy season or after visiting a malaria area. Do not wait for symptoms to worsen." },
      { sw: "Dharura: kushtuka, kuchanganyikiwa, usingizi mwingi usio wa kawaida, rangi ya njano ya macho au ngozi, mkojo mweusi, kukataa kunywa au kunyonya, au dalili za upungufu wa pumzi. Haya ni maonyo ya malaria kali; fikia hospitali mara moja.",
        en: "Emergency: seizures, confusion, abnormal drowsiness, yellow eyes or skin, dark urine, refusal to drink or breastfeed, or breathing difficulty. These signal severe malaria; reach a hospital immediately." }
    ] },

  /* ---------- HIV ---------- */
  { id: "hiv", cat: "infectious", title: { sw: "HIV na UKIMWI", en: "HIV and AIDS" },
    summary: { sw: "HIV ni virusi inayopunguza kinga ya mwili. Inazuilika kwa tabia salama na kupima, na inatibiika kwa matibabu ya kila siku yanayoruhusu kuishi maisha ya afya na marefu.",
               en: "HIV is a virus that weakens immunity. It is preventable through safe practices and testing, and treatable with daily medicines that allow a long healthy life." },
    paras: [
      { sw: "HIV (virusi ya upungufu wa kinga ya mwili) inashambulia seli za kinga za mwili, na bila matibabu inaendelea hatua kwa hatua kufikia UKIMWI, hali ambayo mwili hawezi kupambana na maambukizi na saratani za kawaida.",
        en: "HIV (human immunodeficiency virus) attacks immune cells and, without treatment, progresses over years to AIDS, a state in which the body cannot fend off common infections and certain cancers." },
      { sw: "HIV inapatikana kwa damu, uke, shahawa na maziwa ya mama mwenye virusi. Hatari kuu ni ngono bila kinga na kushiriki vifaa vya kudunga vinavyotumiwa na mtu mwingine.",
        en: "HIV is transmitted through blood, vaginal and seminal fluids, and breast milk of an infected person. The main risks are unprotected sex and shared needles or cutting equipment." },
      { sw: "Hatari huongezeka kwa washirika wengi wa ngono bila kinga, kushiriki vifaa vya kudunga, kuchora au kupenya mwili, na kuwa na magonjwa mengine ya ngono. Maambukizi hayapatikani kwa mikono, kushiriki vyombo au kumbusa.",
        en: "Risk rises with multiple unprotected partnerships, sharing injection or tattooing equipment, and having other sexually transmitted infections. HIV is not spread by hands, shared utensils or kissing." },
      { sw: "Dalili za mapema baada ya maambukizi zinaweza kufanana na homa ya mafua; kisha kipindi kirefu cha kukaa kimya kinafuata. UKIMWI huleta maambukizi yanayorudia, kupoteza uzito sana, kifua kikuu na saratani fulani.",
        en: "Early symptoms can resemble flu; a long silent period follows. AIDS brings recurring infections, severe weight loss, tuberculosis and certain cancers." },
      { sw: "Bila matibabu, kinga ya mwili inashuka mpaka maambukizi ya kawaida yawe hatari kwa maisha; pia mama mwenye virusi asiyetibiwa anaweza kuwaambukiza mtoto wake.",
        en: "Without treatment immunity falls until ordinary infections become life-threatening, and an untreated mother can pass the virus to her baby." },
      { sw: "Kuzuia kunahusisha kutumia kinga kila wakati wa ngono, kupima kwa wote wawili, kutumia vifaa vya mara moja kwa kudunga na kuchora mwili, na kwa walio katika hatari kubwa, dawa za kuzuia (PrEP) kwa ushauri wa mtaalamu.",
        en: "Prevention means consistent condom use, testing as a couple, single-use needles and tattooing equipment, and for people at substantial risk, preventive medicines (PrEP) prescribed by a professional." },
      { sw: "Uchunguzi ni kipimo cha damu kinachopatikana bure na bila usiri kwenye vituo vya afya. Matibabu ni dawa za kila siku (ART) zinazotolewa bure Tanzania; zinazuia virusi kuzaa, huruhusu watoto kuzaliwa wakiwa wameepuka virusi, na kuwezesha maisha ya afya na ya kawaida.",
        en: "Assessment is a blood test available free and confidentially at health facilities. Treatment is daily antiretroviral therapy, provided at no cost in Tanzania; it stops the virus multiplying, enables babies to be born free of HIV, and supports a normal healthy life." },
      { sw: "Pata ushauri baada ya ngono isiyolindwa, ajali ya kudungwa au kushiriki vifaa vya mtu mwingine, au ikiwa wewe au mwenzi wako mnataka kupima kwa usiri kamili.",
        en: "Seek advice after unprotected sex, a needle-stick or shared equipment exposure, or whenever you or your partner want fully confidential testing." },
      { sw: "HIV yenyewe mara nyingi haileti dharura, lakini homa kali, kupumua kwa shida, kushtuka au kupoteza uzito wa ghafla kwa mtu aliye na virusi yanahitaji uchunguzi wa haraka. Baada ya kuathiriwa hivi karibuni, dawa za kuzuia maambukizi (PEP) zinaanza ndani ya saa 72.",
        en: "HIV itself rarely causes an emergency, but high fever, breathlessness, seizures or sudden weight loss in a person with HIV need urgent review. After a recent exposure, preventive medicines (PEP) must start within 72 hours." }
    ] },

  /* ---------- Breast cancer ---------- */
  { id: "breast-cancer", cat: "womens-health", title: { sw: "Saratani ya Matiti", en: "Breast Cancer" },
    summary: { sw: "Saratani ya matiti hutokea seli za matiti kukua bila udhibiti. Kutambua mapema kwa uangalizi wa mabadiliko ya matiti huongeza sana nafasi za matibabu yenye mafanikio.",
               en: "Breast cancer arises when breast cells grow uncontrollably. Early detection through breast awareness and screening greatly improves treatment outcomes." },
    paras: [
      { sw: "Saratani ya matiti huathiri hasa wanawake, ingawa inaweza pia kuathiri wanaume. Inaanza ndani ya tishu za matiti au njia za maziwa na inaweza kuenea kwenye viungo vingine ikiwa itabaki bila kutambuliwa.",
        en: "Breast cancer mostly affects women, though it can occur in men. It begins in breast tissue or milk ducts and can spread to other organs if not detected." },
      { sw: "Visababishi vingi vya saratani ya matiti havina sababu moja bayana; mabadiliko ya jeni kama BRCA1 na BRCA2 huongeza hatari kwa familia fulani.",
        en: "Most breast cancers have no single identified cause; gene changes such as BRCA1 and BRCA2 raise risk in some families." },
      { sw: "Hatari huongezeka na umri, historia ya familia, hedhi ya kuanza kabla ya umri wa miaka 12, kukoma hedhi baada ya miaka 55, kutokuwa na watoto, uzito mkubwa baada ya kukoma hedhi, pombe na tiba ya homoni.",
        en: "Risk increases with age, family history, starting periods before age 12, menopause after 55, not having children, obesity after menopause, alcohol and hormone therapy." },
      { sw: "Mabadiliko yanayopaswa kuangaliwa ni uvimbe kwenye matiti au kwapani, mabadiliko ya ukubwa au umbo la matiti, kuvuta ndani ya ngozi ya matiti, kutokwa damu au maji kwa kinena, na mabadiliko ya ngozi ya matiti.",
        en: "Warning changes include a lump in the breast or armpit, a change in size or shape, skin dimpling, discharge or blood from the nipple, and skin changes over the breast." },
      { sw: "Ikiwa itagunduliwa mwishoni, saratani ya matiti inaweza kuenea kwenye mifupa, mapafu, ini na ubongo; kutambuliwa mapema kunazuia haya.",
        en: "Detected late, breast cancer can spread to bones, lungs, liver and brain; early detection prevents this." },
      { sw: "Kujua matiti yako kwa kuyachupa kila mwezi baada ya hedhi, uchunguzi wa kliniki kwa wanawake kwa umri na hatari zinazolingana na mwongozo wa afya, kudumisha uzito wa afya, kunyonyesha kadri inavyowezekana na kupunguza pombe huongeza uwezo wa kutambua mapema.",
        en: "Monthly breast self-examination after periods, clinical screening at ages and risk levels matching national guidance, healthy weight, breastfeeding where possible and limiting alcohol all support early detection." },
      { sw: "Uchunguzi hujumuisha uchunguzi wa kliniki, picha za matiti (mammogram au ultrasound) na kipimo cha tishu (biopsy). Matibabu hupangwa na timu ya hospitali na yanaweza kujumuisha upasuaji, tiba ya mnururisho, kemotherapi au tiba ya homoni kulingana na aina na hatua ya saratani.",
        en: "Assessment includes clinical examination, breast imaging (mammogram or ultrasound) and tissue biopsy. Treatment is planned by a hospital team and may involve surgery, radiotherapy, chemotherapy or hormone therapy depending on type and stage." },
      { sw: "Pata ushauri haraka kwa uvimbe wowote mpya wa matiti au kwapani, mabadiliko yoyote ya ngozi ya matiti, au kutokwa chochote kwa kinena; wenye historia ya familia wanashauriwa kuanza uchunguzi wa mapema.",
        en: "Seek advice promptly for any new breast or armpit lump, any skin change, or any nipple discharge; people with a family history should begin checks earlier." },
      { sw: "Saratani yenyewe si dharura ya dakika, lakini kutokwa damu nyingi kwa kinena au kidonda chenye kuvimba kwenye matiti kinahitaji uchunguzi wa haraka.",
        en: "The cancer itself is not a minute-level emergency, but heavy nipple bleeding or an ulcerating breast wound needs urgent assessment." }
    ] },

  /* ---------- Cervical cancer ---------- */
  { id: "cervical-cancer", cat: "womens-health", title: { sw: "Saratani ya Shingo ya Kizazi", en: "Cervical Cancer" },
    summary: { sw: "Saratani ya shingo ya kizazi inazuilika kwa kuzuia maambukizi ya HPV, chanjo na uchunguzi wa mapema (screening). Hali ya mwanzoni mara nyingi haina dalili, kwa hiyo uchunguzi ndiyo njia kuu ya kuitambua.",
               en: "Cervical cancer is preventable through HPV infection control, vaccination and early screening. Early disease is often silent, so screening is the main way it is found." },
    paras: [
      { sw: "Saratani ya shingo ya kizazi huanza kwenye seli za sehemu ya chini ya kizazi. Maendeleo yake huanza kwa mabadiliko ya seli yasiyo na saratani yanayoweza kugunduliwa na kutibiwa kabla ya kuwa saratani.",
        en: "Cervical cancer begins in cells of the lower part of the womb. It usually starts as non-cancerous cell changes that can be detected and treated before becoming cancer." },
      { sw: "Chanzo kikuu ni maambukizi ya mfululizo wa aina za HPV zenye hatari kubwa, zenye kuenezwa kwa kufanya ngono. Sigara na kuwa na HIV huongeza uwezekano wa mabadiliko kuendelea.",
        en: "The dominant cause is persistent infection with high-risk HPV types, transmitted sexually. Smoking and HIV increase the chance that changes progress." },
      { sw: "Hatari huongezeka na kuanza ngono kwa umri mdogo, washirika wengi, kutotumia kinga, kuvuta sigara na kuwa na kinga dhaifu.",
        en: "Risk rises with early sexual debut, multiple partners, unprotected sex, smoking and weakened immunity." },
      { sw: "Hali ya mwanzoni mara nyingi haina dalili. Dalili zinazoonekana baadaye zinajumuisha kutokwa damu baada ya ngono, kutokwa damu au maji yenye harufu mbaya kati ya hedhi, na maumivu ya kiunoni.",
        en: "Early disease is usually silent. Later signs include bleeding after sex, bleeding or unpleasant discharge between periods, and pelvic or back pain." },
      { sw: "Ikiwa itaendelea, inaweza kuathiri viungo vya karibu, kusababisha kutokwa damu kali na maumivu ya muda mrefu, na kuenea kwenye tezi za mfuko wa damu na viungo vingine.",
        en: "Advanced disease can invade nearby organs causing severe bleeding and constant pain, and can spread to lymph nodes and distant organs." },
      { sw: "Kuzuia kuna uwezo mkubwa: chanjo ya HPV kwa wasichana ndani ya ratiba ya mpango wa afya, uchunguzi wa kizazi (screening) kwa wanawake kwa umri unaolingana na mwongozo wa afya, kutumia kinga na kuepuka sigara.",
        en: "Prevention is highly effective: HPV vaccination for girls within the national programme schedule, cervical screening for women at guideline ages, condom use and avoiding tobacco." },
      { sw: "Uchunguzi wa screening (kama vipimo vya VIA au Pap smear) hutambua mabadiliko ya seli mapema. Matibabu ya mabadiliko ya mwanzoni ni madogo na madhubuti; saratani iliyoendelea hupangwa na timu ya hospitali kwa upasuaji, mnururisho au kemotherapi.",
        en: "Screening tests such as visual inspection or Pap smears detect early cell changes. Treatment of early changes is minor and highly effective; established cancer is managed by a hospital team with surgery, radiotherapy or chemotherapy." },
      { sw: "Pata ushauri kwa kutokwa damu yoyote baada ya ngono, kutokwa damu au maji yasiyo ya kawaida kati ya hedhi, au maumivu ya kiunoni ya muda mrefu.",
        en: "Seek advice for any bleeding after sex, unusual bleeding or discharge between periods, or persistent pelvic pain." },
      { sw: "Kutokwa damu kali na kudhoofika kwa haraka kunahitaji uchunguzi wa dharura.",
        en: "Heavy bleeding with rapid weakening requires emergency assessment." }
    ] },

  /* ---------- Prostate enlargement ---------- */
  { id: "prostate-enlargement", cat: "mens-health", title: { sw: "Kuzidi kwa Prostati (BPH)", en: "Prostate Enlargement (BPH)" },
    summary: { sw: "Kuzidi kwa prostati ni hali isiyo ya saratani inayoathiri wanaume wanapokua katika umri. Inasababisha dalili za kukojoa na inatibiwa kwa dawa au upasuaji kwa ushauri wa mtaalamu.",
               en: "Prostate enlargement is a non-cancerous condition of ageing men. It causes urinary symptoms and is managed with medicines or surgery as advised by a professional." },
    paras: [
      { sw: "Prostati ni tezi ndogo chini ya kibofu cha mkojo ya wanaume. Kwa wanaume wengi wanapofika umri wa miaka 50 na kuendelea, prostati inakua na kubanwa njia ya mkojo, hali inayoitwa BPH; hii ni tofauti na saratani ya prostati.",
        en: "The prostate is a small gland below the bladder in men. From around age 50 it commonly enlarges and presses on the urine passage, a condition called BPH; this is distinct from prostate cancer." },
      { sw: "Ukuaji unasababishwa na mabadiliko ya homoni yanayotokea na umri; si ishara ya maambukizi wala tabia mbaya.",
        en: "The growth is driven by age-related hormone changes; it is not a sign of infection or personal fault." },
      { sw: "Hatari kubwa ni umri; hali huathiri wanaume wengi zaidi ya miaka 60. Historia ya familia inaweza kuongeza uwezekano.",
        en: "The dominant risk factor is age, with the condition common beyond 60. A family history may add likelihood." },
      { sw: "Dalili ni mkondo wa mkojo dhaifu, kushindwa kumaliza kukojoa, kukojoa mara nyingi hasa usiku, kuchelewa kuanza kukojoa, hisia ya kujisaidia bila kupata faragha, na wakati mwingine mkojo kutokwa kidogo baada ya kumaliza.",
        en: "Symptoms include weak urinary stream, difficulty finishing, frequent urination especially at night, hesitancy, a feeling of incomplete emptying, and sometimes dribbling." },
      { sw: "Bila kudhibitiwa, inaweza kusababisha kubana kwa kibofu cha mkojo, mawe kwenye kibofu, maambukizi ya njia ya mkojo na, kwa wachache, kushindwa kwa figo.",
        en: "Unmanaged, it can cause bladder retention, bladder stones, urinary infections and, rarely, kidney damage." },
      { sw: "Hakuna kuzuia kwa uhakika kimejulikana; kushirikisha shughuli za mwili, kudumisha uzito wa afya na kupunguza vinywaji vya jioni kunaweza kupunguza dalili za usiku.",
        en: "No certain prevention exists; staying active, keeping a healthy weight and limiting evening fluids can ease night-time symptoms." },
      { sw: "Uchunguzi hujumuisha maswali ya dalili, uchunguzi wa prostati na vipimo vya damu na mkojo ili kuitofautisha na saratani au maambukizi. Matibabu hupangwa na mtaalamu: dawa zinazorahisisha mkondo wa mkojo, na kwa hali nzito upasuaji.",
        en: "Assessment covers symptom questions, a prostate examination and blood and urine tests to distinguish enlargement from cancer or infection. Treatment is professional-led: medicines that improve flow and, for severe cases, surgery." },
      { sw: "Pata ushauri ikiwa dalili za kukojoa zimebadilika kwa miezi mingi, zikiharibu usingizi au zikileta hisia ya kujaa daima.",
        en: "Seek advice if urinary symptoms have persisted for months, disturb sleep, or cause constant fullness." },
      { sw: "Dharura: kushindwa kukojoa kabisa na maumivu kali ya tumbo la chini pamoja na kibofu kilichojaa ni dharura ya hospitali.",
        en: "Emergency: complete inability to pass urine with severe lower abdominal pain and a swollen bladder is a hospital emergency." }
    ] },

  /* ---------- UTI ---------- */
  { id: "uti", cat: "kidney", title: { sw: "Maambukizi ya Njia ya Mkojo (UTI)", en: "Urinary Tract Infection (UTI)" },
    summary: { sw: "UTI ni maambukizi ya bakteria kwenye njia ya mkojo. Ni ya kawaida kwa wanawake, inatibiwa kwa antibiotiki zilizopangwa na mtaalamu, na dalili za kuhusiana na figo ni ishara ya hatari.",
               en: "A UTI is a bacterial infection of the urinary tract. It is common in women, treatable with prescribed antibiotics, and kidney involvement is a danger sign." },
    paras: [
      { sw: "UTI hutokea bakteria, mara nyingi kutoka kwenye utumbo, zinapopanda kuingia njia ya mkojo na kuzaliana hapo, hasa kibofuni. Wanawake wanaathiriwa mara kumi zaidi kwa sababu ya muundo wa mwili.",
        en: "A UTI occurs when bacteria, usually from the bowel, climb into the urinary tract and multiply, most often in the bladder. Women are affected far more often because of anatomy." },
      { sw: "Bakteria ya Escherichia coli ndiyo chanzo cha kawaida; mkojo kusimama kwa muda mrefu, mawe ya kibofu na kukaa muda mrefu bila kujisaidia husaidia maambukizi kuanza.",
        en: "Escherichia coli is the usual organism; stagnant urine, bladder stones and long periods without emptying the bladder all help infection take hold." },
      { sw: "Hatari huongezeka kwa wanawake, wajawazito, wagonjwa wa kisukari, wenye mawe ya figo na watumiaji wa katheta ya mkojo.",
        en: "Risk rises for women, pregnant women, people with diabetes, those with stones, and users of urinary catheters." },
      { sw: "Dalili ni maumivu au kuchoma wakati wa kukojoa, kukojoa mara nyingi na kwa haraka, hisia ya kukojoa bila mkojo wa kutosha, mkojo wenye harufu kali na wakati mwingine damu.",
        en: "Symptoms are burning on urination, frequent urgent urination, a feeling of needing to pass urine with little output, strong-smelling urine and sometimes blood." },
      { sw: "Ikiwa maambukizi yatapanda hadi figo (pyelonephritis), kunaweza kuhusiana na homa, maumivu ya nyuma ya kiuno na kutapuka; hii ni hatari zaidi.",
        en: "If infection ascends to the kidneys, fever, loin pain and vomiting can follow; this is far more serious." },
      { sw: "Kunywa maji ya kutosha, kujisaidia mara unapohisi, usafi unaofaa kwa wanawake, na kutibu mawe ya kibofu yanapopatikana husaidia kuzuia marudio.",
        en: "Drinking enough water, voiding when the urge comes, appropriate hygiene practices for women, and treating bladder stones when present help prevent recurrences." },
      { sw: "Uchunguzi unaweza kujumuisha kipimo cha mkojo. Matibabu ni antibiotiki zilizopangwa na mtaalamu; kumaliza kozi yote ni muhimu ili kuzuia marudio na usumaku.",
        en: "Assessment may include a urine test. Treatment is a professionally prescribed antibiotic course; completing the full course prevents relapse and resistance." },
      { sw: "Pata ushauri kwa dalili zozote hapo juu, hasa ukiwa mjamzito, mgonjwa wa kisukari au dalili zikirudia mara kwa mara.",
        en: "Seek advice for any of the above symptoms, especially in pregnancy or diabetes, or when symptoms keep returning." },
      { sw: "Dharura: homa kali, kutetemeka, maumivu kali ya nyuma ya kiuno, kutapuka au kuchanganyikiwa kunaweza kuwa maambukizi ya figo na kunahitaji hospitali mara moja.",
        en: "Emergency: high fever with shaking chills, severe loin pain, vomiting or confusion may indicate kidney infection and needs hospital care immediately." }
    ] },

  /* ---------- Depression ---------- */
  { id: "depression", cat: "wellness", title: { sw: "Unyogovu (Depression)", en: "Depression" },
    summary: { sw: "Unyogovu ni ugonjwa wa afya ya akili unaofanya hali ya moyo kushuka kwa wiki nyingi. Unatibiika, na kutafuta usaidizi wa mapema ni hatua ya nguvu, si udhaifu.",
               en: "Depression is a mental health condition in which mood stays low for weeks. It is treatable, and seeking help early is a step of strength, not weakness." },
    paras: [
      { sw: "Unyogovu ni zaidi ya huzuni ya kawaida; ni hali inayoathiri mawazo, hisia, usingizi, hamu ya chakula na uwezo wa kufanya shughuli za kila siku kwa wiki kadhaa au mwezi mrefu.",
        en: "Depression is more than ordinary sadness; it is a condition that affects thoughts, feelings, sleep, appetite and daily functioning over weeks or longer." },
      { sw: "Chanzo ni mchanganyiko wa sababu za kibaolojia (kemikali za ubongo, urithi), za kisaikolojia na za kijamii kama upotezaji, mkazo wa muda mrefu au magonjwa ya mwili.",
        en: "Causes combine biological factors (brain chemistry, inheritance), psychological factors and social ones such as loss, chronic stress or physical illness." },
      { sw: "Hatari huongezeka na historia ya familia, magonjwa ya muda mrefu, mazingira magumu, matumizi ya pombe au dawa za kulevya, na kukosa msaada wa kijamii.",
        en: "Risk rises with family history, chronic illness, hardship, alcohol or substance use, and lack of social support." },
      { sw: "Dalili ni huzuni ya muda mrefu au kukosa hamu ya shughuli zenye furaha kwa wiki mbili au zaidi, mabadiliko ya usingizi na hamu ya chakula, uchovu, hisia za kutokuwa na thamani, matatizo ya kuzingatia na wakati mwingine mawazo ya kujidhuru.",
        en: "Symptoms include persistent low mood or loss of enjoyment for two weeks or more, changes in sleep and appetite, fatigue, feelings of worthlessness, poor concentration, and sometimes thoughts of self-harm." },
      { sw: "Bila usaidizi, unyogovu unaweza kuvuruga kazi, masomo na mahusiano, kuongeza matumizi ya pombe na kuongeza hatari ya kujidhuru.",
        en: "Without help, depression can disrupt work, study and relationships, increase alcohol use, and raise the risk of self-harm." },
      { sw: "Kujenga uhusiano wa karibu na familia na marafiki, shughuli za mwili za kawaida, usingizi wenye mpangilio, kupunguza pombe na kutafuta usaidizi wa mapema hupunguza hatari na kuharakisha uponyaji.",
        en: "Strong friendships and family ties, regular physical activity, steady sleep, reduced alcohol and early help-seeking all lower risk and speed recovery." },
      { sw: "Uchunguzi na matibabu hutokea na mtaalamu wa afya ya akili au afya kwa ujumla: ushauri nasaha (counselling) unaofaa, mabadiliko ya mtindo wa maisha, na kwa hali za kati hadi kali, dawa za unyogovu zilizopangwa na mtaalamu.",
        en: "Assessment and treatment come through mental health or general health services: appropriate counselling, lifestyle change and, for moderate to severe illness, antidepressants prescribed by a professional." },
      { sw: "Pata ushauri ikiwa dalili zimekaa wiki mbili au zaidi, zikiwa zimeathiri kazi au mahusiano, au ikiwa mtu wa karibu anakuona umebadilika kwa muda mrefu.",
        en: "Seek advice if symptoms have lasted two weeks or more, if work or relationships are suffering, or if someone close notices a lasting change in you." },
      { sw: "Dharura: mawazo ya kujidhuru, mipango ya kujifanya uharifu, au kuzungumza kuhusu kuwaacha wote. Hakikisha mtu hapuachi peke yake na msaada wa haraka wa mtaalamu unafikiwa.",
        en: "Emergency: thoughts of self-harm or suicide, any plan to act on them, or talk of leaving everyone behind. Ensure the person is not left alone and urgent professional or crisis-line help is reached." }
    ] },

  /* ---------- Healthy nutrition ---------- */
  { id: "nutrition", cat: "wellness", title: { sw: "Lishe Bora na Mtindo wa Maisha wa Afya", en: "Healthy Nutrition and Lifestyle" },
    summary: { sw: "Lishe bora ni nguzo kuu ya kuzuia magonjwa mengi ya muda mrefu. Mwongozo wa WHO unasisitiza mboga na matunda, nafaka nzima, protini safi na kupunguza chumvi, sukari na mafuta yaliyoongezwa.",
               en: "Good nutrition is a pillar of preventing many long-term diseases. WHO guidance emphasises vegetables and fruits, whole grains, clean protein and less salt, sugar and added fats." },
    paras: [
      { sw: "Lishe bora inamaanisha mwili kupata virutubisho vinavyotosha na kwa uwiano kupitia vyakula mbalimbali, pamoja na maji safi, ili kudumisha nguvu, kinga na uwezo wa kufanya kazi.",
        en: "Good nutrition means the body receives sufficient and balanced nutrients from a varied diet, with safe water, sustaining energy, immunity and function." },
      { sw: "Lishe duni hutokana na upatikanaji mdogo wa vyakula safi, kutegemea vyakula vya haraka vilivyochakatwa sana, na kukosa uelewa wa saizi sahihi za sahani.",
        en: "Poor nutrition stems from limited access to fresh foods, reliance on heavily processed fast foods and lack of awareness of appropriate portion sizes." },
      { sw: "Hatari ya lishe duni huongezeka katika maisha ya mijini yanayotegemea vyakula vya haraka, kwa familia zenye kipato kidogo, kwa watoto wanaopewa vinywaji vyenye sukari badala ya chakula, na kwa wazee wanaokula aina chache za vyakula.",
        en: "Risk grows in city diets built on fast food, in low-income households, in children given sugary drinks in place of meals, and in elderly people eating a narrow range of foods." },
      { sw: "Ishara za lishe duni ni uchovu wa muda mrefu, kuwa mara kwa mara na magonjwa, kupoteza au kupanda uzito bila mpango, majeraha kuchelewa kupona na kwa watoto, kupungua kwa kasi ya kukua.",
        en: "Signs of poor nutrition include constant fatigue, frequent minor illness, unplanned weight loss or gain, slow wound healing and, in children, stunted growth." },
      { sw: "Lishe duni ya muda mrefu inachangia unene mkubwa, kisukari cha aina ya 2, shinikizo kali la damu, upungufu wa damu na upungufu wa vitamini na madini.",
        en: "Long-term poor diet contributes to obesity, type 2 diabetes, high blood pressure, anaemia and vitamin and mineral deficiencies." },
      { sw: "Jaza nusu ya sahani kwa mboga, robo kwa nafaka nzima na robo kwa protini; chagua matunda badala ya vinywaji vyenye sukari; weka chumvi kidogo kwenye pikio; penda mafuta ya mboga; kunywa maji safi na fanya shughuli za mwili kwa dakika 150 kwa wiki.",
        en: "Fill half the plate with vegetables, a quarter with whole grains and a quarter with protein; choose fruit over sugary drinks; salt food lightly at cooking; prefer plant oils; drink safe water and keep about 150 minutes of activity weekly." },
      { sw: "Kwa maamuzi ya lishe ya kibinafsi, hasa ukiwa na kisukari, ugonjwa wa figo, ujauzito au mzigo wowote wa kiafya, kupanga na mtaalamu wa lishe au afya ndiyo njia salama ya kubadilisha tabia za kula.",
        en: "For personal nutrition decisions, especially with diabetes, kidney disease or pregnancy, planning with a nutrition or health professional is the safe way to change eating habits." },
      { sw: "Pata ushauri ikiwa una ishara za lishe duni, unapanga kupunguza uzito kwa njia ya haraka, au unahitaji mwongozo wa lishe kwa mtoto, ujauzito au ugonjwa wa muda mrefu.",
        en: "Seek advice if you show signs of poor nutrition, plan rapid weight change, or need dietary guidance for a child, pregnancy or chronic condition." },
      { sw: "Lishe yenyewe haina ishara za dharura, lakini kutetemeka, kutapuka na kuchanganyikiwa kwa mgonjwa wa kisukari anayefunga lishe kali kunaweza kuwa sukari ya chini yenye hatari; tafuta msaada mara moja.",
        en: "Nutrition itself has no emergency signs, but shakiness, vomiting or confusion in a person with diabetes who is fasting strictly may be dangerously low sugar; get help at once." }
    ] }
];
