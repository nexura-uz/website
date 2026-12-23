import type { Dictionary } from "./uz";

export const en: Dictionary = {
  meta: {
    homeTitle: "Custom Software Development Company in Uzbekistan | Nexura",
    homeDescription:
      "We build software for businesses: Telegram bots, websites, online stores, apps and business systems. Tell us what you need and we reply within one business day.",
  },
  nav: {
    services: "Services",
    work: "Work",
    pricing: "Pricing",
    about: "About",
    contact: "Contact",
    cta: "Book a call",
    menu: "Menu",
    close: "Close",
    language: "Language",
    from: "from {price}",
  },
  services: {
    telegramBot: {
      title: "Telegram bots",
      note: "Orders, bookings, catalogs",
      problem: "Orders getting lost in a Telegram group?",
      line: "A bot takes orders, shows your catalog and writes everything to a table. It can also answer customer questions by itself.",
    },
    website: {
      title: "Websites",
      note: "Company and service sites",
      problem: "Customers can’t find you on Google?",
      line: "A fast site. It says what you do in plain words and collects requests.",
    },
    ecommerce: {
      title: "E-commerce",
      note: "Payment, delivery, control panel",
      problem: "Selling in Instagram DMs is getting hard?",
      line: "Catalog, cart, payment and delivery. You see every order in one place.",
    },
    apps: {
      title: "Mobile & desktop apps",
      note: "iOS, Android, Windows, macOS",
      problem: "Need your own app for staff or customers?",
      line: "An app for phones and computers. It uses the same data as your system.",
    },
    businessSystem: {
      title: "Business systems & integrations",
      note: "Stock, branches, sales",
      problem: "Stock and branches still in Excel?",
      line: "Sales, stock and branches in one system. We connect it to the software you already use. The system does the boring work for you.",
    },
  },
  hero: {
    title: "Custom software that\nruns real businesses",
    sub: "An experienced team from Uzbekistan. We build anything from a small Telegram bot to a big system for a store chain. Book a call to get a price and a timeline.",
    primary: "Book a 20-min call",
    telegram: "or message us on Telegram",
    platforms: "Web · iOS · Android · Windows · macOS",
    trust: "Midea Kitchen, Goodwell and 10+ stores use software we built.",
    telegramText: "Hi! I found Nexura on your website and would like to discuss a project.",
  },
  sheet: {
    file: "stock_2026_FINAL(3).xlsx",
    columns: ["Product", "Branch", "Stock", "Price"],
    rows: [
      ["Wardrobe, 2-door", "Tashkent", "14", "2,450,000"],
      ["Office desk", "Fergana", "??", "890,000"],
      ["Shelf", "Tashkent", "7", "—"],
      ["Wardrobe, 2-door", "Samarkand", "3", "2,400,000"],
      ["Armchair", "Fergana", "-2", "1,150,000"],
      ["Office desk", "Tashkent", "11", "890,000"],
    ],
    note: "check this",
  },
  clients: { label: "Our clients", stores: "10+ stores on EasySale" },
  servicesSection: {
    eyebrow: "Services",
    title: "From a small bot to a big system",
    sub: "First we agree on price and time. Then we build in steps. After launch, we keep helping. Pick what you need to learn more.",
    more: "Learn more",
  },
  steps: {
    eyebrow: "How to start",
    title: "3 steps, and that’s all you need",
    items: [
      { title: "Write to us", text: "Say what you need in your own words. One line is enough." },
      { title: "Get the price", text: "We reply in 15 minutes between 09:00 and 20:00. You know the price and the time before we start." },
      { title: "We start work", text: "We build it step by step, and you see each part." },
    ],
    cta: "Write on Telegram",
  },
  contact: {
    metaTitle: "Contact | Nexura",
    metaDescription: "Answer four simple questions. We reply within one business day with a price range and a timeline.",
    title: "Tell us about your project",
    sub: "Four simple questions. It takes one minute. Then we write back with a price range and a timeline.",
    response: "We reply within one business day (UTC+5).",
    or: "Or reach us directly:",
    telegram: "Message on Telegram",
    phone: "Call",
    form: {
      steps: {
        service: "What do you need?",
        budget: "Rough budget",
        timeline: "When do you need it?",
        contact: "How can we reach you?",
      },
      unsure: "Not sure yet, need advice",
      budgets: {
        lt500: "Under $500",
        "500-2k": "$500 – 2,000",
        "2-5k": "$2,000 – 5,000",
        "5-15k": "$5,000 – 15,000",
        "15k+": "$15,000+",
        unknown: "Not sure yet",
      },
      timelines: {
        urgent: "Urgent (within a month)",
        soon: "In 1–3 months",
        exploring: "Just exploring",
      },
      fields: {
        name: "Your name",
        phone: "Phone",
        telegram: "Telegram username",
        email: "Email",
        company: "Company",
        message: "A few words about the project",
      },
      optional: "optional",
      contactHint: "",
      consent: "You can use my details to contact me.",
      back: "Back",
      submit: "Send",
      sending: "Sending…",
      errors: {
        name: "Please enter your name",
        contact: "Please enter your email",
        phone: "Please check the phone number",
        telegram: "Invalid username: @username",
        email: "Please check your email",
        consent: "Please tick the box to continue",
        server: "Couldn’t send. Please try again or message us on Telegram.",
      },
      success: {
        title: "Thank you! We got your request.",
        text: "What happens next: we reply within one business day with a price range and a time for a short call. Keep an eye on your email.",
        telegram: "Need it faster? Message us on Telegram",
      },
    },
  },
  footer: {
    tagline: "Software for real businesses. Have a question? Message us on Telegram.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    hours: "Daily 09:00–20:00 (UTC+5)",
    privacy: "Privacy policy",
    location: "Uzbekistan",
  },
  privacy: {
    metaTitle: "Privacy Policy | Nexura",
    metaDescription: "What data we collect on this site, why, and where we keep it.",
    title: "Privacy policy",
    updated: "Last updated: October 26, 2026",
    intro: "This page says what data we collect, why we need it and where we keep it.",
    sections: [
      {
        title: "What we collect",
        body: ["If you fill in the form:"],
        list: [
          "your name, phone, Telegram or email;",
          "your company name and a few words about your project (if you add them);",
          "the service, budget and timeline you picked.",
        ],
        after: "One more thing: which link or ad brought you here, and the day you first came. This stays in your browser. We only get it together with your request.",
      },
      {
        title: "Why we use it",
        body: [
          "Only to contact you, talk about your project and give you a price. We don’t send ads. We don’t sell your data or give it to anyone.",
        ],
      },
      {
        title: "Where it is stored",
        body: [
          "A bot sends your request to our team’s private Telegram group. The website does not keep it. The service that runs the site (Vercel) may keep your IP address and browser type for a short time.",
        ],
      },
      {
        title: "How long we keep it",
        body: ["While we talk about your project and up to 12 months after. Want it deleted? Message us on Telegram."],
      },
      {
        title: "Cookies and browser storage",
        body: [
          "We use Google Analytics to make the site better. It sees which pages were opened, which buttons were clicked and where visitors came from. Cookies are turned on only if you click “Accept”. If you decline, Google only gets total numbers. Your name and phone never go to Google. Your browser also keeps which link brought you here and your cookie choice. We use no ad tools.",
        ],
      },
      {
        title: "Your rights",
        body: ["You can ask us to show, fix or delete your data. Message us on Telegram or call."],
      },
    ],
    contactTitle: "Contact",
  },
  cookie: {
    text: "We use cookies to make this site better. We don’t collect your name or phone. Is that OK?",
    link: "Learn more",
    ok: "Accept",
    decline: "Decline",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    more: "Still have a question?",
    ask: "Ask us on Telegram",
    items: [
      {
        q: "How much does custom software development cost?",
        a: "It depends on what you need. Book a free 20-minute call. After it, we send you a price range and a timeline in writing.",
      },
      {
        q: "How long does a project take?",
        a: "A simple bot takes 1–2 weeks. A website takes 2–4 weeks. Big projects come in parts. You see the first working part in a few weeks.",
      },
      {
        q: "Can you integrate with the software we already use?",
        a: "Yes, this is our main work. First we look at your software. Then we tell you how to connect it. Tell us what you use on the call.",
      },
      {
        q: "Can you add AI to our system?",
        a: "Yes, when it helps. For example, a bot answers customers from your catalog. Or the system reads documents and sorts messages by itself. AI is part of your system, not a separate product.",
      },
      {
        q: "Do you support the product after launch?",
        a: "Yes. If something breaks, we fix it. If you need something new, we add it. We make sure the system keeps running.",
      },
      {
        q: "Who owns the code and data?",
        a: "You do. When you pay in full, we give you the code, the data and all passwords.",
      },
      {
        q: "We’re not in Uzbekistan. How do we work together?",
        a: "We work online, in English, Russian or Uzbek. We talk on calls and video. You test every part yourself. Wherever you are, book a call to start.",
      },
      {
        q: "How does payment work?",
        a: "In parts. You pay for the first part before we start. Then you pay for each part when it is done. You never pay for everything at once.",
      },
    ],
  },
  about: {
    metaTitle: "About: a senior software team from Uzbekistan | Nexura",
    metaDescription: "We are 5 developers. 3 of us have 5+ years of experience. We have built 20+ projects. Book a call to talk about yours.",
    eyebrow: "About",
    title: "Small team. Senior experience.",
    sub: "We are 5 developers. Three of us have done this for 5+ years. You talk to the people who write the code, not to a manager.",
    facts: [
      { n: "5", label: "developers" },
      { n: "3", label: "senior developers, 5+ years each" },
      { n: "20+", label: "projects delivered" },
      { n: "10+", label: "stores run on EasySale" },
    ],
    teamTitle: "Team and stack",
    teamSub: "Each job is done by someone who has done it for years.",
    team: [
      { area: "Backend & systems", tools: "Python, Java", note: "The inside of the system, connecting software" },
      { area: "Frontend", tools: "Next.js, React, Vue", note: "Websites, control panels, online stores" },
      { area: "Mobile", tools: "React Native", note: "iOS and Android apps" },
      { area: "Desktop", tools: "Electron", note: "Windows and macOS apps" },
    ],
    principlesTitle: "How we work",
    principles: [
      { title: "Talk to the developer", text: "You talk to the person who writes the code. No managers in between." },
      { title: "Price and timeline upfront", text: "Before we start, we write down the price and the timeline." },
      { title: "Step by step", text: "You test each part. Then we move to the next one." },
      { title: "You own the code and data", text: "When you pay in full, the code and all passwords are yours." },
      { title: "Help after launch", text: "If something breaks, we fix it. If you need something new, we add it." },
    ],
    productEyebrow: "Our own product",
    productText: "EasySale is a till and stock system for shops. Sales, stock and branches are in one place. It runs in 10+ stores today. See it at easysale.uz.",
    ctaTitle: "Let’s talk about your project",
    ctaText: "Answer four simple questions. We write back within one business day with a price range and a timeline.",
  },
  notFound: {
    title: "This page got lost like an order in a paper notebook.",
    text: "That’s why we build systems. Go to the homepage and pick what you need.",
    cta: "Go to homepage",
  },
  servicePages: {
    "common": {
      "eyebrow": "Services",
      "forWho": "Who it’s for",
      "includes": "What’s included",
      "timeline": "Timeline",
      "cases": "From our work",
      "priceTitle": "Pricing",
      "priceText": "Book a free 20-minute call. After it, we send you a price range and a timeline in writing.",
      "priceLink": "",
      "processTitle": "How we work",
      "steps": [
        {
          "title": "Free call",
          "text": "We ask how you work today and what you need."
        },
        {
          "title": "Proposal",
          "text": "We send the price and the timeline in writing."
        },
        {
          "title": "Build",
          "text": "We build in steps. You test each part."
        },
        {
          "title": "Launch",
          "text": "We launch, teach your team and keep helping."
        }
      ],
      "faqTitle": "FAQ",
      "ctaTitle": "Need something like this?",
      "ctaText": "Answer four simple questions. We write back within one business day with a price range and a timeline."
    },
    "telegramBot": {
      "h1": "Telegram bot development",
      "titleTemplate": "Telegram Bot Development | Nexura",
      "metaDescription": "Telegram bots for business: orders, bookings, catalogs and payments. Ready in 1–2 weeks. Book a free call.",
      "sub": "Stop losing orders and questions in Telegram groups. A bot takes them, answers and writes everything to a table.",
      "telegramText": "Hi! I’m interested in a Telegram bot for my business. Could we discuss scope and timeline?",
      "examples": [
        {
          "title": "Workshops and service businesses",
          "text": "Takes orders, keeps a queue, messages the customer when the job is done."
        },
        {
          "title": "Shops and restaurants",
          "text": "Catalog or menu, orders and address."
        },
        {
          "title": "Salons and clinics",
          "text": "Books, reminds and cancels."
        }
      ],
      "includes": [
        "Takes orders and bookings",
        "Catalog or menu",
        "Messages to you and your staff",
        "Writes everything to a table",
        "Launch"
      ],
      "timeline": "1–2 weeks",
      "cases": [
        "ustaxona",
        "goodwellBot"
      ],
      "faq": [
        {
          "q": "How much does a Telegram bot cost?",
          "a": "It depends on what it does. Payments, stock or a control panel add to the price. Book a free 20-minute call to get a price."
        },
        {
          "q": "How long does it take?",
          "a": "A simple bot takes 1–2 weeks. A big bot comes in parts."
        },
        {
          "q": "Can the bot take payments?",
          "a": "Yes. In Uzbekistan it works with Click and Payme."
        },
        {
          "q": "Can the bot answer customers by itself?",
          "a": "Yes. It answers from your catalog. Hard questions go to your staff."
        }
      ]
    },
    "website": {
      "h1": "Web development",
      "titleTemplate": "Web Development Company in Uzbekistan | Nexura",
      "metaDescription": "Business websites that load fast on phones, collect requests and show up on Google. Book a free call.",
      "sub": "A site that loads fast on phones. It says what you do in plain words and sends requests to your Telegram or email.",
      "telegramText": "Hi! We need a website for our company. Could we discuss scope and timeline?",
      "examples": [
        {
          "title": "Service companies",
          "text": "A site with services, prices and a contact form."
        },
        {
          "title": "Manufacturers and distributors",
          "text": "Products and info for dealers."
        },
        {
          "title": "Product launches and campaigns",
          "text": "One page for your ads."
        }
      ],
      "includes": [
        "One page or many pages",
        "Looks good on phones and computers",
        "A form that sends you each request right away",
        "Set up so Google can find you",
        "Domain and hosting setup"
      ],
      "timeline": "2–4 weeks",
      "note": "A one-page site costs less. The price depends on the number of pages.",
      "cases": [
        "midea",
        "techvision"
      ],
      "faq": [
        {
          "q": "How much does a website cost?",
          "a": "It depends mostly on the number of pages. One page costs less. Book a free call to get a price."
        },
        {
          "q": "How long does it take?",
          "a": "Usually 2–4 weeks. One page is faster."
        },
        {
          "q": "Will the site be found on Google?",
          "a": "Yes. We set up every page for Google and connect the site to Google."
        },
        {
          "q": "Can I edit the site myself?",
          "a": "Yes. If you need it, we add a panel where you change text, pictures and prices."
        }
      ]
    },
    "ecommerce": {
      "h1": "E-commerce development",
      "titleTemplate": "E-commerce Development | Nexura",
      "metaDescription": "Online stores with catalog, cart, payment and delivery, connected to your stock system. Book a free call.",
      "sub": "Your own store instead of Instagram DMs. Catalog, cart, payment and delivery. Every order comes to your Telegram.",
      "telegramText": "Hi! I’m planning an online store. Could we discuss it?",
      "examples": [
        {
          "title": "Shops selling on Instagram",
          "text": "Orders from DMs now in one store."
        },
        {
          "title": "Brands and distributors",
          "text": "The brand’s own online store."
        },
        {
          "title": "Retail chains with branches",
          "text": "The site shows what is in stock."
        }
      ],
      "includes": [
        "Catalog, search and filters",
        "Cart and order",
        "Online payment and delivery",
        "Control panel: products, orders, customers",
        "Every order comes to Telegram"
      ],
      "timeline": "In stages",
      "cases": [
        "midea",
        "techvision"
      ],
      "faq": [
        {
          "q": "How much does an online store cost?",
          "a": "It depends on how many products you have, payment, delivery and stock. Book a free call to get a price."
        },
        {
          "q": "Which payment methods can you connect?",
          "a": "In Uzbekistan: Click, Payme and cash on delivery. For other countries, we pick one together on the call."
        },
        {
          "q": "Can the store connect to our stock system?",
          "a": "Yes. Stock and prices update from your system by themselves. Orders go back into it by themselves."
        },
        {
          "q": "Can I add products myself?",
          "a": "Yes, in the control panel. We can also move your products from Excel. We agree on it on the call."
        }
      ]
    },
    "apps": {
      "h1": "Mobile & desktop app development",
      "titleTemplate": "Mobile App Development in Uzbekistan | Nexura",
      "metaDescription": "Apps for iOS, Android, Windows and macOS, for your staff or customers. Book a free call.",
      "sub": "Your own app for staff or customers. It runs on phones and computers and uses the same data as your website and system.",
      "telegramText": "Hi! We need a mobile/desktop app for our business. Could we discuss scope and timeline?",
      "examples": [
        {
          "title": "For your staff",
          "text": "For sellers, couriers or warehouse staff: orders, scanning, reports."
        },
        {
          "title": "For your customers",
          "text": "Orders, points and messages."
        },
        {
          "title": "Desktop software",
          "text": "Till, warehouse or office apps for computers."
        }
      ],
      "includes": [
        "For iPhone and Android",
        "or for Windows and macOS computers",
        "The same data as your system",
        "Messages on the phone",
        "App Store and Google Play publishing"
      ],
      "timeline": "In stages",
      "cases": [
        "goodwellApp"
      ],
      "faq": [
        {
          "q": "How much does a mobile app cost?",
          "a": "It depends on what it does. We build one app for both iPhone and Android, so it costs less than two. Book a free call to get a price."
        },
        {
          "q": "Do you publish to the App Store and Google Play?",
          "a": "Yes, we do all of it. If you want, the app comes out under your own account."
        },
        {
          "q": "Which systems does the desktop app run on?",
          "a": "Windows and macOS. One app runs on both."
        },
        {
          "q": "Will the app work with our existing system?",
          "a": "Yes. The app, the website and the system all have the same data."
        }
      ]
    },
    "businessSystem": {
      "h1": "Custom business systems & integrations",
      "titleTemplate": "Custom ERP Development & Systems Integration | Nexura",
      "metaDescription": "Custom systems for sales, stock and branches, connected to the software you already use. Book a free call.",
      "sub": "Sales, stock and branches in one system. We connect it to the software you already use. The system does the boring work for you.",
      "telegramText": "Hi! We’d like to discuss a custom business system (warehouse/branches/sales).",
      "examples": [
        {
          "title": "Retail chains with branches",
          "text": "Sales and stock for every branch, right away."
        },
        {
          "title": "Manufacturing and workshops",
          "text": "Orders, materials and finished goods."
        },
        {
          "title": "Distribution and wholesale",
          "text": "Customers, debts, stock and delivery."
        }
      ],
      "includes": [
        "Sales, stock and branches",
        "Who can see and do what",
        "Reports",
        "Connecting to your accounting software",
        "If needed: reading documents and sorting messages"
      ],
      "timeline": "In stages",
      "cases": [
        "goodwell",
        "easysale"
      ],
      "faq": [
        {
          "q": "How much does a custom business system cost?",
          "a": "It depends on how many branches you have and what you need. We start with the most important part. Book a free call to get a price."
        },
        {
          "q": "Why not buy off-the-shelf software?",
          "a": "If ready-made software fits you, we will tell you. Your own system makes sense when you work in your own way, or several programs must work together."
        },
        {
          "q": "Can you integrate with the software we already use?",
          "a": "Yes. First we look at your software. Then we tell you how to connect it."
        },
        {
          "q": "Can we roll it out in stages?",
          "a": "Yes, that’s how we do it. One branch or one task first, then the rest."
        }
      ]
    }
  },
  cases: {
    "ustaxona": {
      "name": "Ustaxona",
      "type": "Our own product: web app and Telegram bot",
      "text": "An app for repair shops. Orders, customers and debts in one place. The customer sees how the repair is going in Telegram.",
      "url": "https://ustaxona.uz"
    },
    "goodwellBot": {
      "name": "Goodwell Catalog",
      "type": "Telegram bot",
      "text": "Goodwell’s product catalog inside Telegram.",
      "url": "https://t.me/goodwellcatalog_bot"
    },
    "midea": {
      "name": "Midea Kitchen",
      "type": "E-commerce",
      "text": "The online store for Midea kitchen appliances in Uzbekistan.",
      "url": "https://midea-kitchen.uz"
    },
    "techvision": {
      "name": "TechVision",
      "type": "E-commerce",
      "text": "An online store for a computer shop. Laptops, PCs, printers and cameras. It has a cart and a repair section.",
      "url": "https://tech-vision.uz"
    },
    "goodwell": {
      "name": "Goodwell",
      "type": "Business system",
      "text": "A custom system for a store chain. We built it and still look after it."
    },
    "goodwellApp": {
      "name": "Goodwell",
      "type": "Mobile app",
      "text": "An app we built for Goodwell and still look after."
    },
    "easysale": {
      "name": "EasySale",
      "type": "Our own product",
      "text": "A till and stock system for shops. It runs in 10+ stores.",
      "url": "https://easysale.uz"
    }
  },
  projects: {
    metaTitle: "Our Work: Goodwell, Midea Kitchen, EasySale | Nexura",
    metaDescription: "Our work: Goodwell, the Midea Kitchen online store, EasySale, Ustaxona and Telegram bots. Need something like it? Book a call.",
    eyebrow: "Work",
    title: "What we’ve built",
    sub: "From 20+ projects, these are the ones clients let us show. The rest are secret.",
    featuredEyebrow: "Flagship project",
    featuredTitle: "Goodwell shop network",
    featuredText: "We built several projects for Goodwell and still look after them. Ask Goodwell about us.",
    webTitle: "E-commerce",
    easysale: {
      eyebrow: "Our own product",
      about: "A till and stock system for shops. When you sell an item, it leaves the stock by itself. The daily report makes itself.",
      problem: "Small shops write sales in a notebook. Nobody knows what is left in stock. You see an item ran out too late. Who owes what stays in the notebook.",
      features: [
        { title: "Till", text: "Sell in a few taps. The printer prints the receipt. Cash and card are counted apart." },
        { title: "Stock", text: "Stock goes down with every sale. A list shows what to buy next." },
        { title: "Branches", text: "Several shops in one account. Move goods between them." },
        { title: "Staff", text: "See what each seller sold. On Pro, see who changed what and when." },
        { title: "Reports", text: "Sales, stock and customers by day, week and month." },
        { title: "Debts and cashback", text: "Customer and supplier debts. On Pro, 2% cashback for regular customers." },
      ],
      platforms: "Opens in the browser on a computer or phone. You can add it to your phone like an app. Works with barcode scanners and 80 mm receipt printers.",
      shotAlt: "EasySale website: the sales dashboard on a computer and a phone",
    },
    ustaxona: {
      eyebrow: "Our own product",
      about: "For any repair shop: phones, laptops, cars, washing machines, air conditioners and more.",
      problem: "Most repair shops in Uzbekistan still use a notebook and a phone. Orders get lost. Nobody remembers who owes money. Customers call again and again: “Is it ready yet?”",
      features: [
        { title: "Orders with clear steps", text: "Accepted → in progress → ready → handed over. Every change is saved." },
        { title: "Telegram notifications", text: "The customer sends their number to the bot once. Then they get a message on every change." },
        { title: "Customers and balance", text: "Orders, payments and debt on one page. People who owe money are in their own list. The app does the math, not you." },
        { title: "Work and parts", text: "The total adds up from work and parts by itself. The catalog has 14 categories, ~930 brands, ~5400 models and ~5100 part types." },
        { title: "Reports", text: "Orders, money and top parts per day, week or month. Late orders and debts are easy to see." },
        { title: "Teams and reviews", text: "Masters join with a link. The app saves who took and who handed over each order. Customers rate the service 1 to 5 in Telegram." },
      ],
      platforms: "Works on a computer and a phone. Customers get updates in Telegram. In Uzbek and Russian.",
      stackTitle: "Stack",
      appLabel: "Web app",
      botLabel: "Telegram bot",
      shotAlt: "Ustaxona: the website for workshop owners and, on a phone, an order with the message the customer gets",
    },
  },
  thanks: {
    metaTitle: "Thank you | Nexura",
    meanwhile: "While you wait, look at our work:",
  },
  mobileBar: { telegram: "Telegram", call: "Call" },
};
