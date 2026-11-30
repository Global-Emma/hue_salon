export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  startingPricePlaceholder: string;
  durationPlaceholder: string;
  image: string;
  featured?: boolean;
}

export interface ServiceCategoryData {
  id: string;
  title: string;
  enabled: boolean;
  services: ServiceItem[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
  | "Haircuts"
  | "Hair Colouring"
  | "Braids"
  | "Hair Transformations"
  | "Styling"
  | "Special Occasions";
  image: string;
  aspect: "tall" | "wide" | "square";
  alt: string;
}

export interface StylistProfile {
  id: string;
  namePlaceholder: string;
  rolePlaceholder: string;
  specialtyPlaceholder: string;
  bioPlaceholder: string;
  image: string;
}

export interface SampleTestimonial {
  id: string;
  authorPlaceholder: string;
  serviceTag: string;
  quotePlaceholder: string;
  isSample: true;
}

export interface OfferItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  validityNote: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const SALON_CONFIG = {
  brand: {
    name: "Hue Salon",
    tagline: "Your Beauty. Your Expression. Your Hue.",
    city: "Houston",
    region: "Texas",
    country: "United States",
    siteUrl: "https://huesalonhouston.example.com",
  },
  contact: {
    streetAddressPlaceholder: "[Street Address Placeholder — Houston, TX]",
    cityStateZipPlaceholder: "Houston, TX [ZIP Placeholder]",
    phoneDisplayPlaceholder: "[Phone Number Placeholder — (713) 000-0000]",
    phoneHrefPlaceholder: "tel:+17130000000",
    whatsappNumberPlaceholder: "[WhatsApp Number Placeholder — 17130000000]",
    emailPlaceholder: "[hello@huesalon-placeholder.com]",
    directionsUrlPlaceholder: "https://maps.google.com/?q=Houston+TX",
    socialLinks: {
      instagram: "[https://instagram.com/huesalon_placeholder]",
      tiktok: "[https://tiktok.com/@huesalon_placeholder]",
      pinterest: "[https://pinterest.com/huesalon_placeholder]",
    },
  },
  hours: [
    { days: "Tuesday – Friday", hoursPlaceholder: "[Hours Placeholder — e.g. 9:30 AM – 6:30 PM]" },
    { days: "Saturday", hoursPlaceholder: "[Hours Placeholder — e.g. 9:00 AM – 5:00 PM]" },
    { days: "Sunday – Monday", hoursPlaceholder: "[Hours Placeholder — Closed / By Request]" },
  ],
  booking: {
    availableSlots: [
      "09:30 AM",
      "11:00 AM",
      "12:30 PM",
      "02:00 PM",
      "03:30 PM",
      "05:00 PM",
    ],
    stylistOptionsPlaceholder: [
      "No Preference — Assign Best Fit",
      "[Stylist Name Placeholder 1]",
      "[Stylist Name Placeholder 2]",
      "[Stylist Name Placeholder 3]",
    ],
    disclaimer:
      "Submitting this form sends a booking request. Appointments are not confirmed until our Houston salon team contacts you to verify availability.",
  },
  offers: [
    {
      id: "first-visit",
      badge: "New Guest Offer",
      title: "First-Visit Hue Consultation & Styling Package",
      description:
        "Editable seasonal offer placeholder for first-time guests in Houston, TX.",
      validityNote: "[Editable Offer Terms & Dates Placeholder]",
    },
    {
      id: "gloss-refresh",
      badge: "Seasonal Package",
      title: "Radiant Gloss, Bond Care & Blowout Trio",
      description:
        "Editable promotional bundle placeholder for color-treated or heat-styled hair.",
      validityNote: "[Editable Offer Terms & Dates Placeholder]",
    },
  ] as OfferItem[],
  stylists: [
    {
      id: "stylist-1",
      namePlaceholder: "[Stylist Name Placeholder]",
      rolePlaceholder: "[Title Placeholder — e.g. Lead Hair Artist]",
      specialtyPlaceholder: "[Specialty Placeholder — Color & Precision Cuts]",
      bioPlaceholder: "[Editable stylist bio placeholder — add real background & credentials.]",
      image:
        "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "stylist-2",
      namePlaceholder: "[Stylist Name Placeholder]",
      rolePlaceholder: "[Title Placeholder — e.g. Senior Stylist]",
      specialtyPlaceholder: "[Specialty Placeholder — Texture, Extensions & Styling]",
      bioPlaceholder: "[Editable stylist bio placeholder — add real background & credentials.]",
      image:
        "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "stylist-3",
      namePlaceholder: "[Stylist Name Placeholder]",
      rolePlaceholder: "[Title Placeholder — e.g. Colour Specialist]",
      specialtyPlaceholder: "[Specialty Placeholder — Dimensional Colour & Gloss]",
      bioPlaceholder: "[Editable stylist bio placeholder — add real background & credentials.]",
      image:
        "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
    },
  ] as StylistProfile[],
  sampleTestimonials: [
    {
      id: "sample-1",
      authorPlaceholder: "[Sample Client Name Placeholder]",
      serviceTag: "Hair Colouring & Styling",
      quotePlaceholder:
        "[Sample review placeholder — replace with verified client feedback once published.]",
      isSample: true,
    },
    {
      id: "sample-2",
      authorPlaceholder: "[Sample Client Name Placeholder]",
      serviceTag: "Hair Treatments",
      quotePlaceholder:
        "[Sample review placeholder — replace with verified client feedback once published.]",
      isSample: true,
    },
    {
      id: "sample-3",
      authorPlaceholder: "[Sample Client Name Placeholder]",
      serviceTag: "Special Occasion Styling",
      quotePlaceholder:
        "[Sample review placeholder — replace with verified client feedback once published.]",
      isSample: true,
    },
  ] as SampleTestimonial[],
  serviceCategories: [
    {
      id: "haircuts-styling",
      title: "Haircuts & Styling",
      enabled: true,
      services: [
        {
          id: "precision-cut-finish",
          name: "Tailored Haircut & Finish",
          description:
            "Customized cut shaped to bone structure, natural texture, and daily styling routine.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
          featured: true,
        },
        {
          id: "editorial-blowout",
          name: "Signature Editorial Blowout",
          description:
            "Smooth, voluminous, or softly waved finish with heat-protective prep.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
          featured: true,
        },
      ],
    },
    {
      id: "hair-colouring",
      title: "Hair Colouring",
      enabled: true,
      services: [
        {
          id: "dimensional-colour",
          name: "Dimensional Hair Colouring",
          description:
            "Custom placement and tone blending designed for seamless grow-out and luminous depth.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
          featured: true,
        },
        {
          id: "gloss-toning",
          name: "Luminous Gloss & Tone Refresh",
          description:
            "Revitalizes pigment, enhances shine, and refines undertones between full colour sessions.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      id: "hair-treatments",
      title: "Hair Treatments",
      enabled: true,
      services: [
        {
          id: "restorative-mask",
          name: "Restorative Moisture & Bond Treatment",
          description:
            "Targeted conditioning ritual to replenish dryness, softness, and elasticity.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1527799820374-68e9b29a1b50?auto=format&fit=crop&w=900&q=80",
          featured: true,
        },
      ],
    },
    {
      id: "hair-extensions",
      title: "Hair Extensions",
      enabled: true,
      services: [
        {
          id: "custom-extensions",
          name: "Custom Extension Installation & Blend",
          description:
            "Consultation-led extension placement and seamless cut blending for natural movement.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1500917271116-0c4fa7fb7d73?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      id: "braids-protective",
      title: "Braids & Protective Styles",
      enabled: true,
      services: [
        {
          id: "protective-braid-styling",
          name: "Braids & Protective Styling",
          description:
            "Neat, balanced protective braiding crafted with care for scalp comfort and longevity.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      id: "special-occasion",
      title: "Special Occasion Styling",
      enabled: true,
      services: [
        {
          id: "event-updo-waves",
          name: "Event & Bridal Styling",
          description:
            "Refined chignons, sculpted waves, and long-wear looks for galas, weddings, and portraits.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      id: "washing-conditioning",
      title: "Hair Washing & Conditioning",
      enabled: true,
      services: [
        {
          id: "soothing-wash-ritual",
          name: "Soothing Cleanse & Conditioning Ritual",
          description:
            "Relaxing scalp massage, gentle cleanse, and nourishing conditioner finish.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    {
      id: "other-beauty-services",
      title: "Other Beauty Services",
      enabled: true,
      services: [
        {
          id: "brow-finish-touch",
          name: "Editorial Finishing & Beauty Add-Ons",
          description:
            "Configurable beauty services tailored to complement your hair appointment.",
          startingPricePlaceholder: "From $[Price Placeholder]",
          durationPlaceholder: "~[Duration Placeholder] min",
          image:
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
  ] as ServiceCategoryData[],
  gallery: [
    {
      id: "gal-1",
      title: "Warm Dimensional Finish",
      category: "Hair Colouring",
      image:
        "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80",
      aspect: "tall",
      alt: "Client with warm dimensional hair colour and soft wave styling",
    },
    {
      id: "gal-2",
      title: "Editorial Movement",
      category: "Styling",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
      aspect: "square",
      alt: "Editorial hair styling with smooth volume and shine",
    },
    {
      id: "gal-3",
      title: "Protective Braided Look",
      category: "Braids",
      image:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=80",
      aspect: "tall",
      alt: "Neat protective braids styled with natural radiance",
    },
    {
      id: "gal-4",
      title: "Precision Cut & Shape",
      category: "Haircuts",
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80",
      aspect: "wide",
      alt: "Precision haircut and salon styling finish",
    },
    {
      id: "gal-5",
      title: "Full Shade Transformation",
      category: "Hair Transformations",
      image:
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1000&q=80",
      aspect: "square",
      alt: "Rich hair transformation with glossy finish",
    },
    {
      id: "gal-6",
      title: "Evening Occasion Elegance",
      category: "Special Occasions",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80",
      aspect: "tall",
      alt: "Refined special occasion hair styling",
    },
  ] as GalleryItem[],
  faqs: [
    {
      id: "faq-1",
      question: "Do I need an appointment?",
      answer:
        "Booking in advance is recommended so we can reserve dedicated time with the right stylist for your hair goals. [Update with final salon policy.]",
    },
    {
      id: "faq-2",
      question: "How can I book a session?",
      answer:
        "You can submit an appointment request through our Book an Appointment page, or reach out via our configurable phone or WhatsApp options. [Update with final booking workflow.]",
    },
    {
      id: "faq-3",
      question: "What payment methods do you accept?",
      answer:
        "[Editable payment methods placeholder — list accepted cards, digital wallets, or salon policies once confirmed.]",
    },
    {
      id: "faq-4",
      question: "Can I reschedule my appointment?",
      answer:
        "Yes, please contact us ahead of time if your plans change so we can assist with rescheduling. [Editable notice window placeholder.]",
    },
    {
      id: "faq-5",
      question: "How long does a typical appointment take?",
      answer:
        "Duration varies by service—from quick styling and treatments to multi-step colour or extension sessions. See estimated duration placeholders on each service card.",
    },
    {
      id: "faq-6",
      question: "Do you offer consultations?",
      answer:
        "Yes, consultations help align expectations on tone, cut, texture care, and potential adjustments based on hair length or condition. [Update consultation details.]",
    },
    {
      id: "faq-7",
      question: "How should I prepare for my appointment?",
      answer:
        "Arrive with hair clean or as advised for your specific service, and bring inspiration photos if helpful. [Editable preparation note placeholder.]",
    },
    {
      id: "faq-8",
      question: "Do you accept walk-ins?",
      answer:
        "[Editable walk-in policy placeholder — specify whether walk-ins are accommodated based on daily availability.]",
    },
  ] as FAQItem[],
};