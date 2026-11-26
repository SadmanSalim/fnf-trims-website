/**
 * FnF Trims Ltd. - Corporate Website Interactive Engine
 * High-performance, accessible, vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initStatsCounter();
  initProductCatalog();
  initModals();
  initRfqHandlers();
  initFactoryLightbox();
  initScrollTop();
});

/* ===================================================================
   1. NAVBAR & NAVIGATION
   =================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header class toggle on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ScrollSpy active link highlighting
    const scrollPos = window.scrollY + 120;
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }
}

/* ===================================================================
   2. LIVE STATS COUNTER ANIMATION
   =================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (!statNumbers.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(el => {
          const target = parseFloat(el.getAttribute('data-target'));
          const suffix = el.getAttribute('data-suffix') || '';
          const prefix = el.getAttribute('data-prefix') || '';
          const isDecimal = target % 1 !== 0;
          let current = 0;
          const duration = 2000;
          const stepTime = 30;
          const steps = duration / stepTime;
          const increment = target / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.innerHTML = `${prefix}${isDecimal ? current.toFixed(1) : Math.floor(current)}<span>${suffix}</span>`;
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-strip');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* ===================================================================
   3. PRODUCT CATALOG FILTER & SEARCH
   =================================================================== */
// Product dataset matching the complete PDF specifications
const productDatabase = [
  {
    id: 'woven-labels',
    title: 'High-Definition Woven Labels',
    category: 'woven',
    categoryName: 'Woven Labels',
    image: 'assets/images/cat_woven_labels.jpg',
    excerpt: 'Damask, satin, taffeta, and high-density woven brand labels with ultra-soft sonic cut edges.',
    specs: {
      'Yarn Types': '100% Recycled Polyester (GRS), Organic Cotton, Metallic Lurex',
      'Weave Density': 'Up to 120 picks/inch high definition',
      'Edge Finishing': 'Ultrasonic soft cut, end fold, miter fold, center fold',
      'Certifications': 'OEKO-TEX Standard 100, GRS Certified',
      'Capacity': '5 Million pieces / month'
    }
  },
  {
    id: 'poly-bags-sec',
    title: 'SEC Poly Industry - Garment Poly Bags',
    category: 'polybags',
    categoryName: 'SEC Poly Industry',
    image: 'assets/images/cat_poly_bags.jpg',
    excerpt: 'State-of-the-art poly bags with multi-lingual safety warnings, self-adhesive seals, and gussets.',
    specs: {
      'Material': 'GRS Recycled LDPE, Virgin PP, D2W Biodegradable',
      'Sealing': 'Permanent glue tape, resealable lip, zipper lock, slider',
      'Printing': 'Up to 8-color flexographic printing with child safety warnings',
      'Certifications': 'Global Recycled Standard (GRS), REACH, RoHS',
      'Sister Concern': 'SEC Poly Industry (Dedicated automated facility)'
    }
  },
  {
    id: 'paper-packaging',
    title: 'Luxury Hangtags & Swing Tickets',
    category: 'paper',
    categoryName: 'Paper Packaging',
    image: 'assets/images/cat_paper_packaging.jpg',
    excerpt: 'FSC-certified paper hang tags, price tickets, booklet tags with gold foil, debossing & eyelets.',
    specs: {
      'Stock Range': '250gsm to 1200gsm (Duplex, Grey board, Kraft, FSC Artboard)',
      'Finishing': 'Matte/Gloss lamination, Spot UV, Gold/Silver Hot Foil, Embossing',
      'Stringing': 'Wax cord, organic cotton cord, jute, safety pin, brass eyelet',
      'Certifications': 'FSC Certified (FSC C233338), Recycled Kraft',
      'Applications': 'Garments, Denim, Luxury Knitwear, Footwear'
    }
  },
  {
    id: 'leather-patches',
    title: 'Genuine PU & Leather Patches',
    category: 'patches',
    categoryName: 'PU & Leather Patches',
    image: 'assets/images/cat_leather_patches.jpg',
    excerpt: 'Distressed vintage denim back patches, genuine leather badges, micro-fiber & vegan PU labels.',
    specs: {
      'Materials': 'Real Leather, Vegan PU, Jacron Washable Paper, Suede',
      'Craft': 'Deep Heat Debossing, Laser engraving, Metallic rivets, Stitched border',
      'Durability': 'High wash fastness (Industrial enzyme stone-wash resistant)',
      'Certifications': 'OEKO-TEX Standard 100 Class I, Heavy Metal Free',
      'Applications': 'Denim jeans, jackets, outerwear, headwear'
    }
  },
  {
    id: 'printed-labels',
    title: 'Care & Content Printable Labels',
    category: 'woven',
    categoryName: 'Printable Labels',
    image: 'assets/images/cat_printed_labels.jpg',
    excerpt: 'Razor-sharp rotary and thermal printed fabric wash care labels in satin, nylon taffeta, and cotton.',
    specs: {
      'Substrates': 'Polyester Satin (single/double face), Nylon Taffeta, Organic Cotton Tape',
      'Printing': 'Multi-color rotary screen printing, Thermal barcode & variable QR data',
      'Wash Fastness': 'Tested to withstand 60°C home wash and industrial dry cleaning',
      'Certifications': 'OEKO-TEX Standard 100 (Safe for baby wear)',
      'Applications': 'Care labels, size pips, barcode tags, composition labels'
    }
  },
  {
    id: 'heat-seal-labels',
    title: 'Tagless Heat Seal Transfer Labels',
    category: 'heatseal',
    categoryName: 'Heat Seal Labels',
    image: 'assets/images/cat_heat_seal.jpg',
    excerpt: 'Zero-friction tagless neck transfers and reflective sportswear heat seal logos for next-to-skin comfort.',
    specs: {
      'Types': 'Eco Silicone transfer, Reflective high-visibility, Plastisol, Foil transfer',
      'Application Temp': '135°C - 150°C, 10 - 15 seconds dwell time',
      'Elasticity': 'High stretch recovery (ideal for athletic & swimwear)',
      'Testing': 'Oeko-Tex Standard 100 compliant, skin friendly, zero irritation',
      'Applications': 'Activewear, underwear, performance jerseys, sportswear'
    }
  },
  {
    id: 'corrugated-carton',
    title: 'Export Corrugated Master Cartons',
    category: 'paper',
    categoryName: 'Cartons & Packaging',
    image: 'assets/images/cat_cartons.jpg',
    excerpt: 'Heavy-duty 3-ply, 5-ply, and 7-ply corrugated shipping cartons engineered for international apparel export.',
    specs: {
      'Board Types': 'Kraft-liner, Semi-chemical fluting, Test-liner (FSC Certified)',
      'Bursting Strength': 'Exceeds ASTM & TAPPI export transit standards',
      'Printing': 'Water-based flexo printing with barcode and handling markers',
      'Certifications': 'FSC Recycled, 100% Biodegradable & Recyclable',
      'Applications': 'Bulk garment shipping, retail display master boxes'
    }
  },
  {
    id: 'tapes-elastics',
    title: 'Jacquard Elastic & Specialized Tapes',
    category: 'tapes',
    categoryName: 'Tapes & Elastics',
    image: 'assets/images/cat_woven_labels.jpg',
    excerpt: 'Custom woven jacquard elastics, herringbone twill tape, grosgrain tape, drawstrings, and cord stoppers.',
    specs: {
      'Product Lines': 'Jacquard Elastic, Twill Tape, Herringbone Tape, Grosgrain, Canvas Tape, Twill Belt',
      'Accessories': 'Drawstrings with silicone/metal dipped aglets, rubber badges, stoppers',
      'Composition': 'High-stretch Spandex/Polyester, 100% Combed Cotton, GRS Recycled Yarn',
      'Certifications': 'OEKO-TEX Standard 100 Class I',
      'Sister Concern': 'Expert Trims Ltd.'
    }
  }
];

function initProductCatalog() {
  const productsGrid = document.querySelector('.products-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.querySelector('.catalog-search-input');

  if (!productsGrid) return;

  function renderProducts(items) {
    if (items.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;">
          <i class="fas fa-search" style="font-size: 2.5rem; color: var(--gold-primary); margin-bottom: 1rem;"></i>
          <h4 style="font-size: 1.3rem; margin-bottom: 0.5rem;">No items found</h4>
          <p style="color: var(--text-muted);">Try a different keyword or reset filters to view all products.</p>
        </div>
      `;
      return;
    }

    productsGrid.innerHTML = items.map(p => `
      <div class="product-card" data-category="${p.category}" data-id="${p.id}">
        <div class="product-card-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="product-tag-pill">${p.categoryName}</span>
          <button class="product-zoom-btn" title="Quick View" onclick="openProductModal('${p.id}')">
            <i class="fas fa-expand-alt"></i>
          </button>
        </div>
        <div class="product-card-body">
          <h4 class="product-card-title">${p.title}</h4>
          <p class="product-card-features">${p.excerpt}</p>
          <div class="product-specs-list">
            <span class="spec-badge"><i class="fas fa-check-circle" style="color:var(--gold-primary);"></i> Certified</span>
            <span class="spec-badge"><i class="fas fa-leaf" style="color:var(--eco-primary);"></i> Eco-Friendly</span>
            <span class="spec-badge"><i class="fas fa-globe" style="color:#60a5fa;"></i> Global Export</span>
          </div>
          <div class="product-card-footer">
            <button class="inquire-btn" onclick="openQuickInquiry('${p.title}')">
              <i class="fas fa-file-invoice"></i> Request Quote
            </button>
            <button class="btn btn-outline-subtle btn-sm" onclick="openProductModal('${p.id}')">
              Details
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Initial render
  renderProducts(productDatabase);

  // Filter tab buttons
  let currentFilter = 'all';
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  // Search input filter
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      applyFilters();
    });
  }

  function applyFilters() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filtered = productDatabase.filter(p => {
      const matchesCategory = (currentFilter === 'all') || (p.category === currentFilter);
      const matchesSearch = !query || 
        p.title.toLowerCase().includes(query) || 
        p.excerpt.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    renderProducts(filtered);
  }
}

/* ===================================================================
   4. PRODUCT DETAILS MODAL
   =================================================================== */
function initModals() {
  const modalOverlay = document.getElementById('productModal');
  const closeBtn = document.getElementById('closeProductModal');

  if (closeBtn && modalOverlay) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('open');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        modalOverlay.classList.remove('open');
      }
    });
  }
}

window.openProductModal = function(id) {
  const product = productDatabase.find(p => p.id === id);
  if (!product) return;

  const modal = document.getElementById('productModal');
  const modalImg = document.getElementById('modalProductImg');
  const modalCat = document.getElementById('modalProductCat');
  const modalTitle = document.getElementById('modalProductTitle');
  const modalDesc = document.getElementById('modalProductDesc');
  const modalSpecs = document.getElementById('modalProductSpecs');
  const modalRfqBtn = document.getElementById('modalProductRfqBtn');

  if (modalImg) modalImg.src = product.image;
  if (modalCat) modalCat.textContent = product.categoryName;
  if (modalTitle) modalTitle.textContent = product.title;
  if (modalDesc) modalDesc.textContent = product.excerpt;

  if (modalSpecs) {
    modalSpecs.innerHTML = Object.entries(product.specs).map(([k, v]) => `
      <tr>
        <td>${k}</td>
        <td>${v}</td>
      </tr>
    `).join('');
  }

  if (modalRfqBtn) {
    modalRfqBtn.onclick = () => {
      modal.classList.remove('open');
      openQuickInquiry(product.title);
    };
  }

  modal.classList.add('open');
};

/* ===================================================================
   5. RFQ (REQUEST FOR QUOTE) & WHATSAPP / EMAIL GENERATOR
   =================================================================== */
function initRfqHandlers() {
  const rfqForm = document.getElementById('rfqForm');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppRfq');
  const sendEmailBtn = document.getElementById('sendEmailRfq');

  function getFormData() {
    const fullName = document.getElementById('rfqName')?.value.trim() || 'Buyer / Merchandiser';
    const company = document.getElementById('rfqCompany')?.value.trim() || 'Garments / Apparel Brand';
    const email = document.getElementById('rfqEmail')?.value.trim() || 'N/A';
    const phone = document.getElementById('rfqPhone')?.value.trim() || 'N/A';
    const product = document.getElementById('rfqProductSelect')?.value || 'Garment Accessories';
    const quantity = document.getElementById('rfqQuantity')?.value.trim() || '10,000 pcs';
    const notes = document.getElementById('rfqNotes')?.value.trim() || 'Need pricing, lead time, and sample kit.';
    
    // Checked certs
    const certs = [];
    if (document.getElementById('certOeko')?.checked) certs.push('OEKO-TEX 100');
    if (document.getElementById('certFsc')?.checked) certs.push('FSC Certified');
    if (document.getElementById('certGrs')?.checked) certs.push('GRS (Global Recycled)');

    return {
      fullName,
      company,
      email,
      phone,
      product,
      quantity,
      certs: certs.length ? certs.join(', ') : 'Standard Eco Compliance',
      notes
    };
  }

  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const d = getFormData();
      const text = `*New RFQ from Website - FnF Trims Ltd.*%0A` +
        `-----------------------------------------%0A` +
        `*Client:* ${encodeURIComponent(d.fullName)} (${encodeURIComponent(d.company)})%0A` +
        `*Contact:* ${encodeURIComponent(d.email)} | ${encodeURIComponent(d.phone)}%0A` +
        `*Product Inquired:* ${encodeURIComponent(d.product)}%0A` +
        `*Estimated Quantity:* ${encodeURIComponent(d.quantity)}%0A` +
        `*Required Certifications:* ${encodeURIComponent(d.certs)}%0A` +
        `*Requirements:* ${encodeURIComponent(d.notes)}%0A` +
        `-----------------------------------------%0A` +
        `Please send technical catalogue and FOB quotation.`;

      const whatsappUrl = `https://wa.me/8801795078210?text=${text}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const d = getFormData();
      const subject = encodeURIComponent(`B2B RFQ & Sample Request: ${d.product} - ${d.company}`);
      const body = encodeURIComponent(
        `Dear FnF Trims Sales Team,\n\n` +
        `We are requesting a formal quotation and sample kit for the following requirements:\n\n` +
        `Company: ${d.company}\n` +
        `Contact Person: ${d.fullName}\n` +
        `Email: ${d.email}\n` +
        `Phone: ${d.phone}\n` +
        `Product: ${d.product}\n` +
        `Estimated Order Quantity: ${d.quantity}\n` +
        `Certifications Required: ${d.certs}\n` +
        `Project Notes:\n${d.notes}\n\n` +
        `Factory Address Reference: Bamnartek Main Road, Turag, Dhaka-1230, Bangladesh.\n\n` +
        `Thank you,\n${d.fullName}`
      );
      window.location.href = `mailto:info@fnftrims.com,tariq@fnftrims.com?subject=${subject}&body=${body}`;
    });
  }

  if (rfqForm) {
    rfqForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Default to WhatsApp trigger
      sendWhatsAppBtn.click();
    });
  }
}

window.openQuickInquiry = function(productTitle) {
  const rfqSection = document.getElementById('quote');
  const productSelect = document.getElementById('rfqProductSelect');
  
  if (rfqSection) {
    rfqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (productSelect) {
    // Select option if matches or set custom value
    let found = false;
    for (let i = 0; i < productSelect.options.length; i++) {
      if (productSelect.options[i].text.toLowerCase().includes(productTitle.toLowerCase()) ||
          productTitle.toLowerCase().includes(productSelect.options[i].text.toLowerCase())) {
        productSelect.selectedIndex = i;
        found = true;
        break;
      }
    }
  }

  const notesEl = document.getElementById('rfqNotes');
  if (notesEl) {
    notesEl.value = `Interested in ordering/sample pack for: ${productTitle}. Please provide unit pricing for bulk run.`;
  }
};

/* ===================================================================
   6. FACTORY LIGHTBOX
   =================================================================== */
function initFactoryLightbox() {
  const factoryCards = document.querySelectorAll('.factory-img-card');
  factoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const title = card.querySelector('h5')?.textContent || 'FnF Trims Manufacturing Complex';
      if (!img) return;

      // Simple elegant overlay
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.background = 'rgba(0,0,0,0.92)';
      overlay.style.display = 'flex';
      overlay.style.flexDirection = 'column';
      overlay.style.alignItems = 'center';
      overlay.style.justifyContent = 'center';
      overlay.style.zIndex = '3000';
      overlay.style.cursor = 'zoom-out';
      overlay.style.padding = '2rem';

      overlay.innerHTML = `
        <div style="position:relative; max-width: 900px; max-height: 80vh; text-align: center;">
          <img src="${img.src}" style="max-width: 100%; max-height: 75vh; border-radius: 8px; border: 1px solid #d4af37; box-shadow: 0 0 30px rgba(212,175,55,0.3);" />
          <h4 style="color: #ffffff; margin-top: 1rem; font-family: 'Outfit', sans-serif;">${title}</h4>
          <p style="color: #d4af37; font-size: 0.9rem;">Bamnartek Main Road, Turag, Dhaka-1230, Bangladesh</p>
        </div>
      `;

      overlay.addEventListener('click', () => {
        document.body.removeChild(overlay);
      });

      document.body.appendChild(overlay);
    });
  });
}

/* ===================================================================
   7. BACK TO TOP
   =================================================================== */
function initScrollTop() {
  const scrollBtn = document.querySelector('.scroll-top-btn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
