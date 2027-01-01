// Everything you are likely to edit lives here.
// skin = [ground, text on ground, button, text on button]
export const sites = [
  { id: 'busters', name: 'Busters New Place', kind: 'Shopify, tea and supplements', url: 'bustersnewplace.com', skin: ['#34430f', '#ffffff', '#b9f501', '#141a04'], text: 'A New York store for tea, coffee and workout supplements. Shoppers can start from a category or from a state of mind.' },
  { id: 'norabel', name: 'Norabel Premium', kind: 'Shopify, skincare', url: '1nnorabel.com', skin: ['#a94635', '#ffffff', '#ffd9cb', '#3a120a'], text: 'Skincare for women over 40. Mega menu, shopping by skin concern, and step-by-step routine pages.' },
  { id: 'bakery', name: 'BakeryGang 1117', kind: 'Shopify, streetwear', url: 'www.bakerygang1117.com', skin: ['#15261b', '#ffffff', '#e0202b', '#ffffff'], text: 'Streetwear with a shop in North Miami. Sizes on product cards, past-event videos and a story slider.' },
  { id: 'sedolina', name: 'Sedolina Swiss Travel', kind: 'WordPress, tour operator', url: 'www.sedolina.com', skin: ['#1d62a6', '#ffffff', '#ffffff', '#a8121b'], text: 'Swiss hiking tours listed by month, with region, price and length. Elementor Pro with a booking form.' },
  { id: 'valiant', name: 'Valiant Mindset', kind: 'Shopify, clothing', url: 'valiantmindsetclothing.com', skin: ['#cba24a', '#120d02', '#120d02', '#ffffff'], text: 'Clothing for men, women, kids and babies. Launch screen, tabbed product grid and color swatches.' },
  { id: 'playground', name: 'Playground Legends', kind: 'Shopify, streetball apparel', url: 'playgroundlegends.com', skin: ['#98182a', '#ffffff', '#ffffff', '#1b0508'], text: 'A streetball brand. Shoppers browse by court or by character, and each court has its own collection.' }
];
export const more = [
  ['Site Solace', 'US agency site on WooCommerce and Elementor Pro, with PayPal and conditional forms', 'sitesolace.com'],
  ['Kimmer Annez Place', 'Pet supply and home decor store on Shopify, with nested category menus', 'kimmerannezplace.com'],
  ['Aurela Luxe', 'Gift and home store on Shopify, with quick view, wishlist and sale badges', 'aurellaluxeon.com']
];
export const numbers = [
  { n: 5, unit: '', label: 'years building for the web, since 2021' },
  { n: 600, unit: '+', label: 'client projects, from quick fixes to full stores' },
  { n: 48, unit: 'h', label: 'to bring back a client\u2019s suspended domain and site' },
  { n: 9, unit: '', label: 'live sites on this page you can open right now' }
];
// Problem, solution, impact. Only what really happened; add a number when you have one.
export const cases = [
  { title: 'A store slowed down by its own photos', where: 'Client store, RedCube Technologies', problem: 'Product photos were uploaded in uneven sizes, many of them far too large, and pages loaded slowly.', solution: 'I set rules for uploads, then cleaned up and optimized the whole image library in bulk.', impact: 'Lower server load, a steadier site and shorter load times.' },
  { title: 'A suspended domain, back in 48 hours', where: 'Client website, RedCube Technologies', problem: 'An 8-year-old domain was suspended and took the business website down with it.', solution: 'I recovered the domain and restored the website that depended on it.', impact: 'Both were online again within 48 hours, and the business could carry on.' },
  { title: 'Skincare that starts from the skin', where: 'Norabel Premium, Shopify', problem: 'A shopper knows what bothers her skin before she knows which product to buy.', solution: 'Tiles for each skin concern, a mega menu, and routine pages that go step by step.', impact: 'A live store with three ways in: by concern, by category or by routine.' }
];
// Clips in public/video, rendered from the real sites. Each has a .mp4 and a .jpg poster with the site's id.
export const reels = ['busters', 'norabel', 'bakery', 'sedolina', 'playground', 'valiant'];
// Real client reviews only. The section appears once this list has entries.
// Video: { name, role, video: 'reviews/anna.mp4', poster: 'reviews/anna.jpg' }   Text: { name, role, quote }
export const reviews = [];
// What I do. img is a real site (or show: a short fact) that appears beside the pointer.
export const services = [
  { name: 'Shopify stores', tags: ['Custom Liquid themes', 'Online Store 2.0', 'Metafields', 'Shopify Plus'], img: 'norabel-s', skin: ['#a94635', '#ffffff'] },
  { name: 'WordPress sites', tags: ['Themes and plugins from scratch', 'ACF', 'Elementor Pro', 'REST API'], img: 'sedolina-s', skin: ['#1d62a6', '#ffffff'] },
  { name: 'WooCommerce', tags: ['Checkout changes', 'Hooks', 'Payment gateways'], img: 'solace', skin: ['#14203f', '#ffffff'] },
  { name: 'Speed and repairs', tags: ['Core Web Vitals', 'Technical SEO', 'Hacked or suspended sites'], show: '48h', skin: ['#cba24a', '#120d02'] }
];
export const tools = ['Liquid', 'PHP', 'JavaScript', 'GSAP', 'Shopify CLI', 'ACF', 'Gutenberg', 'GA4', 'Tag Manager', 'Meta Pixel', 'Schema markup', 'Git and GitHub', 'Figma', 'cPanel/WHM', 'GoHighLevel', 'AI coding tools'];
export const jobs = [
  ['May 2026 to now', 'Senior CMS Developer, Pulsead', 'Shopify and WordPress builds for US brands, and managing the development team\u2019s work on client projects.'],
  ['Aug 2025 to Apr 2026', 'Senior CMS Developer, Bembex Lab', 'Managed 4 to 6 developers and designers. Wrote the forms, payment and CRM connections that plugins couldn\u2019t cover.'],
  ['Apr 2024 to Jul 2025', 'WordPress / Shopify Developer, RedCube Technologies', 'Got a client\u2019s suspended 8-year-old domain and website back online within 48 hours. Built about 80% of a custom inventory system.'],
  ['Apr 2023 to Mar 2024', 'WordPress / Shopify Developer, The Business Development House', 'Turned Figma and PSD designs into working stores and sites.'],
  ['Jan 2022 to Mar 2023', 'WordPress Developer, GrayMines', 'Business websites and landing pages, from requirements to launch.'],
  ['Oct to Dec 2021', 'WordPress Developer Intern, Designutions', 'First live client sites, alongside senior developers.']
];
// Country code first, digits only, e.g. '923001234567'. The WhatsApp links appear once this is filled.
export const whatsapp = '923328232195';
export const phone = '+92 332 8232195';
export const email = 'syedwajid2214@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/syed-wajid-562549238';
