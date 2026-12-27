export const en = {
  meta: {
    title: "M-Aluminium | Aluminium windows, doors and glass systems",
    description:
      "Custom aluminium windows, doors, sliding glass systems, pergolas and railings, fabricated and installed for homes and commercial properties.",
  },
  nav: {
    home: "Home",
    work: "Our Work",
    services: "Services",
    contact: "Contact",
    quote: "Get a Quote",
    label: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    language: "Language",
  },
  hero: {
    slogan: "Precision in Every Frame.",
    text: "Custom aluminium solutions crafted for modern living.",
    work: "Explore Our Work",
    quote: "Get a Free Quote",
    scroll: "Scroll to our work",
    pause: "Pause background video",
    play: "Play background video",
  },
  work: {
    title: "Crafted to Perfection.",
    subtitle:
      "Explore our latest aluminium projects, where precision meets design.",
    filterLabel: "Filter projects",
    categories: {
      all: "All",
      windows: "Windows",
      doors: "Doors",
      pergolas: "Pergolas",
      railings: "Railings",
      glass: "Glass Systems",
    },
    loadMore: "Load More",
    playVideo: "Play video",
    viewImage: "View image",
    lightbox: "Project viewer",
    close: "Close",
    previous: "Previous project",
    next: "Next project",
  },
  services: {
    title: "Built Around Your Vision.",
    subtitle: "Tailored aluminium solutions for every space.",
    cta: "Request a quote",
    items: {
      windows: {
        title: "Aluminium Windows",
        text: "Custom-designed windows combining durability, thermal performance, and contemporary aesthetics.",
      },
      doors: {
        title: "Aluminium Doors",
        text: "Elegant and durable entrance doors designed to complement your space.",
      },
      sliding: {
        title: "Sliding Glass Systems",
        text: "Large-format sliding doors that connect indoor and outdoor living.",
      },
      pergolas: {
        title: "Aluminium Pergolas",
        text: "Modern outdoor shading solutions for gardens, terraces, and balconies.",
      },
      railings: {
        title: "Aluminium Railings",
        text: "Sleek railing systems designed for balconies and staircases.",
      },
      custom: {
        title: "Custom Aluminium Solutions",
        text: "Bespoke aluminium fabrication tailored to individual project requirements.",
      },
    },
  },
  contact: {
    title: "Let's Build Something Exceptional.",
    subtitle: "Tell us about your project and request a free consultation.",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Location",
    hours: "Working hours",
    whatsappCta: "Message us on WhatsApp",
    whatsappMessage:
      "Hello M-Aluminium, I would like to get a quote for my project.",
    form: {
      name: "Full name",
      phone: "Phone number",
      email: "Email address (optional)",
      service: "Service interested in",
      servicePlaceholder: "Choose a service",
      message: "Project description",
      messageHint: "Type of property, rough sizes and location all help.",
      submit: "Request a Free Quote",
      sending: "Sending your request",
      successTitle: "Your request has been sent.",
      successText: "We'll use the details you gave us to get back to you.",
      again: "Send another request",
      errors: {
        name: "Enter your full name.",
        phone: "Enter a phone number with at least 7 digits.",
        email: "Enter a valid email address, or leave this empty.",
        service: "Choose the service you need.",
        message: "Describe your project in at least 10 characters.",
      },
      failed:
        "Your request wasn't sent. Your details are still here: try again, or send them on WhatsApp.",
      limited:
        "Too many requests from this connection. Wait 10 minutes, or send your details on WhatsApp.",
      failedCta: "Send these details on WhatsApp",
    },
  },
  footer: { top: "Back to top", rights: "All rights reserved." },
};

export type Content = typeof en;
export type Category = keyof Content["work"]["categories"];
