export const SHOP_INFO = {
  name: import.meta.env.VITE_SHOP_NAME || "BADAL BABA",
  subtitle: import.meta.env.VITE_SHOP_SUBTITLE || "Printing Press & Digital Services",
  tagline: import.meta.env.VITE_SHOP_TAGLINE || "Quality Work at the Right Price.",
  address: import.meta.env.VITE_SHOP_ADDRESS || "Dealer Chowk, Chainpur, Bihar",
  phones: [
    import.meta.env.VITE_PHONE_PRIMARY || "9162506611",
    import.meta.env.VITE_PHONE_SECONDARY || "7762970668"
  ],
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || "919162506611"
};

export const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "wedding", label: "Wedding & Religious Cards" },
  { id: "printing", label: "Printing & Cards" },
  { id: "digital", label: "Digital & ID Assistance" }
];

export const SERVICES = [
  // Wedding & Religious Cards (6)
  {
    id: "wedding-invitation-cards",
    name: "Wedding Invitation Cards",
    category: "wedding",
    image: "/assets/svc-wedding-cards.jpg",
    description: "Stylish wedding cards (Saddi/Shadi card) printed cleanly in Hindi or English."
  },
  {
    id: "traditional-wedding-cards",
    name: "Traditional Wedding Cards",
    category: "wedding",
    image: "/assets/svc-traditional-wedding.jpg",
    description: "Classic red-and-gold layouts with traditional cultural motifs."
  },
  {
    id: "religious-invitation-cards",
    name: "Religious Invitation Cards",
    category: "wedding",
    image: "/assets/svc-religious-cards.jpg",
    description: "Cards for puja, katha, griha pravesh, and temple ceremonies."
  },
  {
    id: "custom-card-printing",
    name: "Custom Card Printing",
    category: "wedding",
    image: "/assets/svc-custom-card.jpg",
    description: "Personalized cards for birthdays, openings, and family events."
  },
  {
    id: "ashtayam-invitation-printing",
    name: "Ashtayam Invitation Printing",
    category: "wedding",
    image: "/assets/svc-ashtayam.jpg",
    description: "Devotional Ashtayam & Akhand Kirtan invitation cards."
  },
  {
    id: "hanuman-aradhana-printing",
    name: "Hanuman Aradhana Printing",
    category: "wedding",
    image: "/assets/svc-hanuman-aradhana.jpg",
    description: "Cards and handouts for Hanuman Aradhana & Sundarkand Path."
  },

  // Printing & Cards (7)
  {
    id: "flex-printing",
    name: "Flex Printing",
    category: "printing",
    image: "/assets/svc-flex-printing.jpg",
    description: "Durable outdoor banners and boards for shops and events."
  },
  {
    id: "visiting-card-printing",
    name: "Visiting Card Printing",
    category: "printing",
    image: "/assets/svc-visiting-card.jpg",
    description: "Single- or double-sided visiting cards with crisp text."
  },
  {
    id: "business-card-printing",
    name: "Business Card Printing",
    category: "printing",
    image: "/assets/svc-business-card.jpg",
    description: "Professional business cards on sturdy matte or glossy stock."
  },
  {
    id: "colour-printing",
    name: "Colour Printing",
    category: "printing",
    image: "/assets/svc-colour-printing.jpg",
    description: "Bright colour prints for photos, flyers, projects, and forms."
  },
  {
    id: "black-white-printing",
    name: "Black & White Printing",
    category: "printing",
    image: "/assets/svc-bw-printing.jpg",
    description: "Fast, economical monochrome printing for notes and documents."
  },
  {
    id: "pvc-card-printing",
    name: "PVC Card Printing",
    category: "printing",
    image: "/assets/svc-pvc-card.jpg",
    description: "Water-resistant plastic PVC cards with sharp print quality."
  },
  {
    id: "id-card-printing",
    name: "ID Card Printing",
    category: "printing",
    image: "/assets/svc-id-card.jpg",
    description: "Staff, school, coaching, and organization ID cards."
  },

  // Digital & ID Assistance (13)
  {
    id: "aadhaar-assistance",
    name: "Aadhaar Assistance",
    category: "digital",
    image: "/assets/svc-aadhaar.jpg",
    description: "Download, status check, and print support for Aadhaar services."
  },
  {
    id: "pan-card-assistance",
    name: "PAN Card Assistance",
    category: "digital",
    image: "/assets/svc-pan.jpg",
    description: "New PAN form help, corrections, e-PAN download, and prints."
  },
  {
    id: "voter-id-assistance",
    name: "Voter ID Assistance",
    category: "digital",
    image: "/assets/svc-voter-id.jpg",
    description: "Voter registration, correction help, and e-EPIC printouts."
  },
  {
    id: "ration-card-assistance",
    name: "Ration Card Assistance",
    category: "digital",
    image: "/assets/svc-ration-card.jpg",
    description: "Status checks, family detail updates, and document prep."
  },
  {
    id: "ayushman-card-assistance",
    name: "Ayushman Card Assistance",
    category: "digital",
    image: "/assets/svc-ayushman-card.jpg",
    description: "Eligibility checks, e-KYC help, and card printing."
  },
  {
    id: "labour-card-assistance",
    name: "Labour Card Assistance",
    category: "digital",
    image: "/assets/svc-labour-card.jpg",
    description: "Registration forms, renewal checks, and card printouts."
  },
  {
    id: "caste-certificate",
    name: "Caste Certificate",
    category: "digital",
    image: "/assets/svc-caste-cert.jpg",
    description: "Online application assistance, receipt, and certificate print."
  },
  {
    id: "income-certificate",
    name: "Income Certificate",
    category: "digital",
    image: "/assets/svc-income-cert.jpg",
    description: "Online income certificate filing and acknowledgment printout."
  },
  {
    id: "residential-certificate",
    name: "Residential Certificate",
    category: "digital",
    image: "/assets/svc-residential-cert.jpg",
    description: "Domicile / residential certificate application & print support."
  },
  {
    id: "online-form-filling",
    name: "Online Form Filling",
    category: "digital",
    image: "/assets/svc-online-form.jpg",
    description: "Exam, admission, scholarship, and job online form submission."
  },
  {
    id: "hindi-typing",
    name: "Hindi Typing",
    category: "digital",
    image: "/assets/svc-hindi-typing.jpg",
    description: "Accurate Devanagari typing for letters, notices, and drafts."
  },
  {
    id: "english-typing",
    name: "English Typing",
    category: "digital",
    image: "/assets/svc-english-typing.jpg",
    description: "Clean English typing for resumes, letters, and documents."
  },
  {
    id: "document-printing",
    name: "Document Printing",
    category: "digital",
    image: "/assets/svc-document-printing.jpg",
    description: "Instant printouts from WhatsApp, email, or USB drive."
  }
];
