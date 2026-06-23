/**
 * KOVR - Premium Fitness Apparel
 * Core Application Engine & Client-Side Router
 */

// ==========================================
// 1. PRODUCT CATALOG DATA
// ==========================================
const PRODUCTS = [
  {
    id: "kovr-apex-compression-tee",
    name: "KOVR Apex Compression Tee",
    price: 55.00,
    rating: 4.9,
    reviewsCount: 124,
    badge: "BESTSELLER",
    gender: "men",
    collections: ["compression", "best-sellers", "men"],
    colors: [
      { name: "Stealth Black", hex: "#000000" },
      { name: "Carbon Gray", hex: "#2b2b2b" },
      { name: "Slate Navy", hex: "#1e293b" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Engineered for maximum muscle support and recovery. The Apex Compression Tee features our proprietary warp-knit compression fabric, offering targeted muscle reinforcement, strategic mesh ventilation panels, and ultra-flat flatlock seams for zero friction during high-intensity training.",
    benefits: [
      "Graduated compression improves circulation and reduces muscle vibration",
      "Strategic zonal ventilation keeps you cool where you sweat most",
      "4-way stretch construction moves better in every direction",
      "Flatlock seams prevent chafing and irritation"
    ],
    fabric: "78% Recycled Nylon, 22% Elastane. 220 GSM heavyweight compression fabric with anti-microbial and sweat-wicking treatment.",
    reviews: [
      { author: "Marcus V.", rating: 5, date: "2026-05-12", title: "Unbelievable support", content: "Best compression shirt I've ever owned. The fabric feels premium and hold everything in place without restricting motion. Will buy more." },
      { author: "David K.", rating: 5, date: "2026-05-01", title: "Worth every penny", content: "Amazing fit. Highlights the chest and shoulders while providing solid compression. Wicks sweat exceptionally well." },
      { author: "Alex R.", rating: 4, date: "2026-04-18", title: "Excellent quality", content: "Great shirt, fits tight as expected. Highly recommend sizing up if you don't want it skin tight. Breathes nicely." }
    ]
  },
  {
    id: "kovr-velocity-performance-tee",
    name: "KOVR Velocity Performance Tee",
    price: 48.00,
    rating: 4.8,
    reviewsCount: 86,
    badge: "NEW ARRIVAL",
    gender: "men",
    collections: ["performance-tees", "new-arrivals", "men"],
    colors: [
      { name: "Stealth Black", hex: "#000000" },
      { name: "Arctic White", hex: "#ffffff" },
      { name: "Olive Green", hex: "#3f4e3f" }
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=600&auto=format&fit=crop"
    ],
    description: "The ultimate training tee. Made from our featherweight, ultra-soft Velocity fabric blend, this tee is built to keep you dry and comfortable when the training intensity peaks. Features a modern athletic cut that fits snug across the shoulders and chest while remaining relaxed through the waist.",
    benefits: [
      "Featherweight, sweat-wicking knit fabric",
      "Side split hem for unrestricted mobility",
      "Anti-odor technology prevents the growth of odor-causing microbes",
      "Reflective KOVR logo for visibility during outdoor night training"
    ],
    fabric: "90% Polyester, 10% Spandex. Treated with hydro-phobic coating for rapid drying.",
    reviews: [
      { author: "Jake M.", rating: 5, date: "2026-06-10", title: "Softest workout shirt", content: "Feels incredibly soft and light. Doesn't cling to you when you sweat. Perfect athletic fit." },
      { author: "Sam P.", rating: 4, date: "2026-05-24", title: "Perfect fit", content: "Accents the upper body nicely. Durable through several wash cycles. Fits true to size." }
    ]
  },
  {
    id: "kovr-elite-oversized-tee",
    name: "KOVR Elite Oversized Tee",
    price: 45.00,
    rating: 4.7,
    reviewsCount: 142,
    badge: "TRENDING",
    gender: "unisex",
    collections: ["oversized", "best-sellers", "men", "women"],
    colors: [
      { name: "Stealth Black", hex: "#000000" },
      { name: "Carbon Gray", hex: "#2b2b2b" },
      { name: "Sand", hex: "#d7ccc8" },
      { name: "Off-White", hex: "#f5f5f5" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Merge streetwear luxury with raw gym performance. The Elite Oversized Tee is crafted from structured, ultra-heavyweight organic cotton. Designed with dropped shoulders, a thick ribbed collar, and a modern relaxed drape that keeps its shape all day.",
    benefits: [
      "Heavyweight fabric provides a premium structure and drape",
      "Dropped shoulders and roomy silhouette for maximum comfort",
      "Ribbed crewneck holds its shape over time",
      "High-density minimalist KOVR chest print details"
    ],
    fabric: "100% Organic Heavyweight Cotton (240 GSM). Carbon-brushed for a soft, peach-fuzz finish.",
    reviews: [
      { author: "Jordan T.", rating: 5, date: "2026-06-03", title: "Perfect pump cover", content: "Exactly what I wanted. Heavyweight material, fits oversized perfectly without looking sloppy. Definitely recommend." },
      { author: "Elena S.", rating: 5, date: "2026-05-15", title: "Great unisex fit", content: "Bought an XS and it fits as a beautiful oversized tee for workouts. The quality of the cotton is amazing." }
    ]
  },
  {
    id: "kovr-core-training-shorts",
    name: "KOVR Core Training Shorts",
    price: 42.00,
    rating: 4.8,
    reviewsCount: 210,
    badge: "BESTSELLER",
    gender: "men",
    collections: ["training-essentials", "best-sellers", "men"],
    colors: [
      { name: "Stealth Black", hex: "#000000" },
      { name: "Carbon Gray", hex: "#2b2b2b" },
      { name: "Slate Navy", hex: "#1e293b" }
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Built for every training discipline. The Core Training Shorts offer an optimized 7-inch inseam, utility side-split hem, secure concealed zipper pockets for your phone, and a breathable waistband with internal drawcords.",
    benefits: [
      "7-inch inseam sits perfectly above the knee",
      "Lightweight, 4-way stretch moisture-resistant fabric",
      "Zippered pockets protect your items during high-movement activities",
      "High-ventilation mesh back yoke panel"
    ],
    fabric: "88% Polyester, 12% Spandex. Quick-dry technology.",
    reviews: [
      { author: "Michael B.", rating: 5, date: "2026-05-22", title: "Best workout shorts", content: "Love these. Pocket size is perfect for my phone and they don't bounce around when running. Elastic waistband is comfortable." },
      { author: "Chris D.", rating: 4, date: "2026-05-09", title: "Very durable", content: "I've been wearing these for heavy squats and cross-training. Excellent stretch and solid materials." }
    ]
  },
  {
    id: "kovr-motion-joggers",
    name: "KOVR Motion Joggers",
    price: 65.00,
    rating: 4.9,
    reviewsCount: 95,
    badge: "ESSENTIAL",
    gender: "unisex",
    collections: ["training-essentials", "best-sellers", "men", "women"],
    colors: [
      { name: "Carbon Gray", hex: "#2b2b2b" },
      { name: "Stealth Black", hex: "#000000" },
      { name: "Olive Green", hex: "#3f4e3f" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Designed for transition. Whether warming up in the gym or traveling, the Motion Joggers offer a clean, slim-tapered aesthetic. Engineered from a technical, double-knit fabric that traps warmth while maintaining breathable performance.",
    benefits: [
      "Slim tapered fit with ribbed ankle cuffs",
      "Dual zip pockets and utility back pocket",
      "Comfort elastic waistband with custom flat drawcords",
      "Extremely soft double-knit fabric"
    ],
    fabric: "66% Cotton, 34% Recycled Polyester double-knit technical fleece.",
    reviews: [
      { author: "Tyler W.", rating: 5, date: "2026-06-11", title: "Elite comfort", content: "Extremely comfortable. Perfect taper - tight around the calves but has space in the thighs. Will buy another pair." },
      { author: "Sarah L.", rating: 5, date: "2026-05-30", title: "Amazing quality", content: "Bought these for streetwear and light workouts. The material feels premium, doesn't pill, and holds shape nicely." }
    ]
  },
  {
    id: "kovr-titan-compression-top",
    name: "KOVR Titan Compression Top",
    price: 60.00,
    rating: 4.9,
    reviewsCount: 64,
    badge: "NEW",
    gender: "men",
    collections: ["compression", "new-arrivals", "men"],
    colors: [
      { name: "Stealth Black", hex: "#000000" },
      { name: "Arctic White", hex: "#ffffff" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
    ],
    description: "The ultimate armor for elite performance. The Titan Compression Top provides advanced compression mapping that wraps major muscle groups, reducing soreness and boosting power. Fitted with underarm mesh panels and a silicone waist-grip print.",
    benefits: [
      "Targeted muscle mapping support reduces fatigue and speed recovery",
      "Underarm hyper-mesh panels for optimal cooling",
      "Anti-ride-up silicone interior waistband strip",
      "Flatlock stitching helps prevent skin irritation"
    ],
    fabric: "80% Nylon, 20% Elastane stretch-knit core. Moisture-wicking dynamic fibers.",
    reviews: [
      { author: "Brandon H.", rating: 5, date: "2026-06-15", title: "Locked in feel", content: "The grip band at the bottom is a game changer, doesn't ride up when doing pullups. Compression is perfect." },
      { author: "Kevin T.", rating: 4, date: "2026-05-18", title: "Heavy duty top", content: "Best compression top. Very supportive, keeps the heat in while breathing well. White color is completely opaque." }
    ]
  },
  {
    id: "kovr-essential-hoodie",
    name: "KOVR Essential Hoodie",
    price: 75.00,
    rating: 4.8,
    reviewsCount: 118,
    badge: "BESTSELLER",
    gender: "unisex",
    collections: ["training-essentials", "best-sellers", "men", "women"],
    colors: [
      { name: "Stealth Black", hex: "#000000" },
      { name: "Carbon Gray", hex: "#2b2b2b" },
      { name: "Sand", hex: "#d7ccc8" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Premium comfort crafted for discipline. The Essential Hoodie features a heavy weight fabric drape, double-lined hood (drawcord-free for a clean aesthetic), hidden side-seam pockets, drop shoulder silhouette, and ultra-soft brushed fleece interior.",
    benefits: [
      "Double-lined hood keeps structure and stays warm",
      "Concealed side-seam zip pockets for a clean, minimal look",
      "Brushed fleece interior provides premium warmth and next-to-skin comfort",
      "Thick ribbed cuffs and hem block out cold air"
    ],
    fabric: "80% Cotton, 20% Polyester premium brushed fleece (380 GSM).",
    reviews: [
      { author: "Ryan C.", rating: 5, date: "2026-06-08", title: "Luxurious hoodie", content: "This hoodie is heavy, thick, and looks incredibly clean. Hidden side pockets are amazing. Worth the premium price." },
      { author: "Emma K.", rating: 5, date: "2026-05-27", title: "Comfy and sleek", content: "Absolutely love the fit. Warm but breathable enough for warming up. The fabric feels very luxurious." }
    ]
  },
  {
    id: "kovr-flex-tank",
    name: "KOVR Flex Tank",
    price: 38.00,
    rating: 4.7,
    reviewsCount: 52,
    badge: "NEW",
    gender: "unisex",
    collections: ["performance-tees", "new-arrivals", "men", "women"],
    colors: [
      { name: "Stealth Black", hex: "#000000" },
      { name: "Carbon Gray", hex: "#2b2b2b" },
      { name: "Slate Navy", hex: "#1e293b" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop"
    ],
    description: "Minimalist styling, maximum air-flow. The Flex Tank is designed with deep cut armholes, a narrow racerback cut to emphasize your back structure, and a lightweight, sweat-wicking knit fabric that makes it feel weightless during training.",
    benefits: [
      "Deep cut armholes for complete mobility",
      "Racerback cut highlights upper back muscles",
      "Featherweight, fast drying fabric",
      "Side splits for increased range of motion"
    ],
    fabric: "92% Polyester, 8% Elastane light-knit mesh-texture fabric.",
    reviews: [
      { author: "Gavin T.", rating: 5, date: "2026-06-02", title: "Perfect fit", content: "Cut is exactly right. Highlights back without being excessively loose at the bottom. Highly recommend." },
      { author: "Maria F.", rating: 4, date: "2026-05-19", title: "Very light", content: "Featherlight fabric. Perfect for hot summer workouts. Will buy in more colors." }
    ]
  }
];

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
let state = {
  cart: JSON.parse(localStorage.getItem('kovr_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('kovr_wishlist')) || [],
  user: JSON.parse(localStorage.getItem('kovr_user')) || null,
  activePromo: null,
  promoDiscount: 0,
  toastTimeout: null
};

// ==========================================
// 3. ANNOUNCEMENT BAR ROTATION
// ==========================================
const ANNOUNCEMENTS = [
  "FREE SHIPPING ON ORDERS OVER $100",
  "NEW PERFORMANCE COLLECTION AVAILABLE NOW",
  "TRAIN HARD. LOOK SHARP. KOVR"
];
let activeAnnouncementIndex = 0;

function rotateAnnouncements() {
  const bar = document.getElementById('announcement-bar');
  if (!bar) return;
  
  setInterval(() => {
    activeAnnouncementIndex = (activeAnnouncementIndex + 1) % ANNOUNCEMENTS.length;
    bar.innerHTML = `<div class="announcement-slide active">${ANNOUNCEMENTS[activeAnnouncementIndex]}</div>`;
  }, 4000);
}

// ==========================================
// 4. CLIENT-SIDE ROUTER
// ==========================================
const routes = {
  '/': renderHome,
  '/collections/:name': renderCollection,
  '/product/:id': renderProductDetail,
  '/about': renderAbout,
  '/faq': renderFAQ,
  '/contact': renderContact,
  '/policies/:name': renderPolicy
};

function router() {
  const hash = window.location.hash || '#/';
  const mainContent = document.getElementById('app-content');
  mainContent.innerHTML = `<div class="page-loader"><div class="spinner"></div></div>`;
  
  // Close any open navigation drawers/menus on navigation
  closeAllDrawers();
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  // Route matching
  let matchedRoute = null;
  let params = {};
  
  for (const path in routes) {
    const routeRegex = path2Regexp(path);
    const match = hash.match(routeRegex);
    if (match) {
      matchedRoute = routes[path];
      params = getRouteParams(path, match);
      break;
    }
  }
  
  if (matchedRoute) {
    // Emulate small delay for ultra-smooth luxury page transition animations
    setTimeout(() => {
      matchedRoute(params);
      updateHeaderAppearance();
    }, 250);
  } else {
    // 404 fallback
    setTimeout(() => {
      mainContent.innerHTML = `
        <div class="container section text-center" style="padding: 150px 20px;">
          <h2 style="font-size: 32px; margin-bottom: 20px;">PAGE NOT FOUND</h2>
          <p style="color: var(--text-secondary); margin-bottom: 40px;">The resource you are looking for has been moved or doesn't exist.</p>
          <a href="#/" class="btn btn-black">BACK TO HOMEPAGE</a>
        </div>
      `;
    }, 250);
  }
}

// Helper to compile regex paths
function path2Regexp(path) {
  const parts = path.replace(/#/g, '').split('/');
  const regexParts = parts.map(part => {
    if (part.startsWith(':')) {
      return '([^/]+)';
    }
    return part;
  });
  return new RegExp('^#' + regexParts.join('/') + '$');
}

// Helper to extract param values
function getRouteParams(path, match) {
  const parts = path.replace(/#/g, '').split('/');
  const params = {};
  let paramIndex = 1;
  parts.forEach(part => {
    if (part.startsWith(':')) {
      const name = part.substring(1);
      params[name] = match[paramIndex++];
    }
  });
  return params;
}

// Header styling based on page scroll / context
function updateHeaderAppearance() {
  const header = document.getElementById('site-header');
  const hash = window.location.hash || '#/';
  
  if (hash === '#/' || hash === '#/about') {
    // Transparent style for hero landing pages
    header.classList.remove('scrolled');
    // If scrolled past, force dark background
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    }
  } else {
    // solid dark background for product detail / collection list pages
    header.classList.add('scrolled');
  }
}

// ==========================================
// 5. VIEW RENDERERS
// ==========================================

// --- HOME VIEW ---
function renderHome() {
  const mainContent = document.getElementById('app-content');
  
  // Pre-filter best sellers
  const bestSellers = PRODUCTS.filter(p => p.collections.includes('best-sellers'));
  
  let carouselHtml = '';
  bestSellers.forEach(product => {
    carouselHtml += renderProductCardHTML(product);
  });
  
  mainContent.innerHTML = `
    <!-- HERO SECTION -->
    <section class="hero-section">
      <div class="hero-bg-media">
        <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1800&auto=format&fit=crop" alt="KOVR Premium Performance Fitness Apparel Hero">
      </div>
      <div class="hero-overlay-dark"></div>
      <div class="hero-content">
        <div class="container">
          <span class="hero-subheading">ESTABLISHED IN DISCIPLINE</span>
          <h1 class="hero-heading">ENGINEERED FOR PERFORMANCE</h1>
          <p class="hero-description">Premium athletic apparel built for training, movement, and everyday confidence.</p>
          <div class="hero-ctas">
            <a href="#/collections/men" class="btn btn-black">SHOP MEN</a>
            <a href="#/collections/women" class="btn btn-white">SHOP WOMEN</a>
            <a href="#/collections/new-arrivals" class="btn btn-outline">NEW ARRIVALS</a>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURED COLLECTIONS -->
    <section class="section container">
      <div class="section-header">
        <h2>FEATURED COLLECTIONS</h2>
        <p>Premium fabric lines crafted to meet the exact specifications of elite training.</p>
      </div>
      <div class="collections-grid">
        <div class="collection-card">
          <img src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800&auto=format&fit=crop" alt="KOVR Compression Collection">
          <div class="collection-card-overlay">
            <h3>COMPRESSION</h3>
            <p>Second-skin muscle support and active recovery fibers.</p>
            <a href="#/collections/compression" class="btn btn-white btn-sm">SHOP COMPRESSION</a>
          </div>
        </div>
        <div class="collection-card">
          <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" alt="KOVR Oversized Series">
          <div class="collection-card-overlay">
            <h3>OVERSIZED</h3>
            <p>Heavyweight cotton meets modern streetwear drop-shoulder styling.</p>
            <a href="#/collections/oversized" class="btn btn-white btn-sm">SHOP OVERSIZED</a>
          </div>
        </div>
        <div class="collection-card">
          <img src="https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=800&auto=format&fit=crop" alt="KOVR Training Essentials">
          <div class="collection-card-overlay">
            <h3>TRAINING ESSENTIALS</h3>
            <p>Versatile shorts, joggers, and hoodies engineered to perform anywhere.</p>
            <a href="#/collections/training-essentials" class="btn btn-white btn-sm">SHOP ESSENTIALS</a>
          </div>
        </div>
      </div>
    </section>

    <!-- BEST SELLERS CAROUSEL -->
    <section class="section" style="background-color: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container">
        <div class="section-header">
          <h2>BEST SELLERS</h2>
          <p>Our most-requested premium gear, proven to deliver elite support.</p>
        </div>
        <div class="product-carousel-wrapper">
          <div class="product-carousel" id="featured-carousel">
            ${carouselHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- WHY KOVR (FEATURES GRID) -->
    <section class="section container">
      <div class="section-header">
        <h2>WHY KOVR</h2>
        <p>We dismantle trade-offs between minimalist streetwear luxury and top-tier fitness wear.</p>
      </div>
      <div class="features-grid">
        <div class="feature-box">
          <div class="feature-icon-wrapper">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <h3>Performance First</h3>
          <p>Durable 4-way stretch polymers designed to retain shape, support muscles, and maximize energy output.</p>
        </div>
        <div class="feature-box">
          <div class="feature-icon-wrapper">
            <i class="fa-solid fa-droplet-slash"></i>
          </div>
          <h3>Built To Move</h3>
          <p>Advanced breathable sweat-wicking weaves keep you dry and comfortable during max efforts.</p>
        </div>
        <div class="feature-box">
          <div class="feature-icon-wrapper">
            <i class="fa-solid fa-bolt"></i>
          </div>
          <h3>Designed For Confidence</h3>
          <p>Minimalist aesthetic contours your physique, providing a secure fit that commands respect.</p>
        </div>
        <div class="feature-box">
          <div class="feature-icon-wrapper">
            <i class="fa-solid fa-repeat"></i>
          </div>
          <h3>Made To Last</h3>
          <p>Heavy duty reinforced flatlock stitching guarantees durability through countless hard training sessions.</p>
        </div>
      </div>
    </section>

    <!-- ATHLETE LIFESTYLE GRID -->
    <section class="lifestyle-section">
      <div class="lifestyle-grid">
        <div class="lifestyle-img">
          <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop" alt="KOVR Athlete in Gym">
        </div>
        <div class="lifestyle-content">
          <span class="lifestyle-tag">KOVR ATHLETE ALLIANCE</span>
          <h2>THE DISCIPLINE TO ENDURE</h2>
          <p>KOVR is built for those who understand that success isn't given; it is earned in empty gyms, cold mornings, and final reps. We build gear that matches that relentless work ethic. No compromises. No excuses.</p>
          <div>
            <a href="#/about" class="btn btn-black">READ OUR STORY</a>
          </div>
        </div>
      </div>
    </section>

    <!-- CUSTOMER REVIEWS SECTION -->
    <section class="section container">
      <div class="section-header">
        <h2>TRUSTED BY ATHLETES</h2>
        <p>See what performance-focused individuals say about the KOVR standard.</p>
      </div>
      <div class="reviews-grid">
        <div class="review-card">
          <div class="review-stars">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <p class="review-quote">"The Apex Compression Tee is by far the best I've worn. The hem grip stops it riding up during lifts, and muscle support is noticeable."</p>
          <div class="review-author">
            <div class="author-avatar">MV</div>
            <div class="author-info">
              <h4>Marcus V.</h4>
              <span>Competitive Powerlifter</span>
            </div>
          </div>
        </div>
        <div class="review-card">
          <div class="review-stars">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <p class="review-quote">"Elite Oversized tees are fantastic pump covers. Heavy, thick structured cotton that holds up wash after wash. A clean aesthetic."</p>
          <div class="review-author">
            <div class="author-avatar">JT</div>
            <div class="author-info">
              <h4>Jordan T.</h4>
              <span>Bodybuilder</span>
            </div>
          </div>
        </div>
        <div class="review-card">
          <div class="review-stars">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <p class="review-quote">"The Motion Joggers transition perfectly from running to running errands. They look sleek, fit tapered, and keep their shape."</p>
          <div class="review-author">
            <div class="author-avatar">SL</div>
            <div class="author-info">
              <h4>Sarah L.</h4>
              <span>Hyrox Athlete</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- INSTAGRAM GALLERY -->
    <section class="section" style="border-top: 1px solid var(--border-color); padding: 60px 0;">
      <div class="container">
        <div class="section-header" style="margin-bottom: 40px;">
          <h2>#KOVRPERFORMANCE</h2>
          <p>Tag @kovr.apparel on your training photos to be featured.</p>
        </div>
        <div class="instagram-grid">
          <div class="instagram-item">
            <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop" alt="KOVR Instagram post">
            <div class="instagram-overlay"><i class="fa-brands fa-instagram"></i></div>
          </div>
          <div class="instagram-item">
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop" alt="KOVR Instagram post">
            <div class="instagram-overlay"><i class="fa-brands fa-instagram"></i></div>
          </div>
          <div class="instagram-item">
            <img src="https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=400&auto=format&fit=crop" alt="KOVR Instagram post">
            <div class="instagram-overlay"><i class="fa-brands fa-instagram"></i></div>
          </div>
          <div class="instagram-item">
            <img src="https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=400&auto=format&fit=crop" alt="KOVR Instagram post">
            <div class="instagram-overlay"><i class="fa-brands fa-instagram"></i></div>
          </div>
          <div class="instagram-item">
            <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=400&auto=format&fit=crop" alt="KOVR Instagram post">
            <div class="instagram-overlay"><i class="fa-brands fa-instagram"></i></div>
          </div>
          <div class="instagram-item">
            <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400&auto=format&fit=crop" alt="KOVR Instagram post">
            <div class="instagram-overlay"><i class="fa-brands fa-instagram"></i></div>
          </div>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER SIGNUP -->
    <section class="section newsletter-section">
      <div class="container newsletter-box">
        <h2>JOIN THE MOVEMENT</h2>
        <p>Subscribe to our elite circle. Get early notifications for exclusive limited collection releases, training guides, and members-only events.</p>
        <form class="newsletter-form-inline" id="home-newsletter-form">
          <input type="email" placeholder="ENTER YOUR EMAIL" required aria-label="Newsletter input for email">
          <button type="submit" class="btn btn-black">SUBSCRIBE</button>
        </form>
      </div>
    </section>
  `;
  
  // Wire up home page event handlers
  setupHomeHandlers();
}

function setupHomeHandlers() {
  const form = document.getElementById('home-newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input').value;
      showToast(`SUBSCRIBED: Welcome to the KOVR team!`);
      form.reset();
    });
  }
  
  // Enable touch scrolling for product carousel
  const carousel = document.getElementById('featured-carousel');
  if (carousel) {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    carousel.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - carousel.offsetLeft;
      scrollLeft = carousel.scrollLeft;
    });
    carousel.addEventListener('mouseleave', () => {
      isDown = false;
    });
    carousel.addEventListener('mouseup', () => {
      isDown = false;
    });
    carousel.addEventListener('mousemove', (e) => {
      if(!isDown) return;
      e.preventDefault();
      const x = e.pageX - carousel.offsetLeft;
      const walk = (x - startX) * 2;
      carousel.scrollLeft = scrollLeft - walk;
    });
  }
}

// --- COLLECTION VIEW ---
function renderCollection(params) {
  const mainContent = document.getElementById('app-content');
  const collectionName = params.name.toLowerCase();
  
  // Get pretty name
  let prettyTitle = collectionName.split('-').map(word => word.toUpperCase()).join(' ');
  let headerDesc = `Shop the latest high-performance releases from KOVR.`;
  let bannerImg = "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop";
  
  if (collectionName === "men") {
    prettyTitle = "MEN'S PERFORMANCE";
    headerDesc = "Engineered support, anatomical fits, and modern gym styles for men.";
    bannerImg = "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1200&auto=format&fit=crop";
  } else if (collectionName === "women") {
    prettyTitle = "WOMEN'S PERFORMANCE";
    headerDesc = "Physique-accentuating training fits, premium tanks, and oversized shapes for women.";
    bannerImg = "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop";
  } else if (collectionName === "compression") {
    prettyTitle = "APEX COMPRESSION";
    headerDesc = "Premium compression apparel mapped for muscle support and training endurance.";
    bannerImg = "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop";
  } else if (collectionName === "oversized") {
    prettyTitle = "OVERSIZED SERIES";
    headerDesc = "Heavyweight organic cotton blended with clean streetwear fits.";
    bannerImg = "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop";
  } else if (collectionName === "new-arrivals") {
    prettyTitle = "NEW ARRIVALS";
    headerDesc = "Discover our newest luxury training silhouettes and colorways.";
  } else if (collectionName === "best-sellers") {
    prettyTitle = "BEST SELLERS";
    headerDesc = "Highly-rated, core athletic pieces backed by elite customer feedback.";
  } else if (collectionName === "performance-tees") {
    prettyTitle = "PERFORMANCE TEES & TANKS";
    headerDesc = "Featherweight tech knits designed with dynamic ventilation mapping.";
    bannerImg = "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop";
  } else if (collectionName === "training-essentials") {
    prettyTitle = "TRAINING ESSENTIALS";
    headerDesc = "Core gym garments engineered for comfort, durability, and daily performance.";
    bannerImg = "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1200&auto=format&fit=crop";
  } else if (collectionName === "accessories") {
    prettyTitle = "ACCESSORIES";
    headerDesc = "Technical gym bags, support accessories, and headwear.";
  }

  // Filter products
  let filtered = PRODUCTS.filter(p => {
    if (collectionName === 'men') return p.gender === 'men' || p.gender === 'unisex';
    if (collectionName === 'women') return p.gender === 'women' || p.gender === 'unisex';
    return p.collections.includes(collectionName);
  });
  
  let productsHtml = renderProductGridHTML(filtered);
  
  mainContent.innerHTML = `
    <!-- Collection Hero -->
    <div class="collection-hero">
      <div class="collection-hero-bg">
        <img src="${bannerImg}" alt="KOVR ${prettyTitle} Collection">
      </div>
      <div class="collection-hero-content container">
        <h1>${prettyTitle}</h1>
        <p>${headerDesc}</p>
      </div>
    </div>
    
    <div class="container section" style="padding-top: 40px;">
      <!-- Filter Bar -->
      <div class="filter-bar">
        <div class="filter-controls">
          <select class="filter-select" id="sort-select">
            <option value="default">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        <div class="results-count">
          Showing <span id="results-count-num">${filtered.length}</span> Products
        </div>
      </div>
      
      <!-- Product Grid -->
      <div class="product-grid" id="collection-grid">
        ${productsHtml}
      </div>
    </div>
  `;
  
  // Sorting handler
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      let sorted = [...filtered];
      if (val === 'price-low') {
        sorted.sort((a, b) => a.price - b.price);
      } else if (val === 'price-high') {
        sorted.sort((a, b) => b.price - a.price);
      } else if (val === 'rating') {
        sorted.sort((a, b) => b.rating - a.rating);
      }
      document.getElementById('collection-grid').innerHTML = renderProductGridHTML(sorted);
    });
  }
}

// --- PRODUCT DETAIL VIEW ---
function renderProductDetail(params) {
  const mainContent = document.getElementById('app-content');
  const productId = params.id;
  
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    mainContent.innerHTML = `<div class="container section"><h2>Product not found.</h2></div>`;
    return;
  }

  // Pre-fill fields
  let thumbnailsHtml = '';
  product.images.forEach((img, index) => {
    thumbnailsHtml += `
      <div class="thumb-item ${index === 0 ? 'active' : ''}" data-index="${index}">
        <img src="${img}" alt="${product.name} alternate view ${index + 1}">
      </div>
    `;
  });

  let colorsHtml = '';
  product.colors.forEach((c, index) => {
    colorsHtml += `
      <div class="color-option ${index === 0 ? 'active' : ''}" data-color="${c.name}" title="${c.name}">
        <span style="background-color: ${c.hex};"></span>
      </div>
    `;
  });

  let sizesHtml = '';
  product.sizes.forEach((s, index) => {
    sizesHtml += `
      <div class="size-option ${index === 0 ? 'active' : ''}" data-size="${s}">
        ${s}
      </div>
    `;
  });

  let benefitsHtml = '';
  product.benefits.forEach(b => {
    benefitsHtml += `<li>${b}</li>`;
  });

  // Calculate Average Rating Details
  const reviewsCount = product.reviews.length;
  const reviewsAvg = (product.reviews.reduce((acc, r) => acc + r.rating, 0) / reviewsCount).toFixed(1);

  let reviewsListHtml = '';
  product.reviews.forEach(r => {
    let stars = '';
    for(let i=1; i<=5; i++) {
      stars += `<i class="fa-${i <= r.rating ? 'solid' : 'regular'} fa-star"></i>`;
    }
    reviewsListHtml += `
      <div class="detailed-review-card">
        <div class="detailed-review-header">
          <div class="review-meta-info">
            <h4>${r.author}</h4>
            <span>${r.date}</span>
          </div>
          <div class="review-stars" style="margin-bottom: 0;">${stars}</div>
        </div>
        <div class="detailed-review-content">
          <h5>${r.title}</h5>
          <p>${r.content}</p>
        </div>
      </div>
    `;
  });

  // Suggested product (Bundle option)
  const relatedProd = PRODUCTS.find(p => p.id !== product.id && p.gender === product.gender) || PRODUCTS[0];
  const bundleDiscount = 10; // 10% bundle discount
  const combinedPrice = ((product.price + relatedProd.price) * (1 - bundleDiscount / 100)).toFixed(2);

  // Check if item is already in wishlist
  const inWishlist = state.wishlist.some(item => item.id === product.id);

  mainContent.innerHTML = `
    <div class="container product-detail-layout">
      <!-- GALLERY BLOCK -->
      <div class="product-gallery">
        <div class="gallery-thumbs">
          ${thumbnailsHtml}
        </div>
        <div class="gallery-main" id="main-image-container">
          <img src="${product.images[0]}" alt="${product.name}" id="main-product-image">
        </div>
      </div>
      
      <!-- DETAILS PANEL -->
      <div class="product-info-panel">
        <div class="product-badges-row">
          <span class="tag-pill">${product.badge}</span>
        </div>
        <div class="product-title-row">
          <h1>${product.name}</h1>
          <div class="product-card-rating" style="font-size: 13px;">
            <i class="fa-solid fa-star"></i>
            <span>${reviewsAvg} (${reviewsCount} Reviews)</span>
          </div>
        </div>
        <div class="product-price-row">
          $${product.price.toFixed(2)}
        </div>
        <div class="product-description-row">
          ${product.description}
        </div>
        
        <!-- SELECTORS -->
        <!-- Color Selector -->
        <div class="selector-group">
          <div class="selector-label">COLOR: <span id="selected-color-label" style="font-weight: 500; color: var(--text-secondary);">${product.colors[0].name}</span></div>
          <div class="selector-options">
            ${colorsHtml}
          </div>
        </div>
        
        <!-- Size Selector -->
        <div class="selector-group">
          <div class="selector-label">
            SIZE: <span id="selected-size-label" style="font-weight: 500; color: var(--text-secondary);">${product.sizes[0]}</span>
            <button class="size-guide-btn" id="open-size-guide-btn">SIZE GUIDE</button>
          </div>
          <div class="selector-options">
            ${sizesHtml}
          </div>
        </div>
        
        <!-- Quantity & Buy Actions -->
        <div class="purchase-row">
          <div class="purchase-quantity">
            <button id="qty-minus" aria-label="Decrease Quantity"><i class="fa-solid fa-minus"></i></button>
            <input type="text" id="qty-input" value="1" readonly>
            <button id="qty-plus" aria-label="Increase Quantity"><i class="fa-solid fa-plus"></i></button>
          </div>
          
          <div class="purchase-buttons-wrapper">
            <button class="btn btn-black btn-full" id="add-to-cart-btn">ADD TO BAG</button>
            <button class="action-btn" id="pdp-wishlist-btn" style="border: 1px solid var(--border-color); border-radius: 4px; padding: 0 16px;" aria-label="Add to Wishlist">
              <i class="${inWishlist ? 'fa-solid' : 'fa-regular'} fa-heart" style="${inWishlist ? 'color: var(--error-color);' : ''}"></i>
            </button>
          </div>
        </div>
        
        <!-- Accordion details -->
        <div class="detail-accordion">
          <div class="accordion-tab active">
            <div class="accordion-tab-header">PRODUCT BENEFITS <i class="fa-solid fa-chevron-down"></i></div>
            <div class="accordion-tab-content" style="max-height: 500px;">
              <div class="accordion-tab-content-inner">
                <ul>
                  ${benefitsHtml}
                </ul>
              </div>
            </div>
          </div>
          
          <div class="accordion-tab">
            <div class="accordion-tab-header">FABRIC & CARE DETAILS <i class="fa-solid fa-chevron-down"></i></div>
            <div class="accordion-tab-content">
              <div class="accordion-tab-content-inner">
                <p><strong>Composition:</strong> ${product.fabric}</p>
                <p style="margin-top: 10px;"><strong>Care Instructions:</strong> Machine wash cold inside out with similar colors. Do not iron print details. Hanging dry is highly recommended to extend fabric compression and elasticity life.</p>
              </div>
            </div>
          </div>
          
          <div class="accordion-tab">
            <div class="accordion-tab-header">SHIPPING & FREE RETURNS <i class="fa-solid fa-chevron-down"></i></div>
            <div class="accordion-tab-content">
              <div class="accordion-tab-content-inner">
                <p>Enjoy free standard ground shipping in the US and Canada for all orders exceeding $100. Standard delivery time is 3-5 business days.</p>
                <p style="margin-top: 10px;">We stand behind our gear. KOVR provides free return postage for exchanges or refunds within 30 days of receiving your package. Items must be unworn and unwashed with original hangtags attached.</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- FREQUENTLY BOUGHT TOGETHER (BUNDLE) -->
        <div class="frequently-bought">
          <h3>Frequently Bought Together</h3>
          <div class="bundle-container">
            <div class="bundle-items">
              <div class="bundle-item">
                <img src="${product.images[0]}" alt="${product.name}">
              </div>
              <div class="bundle-plus-icon"><i class="fa-solid fa-plus"></i></div>
              <div class="bundle-item">
                <img src="${relatedProd.images[0]}" alt="${relatedProd.name}">
              </div>
            </div>
            <div class="bundle-summary">
              <div class="bundle-summary-price">
                Bundle Price: $${combinedPrice} <span style="margin-left: 6px;">$${(product.price + relatedProd.price).toFixed(2)}</span>
              </div>
              <button class="btn btn-outline btn-sm" id="add-bundle-btn">ADD BUNDLE TO BAG</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- PRODUCT REVIEWS MODULE -->
    <section class="container section product-reviews-section" style="border-top: 1px solid var(--border-color);">
      <div class="reviews-header-block">
        <div>
          <h2 style="font-size: 28px; margin-bottom: 6px;">ATHLETE REVIEWS</h2>
          <p style="color: var(--text-secondary);">Feedback from actual training verification.</p>
        </div>
        <div class="rating-summary">
          <div class="rating-summary-number" id="avg-rating-value">${reviewsAvg}</div>
          <div class="rating-summary-stars">
            <div style="color: var(--warning-color); margin-bottom: 4px;">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>
            <p id="total-reviews-count">Based on ${reviewsCount} reviews</p>
          </div>
        </div>
      </div>
      
      <!-- Submit a new review form -->
      <div class="write-review-form-container">
        <h3 class="review-form-title">WRITE A REVIEW</h3>
        <form id="submit-review-form">
          <div class="review-form-grid">
            <div class="form-group">
              <label for="review-author">Name</label>
              <input type="text" id="review-author" placeholder="John D." required>
            </div>
            <div class="form-group">
              <label for="review-title">Review Title</label>
              <input type="text" id="review-title" placeholder="Excellent support & fit" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Rating</label>
              <div class="rating-select-stars" id="form-stars-selector">
                <i class="fa-solid fa-star" data-rating="1"></i>
                <i class="fa-solid fa-star" data-rating="2"></i>
                <i class="fa-solid fa-star" data-rating="3"></i>
                <i class="fa-solid fa-star" data-rating="4"></i>
                <i class="fa-solid fa-star" data-rating="5"></i>
              </div>
              <input type="hidden" id="review-rating-value" value="5">
            </div>
          </div>
          <div class="form-group" style="margin-bottom: 20px;">
            <label for="review-content">Review Details</label>
            <textarea id="review-content" rows="4" placeholder="How did this product perform during workouts?" required></textarea>
          </div>
          <button type="submit" class="btn btn-black btn-sm">SUBMIT REVIEW</button>
        </form>
      </div>
      
      <!-- Reviews List Container -->
      <div class="reviews-list-block" id="pdp-reviews-list">
        ${reviewsListHtml}
      </div>
    </section>
  `;

  // Wire up event listeners
  setupPDPHandlers(product, relatedProd);
}

function setupPDPHandlers(product, relatedProd) {
  // Gallery thumb selector click
  const thumbs = document.querySelectorAll('.thumb-item');
  const mainImg = document.getElementById('main-product-image');
  
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const idx = thumb.getAttribute('data-index');
      mainImg.src = product.images[idx];
    });
  });

  // Main Image Zoom Effect
  const container = document.getElementById('main-image-container');
  if (container && mainImg) {
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;
      
      mainImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;
      mainImg.style.transform = 'scale(1.5)';
    });
    
    container.addEventListener('mouseleave', () => {
      mainImg.style.transform = 'scale(1)';
      mainImg.style.transformOrigin = 'center center';
    });
  }

  // Size option selector click
  const sizeOptions = document.querySelectorAll('.size-option');
  const selectedSizeLabel = document.getElementById('selected-size-label');
  sizeOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      sizeOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      const sizeVal = opt.getAttribute('data-size');
      selectedSizeLabel.innerText = sizeVal;
    });
  });

  // Color option selector click
  const colorOptions = document.querySelectorAll('.color-option');
  const selectedColorLabel = document.getElementById('selected-color-label');
  colorOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      colorOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      const colorVal = opt.getAttribute('data-color');
      selectedColorLabel.innerText = colorVal;
    });
  });

  // Size Guide open button
  document.getElementById('open-size-guide-btn').addEventListener('click', () => {
    document.getElementById('size-guide-modal').classList.add('active');
  });

  // Quantity controllers
  const qtyInput = document.getElementById('qty-input');
  document.getElementById('qty-minus').addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    if (val > 1) qtyInput.value = val - 1;
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    qtyInput.value = val + 1;
  });

  // Add to Cart
  document.getElementById('add-to-cart-btn').addEventListener('click', () => {
    const qty = parseInt(qtyInput.value);
    const color = document.getElementById('selected-color-label').innerText;
    const size = document.getElementById('selected-size-label').innerText;
    
    addToCart(product, qty, color, size);
    openCartDrawer();
  });

  // Add Bundle
  document.getElementById('add-bundle-btn').addEventListener('click', () => {
    const color1 = product.colors[0].name;
    const size1 = product.sizes[0];
    const color2 = relatedProd.colors[0].name;
    const size2 = relatedProd.sizes[0];

    addToCart(product, 1, color1, size1);
    addToCart(relatedProd, 1, color2, size2);
    openCartDrawer();
    showToast("Bundle added to bag successfully!");
  });

  // Wishlist Toggle
  const wishBtn = document.getElementById('pdp-wishlist-btn');
  wishBtn.addEventListener('click', () => {
    const heartIcon = wishBtn.querySelector('i');
    const isIn = state.wishlist.some(item => item.id === product.id);
    
    if (isIn) {
      state.wishlist = state.wishlist.filter(item => item.id !== product.id);
      heartIcon.className = 'fa-regular fa-heart';
      heartIcon.style.color = '';
      showToast("Removed from wishlist");
    } else {
      state.wishlist.push(product);
      heartIcon.className = 'fa-solid fa-heart';
      heartIcon.style.color = 'var(--error-color)';
      showToast("Added to wishlist");
    }
    
    localStorage.setItem('kovr_wishlist', JSON.stringify(state.wishlist));
    updateWishlistUI();
  });

  // Zonal accordion tab toggles
  const accHeaders = document.querySelectorAll('.accordion-tab-header');
  accHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const tab = header.parentElement;
      const content = tab.querySelector('.accordion-tab-content');
      const isActive = tab.classList.contains('active');
      
      // Close other tabs
      document.querySelectorAll('.accordion-tab').forEach(t => {
        t.classList.remove('active');
        t.querySelector('.accordion-tab-content').style.maxHeight = '0';
      });

      if (!isActive) {
        tab.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // PDP Review Form Rating Star Hover/Select
  const formStars = document.querySelectorAll('#form-stars-selector i');
  const ratingInput = document.getElementById('review-rating-value');

  formStars.forEach(star => {
    star.addEventListener('mouseover', () => {
      const rateVal = parseInt(star.getAttribute('data-rating'));
      formStars.forEach((s, idx) => {
        if (idx < rateVal) s.classList.add('hover');
        else s.classList.remove('hover');
      });
    });
    
    star.addEventListener('mouseleave', () => {
      formStars.forEach(s => s.classList.remove('hover'));
    });

    star.addEventListener('click', () => {
      const rateVal = parseInt(star.getAttribute('data-rating'));
      ratingInput.value = rateVal;
      formStars.forEach((s, idx) => {
        if (idx < rateVal) s.classList.add('selected');
        else s.classList.remove('selected');
      });
    });
  });

  // Form submit review
  const reviewForm = document.getElementById('submit-review-form');
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = document.getElementById('review-author').value;
    const title = document.getElementById('review-title').value;
    const content = document.getElementById('review-content').value;
    const rating = parseInt(ratingInput.value);
    const date = new Date().toISOString().split('T')[0];

    const newRev = { author, rating, date, title, content };
    
    // Add review to active product lists
    product.reviews.unshift(newRev);
    
    // Re-calculate rating
    const newCount = product.reviews.length;
    const newAvg = (product.reviews.reduce((acc, r) => acc + r.rating, 0) / newCount).toFixed(1);
    
    // Update local product reviews dynamically
    document.getElementById('avg-rating-value').innerText = newAvg;
    document.getElementById('total-reviews-count').innerText = `Based on ${newCount} reviews`;
    
    // Inject review
    let starsHtml = '';
    for(let i=1; i<=5; i++) {
      starsHtml += `<i class="fa-${i <= rating ? 'solid' : 'regular'} fa-star"></i>`;
    }
    const newReviewHtml = `
      <div class="detailed-review-card" style="animation: fadeInUp 0.5s ease forwards;">
        <div class="detailed-review-header">
          <div class="review-meta-info">
            <h4>${author}</h4>
            <span>${date}</span>
          </div>
          <div class="review-stars" style="margin-bottom: 0;">${starsHtml}</div>
        </div>
        <div class="detailed-review-content">
          <h5>${title}</h5>
          <p>${content}</p>
        </div>
      </div>
    `;
    
    const listNode = document.getElementById('pdp-reviews-list');
    listNode.insertAdjacentHTML('afterbegin', newReviewHtml);
    
    // Reset Form
    reviewForm.reset();
    formStars.forEach(s => s.classList.remove('selected'));
    formStars[4].classList.add('selected'); // default 5 star select resets
    ratingInput.value = 5;
    
    showToast("Review submitted successfully!");
  });
}

// --- ABOUT VIEW ---
function renderAbout() {
  const mainContent = document.getElementById('app-content');
  mainContent.innerHTML = `
    <!-- About Hero -->
    <div class="about-hero">
      <div class="about-hero-bg">
        <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop" alt="KOVR Athletic Story">
      </div>
      <div class="about-hero-content container">
        <h1>OUR STORY</h1>
        <p>A modern performance brand engineered to match the standard of elite physical discipline.</p>
      </div>
    </div>
    
    <!-- Story block -->
    <div class="container section">
      <div class="story-grid">
        <div class="story-content">
          <h2>THE KOVR MISSION</h2>
          <p>Founded in 2026, KOVR was born out of a simple, uncompromising desire: to build premium gym garments that offer both the functional support needed by high-performance athletes and the clean, structural luxury of modern streetwear.</p>
          <p>We believe that training is more than sweat; it is a declaration of personal standard. What you wear should reflect that internal commitment. Every seam, fiber blend, and compression zone in a KOVR piece is engineered with meticulous care in our design labs to support your focus.</p>
          <p>We do not make placeholders. We make gear to cover your grind, inspire your discipline, and build your confidence.</p>
        </div>
        <div class="story-img">
          <img src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800&auto=format&fit=crop" alt="Athlete training hard in KOVR compression gear">
        </div>
      </div>
    </div>

    <!-- Core Values -->
    <div class="about-values-section section">
      <div class="container">
        <div class="section-header">
          <h2>OUR CORE CORE VALUES</h2>
          <p>The architectural principles behind the KOVR shield.</p>
        </div>
        <div class="values-grid">
          <div class="value-card">
            <span class="value-card-num">01 / PERFORMANCE</span>
            <h3>No Functional Compromises</h3>
            <p>Every fabric blend must undergo heavy workout validation before release. Sweat-wicking, stretch resilience, and muscular support are non-negotiable standards.</p>
          </div>
          <div class="value-card">
            <span class="value-card-num">02 / DISCIPLINE</span>
            <h3>Minimalist Luxury Design</h3>
            <p>We embrace sleek branding, neutral tones, and streetwear silhouettes. Our gear is designed to look premium, eliminating visual noise to keep your training focused.</p>
          </div>
          <div class="value-card">
            <span class="value-card-num">03 / SUSTAINABILITY</span>
            <h3>Eco-conscious Sourcing</h3>
            <p>Where possible, KOVR incorporates organic cottons and recycled nylon polymers to minimize environmental footprints without reducing fabric strength.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- FAQ VIEW ---
function renderFAQ() {
  const mainContent = document.getElementById('app-content');
  
  const FAQS = [
    {
      q: "How long does shipping take?",
      a: "Standard shipping takes 3-5 business days within the continental US and Canada. Express delivery orders placed before 1 PM EST are processed on the same day and arrive in 1-2 business days. International orders typically take 7-14 business days depending on customs handling."
    },
    {
      q: "Do you ship internationally?",
      a: "Yes, KOVR ships worldwide. International shipping fees are calculated at checkout based on location. Duties and customs fees are prepaid during checkout for select countries to ensure hassle-free delivery. Please check our shipping policy for details."
    },
    {
      q: "How do I choose the right size?",
      a: "Please refer to our Size Guide located on every product detail page. For compression gear, buy your normal size for a tight, locked-in fit, or size up for a slightly relaxed fit. For oversized collections, items are already cut larger, so we suggest ordering your true size."
    },
    {
      q: "Can I return or exchange items?",
      a: "Yes. KOVR provides free returns and exchanges within 30 days of shipment receipt for all unworn, unwashed products with original tags attached. Simply log into your account, print your pre-paid shipping label, and drop off the package."
    },
    {
      q: "How should I care for my apparel?",
      a: "To ensure maximum life for technical fibers, wash items inside out with cold water and similar colors. Do not wash compression gear with heavy items like jeans or towels. Hang dry to maintain elasticity and screen print details. Do not iron."
    },
    {
      q: "What payment methods are accepted?",
      a: "We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, PayPal, and interest-free installment options like Klarna and Afterpay."
    },
    {
      q: "How can I track my order?",
      a: "Once your package leaves our fulfillment center, we will email you a tracking link. You can also view shipping updates directly inside the KOVR portal under your order history."
    },
    {
      q: "Are KOVR products squat-proof and workout tested?",
      a: "Absolutely. All KOVR athletic apparel, compression tops, and training shorts undergo extensive high-movement squats, runs, and stretching tests. We ensure fabric density is squat-proof and guarantees zero sheerness under heavy load."
    }
  ];

  let listHtml = '';
  FAQS.forEach(faq => {
    listHtml += `
      <div class="faq-item">
        <div class="faq-question">${faq.q} <i class="fa-solid fa-chevron-down"></i></div>
        <div class="faq-answer">
          <div class="faq-answer-inner">${faq.a}</div>
        </div>
      </div>
    `;
  });

  mainContent.innerHTML = `
    <div class="faq-container">
      <div class="faq-header">
        <h1>SUPPORT CENTER</h1>
        <p>Frequently asked questions about the KOVR platform.</p>
      </div>
      <div class="faq-list">
        ${listHtml}
      </div>
    </div>
  `;

  // Hook accordion handlers
  const questions = document.querySelectorAll('.faq-question');
  questions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const ans = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');
      
      // Close others
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = '0';
      });

      if (!isActive) {
        item.classList.add('active');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });
}

// --- CONTACT VIEW ---
function renderContact() {
  const mainContent = document.getElementById('app-content');
  mainContent.innerHTML = `
    <div class="container contact-container">
      <div class="section-header" style="margin-bottom: 20px;">
        <h1>CONTACT KOVR</h1>
        <p>Get in touch with our athlete support squad. We respond within 24 hours.</p>
      </div>
      
      <div class="contact-layout">
        <!-- Contact details -->
        <div class="contact-info">
          <h2>SUPPORT OPERATIONS</h2>
          <p>Our dedicated support team is available Monday through Friday from 9 AM to 6 PM EST to assist you with order tracking, sizing guidance, and returns.</p>
          
          <div class="contact-details-list">
            <div class="contact-detail-item">
              <div class="contact-detail-icon"><i class="fa-regular fa-envelope"></i></div>
              <div class="contact-detail-text">
                <h3>EMAIL SUPPORT</h3>
                <a href="mailto:support@kovr-apparel.com">support@kovr-apparel.com</a>
              </div>
            </div>
            <div class="contact-detail-item">
              <div class="contact-detail-icon"><i class="fa-solid fa-location-dot"></i></div>
              <div class="contact-detail-text">
                <h3>GLOBAL HEADQUARTERS</h3>
                <p>100 Performance Way, Los Angeles, CA 90015</p>
              </div>
            </div>
            <div class="contact-detail-item">
              <div class="contact-detail-icon"><i class="fa-solid fa-phone"></i></div>
              <div class="contact-detail-text">
                <h3>TOLL FREE</h3>
                <p>+1 (800) 555-5687</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Form card -->
        <div class="contact-form-card">
          <h2>SEND A MESSAGE</h2>
          <p>Please enter your information and order details below.</p>
          
          <form id="contact-support-form">
            <div class="form-row">
              <div class="form-group">
                <label for="contact-name">FULL NAME</label>
                <input type="text" id="contact-name" placeholder="John Doe" required>
              </div>
              <div class="form-group">
                <label for="contact-email">EMAIL ADDRESS</label>
                <input type="email" id="contact-email" placeholder="john@example.com" required>
              </div>
            </div>
            <div class="form-group" style="margin-bottom: 20px;">
              <label for="contact-subject">SUBJECT / ORDER ID</label>
              <input type="text" id="contact-subject" placeholder="Order support #1002" required>
            </div>
            <div class="form-group" style="margin-bottom: 24px;">
              <label for="contact-message">MESSAGE DETAILS</label>
              <textarea id="contact-message" rows="5" placeholder="How can we assist you today?" required></textarea>
            </div>
            <button type="submit" class="btn btn-black btn-full">SUBMIT SUPPORT TICKET</button>
          </form>
        </div>
      </div>
    </div>
  `;

  // Hook form submit
  const form = document.getElementById('contact-support-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("TICKET CREATED: We will review your message shortly!");
    form.reset();
  });
}

// --- POLICY VIEWS ---
function renderPolicy(params) {
  const mainContent = document.getElementById('app-content');
  const policyName = params.name;
  
  let title = '';
  let contentHtml = '';
  let lastUpdated = "Last updated: June 2026";
  
  if (policyName === 'shipping') {
    title = 'SHIPPING POLICY';
    contentHtml = `
      <h2>Shipping Methods & Delivery Times</h2>
      <p>KOVR orders are processed and shipped from our California warehouse. We ship domestic packages via DHL or FedEx. Estimated delivery times are as follows:</p>
      <ul>
        <li><strong>Standard Ground:</strong> 3-5 business days. Free for orders over $100. Otherwise, a flat fee of $7.95 applies.</li>
        <li><strong>Express Air:</strong> 1-2 business days. Flat fee of $19.95.</li>
        <li><strong>International Shipping:</strong> 7-14 business days depending on local customs checks. Shipping fees are dynamically calculated at checkout.</li>
      </ul>
      
      <h2>Customs, Duties & Taxes</h2>
      <p>For international shipments, taxes, customs clearance, and import duties are prepaid during checkout where eligible. The recipient is responsible for any additional clearance fees required by their national postal service.</p>
      
      <h2>Lost or Damaged Shipments</h2>
      <p>If your package is lost in transit, contact us at support@kovr-apparel.com. Once an order is marked as delivered by the carrier, risk of loss transfers to the buyer. We recommend selecting shipping protection at checkout for peace of mind.</p>
    `;
  } else if (policyName === 'refund') {
    title = 'RETURN & REFUND POLICY';
    contentHtml = `
      <h2>30-Day Free Returns</h2>
      <p>We stand behind the engineering of KOVR apparel. If you are not completely satisfied with your purchase, you can return or exchange items within 30 days of receiving your package.</p>
      
      <h2>Conditions for Returns</h2>
      <p>To qualify for a refund or size exchange, items must meet the following guidelines:</p>
      <ul>
        <li>Items must be unworn, unwashed, and in original condition.</li>
        <li>All original tags, bags, and packaging accessories must be intact.</li>
        <li>Due to hygiene reasons, underwear and face protection items are final sale and cannot be returned.</li>
      </ul>
      
      <h2>Return Process</h2>
      <p>1. Log into your KOVR account and view your Order History.<br>
         2. Click "Initiate Return" and print your pre-paid shipping label.<br>
         3. Package the items securely and drop the parcel at any authorized shipping center.<br>
         4. Refunds are processed back to your original payment method within 5-7 business days of checking return cargo at our hub.</p>
    `;
  } else if (policyName === 'privacy') {
    title = 'PRIVACY POLICY';
    contentHtml = `
      <h2>Information We Collect</h2>
      <p>We collect personal information when you visit the KOVR site, register an account, place orders, or sign up for newsletters. This includes name, billing details, email, telephone, and browser metadata (IP, cookies).</p>
      
      <h2>How We Use Your Data</h2>
      <p>Your personal data is used to process purchases, fulfill deliveries, send tracking updates, optimize website speed, and deliver targeted promotional materials if opted in.</p>
      
      <h2>Data Sharing & Protection</h2>
      <p>We secure payment transactions with SSL encryption. KOVR does not sell, lease, or share your data with unverified third-parties. We work only with trusted service companies (Stripe, DHL, Mailchimp) to complete e-commerce requirements.</p>
    `;
  } else if (policyName === 'terms') {
    title = 'TERMS OF SERVICE';
    contentHtml = `
      <h2>Intellectual Property</h2>
      <p>All brand content, trademarks, graphics, layout elements, designs, text, and product names (such as "Apex Compression") are the property of KOVR Apparel. Copying or modifying assets for commercial purposes is prohibited.</p>
      
      <h2>Limitation of Liability</h2>
      <p>KOVR provides premium athletic products. We are not responsible for physical injuries, skin irritation, or gear damage resulting from improper apparel care or extreme training conditions. Wash and utilize gear according to labeling guidance.</p>
      
      <h2>Governing Law</h2>
      <p>These terms are governed by the laws of the State of California, United States, without regard to conflicts of law provisions.</p>
    `;
  }
  
  mainContent.innerHTML = `
    <div class="policy-container">
      <div class="policy-header">
        <h1>${title}</h1>
        <p>${lastUpdated}</p>
      </div>
      <div class="policy-content">
        ${contentHtml}
      </div>
    </div>
  `;
}

// --- HELPER CARD HTML BUILDERS ---
function renderProductCardHTML(product) {
  // Check if item is in wishlist
  const inWishlist = state.wishlist.some(item => item.id === product.id);
  
  return `
    <div class="product-card">
      <div class="product-card-media">
        <a href="#/product/${product.id}">
          <img src="${product.images[0]}" alt="${product.name}">
        </a>
        <span class="badge-tag badge-${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>
        <button class="product-card-wishlist ${inWishlist ? 'active' : ''}" data-id="${product.id}" aria-label="Toggle Wishlist">
          <i class="${inWishlist ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
      </div>
      <div class="product-card-info">
        <div>
          <a href="#/product/${product.id}">
            <h3 class="product-card-title">${product.name}</h3>
          </a>
          <div class="product-card-rating">
            <i class="fa-solid fa-star"></i>
            <span>${product.rating}</span>
          </div>
        </div>
        <div class="product-card-footer">
          <span class="product-card-price">$${product.price.toFixed(2)}</span>
          <a href="#/product/${product.id}" class="product-card-quick-buy">VIEW PRODUCT</a>
        </div>
      </div>
    </div>
  `;
}

function renderProductGridHTML(products) {
  if (products.length === 0) {
    return `<div style="grid-column: 1/-1; text-align: center; padding: 100px 0; color: var(--text-secondary);">No products match your search/filter parameters.</div>`;
  }
  return products.map(product => renderProductCardHTML(product)).join('');
}


// ==========================================
// 6. GLOBAL INTERACTIONS & DRAWER HANDLERS
// ==========================================

function setupGlobalDOMEvents() {
  // Header scrolled background effect
  window.addEventListener('scroll', () => {
    const header = document.getElementById('site-header');
    const hash = window.location.hash || '#/';
    
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      // Keep solid on pages other than Home and About
      if (hash === '#/' || hash === '#/about') {
        header.classList.remove('scrolled');
      }
    }
  });

  // Mobile menu dropdowns toggle
  document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const parent = trigger.closest('li');
      const submenu = parent.querySelector('.mobile-submenu');
      trigger.classList.toggle('rotate');
      submenu.classList.toggle('active');
    });
  });

  // Global drawer toggles
  setupDrawerOpeners();
  
  // Search behavior
  setupLiveSearch();
  
  // Checkout flow trigger
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', triggerSimulatedCheckout);
  }
  
  // Promo code trigger
  const promoBtn = document.getElementById('promo-apply-btn');
  if (promoBtn) {
    promoBtn.addEventListener('click', applyPromoCode);
  }

  // Footer Newsletter form
  const newsletterFooter = document.getElementById('newsletter-footer-form');
  if (newsletterFooter) {
    newsletterFooter.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast("SUBSCRIBED: Exclusive access granted!");
      newsletterFooter.reset();
    });
  }

  // Size Guide tabs toggle inside modal
  const sizeTabBtns = document.querySelectorAll('#size-guide-modal .tab-btn');
  sizeTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const tabId = btn.getAttribute('data-tab');
      document.querySelectorAll('#size-guide-modal .tab-content').forEach(tc => {
        tc.classList.remove('active');
      });
      document.getElementById(tabId).classList.add('active');
    });
  });

  // Global delegator for wishlist clicks in product cards
  document.body.addEventListener('click', (e) => {
    const wishlistBtn = e.target.closest('.product-card-wishlist');
    if (wishlistBtn) {
      e.preventDefault();
      e.stopPropagation();
      const pId = wishlistBtn.getAttribute('data-id');
      const prod = PRODUCTS.find(p => p.id === pId);
      if (prod) {
        toggleWishlistItem(prod, wishlistBtn);
      }
    }
  });
}

function setupDrawerOpeners() {
  // Mobile nav toggler
  document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
    document.getElementById('mobile-menu-drawer').classList.add('active');
  });
  document.getElementById('close-mobile-menu').addEventListener('click', () => {
    document.getElementById('mobile-menu-drawer').classList.remove('active');
  });
  document.getElementById('mobile-menu-overlay').addEventListener('click', () => {
    document.getElementById('mobile-menu-drawer').classList.remove('active');
  });

  // Cart Drawer
  document.getElementById('cart-toggle').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart').addEventListener('click', () => {
    document.getElementById('cart-drawer').classList.remove('active');
  });
  document.getElementById('cart-overlay').addEventListener('click', () => {
    document.getElementById('cart-drawer').classList.remove('active');
  });

  // Wishlist Drawer
  document.getElementById('wishlist-toggle').addEventListener('click', openWishlistDrawer);
  document.getElementById('close-wishlist').addEventListener('click', () => {
    document.getElementById('wishlist-drawer').classList.remove('active');
  });
  document.getElementById('wishlist-overlay').addEventListener('click', () => {
    document.getElementById('wishlist-drawer').classList.remove('active');
  });

  // Search Drawer
  document.getElementById('search-toggle').addEventListener('click', () => {
    document.getElementById('search-drawer').classList.add('active');
    setTimeout(() => document.getElementById('search-input').focus(), 300);
  });
  document.getElementById('close-search').addEventListener('click', () => {
    document.getElementById('search-drawer').classList.remove('active');
  });
  document.getElementById('search-overlay').addEventListener('click', () => {
    document.getElementById('search-drawer').classList.remove('active');
  });

  // Account Portal Modal
  document.getElementById('account-btn').addEventListener('click', openAccountModal);
  document.getElementById('close-account').addEventListener('click', () => {
    document.getElementById('account-modal').classList.remove('active');
  });
  document.getElementById('account-overlay').addEventListener('click', () => {
    document.getElementById('account-modal').classList.remove('active');
  });

  // Size Guide Modal Closes
  document.getElementById('close-size-guide').addEventListener('click', () => {
    document.getElementById('size-guide-modal').classList.remove('active');
  });
  document.getElementById('size-guide-overlay').addEventListener('click', () => {
    document.getElementById('size-guide-modal').classList.remove('active');
  });
}

function closeAllDrawers() {
  document.getElementById('mobile-menu-drawer').classList.remove('active');
  document.getElementById('cart-drawer').classList.remove('active');
  document.getElementById('wishlist-drawer').classList.remove('active');
  document.getElementById('search-drawer').classList.remove('active');
  document.getElementById('account-modal').classList.remove('active');
  document.getElementById('size-guide-modal').classList.remove('active');
}

// --- LIVE SEARCH LOGIC ---
function setupLiveSearch() {
  const searchInput = document.getElementById('search-input');
  const resultsContainer = document.getElementById('search-results-container');
  const clearBtn = document.getElementById('search-clear-btn');
  
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const val = searchInput.value.trim().toLowerCase();
    
    if (val.length > 0) {
      clearBtn.style.display = 'block';
    } else {
      clearBtn.style.display = 'none';
      resultsContainer.innerHTML = `<p class="search-hint">Type to start searching. E.g., 'compression', 'tee', 'hoodie'</p>`;
      return;
    }

    // Filter products matching search term in name, collection, fabric, or description
    const matches = PRODUCTS.filter(p => {
      return p.name.toLowerCase().includes(val) || 
             p.collections.some(c => c.toLowerCase().includes(val)) ||
             p.fabric.toLowerCase().includes(val) ||
             p.description.toLowerCase().includes(val);
    });

    if (matches.length === 0) {
      resultsContainer.innerHTML = `<p class="search-hint">No matches found for "${val}"</p>`;
      return;
    }

    let resultsHtml = `<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 10px;">`;
    matches.forEach(item => {
      resultsHtml += `
        <a href="#/product/${item.id}" style="display: flex; align-items: center; gap: 12px; padding: 6px; border-radius: 4px; border-bottom: 1px solid var(--border-color);" onclick="closeAllDrawers()">
          <img src="${item.images[0]}" alt="${item.name}" style="width: 40px; height: 50px; object-fit: cover; border-radius: 2px;">
          <div>
            <h4 style="font-size: 13px; font-weight: 700; margin-bottom: 2px;">${item.name}</h4>
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 500;">$${item.price.toFixed(2)}</span>
          </div>
        </a>
      `;
    });
    resultsHtml += `</div>`;
    resultsContainer.innerHTML = resultsHtml;
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.style.display = 'none';
    resultsContainer.innerHTML = `<p class="search-hint">Type to start searching. E.g., 'compression', 'tee', 'hoodie'</p>`;
    searchInput.focus();
  });
}

// --- CART STATE LOGIC ---
function openCartDrawer() {
  document.getElementById('cart-drawer').classList.add('active');
  updateCartUI();
}

function addToCart(product, qty, color, size) {
  // Check if item is already in cart with same size and color
  const existingItemIndex = state.cart.findIndex(item => {
    return item.id === product.id && item.color === color && item.size === size;
  });

  if (existingItemIndex > -1) {
    state.cart[existingItemIndex].quantity += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: color,
      size: size,
      quantity: qty
    });
  }

  localStorage.setItem('kovr_cart', JSON.stringify(state.cart));
  updateCartUI();
  showToast("Added to bag");
}

function updateCartUI() {
  const cartBody = document.getElementById('cart-body');
  const cartFooter = document.getElementById('cart-footer');
  const badgeCounts = [
    document.getElementById('cart-count'),
    document.getElementById('cart-drawer-count')
  ];

  // Count items
  const totalItems = state.cart.reduce((acc, item) => acc + item.quantity, 0);
  badgeCounts.forEach(el => {
    if (el) el.innerText = totalItems;
  });

  if (state.cart.length === 0) {
    cartBody.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h3>YOUR BAG IS EMPTY</h3>
        <p>Premium performance is only a checkout away. Explore our latest arrivals.</p>
        <a href="#/collections/new-arrivals" class="btn btn-black btn-sm" onclick="closeAllDrawers()">SHOP NEW ARRIVALS</a>
      </div>
    `;
    cartFooter.classList.add('hidden');
    updateFreeShippingTracker(0);
    return;
  }

  cartFooter.classList.remove('hidden');
  let cartItemsHtml = '';
  
  state.cart.forEach((item, index) => {
    cartItemsHtml += `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}" class="drawer-item-img">
        <div class="drawer-item-details">
          <div>
            <h4 class="drawer-item-title">${item.name}</h4>
            <div class="drawer-item-meta">Color: ${item.color} / Size: ${item.size}</div>
            <div class="drawer-item-price">$${item.price.toFixed(2)}</div>
          </div>
          
          <div class="quantity-controller">
            <button class="cart-qty-btn" data-action="decrease" data-index="${index}"><i class="fa-solid fa-minus"></i></button>
            <input type="text" value="${item.quantity}" readonly>
            <button class="cart-qty-btn" data-action="increase" data-index="${index}"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <button class="item-remove-btn" data-index="${index}" aria-label="Remove item"><i class="fa-regular fa-trash-can"></i></button>
      </div>
    `;
  });

  cartBody.innerHTML = cartItemsHtml;

  // Calculate prices
  let subtotal = state.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Apply Promo Discount
  if (state.activePromo) {
    state.promoDiscount = subtotal * 0.20; // flat 20%
    document.getElementById('discount-row').classList.remove('hidden');
    document.getElementById('discount-code-label').innerText = state.activePromo;
    document.getElementById('cart-discount').innerText = `-$${state.promoDiscount.toFixed(2)}`;
  } else {
    state.promoDiscount = 0;
    document.getElementById('discount-row').classList.add('hidden');
  }

  const finalSubtotal = subtotal - state.promoDiscount;

  document.getElementById('cart-subtotal').innerText = `$${finalSubtotal.toFixed(2)}`;
  
  // Wire up quantity changes & removes
  setupCartItemControls();
  
  // Shipping tracker
  updateFreeShippingTracker(finalSubtotal);
}

function setupCartItemControls() {
  const qtyBtns = document.querySelectorAll('.cart-qty-btn');
  qtyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      const action = btn.getAttribute('data-action');
      
      if (action === 'increase') {
        state.cart[idx].quantity += 1;
      } else if (action === 'decrease') {
        if (state.cart[idx].quantity > 1) {
          state.cart[idx].quantity -= 1;
        } else {
          // remove item
          state.cart.splice(idx, 1);
        }
      }
      localStorage.setItem('kovr_cart', JSON.stringify(state.cart));
      updateCartUI();
    });
  });

  const removeBtns = document.querySelectorAll('.item-remove-btn');
  removeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      state.cart.splice(idx, 1);
      localStorage.setItem('kovr_cart', JSON.stringify(state.cart));
      updateCartUI();
      showToast("Removed from bag");
    });
  });
}

function updateFreeShippingTracker(subtotal) {
  const goal = 100.00;
  const msgEl = document.getElementById('shipping-tracker-msg');
  const barEl = document.getElementById('shipping-progress-fill');

  if (subtotal >= goal) {
    msgEl.innerHTML = `CONGRATULATIONS! You qualify for <strong style="color: var(--success-color);">FREE SHIPPING</strong>`;
    barEl.style.width = '100%';
  } else {
    const diff = goal - subtotal;
    msgEl.innerHTML = `You are <strong>$${diff.toFixed(2)}</strong> away from <strong>FREE SHIPPING</strong>`;
    const pct = (subtotal / goal) * 100;
    barEl.style.width = `${pct}%`;
  }
}

function applyPromoCode() {
  const val = document.getElementById('promo-code-input').value.trim().toUpperCase();
  if (val === 'KOVR20') {
    state.activePromo = 'KOVR20';
    showToast("Promo applied: 20% discount");
    document.getElementById('promo-code-input').value = '';
    updateCartUI();
  } else {
    showToast("Invalid coupon code");
  }
}

// --- WISHLIST STATE LOGIC ---
function openWishlistDrawer() {
  document.getElementById('wishlist-drawer').classList.add('active');
  updateWishlistUI();
}

function toggleWishlistItem(product, elementNode) {
  const idx = state.wishlist.findIndex(item => item.id === product.id);
  const icon = elementNode.querySelector('i');

  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    elementNode.classList.remove('active');
    icon.className = 'fa-regular fa-heart';
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(product);
    elementNode.classList.add('active');
    icon.className = 'fa-solid fa-heart';
    showToast("Added to wishlist");
  }

  localStorage.setItem('kovr_wishlist', JSON.stringify(state.wishlist));
  updateWishlistUI();
}

function updateWishlistUI() {
  const listBody = document.getElementById('wishlist-body');
  const countEl = document.getElementById('wishlist-count');
  
  if (countEl) countEl.innerText = state.wishlist.length;

  if (state.wishlist.length === 0) {
    listBody.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-heart"></i>
        <h3>WISHLIST IS EMPTY</h3>
        <p>Save your favorite performance pieces here for quick access later.</p>
        <a href="#/collections/new-arrivals" class="btn btn-black btn-sm" onclick="closeAllDrawers()">SHOP NEW ARRIVALS</a>
      </div>
    `;
    return;
  }

  let itemsHtml = '';
  state.wishlist.forEach(item => {
    itemsHtml += `
      <div class="drawer-item" style="align-items: center;">
        <img src="${item.images[0]}" alt="${item.name}" class="drawer-item-img">
        <div class="drawer-item-details" style="height: auto;">
          <div>
            <h4 class="drawer-item-title">${item.name}</h4>
            <div class="drawer-item-price">$${item.price.toFixed(2)}</div>
          </div>
          <div style="margin-top: 10px; display: flex; gap: 10px;">
            <a href="#/product/${item.id}" class="btn btn-black btn-sm" style="padding: 6px 14px; font-size: 10px;" onclick="closeAllDrawers()">BUY NOW</a>
            <button class="wishlist-remove-direct" data-id="${item.id}" style="font-size: 12px; text-decoration: underline; color: var(--text-secondary);">REMOVE</button>
          </div>
        </div>
      </div>
    `;
  });

  listBody.innerHTML = itemsHtml;

  // Wire up direct removes in wishlist drawer
  document.querySelectorAll('.wishlist-remove-direct').forEach(btn => {
    btn.addEventListener('click', () => {
      const pId = btn.getAttribute('data-id');
      state.wishlist = state.wishlist.filter(item => item.id !== pId);
      localStorage.setItem('kovr_wishlist', JSON.stringify(state.wishlist));
      updateWishlistUI();
      
      // Update UI cards on page if visible
      const pageCardBtn = document.querySelector(`.product-card-wishlist[data-id="${pId}"]`);
      if (pageCardBtn) {
        pageCardBtn.classList.remove('active');
        pageCardBtn.querySelector('i').className = 'fa-regular fa-heart';
      }
      showToast("Removed from wishlist");
    });
  });
}

// --- ACCOUNT PORTAL LOGIN ---
function openAccountModal() {
  document.getElementById('account-modal').classList.add('active');
  updateAccountUI();
}

function updateAccountUI() {
  const body = document.getElementById('account-modal-body');
  
  if (state.user) {
    // Render Dashboard
    body.innerHTML = `
      <div class="account-dashboard">
        <div class="account-form-header" style="margin-bottom: 20px;">
          <h2>ATHLETE PORTAL</h2>
          <p>Welcome back to the core operations squad.</p>
        </div>
        
        <div class="dashboard-section">
          <h3>Your Profile</h3>
          <div class="profile-card">
            <div class="profile-avatar">${state.user.name.split(' ').map(n=>n[0]).join('')}</div>
            <div class="profile-details">
              <h4>${state.user.name}</h4>
              <p>${state.user.email}</p>
            </div>
          </div>
        </div>
        
        <div class="dashboard-section">
          <h3>Order History</h3>
          <div class="order-history-list">
            <div class="order-history-item">
              <div class="order-history-item-left">
                <h5>Order #1002 - KOVR Apex Compression Tee</h5>
                <p>Date: June 18, 2026</p>
              </div>
              <span class="order-status delivered">Delivered</span>
            </div>
            <div class="order-history-item">
              <div class="order-history-item-left">
                <h5>Order #1001 - KOVR Essential Hoodie</h5>
                <p>Date: May 02, 2026</p>
              </div>
              <span class="order-status delivered">Delivered</span>
            </div>
          </div>
        </div>
        
        <button class="btn btn-outline btn-full btn-sm" id="logout-btn" style="margin-top: 10px;">LOGOUT</button>
      </div>
    `;
    
    document.getElementById('logout-btn').addEventListener('click', () => {
      state.user = null;
      localStorage.removeItem('kovr_user');
      updateAccountUI();
      showToast("Logged out successfully");
    });
    
  } else {
    // Render Sign In form
    body.innerHTML = `
      <div class="account-form-header">
        <h2>SIGN IN</h2>
        <p>Log in to access order details, tracking, and sizing guidelines.</p>
      </div>
      <form id="login-form">
        <div class="form-group" style="margin-bottom: 16px;">
          <label for="login-email">EMAIL ADDRESS</label>
          <input type="email" id="login-email" placeholder="athlete@kovr.com" required>
        </div>
        <div class="form-group" style="margin-bottom: 24px;">
          <label for="login-password">PASSWORD</label>
          <input type="password" id="login-password" required>
        </div>
        <button type="submit" class="btn btn-black btn-full">ENTER PORTAL</button>
      </form>
      <div class="account-form-footer">
        Don't have an account? <a href="#" id="go-register-btn">Sign Up</a>
      </div>
    `;

    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const fakeName = email.split('@')[0].toUpperCase();
      
      state.user = { name: fakeName, email: email };
      localStorage.setItem('kovr_user', JSON.stringify(state.user));
      updateAccountUI();
      showToast(`Welcome back, ${fakeName}!`);
    });

    document.getElementById('go-register-btn').addEventListener('click', (e) => {
      e.preventDefault();
      renderRegisterForm();
    });
  }
}

function renderRegisterForm() {
  const body = document.getElementById('account-modal-body');
  body.innerHTML = `
    <div class="account-form-header">
      <h2>CREATE ACCOUNT</h2>
      <p>Join the KOVR Athlete program and receive exclusive discounts.</p>
    </div>
    <form id="register-form">
      <div class="form-group" style="margin-bottom: 16px;">
        <label for="reg-name">FULL NAME</label>
        <input type="text" id="reg-name" placeholder="John Doe" required>
      </div>
      <div class="form-group" style="margin-bottom: 16px;">
        <label for="reg-email">EMAIL ADDRESS</label>
        <input type="email" id="reg-email" placeholder="john@example.com" required>
      </div>
      <div class="form-group" style="margin-bottom: 24px;">
        <label for="reg-password">PASSWORD</label>
        <input type="password" placeholder="At least 6 characters" required minlength="6">
      </div>
      <button type="submit" class="btn btn-black btn-full">CREATE ACCOUNT</button>
    </form>
    <div class="account-form-footer">
      Already have an account? <a href="#" id="go-login-btn">Sign In</a>
    </div>
  `;

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    
    state.user = { name: name, email: email };
    localStorage.setItem('kovr_user', JSON.stringify(state.user));
    updateAccountUI();
    showToast(`Account created: Welcome ${name}!`);
  });

  document.getElementById('go-login-btn').addEventListener('click', (e) => {
    e.preventDefault();
    updateAccountUI();
  });
}

// --- CHECKOUT FLOW ---
function triggerSimulatedCheckout() {
  closeAllDrawers();
  
  const totalItems = state.cart.reduce((acc, item) => acc + item.quantity, 0);
  
  // Render checkout overlays
  const checkoutOverlay = document.createElement('div');
  checkoutOverlay.className = 'checkout-modal';
  checkoutOverlay.innerHTML = `
    <div class="checkout-box" style="animation: fadeInUp 0.4s ease forwards;">
      <div class="checkout-success-icon"><i class="fa-solid fa-circle-check"></i></div>
      <h2>ORDER CONFIRMED</h2>
      <p>Thank you for your purchase. We have received your order containing <strong>${totalItems}</strong> performance apparel items. A confirmation email and tracking link will be delivered shortly.</p>
      <button class="btn btn-black" id="checkout-done-btn">CONTINUE TRAINING</button>
    </div>
  `;

  document.body.appendChild(checkoutOverlay);
  document.body.style.overflow = 'hidden';

  document.getElementById('checkout-done-btn').addEventListener('click', () => {
    // Clear cart
    state.cart = [];
    state.activePromo = null;
    state.promoDiscount = 0;
    localStorage.setItem('kovr_cart', JSON.stringify([]));
    
    // Clean overlay
    document.body.removeChild(checkoutOverlay);
    document.body.style.overflow = '';
    
    // Return to home
    window.location.hash = '#/';
    updateCartUI();
  });
}

// --- GLOBAL TOAST SYSTEM ---
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const msgEl = document.getElementById('toast-message');
  
  if (!toast) return;

  msgEl.innerText = message;
  toast.classList.add('active');

  clearTimeout(state.toastTimeout);
  state.toastTimeout = setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}


// ==========================================
// 7. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Listen for client side hash changes
  window.addEventListener('hashchange', router);
  
  // Set up global interactive menus and overlay drawers
  setupGlobalDOMEvents();
  
  // Rotate top banner announcements
  rotateAnnouncements();
  
  // Run initial route matching
  router();

  // Populate wishlist metrics
  updateWishlistUI();
  updateCartUI();
});
