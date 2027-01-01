// Short built-in answers, used only when the AI service can't be reached.
const urdu = /\b(hai|hain|kya|kiya|aap|ap|kitna|kitne|kar|karte|mujhe|muje|kaise|kesy|bana|batao|kahan)\b/i;
const a = [
  [/shopify|liquid|store|theme/i, 'I build Shopify themes in Liquid, with metafields, custom sections and API work. Busters New Place, Norabel Premium and BakeryGang 1117 are live examples on this page.', 'Main Shopify themes Liquid mein banata hon: custom sections, metafields aur API ka kaam. Busters New Place, Norabel Premium aur BakeryGang 1117 isi page par live hain.'],
  [/wordpress|elementor|woo|plugin/i, 'I have worked with WordPress since 2021: custom themes, plugins from scratch, ACF, Elementor Pro and WooCommerce checkout changes. Sedolina Swiss Travel is a live example.', 'WordPress par 2021 se kaam kar raha hon: custom themes, plugins, ACF, Elementor Pro aur WooCommerce checkout. Sedolina Swiss Travel live example hai.'],
  [/experience|years|saal|job|work(ed)?|kaam|company/i, 'I have 5 years of experience and 600+ client projects. I am a Senior CMS Developer at Pulsead, and before that I was at Bembex Lab and RedCube Technologies.', 'Mera 5 saal ka experience hai aur 600+ client projects. Abhi Pulsead mein Senior CMS Developer hon, us se pehle Bembex Lab aur RedCube mein tha.'],
  [/speed|slow|seo|fast|vitals/i, 'Yes, I fix slow sites: images, scripts and Core Web Vitals, plus technical SEO and schema.', 'Ji, slow sites theek karta hon: images, scripts, Core Web Vitals, aur saath technical SEO aur schema.'],
  [/price|cost|rate|salary|budget|paise|contact|email|hire|phone|number|whatsapp/i, 'Wajid handles that himself. Message him on WhatsApp at +92 332 8232195, or email syedwajid2214@gmail.com.', 'Ye baat Wajid khud karte hain. WhatsApp karein: +92 332 8232195, ya email: syedwajid2214@gmail.com.']
];
export default function quick(q) {
  const u = urdu.test(q) && !/[\u0600-\u06FF]/.test(q), hit = a.find(x => x[0].test(q));
  if (hit) return hit[u ? 2 : 1];
  return u ? 'Abhi main sirf Shopify, WordPress, experience aur speed ke sawalon ka jawab de sakta hon. Baqi ke liye syedwajid2214@gmail.com par email karein.'
    : 'Right now I can only answer simple questions in English or Roman Urdu about Shopify, WordPress, experience and speed. For anything else, email syedwajid2214@gmail.com.';
}
