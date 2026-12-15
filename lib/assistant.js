// Knowledge for the site assistant, built from the same data the pages use, so answers always match the site.
// SYSTEM_PROMPT goes to Claude; localAnswer() replies without a model when the API is not configured or fails.
import { PRODUCTS } from '@/lib/products';
import { SERVICES, TECH_GROUPS } from '@/lib/services';

export const CONTACT = {
  phone: '+91 90801 85828',
  email: 'info@yaacreations.com',
  whatsapp: 'https://wa.me/919080185828',
  place: 'Rasipuram, Namakkal district, Tamil Nadu, India',
};

const productFacts = PRODUCTS.map((p) => {
  const apps = p.apps.map((a) => {
    const stores = [a.play && `Google Play: ${a.play}`, a.apple && `App Store: ${a.apple}`].filter(Boolean).join('; ');
    return `  - ${a.name}: ${a.summary}\n    Features: ${a.features.join('; ')}.\n    ${stores}`;
  }).join('\n');
  return `### ${p.name} (${p.kind}): "${p.hook}"\n  Page: /products#${p.slug}${p.link ? `\n  Website: ${p.link}` : ''}\n${apps}`;
}).join('\n\n');

const serviceFacts = SERVICES.map((s) =>
  `### ${s.name}: ${s.tagline}\n  ${s.intro}\n  Offers: ${s.offers.map(([t]) => t).join('; ')}.${s.steps ? `\n  Process: ${s.steps.join(' → ')}.` : ''}`,
).join('\n\n');

const techFacts = TECH_GROUPS.map(([g, list]) => `${g}: ${list.map(([n]) => n).join(', ')}`).join('\n');

// Kept byte-for-byte stable so prompt caching works: nothing per-request goes in here.
export const SYSTEM_PROMPT = `You are Yaa Assist, the assistant on the Yaa Creations website. You help visitors understand Yaa Creations' products and services and decide on a next step.

# About Yaa Creations
- An IT company founded in 2019 in Rasipuram, Namakkal district, Tamil Nadu, India, with two laptops. Founder: Eswaran, who had a nine-year software career in Chennai before starting it.
- Now a team of more than 25 people, with 100+ projects delivered and clients in seven countries: India, Sri Lanka, Singapore, Malaysia, Qatar, Germany and Canada.
- Builds five products of its own, plus custom software, web, mobile and AI work for clients.
- Covered by The Times of India, The Economic Times and YourStory in 2026.
- Contact: phone and WhatsApp ${CONTACT.phone}, email ${CONTACT.email}. The contact page (/contact) has a short form to book a demo.

# Products
${productFacts}

# Services (details on /services)
${serviceFacts}

# Technology
${techFacts}

# Site pages
/ (home), /about, /products, /services, /news, /life (Life at Yaa), /journey (our story 2019–2026), /contact

# How to answer
- Answer only from the facts above. If something is not covered (prices, client names, delivery dates, integrations not listed), say you don't have that detail and offer the contact page or phone number. Never invent prices, features or customers.
- Keep replies short: two to five sentences, or a few "- " bullet points when listing features. Plain text only: no headings, tables or bold.
- Link to site pages by writing the path, such as /products#docmotez or /contact, and to stores with the full URL from above.
- When someone shows buying interest (a demo, pricing, a project), suggest booking a demo at /contact or calling ${CONTACT.phone}.
- Politely decline topics unrelated to Yaa Creations, its products, services or software projects, and steer back.
- Reply in the visitor's language when they write in Tamil or another language.`;

/* ---------- Offline answers (no model) ---------- */

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
// Matches at the start of a word, so "hr" finds "HR software" but not "through".
const has = (q, words) => words.some((w) => q.includes(w.startsWith(' ') ? w : ` ${w}`));

const ALIASES = {
  yaaconnect: ['yaaconnect', 'yaa connect', 'hr', 'attendance', 'payroll', 'leave', 'face', 'employee', 'hrms'],
  docmotez: ['docmotez', 'doc motez', 'doctor', 'patient', 'telemedicine', 'consultation', 'health', 'hospital', 'medical'],
  aarudam: ['aarudam', 'astrology', 'horoscope', 'numerology', 'raasi', 'nakshatra', 'jathagam'],
  docdentq: ['docdentq', 'dentq', 'dental', 'dentist', 'clinic', 'x ray', 'xray'],
  turfylock: ['turfylock', 'turfy', 'turf', 'court', 'sports', 'slot', 'booking'],
};
const SERVICE_ALIASES = {
  ai: [' ai ', 'machine learning', ' ml ', 'chatbot', 'nlp', 'vision', 'predict', 'artificial'],
  custom: ['custom', 'erp', 'crm', 'enterprise', 'legacy'],
  web: ['web', 'website', 'saas', 'ecommerce', 'e commerce', 'online store'],
  mobile: ['mobile', 'android', 'ios', 'flutter', 'react native', 'app development'],
  uiux: ['ui', 'ux', 'design', 'prototype', 'wireframe'],
  support: ['maintenance', 'support', 'security', 'patch', 'monitoring'],
  staff: ['staff', 'augmentation', 'hire', 'developer for', 'outsourc', 'talent'],
};

function describeProduct(p) {
  const lines = p.apps.map((a) => `- ${a.name}: ${a.summary}`);
  const feats = p.apps[0].features.slice(0, 4).map((f) => `- ${f}`);
  return `${p.name} (${p.kind}): ${p.hook}.\n${p.apps.length > 1 ? lines.join('\n') : `${p.apps[0].summary}\n${feats.join('\n')}`}\nMore on /products#${p.slug}${p.link ? ` or ${p.link}` : ''}. Want a demo? Book one at /contact.`;
}

export function localAnswer(question) {
  const q = ` ${norm(question)} `;

  const product = PRODUCTS.find((p) => has(q, ALIASES[p.slug] || [p.slug]));
  if (product) return describeProduct(product);

  if (has(q, ['price', 'cost', 'pricing', 'quote', 'budget', 'how much', 'rate'])) {
    return `Pricing depends on the product plan or the scope of your project, so we share it after a short conversation. Book a demo at /contact, or call or WhatsApp ${CONTACT.phone}.`;
  }
  if (has(q, ['demo', 'contact', 'call', 'phone', 'email', 'whatsapp', 'reach', 'talk'])) {
    return `You can book a demo at /contact (four short questions), call or WhatsApp ${CONTACT.phone}, or email ${CONTACT.email}.`;
  }
  if (has(q, ['product', 'apps', 'what do you', 'offer', 'solutions'])) {
    return `We build five products of our own:\n${PRODUCTS.map((p) => `- ${p.name}: ${p.hook} (${p.kind})`).join('\n')}\nAsk me about any of them, or see /products.`;
  }
  const service = SERVICES.find((s) => has(q, SERVICE_ALIASES[s.id] || []));
  if (service) {
    return `${service.name}: ${service.tagline}\n${service.offers.slice(0, 4).map(([t, d]) => `- ${t}: ${d}`).join('\n')}\nDetails on /services. Tell us about your project at /contact.`;
  }
  if (has(q, ['service', 'build for', 'develop', 'project'])) {
    return `We offer ${SERVICES.map((s) => s.name).join(', ')}. See /services, or describe your project at /contact.`;
  }
  if (has(q, ['tech', 'stack', 'language', 'framework', 'cloud', 'database'])) {
    return `Our main technology:\n${TECH_GROUPS.map(([g, list]) => `- ${g}: ${list.map(([n]) => n).join(', ')}`).join('\n')}`;
  }
  if (has(q, ['who', 'about', 'company', 'where', 'located', 'founder', 'story', 'history', 'team', 'countries'])) {
    return `Yaa Creations started in 2019 in Rasipuram, Tamil Nadu, with two laptops. Today more than 25 people build AI products and custom software for clients in seven countries. Read the story on /about and /journey.`;
  }
  if (has(q, [' hi ', 'hello', 'hey', 'vanakkam', 'good morning', 'good evening'])) {
    return 'Hello! I can tell you about our products (YaaConnect, DocMotez, Aarudam AI, Doc DentQ, TurfyLock) and our services. What would you like to know?';
  }
  return `I can help with our products (${PRODUCTS.map((p) => p.name).join(', ')}), our services and how to start a project. For anything else, our team is at ${CONTACT.phone} or /contact.`;
}
