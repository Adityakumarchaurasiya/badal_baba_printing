/* ==========================================================================
   Badal Baba Printing Press & Digital Services — Interactive Logic
   Covers all 26 services from the shop reference board, EN/HI toggle,
   live search, category filtering, checklist modal, and WhatsApp order form.
   ========================================================================== */

(() => {
  const WHATSAPP_PRIMARY = "919162506611";
  let currentLang = "en";
  let activeCategory = "all";
  let activeQuery = "";
  let modalServiceId = null;

  /* ---------- Image Fallback Handler ---------- */
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const fb = img.getAttribute("data-fallback");
        if (fb && img.src !== fb) {
          img.src = fb;
        }
      },
      { once: true }
    );
  });

  /* ---------- Minimal Crisp Icons (inline SVG) ---------- */
  const ICONS = {
    card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 9l10 5 10-5"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>`,
    banner: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20l5-4 5 4"/></svg>`,
    printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    idcard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8.5" cy="11.5" r="2"/><path d="M14 10h4M14 14h4M6 16c.6-1.2 1.5-1.8 2.5-1.8s1.9.6 2.5 1.8"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    laptop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    type: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
  };

  /* ---------- Category Labels ---------- */
  const CAT_LABELS = {
    wedding: { en: "Wedding & Religious", hi: "शादी और धार्मिक कार्ड" },
    printing: { en: "Printing & Cards", hi: "प्रिंटिंग और कार्ड" },
    "gov-id": { en: "ID Assistance", hi: "पहचान पत्र सहायता" },
    digital: { en: "Certificates & Digital", hi: "प्रमाण पत्र और डिजिटल" }
  };

  /* ---------- Complete 26 Services (Exact Match to Shop Board) ---------- */
  const SERVICES = [
    // Wedding & Religious (6)
    {
      id: "wedding-cards",
      cat: "wedding",
      icon: "card",
      en: "Wedding Invitation Cards",
      hi: "शादी के निमंत्रण कार्ड",
      descEn: "Stylish modern and classic wedding card designs printed cleanly in Hindi or English.",
      descHi: "हिन्दी और अंग्रेजी में आकर्षक व आधुनिक शादी कार्ड की साफ-सुथरी छपाई।",
      metaEn: "Custom wording & quantity",
      metaHi: "मनपसंद मैटर और संख्या",
      docsEn: ["Bride & groom names with parents' names", "Event dates, venues & timings", "Desired quantity & card style", "Hindi or English draft matter"],
      docsHi: ["वर-वधू व माता-पिता के नाम", "कार्यक्रम तिथि, स्थान व समय", "कुल कार्ड संख्या और डिजाइन", "हिन्दी या अंग्रेजी मैटर"]
    },
    {
      id: "traditional-wedding-cards",
      cat: "wedding",
      icon: "spark",
      en: "Traditional Wedding Cards",
      hi: "पारंपरिक शादी कार्ड",
      descEn: "Rich cultural motifs, traditional borders, and festive red-gold layouts for family weddings.",
      descHi: "पारंपरिक डिजाइन, शुभ चिह्नों व लाल-सुनहरे रंगों में सुंदर शादी कार्ड।",
      metaEn: "Classic & foil-style designs",
      metaHi: "क्लासिक और पारंपरिक डिजाइन",
      docsEn: ["Family invite list / hosts' names", "Wedding ceremony schedule", "Venue address & contact number", "Quantity & envelope preference"],
      docsHi: ["दर्शनाभिलाषी / परिवार के नाम", "विवाह कार्यक्रम सूची", "स्थान पता और मोबाइल नंबर", "कार्ड संख्या और लिफाफा"]
    },
    {
      id: "religious-cards",
      cat: "wedding",
      icon: "spark",
      en: "Religious Invitation Cards",
      hi: "धार्मिक निमंत्रण कार्ड",
      descEn: "Devotional invitations for puja, katha, griha pravesh, mundan, and temple celebrations.",
      descHi: "पूजा, कथा, गृह प्रवेश, मुंडन और धार्मिक आयोजनों के निमंत्रण कार्ड।",
      metaEn: "Devotional artwork options",
      metaHi: "धार्मिक चित्र व सुंदर डिजाइन",
      docsEn: ["Program name (Puja / Katha / Utsav)", "Date, time & venue details", "Organizers / family names", "Quantity needed"],
      docsHi: ["आयोजन का नाम", "तिथि, समय और स्थान", "आयोजक / परिवार के नाम", "कुल कार्ड संख्या"]
    },
    {
      id: "custom-card-printing",
      cat: "wedding",
      icon: "card",
      en: "Custom Card Printing",
      hi: "कस्टम कार्ड प्रिंटिंग",
      descEn: "Personalized cards for birthdays, anniversaries, shop openings, and special occasions.",
      descHi: "जन्मदिन, सालगिरह, उद्घाटन और खास अवसरों के लिए कस्टम कार्ड प्रिंटिंग।",
      metaEn: "Tailored size & layout",
      metaHi: "पसंद अनुसार साइज और डिजाइन",
      docsEn: ["Occasion title & message", "Optional photo or logo", "Size & paper finish choice", "Quantity required"],
      docsHi: ["अवसर का नाम व संदेश", "फोटो या लोगो (यदि हो)", "साइज और पेपर पसंद", "कुल संख्या"]
    },
    {
      id: "ashtayam-invitation",
      cat: "wedding",
      icon: "spark",
      en: "Ashtayam Invitation Printing",
      hi: "अष्टयाम निमंत्रण प्रिंटिंग",
      descEn: "Traditional Ashtayam / Akhand Kirtan cards with clear devotional Hindi layout.",
      descHi: "अष्टयाम और अखंड कीर्तन के लिए भक्तिमय हिन्दी निमंत्रण कार्ड।",
      metaEn: "Hindi devotional formats",
      metaHi: "भक्तिमय हिन्दी प्रारूप",
      docsEn: ["Committee / host family names", "Start & conclusion dates and timings", "Temple / venue location", "Total card count"],
      docsHi: ["समिति या यजमान परिवार के नाम", "प्रारंभ व समापन तिथि और समय", "मंदिर / स्थान पता", "कुल कार्ड संख्या"]
    },
    {
      id: "hanuman-aradhana",
      cat: "wedding",
      icon: "spark",
      en: "Hanuman Aradhana Printing",
      hi: "हनुमान आराधना प्रिंटिंग",
      descEn: "Dedicated cards and pamphlets for Hanuman Aradhana, Sundarkand Path, and bhajan evenings.",
      descHi: "हनुमान आराधना, सुंदरकांड पाठ और भजन संध्या के लिए विशेष कार्ड प्रिंटिंग।",
      metaEn: "Cards & event handouts",
      metaHi: "निमंत्रण कार्ड व पर्चा",
      docsEn: ["Path / Aradhana details", "Date, time & prasad information", "Venue & host names", "Quantity required"],
      docsHi: ["पाठ / आराधना का विवरण", "तिथि, समय व प्रसाद सूचना", "स्थान और आयोजक नाम", "कुल संख्या"]
    },

    // Commercial & Photo Printing (7)
    {
      id: "flex-printing",
      cat: "printing",
      icon: "banner",
      en: "Flex Printing",
      hi: "फ्लेक्स बैनर प्रिंटिंग",
      descEn: "Bright, durable outdoor banners and shop boards for openings, promotions, and events.",
      descHi: "दुकान बोर्ड, उद्घाटन, प्रचार और कार्यक्रमों के लिए मजबूत व चमकीले फ्लेक्स बैनर।",
      metaEn: "Custom width × height",
      metaHi: "पसंद अनुसार साइज",
      docsEn: ["Banner size (feet / inches)", "Text matter & phone numbers", "Logo or product photos (if any)", "Mounting / eyelet preference"],
      docsHi: ["बैनर का साइज (फीट / इंच)", "लिखने वाला मैटर व फोन नंबर", "लोगो या फोटो (यदि हो)", "लगाने की आवश्यकता"]
    },
    {
      id: "visiting-card",
      cat: "printing",
      icon: "idcard",
      en: "Visiting Card Printing",
      hi: "विजिटिंग कार्ड प्रिंटिंग",
      descEn: "Neat single- or double-sided visiting cards for professionals, shops, and personal contacts.",
      descHi: "व्यापारियों और व्यक्तिगत संपर्क के लिए सिंगल या डबल साइडेड विजिटिंग कार्ड।",
      metaEn: "Matte & glossy options",
      metaHi: "मैट और ग्लॉसी विकल्प",
      docsEn: ["Name & designation", "Mobile number & email (optional)", "Address & short service line", "Quantity (e.g., 100 / 500 / 1000)"],
      docsHi: ["नाम और पद", "मोबाइल नंबर और ईमेल", "पता और कार्य विवरण", "कुल कार्ड संख्या"]
    },
    {
      id: "business-card",
      cat: "printing",
      icon: "idcard",
      en: "Business Card Printing",
      hi: "बिजनेस कार्ड प्रिंटिंग",
      descEn: "Brand-focused business cards with crisp logos, clean typography, and sturdy cardstock.",
      descHi: "मजबूत कार्डस्टॉक और साफ लोगो के साथ आकर्षक बिजनेस कार्ड प्रिंटिंग।",
      metaEn: "Brand-ready layouts",
      metaHi: "ब्रांड अनुरूप डिजाइन",
      docsEn: ["Business name & logo", "Services summary", "Phone, WhatsApp & address", "Single/double side & quantity"],
      docsHi: ["व्यापार का नाम और लोगो", "सेवाओं का संक्षिप्त विवरण", "फोन, व्हाट्सएप व पता", "संख्या और साइड पसंद"]
    },
    {
      id: "colour-printing",
      cat: "printing",
      icon: "printer",
      en: "Colour Printing",
      hi: "कलर प्रिंटिंग",
      descEn: "Vibrant colour prints for photos, school projects, flyers, certificates, and forms.",
      descHi: "फोटो, प्रोजेक्ट, पर्चा, प्रमाण पत्र और फॉर्म की स्पष्ट रंगीन प्रिंटिंग।",
      metaEn: "A4, Legal & custom paper",
      metaHi: "A4, लीगल व अन्य साइज",
      docsEn: ["PDF / JPG file (via WhatsApp or pen drive)", "Paper size (A4 / Legal / Photo)", "Number of copies", "Single or double side"],
      docsHi: ["PDF / फोटो फाइल (व्हाट्सएप या पेन ड्राइव)", "पेपर साइज", "कुल कॉपी संख्या", "एक या दोनों साइड"]
    },
    {
      id: "bw-printing",
      cat: "printing",
      icon: "printer",
      en: "Black & White Printing",
      hi: "ब्लैक एंड व्हाइट प्रिंटिंग",
      descEn: "Crisp, economical monochrome printing for study notes, applications, and bulk documents.",
      descHi: "नोट्स, आवेदन पत्र और सामान्य कागजातों की किफायती ब्लैक एंड व्हाइट प्रिंटिंग।",
      metaEn: "Fast single & bulk runs",
      metaHi: "तेज और किफायती प्रिंट",
      docsEn: ["PDF / Word document file", "Page range & copy count", "Paper size preference", "Front-back option if needed"],
      docsHi: ["PDF या वर्ड फाइल", "पेज और कॉपी संख्या", "पेपर साइज", "दोनों साइड विकल्प"]
    },
    {
      id: "pvc-card",
      cat: "printing",
      icon: "idcard",
      en: "PVC Card Printing",
      hi: "PVC कार्ड प्रिंटिंग",
      descEn: "Water-resistant, wallet-friendly PVC plastic card prints with clear photo and text detail.",
      descHi: "मजबूत, वाटर-रेसिस्टेंट और साफ फोटो वाले PVC प्लास्टिक कार्ड प्रिंट।",
      metaEn: "Durable plastic finish",
      metaHi: "मजबूत प्लास्टिक फिनिश",
      docsEn: ["Clear PDF or front/back card copy", "Correct holder name & details", "Quantity required", "Single or both-side print"],
      docsHi: ["साफ PDF या कार्ड कॉपी", "सही नाम व विवरण", "कुल संख्या", "एक या दोनों साइड"]
    },
    {
      id: "id-card",
      cat: "printing",
      icon: "idcard",
      en: "ID Card Printing",
      hi: "आईडी कार्ड प्रिंटिंग",
      descEn: "Clean ID cards for schools, coaching centers, shops, staff, and local organizations.",
      descHi: "स्कूल, कोचिंग, दुकान स्टाफ और संस्थाओं के लिए आईडी कार्ड प्रिंटिंग।",
      metaEn: "Single or batch orders",
      metaHi: "सिंगल व थोक ऑर्डर",
      docsEn: ["Organization logo & header details", "List of names, IDs & roles", "Passport-size photos", "Lanyard / holder requirement"],
      docsHi: ["संस्था का नाम और लोगो", "नाम, पद व आईडी सूची", "पासपोर्ट साइज फोटो", "रिबन / होल्डर आवश्यकता"]
    },

    // Government ID & Welfare Card Assistance (6)
    {
      id: "aadhaar-assist",
      cat: "gov-id",
      icon: "shield",
      en: "Aadhaar Assistance",
      hi: "आधार सहायता",
      descEn: "Online guidance for Aadhaar download, reprint status, address/mobile info checks, and prints.",
      descHi: "आधार डाउनलोड, रीप्रिंट स्थिति, विवरण जांच और प्रिंट के लिए ऑनलाइन सहायता।",
      metaEn: "Bring Aadhaar & linked mobile",
      metaHi: "आधार व लिंक मोबाइल साथ लाएं",
      docsEn: ["Aadhaar number / enrolment slip", "Registered mobile number for OTP", "Supporting proof (for updates as required)", "Note: Biometrics require authorized center"],
      docsHi: ["आधार नंबर या नामांकन पर्ची", "OTP के लिए रजिस्टर्ड मोबाइल", "आवश्यक पहचान/पता प्रमाण", "नोट: बायोमेट्रिक हेतु अधिकृत केंद्र आवश्यक"]
    },
    {
      id: "pan-assist",
      cat: "gov-id",
      icon: "shield",
      en: "PAN Card Assistance",
      hi: "पैन कार्ड सहायता",
      descEn: "Application help for new PAN requests, correction forms, e-PAN download, and printing.",
      descHi: "नए पैन आवेदन, सुधार फॉर्म, ई-पैन डाउनलोड और प्रिंट के लिए सहायता।",
      metaEn: "Application & print support",
      metaHi: "आवेदन और प्रिंट सहायता",
      docsEn: ["Aadhaar card & matching details", "Active mobile number & email ID", "2 passport-size photos (if applicable)", "Signature copy / supporting proof"],
      docsHi: ["आधार कार्ड (सही विवरण सहित)", "चालू मोबाइल नंबर और ईमेल", "2 पासपोर्ट फोटो (लागू हो तो)", "हस्ताक्षर कॉपी"]
    },
    {
      id: "voter-id-assist",
      cat: "gov-id",
      icon: "shield",
      en: "Voter ID Assistance",
      hi: "वोटर आईडी सहायता",
      descEn: "Guidance for new voter registration, correction requests, e-EPIC download, and status tracking.",
      descHi: "नए वोटर पंजीकरण, सुधार आवेदन, ई-वोटर डाउनलोड और स्थिति जांच सहायता।",
      metaEn: "Online form & tracking",
      metaHi: "ऑनलाइन फॉर्म व ट्रैकिंग",
      docsEn: ["Passport-size color photo", "Age & address proof", "Family EPIC number (if helpful)", "Active mobile number for OTP"],
      docsHi: ["रंगीन पासपोर्ट फोटो", "आयु और पता प्रमाण", "परिवार का EPIC नंबर (यदि हो)", "OTP हेतु मोबाइल नंबर"]
    },
    {
      id: "ration-card-assist",
      cat: "gov-id",
      icon: "shield",
      en: "Ration Card Assistance",
      hi: "राशन कार्ड सहायता",
      descEn: "Online assistance for ration card status checks, family member updates, and document preparation.",
      descHi: "राशन कार्ड आवेदन, स्थिति जांच, नाम जोड़ने व कागजात तैयारी में सहायता।",
      metaEn: "Family detail preparation",
      metaHi: "पारिवारिक विवरण तैयारी",
      docsEn: ["Aadhaar of all family members", "Bank passbook & residence proof", "Income certificate (where applicable)", "Passport photo of head of family"],
      docsHi: ["सभी सदस्यों का आधार कार्ड", "बैंक पासबुक व निवास प्रमाण", "आय प्रमाण पत्र (लागू होने पर)", "मुखिया का पासपोर्ट फोटो"]
    },
    {
      id: "ayushman-assist",
      cat: "gov-id",
      icon: "shield",
      en: "Ayushman Card Assistance",
      hi: "आयुष्मान कार्ड सहायता",
      descEn: "Eligibility check, online e-KYC guidance, download assistance, and card printouts.",
      descHi: "पात्रता जांच, ई-केवाईसी सहायता, कार्ड डाउनलोड और प्रिंटिंग सेवा।",
      metaEn: "Check eligibility & print",
      metaHi: "पात्रता जांच व प्रिंट",
      docsEn: ["Aadhaar card & linked mobile number", "Ration card / family ID (if applicable)", "Registered number for OTP verification"],
      docsHi: ["आधार कार्ड व लिंक मोबाइल", "राशन कार्ड / परिवार आईडी (यदि हो)", "OTP सत्यापन के लिए मोबाइल नंबर"]
    },
    {
      id: "labour-card-assist",
      cat: "gov-id",
      icon: "shield",
      en: "Labour Card Assistance",
      hi: "लेबर कार्ड सहायता",
      descEn: "Help with labour registration forms, renewal checks, document scanning, and card printouts.",
      descHi: "श्रमिक पंजीकरण फॉर्म, नवीनीकरण जांच, डॉक्यूमेंट स्कैन और प्रिंट सहायता।",
      metaEn: "Form filling & status help",
      metaHi: "फॉर्म व स्थिति जांच",
      docsEn: ["Aadhaar card & passport photo", "Bank passbook copy", "Work details / declaration", "Active mobile number"],
      docsHi: ["आधार कार्ड व पासपोर्ट फोटो", "बैंक पासबुक कॉपी", "कार्य विवरण / घोषणा पत्र", "चालू मोबाइल नंबर"]
    },

    // Certificates, Typing & Digital Services (7)
    {
      id: "caste-certificate",
      cat: "digital",
      icon: "doc",
      en: "Caste Certificate",
      hi: "जाति प्रमाण पत्र",
      descEn: "Online application assistance, document upload, receipt printout, and certificate download.",
      descHi: "जाति प्रमाण पत्र ऑनलाइन आवेदन, अपलोड, रसीद और प्रमाण पत्र प्रिंट सहायता।",
      metaEn: "Online filing & receipt",
      metaHi: "ऑनलाइन आवेदन व रसीद",
      docsEn: ["Aadhaar card / ID proof", "Passport-size photo", "Self-declaration & supporting family proof", "Active mobile number"],
      docsHi: ["आधार कार्ड / पहचान प्रमाण", "पासपोर्ट साइज फोटो", "स्वघोषणा व पारिवारिक प्रमाण", "मोबाइल नंबर"]
    },
    {
      id: "income-certificate",
      cat: "digital",
      icon: "doc",
      en: "Income Certificate",
      hi: "आय प्रमाण पत्र",
      descEn: "Online filing assistance for income certificates with receipt tracking and printed copy.",
      descHi: "आय प्रमाण पत्र के ऑनलाइन आवेदन, ट्रैकिंग और प्रिंट कॉपी के लिए सहायता।",
      metaEn: "Scholarship & job needs",
      metaHi: "छात्रवृत्ति व नौकरी हेतु",
      docsEn: ["Aadhaar card", "Passport-size photo", "Occupation & annual income details", "Active mobile number"],
      docsHi: ["आधार कार्ड", "पासपोर्ट फोटो", "व्यवसाय व वार्षिक आय विवरण", "मोबाइल नंबर"]
    },
    {
      id: "residential-certificate",
      cat: "digital",
      icon: "doc",
      en: "Residential Certificate",
      hi: "निवास प्रमाण पत्र",
      descEn: "Online assistance for residential / domicile certificates, acknowledgment slip, and printout.",
      descHi: "निवास प्रमाण पत्र ऑनलाइन आवेदन, पावती रसीद और प्रिंट सहायता।",
      metaEn: "Domicile filing support",
      metaHi: "ऑनलाइन निवास आवेदन",
      docsEn: ["Aadhaar card / address proof", "Passport-size photo", "Complete ward/village/post details", "Active mobile number"],
      docsHi: ["आधार कार्ड / पता प्रमाण", "पासपोर्ट फोटो", "पूरा गांव/वार्ड/पोस्ट पता", "मोबाइल नंबर"]
    },
    {
      id: "online-form-filling",
      cat: "digital",
      icon: "laptop",
      en: "Online Form Filling",
      hi: "ऑनलाइन फॉर्म भरना",
      descEn: "Careful form entry for exams, admissions, jobs, scholarships, and online registrations.",
      descHi: "परीक्षा, दाखिला, नौकरी, छात्रवृत्ति और विभिन्न ऑनलाइन पंजीकरण फॉर्म भरने की सुविधा।",
      metaEn: "Careful verification & slip",
      metaHi: "सही जांच और प्रिंट रसीद",
      docsEn: ["Application link / notification name", "Required certificates & marksheets", "Photo & signature (scanned if ready)", "Active email & mobile number"],
      docsHi: ["फॉर्म का नाम / लिंक", "आवश्यक अंकपत्र व प्रमाण पत्र", "फोटो और हस्ताक्षर", "ईमेल और मोबाइल नंबर"]
    },
    {
      id: "hindi-typing",
      cat: "digital",
      icon: "type",
      en: "Hindi Typing",
      hi: "हिन्दी टाइपिंग",
      descEn: "Accurate Devanagari typing for applications, affidavits, notices, invitations, and letters.",
      descHi: "आवेदन, पत्र, शपथ पत्र, सूचना और निमंत्रण के लिए शुद्ध हिन्दी टाइपिंग।",
      metaEn: "Fast & proofread text",
      metaHi: "शुद्ध और तेज टाइपिंग",
      docsEn: ["Handwritten draft or voice/photo note", "Any specific format or heading", "Print copy or digital file need"],
      docsHi: ["हस्तलिखित ड्राफ्ट या फोटो", "विशेष प्रारूप (यदि हो)", "प्रिंट कॉपी या फाइल आवश्यकता"]
    },
    {
      id: "english-typing",
      cat: "digital",
      icon: "type",
      en: "English Typing",
      hi: "अंग्रेजी टाइपिंग",
      descEn: "Clean formatting and typing for resumes, formal letters, agreements, and academic documents.",
      descHi: "बायोडाटा, पत्र, आवेदन और स्कूल/ऑफिस दस्तावेजों की साफ अंग्रेजी टाइपिंग।",
      metaEn: "Resumes, letters & forms",
      metaHi: "बायोडाटा, पत्र व फॉर्म",
      docsEn: ["Draft matter or resume details", "Preferred font/page layout", "Number of printed copies needed"],
      docsHi: ["लिखित विवरण या बायोडाटा जानकारी", "पसंदीदा लेआउट", "प्रिंट कॉपी संख्या"]
    },
    {
      id: "document-printing",
      cat: "digital",
      icon: "printer",
      en: "Document Printing",
      hi: "डॉक्यूमेंट प्रिंटिंग",
      descEn: "Quick printouts from WhatsApp, email, or USB drive with clear alignment and neat finish.",
      descHi: "व्हाट्सएप, ईमेल या पेन ड्राइव से तुरंत और साफ डॉक्यूमेंट प्रिंटिंग।",
      metaEn: "WhatsApp / USB ready",
      metaHi: "व्हाट्सएप व USB से प्रिंट",
      docsEn: ["Send PDF/image on WhatsApp or bring USB", "Choose colour or black & white", "Mention copy count & page size"],
      docsHi: ["व्हाट्सएप या USB में फाइल लाएं", "कलर या ब्लैक एंड व्हाइट चुनें", "कॉपी संख्या और पेपर साइज बताएं"]
    }
  ];

  /* ---------- UI Translation Dictionary ---------- */
  const UI = {
    en: {
      addr: "Dealer Chowk, Chainpur, Bihar",
      tagline: "Quality Work at the Right Price.",
      brandSub: "Printing Press & Digital Services",
      navHighlights: "Highlights",
      navServices: "All 26 Services",
      navWhy: "Why Us",
      navSteps: "How It Works",
      navContact: "Visit & Order",
      navCta: "Get Quote / Order",
      heroEyebrow: "Dealer Chowk · Chainpur, Bihar",
      heroTitle: 'Trusted <span class="gold">Printing Press</span> &amp; Digital Service Desk',
      heroLead:
        "From traditional wedding, Ashtayam and Hanuman Aradhana cards to flex banners, PVC ID cards, colour prints, Hindi/English typing, and everyday citizen document assistance—all under one roof.",
      heroBtnServices: "Browse All 26 Services",
      heroBtnWa: "WhatsApp Enquiry",
      stat1: "Print & Digital Services",
      stat2: "Typing & Card Printing",
      stat3: "Dealer Chowk Counter",
      quickTitle: "Quick Service Jump",
      quickSub: "Tap any category or call directly",
      qWedding: "Wedding & Religious Cards",
      qPrinting: "Flex, Visiting & PVC Prints",
      qGov: "ID & Welfare Card Assistance",
      qDigital: "Certificates, Forms & Typing",
      quickCta: "Request Custom Quote",
      rib1: "Quality Work at the Right Price",
      rib2: "Wedding, Ashtayam & Hanuman Aradhana Cards",
      rib3: "Flex, PVC & Business Card Printing",
      rib4: "Online Form, Certificates & Typing",
      spotKicker: "Our Specialties",
      spotTitle: "Three Desks, One Reliable Shop",
      spotDesc:
        "Whether you are preparing for a family celebration, branding a local business, or completing online paperwork, we keep every job sharp, neat, and reasonably priced.",
      spot1Badge: "6 Card Services",
      spot1Title: "Wedding & Religious Invitations",
      spot1Text:
        "Classic and modern invitation printing with clean typography in Hindi and English for marriages, pujas, and community events.",
      tagWedding: "Wedding Cards",
      tagAshtayam: "Ashtayam",
      tagHanuman: "Hanuman Aradhana",
      exploreCat: "View Card Services",
      spot2Badge: "7 Print Services",
      spot2Title: "Flex, Business & PVC Printing",
      spot2Text:
        "Bold shop banners, crisp visiting and business cards, durable PVC and lanyard ID cards, plus everyday colour and B&W prints.",
      tagFlex: "Flex Banners",
      tagVisiting: "Visiting Cards",
      tagPvc: "PVC & ID Cards",
      exploreCatPrint: "View Print Services",
      spot3Badge: "13 Digital Services",
      spot3Title: "Digital, Typing & Document Help",
      spot3Text:
        "Guided assistance for online forms, identity & welfare cards, income/caste/residential certificates, Hindi/English typing, and printouts.",
      tagIds: "Aadhaar / PAN / Voter",
      tagCerts: "Certificates",
      tagTyping: "HI & EN Typing",
      exploreCatDigital: "View Digital Services",
      catKicker: "Complete Service Board",
      catTitle: "All 26 Services Under One Roof",
      catDesc:
        "Search in English or Hindi, filter by category, check documents needed before visiting, or start an enquiry directly on WhatsApp.",
      searchPlaceholder: "Search any service (e.g., wedding card, flex, PAN, Hindi typing)...",
      fAll: "All Services",
      fWedding: "Wedding & Religious",
      fPrinting: "Printing & Cards",
      fGov: "ID & Card Assistance",
      fDigital: "Certificates, Forms & Typing",
      disclaimer:
        "Note: Badal Baba Printing Press & Digital Services is a local printing and digital assistance center. Government card and certificate services are provided as online application/printing assistance, subject to official portal rules, verification, and applicable government fees.",
      whyKicker: "Why Choose Us",
      whyTitle: "Quality Work at the Right Price.",
      whyDesc:
        "Built to serve families, students, shops, and offices around Dealer Chowk and Chainpur with dependable printing and helpful counter support.",
      w1Title: "Clean Print Finish",
      w1Text: "Sharp text, balanced colours, and careful proofreading on every wedding card, banner, ID card, and document.",
      w2Title: "Fair Local Pricing",
      w2Text: "Clear, upfront estimates on call or WhatsApp before printing starts—no surprise charges at pickup.",
      w3Title: "Print + Digital Together",
      w3Text: "Fill an online form, type a letter in Hindi or English, and take home the printed copy in a single visit.",
      w4Title: "Easy Dealer Chowk Access",
      w4Text: "Conveniently located at Dealer Chowk, Chainpur, Bihar, with two direct phone numbers for quick updates.",
      stepKicker: "Simple Process",
      stepTitle: "Order in 3 Easy Steps",
      s1Title: "Share Details or Documents",
      s1Text: "Pick your service, message your text/photo details on WhatsApp, or bring supporting documents to the counter.",
      s2Title: "Confirm Proof & Price",
      s2Text: "We verify spelling, Hindi/English wording, quantity, and share an honest quote before starting work.",
      s3Title: "Print & Collect",
      s3Text: "We complete your prints, cards, or online submission neatly and notify you for pickup at Dealer Chowk.",
      orderKicker: "Get In Touch",
      orderTitle: "Send an Enquiry or Order on WhatsApp",
      orderDesc:
        "Fill out the quick form below to open a pre-filled WhatsApp message directly with our shop, or call us right away.",
      lblName: "Your Name",
      lblPhone: "Mobile Number",
      lblService: "Select Service (26 Options)",
      lblQty: "Quantity / Copies / Size",
      lblPrintLang: "Preferred Language",
      lblNotes: "Details / Event Date / Message",
      btnSendWa: "Send Order on WhatsApp",
      btnCopy: "Copy Message",
      lblShopAddr: "Shop Address",
      lblCall: "Call / Enquiry Numbers",
      lblDept: "Departments",
      deptList: "Printing Press & Digital Services",
      btnMap: "Open Location in Google Maps",
      btnCallNow: "Call 9162506611 Now",
      footerBlurb:
        "Serving Chainpur with wedding & religious card printing, flex banners, visiting & PVC cards, colour/B&W prints, typing, and helpful digital services.",
      fCol1: "Printing",
      fCol2: "Digital Desk",
      fCol3: "Contact",
      btnEnquireNow: "Enquire for This Service",
      btnCallConfirm: "Call to Confirm",
      cardEnquire: "Enquire",
      cardDocs: "Details / Docs",
      modalTip: "Tip: Call 9162506611 or 7762970668 before visiting if you have questions about exact requirements or turnaround time.",
      emptyTitle: "No matching service found",
      emptyDesc: "Try searching with another word or reset the filter to browse all 26 services.",
      emptyReset: "Show All 26 Services"
    },
    hi: {
      addr: "डीलर चौक, चैनपुर, बिहार",
      tagline: "सही दाम में बेहतरीन काम।",
      brandSub: "प्रिंटिंग प्रेस एवं डिजिटल सर्विसेज",
      navHighlights: "मुख्य सेवाएं",
      navServices: "सभी 26 सेवाएं",
      navWhy: "हमें क्यों चुनें",
      navSteps: "कैसे ऑर्डर करें",
      navContact: "संपर्क और ऑर्डर",
      navCta: "ऑर्डर / पूछताछ",
      heroEyebrow: "डीलर चौक · चैनपुर, बिहार",
      heroTitle: 'भरोसेमंद <span class="gold">प्रिंटिंग प्रेस</span> और डिजिटल सेवा केंद्र',
      heroLead:
        "पारंपरिक शादी कार्ड, अष्टयाम व हनुमान आराधना निमंत्रण से लेकर फ्लेक्स बैनर, PVC आईडी कार्ड, कलर प्रिंट, हिन्दी/अंग्रेजी टाइपिंग और डिजिटल सहायता—सब कुछ एक ही छत के नीचे।",
      heroBtnServices: "सभी 26 सेवाएं देखें",
      heroBtnWa: "व्हाट्सएप पर पूछें",
      stat1: "प्रिंट और डिजिटल सेवाएं",
      stat2: "टाइपिंग और कार्ड प्रिंटिंग",
      stat3: "डीलर चौक काउंटर",
      quickTitle: "त्वरित सेवा सूची",
      quickSub: "श्रेणी चुनें या सीधे कॉल करें",
      qWedding: "शादी और धार्मिक कार्ड",
      qPrinting: "फ्लेक्स, विजिटिंग व PVC प्रिंट",
      qGov: "पहचान व कल्याण कार्ड सहायता",
      qDigital: "प्रमाण पत्र, फॉर्म और टाइपिंग",
      quickCta: "रेट और कोटेशन पूछें",
      rib1: "सही दाम में बेहतरीन काम",
      rib2: "शादी, अष्टयाम और हनुमान आराधना कार्ड",
      rib3: "फ्लेक्स, PVC और बिजनेस कार्ड प्रिंटिंग",
      rib4: "ऑनलाइन फॉर्म, प्रमाण पत्र और टाइपिंग",
      spotKicker: "हमारी विशेषताएं",
      spotTitle: "तीन विभाग, एक भरोसेमंद दुकान",
      spotDesc:
        "चाहे घर का शुभ आयोजन हो, दुकान का प्रचार हो या ऑनलाइन कागजात का काम—हम हर कार्य सफाई, समय और उचित दाम के साथ करते हैं।",
      spot1Badge: "6 कार्ड सेवाएं",
      spot1Title: "शादी और धार्मिक निमंत्रण",
      spot1Text:
        "विवाह, पूजा, कथा और सामुदायिक आयोजनों के लिए हिन्दी व अंग्रेजी में पारंपरिक और आधुनिक कार्ड की सुंदर छपाई।",
      tagWedding: "शादी कार्ड",
      tagAshtayam: "अष्टयाम",
      tagHanuman: "हनुमान आराधना",
      exploreCat: "कार्ड सेवाएं देखें",
      spot2Badge: "7 प्रिंट सेवाएं",
      spot2Title: "फ्लेक्स, बिजनेस और PVC प्रिंटिंग",
      spot2Text:
        "दुकान बैनर, विजिटिंग व बिजनेस कार्ड, मजबूत PVC और आईडी कार्ड, तथा रोजमर्रा के कलर व ब्लैक-व्हाइट प्रिंट।",
      tagFlex: "फ्लेक्स बैनर",
      tagVisiting: "विजिटिंग कार्ड",
      tagPvc: "PVC और आईडी कार्ड",
      exploreCatPrint: "प्रिंट सेवाएं देखें",
      spot3Badge: "13 डिजिटल सेवाएं",
      spot3Title: "डिजिटल, टाइपिंग और डॉक्यूमेंट सहायता",
      spot3Text:
        "ऑनलाइन फॉर्म, पहचान पत्र, जाति/आय/निवास प्रमाण पत्र सहायता, हिन्दी/अंग्रेजी टाइपिंग और तुरंत प्रिंटआउट।",
      tagIds: "आधार / पैन / वोटर",
      tagCerts: "प्रमाण पत्र",
      tagTyping: "हिन्दी व अंग्रेजी टाइपिंग",
      exploreCatDigital: "डिजिटल सेवाएं देखें",
      catKicker: "संपूर्ण सेवा बोर्ड",
      catTitle: "एक ही जगह सभी 26 सेवाएं",
      catDesc:
        "हिन्दी या अंग्रेजी में सेवा खोजें, श्रेणी चुनें, जरूरी कागजात जांचें और सीधे व्हाट्सएप पर ऑर्डर या पूछताछ करें।",
      searchPlaceholder: "सेवा खोजें (जैसे शादी कार्ड, फ्लेक्स, पैन, हिन्दी टाइपिंग)...",
      fAll: "सभी सेवाएं",
      fWedding: "शादी व धार्मिक",
      fPrinting: "प्रिंटिंग व कार्ड",
      fGov: "पहचान कार्ड सहायता",
      fDigital: "प्रमाण पत्र, फॉर्म व टाइपिंग",
      disclaimer:
        "नोट: बादल बाबा प्रिंटिंग प्रेस एवं डिजिटल सर्विसेज एक स्थानीय प्रिंटिंग व डिजिटल सहायता केंद्र है। सरकारी कार्ड और प्रमाण पत्र सेवाएं आधिकारिक पोर्टल नियमों, सत्यापन व लागू शुल्क के अधीन ऑनलाइन आवेदन/प्रिंट सहायता के रूप में दी जाती हैं।",
      whyKicker: "हमें क्यों चुनें",
      whyTitle: "सही दाम में बेहतरीन काम।",
      whyDesc:
        "डीलर चौक और चैनपुर के परिवारों, छात्रों और दुकानदारों के लिए भरोसेमंद प्रिंटिंग और सहज डिजिटल सेवा केंद्र।",
      w1Title: "साफ और आकर्षक प्रिंट",
      w1Text: "हर कार्ड, बैनर, आईडी कार्ड और दस्तावेज में स्पष्ट अक्षर, संतुलित रंग और सही जांच।",
      w2Title: "उचित स्थानीय कीमत",
      w2Text: "काम शुरू करने से पहले ही कॉल या व्हाट्सएप पर स्पष्ट अनुमान—कोई छिपा शुल्क नहीं।",
      w3Title: "प्रिंट और डिजिटल एक साथ",
      w3Text: "ऑनलाइन फॉर्म भरें, हिन्दी/अंग्रेजी टाइपिंग कराएं और एक ही बार में प्रिंट कॉपी ले जाएं।",
      w4Title: "आसान स्थान डीलर चौक",
      w4Text: "डीलर चौक, चैनपुर, बिहार में सुविधाजनक स्थान और तुरंत जानकारी के लिए दो सीधे नंबर।",
      stepKicker: "आसान प्रक्रिया",
      stepTitle: "3 आसान चरणों में काम",
      s1Title: "विवरण या कागजात दें",
      s1Text: "सेवा चुनें, व्हाट्सएप पर मैटर/फोटो भेजें या सीधे काउंटर पर जरूरी कागजात लाएं।",
      s2Title: "डिजाइन व दाम पक्का करें",
      s2Text: "काम से पहले नाम, मात्रा, भाषा और उचित कीमत की पुष्टि की जाती है।",
      s3Title: "प्रिंट और प्राप्ति",
      s3Text: "आपका काम सफाई से पूरा करके डीलर चौक पर लेने के लिए सूचना दी जाती है।",
      orderKicker: "संपर्क करें",
      orderTitle: "व्हाट्सएप पर पूछताछ या ऑर्डर भेजें",
      orderDesc:
        "नीचे दिया गया छोटा फॉर्म भरें—आपका संदेश सीधे व्हाट्सएप पर तैयार होकर खुल जाएगा।",
      lblName: "आपका नाम",
      lblPhone: "मोबाइल नंबर",
      lblService: "सेवा चुनें (26 विकल्प)",
      lblQty: "संख्या / कॉपी / साइज",
      lblPrintLang: "पसंदीदा भाषा",
      lblNotes: "विवरण / तिथि / संदेश",
      btnSendWa: "व्हाट्सएप पर ऑर्डर भेजें",
      btnCopy: "संदेश कॉपी करें",
      lblShopAddr: "दुकान का पता",
      lblCall: "कॉल / पूछताछ नंबर",
      lblDept: "विभाग",
      deptList: "प्रिंटिंग प्रेस एवं डिजिटल सर्विसेज",
      btnMap: "Google Maps पर लोकेशन खोलें",
      btnCallNow: "अभी 9162506611 पर कॉल करें",
      footerBlurb:
        "चैनपुर में शादी व धार्मिक कार्ड, फ्लेक्स बैनर, विजिटिंग व PVC कार्ड, कलर/B&W प्रिंट, टाइपिंग और डिजिटल सहायता सेवाएं।",
      fCol1: "प्रिंटिंग",
      fCol2: "डिजिटल डेस्क",
      fCol3: "संपर्क",
      btnEnquireNow: "इस सेवा के लिए पूछें",
      btnCallConfirm: "पुष्टि हेतु कॉल करें",
      cardEnquire: "ऑर्डर / पूछें",
      cardDocs: "विवरण / डॉक्यूमेंट",
      modalTip: "सुझाव: सही दस्तावेजों और समय की पुष्टि के लिए आने से पहले 9162506611 या 7762970668 पर कॉल करें।",
      emptyTitle: "कोई मेल खाने वाली सेवा नहीं मिली",
      emptyDesc: "दूसरा शब्द लिखकर खोजें या सभी 26 सेवाएं देखने के लिए फ़िल्टर रीसेट करें।",
      emptyReset: "सभी 26 सेवाएं दिखाएं"
    }
  };

  /* ---------- DOM References ---------- */
  const grid = document.getElementById("servicesGrid");
  const searchInput = document.getElementById("serviceSearch");
  const searchClear = document.getElementById("searchClear");
  const resultsCount = document.getElementById("resultsCount");
  const filterPills = document.getElementById("filterPills");
  const serviceSelect = document.getElementById("serviceSelect");
  const quoteForm = document.getElementById("quoteForm");
  const copyEnquiryBtn = document.getElementById("copyEnquiryBtn");
  const docsModal = document.getElementById("docsModal");
  const docsModalTitle = document.getElementById("docsModalTitle");
  const docsModalDesc = document.getElementById("docsModalDesc");
  const docsModalList = document.getElementById("docsModalList");
  const docsModalTip = document.getElementById("docsModalTip");
  const docsModalClose = document.getElementById("docsModalClose");
  const docsEnquireBtn = document.getElementById("docsEnquireBtn");
  const toastEl = document.getElementById("toast");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  document.getElementById("yearNow").textContent = new Date().getFullYear();

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- Mobile Menu ---------- */
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Populate Select Dropdown ---------- */
  function populateServiceSelect() {
    const previous = serviceSelect.value;
    serviceSelect.innerHTML = "";
    const cats = ["wedding", "printing", "gov-id", "digital"];
    cats.forEach((cat) => {
      const group = document.createElement("optgroup");
      group.label = CAT_LABELS[cat][currentLang];
      SERVICES.filter((s) => s.cat === cat).forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = currentLang === "hi" ? `${s.hi} (${s.en})` : s.en;
        group.appendChild(opt);
      });
      serviceSelect.appendChild(group);
    });
    if (previous) serviceSelect.value = previous;
  }

  /* ---------- Render 26 Services ---------- */
  function renderServices() {
    const q = activeQuery.trim().toLowerCase();
    const filtered = SERVICES.filter((s) => {
      if (activeCategory !== "all" && s.cat !== activeCategory) return false;
      if (!q) return true;
      return (
        s.en.toLowerCase().includes(q) ||
        s.hi.toLowerCase().includes(q) ||
        s.descEn.toLowerCase().includes(q) ||
        s.descHi.toLowerCase().includes(q) ||
        CAT_LABELS[s.cat].en.toLowerCase().includes(q) ||
        CAT_LABELS[s.cat].hi.toLowerCase().includes(q)
      );
    });

    resultsCount.textContent =
      currentLang === "hi"
        ? `कुल ${SERVICES.length} में से ${filtered.length} सेवाएं दिख रही हैं`
        : `Showing ${filtered.length} of ${SERVICES.length} services`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>${UI[currentLang].emptyTitle}</h3>
          <p>${UI[currentLang].emptyDesc}</p>
          <button type="button" class="btn btn-navy btn-sm" id="resetFilterBtn">${UI[currentLang].emptyReset}</button>
        </div>
      `;
      document.getElementById("resetFilterBtn").addEventListener("click", () => {
        activeCategory = "all";
        activeQuery = "";
        searchInput.value = "";
        searchClear.classList.remove("visible");
        syncFilterPills();
        renderServices();
      });
      return;
    }

    grid.innerHTML = filtered
      .map((s) => {
        const title = currentLang === "hi" ? s.hi : s.en;
        const desc = currentLang === "hi" ? s.descHi : s.descEn;
        const meta = currentLang === "hi" ? s.metaHi : s.metaEn;
        const catLabel = CAT_LABELS[s.cat][currentLang];
        return `
          <article class="service-card" data-cat="${s.cat}">
            <div class="service-top">
              <span class="service-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.doc}</span>
              <span class="service-cat-label">${catLabel}</span>
            </div>
            <h3 class="service-title">${title}</h3>
            <p class="service-desc">${desc}</p>
            <div class="service-meta">
              ${ICONS.info}
              <span>${meta}</span>
            </div>
            <div class="service-actions">
              <button type="button" class="btn btn-navy btn-sm" data-enquire="${s.id}">
                ${UI[currentLang].cardEnquire}
              </button>
              <button type="button" class="btn btn-outline-navy btn-sm" data-docs="${s.id}">
                ${UI[currentLang].cardDocs}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function syncFilterPills() {
    filterPills.querySelectorAll(".pill").forEach((pill) => {
      const match = pill.getAttribute("data-filter") === activeCategory;
      pill.classList.toggle("active", match);
      pill.setAttribute("aria-selected", String(match));
    });
  }

  /* ---------- Apply Language Toggle ---------- */
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (UI[lang][key] !== undefined) {
        el.textContent = UI[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (UI[lang][key] !== undefined) {
        el.innerHTML = UI[lang][key];
      }
    });

    searchInput.placeholder = UI[lang].searchPlaceholder;
    docsModalTip.textContent = UI[lang].modalTip;
    populateServiceSelect();
    renderServices();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  /* ---------- Filter & Search Events ---------- */
  filterPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    activeCategory = pill.getAttribute("data-filter");
    syncFilterPills();
    renderServices();
  });

  searchInput.addEventListener("input", () => {
    activeQuery = searchInput.value;
    searchClear.classList.toggle("visible", activeQuery.length > 0);
    renderServices();
  });

  searchClear.addEventListener("click", () => {
    activeQuery = "";
    searchInput.value = "";
    searchClear.classList.remove("visible");
    searchInput.focus();
    renderServices();
  });

  /* ---------- Category Jump Links ---------- */
  document.querySelectorAll("[data-jump-cat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const cat = el.getAttribute("data-jump-cat");
      if (!cat) return;
      activeCategory = cat;
      activeQuery = "";
      searchInput.value = "";
      searchClear.classList.remove("visible");
      syncFilterPills();
      renderServices();
      const target = document.getElementById("services");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ---------- Service Card Buttons (Event Delegation) ---------- */
  grid.addEventListener("click", (e) => {
    const enquireBtn = e.target.closest("[data-enquire]");
    if (enquireBtn) {
      selectServiceAndScroll(enquireBtn.getAttribute("data-enquire"));
      return;
    }

    const docsBtn = e.target.closest("[data-docs]");
    if (docsBtn) {
      openDocsModal(docsBtn.getAttribute("data-docs"));
    }
  });

  function selectServiceAndScroll(serviceId) {
    if (serviceId) {
      serviceSelect.value = serviceId;
    }
    const orderEl = document.getElementById("order");
    if (orderEl) {
      orderEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("custName").focus(), 420);
    }
  }

  /* ---------- Docs Modal ---------- */
  function openDocsModal(serviceId) {
    const svc = SERVICES.find((s) => s.id === serviceId);
    if (!svc) return;
    modalServiceId = svc.id;
    docsModalTitle.textContent = currentLang === "hi" ? svc.hi : svc.en;
    docsModalDesc.textContent = currentLang === "hi" ? svc.descHi : svc.descEn;
    const docs = currentLang === "hi" ? svc.docsHi : svc.docsEn;
    docsModalList.innerHTML = docs.map((d) => `<li>${ICONS.check}<span>${d}</span></li>`).join("");
    docsModalTip.textContent = UI[currentLang].modalTip;
    docsModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeDocsModal() {
    docsModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  docsModalClose.addEventListener("click", closeDocsModal);
  docsModal.addEventListener("click", (e) => {
    if (e.target === docsModal) closeDocsModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && docsModal.classList.contains("open")) {
      closeDocsModal();
    }
  });
  docsEnquireBtn.addEventListener("click", () => {
    const id = modalServiceId;
    closeDocsModal();
    selectServiceAndScroll(id);
  });

  /* ---------- Quote Form -> WhatsApp / Copy ---------- */
  function buildEnquiryMessage() {
    const name = document.getElementById("custName").value.trim() || "-";
    const phone = document.getElementById("custPhone").value.trim() || "-";
    const svc = SERVICES.find((s) => s.id === serviceSelect.value);
    const serviceName = svc ? `${svc.en} / ${svc.hi}` : serviceSelect.value;
    const qty = document.getElementById("custQty").value.trim() || "To discuss";
    const langPref = document.getElementById("custLang").value;
    const notes = document.getElementById("custNotes").value.trim() || "-";

    return [
      "Hello Badal Baba Printing Press & Digital Services,",
      "",
      `Service: ${serviceName}`,
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Quantity / Size: ${qty}`,
      `Language: ${langPref}`,
      `Details: ${notes}`,
      "",
      "Please share the price quote and expected time."
    ].join("\n");
  }

  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = buildEnquiryMessage();
    const url = `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
    showToast(currentLang === "hi" ? "व्हाट्सएप संदेश तैयार है!" : "Opening WhatsApp enquiry...");
  });

  copyEnquiryBtn.addEventListener("click", async () => {
    const message = buildEnquiryMessage();
    try {
      await navigator.clipboard.writeText(message);
      showToast(currentLang === "hi" ? "संदेश कॉपी हो गया!" : "Enquiry message copied!");
    } catch {
      showToast(currentLang === "hi" ? "कृपया व्हाट्सएप बटन उपयोग करें।" : "Use the WhatsApp button to send.");
    }
  });

  /* ---------- Initialize ---------- */
  populateServiceSelect();
  renderServices();
})();
