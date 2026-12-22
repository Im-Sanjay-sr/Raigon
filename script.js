(() => {
  "use strict";

  const AUTO_INTERVAL_MS = 5200;
  const TRANSITION_MS = 780;

  const heroStage = document.getElementById("heroStage");
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const cursorArrowBtn = document.getElementById("cursorArrowBtn");

  // Header element
  const siteHeader = document.getElementById("siteHeader");

  let activeIndex = 0;
  let isTransitioning = false;
  let autoTimerId = null;

  // Cursor follower state
  const pointer = {
    active: false,
    pressed: false,
    x: window.innerWidth - 72,
    y: window.innerHeight * 0.48,
    tx: window.innerWidth - 72,
    ty: window.innerHeight * 0.48,
    direction: "next",
  };

  /* ---------------------------------------------------------
     Hero Slide Transitions & Masked Text Reveal
  --------------------------------------------------------- */
  function revealInitialSlide() {
    requestAnimationFrame(() => {
      slides[activeIndex].classList.add("is-revealed");
    });
    startAutoAdvance();
  }

  function goToSlide(targetIndex, direction = "next") {
    const normalizedIndex =
      ((targetIndex % slides.length) + slides.length) % slides.length;
    if (isTransitioning || normalizedIndex === activeIndex) return;

    isTransitioning = true;
    const outgoing = slides[activeIndex];
    const incoming = slides[normalizedIndex];
    const enterFrom = direction === "next" ? "100%" : "-100%";
    const leaveTo = direction === "next" ? "-100%" : "100%";

    // Reset incoming state before transition
    incoming.classList.remove("is-revealed", "is-leaving");
    incoming.style.transition = "none";
    incoming.style.transform = `translate3d(${enterFrom}, 0, 0)`;
    incoming.classList.add("is-entering");
    incoming.setAttribute("aria-hidden", "false");

    outgoing.classList.add("is-leaving");
    outgoing.setAttribute("aria-hidden", "true");

    // Force layout flush so the initial transform is committed
    void incoming.offsetWidth;

    const ease = `transform ${TRANSITION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`;
    incoming.style.transition = ease;
    outgoing.style.transition = ease;

    incoming.style.transform = "translate3d(0%, 0, 0)";
    outgoing.style.transform = `translate3d(${leaveTo}, 0, 0)`;

    // Trigger masked headline reveal as the slide arrives
    setTimeout(() => {
      incoming.classList.add("is-active", "is-revealed");
    }, 260);

    setTimeout(() => {
      outgoing.classList.remove("is-active", "is-revealed", "is-leaving");
      outgoing.style.transition = "";
      outgoing.style.transform = "";

      incoming.classList.remove("is-entering");
      incoming.style.transition = "";
      incoming.style.transform = "";

      activeIndex = normalizedIndex;
      isTransitioning = false;
      resetAutoProgress();
    }, TRANSITION_MS + 20);
  }

  function nextSlide() {
    goToSlide(activeIndex + 1, "next");
  }

  function prevSlide() {
    goToSlide(activeIndex - 1, "prev");
  }

  /* ---------------------------------------------------------
     Auto Animation Timer
  --------------------------------------------------------- */
  function resetAutoProgress() {
    clearTimeout(autoTimerId);

    if (document.hidden) {
      return;
    }

    autoTimerId = setTimeout(() => {
      nextSlide();
    }, AUTO_INTERVAL_MS);
  }

  function startAutoAdvance() {
    resetAutoProgress();
  }

  /* ---------------------------------------------------------
     Cursor-Following Circular Yellow Prev/Next Arrow
  --------------------------------------------------------- */
  function setRestingArrowPosition() {
    const rect = heroStage.getBoundingClientRect();
    pointer.tx = rect.width - 54;
    pointer.ty = rect.height * 0.49;
    pointer.direction = "next";
    cursorArrowBtn.classList.remove("is-prev", "is-hidden");
    cursorArrowBtn.classList.add("is-next");
    cursorArrowBtn.setAttribute("aria-label", "Next slide");
  }

  function updateCursorLoop() {
    pointer.x += (pointer.tx - pointer.x) * 0.2;
    pointer.y += (pointer.ty - pointer.y) * 0.2;

    const btnHalf = (cursorArrowBtn.offsetWidth || 46) / 2;
    const x = pointer.x - btnHalf;
    const y = pointer.y - btnHalf;
    const scale = pointer.pressed ? 0.88 : 1;

    cursorArrowBtn.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;

    requestAnimationFrame(updateCursorLoop);
  }

  function initCursorArrow() {
    const isCoarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isCoarse) {
      cursorArrowBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        nextSlide();
      });
      return;
    }

    setRestingArrowPosition();
    pointer.x = pointer.tx;
    pointer.y = pointer.ty;
    const initHalf = (cursorArrowBtn.offsetWidth || 46) / 2;
    cursorArrowBtn.style.transform = `translate3d(${pointer.x - initHalf}px, ${pointer.y - initHalf}px, 0) scale(1)`;
    requestAnimationFrame(updateCursorLoop);

    heroStage.addEventListener("mousemove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      pointer.active = true;
      pointer.tx = relX;
      pointer.ty = relY;

      const overInteractive = Boolean(
        e.target.closest(".cta-wrap, .site-header")
      );
      cursorArrowBtn.classList.toggle("is-hidden", overInteractive);

      if (relX < rect.width * 0.5) {
        pointer.direction = "prev";
        cursorArrowBtn.classList.remove("is-next");
        cursorArrowBtn.classList.add("is-prev");
        cursorArrowBtn.setAttribute("aria-label", "Previous slide");
      } else {
        pointer.direction = "next";
        cursorArrowBtn.classList.remove("is-prev");
        cursorArrowBtn.classList.add("is-next");
        cursorArrowBtn.setAttribute("aria-label", "Next slide");
      }
    });

    heroStage.addEventListener("mouseleave", () => {
      pointer.active = false;
      setRestingArrowPosition();
    });

    siteHeader.addEventListener("mouseenter", () => {
      cursorArrowBtn.classList.add("is-hidden");
    });

    siteHeader.addEventListener("mouseleave", () => {
      cursorArrowBtn.classList.remove("is-hidden");
    });

    heroStage.addEventListener("mousedown", (e) => {
      if (e.target.closest(".cta-wrap")) return;
      pointer.pressed = true;
    });

    window.addEventListener("mouseup", () => {
      pointer.pressed = false;
    });

    heroStage.addEventListener("click", (e) => {
      if (e.target.closest(".cta-wrap")) return;
      if (pointer.direction === "prev") {
        prevSlide();
      } else {
        nextSlide();
      }
    });

    window.addEventListener("resize", () => {
      if (!pointer.active) setRestingArrowPosition();
    });
  }

  /* ---------------------------------------------------------
     Collections Navigation & Keyboard Controls
  --------------------------------------------------------- */
  document.querySelectorAll("[data-open-products]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "collections.html";
    });
  });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (document.querySelector(".frame-detail-backdrop:not([hidden]), .policy-modal-backdrop:not([hidden])")) {
      return;
    }
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  });

  let touchStartX = null;
  heroStage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  heroStage.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        if (dx < 0) nextSlide();
        else prevSlide();
      }
      touchStartX = null;
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    resetAutoProgress();
  });

  // Initialize
  initCursorArrow();
  revealInitialSlide();

  /* ---------------------------------------------------------
     Explore Categories Carousel, Tabs & Sticky Header Sync
  --------------------------------------------------------- */
  const exploreSection = document.getElementById("exploreCategories");
  const pageShell = document.querySelector(".page-shell");
  const categoriesTrack = document.getElementById("categoriesTrack");
  const catProgressThumb = document.getElementById("catProgressThumb");
  const catPrevBtn = document.getElementById("catPrevBtn");
  const catNextBtn = document.getElementById("catNextBtn");

  const FEATURED_FRAMES = [
    {
      name: "Resurrection Gold Frame",
      price: "₹3,499",
      badges: ["New", "Popular"],
      img: "assets/Frame-1 (1).jpg",
      w: 560,
      h: 568,
    },
    {
      name: "Classic Gold Canvas",
      price: "₹2,450",
      badges: [],
      img: "assets/Frame-1 (2).jpg",
      w: 655,
      h: 687,
    },
    {
      name: "Devi Mantra Gold Frame",
      price: "₹1,499",
      oldPrice: "₹1,999",
      badges: ["Best Sale"],
      img: "assets/Frame-1 (3).jpg",
      w: 637,
      h: 741,
    },
    {
      name: "3D Lykan Supercar Box",
      price: "₹2,890",
      badges: ["High Demand"],
      img: "assets/Frame-1 (4).jpg",
      w: 556,
      h: 725,
    },
    {
      name: "3D Trueno AE86 Box",
      price: "₹2,990",
      badges: ["New"],
      img: "assets/Frame-1 (5).jpg",
      w: 562,
      h: 672,
    },
    {
      name: "Guruvayoorappan Frame",
      price: "₹2,150",
      badges: [],
      img: "assets/Frame-1 (6).jpg",
      w: 522,
      h: 610,
    },
  ];

  let didDragCat = false;

  function updateCategoryControls() {
    if (!categoriesTrack || !catProgressThumb) return;
    const maxScroll =
      categoriesTrack.scrollWidth - categoriesTrack.clientWidth;

    if (maxScroll <= 2) {
      catProgressThumb.style.width = "100%";
      catProgressThumb.style.transform = "translate3d(0, 0, 0)";
      catPrevBtn.disabled = true;
      catNextBtn.disabled = true;
      return;
    }

    const visibleRatio = categoriesTrack.clientWidth / categoriesTrack.scrollWidth;
    const thumbPct = Math.max(22, Math.min(85, visibleRatio * 100));
    catProgressThumb.style.width = `${thumbPct}%`;

    const progress = categoriesTrack.scrollLeft / maxScroll;
    const maxTravelPct = ((100 - thumbPct) / thumbPct) * 100;
    catProgressThumb.style.transform = `translate3d(${progress * maxTravelPct}%, 0, 0)`;

    catPrevBtn.disabled = categoriesTrack.scrollLeft <= 4;
    catNextBtn.disabled = categoriesTrack.scrollLeft >= maxScroll - 4;
  }

  function renderFeaturedFrames() {
    categoriesTrack.innerHTML = FEATURED_FRAMES
      .map((item, idx) => {
        const mediaHtml = `
          <div class="category-art category-art--photo">
            <div class="framed-photo-preview">
              <img src="${item.img}" width="${item.w}" height="${item.h}" alt="${item.name}" loading="lazy" decoding="async" draggable="false" />
            </div>
          </div>`;

        const badgesHtml = item.badges && item.badges.length
          ? `<div class="card-badges">
               ${item.badges
            .map((b) => {
              const lower = b.toLowerCase();
              let badgeClass = lower;
              if (lower === "best sale") badgeClass = "sale";
              else if (lower === "high demand") badgeClass = "hot";
              return `<span class="card-badge card-badge--${badgeClass}">${b}</span>`;
            })
            .join("")}
             </div>`
          : "";

        const priceHtml = item.oldPrice
          ? `<span class="product-price product-price--sale">${item.price}</span>
             <span class="product-price product-price--old">${item.oldPrice}</span>`
          : `<span class="product-price">${item.price}</span>`;

        return `
          <article class="category-card" data-category-name="${item.name}" style="animation-delay:${idx * 45}ms">
            <div class="category-thumb">
              ${badgesHtml}
              ${mediaHtml}
              <button class="card-action-bar" type="button" data-order-idx="${idx}">
                <span class="card-action-label">Order Now</span>
                <span class="card-action-plus" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>
              </button>
            </div>
            <div class="category-meta">
              <span class="category-name">${item.name}</span>
              <div class="product-price-row">${priceHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");

    categoriesTrack.scrollLeft = 0;
    requestAnimationFrame(updateCategoryControls);

    categoriesTrack.querySelectorAll(".card-action-bar").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (didDragCat) return;
        const idx = Number(btn.getAttribute("data-order-idx"));
        const item = FEATURED_FRAMES[idx] || {};
        const lines = [
          "*RAIGON ART GALLERY — NEW FRAME ORDER*",
          "──────────────────────",
          `*Product:* ${item.name || "Custom Frame"}`,
          `*Price:* ${item.price || "On Request"}${item.oldPrice ? ` (MRP: ${item.oldPrice})` : ""}`,
          "",
          "Kindly share size options, delivery timeline, and payment details to confirm.",
        ];
        const msg = encodeURIComponent(lines.join("\n"));
        window.open(
          `https://wa.me/919747099559?text=${msg}`,
          "_blank",
          "noopener,noreferrer"
        );
      });
    });

    categoriesTrack.querySelectorAll(".category-card").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (didDragCat) {
          e.preventDefault();
          return;
        }
        if (e.target.closest(".card-action-bar")) return;
        window.location.href = "collections.html";
      });
    });
  }

  if (categoriesTrack) {
    renderFeaturedFrames();

    catPrevBtn.addEventListener("click", () => {
      const step = Math.max(260, categoriesTrack.clientWidth * 0.42);
      categoriesTrack.scrollBy({ left: -step, behavior: "smooth" });
    });

    catNextBtn.addEventListener("click", () => {
      const step = Math.max(260, categoriesTrack.clientWidth * 0.42);
      categoriesTrack.scrollBy({ left: step, behavior: "smooth" });
    });

    categoriesTrack.addEventListener("scroll", updateCategoryControls, {
      passive: true,
    });
    window.addEventListener("resize", updateCategoryControls);

    // Drag-to-scroll support on desktop
    let isDraggingCat = false;
    let dragStartX = 0;
    let dragStartScroll = 0;

    categoriesTrack.addEventListener("mousedown", (e) => {
      isDraggingCat = true;
      didDragCat = false;
      dragStartX = e.pageX;
      dragStartScroll = categoriesTrack.scrollLeft;
      categoriesTrack.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDraggingCat) return;
      const dx = e.pageX - dragStartX;
      if (Math.abs(dx) > 6) didDragCat = true;
      categoriesTrack.scrollLeft = dragStartScroll - dx;
    });

    window.addEventListener("mouseup", () => {
      if (!isDraggingCat) return;
      isDraggingCat = false;
      categoriesTrack.classList.remove("is-dragging");
      setTimeout(() => {
        didDragCat = false;
      }, 0);
    });
  }

  document.querySelectorAll("[data-service-name]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const svc = btn.getAttribute("data-service-name") || "Custom Framing";
      const msg = encodeURIComponent(
        `Hello Raigon Art, I would like to inquire about ${svc}.`
      );
      window.open(
        `https://wa.me/919747099559?text=${msg}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  });

  // Sync top header contrast + subtle sticky landing curtain depth + Editorial Showcase scroll scrub + Reels sweep
  const editorialShowcase = document.getElementById("editorialShowcase");
  const showcaseHeadlineTrack = document.getElementById("showcaseHeadlineTrack");
  const reelsReviewsSection = document.getElementById("reelsReviewsSection");
  const reelsSweepFill = document.getElementById("reelsSweepFill");
  const reelsTrack = document.getElementById("reelsTrack");
  const reelsPrevBtn = document.getElementById("reelsPrevBtn");
  const reelsNextBtn = document.getElementById("reelsNextBtn");
  const reelsProgressThumb = document.getElementById("reelsProgressThumb");

  const REELS_DATA = [
    {
      handle: "@raigon_art",
      meta: "11.3K Followers • Custom Frames India",
      quote:
        "Collect moments, not things — Premium Korean-Imported Frames & 1,000+ homes transformed across Kerala! Order your custom wall frame today. #RaigonArt",
      poster: "assets/Slide-1.jpeg",
      videoSrc: "assets/Video-1.mp4",
      reelUrl:
        "https://www.instagram.com/reel/Dgka58MhOpE/?utm_source=ig_web_copy_link",
      badgeTitle: "5.0 ★ Verified Studio",
      badgeSub: "Trivandrum • Custom Framing",
    },
    {
      handle: "@arjun_arch_studio",
      meta: "Kochi • 82K Followers",
      quote:
        "We specify Raigon Art frames for every residential project in Kerala. Their backlit LED lotus murals and bespoke brass trims always steal the show! #RaigonArt",
      poster: "assets/Slide-4.jpeg",
      videoSrc: "assets/Video-2.mp4",
      reelUrl: "https://www.instagram.com/raigon_art/reels/",
      badgeTitle: "5.0 ★ Architect Choice",
      badgeSub: "Ernakulam & Kerala Installations",
    },
    {
      handle: "@meera_homedecor",
      meta: "Bengaluru • 230K Followers",
      quote:
        "My go-to wall art gallery! Ordered their 6-piece botanical collage set with shatterproof acrylic — packed safely and delivered right on schedule. #RaigonArt",
      poster: "assets/Slide-3.jpeg",
      videoSrc: "assets/Video-3.mp4",
      reelUrl: "https://www.instagram.com/raigon_art/reels/",
      badgeTitle: "5.0 ★ Verified Home Décor",
      badgeSub: "Pan-India Safe Delivery",
    },
    {
      handle: "@kerala_craft_house",
      meta: "Dubai Export • 110K Followers",
      quote:
        "Imported 40+ Kerala Kathakali murals and carved polyresin frames from Raigon Art Gallery for our Dubai showroom. Export packing was flawless! #RaigonArt",
      poster: "assets/Slide-2.jpeg",
      videoSrc: "assets/Video-4.mp4",
      reelUrl: "https://www.instagram.com/raigon_art/reels/",
      badgeTitle: "5.0 ★ Global Export Partner",
      badgeSub: "Worldwide Crate Packaging",
    },
    {
      handle: "@rahul_clicks",
      meta: "Trivandrum • 64K Followers",
      quote:
        "Dropped by Kollamkonam Junction for one MDF family tree collage frame and walked out with three! Best craftsmanship & framing prices in Kerala. #RaigonArt",
      poster: "assets/Slide-3.jpeg",
      videoSrc: "assets/Video-5.mp4",
      reelUrl: "https://www.instagram.com/raigon_art/reels/",
      badgeTitle: "5.0 ★ Walk-In Customer",
      badgeSub: "Kollamkonam, Trivandrum",
    },
  ];

  function updateReelsControls() {
    if (!reelsTrack || !reelsProgressThumb) return;
    const maxScroll = reelsTrack.scrollWidth - reelsTrack.clientWidth;

    if (maxScroll <= 2) {
      reelsProgressThumb.style.width = "100%";
      reelsProgressThumb.style.transform = "translate3d(0, 0, 0)";
      reelsPrevBtn.classList.add("is-hidden");
      reelsNextBtn.classList.add("is-hidden");
      return;
    }

    const visibleRatio = reelsTrack.clientWidth / reelsTrack.scrollWidth;
    const thumbPct = Math.max(20, Math.min(85, visibleRatio * 100));
    reelsProgressThumb.style.width = `${thumbPct}%`;

    const progress = reelsTrack.scrollLeft / maxScroll;
    const maxTravelPct = ((100 - thumbPct) / thumbPct) * 100;
    reelsProgressThumb.style.transform = `translate3d(${progress * maxTravelPct}%, 0, 0)`;

    reelsPrevBtn.classList.toggle("is-hidden", reelsTrack.scrollLeft <= 6);
    reelsNextBtn.classList.toggle("is-hidden", reelsTrack.scrollLeft >= maxScroll - 6);
  }

  function renderReelsAndReviews() {
    if (!reelsTrack) return;

    reelsTrack.innerHTML = REELS_DATA.map(
      (item, idx) => `
      <article class="reel-review-card" data-reel-idx="${idx}">
        <div class="reel-media-pane">
          <img class="reel-poster-motion" src="${item.poster}" width="1600" height="${item.poster === "assets/Slide-1.jpeg" ? "640" : "600"}" alt="${item.handle} Raigon Art Reel" loading="lazy" decoding="async" draggable="false" />
          ${item.videoSrc
          ? `<video class="reel-video-el" data-src="${item.videoSrc}" poster="${item.poster}" playsinline autoplay muted loop preload="none" onerror="this.remove()"></video>`
          : ""
        }
          <div class="reel-media-scrim"></div>
          <div class="reel-controls">
            <button class="reel-ctrl-btn" type="button" data-reel-toggle="play" aria-label="Pause reel">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            </button>
            <button class="reel-ctrl-btn" type="button" data-reel-toggle="mute" aria-label="Unmute reel">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            </button>
          </div>
          <span class="reel-play-badge" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="7 4 21 12 7 20 7 4" />
            </svg>
          </span>
          <a class="reel-ig-pill" href="${item.reelUrl}" target="_blank" rel="noopener noreferrer">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Watch Reel ↗
          </a>
        </div>

        <div class="reel-review-pane">
          <div>
            <div class="reel-author-head">
              <span class="reel-author-row">
                ${item.handle}
                <svg class="verified-badge" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m8.8 12.2 2.1 2.1 4.4-4.6" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <span class="reel-followers">${item.meta}</span>
            </div>
            <p class="reel-quote">${item.quote}</p>
          </div>

          <a class="reel-product-card" href="${item.reelUrl}" target="_blank" rel="noopener noreferrer">
            <span class="reel-badge-icon" aria-hidden="true">
              <img src="assets/raigon-logo.jpg" width="512" height="480" alt="" loading="lazy" decoding="async" />
            </span>
            <div class="reel-product-info">
              <div class="reel-product-name">${item.badgeTitle}</div>
              <div class="reel-product-price">${item.badgeSub}</div>
            </div>
            <span class="reel-card-arrow" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </article>
    `
    ).join("");

    // Wire play/pause, autoplay on mouse move / hover, mute & Instagram Reel lightbox click
    const PAUSE_ICON = `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>`;
    const PLAY_ICON = `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>`;

    // Lazy-hydrate reel videos near viewport + smooth play/pause sync
    const hydrateReelVideo = (vid) => {
      if (vid && !vid.getAttribute("src") && vid.dataset.src) {
        vid.src = vid.dataset.src;
        vid.preload = "metadata";
        vid.load();
      }
    };

    const reelsSectionEl = document.getElementById("reelsReviewsSection");
    if (reelsSectionEl && "IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reelsTrack.querySelectorAll(".reel-video-el").forEach(hydrateReelVideo);
              sectionObserver.unobserve(reelsSectionEl);
            }
          });
        },
        { rootMargin: "360px 0px" }
      );
      sectionObserver.observe(reelsSectionEl);
    }

    reelsTrack.querySelectorAll(".reel-review-card").forEach((card, idx) => {
      const mediaPane = card.querySelector(".reel-media-pane");
      const video = card.querySelector(".reel-video-el");
      const playBtn = card.querySelector('[data-reel-toggle="play"]');
      const muteBtn = card.querySelector('[data-reel-toggle="mute"]');
      const item = REELS_DATA[idx];
      let manuallyPaused = false;

      function ensurePlaying() {
        card.classList.remove("is-paused");
        if (video) {
          hydrateReelVideo(video);
          if (video.paused) {
            video.play().catch(() => { });
          }
        }
        playBtn.setAttribute("aria-label", "Pause reel");
        playBtn.innerHTML = PAUSE_ICON;
      }

      if (video) {
        video.muted = true;
        const markReady = () => video.classList.add("is-ready");
        video.addEventListener("loadeddata", markReady, { once: true });
        video.addEventListener("playing", markReady, { once: true });
        video.addEventListener("canplay", () => {
          if (!manuallyPaused) ensurePlaying();
        });
        if (video.readyState >= 2) markReady();
      }

      if ("IntersectionObserver" in window && video) {
        const cardVisObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                if (!manuallyPaused) ensurePlaying();
              } else if (!video.paused) {
                video.pause();
              }
            });
          },
          { threshold: 0.1 }
        );
        cardVisObserver.observe(card);
      }

      // Auto-play / resume when hovering or moving mouse across the reel card
      card.addEventListener("mouseenter", () => {
        manuallyPaused = false;
        ensurePlaying();
      });

      card.addEventListener("mousemove", () => {
        if (!manuallyPaused && video && video.paused) {
          ensurePlaying();
        }
      });

      mediaPane.addEventListener("click", (e) => {
        if (e.target.closest(".reel-ctrl-btn") || e.target.closest(".reel-ig-pill")) {
          return;
        }
        window.open(item.reelUrl, "_blank", "noopener,noreferrer");
      });

      playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const paused = card.classList.toggle("is-paused");
        manuallyPaused = paused;
        if (video) {
          if (paused) video.pause();
          else video.play().catch(() => { });
        }
        playBtn.setAttribute("aria-label", paused ? "Play reel" : "Pause reel");
        playBtn.innerHTML = paused ? PLAY_ICON : PAUSE_ICON;
      });

      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isMuted = muteBtn.dataset.muted !== "false";
        const nextMuted = !isMuted;
        muteBtn.dataset.muted = String(nextMuted);
        if (video) video.muted = nextMuted;
        muteBtn.setAttribute("aria-label", nextMuted ? "Unmute reel" : "Mute reel");
        muteBtn.innerHTML = nextMuted
          ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>`
          : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>`;
      });
    });

    reelsTrack.querySelectorAll("[data-open-products]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = "collections.html";
      });
    });

    requestAnimationFrame(updateReelsControls);
  }

  if (reelsTrack) {
    renderReelsAndReviews();

    reelsPrevBtn.addEventListener("click", () => {
      const step = Math.max(320, reelsTrack.clientWidth * 0.48);
      reelsTrack.scrollBy({ left: -step, behavior: "smooth" });
    });

    reelsNextBtn.addEventListener("click", () => {
      const step = Math.max(320, reelsTrack.clientWidth * 0.48);
      reelsTrack.scrollBy({ left: step, behavior: "smooth" });
    });

    reelsTrack.addEventListener("scroll", updateReelsControls, { passive: true });
    window.addEventListener("resize", updateReelsControls);

    // Drag-to-scroll on desktop
    let isDraggingReels = false;
    let reelsDragStartX = 0;
    let reelsDragStartScroll = 0;

    reelsTrack.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      isDraggingReels = true;
      reelsDragStartX = e.pageX;
      reelsDragStartScroll = reelsTrack.scrollLeft;
      reelsTrack.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDraggingReels) return;
      const dx = e.pageX - reelsDragStartX;
      reelsTrack.scrollLeft = reelsDragStartScroll - dx;
    });

    window.addEventListener("mouseup", () => {
      if (!isDraggingReels) return;
      isDraggingReels = false;
      reelsTrack.classList.remove("is-dragging");
    });
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function mapScrollToChapterOffset(p) {
    // 3 chapters => offsets 0%, -33.3333%, -66.6667% with smooth dwell & glide
    if (p <= 0.16) return 0;
    if (p <= 0.42) {
      const local = (p - 0.16) / (0.42 - 0.16);
      return -33.3333 * easeInOutCubic(local);
    }
    if (p <= 0.58) return -33.3333;
    if (p <= 0.84) {
      const local = (p - 0.58) / (0.84 - 0.58);
      return -33.3333 - 33.3334 * easeInOutCubic(local);
    }
    return -66.6667;
  }

  function handlePageScroll() {
    if (!exploreSection) return;
    const rect = exploreSection.getBoundingClientRect();
    const headerSwitch = rect.top <= 72;
    siteHeader.classList.toggle("is-scrolled", headerSwitch);

    if (pageShell) {
      const vh = window.innerHeight || 1;
      const overlap = Math.max(0, Math.min(1, (vh - rect.top) / vh));
      pageShell.style.opacity = String(1 - overlap * 0.25);
      pageShell.style.transform = `scale(${1 - overlap * 0.025})`;
      pageShell.style.pointerEvents = overlap > 0.65 ? "none" : "auto";
    }

    if (cursorArrowBtn) {
      if (rect.top < window.innerHeight * 0.5) {
        cursorArrowBtn.classList.add("is-hidden");
      } else if (!pointer.active) {
        cursorArrowBtn.classList.remove("is-hidden");
      }
    }

    if (editorialShowcase && showcaseHeadlineTrack) {
      const sRect = editorialShowcase.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(1, sRect.height - vh);
      const progress = Math.max(0, Math.min(1, -sRect.top / scrollable));
      const offsetPct = mapScrollToChapterOffset(progress);
      showcaseHeadlineTrack.style.transform = `translate3d(0, ${offsetPct}%, 0)`;
    }

    if (reelsReviewsSection && reelsSweepFill) {
      const rRect = reelsReviewsSection.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Sweeps from 32% -> 100% as the section enters from bottom into view
      const raw = (vh * 0.92 - rRect.top) / (vh * 0.55);
      const clamped = Math.max(0, Math.min(1, raw));
      const sweepPct = 32 + clamped * 68;
      reelsSweepFill.style.setProperty("--sweep", `${sweepPct.toFixed(2)}%`);
    }
  }

  window.addEventListener("scroll", handlePageScroll, { passive: true });
  window.addEventListener("resize", handlePageScroll, { passive: true });
  handlePageScroll();

  /* ---------------------------------------------------------
     Raigon Art 35-Year Heritage Storyteller + Back-to-Top
  --------------------------------------------------------- */
  const frameFinderSection = document.getElementById("frameFinderSection");
  const storyStage = document.getElementById("storyStage");
  const storySteps = Array.from(document.querySelectorAll("[data-story-step]"));
  const storyPillars = Array.from(document.querySelectorAll("[data-story-jump]"));
  const storyVisuals = Array.from(document.querySelectorAll("[data-story-visual]"));
  const backToTopBtn = document.getElementById("backToTopBtn");

  const STORY_CHAPTERS = [
    {
      heading: "Born in Trivandrum 35 Years Ago",
      excerpt:
        "Started 35 years ago by T.S. John as a humble retail and wholesale printed picture store in Trivandrum, soon expanding into handcrafted framing for photos, paintings, and cherished artwork.",
    },
    {
      heading: "Crafted by Artist & Designer Raigon John",
      excerpt:
        "Led today by founder's son Raigon John — designer, artist, photographer, and concept art developer — bringing an unmatched eye for understanding client needs and installing bespoke décor.",
    },
    {
      heading: "From Kerala to New Zealand & Beyond",
      excerpt:
        "Now a full-fledged Art Gallery with major outlets across Trivandrum, Ernakulam, Tamil Nadu, and New Zealand — actively championing fine art development and cultural promotion.",
    },
  ];

  let storyIdx = 0;
  let storyTimerId = null;

  function renderStoryChapter(idx, restartTimer = true) {
    if (!storyStage) return;
    storyIdx = ((idx % STORY_CHAPTERS.length) + STORY_CHAPTERS.length) % STORY_CHAPTERS.length;

    storySteps.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === storyIdx);
      btn.classList.toggle("is-done", i < storyIdx);
    });

    storyPillars.forEach((pill) => {
      const target = Number(pill.getAttribute("data-story-jump"));
      pill.classList.toggle("is-active", target === storyIdx);
    });

    storyVisuals.forEach((vis) => {
      const visIdx = Number(vis.getAttribute("data-story-visual"));
      const active = visIdx === storyIdx;
      vis.classList.toggle("is-active", active);
      vis.setAttribute("aria-hidden", String(!active));
    });

    const chapter = STORY_CHAPTERS[storyIdx];
    storyStage.style.animation = "none";
    void storyStage.offsetWidth;
    storyStage.style.animation = "";

    storyStage.innerHTML = `
        <h3 class="finder-question">${chapter.heading}</h3>
        <p class="story-excerpt">${chapter.excerpt}</p>
      `;

    if (restartTimer) {
      clearInterval(storyTimerId);
      storyTimerId = setInterval(() => {
        renderStoryChapter(storyIdx + 1, false);
      }, 6200);
    }
  }

  if (storyStage) {
    renderStoryChapter(0, true);

    storySteps.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.getAttribute("data-story-step"));
        renderStoryChapter(target, true);
      });
    });

    storyPillars.forEach((pill) => {
      pill.addEventListener("click", () => {
        const target = Number(pill.getAttribute("data-story-jump"));
        renderStoryChapter(target, true);
      });
    });
  }

  if (frameFinderSection && "IntersectionObserver" in window) {
    const finderObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            frameFinderSection.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.2 }
    );
    finderObserver.observe(frameFinderSection);
  } else if (frameFinderSection) {
    frameFinderSection.classList.add("is-visible");
  }

  if (backToTopBtn) {
    window.addEventListener(
      "scroll",
      () => {
        backToTopBtn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.7);
      },
      { passive: true }
    );
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Showcase Card Frame Specification Modal
  const SHOWCASE_ORDER = [
    "custom-frames",
    "imported-frames",
    "photo-gifts",
    "leather-canvas",
    "wall-art",
    "wholesale-frames",
  ];

  const SPEC_ICONS = [
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>',
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3H3v18h18V3z"/><path d="M3 9h4M3 15h4M9 3v4M15 3v4"/></svg>',
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
  ];

  const SHOWCASE_FRAME_DETAILS = {
    "custom-frames": {
      eyebrow: "CUSTOM FRAMING STUDIO",
      title: "Custom Photo Frames",
      titleHtml: "Custom Photo <em>Frames</em>",
      pricePill: "From ₹990 • Custom Sizes",
      img: "assets/Slide-3.jpeg",
      desc: "Precision-mitred custom frames tailored to portraits, certificates, wedding memories, and modern home interiors with archival acid-free mat boards.",
      specs: [
        { label: "Frame Materials", value: "Seasoned Kerala Teak, Pine Wood, MDF & Aluminium" },
        { label: "Glass & Glazing", value: "2mm Clear Float Glass, Non-Reflective & Acrylic" },
        { label: "Sizes & Mounting", value: "A4, A3, 12x18\", 24x36\" & Custom Inch Sizing" },
        { label: "Studio Turnaround", value: "2–4 Working Days • Ready-to-Hang Hardware" },
      ],
    },
    "imported-frames": {
      eyebrow: "KOREAN & HANDMADE COLLECTION",
      title: "Handmade Imported Frames",
      titleHtml: "Handmade Imported <em>Frames</em>",
      pricePill: "From ₹1,690 • Premium Moulding",
      img: "assets/Slide-4.jpeg",
      desc: "Architectural Korean-imported PS and hand-finished polyresin profiles engineered for heirloom durability, zero warping, and sharp gallery corners.",
      specs: [
        { label: "Frame Materials", value: "Korean-Imported Moulding & Carved Polyresin" },
        { label: "Glass & Protection", value: "UV-Filtered Gallery Glass • Moisture-Sealed Back" },
        { label: "Ideal Formats", value: "Quotes Frames, Modern Arts & Living Room Sets" },
        { label: "Dispatch & Export", value: "Foam Corner Crating • India & Overseas Delivery" },
      ],
    },
    "photo-gifts": {
      eyebrow: "BESPOKE KEEPSAKES",
      title: "Personalized Photo Gifts",
      titleHtml: "Personalized Photo <em>Gifts</em>",
      pricePill: "From ₹990 • Gift Ready",
      img: "assets/Slide-4.jpeg",
      desc: "Multi-photo collage layouts, tree frames, and illuminated keepsake boxes crafted with archival prints for anniversaries, weddings, and milestone gifting.",
      specs: [
        { label: "Frame Materials", value: "Layered MDF Wood, Clear Acrylic & LED Trim" },
        { label: "Print Finish", value: "Waterproof Satin & Textured Metallic Photo Print" },
        { label: "Popular Layouts", value: "5-Grid Collage, Family Tree & 3D Keepsake Box" },
        { label: "Packaging", value: "Shock-Proof Gift Box • Express Kerala Shipping" },
      ],
    },
    "leather-canvas": {
      eyebrow: "TEXTURED RELIEF & FINE CANVAS",
      title: "Leather Embossed & Canvas",
      titleHtml: "Leather Embossed &amp; <em>Canvas</em>",
      pricePill: "From ₹2,190 • Handcrafted",
      img: "assets/Slide-1.jpeg",
      desc: "Deep-relief handcrafted leather embossed wall art paired alongside archival museum-grade stretched canvas framed in floating wooden borders.",
      specs: [
        { label: "Art Mediums", value: "Hand-Embossed Leather & 380GSM Cotton Canvas" },
        { label: "Outer Framing", value: "Float-Mount Solid Teak & Hand-Rubbed Gold Leaf" },
        { label: "Standard Dimensions", value: "16x24\", 24x36\", 36x48\" & Custom Panoramic" },
        { label: "Surface Care", value: "UV-Protected Matte Coat • Fade-Resistant Finish" },
      ],
    },
    "wall-art": {
      eyebrow: "HERITAGE & FINE ART",
      title: "Wall Art & Artwork",
      titleHtml: "Wall Art &amp; <em>Artwork</em>",
      pricePill: "From ₹1,499 • Devotional & Modern",
      img: "assets/Slide-2.jpeg",
      desc: "Curated Kerala Mural Paintings, Raja Ravi Varma classic reproductions, Modern Abstracts, and serene Hindu, Christian, Muslim & Buddha wall art.",
      specs: [
        { label: "Art Categories", value: "Mural Paintings, Raja Ravi Varma & Indian Traditional" },
        { label: "Lighting Options", value: "Optional Warm Backlit LED Halo Integration" },
        { label: "Frame Moulding", value: "Carved Antique Borders & Hand-Polished Timber" },
        { label: "Curation Support", value: "Custom Interior Color Matching in Showroom" },
      ],
    },
    "wholesale-frames": {
      eyebrow: "B2B, STUDIOS & EXPORT",
      title: "Wholesale & Retail Frames",
      titleHtml: "Wholesale &amp; Retail <em>Frames</em>",
      pricePill: "Studio Tier Rates • MOQ Flexible",
      img: "assets/Slide-3.jpeg",
      desc: "Direct manufacturer pricing for photo studios, interior designers, hospitality projects, and retail dealers across Kerala, India, and New Zealand.",
      specs: [
        { label: "Supply Range", value: "Length Mouldings, Pre-Cut Frames & Finished Sets" },
        { label: "Core Stock", value: "Korean PS, Solid Teak, Polyresin, MDF & Glass" },
        { label: "Custom Branding", value: "Uniform Project Sizing & Architect Specification" },
        { label: "Global Logistics", value: "Export-Grade Wooden Crates & Bulk Dispatch" },
      ],
    },
  };

  const detailBackdrop = document.getElementById("frameDetailModalBackdrop");
  const detailDialog = detailBackdrop && detailBackdrop.querySelector(".frame-detail-dialog");
  const detailContentEl = document.getElementById("frameDetailContent");
  const detailCloseBtn = document.getElementById("frameDetailClose");
  const detailPrevBtn = document.getElementById("frameDetailPrev");
  const detailNextBtn = document.getElementById("frameDetailNext");
  const detailCounterEl = document.getElementById("frameDetailCounter");
  const detailImgEl = document.getElementById("frameDetailImg");
  const detailPriceText = document.getElementById("frameDetailPriceText");
  const detailEyebrow = document.getElementById("frameDetailEyebrow");
  const detailTitle = document.getElementById("frameDetailTitle");
  const detailDesc = document.getElementById("frameDetailDesc");
  const detailSpecs = document.getElementById("frameDetailSpecs");
  const detailWaLink = document.getElementById("frameDetailWaLink");
  const showcaseCards = document.querySelectorAll(".showcase-card[data-frame-detail]");

  if (detailBackdrop && detailTitle && showcaseCards.length) {
    let lastShowcaseTrigger = null;
    let activeKey = "custom-frames";

    const updateWaHref = (data) => {
      if (!detailWaLink || !data) return;
      const waMsg = encodeURIComponent(
        `*RAIGON ART GALLERY — FRAME DETAILS INQUIRY*\n` +
          `*Collection:* ${data.title}\n` +
          `*Materials:* ${data.specs[0].value}\n\n` +
          `Please share custom sizing options, exact pricing, and availability.`
      );
      detailWaLink.href = `https://wa.me/919747099559?text=${waMsg}`;
    };

    const populateFrameDetail = (key, animateSwap) => {
      const data = SHOWCASE_FRAME_DETAILS[key];
      if (!data) return;
      activeKey = key;
      const idx = SHOWCASE_ORDER.indexOf(key);
      if (detailCounterEl && idx !== -1) {
        detailCounterEl.textContent = `0${idx + 1} / 0${SHOWCASE_ORDER.length}`;
      }

      const applyData = () => {
        if (detailImgEl) {
          detailImgEl.src = data.img;
          detailImgEl.alt = `${data.title} — Raigon Art Gallery`;
        }
        if (detailPriceText) detailPriceText.textContent = data.pricePill;
        if (detailEyebrow) detailEyebrow.textContent = data.eyebrow;
        detailTitle.innerHTML = data.titleHtml || data.title;
        if (detailDesc) detailDesc.textContent = data.desc;

        if (detailSpecs) {
          detailSpecs.innerHTML = data.specs
            .map(
              (s, sIdx) => `
              <div class="frame-spec-box">
                <span class="frame-spec-icon" aria-hidden="true">${SPEC_ICONS[sIdx % SPEC_ICONS.length]}</span>
                <div>
                  <span class="frame-spec-label">${s.label}</span>
                  <span class="frame-spec-value">${s.value}</span>
                </div>
              </div>`
            )
            .join("");
        }

        updateWaHref(data);
      };

      if (animateSwap && detailContentEl) {
        detailContentEl.classList.add("is-switching");
        setTimeout(() => {
          applyData();
          detailContentEl.classList.remove("is-switching");
        }, 160);
      } else {
        applyData();
      }
    };

    const closeFrameDetailModal = () => {
      detailBackdrop.classList.remove("is-open");
      setTimeout(() => {
        detailBackdrop.hidden = true;
      }, 240);
      document.body.style.overflow = "";
      if (lastShowcaseTrigger && typeof lastShowcaseTrigger.focus === "function") {
        lastShowcaseTrigger.focus();
      }
      lastShowcaseTrigger = null;
    };

    const openFrameDetailModal = (key, triggerEl) => {
      if (!SHOWCASE_FRAME_DETAILS[key]) return;
      lastShowcaseTrigger = triggerEl || document.activeElement;
      populateFrameDetail(key, false);
      detailBackdrop.hidden = false;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          detailBackdrop.classList.add("is-open");
          if (detailDialog) detailDialog.focus();
        });
      });
    };

    const stepShowcase = (delta) => {
      const idx = SHOWCASE_ORDER.indexOf(activeKey);
      const nextIdx = (idx + delta + SHOWCASE_ORDER.length) % SHOWCASE_ORDER.length;
      populateFrameDetail(SHOWCASE_ORDER[nextIdx], true);
    };

    showcaseCards.forEach((card) => {
      const key = card.getAttribute("data-frame-detail");
      card.addEventListener("click", (e) => {
        const viewBtn = card.querySelector("[data-frame-detail-btn]");
        if (e.target.closest("[data-frame-detail-btn]")) {
          e.stopPropagation();
        }
        openFrameDetailModal(key, viewBtn || card);
      });
    });

    if (detailPrevBtn) detailPrevBtn.addEventListener("click", () => stepShowcase(-1));
    if (detailNextBtn) detailNextBtn.addEventListener("click", () => stepShowcase(1));

    if (detailCloseBtn) {
      detailCloseBtn.addEventListener("click", closeFrameDetailModal);
    }

    detailBackdrop.addEventListener("click", (e) => {
      if (e.target === detailBackdrop) closeFrameDetailModal();
    });

    document.addEventListener("keydown", (e) => {
      if (detailBackdrop.hidden) return;
      if (e.key === "Escape") closeFrameDetailModal();
      else if (e.key === "ArrowLeft") stepShowcase(-1);
      else if (e.key === "ArrowRight") stepShowcase(1);
    });
  }
})();
