/**
 * GS Dream Events — Main JavaScript
 * Handles:
 *  - Mobile Navigation Drawer
 *  - Hero Multi-Slide Carousel + Floating Petals
 *  - Video Reel Sound Toggle & Playback Safety
 *  - Scroll Reveal Animations (IntersectionObserver)
 *  - Services Catalog (Filter, Search, Quick View Modal, WhatsApp URL encoding)
 *  - Rotating Client Reviews Preview (Home)
 *  - Event Gallery Filter (Reviews Page)
 *  - FAQ Smooth Accordion
 *  - Direct-to-WhatsApp Enquiry Form (Contact Page)
 */

function getActiveWhatsAppNumber() {
  if (window.GSCms) {
    return window.GSCms.getCmsData().brand.whatsappNumber || '919718392257';
  }
  return '919718392257';
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${getActiveWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

function getActiveServicesData() {
  if (window.GSCms) {
    return window.GSCms.getCmsData().services || SERVICES_DATA;
  }
  return SERVICES_DATA;
}

/* ==========================================================================
   1. Service Catalog Data (12 Luxury Services, NO PRICES)
   ========================================================================== */
const SERVICES_DATA = [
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
];

/* ==========================================================================
   2. DOM Ready Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (window.GSCms) {
    window.GSCms.hydratePagesFromCms();
  }
  initMobileNav();
  initHeroSlider();
  initHeroPetals();
  initVideoReel();
  initScrollReveal();
  initServicesCatalog();
  initHomeReviewsRotator();
  initGalleryFilter();
  initFaqAccordion();
  initContactWhatsAppForm();
});

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

/* ---------- Hero Multi-Slide Carousel ---------- */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function goToSlide(index) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function startAutoPlay() {
    stopAutoPlay();
    timer = setInterval(() => goToSlide(current + 1), 5800);
  }

  function stopAutoPlay() {
    if (timer) clearInterval(timer);
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
      startAutoPlay();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(current - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(current + 1);
      startAutoPlay();
    });
  }

  startAutoPlay();
}

/* ---------- Subtle Floating Petals in Hero ---------- */
function initHeroPetals() {
  const container = document.getElementById('heroPetals');
  if (!container) return;

  const petalCount = 14;
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${9 + Math.random() * 9}s`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    petal.style.transform = `scale(${0.65 + Math.random() * 0.7})`;
    container.appendChild(petal);
  }
}

/* ---------- Video Reel Sound Toggle ---------- */
function initVideoReel() {
  const video = document.getElementById('bridalReelVideo');
  const soundBtn = document.getElementById('reelSoundToggle');
  if (!video || !soundBtn) return;

  soundBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    soundBtn.innerHTML = video.muted
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
    soundBtn.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
  });
}

/* ---------- Scroll Reveal (IntersectionObserver) ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(el => observer.observe(el));
}

/* ---------- E-Commerce Styled Services Catalog (services.html) ---------- */
function initServicesCatalog() {
  const grid = document.getElementById('servicesCatalogGrid');
  if (!grid) return;

  const filterBtns = document.querySelectorAll('.filter-pill[data-category]');
  const searchInput = document.getElementById('serviceSearchInput');
  const emptyState = document.getElementById('servicesEmptyState');

  let activeCategory = 'All';
  let searchQuery = '';

  function renderCards() {
    const filtered = getActiveServicesData().filter(service => {
      const matchCat = activeCategory === 'All' || service.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.shortDesc.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    grid.innerHTML = filtered
      .map(service => {
        const waMsg = `Hello! I want event management services for ${service.name}.`;
        const waUrl = buildWhatsAppUrl(waMsg);
        return `
          <article class="service-card reveal visible" data-service-id="${service.id}">
            <div class="service-card-media" data-quick-view="${service.id}">
              <img src="${service.image}" alt="${service.name} — GS Dream Events" loading="lazy">
              <span class="service-category-tag">${service.category}</span>
              <span class="service-quick-view-hint"><i class="fa-regular fa-eye"></i> Quick View</span>
            </div>
            <div class="service-card-body">
              <span class="quote-badge"><i class="fa-solid fa-crown"></i> Custom Quote Available</span>
              <h3 class="service-card-title" data-quick-view="${service.id}">${service.name}</h3>
              <p class="service-card-desc">${service.shortDesc}</p>
              <ul class="service-highlights-list">
                ${service.highlights
                  .slice(0, 3)
                  .map(h => `<li><i class="fa-solid fa-sparkles"></i> ${h}</li>`)
                  .join('')}
              </ul>
              <div class="service-card-actions">
                <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-gold">
                  <i class="fa-solid fa-calendar-check"></i> Book Now
                </a>
                <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp" title="Chat on WhatsApp for ${service.name}">
                  <i class="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    // Bind Quick View triggers
    grid.querySelectorAll('[data-quick-view]').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-quick-view');
        openServiceModal(id);
      });
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      renderCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderCards();
    });
  }

  // Support deep link e.g. services.html?category=Weddings+%26+Pre-Wedding
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category');
  if (urlCat) {
    const matchBtn = Array.from(filterBtns).find(
      b => b.getAttribute('data-category').toLowerCase() === urlCat.toLowerCase()
    );
    if (matchBtn) {
      filterBtns.forEach(b => b.classList.remove('active'));
      matchBtn.classList.add('active');
      activeCategory = matchBtn.getAttribute('data-category');
    }
  }

  renderCards();
  initServiceModal();
}

function initServiceModal() {
  const backdrop = document.getElementById('serviceQuickModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!backdrop) return;

  const closeModal = () => backdrop.classList.remove('open');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });
}

function openServiceModal(serviceId) {
  const service = getActiveServicesData().find(s => s.id === serviceId);
  const backdrop = document.getElementById('serviceQuickModal');
  if (!service || !backdrop) return;

  document.getElementById('modalImg').src = service.image;
  document.getElementById('modalImg').alt = service.name;
  document.getElementById('modalCategory').textContent = service.category;
  document.getElementById('modalTitle').textContent = service.name;
  document.getElementById('modalDesc').textContent = service.shortDesc;
  document.getElementById('modalDeliverables').textContent = service.deliverables;

  const listEl = document.getElementById('modalHighlights');
  listEl.innerHTML = service.highlights
    .map(h => `<li><i class="fa-solid fa-check"></i> ${h}</li>`)
    .join('');

  const waUrl = buildWhatsAppUrl(`Hello! I want event management services for ${service.name}.`);
  document.getElementById('modalWhatsAppBtn').href = waUrl;

  backdrop.classList.add('open');
}

/* ---------- Home Page Rotating Reviews Preview ---------- */
function initHomeReviewsRotator() {
  const container = document.getElementById('homeReviewsGrid');
  if (!container) return;

  const allReviews = (window.GSCms && window.GSCms.getCmsData().reviews.length)
    ? window.GSCms.getCmsData().reviews
    : [
    {
      text: '"GS Dream Events turned my sister’s bridal entry into pure magic. The rose-petal aisle, cold pyros, and blush floral chadar left every guest speechless."',
      name: 'Aarav & Meher Sharma',
      loc: 'Preet Vihar, Delhi',
      tag: 'Wedding & Bridal Entry'
    },
    {
      text: '"From our sunlit marigold Haldi to the grand Reception stage, their team handled every tiny detail with warmth and punctuality. Zero stress for our family!"',
      name: 'Rohan & Kritika Kapoor',
      loc: 'Chattarpur Farmhouse, Delhi NCR',
      tag: 'Haldi & Reception'
    },
    {
      text: '"Our Nikah décor was exactly the ivory-blush dream we envisioned—graceful, modest, and regal. Truly the most trusted planners in East Delhi since 1999."',
      name: 'Zoya & Farhan Khan',
      loc: 'Shahdara, New Delhi',
      tag: 'Nikah Ceremony'
    },
    {
      text: '"Planned a surprise 50th anniversary dinner in just 48 hours! The candlelight pathway and floral backdrop made my parents cry happy tears."',
      name: 'Neha Verma',
      loc: 'Indirapuram, NCR',
      tag: 'Surprise Anniversary'
    },
    {
      text: '"We hired GS Dream Events for our annual corporate awards gala in Noida. Crisp branding, flawless AV timing, and gorgeous gala tablescapes."',
      name: 'Vikram Malhotra',
      loc: 'Noida Sector 62',
      tag: 'Corporate Gala'
    },
    {
      text: '"My daughter’s 1st birthday looked straight out of a fairytale. Pastel balloon arches, custom props, and super polite setup crew."',
      name: 'Priya & Siddharth Jain',
      loc: 'Vivek Vihar, Delhi',
      tag: 'Birthday Party'
    }
  ];

  let offset = 0;
  function renderBatch() {
    const batch = [
      allReviews[offset % allReviews.length],
      allReviews[(offset + 1) % allReviews.length],
      allReviews[(offset + 2) % allReviews.length]
    ];
    container.innerHTML = batch
      .map(
        r => `
      <div class="review-card">
        <div>
          <div class="review-stars">
            <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
          </div>
          <p class="review-text">${r.text}</p>
        </div>
        <div class="review-author">
          <div>
            <div class="review-author-name">${r.name}</div>
            <div class="review-author-loc">${r.loc}</div>
          </div>
          <span class="review-tag">${r.tag}</span>
        </div>
      </div>`
      )
      .join('');
  }

  renderBatch();
  setInterval(() => {
    offset = (offset + 3) % allReviews.length;
    renderBatch();
  }, 6500);
}

/* ---------- Reviews Page Gallery Filter ---------- */
function initGalleryFilter() {
  const buttons = document.querySelectorAll('.gallery-filter-btn');
  const items = document.querySelectorAll('.gallery-item[data-gallery]');
  if (!buttons.length || !items.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      items.forEach(item => {
        const cat = item.getAttribute('data-gallery');
        item.style.display = filter === 'all' || cat === filter ? 'block' : 'none';
      });
    });
  });
}

/* ---------- FAQ Accordion ---------- */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      items.forEach(other => {
        other.classList.remove('open');
        const otherAns = other.querySelector('.faq-answer');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ---------- Contact Page Direct-to-WhatsApp Form ---------- */
function initContactWhatsAppForm() {
  const form = document.getElementById('whatsappEnquiryForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('inqName').value.trim();
    const phone = document.getElementById('inqPhone').value.trim();
    const eventType = document.getElementById('inqEventType').value;
    const eventDate = document.getElementById('inqDate').value;
    const guests = document.getElementById('inqGuests').value.trim();
    const notes = document.getElementById('inqNotes').value.trim();

    const lines = [
      `Hello! I want event management services from GS Dream Events.`,
      ``,
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Event Type:* ${eventType}`,
      eventDate ? `*Event Date:* ${eventDate}` : null,
      guests ? `*Estimated Guests:* ${guests}` : null,
      notes ? `*Notes:* ${notes}` : null
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  });
}
