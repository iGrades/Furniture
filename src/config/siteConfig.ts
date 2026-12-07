export type PortfolioCategory =
  | 'All'
  | 'Wardrobes'
  | 'Kitchen Furniture'
  | 'Bedroom Furniture'
  | 'Other Projects';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  portfolioCategory: Exclude<PortfolioCategory, 'All'>;
  aspect: 'wide' | 'portrait' | 'landscape';
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  detail: string;
  image: string;
  alt: string;
  layout: 'feature-wide' | 'tall-portrait' | 'medium-landscape' | 'wide-banner';
}

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

/**
 * Central configuration for Sampejas Furnitures.
 * Update contact details, social links, and project photographs here
 * without needing to modify any UI components.
 */
export const siteConfig = {
  brand: {
    name: 'Sampejas Furnitures',
    shortName: 'Sampejas',
    tagline: 'Crafting Spaces, Defining Elegance',
    logoPath: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_2.20.43_PM_56e05f8f.jpeg',
    footerDescription:
      'Custom furniture design, production, and on-site installation for homes, apartments, and commercial interiors.',
  },

  /**
   * Business Contact Details
   * Replace the placeholder values below with your official business contact details.
   * For WhatsApp, enter digits only with country code (e.g., "2348012345678") and no "+" or spaces.
   */
  contact: {
    phoneDisplay: '+[Country Code] 000 000 0000',
    phoneHref: 'tel:+000000000000',
    whatsappNumber: '', // Configure digits with country code (e.g., "2348012345678") to activate direct WhatsApp routing
    whatsappDefaultMessage:
      'Hello Sampejas Furnitures, I would like to discuss a custom furniture project.',
    email: 'hello@sampejasfurnitures.com',
    location: 'Workshop & Consultation Address — Update in Site Config',
  },

  /**
   * Social Media Links
   * Add actual business profile URLs below. Only entries with a valid non-empty href are rendered.
   * Example: { label: 'Instagram', href: 'https://instagram.com/sampejasfurnitures' }
   */
  socialLinks: [] as SocialLink[],

  navigation: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Our Work', href: '#work', id: 'work' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ] as NavItem[],

  hero: {
    kicker: 'Sampejas Furnitures',
    headline: 'Furniture Crafted With Purpose. Spaces Designed To Last.',
    supportingText:
      'Thoughtfully designed and expertly crafted furniture solutions for homes, apartments and commercial spaces.',
    image: '/src/assets/images/hero_architectural_living_1796650400118.jpg',
    imageAlt:
      'Floor-to-ceiling custom walnut living room cabinetry and minimalist floating media console',
  },

  about: {
    label: 'About Sampejas',
    headline: 'Craftsmanship Behind Every Detail.',
    paragraphs: [
      'Sampejas Furnitures brings practical experience in custom furniture design, production, and installation to residential and commercial interiors. Every project begins with careful measurement, thoughtful spatial planning, and an honest understanding of how a space will be lived in and used every day.',
      'From fitted wardrobes and kitchen cabinetry to bedroom pieces and tailored storage units, our work centers on clean proportions, reliable construction, and refined finishing. We produce pieces built to fit each room cleanly—combining everyday functionality with enduring visual calm.',
    ],
    disciplines: [
      {
        title: 'Tailored Design',
        detail: 'Measured and proportioned to suit the exact layout of each room.',
      },
      {
        title: 'Workshop Production',
        detail: 'Careful material selection, clean joinery, and consistent finishing.',
      },
      {
        title: 'Clean Installation',
        detail: 'Fitted on site with precision alignment and functional hardware.',
      },
    ],
    image: '/src/assets/images/project_storage_joinery_1796650402172.jpg',
    imageAlt:
      'Custom floor-to-ceiling built-in storage unit in warm oak and matte neutral cabinetry',
    caption: 'Bespoke floor-to-ceiling cabinetry and open architectural shelving',
  },

  services: [
    {
      id: 'custom-wardrobes',
      number: '01',
      title: 'Custom Wardrobes',
      description:
        'Floor-to-ceiling fitted wardrobes and walk-in dressing units designed around your storage habits, with well-organized shelving, drawers, and smooth hardware.',
      image: '/src/assets/images/project_custom_wardrobe_1796650400417.jpg',
      imageAlt: 'Floor-to-ceiling fitted walnut wardrobe with internal oak drawers and shelving',
      portfolioCategory: 'Wardrobes',
      aspect: 'portrait',
    },
    {
      id: 'kitchen-cabinets',
      number: '02',
      title: 'Kitchen Cabinets',
      description:
        'Durable, well-proportioned kitchen cabinetry and islands crafted for daily workflow, clean surfaces, and dependable storage across modern cooking spaces.',
      image: '/src/assets/images/project_kitchen_cabinets_1796650403073.jpg',
      imageAlt: 'Contemporary custom oak and dark espresso fitted kitchen cabinetry with island',
      portfolioCategory: 'Kitchen Furniture',
      aspect: 'wide',
    },
    {
      id: 'bedroom-furniture',
      number: '03',
      title: 'Bedroom Furniture',
      description:
        'Solid bed frames, tailored headboards, bedside drawers, and coordinated dressing tables crafted to bring warmth, order, and comfort into private spaces.',
      image: '/src/assets/images/project_bedroom_furniture_1796650403990.jpg',
      imageAlt: 'Custom walnut platform bed frame with vertical wood headboard and bedside drawers',
      portfolioCategory: 'Bedroom Furniture',
      aspect: 'landscape',
    },
    {
      id: 'tv-consoles',
      number: '04',
      title: 'TV Consoles & Entertainment Units',
      description:
        'Wall-mounted and freestanding media consoles with clean lines, concealed cable routing, and balanced shelving for living rooms and lounges.',
      image: '/src/assets/images/project_tv_console_1796650402418.jpg',
      imageAlt: 'Floating walnut TV console with fluted doors against warm matte wall paneling',
      portfolioCategory: 'Other Projects',
      aspect: 'landscape',
    },
    {
      id: 'storage-solutions',
      number: '05',
      title: 'Storage Solutions',
      description:
        'Built-in shelving, display cabinets, utility cupboards, and multi-purpose wall units tailored to make full, orderly use of corners and alcoves.',
      image: '/src/assets/images/project_storage_joinery_1796650402172.jpg',
      imageAlt: 'Architectural floor-to-ceiling storage cabinet and open shelving unit',
      portfolioCategory: 'Other Projects',
      aspect: 'portrait',
    },
    {
      id: 'custom-installations',
      number: '06',
      title: 'Custom Furniture & Installations',
      description:
        'Made-to-order pieces and full-room wood installations for apartments, residences, and commercial environments requiring cohesive interior woodwork.',
      image: '/src/assets/images/hero_architectural_living_1796650400118.jpg',
      imageAlt: 'Full-wall custom walnut joinery and coordinated living room furniture installation',
      portfolioCategory: 'Other Projects',
      aspect: 'wide',
    },
  ] as ServiceItem[],

  portfolioCategories: [
    'All',
    'Wardrobes',
    'Kitchen Furniture',
    'Bedroom Furniture',
    'Other Projects',
  ] as PortfolioCategory[],

  /**
   * Portfolio Gallery Items
   * Replace the image paths below with your actual completed project photographs whenever ready.
   */
  portfolioProjects: [
    {
      id: 'proj-wardrobe-fitted',
      title: 'Fitted Full-Height Wardrobe',
      category: 'Wardrobes',
      detail: 'Floor-to-ceiling wood finish doors with integrated shelving, recessed pulls, and internal drawer organizers.',
      image: '/src/assets/images/project_custom_wardrobe_1796650400417.jpg',
      alt: 'Fitted full-height walnut wardrobe with organized oak shelves and mirror door',
      layout: 'tall-portrait',
    },
    {
      id: 'proj-kitchen-cabinetry',
      title: 'Fitted Kitchen Cabinetry',
      category: 'Kitchen Furniture',
      detail: 'Two-tone matte dark upper cabinets paired with warm grain lower units and a clean monolithic island.',
      image: '/src/assets/images/project_kitchen_cabinets_1796650403073.jpg',
      alt: 'Custom fitted kitchen cabinetry in warm oak and deep matte brown',
      layout: 'feature-wide',
    },
    {
      id: 'proj-bedroom-suite',
      title: 'Custom Bed Frame & Bedside Units',
      category: 'Bedroom Furniture',
      detail: 'Low-profile timber bed frame paired with a vertical fluted headboard wall and floating bedside drawers.',
      image: '/src/assets/images/project_bedroom_furniture_1796650403990.jpg',
      alt: 'Custom solid wood bed frame with slatted headboard paneling and matching floating drawers',
      layout: 'medium-landscape',
    },
    {
      id: 'proj-tv-console',
      title: 'Floating Media Console',
      category: 'Other Projects',
      detail: 'Wall-mounted fluted timber console with open display compartments and subtle concealed lighting.',
      image: '/src/assets/images/project_tv_console_1796650402418.jpg',
      alt: 'Floating walnut wood TV console with fluted cabinetry doors',
      layout: 'medium-landscape',
    },
    {
      id: 'proj-storage-wall',
      title: 'Built-In Architectural Storage',
      category: 'Other Projects',
      detail: 'Floor-to-ceiling shelving and flush-front cupboards combining closed storage with balanced open niches.',
      image: '/src/assets/images/project_storage_joinery_1796650402172.jpg',
      alt: 'Floor-to-ceiling built-in storage wall in warm timber and neutral matte cabinet fronts',
      layout: 'tall-portrait',
    },
    {
      id: 'proj-living-joinery',
      title: 'Full-Wall Living Room Cabinetry',
      category: 'Other Projects',
      detail: 'Coordinated upper cabinets, open book shelving, and a floating entertainment console built across one elevation.',
      image: '/src/assets/images/hero_architectural_living_1796650400118.jpg',
      alt: 'Full-wall custom walnut cabinetry and floating media bench in a bright living space',
      layout: 'feature-wide',
    },
  ] as PortfolioProject[],

  whyChooseUs: {
    label: 'Why Choose Sampejas',
    headline: 'Built Around How You Use Your Space.',
    intro:
      'Every piece we produce is guided by practical workmanship, clean proportions, and respect for the space it will occupy.',
    pillars: [
      {
        number: '01',
        title: 'Attention to Detail',
        description:
          'Careful alignment of doors, clean edge work, and neat joints ensure every piece looks settled and balanced up close.',
      },
      {
        number: '02',
        title: 'Functional & Thoughtful Designs',
        description:
          'Layouts are planned for real daily use—making storage accessible, proportions comfortable, and circulation unobstructed.',
      },
      {
        number: '03',
        title: 'Quality Finishing',
        description:
          'Smooth, consistent surface preparation and durable hardware give each installation a refined finish that holds up over time.',
      },
      {
        number: '04',
        title: 'Practical Experience',
        description:
          'Hands-on production and installation experience helps us anticipate site conditions and solve spatial challenges cleanly.',
      },
      {
        number: '05',
        title: 'Custom Solutions for Individual Spaces',
        description:
          'Rather than forcing standard sizes into unique rooms, we build furniture around your exact dimensions and project requirements.',
      },
    ] as ApproachPillar[],
  },

  contactSection: {
    label: 'Start a Conversation',
    headline: "Let's Bring Your Space to Life.",
    supportingText:
      "Have a furniture project in mind? Let's discuss your requirements and explore how we can bring your ideas to reality.",
  },
};

/**
 * Builds a functional WhatsApp click-to-chat URL.
 * When `whatsappNumber` is configured in `siteConfig.contact`, it routes directly
 * to that number; otherwise it opens WhatsApp with the pre-filled inquiry text.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const message = encodeURIComponent(
    customMessage?.trim() || siteConfig.contact.whatsappDefaultMessage
  );
  if (digits.length >= 7) {
    return `https://wa.me/${digits}?text=${message}`;
  }
  return `https://api.whatsapp.com/send?text=${message}`;
}
