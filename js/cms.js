/**
 * GS Dream Events — Shared Client-Side CMS Store (js/cms.js)
 * Powers live editing from admin.html across all 7 HTML pages via localStorage,
 * with Export/Import JSON and Reset to Defaults.
 */

const CMS_STORAGE_KEY = 'gs_dream_events_cms_v1';
const ADMIN_PASS_KEY = 'gs_dream_events_admin_pass';

const DEFAULT_CMS_DATA = {
  brand: {
    name: 'GS Dream Events',
    tagline: 'Crafting Timeless Celebrations Since 1999',
    subLabel: 'Since 1999 • New Delhi',
    phone: '+91 9718392257',
    whatsappNumber: '919718392257',
    whatsappDefaultMsg: 'Hello! I want event management services',
    address: 'B-11, 4th Floor, Yamuna Trade Plaza, Subhash Park Extension, Shahdara, Delhi – 110032',
    serviceArea: 'Shahdara, Delhi NCR & Destination Events (Pan-India)',
    instagram: 'https://instagram.com/gsdreamevents',
    facebook: 'https://facebook.com/gsdreamevents'
  },
  home: {
    slides: [
      {
        badge: 'Crafting Timeless Celebrations Since 1999',
        title: 'Grand Royal Weddings & Bridal Entries',
        subtitle: 'Rose-petal aisles, sparkling cold pyro fountains, floral phoolon ki chadar, and warm golden chandeliers—choreographed to perfection.'
      },
      {
        badge: 'Pre-Wedding Couture Décor',
        title: 'Dreamy Haldi, Mehendi & Roka Setups',
        subtitle: 'Sun-kissed marigold curtains, pastel blush drapes, ornate brass urlis, and shimmering fairy-light canopies across Delhi NCR.'
      },
      {
        badge: 'Regal Ivory & Blush Aesthetics',
        title: 'Intimate Receptions & Nikah Décor',
        subtitle: 'Velvet royal stages, ivory-blush floral partitions, crystal chandeliers, and serene candlelight ambience crafted for your forever.'
      },
      {
        badge: 'Milestones & Corporate Galas',
        title: 'Luxury Birthdays, Surprises & Galas',
        subtitle: 'Pearl & champagne-gold balloon arches, custom neon accents, and curated candlelit tablescapes for unforgettable milestones.'
      }
    ],
    videoTitle: 'Watch How We Turn Sacred Moments Into Living Fairytales',
    videoDesc: 'From the moment the shehnai swells to the final sparkle of cold pyro fountains, GS Dream Events orchestrates lighting, florals, and timing down to the second—so your family simply lives the moment.',
    chapters: [
      {
        num: 'Chapter I',
        title: 'The Dream',
        text: 'It starts with a single conversation over WhatsApp or at our Shahdara studio. We listen to your traditions, guest count, venue vibe, and the exact feeling you want your loved ones to experience.'
      },
      {
        num: 'Chapter II',
        title: 'The Design',
        text: 'Our designers curate custom moodboards—blending pearl white, blush pink, champagne gold, or vibrant marigolds—selecting fresh blooms, chandeliers, furniture, and lighting tailored to your budget.'
      },
      {
        num: 'Chapter III',
        title: 'The Grand Celebration',
        text: 'On the big day, our on-site production crew completes setup hours ahead of schedule. From bridal entry pyros to hospitality, you enjoy every hug and dance stress-free.'
      }
    ],
    legacy: [
      { value: '25+ Years', label: 'Of Excellence (Since 1999)' },
      { value: '2,000+', label: 'Celebrations Crafted' },
      { value: '100%', label: 'Bespoke Décor & Themes' },
      { value: 'Pan-India', label: 'Delhi NCR & Destination' }
    ]
  },
  about: {
    visionTitle: 'To Make Every Milestone Effortlessly Unforgettable',
    visionText: 'We envision a world where families never miss a single laugh, ritual, or dance worrying about vendors, florals, or lighting. Every bride, groom, parent, and host deserves to be a guest at their own celebration.',
    missionTitle: 'Bespoke Beauty Delivered With Punctuality & Warmth',
    missionText: 'From intimate home Rokas in East Delhi to grand destination weddings across India, our mission is to craft cohesive, camera-ready environments using fresh florals, safe pyrotechnics, and transparent coordination.',
    leadershipQuote: '“When we founded GS Dream Events in 1999, our belief was simple: an event is not just flowers and fabric—it is a family’s pride, a parent’s blessing, and a couple’s first memory together. More than 25 years later, that same devotion guides every single stage we build.”'
  },
  services: [
    {
      id: 'birthday-parties',
      name: 'Birthday Parties',
      category: 'Parties & Milestones',
      image: 'assets/hero-birthday-gala.jpg',
      shortDesc: 'Themed luxury kids & milestone adult birthdays with organic balloon garlands, custom backdrops, and curated dessert tables.',
      highlights: [
        'Custom 3D theme backdrops & neon signage',
        'Organic pearl & champagne gold balloon arches',
        'Cake pedestal styling & return-gift corners',
        'Magician, anchor & kids activity coordination'
      ],
      deliverables: 'Full venue transformation, themed welcome board, stage backdrop, balloon installations, table centerpieces, and ambient uplighting.'
    },
    {
      id: 'receptions',
      name: 'Receptions',
      category: 'Weddings & Pre-Wedding',
      image: 'assets/hero-nikah-reception.jpg',
      shortDesc: 'Grand floral stages, crystal chandelier lounges, red-carpet welcomes, and warm LED ambient lighting for unforgettable evenings.',
      highlights: [
        'Grand floral & velvet couple stage',
        'Crystal chandelier & candlelit lounge zones',
        'Red-carpet / mirror aisle welcome',
        'Warm golden LED wash & truss lighting'
      ],
      deliverables: 'Bespoke reception stage design, couple royal sofa, VIP family seating, floral entrance gate, and synchronized ambient lighting.'
    },
    {
      id: 'nikah-ceremonies',
      name: 'Nikah Ceremonies',
      category: 'Weddings & Pre-Wedding',
      image: 'assets/hero-nikah-reception.jpg',
      shortDesc: 'Elegant ivory-blush floral partitions, royal seating, and minimalist champagne-gold calligraphy aesthetics.',
      highlights: [
        'Ivory & blush floral Nikah partition (Purdah)',
        'Minimalist champagne gold calligraphy signage',
        'Royal tufted seating & low bolster lounges',
        'Fragrant mogra & rose petal accents'
      ],
      deliverables: 'Custom Nikah stage & floral curtain partition, bride & groom seating, welcome mirror signage, and soft candlelight aisle styling.'
    },
    {
      id: 'roka-ceremonies',
      name: 'Roka Ceremonies',
      category: 'Weddings & Pre-Wedding',
      image: 'assets/service-mandap-decor.jpg',
      shortDesc: 'Intimate pastel drawing-room or banquet makeovers with curated ring platter corners and fresh floral arches.',
      highlights: [
        'Pastel blush & ivory fresh floral arch',
        'Custom Roka welcome easel & backdrop',
        'Dedicated shagun & ring platter display corner',
        'Intimate family photo-op seating'
      ],
      deliverables: 'Home or banquet Roka makeover, fresh flower backdrop, shagun display table styling, and warm fairy light accents.'
    },
    {
      id: 'haldi-celebrations',
      name: 'Haldi Celebrations',
      category: 'Weddings & Pre-Wedding',
      image: 'assets/hero-haldi-mehendi.jpg',
      shortDesc: 'Sun-kissed marigold & floral umbrellas, ornate brass props, photo booths, and vibrant flowing drapes.',
      highlights: [
        'Fresh marigold & jasmine floral curtains',
        'Brass urli bowls & traditional Haldi seating',
        'Floral umbrellas & quirky photo booths',
        'Vibrant yellow, blush & ivory canopy drapes'
      ],
      deliverables: 'Courtyard or terrace Haldi setup, bride/groom Haldi chowki & floral backdrop, brass props, and cheerful daytime draping.'
    },
    {
      id: 'mehendi-sangeet',
      name: 'Mehendi & Sangeet',
      category: 'Weddings & Pre-Wedding',
      image: 'assets/hero-haldi-mehendi.jpg',
      shortDesc: 'Bohemian lounge seating, shimmering fairy light canopies, high-energy stage lighting, and DJ setup coordination.',
      highlights: [
        'Boho-royal gadda & cushion lounge seating',
        'Overhead fairy light & floral canopy',
        'High-energy Sangeet stage & LED backdrop',
        'DJ, sound & dance-floor truss lighting'
      ],
      deliverables: 'Mehendi artist corner, vibrant tassel & floral photo booth, Sangeet performance stage, and full sound & lighting setup.'
    },
    {
      id: 'surprise-parties',
      name: 'Surprise Parties',
      category: 'Parties & Milestones',
      image: 'assets/hero-birthday-gala.jpg',
      shortDesc: 'Romantic rooftop or room setups with candlelight pathways, custom neon signage, and luxury flower bouquets.',
      highlights: [
        'Candlelight & rose-petal pathway',
        'Custom "Marry Me" / "Happy Birthday" neon',
        'Canopy tent & fairy light styling',
        'Fast 4–6 hour discreet setup turnaround'
      ],
      deliverables: 'Complete surprise reveal styling for rooftops, suites, or private lawns with candles, balloons, florals, and keepsake photo corner.'
    },
    {
      id: 'office-corporate-parties',
      name: 'Office & Corporate Parties',
      category: 'Corporate & Social',
      image: 'assets/hero-birthday-gala.jpg',
      shortDesc: 'Annual galas, product launches, award nights, and branded stage backdrops executed with precision.',
      highlights: [
        'Branded stage backdrops & LED walls',
        'Executive gala tablescapes & centerpieces',
        'Red-carpet media wall & registration desk',
        'Audio-visual, podium & award-night flow'
      ],
      deliverables: 'End-to-end corporate event production, branded signage, stage & AV coordination, and hospitality lounge styling.'
    },
    {
      id: 'engagement-ring-ceremony',
      name: 'Engagement / Ring Ceremony',
      category: 'Weddings & Pre-Wedding',
      image: 'assets/service-mandap-decor.jpg',
      shortDesc: 'Dreamy ring-exchange podiums, sparkling cold pyros, mirror walkways, and romantic floral chandeliers.',
      highlights: [
        'Elevated floral ring-exchange podium',
        'Synchronized cold pyro fountains',
        'Reflective mirror walkway with candles',
        'Custom monogrammed couple backdrop'
      ],
      deliverables: 'Grand engagement stage, ring-exchange spotlight setup, mirror aisle, cold pyro cueing, and cocktail table styling.'
    },
    {
      id: 'baby-shower-anniversary',
      name: 'Baby Shower & Anniversary',
      category: 'Parties & Milestones',
      image: 'assets/hero-nikah-reception.jpg',
      shortDesc: 'Soft pastel cradle décor, custom floral name boards, and intimate candlelight anniversary dinners.',
      highlights: [
        'Pastel blush, ivory & mint balloon styling',
        'Custom floral cradle or milestone signage',
        'Candlelit family dining tablescape',
        'Curated Polaroid & blessing-tree corner'
      ],
      deliverables: 'Themed backdrop, welcome signage, dining table floral runners, and cozy photo booth for family milestones.'
    },
    {
      id: 'wedding-decor-bridal-entry',
      name: 'Wedding Décor & Bridal Entry',
      category: 'Weddings & Pre-Wedding',
      image: 'assets/hero-royal-wedding.jpg',
      shortDesc: 'Signature rose-petal aisles, cold pyro fountains, phoolon ki chadar, and royal mandaps crafted to perfection.',
      highlights: [
        'Rose-petal aisle & cold pyro bridal entry',
        'Fresh floral Phoolon Ki Chadar',
        'Royal floral Mandap & varmala stage',
        'Crystal chandeliers & blush-gold draping'
      ],
      deliverables: 'Complete wedding venue décor including entrance gate, varmala stage, royal mandap, bridal entry effects, and dining ambience.'
    },
    {
      id: 'catering-photography-entertainment',
      name: 'Catering, Photography & Entertainment',
      category: 'Add-On Services',
      image: 'assets/service-mandap-decor.jpg',
      shortDesc: 'Curated luxury hospitality, candid wedding photography, live Sufi/acoustic bands, and professional anchor coordination.',
      highlights: [
        'Multi-cuisine luxury catering & live counters',
        'Candid photography & cinematic 4K reels',
        'Live Sufi bands, dhol & celebrity anchors',
        'Seamless single-point vendor management'
      ],
      deliverables: 'End-to-end vendor curation, menu & tasting coordination, photography timeline management, and live entertainment cueing.'
    }
  ],
  reviews: [
    {
      text: '“GS Dream Events turned my sister’s bridal entry into pure magic. The rose-petal aisle, cold pyros, and blush floral chadar left every guest speechless.”',
      name: 'Aarav & Meher Sharma',
      loc: 'Preet Vihar, Delhi',
      tag: 'Bridal Entry'
    },
    {
      text: '“Our Nikah décor was the ivory-blush dream we envisioned—graceful, modest, and regal. Truly the most trusted planners in East Delhi since 1999.”',
      name: 'Zoya & Farhan Khan',
      loc: 'Shahdara, New Delhi',
      tag: 'Nikah'
    },
    {
      text: '“From our sunlit marigold Haldi to the grand Reception stage, their team handled every tiny detail with warmth and punctuality. Zero stress for our family!”',
      name: 'Rohan & Kritika Kapoor',
      loc: 'Chattarpur, Delhi NCR',
      tag: 'Haldi & Reception'
    },
    {
      text: '“My daughter’s 1st birthday looked straight out of a fairytale. Pearl balloon arches, custom props, and a super polite setup crew.”',
      name: 'Priya & Siddharth Jain',
      loc: 'Vivek Vihar, Delhi',
      tag: 'Birthday'
    },
    {
      text: '“Planned a surprise 50th anniversary dinner in just 48 hours! The candlelight pathway and floral backdrop made my parents cry happy tears.”',
      name: 'Neha Verma',
      loc: 'Indirapuram, NCR',
      tag: 'Surprise Party'
    },
    {
      text: '“Hired GS Dream Events for our annual corporate awards gala in Noida. Crisp branding, flawless AV timing, and gorgeous gala tablescapes.”',
      name: 'Vikram Malhotra',
      loc: 'Noida Sector 62',
      tag: 'Corporate Gala'
    }
  ],
  faqs: [
    {
      q: 'How far in advance should we book GS Dream Events?',
      a: 'For weddings, Receptions, and Nikah ceremonies during peak season (October–March), we recommend booking 2 to 6 months in advance to lock your preferred dates and custom florals. For Roka, Haldi, birthdays, and corporate events, 2–4 weeks is ideal.'
    },
    {
      q: 'Why are prices not listed on the website? How do we get a quote?',
      a: 'Every venue size, floral choice (fresh vs. artificial/hybrid), guest count, and lighting requirement is unique. Instead of rigid packages, simply tap Book Now or WhatsApp on any service card to receive a tailored, itemized quote within minutes!'
    },
    {
      q: 'Do you serve only Shahdara, or all of Delhi NCR & destination venues?',
      a: 'Our studio is located in Shahdara, New Delhi, and we serve all of Delhi NCR (East, South, West & Central Delhi, Noida, Gurugram, Ghaziabad, Faridabad) as well as Pan-India destination weddings in Jaipur, Udaipur, Jim Corbett, Rishikesh, and Goa.'
    },
    {
      q: 'Can we customize the color theme or bring our own Pinterest moodboard?',
      a: 'Yes, 100%! Share your Pinterest pins or inspiration photos with us on WhatsApp, and our design team will create a bespoke setup—whether it’s our signature pearl-blush-gold, vibrant marigold Haldi, or modern minimalist Nikah aesthetics.'
    },
    {
      q: 'Are your cold pyro fountains safe for indoor banquet halls and bridal entries?',
      a: 'Absolutely. We use certified, low-smoke, cool-touch cold pyro fountains operated by trained technicians with proper spacing and venue clearance—making them safe for indoor banquet halls, velvet stages, and close-up bridal entries.'
    },
    {
      q: 'Can you arrange last-minute surprise parties or anniversary setups?',
      a: 'Yes! For intimate rooftop dinners, hotel room surprises, or home birthdays across Delhi NCR, our rapid-response décor team can often execute a complete transformation within 24 to 48 hours of confirmation.'
    }
  ]
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getCmsData() {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_CMS_DATA);
    const parsed = JSON.parse(raw);
    return {
      brand: { ...DEFAULT_CMS_DATA.brand, ...(parsed.brand || {}) },
      home: { ...DEFAULT_CMS_DATA.home, ...(parsed.home || {}) },
      about: { ...DEFAULT_CMS_DATA.about, ...(parsed.about || {}) },
      services: Array.isArray(parsed.services) ? parsed.services : deepClone(DEFAULT_CMS_DATA.services),
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : deepClone(DEFAULT_CMS_DATA.reviews),
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : deepClone(DEFAULT_CMS_DATA.faqs)
    };
  } catch (e) {
    return deepClone(DEFAULT_CMS_DATA);
  }
}

function saveCmsData(data) {
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
}

function resetCmsData() {
  localStorage.removeItem(CMS_STORAGE_KEY);
  return deepClone(DEFAULT_CMS_DATA);
}

/**
 * Hydrates shared and page-specific elements from CMS data so any edits
 * made in admin.html appear live across all 7 HTML pages in this browser.
 */
function hydratePagesFromCms() {
  const data = getCmsData();
  const waBase = `https://wa.me/${data.brand.whatsappNumber}?text=${encodeURIComponent(data.brand.whatsappDefaultMsg)}`;

  // 1. Global Header & Brand Elements
  document.querySelectorAll('.brand-logo-script, .footer-brand-name').forEach(el => {
    el.textContent = data.brand.name;
  });
  document.querySelectorAll('.brand-logo-sub').forEach(el => {
    el.textContent = data.brand.subLabel;
  });
  document.querySelectorAll('.floating-whatsapp, .header-book-btn').forEach(el => {
    el.href = waBase;
  });

  // 2. Home Page Hydration
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length && data.home.slides) {
    heroSlides.forEach((slideEl, idx) => {
      const s = data.home.slides[idx];
      if (!s) return;
      const badge = slideEl.querySelector('.hero-badge');
      const title = slideEl.querySelector('.hero-title');
      const sub = slideEl.querySelector('.hero-subtitle');
      if (badge) badge.innerHTML = `<i class="fa-solid fa-sparkles"></i> ${s.badge}`;
      if (title) title.textContent = s.title;
      if (sub) sub.textContent = s.subtitle;
    });
  }

  const videoStory = document.querySelector('.video-story-content');
  if (videoStory) {
    const h3 = videoStory.querySelector('h3');
    const p = videoStory.querySelector('p');
    if (h3) h3.textContent = data.home.videoTitle;
    if (p) p.textContent = data.home.videoDesc;
  }

  const chapterCards = document.querySelectorAll('.chapters-grid .chapter-card');
  if (chapterCards.length && data.home.chapters) {
    chapterCards.forEach((card, idx) => {
      const c = data.home.chapters[idx];
      if (!c) return;
      const num = card.querySelector('.chapter-num');
      const h3 = card.querySelector('h3');
      const p = card.querySelector('p');
      if (num) num.textContent = c.num;
      if (h3) h3.textContent = c.title;
      if (p) p.textContent = c.text;
    });
  }

  const legacyItems = document.querySelectorAll('.legacy-grid .legacy-item');
  if (legacyItems.length && data.home.legacy) {
    legacyItems.forEach((item, idx) => {
      const l = data.home.legacy[idx];
      if (!l) return;
      const h4 = item.querySelector('h4');
      const p = item.querySelector('p');
      if (h4) h4.textContent = l.value;
      if (p) p.textContent = l.label;
    });
  }

  // 3. Reviews Page Hydration (if on reviews.html)
  const reviewsPageGrid = document.getElementById('reviewsPageGrid');
  if (reviewsPageGrid && data.reviews) {
    reviewsPageGrid.innerHTML = data.reviews
      .map(
        r => `
      <article class="review-card reveal visible">
        <div>
          <div class="review-stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
          <p class="review-text">${r.text}</p>
        </div>
        <div class="review-author">
          <div><div class="review-author-name">${r.name}</div><div class="review-author-loc">${r.loc}</div></div>
          <span class="review-tag">${r.tag}</span>
        </div>
      </article>`
      )
      .join('');
  }

  // 4. FAQ Page Hydration (if on faq.html)
  const faqList = document.getElementById('faqPageList');
  if (faqList && data.faqs) {
    faqList.innerHTML = data.faqs
      .map(
        (f, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button class="faq-question">
          <span>${f.q}</span>
          <i class="fa-solid fa-chevron-down"></i>
        </button>
        <div class="faq-answer" ${idx === 0 ? 'style="max-height: 260px;"' : ''}>
          <div class="faq-answer-inner">${f.a}</div>
        </div>
      </div>`
      )
      .join('');
  }
}

window.GSCms = {
  getCmsData,
  saveCmsData,
  resetCmsData,
  hydratePagesFromCms,
  DEFAULT_CMS_DATA,
  ADMIN_PASS_KEY
};
