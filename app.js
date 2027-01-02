(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const SAVED_KEY = 'northcrest_saved_v1';

  // ---------- Header scroll ----------
  const nav = $('#siteNav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile nav ----------
  const burger = $('#burger');
  const mobileNav = $('#mobileNav');
  const toggleMobile = (force) => {
    const open = force ?? !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  };
  burger?.addEventListener('click', () => toggleMobile());
  $$('#mobileNav a').forEach(a => a.addEventListener('click', () => toggleMobile(false)));

  // ---------- Data ----------
  const PROPERTIES = [
    {
      id: 'h1', title: 'The Crestline House', hood: 'Hillcrest',
      address: '42 Crestline Drive, Hillcrest', price: 1285000,
      beds: 5, baths: 4, sqft: 3850, lot: '0.42 ac', year: 2019, type: 'luxury',
      tag: 'Luxury', desc: 'A quiet modern family home with open-plan living, white oak floors and a landscaped garden that catches the evening sun.',
      features: ['Chef kitchen with honed marble', 'Heated pool & terrace', 'Primary suite with walk-in', '3-car garage', 'Smart climate & lighting', 'Home office'],
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: 'h2', title: 'Lakeshore Pavilion', hood: 'Lakeshore',
      address: '118 Lakeview Terrace, Lakeshore', price: 940000,
      beds: 4, baths: 3, sqft: 2900, lot: '0.30 ac', year: 2021, type: 'new',
      tag: 'New Listing', desc: 'Contemporary lakeside home with floor-to-ceiling glass, wide water views and a private deck for long dinners outside.',
      features: ['Lakefront with private dock', 'Floor-to-ceiling glass', 'Solar + battery ready', 'Double-height living room', 'Guest suite downstairs', 'EV charger'],
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: 'h3', title: 'Old Mill Loft', hood: 'Old Mill',
      address: '7 Foundry Mews, Old Mill', price: 615000,
      beds: 3, baths: 2, sqft: 1850, lot: 'N/A', year: 2017, type: 'sale',
      tag: 'For Sale', desc: 'Converted warehouse loft with exposed brick, tall factory windows and a quiet mezzanine study above.',
      features: ['Exposed brick & timber', 'Factory steel windows', 'Mezzanine office', 'Secure parking', 'Walk to cafés & transit', 'Original concrete floors'],
      img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: 'h4', title: 'Cedar Park Retreat', hood: 'Cedar Park',
      address: '204 Cedar Park Road, Cedar Park', price: 1720000,
      beds: 5, baths: 5, sqft: 4600, lot: '0.85 ac', year: 2022, type: 'luxury',
      tag: 'Luxury', desc: 'A secluded estate with mature trees, a long gated drive and a pool house designed for quiet weekends.',
      features: ['Gated 0.85-acre lot', 'Pool house & outdoor kitchen', 'Wine cellar', 'Radiant heated floors', 'Cinema room', 'Mature private garden'],
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: 'h5', title: 'Hillcrest Cottage', hood: 'Hillcrest',
      address: '15 Linden Row, Hillcrest', price: 545000,
      beds: 3, baths: 2, sqft: 1600, lot: '0.18 ac', year: 2015, type: 'sale',
      tag: 'For Sale', desc: 'A charming updated cottage with a wraparound porch, new kitchen and a deep garden that suits kids and dogs.',
      features: ['Updated kitchen', 'Wraparound porch', 'Mature garden', 'Detached studio', 'Walk to schools', 'New roof (2023)'],
      img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: 'h6', title: 'Lakeshore Glass House', hood: 'Lakeshore',
      address: '88 Shoreline Walk, Lakeshore', price: 2250000,
      beds: 6, baths: 6, sqft: 5400, lot: '0.55 ac', year: 2023, type: 'new',
      tag: 'New Listing', desc: 'An architectural statement home with a floating staircase, infinity pool and an uninterrupted line to the lake.',
      features: ['Infinity edge pool', 'Floating steel staircase', 'Private boat slip', 'Full smart-home system', 'Gym & sauna', 'Chef + prep kitchens'],
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ]
    }
  ];

  // ---------- Saved state ----------
  const getSaved = () => {
    try { return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]'); }
    catch { return []; }
  };
  const setSaved = (arr) => {
    localStorage.setItem(SAVED_KEY, JSON.stringify(arr));
    updateSavedUI();
  };
  const isSaved = (id) => getSaved().includes(id);
  const toggleSaved = (id) => {
    const cur = getSaved();
    const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
    setSaved(next);
    return next.includes(id);
  };

  function updateSavedUI() {
    const saved = getSaved();
    const count = saved.length;
    $$('.saved-count').forEach(el => {
      if (el.textContent !== String(count)) {
        el.textContent = count;
        el.classList.remove('bump');
        void el.offsetWidth;
        el.classList.add('bump');
      }
    });
    // refresh tile save buttons
    $$('.tile-save').forEach(btn => {
      const id = btn.dataset.saveId;
      btn.classList.toggle('saved', saved.includes(id));
      btn.textContent = saved.includes(id) ? '♥' : '♡';
    });
    // refresh property modal save button if open
    const propSave = $('#propSaveBtn');
    if (propSave && propSave.dataset.propId) {
      const on = saved.includes(propSave.dataset.propId);
      propSave.classList.toggle('saved', on);
      propSave.textContent = on ? 'Saved ♥' : 'Save Home ♥';
    }
    // drawer list
    const body = $('#savedBody');
    if (body) {
      if (count === 0) {
        body.innerHTML = `<div class="empty-saved">No saved homes yet.<br>Tap the ♡ on any listing to keep it here.</div>`;
      } else {
        body.innerHTML = saved.map(id => {
          const p = PROPERTIES.find(x => x.id === id);
          if (!p) return '';
          return `
            <div class="saved-item">
              <img src="${p.img}" alt="${p.title}">
              <div>
                <h4>${p.title}</h4>
                <span>${p.beds} bd · ${p.baths} ba · ${p.sqft.toLocaleString()} sqft</span>
                <span class="sp">$${p.price.toLocaleString()}</span>
              </div>
              <button class="saved-remove" data-remove="${p.id}">Remove</button>
            </div>
          `;
        }).join('');
      }
    }
  }

  // Drawer controls
  const drawer = $('#savedDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const openSaved = () => {
    drawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    document.body.classList.add('no-scroll');
    updateSavedUI();
  };
  const closeSaved = () => {
    drawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    if (!$('.modal.open')) document.body.classList.remove('no-scroll');
  };
  $('#openSaved')?.addEventListener('click', openSaved);
  $('#openSavedMobile')?.addEventListener('click', () => { toggleMobile(false); openSaved(); });
  $('#closeSaved')?.addEventListener('click', closeSaved);
  drawerBackdrop?.addEventListener('click', closeSaved);
  $('#savedBody')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove]');
    if (!btn) return;
    setSaved(getSaved().filter(x => x !== btn.dataset.remove));
  });
  $('#savedTourBtn')?.addEventListener('click', () => {
    const saved = getSaved();
    if (saved.length === 0) return;
    closeSaved();
    openTourModal(saved[0]);
  });

  // ---------- Listings render & filters ----------
  const grid = $('#listingsGrid');
  const listSearch = $('#listSearch');
  const typePills = $$('#typePills .pill');
  const sortSelect = $('#sortSelect');
  const resultCount = $('#resultCount');

  const state = {
    query: '', type: 'all', sort: 'featured',
    hood: 'all', maxPrice: 9999999, minBeds: 0
  };

  const fmtPrice = (n) => '$' + n.toLocaleString('en-US');

  function filteredProperties() {
    let list = PROPERTIES.filter(p => {
      const q = state.query.toLowerCase().trim();
      const matchQuery = !q ||
        p.title.toLowerCase().includes(q) ||
        p.hood.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.features.some(f => f.toLowerCase().includes(q));
      const matchType = state.type === 'all' || p.type === state.type;
      const matchHood = state.hood === 'all' || p.hood === state.hood;
      const matchPrice = p.price <= state.maxPrice;
      const matchBeds = p.beds >= state.minBeds;
      return matchQuery && matchType && matchHood && matchPrice && matchBeds;
    });
    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'sqft') list.sort((a, b) => b.sqft - a.sqft);
    else if (state.sort === 'beds') list.sort((a, b) => b.beds - a.beds);
    return list;
  }

  function renderListings() {
    if (!grid) return;
    const list = filteredProperties();
    if (resultCount) resultCount.textContent = `${list.length} ${list.length === 1 ? 'home' : 'homes'}`;
    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted);font-size:14px">
        No homes match those filters. Try widening your search.</div>`;
      return;
    }
    grid.innerHTML = list.map(p => {
      const saved = isSaved(p.id);
      return `
        <article class="prop-tile" data-id="${p.id}">
          <div class="tile-img" data-open="${p.id}">
            <img src="${p.img}" alt="${p.title}" loading="lazy">
            <span class="tile-tag ${p.type === 'new' ? 'new' : p.type === 'luxury' ? 'luxury' : ''}">${p.tag}</span>
            <button class="tile-save ${saved ? 'saved' : ''}" data-save-id="${p.id}" aria-label="Save home">${saved ? '♥' : '♡'}</button>
          </div>
          <div class="tile-body">
            <div class="tile-price">${fmtPrice(p.price)}</div>
            <div class="tile-title">${p.title}</div>
            <div class="tile-address">${p.address}</div>
            <div class="tile-specs">
              <span>${p.beds} bd</span><span>${p.baths} ba</span><span>${p.sqft.toLocaleString()} sqft</span><span>${p.hood}</span>
            </div>
            <div class="tile-actions">
              <button class="btn btn-gold" data-open="${p.id}">View Home</button>
              <button class="btn btn-line" data-tour="${p.id}">Book Viewing</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  grid?.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save-id]');
    if (saveBtn) {
      e.stopPropagation();
      toggleSaved(saveBtn.dataset.saveId);
      return;
    }
    const tourBtn = e.target.closest('[data-tour]');
    if (tourBtn) {
      e.stopPropagation();
      openTourModal(tourBtn.dataset.tour);
      return;
    }
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) {
      openPropertyModal(openBtn.dataset.open);
    }
  });

  listSearch?.addEventListener('input', () => {
    state.query = listSearch.value;
    renderListings();
  });
  typePills.forEach(btn => btn.addEventListener('click', () => {
    typePills.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.type = btn.dataset.type;
    renderListings();
  }));
  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderListings();
  });

  // Hero quick search
  $('#quickSearch')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.hood = $('#qsHood').value;
    state.maxPrice = Number($('#qsPrice').value);
    state.minBeds = Number($('#qsBeds').value);
    // clear conflicting type filter so results feel generous
    state.type = 'all';
    typePills.forEach(b => b.classList.toggle('active', b.dataset.type === 'all'));
    renderListings();
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  });

  // ---------- Property Modal ----------
  const propModal = $('#propModal');
  const propMainImg = $('#propMainImg');
  const propThumbs = $('#propThumbs');
  const propTag = $('#propTag');
  const propHood = $('#propHood');
  const propTitle = $('#propTitle');
  const propAddress = $('#propAddress');
  const propPrice = $('#propPrice');
  const propSpecs = $('#propSpecs');
  const propDesc = $('#propDesc');
  const propFeatures = $('#propFeatures');
  const propSaveBtn = $('#propSaveBtn');
  let activePropId = null;

  function openPropertyModal(id) {
    const p = PROPERTIES.find(x => x.id === id);
    if (!p) return;
    activePropId = id;

    propMainImg.src = p.gallery[0] || p.img;
    propMainImg.alt = p.title;
    propTag.textContent = p.tag;
    propTag.className = 'prop-tag' + (p.type === 'new' ? ' new' : p.type === 'luxury' ? ' luxury' : '');
    propHood.textContent = p.hood;
    propTitle.textContent = p.title;
    propAddress.textContent = p.address;
    propPrice.textContent = fmtPrice(p.price);
    propSpecs.innerHTML = `
      <div><span>Beds</span><b>${p.beds}</b></div>
      <div><span>Baths</span><b>${p.baths}</b></div>
      <div><span>Sqft</span><b>${p.sqft.toLocaleString()}</b></div>
      <div><span>Lot</span><b>${p.lot}</b></div>
    `;
    propDesc.textContent = p.desc;
    propFeatures.innerHTML = p.features.map(f => `<li>${f}</li>`).join('');
    propThumbs.innerHTML = p.gallery.map((src, i) => `
      <button type="button" class="${i === 0 ? 'active' : ''}" data-thumb="${src}">
        <img src="${src}" alt="${p.title} view ${i + 1}">
      </button>
    `).join('');
    propThumbs.onclick = (e) => {
      const b = e.target.closest('[data-thumb]');
      if (!b) return;
      propMainImg.src = b.dataset.thumb;
      propThumbs.querySelectorAll('button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    };

    const saved = isSaved(id);
    propSaveBtn.dataset.propId = id;
    propSaveBtn.classList.toggle('saved', saved);
    propSaveBtn.textContent = saved ? 'Saved ♥' : 'Save Home ♥';

    propModal.classList.add('open');
    propModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closePropertyModal() {
    propModal.classList.remove('open');
    propModal.setAttribute('aria-hidden', 'true');
    if (!tourModal.classList.contains('open')) document.body.classList.remove('no-scroll');
  }
  $('#closeProp')?.addEventListener('click', closePropertyModal);
  propModal?.addEventListener('click', (e) => { if (e.target === propModal) closePropertyModal(); });

  propSaveBtn?.addEventListener('click', () => {
    if (!activePropId) return;
    toggleSaved(activePropId);
    const on = isSaved(activePropId);
    propSaveBtn.classList.toggle('saved', on);
    propSaveBtn.textContent = on ? 'Saved ♥' : 'Save Home ♥';
  });

  $('#propTourBtn')?.addEventListener('click', () => {
    if (!activePropId) return;
    closePropertyModal();
    openTourModal(activePropId);
  });

  // ---------- Mortgage Calculator ----------
  const priceRange = $('#calcPriceRange');
  const downRange = $('#calcDownRange');
  const rateRange = $('#calcRateRange');
  const priceOut = $('#calcPriceOut');
  const downOut = $('#calcDownOut');
  const rateOut = $('#calcRateOut');
  const paymentEl = $('#calcPayment');
  const bdPI = $('#bdPI'), bdTax = $('#bdTax'), bdIns = $('#bdIns');
  const termBtns = $$('#termPills button');
  let termYears = 30;

  const fmtMoney = (n) => '$' + Math.round(n).toLocaleString('en-US');

  function calcMortgage() {
    const price = Number(priceRange.value);
    const downPct = Number(downRange.value);
    const rate = Number(rateRange.value) / 100;
    const downAmt = price * (downPct / 100);
    const principal = price - downAmt;
    const monthlyRate = rate / 12;
    const n = termYears * 12;

    let pi = 0;
    if (monthlyRate === 0) pi = principal / n;
    else pi = principal * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);

    const tax = (price * 0.01) / 12;
    const ins = (price * 0.0021) / 12;
    const total = pi + tax + ins;

    priceOut.textContent = fmtMoney(price);
    downOut.textContent = `${downPct}% · ${fmtMoney(downAmt)}`;
    rateOut.textContent = `${rateRange.value}%`;

    paymentEl.textContent = fmtMoney(total);
    paymentEl.classList.remove('bump');
    void paymentEl.offsetWidth;
    paymentEl.classList.add('bump');

    bdPI.textContent = fmtMoney(pi);
    bdTax.textContent = fmtMoney(tax);
    bdIns.textContent = fmtMoney(ins);
  }

  [priceRange, downRange, rateRange].forEach(r => r?.addEventListener('input', calcMortgage));
  termBtns.forEach(btn => btn.addEventListener('click', () => {
    termBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    termYears = Number(btn.dataset.term);
    calcMortgage();
  }));
  calcMortgage();

  $('#calcBookTour')?.addEventListener('click', () => {
    const price = Number(priceRange.value);
    // pick closest property by price
    const closest = [...PROPERTIES].sort((a, b) => Math.abs(a.price - price) - Math.abs(b.price - price))[0];
    openTourModal(closest.id);
  });

  // ---------- Tour Modal ----------
  const tourModal = $('#tourModal');
  const tourFormWrap = $('#tourFormWrap');
  const tourSuccess = $('#tourSuccess');
  const tourForm = $('#tourForm');
  const tourProperty = $('#tourProperty');
  const tourDate = $('#tourDate');
  const tourName = $('#tourName');
  const tourContact = $('#tourContact');
  const tourMode = $('#tourMode');
  const tourReceipt = $('#tourReceipt');
  const tourSlots = $$('#tourSlots button');
  let selectedSlot = '10:00 AM – 12:00 PM';

  if (tourProperty) {
    tourProperty.innerHTML = PROPERTIES.map(p =>
      `<option value="${p.id}">${p.title}: $${p.price.toLocaleString()}</option>`
    ).join('');
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (tourDate) {
    tourDate.min = tomorrow.toISOString().slice(0, 10);
    tourDate.value = tomorrow.toISOString().slice(0, 10);
  }

  tourSlots.forEach(btn => btn.addEventListener('click', () => {
    tourSlots.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSlot = btn.dataset.slot;
  }));

  function openTourModal(propId) {
    if (!tourModal) return;
    tourSuccess.hidden = true;
    tourFormWrap.hidden = false;
    tourForm.reset();
    if (propId) tourProperty.value = propId;
    if (tourDate) tourDate.value = tomorrow.toISOString().slice(0, 10);
    selectedSlot = '10:00 AM – 12:00 PM';
    tourSlots.forEach((b, i) => b.classList.toggle('active', i === 0));
    tourModal.classList.add('open');
    tourModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => tourName?.focus(), 60);
  }
  function closeTourModal() {
    tourModal.classList.remove('open');
    tourModal.setAttribute('aria-hidden', 'true');
    if (!propModal.classList.contains('open')) document.body.classList.remove('no-scroll');
  }
  $$('[data-open-tour]').forEach(btn => btn.addEventListener('click', () => openTourModal()));
  $('#closeTour')?.addEventListener('click', closeTourModal);
  $('#tourDone')?.addEventListener('click', closeTourModal);
  tourModal?.addEventListener('click', (e) => { if (e.target === tourModal) closeTourModal(); });

  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  tourForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = tourName.value.trim();
    const contact = tourContact.value.trim();
    if (!name || !contact || !tourDate.value) return;
    const prop = PROPERTIES.find(p => p.id === tourProperty.value) || PROPERTIES[0];
    const dateObj = new Date(tourDate.value + 'T00:00:00');
    const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const ref = 'NC-' + Math.floor(1000 + Math.random() * 9000);

    tourReceipt.innerHTML = `
      <div class="receipt-row"><span>Ref</span><b>${ref}</b></div>
      <div class="receipt-row"><span>Home</span><b>${esc(prop.title)}</b></div>
      <div class="receipt-row"><span>Address</span><b>${esc(prop.address)}</b></div>
      <div class="receipt-row"><span>Date</span><b>${dateStr}</b></div>
      <div class="receipt-row"><span>Window</span><b>${selectedSlot}</b></div>
      <div class="receipt-row"><span>Guest</span><b>${esc(name)}</b></div>
      <div class="receipt-row"><span>Contact</span><b>${esc(contact)}</b></div>
      <div class="receipt-row"><span>Format</span><b>${esc(tourMode.value)}</b></div>
    `;
    tourFormWrap.hidden = true;
    tourSuccess.hidden = false;
  });

  // ---------- Escape / overlay close ----------
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (tourModal?.classList.contains('open')) closeTourModal();
    else if (propModal?.classList.contains('open')) closePropertyModal();
    else if (drawer?.classList.contains('open')) closeSaved();
    else if (mobileNav?.classList.contains('open')) toggleMobile(false);
  });

  // ---------- Count-up stats ----------
  const statEls = $$('[data-count]');
  const animateStat = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = target * eased;
      el.textContent = prefix + (decimals ? v.toFixed(decimals) : Math.round(v).toString()) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (statEls.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateStat(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    statEls.forEach(el => io.observe(el));
  } else {
    statEls.forEach(el => {
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      el.textContent = prefix + (decimals
        ? parseFloat(el.dataset.count).toFixed(decimals)
        : el.dataset.count) + suffix;
    });
  }

  // ---------- Init ----------
  renderListings();
  updateSavedUI();
})();
