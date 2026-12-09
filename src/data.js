const base = import.meta.env.BASE_URL

export const links = {
  email: 'amnaqasim@digitalzalmi.com',
  linkedin: 'https://www.linkedin.com/in/amna-qasim-74a747452/',
  github: 'https://github.com/amnaqasim6246-stack',
}

export const img = (name) => `${base}img/${name}`

export const services = [
  {
    title: 'Web Development',
    text: 'Complete, working websites and web apps, from the database and APIs to the screens people click through. Built to be fast, secure and easy to update.',
    tags: ['React', 'REST APIs', 'Admin panels'],
  },
  {
    title: 'Web Design',
    text: 'Clean, responsive layouts that fit the brand and read well on every phone, tablet and laptop. Business websites that make it easy for customers to get in touch.',
    tags: ['Responsive', 'UI layout', 'Business sites'],
  },
  {
    title: 'SaaS Dashboards & Web Apps',
    text: 'Dashboards that turn orders, stock and customer data into clear numbers and charts, with the roles, filters and settings a growing product needs.',
    tags: ['Dashboards', 'Charts', 'SaaS'],
  },
]

export const projects = [
  {
    name: 'Slice by Prima',
    kind: 'Live client website',
    year: '2026',
    text: 'A live restaurant website for a pizzeria in Sweden, built during my internship at Digital Zalmi. Customers can browse the menu, see current offers and find contact details, and the owner manages it all from an admin panel.',
    stack: ['Menu', 'Promotions', 'Contact page', 'Owner admin panel'],
    image: 'slice.webp',
    live: 'https://slicebyprima.se',
    code: null,
    tone: 'rose',
  },
  {
    name: 'AYREQS',
    kind: 'E-commerce store',
    year: '2026',
    text: 'A Shopify store selling beauty, style and home essentials to shoppers in the UAE and Saudi Arabia. The homepage has a slideshow, a shop-by-category section and product rows for trending products, best sellers and new arrivals, with prices in AED and an English/Arabic language switch.',
    stack: ['Shopify', 'Category browsing', 'English & Arabic', 'Cart'],
    image: 'ayerqs.webp',
    live: 'https://ayerqs.shop/',
    code: null,
    note: '',
    tone: 'sand',
  },
  {
    name: 'Ember & Olive',
    kind: 'Restaurant website',
    year: '2026',
    text: 'A warm restaurant website with a filterable menu, weekly offers and a small admin page for updating dishes. Designed mobile-first with a cream, terracotta and olive palette.',
    stack: ['React', 'Vite', 'Responsive', 'Admin page'],
    image: 'ember.webp',
    live: 'https://amnaqasim6246-stack.github.io/restaurant-website-template/',
    code: 'https://github.com/amnaqasim6246-stack/restaurant-website-template',
    tone: 'sage',
  },
  {
    name: 'Shopframe',
    kind: 'SaaS dashboard',
    year: '2026',
    text: 'An operations dashboard for a few sample shops, bringing orders, stock levels and simple charts onto one calm, readable screen.',
    stack: ['React', 'Vite', 'Charts', 'SaaS UI'],
    image: 'shopframe.webp',
    live: 'https://amnaqasim6246-stack.github.io/saas-dashboard/',
    code: 'https://github.com/amnaqasim6246-stack/saas-dashboard',
    tone: 'sand',
  },
]

export const timeline = [
  {
    when: 'Aug 2026 — Present',
    title: 'Full Stack Web Developer',
    org: 'Digital Zalmi (SMC-Private) Limited',
    place: 'Charsadda · On-site',
    text: 'Building and shipping client websites, including Slice by Prima, a live restaurant website with a menu, promotions and an owner admin panel.',
    type: 'Work',
  },
  {
    when: '2024 — 2028',
    title: 'BS Computer Science',
    org: 'Government Post Graduate College Charsadda',
    place: 'Affiliated with Bacha Khan University',
    text: 'Currently in my 5th semester, studying programming, data structures, databases and software engineering.',
    type: 'Education',
  },
]

export const skills = [
  { group: 'Build', items: ['Full-Stack Development', 'React', 'Next.js-style web apps', 'REST APIs'] },
  { group: 'Design', items: ['Responsive Web Design', 'SaaS dashboards', 'Business websites'] },
  { group: 'Workflow', items: ['AI-assisted development', 'Cursor', 'Claude', 'Prompt Engineering', 'Git & GitHub'] },
]

export const marquee = [
  'Full-Stack Development', 'React', 'SaaS Dashboards', 'Responsive Design', 'REST APIs',
  'Next.js-style Apps', 'Cursor', 'Claude', 'Prompt Engineering', 'Git & GitHub',
]
