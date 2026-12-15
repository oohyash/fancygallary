/**
 * Fancy Gallery Kalyan — Interactive Client Engine
 * Reads all text, links, and gallery items dynamically from window.SITE_CONFIG.
 */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  if (!CFG) return;

  const STORAGE_KEY = "fancy_gallery_lang";
  const INITIAL_ALL_LIMIT = 12;

  const state = {
    lang: getInitialLang(),
    activeCategory: "all",
    showAllInAllTab: false,
    selectedServices: new Set(["tattoo"]),
    selectedSlot: "today-evening",
    lightboxItems: [],
    lightboxIndex: 0,
    lastWhatsAppUrl: "",
    lastPassText: "",
    lastFocusedEl: null,
    copyTimerId: null,
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && CFG.translations[saved]) return saved;
    } catch (_) {
      /* ignore storage access errors */
    }
    return "en";
  }

  function t() {
    return CFG.translations[state.lang] || CFG.translations.en;
  }

  function resolveKey(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${CFG.business.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function getDefaultInquiryMessage() {
    if (state.lang === "hi") {
      return "नमस्ते अभिजीत भाई! मैंने Fancy Gallery वेबसाइट देखी — मुझे टैटू / एक्सेसरीज का रेट पूछना है।";
    }
    if (state.lang === "mr") {
      return "नमस्कार अभिजीत भाऊ! मी Fancy Gallery वेबसाईट पाहिली — मला टॅटू / ॲक्सेसरीजचे रेट विचारायचे आहेत.";
    }
    return "Hi Abhijeet Bhai! I saw Fancy Gallery's website and want to ask about rates & latest stock.";
  }

  function getItemInquiryMessage(itemTitle) {
    if (state.lang === "hi") {
      return `नमस्ते अभिजीत भाई! मुझे "${itemTitle}" का रेट और उपलब्धता जाननी है (Fancy Gallery वेबसाइट से)।`;
    }
    if (state.lang === "mr") {
      return `नमस्कार अभिजीत भाऊ! मला "${itemTitle}" चा रेट आणि स्टॉक विचारायचा आहे (Fancy Gallery वेबसाईटवरून).`;
    }
    return `Hi Abhijeet Bhai! Please share the price & availability for: "${itemTitle}" (from Fancy Gallery website).`;
  }

  /* --------------------------------------------------------------------------
     LANGUAGE SWITCHING & TEXT BINDING
     -------------------------------------------------------------------------- */
  function setLanguage(langCode) {
    if (!CFG.translations[langCode]) return;
    state.lang = langCode;
    document.documentElement.lang = langCode;
    try {
      localStorage.setItem(STORAGE_KEY, langCode);
    } catch (_) {
      /* ignore */
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === langCode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderAll();
  }

  function bindStaticTranslations() {
    const tr = t();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = resolveKey(tr, el.dataset.i18n);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Placeholders & business links
    const nameInput = document.getElementById("visitor-name");
    const phoneInput = document.getElementById("visitor-phone");
    const noteInput = document.getElementById("visitor-note");
    if (nameInput) nameInput.placeholder = tr.bookingNamePlaceholder;
    if (phoneInput) phoneInput.placeholder = tr.bookingPhonePlaceholder;
    if (noteInput) noteInput.placeholder = tr.bookingNotePlaceholder;

    const addrEl = document.getElementById("shop-address");
    const hoursEl = document.getElementById("shop-hours");
    if (addrEl) addrEl.textContent = CFG.business.address[state.lang] || CFG.business.address.en;
    if (hoursEl) hoursEl.textContent = CFG.business.timings[state.lang] || CFG.business.timings.en;

    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const key = el.dataset.configHref;
      if (CFG.business[key]) el.href = CFG.business[key];
    });

    document.querySelectorAll("[data-config-tel]").forEach((el) => {
      if (CFG.business.phone) el.href = `tel:${CFG.business.phone}`;
    });

    const defaultWa = buildWhatsAppUrl(getDefaultInquiryMessage());
    ["hero-wa-btn", "drawer-wa-btn", "about-wa-btn", "footer-wa-link", "dock-wa-btn"].forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.href = defaultWa;
    });

    const mapFrame = document.getElementById("google-map-iframe");
    if (mapFrame && !mapFrame.src) {
      mapFrame.src = CFG.business.googleMapEmbedUrl;
    }
  }

  /* --------------------------------------------------------------------------
     DYNAMIC SECTION RENDERERS
     -------------------------------------------------------------------------- */
  function renderHeroStats() {
    const root = document.getElementById("hero-stats");
    if (!root) return;
    const stats = t().heroStats || [];
    root.innerHTML = "";
    stats.forEach((s) => {
      const card = document.createElement("div");
      card.className = "stat-card";
      const v = document.createElement("span");
      v.className = "stat-val";
      v.textContent = s.value;
      const l = document.createElement("span");
      l.className = "stat-lbl";
      l.textContent = s.label;
      card.append(v, l);
      root.appendChild(card);
    });
  }

  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    if (!track) return;
    const items = t().marqueeItems || [];
    const doubled = [...items, ...items];
    track.innerHTML = "";
    doubled.forEach((txt) => {
      const span = document.createElement("span");
      span.className = "marquee-item";
      span.textContent = `${txt}  ✦`;
      track.appendChild(span);
    });
  }

  function createSpotlightIcon(id) {
    if (id === "ink") {
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 18h18v2H3v-2zm0-2L1 6l5.5 4L12 4l5.5 6L23 6l-2 10H3z"></path></svg>`;
  }

  function renderSpotlights() {
    const grid = document.getElementById("spotlight-grid");
    if (!grid) return;
    const cards = t().spotlightCards || [];
    grid.innerHTML = "";
    cards.forEach((c) => {
      const card = document.createElement("article");
      card.className = "spotlight-card";
      card.dataset.id = c.id;

      const top = document.createElement("div");
      top.className = "spotlight-top";
      const badge = document.createElement("span");
      badge.className = "spotlight-badge";
      badge.textContent = c.badge;
      const icon = document.createElement("div");
      icon.className = "spotlight-icon";
      icon.innerHTML = createSpotlightIcon(c.id);
      top.append(badge, icon);

      const h3 = document.createElement("h3");
      h3.textContent = c.title;

      const desc = document.createElement("p");
      desc.textContent = c.desc;

      const ul = document.createElement("ul");
      ul.className = "spotlight-points";
      (c.points || []).forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        ul.appendChild(li);
      });

      const cta = document.createElement("button");
      cta.type = "button";
      cta.className = c.id === "ink" ? "btn btn-gold btn-lg" : "btn btn-outline btn-lg";
      cta.textContent = `${c.ctaText} →`;
      cta.addEventListener("click", () => {
        state.activeCategory = c.target || "all";
        state.showAllInAllTab = true;
        renderFilterTabs();
        renderGallery();
        document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
      });

      card.append(top, h3, desc, ul, cta);
      grid.appendChild(card);
    });
  }

  function renderFilterTabs() {
    const bar = document.getElementById("filter-bar");
    if (!bar) return;
    bar.innerHTML = "";
    CFG.categories.forEach((cat) => {
      const count =
        cat.id === "all"
          ? CFG.gallery.length
          : CFG.gallery.filter((item) => item.category === cat.id).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "filter-tab" + (state.activeCategory === cat.id ? " is-active" : "");
      btn.setAttribute("aria-selected", String(state.activeCategory === cat.id));
      btn.setAttribute("aria-controls", "gallery-grid");
      btn.tabIndex = state.activeCategory === cat.id ? 0 : -1;

      const iconSpan = document.createElement("span");
      iconSpan.setAttribute("aria-hidden", "true");
      iconSpan.textContent = cat.icon;

      const labelSpan = document.createElement("span");
      labelSpan.textContent = cat.label[state.lang] || cat.label.en;

      const countSpan = document.createElement("span");
      countSpan.className = "filter-count";
      countSpan.textContent = String(count);

      btn.append(iconSpan, labelSpan, countSpan);
      btn.addEventListener("click", () => {
        state.activeCategory = cat.id;
        renderFilterTabs();
        renderGallery();
      });
      bar.appendChild(btn);
    });
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    const moreWrap = document.getElementById("gallery-more-wrap");
    const moreBtn = document.getElementById("gallery-more-btn");
    if (!grid) return;

    const tr = t();
    const filtered =
      state.activeCategory === "all"
        ? CFG.gallery
        : CFG.gallery.filter((item) => item.category === state.activeCategory);

    let visibleItems = filtered;
    if (state.activeCategory === "all" && !state.showAllInAllTab && filtered.length > INITIAL_ALL_LIMIT) {
      visibleItems = filtered.slice(0, INITIAL_ALL_LIMIT);
      if (moreWrap && moreBtn) {
        moreWrap.hidden = false;
        moreBtn.textContent = `${tr.galleryShowMore} (${filtered.length - INITIAL_ALL_LIMIT}+)`;
      }
    } else if (state.activeCategory === "all" && filtered.length > INITIAL_ALL_LIMIT) {
      if (moreWrap && moreBtn) {
        moreWrap.hidden = false;
        moreBtn.textContent = tr.galleryShowLess;
      }
    } else if (moreWrap) {
      moreWrap.hidden = true;
    }

    grid.innerHTML = "";
    if (visibleItems.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = tr.galleryEmpty;
      grid.appendChild(empty);
      return;
    }

    visibleItems.forEach((item, idx) => {
      const titleText = item.title[state.lang] || item.title.en;
      const tagText = item.tag[state.lang] || item.tag.en;

      const card = document.createElement("article");
      card.className = "product-card";

      const media = document.createElement("div");
      media.className = "product-media";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = titleText;
      img.loading = idx < 4 ? "eager" : "lazy";
      img.decoding = "async";
      img.width = 800;
      img.height = 1000;
      img.style.cursor = "pointer";
      img.addEventListener("click", () => openLightbox(visibleItems, idx));

      const tag = document.createElement("span");
      tag.className = "product-tag";
      tag.textContent = tagText;

      const zoomBtn = document.createElement("button");
      zoomBtn.type = "button";
      zoomBtn.className = "product-zoom-btn";
      zoomBtn.setAttribute("aria-label", `${tr.cardZoomLabel}: ${titleText}`);
      zoomBtn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>`;
      zoomBtn.addEventListener("click", () => openLightbox(visibleItems, idx));

      media.append(img, tag, zoomBtn);

      const body = document.createElement("div");
      body.className = "product-body";

      const h3 = document.createElement("h3");
      h3.className = "product-title";
      h3.textContent = titleText;

      const ask = document.createElement("a");
      ask.className = "product-ask-btn";
      ask.href = buildWhatsAppUrl(getItemInquiryMessage(titleText));
      ask.target = "_blank";
      ask.rel = "noopener noreferrer";
      ask.textContent = `💬 ${tr.cardAskBtn}`;

      body.append(h3, ask);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function renderAboutHighlights() {
    const root = document.getElementById("about-highlights");
    if (!root) return;
    root.innerHTML = "";
    (t().aboutHighlights || []).forEach((item) => {
      const box = document.createElement("div");
      box.className = "highlight-box";
      const num = document.createElement("span");
      num.className = "highlight-num";
      num.textContent = item.num;
      const txt = document.createElement("span");
      txt.className = "highlight-text";
      txt.textContent = item.text;
      box.append(num, txt);
      root.appendChild(box);
    });
  }

  function renderTrustCards() {
    const grid = document.getElementById("trust-grid");
    if (!grid) return;
    const icons = [
      `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>`,
      `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,
      `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    ];
    grid.innerHTML = "";
    (t().trustCards || []).forEach((c, idx) => {
      const card = document.createElement("article");
      card.className = "trust-card";
      const icon = document.createElement("div");
      icon.className = "trust-icon";
      icon.innerHTML = icons[idx % icons.length];
      const h3 = document.createElement("h3");
      h3.textContent = c.title;
      const p = document.createElement("p");
      p.textContent = c.desc;
      card.append(icon, h3, p);
      grid.appendChild(card);
    });
  }

  function renderBookingOptions() {
    const chipsRoot = document.getElementById("booking-chips");
    const slotsRoot = document.getElementById("booking-slots");
    const dateWrap = document.getElementById("custom-date-wrap");
    const tr = t();

    if (chipsRoot) {
      chipsRoot.innerHTML = "";
      (tr.bookingChips || []).forEach((chip) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const selected = state.selectedServices.has(chip.id);
        btn.className = "choice-chip" + (selected ? " is-selected" : "");
        btn.setAttribute("aria-pressed", String(selected));
        btn.textContent = chip.label;
        btn.addEventListener("click", () => {
          if (state.selectedServices.has(chip.id)) {
            state.selectedServices.delete(chip.id);
          } else {
            state.selectedServices.add(chip.id);
          }
          renderBookingOptions();
          hideError("err-service");
        });
        chipsRoot.appendChild(btn);
      });
    }

    if (slotsRoot) {
      slotsRoot.innerHTML = "";
      (tr.bookingSlots || []).forEach((slot) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const selected = state.selectedSlot === slot.id;
        btn.className = "slot-chip" + (selected ? " is-selected" : "");
        btn.setAttribute("aria-pressed", String(selected));
        btn.textContent = slot.label;
        btn.addEventListener("click", () => {
          state.selectedSlot = slot.id;
          renderBookingOptions();
          hideError("err-date");
        });
        slotsRoot.appendChild(btn);
      });
    }

    if (dateWrap) {
      dateWrap.hidden = state.selectedSlot !== "custom-date";
      const dateInput = document.getElementById("visit-date");
      if (dateInput && !dateInput.min) {
        dateInput.min = new Date().toISOString().split("T")[0];
      }
    }
  }

  function renderReviews() {
    const grid = document.getElementById("reviews-grid");
    if (!grid) return;
    grid.innerHTML = "";
    (t().reviewsList || []).forEach((rev) => {
      const card = document.createElement("article");
      card.className = "review-card";

      const stars = document.createElement("div");
      stars.className = "review-stars";
      stars.setAttribute("aria-label", "5 stars");
      stars.textContent = "★★★★★";

      const p = document.createElement("p");
      p.className = "review-text";
      p.textContent = `“${rev.text}”`;

      const foot = document.createElement("div");
      foot.className = "review-foot";

      const authorWrap = document.createElement("div");
      const name = document.createElement("div");
      name.className = "review-author";
      name.textContent = rev.name;
      const area = document.createElement("div");
      area.className = "review-area";
      area.textContent = rev.area;
      authorWrap.append(name, area);

      const tag = document.createElement("span");
      tag.className = "review-tag";
      tag.textContent = rev.tag;

      foot.append(authorWrap, tag);
      card.append(stars, p, foot);
      grid.appendChild(card);
    });
  }

  function renderAll() {
    bindStaticTranslations();
    renderHeroStats();
    renderMarquee();
    renderSpotlights();
    renderFilterTabs();
    renderGallery();
    renderAboutHighlights();
    renderTrustCards();
    renderBookingOptions();
    renderReviews();
  }

  /* --------------------------------------------------------------------------
     BOOKING FORM VALIDATION & SUBMISSION
     -------------------------------------------------------------------------- */
  function showError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
  }

  function hideError(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = "";
    el.hidden = true;
  }

  function normalizeIndianPhone(raw) {
    const digits = (raw || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
    if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
    return digits;
  }

  function handleBookingSubmit(e) {
    e.preventDefault();
    const tr = t();
    let valid = true;

    const nameEl = document.getElementById("visitor-name");
    const phoneEl = document.getElementById("visitor-phone");
    const dateEl = document.getElementById("visit-date");
    const noteEl = document.getElementById("visitor-note");

    const nameVal = (nameEl?.value || "").trim();
    const cleanPhone = normalizeIndianPhone(phoneEl?.value);

    if (state.selectedServices.size === 0) {
      showError("err-service", tr.bookingErrService);
      valid = false;
    } else {
      hideError("err-service");
    }

    if (nameVal.length < 2) {
      showError("err-name", tr.bookingErrName);
      valid = false;
    } else {
      hideError("err-name");
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      showError("err-phone", tr.bookingErrPhone);
      valid = false;
    } else {
      hideError("err-phone");
    }

    if (state.selectedSlot === "custom-date" && !(dateEl?.value || "").trim()) {
      showError("err-date", tr.bookingErrDate);
      valid = false;
    } else {
      hideError("err-date");
    }

    if (!valid) return;

    const chosenLabels = (tr.bookingChips || [])
      .filter((c) => state.selectedServices.has(c.id))
      .map((c) => c.label);

    const slotObj = (tr.bookingSlots || []).find((s) => s.id === state.selectedSlot);
    const whenText =
      state.selectedSlot === "custom-date" && dateEl?.value
        ? dateEl.value
        : slotObj?.label || "Today";

    const noteText = (noteEl?.value || "").trim();

    const passLines = [
      `👑 *Fancy Gallery Kalyan — Visit Pass*`,
      `👤 Name: ${nameVal}`,
      `📱 Mobile: ${cleanPhone}`,
      `✨ Looking for: ${chosenLabels.join(", ")}`,
      `📅 Visit Time: ${whenText}`,
    ];
    if (noteText) {
      passLines.push(`📝 Note: ${noteText}`);
    }

    const message = passLines.join("\n");
    const waUrl = buildWhatsAppUrl(message);
    state.lastWhatsAppUrl = waUrl;
    state.lastPassText = message;

    const formEl = document.getElementById("booking-form");
    const successEl = document.getElementById("booking-success");
    const passPreview = document.getElementById("pass-preview");
    const successWaLink = document.getElementById("success-wa-link");

    if (passPreview) passPreview.textContent = message;
    if (successWaLink) successWaLink.href = waUrl;
    if (formEl) formEl.hidden = true;
    if (successEl) successEl.hidden = false;

    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  /* --------------------------------------------------------------------------
     FOCUS & SCROLL HELPERS
     -------------------------------------------------------------------------- */
  function syncBodyScrollLock() {
    const lbOpen = !document.getElementById("lightbox")?.hidden;
    const drawerOpen = document.getElementById("mobile-drawer")?.classList.contains("is-open");
    document.body.style.overflow = lbOpen || drawerOpen ? "hidden" : "";
  }

  function trapFocus(container, e) {
    if (!container || e.key !== "Tab") return;
    const focusables = Array.from(
      container.querySelectorAll('a[href], button:not([disabled]):not([hidden]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* --------------------------------------------------------------------------
     LIGHTBOX MODAL
     -------------------------------------------------------------------------- */
  function openLightbox(items, index) {
    state.lastFocusedEl = document.activeElement;
    state.lightboxItems = items;
    state.lightboxIndex = index;
    updateLightboxView();

    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.hidden = false;
      syncBodyScrollLock();
      document.getElementById("lightbox-close")?.focus();
    }
  }

  function updateLightboxView() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;

    const img = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const badgeEl = document.getElementById("lightbox-badge");
    const waBtn = document.getElementById("lightbox-wa-btn");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    const titleText = typeof item.title === "string" ? item.title : item.title[state.lang] || item.title.en;
    const tagText = typeof item.tag === "string" ? item.tag : item.tag[state.lang] || item.tag.en;
    const multi = state.lightboxItems.length > 1;

    if (img) {
      img.src = item.image;
      img.alt = titleText;
    }
    if (titleEl) titleEl.textContent = titleText;
    if (badgeEl) {
      badgeEl.textContent = multi
        ? `${tagText} • ${state.lightboxIndex + 1} / ${state.lightboxItems.length}`
        : tagText;
    }
    if (waBtn) waBtn.href = buildWhatsAppUrl(getItemInquiryMessage(titleText));

    if (prevBtn) prevBtn.hidden = !multi;
    if (nextBtn) nextBtn.hidden = !multi;
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    syncBodyScrollLock();
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  function stepLightbox(delta) {
    if (state.lightboxItems.length <= 1) return;
    state.lightboxIndex =
      (state.lightboxIndex + delta + state.lightboxItems.length) % state.lightboxItems.length;
    updateLightboxView();
  }

  /* --------------------------------------------------------------------------
     MOBILE DRAWER
     -------------------------------------------------------------------------- */
  function toggleDrawer(open) {
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const toggleBtn = document.getElementById("menu-toggle");
    if (!drawer || !backdrop) return;

    const isCurrentlyOpen = drawer.classList.contains("is-open");
    if (open === isCurrentlyOpen) return;

    if (open) {
      state.lastFocusedEl = document.activeElement;
    }

    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.inert = !open;
    backdrop.hidden = !open;
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(open));
    syncBodyScrollLock();

    if (open) {
      document.getElementById("drawer-close")?.focus();
    } else if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    if (!ok) throw new Error("Copy failed");
  }

  /* --------------------------------------------------------------------------
     EVENT WIRING
     -------------------------------------------------------------------------- */
  function initEvents() {
    // Language buttons (utility bar + mobile drawer)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.dataset.lang);
      });
    });

    // Gallery Show More / Less
    document.getElementById("gallery-more-btn")?.addEventListener("click", () => {
      state.showAllInAllTab = !state.showAllInAllTab;
      renderGallery();
      if (!state.showAllInAllTab) {
        document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
      }
    });

    // Keyboard navigation for category tabs
    document.getElementById("filter-bar")?.addEventListener("keydown", (e) => {
      const tabs = Array.from(e.currentTarget.querySelectorAll('[role="tab"]'));
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;

      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;

      if (nextIdx !== -1) {
        e.preventDefault();
        tabs[nextIdx].click();
        document.getElementById("filter-bar")?.querySelectorAll('[role="tab"]')[nextIdx]?.focus();
      }
    });

    // Mobile drawer controls
    document.getElementById("menu-toggle")?.addEventListener("click", () => toggleDrawer(true));
    document.getElementById("drawer-close")?.addEventListener("click", () => toggleDrawer(false));
    document.getElementById("drawer-backdrop")?.addEventListener("click", () => toggleDrawer(false));
    document.querySelectorAll(".drawer-link").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });

    // Instagram QR Zoom
    document.getElementById("qr-zoom-btn")?.addEventListener("click", () => {
      openLightbox(
        [
          {
            image: CFG.business.images.instagramQr,
            title: `${CFG.business.instagramHandle} — Instagram QR`,
            tag: "Instagram",
          },
        ],
        0
      );
    });

    // Lightbox controls & touch swipe
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-backdrop")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => stepLightbox(1));

    let touchStartX = 0;
    const lbMedia = document.querySelector(".lightbox-media-wrap");
    lbMedia?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
      },
      { passive: true }
    );
    lbMedia?.addEventListener(
      "touchend",
      (e) => {
        const touchEndX = e.changedTouches[0]?.clientX || 0;
        const delta = touchEndX - touchStartX;
        if (Math.abs(delta) > 45) {
          stepLightbox(delta < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("lightbox");
      const drawer = document.getElementById("mobile-drawer");
      const lbOpen = lb && !lb.hidden;
      const drawerOpen = drawer && drawer.classList.contains("is-open");

      if (e.key === "Escape") {
        if (lbOpen) closeLightbox();
        else if (drawerOpen) toggleDrawer(false);
      } else if (lbOpen) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
        else if (e.key === "Tab") trapFocus(lb, e);
      } else if (drawerOpen && e.key === "Tab") {
        trapFocus(drawer, e);
      }
    });

    // Booking form
    document.getElementById("booking-form")?.addEventListener("submit", handleBookingSubmit);
    document.getElementById("visitor-name")?.addEventListener("input", () => hideError("err-name"));
    document.getElementById("visitor-phone")?.addEventListener("input", () => hideError("err-phone"));
    document.getElementById("visit-date")?.addEventListener("change", () => hideError("err-date"));

    document.getElementById("copy-pass-btn")?.addEventListener("click", async () => {
      const btn = document.getElementById("copy-pass-btn");
      if (!btn || !state.lastPassText) return;
      try {
        await copyTextToClipboard(state.lastPassText);
        btn.textContent = t().bookingCopiedBtn;
        if (state.copyTimerId) clearTimeout(state.copyTimerId);
        state.copyTimerId = setTimeout(() => {
          btn.textContent = t().bookingCopyBtn;
          state.copyTimerId = null;
        }, 2000);
      } catch (_) {
        /* ignore if clipboard unavailable */
      }
    });

    document.getElementById("booking-reset-btn")?.addEventListener("click", () => {
      const formEl = document.getElementById("booking-form");
      const successEl = document.getElementById("booking-success");
      if (formEl) formEl.hidden = false;
      if (successEl) successEl.hidden = true;
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const drawer = document.getElementById("mobile-drawer");
    if (drawer) drawer.inert = true;
    setLanguage(state.lang);
    initEvents();
  });
})();
