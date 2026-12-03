/**
 * WEBI LeadForm — app landing content.
 *
 * Feature copy follows the app's Shopify App Store listing and its listing
 * visuals, so the page never claims more than the listing does. Rating,
 * review count and plans are the listing's figures: update them here when the
 * listing changes. All copy lives in this one object so a second locale can be
 * added as a sibling export.
 */

const appStoreUrl = 'https://apps.shopify.com/leadform-cod';
const helpCenterUrl = 'https://webinnovate-leadform.crisp.help/en/';
const whatsappUrl = 'https://wa.me/18198070658';
const affiliateUrl = 'https://platform.shoffi.app/signup/affiliate?app=Gl_aqvi4vT4';

export const leadform = {
  slug: 'leadform',
  name: 'WEBI LeadForm',
  displayName: 'LeadForm',
  tag: 'COD Form & Upsells',
  icon: '/assets/images/apps/leadform-icon.png',
  appStoreUrl,
  helpCenterUrl,
  affiliateUrl,
  whatsappUrl,
  supportEmail: 'support@webinnovate.dev',
  supportPhone: {
    display: '+1 (819) 807-0658',
    url: 'tel:+18198070658',
  },

  accent: { from: '#E5127D', to: '#7C3AED' },

  listing: {
    rating: '4.9',
    reviews: 95,
    price: 'Free plan available',
  },

  seo: {
    title: 'LeadForm — COD Form & Upsells for Shopify',
    description:
      'LeadForm adds a 1-click cash on delivery form to your Shopify product pages, with bundles, quantity offers, upsells, phone OTP against fake orders, Google Sheets sync and multi-pixel tracking. Free plan available.',
    imageAlt: 'LeadForm, the all-in-one COD form for Shopify: offers, upsells and fake order protection',
  },

  nav: {
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Protection', href: '#protection' },
      { label: 'Demo', href: '#demo' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Install on Shopify', href: appStoreUrl },
    secondary: { label: 'Help center', href: helpCenterUrl },
  },

  hero: {
    badge: 'COD form & upsells for Shopify',
    titleLine1: 'The COD form that',
    rotating: ['sells more', 'stops fake orders', 'syncs to Sheets', 'tracks every sale'],
    subtitle:
      'LeadForm adds a 1-click cash on delivery form to your Shopify product pages. Bundles, quantity offers, upsells, phone OTP and Google Sheets sync are built in.',
    ctaPrimary: { label: 'Install on Shopify', href: appStoreUrl },
    ctaSecondary: { label: 'Watch the demo', href: '#demo' },
    trust: 'Free plan available. Rated 4.9 out of 5 from 95 reviews on the Shopify App Store.',
  },

  /** Sample order shown in the hero phone and reused by the feature mockups. */
  demo: {
    product: { name: 'LeadForm Hoodie', note: 'Standard price', price: '$39.99' },
    offers: [
      { units: '1 Unit', price: '$39.99', was: null, save: null, popular: false },
      { units: '2 Units', price: '$71.98', was: '$79.98', save: 'Save 10%', popular: true },
      { units: '3 Units', price: '$95.98', was: '$119.97', save: 'Save 20%', popular: false },
    ],
    rewards: ['Free Shipping', 'Amount Off', 'Free Gift'],
    crossSell: { name: 'Cap', price: '$14.99', was: '$19.99' },
  },

  /**
   * `brand` is a file in `public/assets/images/brands`, or an absolute path
   * for a logo kept elsewhere. Leave it null when we ship no logo.
   */
  integrations: {
    label: 'Works with the tools your store already runs',
    items: [
      { name: 'Shopify', brand: 'shopify.svg' },
      { name: 'Google Sheets', brand: 'googlesheets.svg' },
      { name: 'WhatsApp', brand: 'whatsapp.svg' },
      { name: 'Meta Pixel', brand: 'meta.svg' },
      { name: 'TikTok', brand: 'tiktok.svg' },
      { name: 'Snapchat', brand: 'snapchat.png' },
      { name: 'Google Ads', brand: 'googleads.png' },
      { name: 'ChatGPT', brand: 'chatgpt.png' },
      { name: 'Claude', brand: 'claude.png' },
      { name: 'FlashManager', brand: null },
      { name: 'WEBI AI Landing Page Builder', brand: '/assets/images/apps/lpb-icon.png' },
    ],
  },

  features: {
    eyebrow: 'One form, every offer',
    title: 'Sell more on every order',
    subtitle:
      'The form, the offers and the upsells live in one place, on your product page. Customers order in seconds, without an account.',
    rows: [
      {
        id: 'form',
        eyebrow: 'Order form',
        title: 'A COD form shaped to your store',
        text: 'Build the form your customers see. Choose the fields, the layout and the colors, then show it as a popup or embed it in the page.',
        bullets: [
          'Popup or embedded form mode',
          'Drag-and-drop fields with advanced validations',
          'Custom fields, text and images',
          'Multiple forms in one store, each assigned to a product',
        ],
        mock: 'builder',
      },
      {
        id: 'offers',
        eyebrow: 'Offers',
        title: 'Quantity offers, bundles and add to unlock',
        text: 'Give customers a reason to add one more item before they confirm. Every offer shows inside the form, next to the total.',
        bullets: [
          'Quantity offers with a saving on each tier',
          'Bundles that mix and match products in one offer',
          'Add to unlock: free shipping, an amount off or a free gift',
          'Frequently bought together, added in one tap',
        ],
        mock: 'offers',
      },
      {
        id: 'upsells',
        eyebrow: 'Upsells',
        title: 'One-tick upsell, on-click upsell and downsell',
        text: 'Three moments to raise your average order value, from the form to the confirmation.',
        bullets: [
          'One-tick upsell: an extra offer directly in the order form',
          'On-click upsell: a special offer in a popup after the order',
          'Downsell: an alternative deal if the upsell is declined',
        ],
        mock: 'upsell',
      },
    ],
  },

  protection: {
    eyebrow: 'Fake order protection',
    title: 'Keep only',
    titleAccent: 'real orders',
    subtitle:
      'Filters and verifications that stop fake cash on delivery orders before they reach your delivery partner.',
    rules: [
      { id: 'ip', title: 'Block IP', text: 'Stop repeated fake orders from the same IP address.' },
      { id: 'phone', title: 'Block phone', text: 'Block orders from specific phone numbers.' },
      { id: 'country', title: 'Block countries', text: 'Allow or restrict orders from selected countries.' },
    ],
    checks: [
      {
        id: 'otp',
        title: 'OTP verification',
        text: "Verify the customer's phone with a one-time password.",
      },
      { id: 'recaptcha', title: 'Google reCAPTCHA', text: 'Block bots and automated fake orders.' },
    ],
    otp: {
      heading: 'OTP Verification',
      hint: 'Enter the code we sent to',
      phone: '+212 6 12 34 56 78',
      code: ['4', '8', '2', '7'],
      verified: 'Verified',
      robot: "I'm not a robot",
    },
  },

  operations: {
    eyebrow: 'After the order',
    title: 'Every order where you need it',
    subtitle: 'Orders reach your sheet and your ad platforms the moment they are placed.',
    rows: [
      {
        id: 'sheets',
        eyebrow: 'Google Sheets sync',
        title: 'Orders sent to Google Sheets automatically',
        text: 'Your confirmation team works from a sheet that fills itself, with more control over what goes where.',
        bullets: [
          'Auto sync: every new order reaches the sheet in real time',
          'Sync old orders: import your previous orders in one click',
          'One sheet per product, created automatically',
        ],
        mock: 'sheets',
      },
      {
        id: 'pixels',
        eyebrow: 'Pixel tracking',
        title: 'Multiple pixels, product by product',
        text: 'Track every order on Meta, TikTok, Google, Snapchat and ChatGPT, and decide which pixel fires for which product.',
        bullets: [
          'Several pixels on the same platform',
          'Conversion API (CAPI): server-side events for more reliable tracking',
          'Pixel trigger by product',
        ],
        mock: 'pixels',
      },
    ],
    extras: [
      {
        icon: 'whatsapp',
        title: 'WhatsApp recovery',
        text: 'Abandoned forms can be recovered on WhatsApp.',
      },
      {
        icon: 'shipping',
        title: 'Shipping rates',
        text: 'Set rates by product, by province or by city.',
      },
      {
        icon: 'languages',
        title: '20+ languages',
        text: 'Including Arabic, with a right-to-left form.',
      },
      {
        icon: 'payment',
        title: 'Pay online option',
        text: 'Offer online payment next to cash on delivery.',
      },
    ],
  },

  sheet: {
    columns: ['Order #', 'Product', 'Customer', 'Total'],
    tabs: ['All Orders', 'Hoodie', 'T-Shirt', 'Cap'],
    rows: [
      { id: '#10524', product: 'Hoodie', customer: 'Ali Benali', total: '299.00 DH' },
      { id: '#10523', product: 'T-Shirt', customer: 'Sara El Amrani', total: '199.00 DH' },
      { id: '#10522', product: 'Cap', customer: 'Youssef Idrissi', total: '149.00 DH' },
      { id: '#10521', product: 'Hoodie', customer: 'Emily Carter', total: '299.00 DH' },
      { id: '#10520', product: 'T-Shirt', customer: 'James Miller', total: '199.00 DH' },
    ],
  },

  pixels: {
    platforms: [
      { name: 'Meta', brand: 'meta.svg' },
      { name: 'TikTok', brand: 'tiktok.svg' },
      { name: 'Google', brand: 'googleads.png' },
      { name: 'Snapchat', brand: 'snapchat.png' },
      { name: 'ChatGPT', brand: 'chatgpt.png' },
    ],
    products: [
      { name: 'Hoodie', image: 'hoodie', on: [true, true, true, false, true] },
      { name: 'T-Shirt', image: 'tshirt', on: [true, false, true, true, false] },
      { name: 'Cap', image: 'cap', on: [false, true, true, false, true] },
    ],
  },

  video: {
    eyebrow: 'Product tour',
    title: 'See LeadForm in 100 seconds',
    text: 'The form builder, the offers, the protections and the sync, in one short video.',
    src: '/assets/videos/leadform-promo.mp4',
    poster: '/assets/images/leadform/promo-poster.jpg',
    play: 'Play the product tour',
    duration: '1:43',
  },

  steps: {
    eyebrow: 'Getting started',
    title: 'Live on your store in four steps',
    subtitle: 'No code. Everything is set from your Shopify admin.',
    cta: { label: 'Install on Shopify', href: appStoreUrl },
    items: [
      {
        visual: 'install',
        chip: 'Shopify App Store',
        title: 'Install the app',
        text: 'Add LeadForm from the Shopify App Store. The free plan covers 60 orders a month.',
      },
      {
        visual: 'build',
        chip: 'Drag and drop',
        title: 'Build your form',
        text: 'Pick the fields, the layout and the colors. Choose popup or embedded.',
      },
      {
        visual: 'switch',
        chip: 'Toggles',
        title: 'Turn on offers and protection',
        text: 'Add quantity offers, bundles and upsells, then switch on OTP, reCAPTCHA and blocking rules.',
      },
      {
        visual: 'collect',
        chip: 'Real time',
        title: 'Collect orders',
        text: 'Orders arrive in Shopify, sync to Google Sheets and fire your pixels.',
      },
    ],
  },

  reviews: {
    eyebrow: 'Reviews',
    title: 'Rated 4.9 out of 5 by Shopify merchants',
    subtitle: '95 reviews on the Shopify App Store from stores that sell cash on delivery.',
    facts: [
      { value: '4.9/5', label: 'Shopify App Store rating' },
      { value: '95', label: 'Merchant reviews' },
      { value: '20+', label: 'Languages, Arabic RTL included' },
      { value: '2020', label: 'On the App Store since' },
    ],
    merchantsLabel: 'Stores selling with LeadForm',
    source: 'Read all reviews',
  },

  /**
   * Merchants already selling with LeadForm, shown as a logo row.
   * Assets come from `scripts/prepare-merchant-logos.py` — several originals
   * are screenshots on white and vanish against the strip.
   */
  merchants: [
    { image: '/assets/images/brand/merchants/maison-ayla.png', url: 'https://www.maisonayla.ma', name: 'Maison Ayla' },
    { image: '/assets/images/brand/merchants/emelle.png', url: 'https://emelle.ma/', name: 'Emelle' },
    { image: '/assets/images/brand/merchants/auconfort.png', url: 'https://auconfort.shop/', name: 'Auconfort' },
    { image: '/assets/images/brand/merchants/siv.png', url: 'https://www.siv.army/', name: 'SIV' },
    { image: '/assets/images/brand/merchants/parlons-tendance.png', url: 'https://parlons-tendance.shop/', name: 'Parlons Tendance' },
  ],

  testimonials: [
    {
      name: 'Auconfort',
      country: 'Algeria',
      duration: 'Almost 2 years using the app',
      text: "I've been using LeadForm since I launched my Shopify store, and it's been flawless — fast, stable, and extremely useful. What truly sets it apart is the support. A huge thank you to Samy, who helped me every step of the way, even during his vacation.",
    },
    {
      name: 'Wi Oui',
      country: 'United Kingdom',
      duration: 'Over 2 years using the app',
      text: "Support team always active and attentive to customer expectations. The IP block option to counter fake orders is available now, it's really great — you have nothing to fear against fake commands.",
    },
    {
      name: 'Urban Avenue',
      country: 'Algeria',
      duration: 'About 1 year using the app',
      text: "La meilleure application LEADFORM COD, que j'utilise pour de nombreuses boutiques. Le support est très réactif : j'ai eu un problème technique avec le code de mon site, l'intervention du support a réglé, modifié et suggéré un nouveau et meilleur thème, gratuitement en plus !",
    },
    {
      name: 'MSMODA',
      country: 'Algeria',
      duration: 'About 1 year using the app',
      text: "I've been using this app since I started my Shopify store two years ago — amazing app with an amazing support team, it helped me a lot to grow my business. The features are exactly what we needed to scale our operations efficiently.",
    },
    {
      name: 'BASTA TOOLS',
      country: 'Algeria',
      duration: '12 months using the app',
      text: 'Application très pratique et fluide. Nous utilisons LeadForm en Algérie pour notre boutique en COD, et cela nous a beaucoup facilité la gestion des commandes et la qualification des clients. Grâce à eux, nous avons pu configurer rapidement sans aucun blocage.',
    },
    {
      name: 'Delivery Uganda',
      country: 'China',
      duration: 'Almost 4 years using the app',
      text: 'It works well, good service and quick actions. The app has been reliable and the support team responds quickly to any issues we encounter.',
    },
  ],

  pricing: {
    eyebrow: 'Pricing',
    title: 'Pay for your order volume, not for features',
    subtitle: 'Every plan carries the same toolkit. Start free and move up when your orders do.',
    note: 'All charges are billed in USD. Recurring and usage-based charges are billed every 30 days.',
    finder: {
      label: 'How many COD orders do you take per month?',
      unit: 'orders / month',
      result: 'Your plan',
      max: 1500,
    },
    includedTitle: 'On every plan',
    commonFeatures: [
      'Upsells, downsells & quantity offers',
      'Bundles & frequently bought together',
      'Add-to-unlock progress bar rewards',
      'OTP, reCAPTCHA, IP & country blocking',
      'Google Sheets sync & WhatsApp recovery',
      'Shipping rates & discount codes',
    ],
    plans: [
      {
        id: 'free',
        name: 'Free',
        monthly: 0,
        yearly: 0,
        orders: 60,
        overage: 0,
        headline: '60 orders per month',
        detail: 'Every feature included',
        cta: 'Start free',
        featured: false,
      },
      {
        id: 'pro',
        name: 'PRO',
        monthly: 9.99,
        yearly: 99.99,
        orders: 440,
        overage: 0.05,
        headline: '440 orders per month',
        detail: '$0.05 for each additional order',
        cta: 'Choose PRO',
        featured: false,
      },
      {
        id: 'unlimited',
        name: 'Unlimited',
        monthly: 24.99,
        yearly: 249.99,
        orders: null,
        overage: 0,
        headline: 'Unlimited orders',
        detail: 'No per-order charge',
        cta: 'Choose Unlimited',
        featured: true,
      },
      {
        id: 'market',
        name: 'Market',
        monthly: 99.99,
        yearly: 999.99,
        orders: null,
        overage: 0,
        headline: 'Unlimited orders',
        detail: 'Multiple Shopify Markets',
        cta: 'Choose Market',
        featured: false,
      },
    ],
    featuredBadge: 'No order limit',
    yearlySaving: 'save 17%',
  },

  mcp: {
    eyebrow: 'New',
    title: 'Claude MCP',
    text: 'Customize your form and features via Claude using MCP.',
    cta: { label: 'Install on Shopify', href: appStoreUrl },
  },

  affiliate: {
    eyebrow: 'Become a partner',
    title: 'Join our 30% lifetime commission program',
    description:
      'Every COD store you refer means recurring monthly income. Turn your network into a predictable revenue stream with LeadForm.',
    benefits: ['Full transparency', 'Passive income', 'Lifetime commission', '30-day attribution'],
    cta: 'Join now',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'What is LeadForm and how does it work?',
        a: 'LeadForm is a Shopify app for cash on delivery stores. It adds a COD order form to your product page, as a popup or embedded, so customers place an order in seconds without an account. Offers, upsells, fake order protection, Google Sheets sync and pixel tracking are part of the same app.',
      },
      {
        q: 'Do I need coding skills to set it up?',
        a: 'No. You install LeadForm from the Shopify App Store and customize the form, the offers and the protections from your Shopify admin.',
      },
      {
        q: 'Will installing LeadForm change my Shopify checkout or theme?',
        a: "No. LeadForm adds a one-page order form on your product pages instead of sending customers through Shopify's default checkout, and your theme stays untouched.",
      },
      {
        q: 'How does LeadForm stop fake orders?',
        a: "You can verify the customer's phone with a one-time password, add Google reCAPTCHA against bots, and block orders by IP address, phone number or country.",
      },
      {
        q: 'Which tools does it connect to?',
        a: 'Orders sync to Google Sheets, abandoned forms can be recovered on WhatsApp, and form events are tracked on Meta, TikTok, Google, Snapchat and ChatGPT pixels.',
      },
      {
        q: 'Will LeadForm help me increase sales?',
        a: 'LeadForm gives you the tools that raise order value inside the form: quantity offers, bundles, add to unlock, upsells and downsells. Results depend on your store and your offers, so start on the free plan and measure them on your own orders.',
      },
      {
        q: 'How does pricing work?',
        a: 'There is a free plan with 60 orders per month. PRO is $9.99 per month with 440 orders and $0.05 for each additional order, Unlimited is $24.99 per month, and Market is $99.99 per month with multiple Shopify Markets. Yearly billing saves 17%.',
      },
      {
        q: 'Which languages does the form support?',
        a: 'The form is available in more than 20 languages, including Arabic with a right-to-left layout.',
      },
      {
        q: 'Do you provide customer support?',
        a: 'Yes. Our support team answers by live chat inside the app, by email and on WhatsApp.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'Get started',
    title: 'Start your business with LeadForm',
    text: 'Install the app, build your form and take your next cash on delivery order with it. The free plan covers 60 orders a month.',
    bullets: [
      'Free plan with 60 orders per month',
      'No code, set from your Shopify admin',
      'Support by live chat, email and WhatsApp',
    ],
    card: {
      title: 'LeadForm ‑ COD Form & Upsells',
      rating: '4.9 out of 5 from 95 reviews',
      cta: 'Install on Shopify',
      help: 'Browse the help center',
      whatsapp: 'Talk to us on WhatsApp',
    },
  },

  footer: {
    description:
      'The all-in-one COD form for Shopify: a 1-click order form, upsells and protection from fake orders.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '/leadform#features' },
          { label: 'Fake order protection', href: '/leadform#protection' },
          { label: 'Pricing', href: '/leadform#pricing' },
          { label: 'FAQ', href: '/leadform#faq' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Help center', href: helpCenterUrl },
          { label: 'Shopify App Store', href: appStoreUrl },
          { label: 'Become an affiliate', href: '/leadform#affiliate' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/leadform/privacy-policy' },
          { label: 'Terms of Service', href: '/leadform/terms-of-service' },
          { label: 'Refund Policy', href: '/leadform/refund-policy' },
        ],
      },
    ],
    liveChat: 'Live chat available inside the app',
  },
} as const;

export type LeadformRow =
  | (typeof leadform.features.rows)[number]
  | (typeof leadform.operations.rows)[number];
