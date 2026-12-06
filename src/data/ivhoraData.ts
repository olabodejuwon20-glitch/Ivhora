export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface WhyItem {
  id: string;
  title: string;
  description: string;
  icon: 'layers' | 'calendar' | 'lightbulb' | 'sliders' | 'chart';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  badge?: string;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '2349138693498';
export const WHATSAPP_DISPLAY = '0913 869 3498';
export const WHATSAPP_INTL = '+234 913 869 3498';
export const CONTACT_EMAIL = 'ivhora.co@gmail.com';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi IVHORA, I'd love to discuss a project with your team."
)}`;

export const SERVICES: ServiceItem[] = [
  {
    id: 'Branding',
    number: '01',
    title: 'Branding',
    description:
      'Our creative team designs logos, visual styles, and clear guidelines that help your business stand out, look premium, and build trust with customers.',
  },
  {
    id: 'Product',
    number: '02',
    title: 'Product',
    description:
      'Our strategists research your market and create clickable prototypes to test, validate, and improve your ideas before you spend money on coding.',
  },
  {
    id: 'Websites',
    number: '03',
    title: 'Websites',
    description:
      'We build fast, mobile-friendly websites with clean designs and easy-to-use systems so you can update your own content and bring in new leads.',
  },
  {
    id: 'Software',
    number: '04',
    title: 'Software',
    description:
      'Our engineering team builds secure web apps, custom dashboards, and connected software tools that run smoothly without breaking as your business grows.',
  },
  {
    id: 'Content',
    number: '05',
    title: 'Content',
    description:
      'Our writers create clear website copy, email campaigns, and social media posts that explain your unique value and turn visitors into buyers.',
  },
  {
    id: 'AI & Automation',
    number: '06',
    title: 'AI & Automation',
    description:
      'We set up practical AI tools and smart workflows, like automated customer replies and chat assistants, to save your team hours of manual work every day.',
  },
  {
    id: 'Fractional Product Leadership',
    number: '07',
    title: 'Fractional Product Leadership',
    description:
      'We provide part-time Product Management and Digital Strategy leadership to help guide your internal teams, structure roadmap priorities, and oversee technical deployment.',
  },
];

export const WHY_IVHORA: WhyItem[] = [
  {
    id: 'integration',
    title: 'Integration',
    description:
      'We bring brand design, software engineering, content, and AI together under one roof, so you do not have to manage different vendors.',
    icon: 'layers',
  },
  {
    id: 'predictability',
    title: 'Predictability',
    description:
      'We work with clear plans, assigned owners, and fixed deadlines so you always know what is being delivered and when.',
    icon: 'calendar',
  },
  {
    id: 'expertise',
    title: 'Expertise',
    description:
      'We explain complex technical choices in plain business language, helping you stay in full control without needing a tech background.',
    icon: 'lightbulb',
  },
  {
    id: 'flexibility',
    title: 'Flexibility',
    description:
      'You can start with a small, focused project, like a website refresh or one automation, to test our work before scaling up.',
    icon: 'sliders',
  },
  {
    id: 'accountability',
    title: 'Accountability',
    description:
      'We set up performance tracking from day one, giving you clear metrics to see exactly how our work helps your business grow.',
    icon: 'chart',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell us your idea',
    description:
      'Share your goals, audience and any existing materials through the form. A rough idea is enough to begin.',
  },
  {
    number: '02',
    title: 'Book a short call',
    description:
      'A short conversation to understand what you need, your timeline and your budget.',
  },
  {
    number: '03',
    title: 'Get your plan and estimate',
    description:
      'You receive a clear scope, timeline and written price, at no cost and with no obligation.',
    badge: 'FREE',
  },
  {
    number: '04',
    title: 'Approve the design',
    description:
      'Review the designs, give feedback, and sign off before any development begins.',
  },
  {
    number: '05',
    title: 'We build and test, you see progress',
    description:
      'Weekly updates and a shared task board show what is done and what comes next.',
  },
  {
    number: '06',
    title: 'Launch, with support after',
    description:
      'We go live, check that everything works, and stay available for fixes and improvements.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'adaeze',
    initials: 'AO',
    quote:
      '“IVHORA rebuilt our store from the ground up. The site loads fast, looks premium, and our checkout conversion nearly doubled in the first month.”',
    author: 'Adaeze Okafor',
    role: 'Founder, Lumen Skincare',
  },
  {
    id: 'tunde',
    initials: 'TB',
    quote:
      '“They replaced three spreadsheets and a group chat with one dashboard. Our dispatch team now saves hours every single day.”',
    author: 'Tunde Balogun',
    role: 'Operations Lead, Northbridge Logistics',
  },
  {
    id: 'sarah',
    initials: 'SW',
    quote:
      '“The brand system they delivered is the first one our team actually uses. Clear guidelines, no guesswork, and every asset ready on day one.”',
    author: 'Sarah Whitfield',
    role: 'Marketing Director, Ardent Studio',
  },
  {
    id: 'tobi',
    initials: 'TA',
    quote:
      '“Before investing heavily in development, we needed clarity on what to build and why. IVHORA helped us think through our product priorities with a clearer direction.”',
    author: 'Tobi Adeyemi',
    role: 'Co-founder & CEO, Launchgrid',
  },
  {
    id: 'zainab',
    initials: 'ZB',
    quote:
      '“I wanted something that felt premium without losing the personality of the business. IVHORA paid close attention to every detail from UX to brand presentation.”',
    author: 'Zainab Bello',
    role: 'Founder, Maison Verde',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What kinds of projects do you take on?',
    answer:
      'Brands, websites, MVPs and custom software, content, and AI automation for founders and growing businesses.',
  },
  {
    question: 'How do you work with our team?',
    answer:
      'You get one project manager as your point of contact. We agree scope and tickets up front, share a task board, and send weekly updates.',
  },
  {
    question: 'Can you help with both brand and web?',
    answer:
      'Yes. Design, development, content and marketing sit in one team, so your brand and website are built together and stay consistent.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A focused website or brand project usually takes 4–6 weeks. Larger builds, such as an MVP, take 8–12 weeks. We confirm the timeline in writing before we start.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Book a call or send the form. We will reply within 24–48 hours, talk through your goals, and send a clear scope and estimate.',
  },
  {
    question: 'What does it cost?',
    answer:
      'We price by scope. Every project gets a written estimate before work begins.',
  },
];
