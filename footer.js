(() => {
  "use strict";

  const footer = document.getElementById("siteFooter");
  if (!footer) return;

  const subscribeForm = document.getElementById("footerSubscribeForm");
  const subscribeInput = document.getElementById("footerSubscribeInput");
  const subscribeStatus = document.getElementById("footerSubscribeStatus");
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll-triggered staggered reveal across footer columns & cards
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            footer.classList.add("is-in-view");
            observer.unobserve(footer);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(footer);
  } else {
    footer.classList.add("is-in-view");
  }

  // Quick framing preset chips + direct WhatsApp concierge submit
  const quickChips = footer.querySelectorAll(".footer-quick-chip");
  if (quickChips.length && subscribeInput) {
    quickChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const preset = chip.getAttribute("data-footer-preset") || "";
        const current = subscribeInput.value.trim();
        const existingPreset = Array.from(quickChips).find((c) =>
          current.startsWith((c.getAttribute("data-footer-preset") || "").trim())
        );

        quickChips.forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");

        if (!current || existingPreset) {
          const rest = existingPreset
            ? current.slice((existingPreset.getAttribute("data-footer-preset") || "").length)
            : "";
          subscribeInput.value = preset + rest;
        } else {
          subscribeInput.value = preset + current;
        }
        subscribeInput.focus();
      });
    });
  }

  // Send entered customer details directly to Raigon Art Gallery WhatsApp order desk
  if (subscribeForm && subscribeInput && subscribeStatus) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = subscribeInput.value.trim();
      if (!val) {
        subscribeStatus.textContent =
          "Please enter your name, frame inquiry, or phone number.";
        subscribeStatus.classList.add("is-error");
        subscribeStatus.hidden = false;
        subscribeInput.focus();
        return;
      }

      const lines = [
        "*RAIGON ART GALLERY — QUICK FRAME ORDER*",
        "──────────────────────",
        `*Customer Details:* ${val}`,
        "",
        "Hello Raigon Art Gallery, please assist me with placing an order and share sizing & pricing details.",
      ];
      const msg = encodeURIComponent(lines.join("\n"));
      window.open(
        `https://wa.me/919747099559?text=${msg}`,
        "_blank",
        "noopener,noreferrer"
      );

      subscribeStatus.classList.remove("is-error");
      subscribeStatus.textContent =
        "Opening WhatsApp with your details to place your order...";
      subscribeStatus.hidden = false;
      subscribeInput.value = "";
    });
  }

  // Lazy-load and smoothly loop studio reel videos when approaching viewport
  const reelVideos = footer.querySelectorAll(".footer-insta-card video");
  if (reelVideos.length) {
    const hydrateVideo = (video) => {
      if (!video.getAttribute("src") && video.dataset.src) {
        video.src = video.dataset.src;
        video.preload = "metadata";
        video.load();
      }
    };

    reelVideos.forEach((video) => {
      const card = video.closest(".footer-insta-card");
      const posterUrl = video.getAttribute("poster");
      if (card && posterUrl) {
        card.style.backgroundImage = `url("${posterUrl}")`;
        card.style.backgroundSize = "cover";
        card.style.backgroundPosition = "center";
      }
      const markReady = () => video.classList.add("is-ready");
      video.addEventListener("loadeddata", markReady, { once: true });
      video.addEventListener("playing", markReady, { once: true });
      if (video.readyState >= 2) markReady();
    });

    if (!prefersReducedMotion) {
      const syncVideoPlayback = (shouldPlay) => {
        reelVideos.forEach((video) => {
          video.muted = true;
          if (shouldPlay) {
            hydrateVideo(video);
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }
          } else if (!video.paused) {
            video.pause();
          }
        });
      };

      if ("IntersectionObserver" in window) {
        const preloadObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                reelVideos.forEach(hydrateVideo);
                preloadObserver.unobserve(footer);
              }
            });
          },
          { rootMargin: "420px 0px" }
        );
        preloadObserver.observe(footer);

        const videoObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => syncVideoPlayback(entry.isIntersecting));
          },
          { threshold: 0.05 }
        );
        videoObserver.observe(footer);
      } else {
        syncVideoPlayback(true);
      }
    }
  }

  // Fit RAIGON ART footer wordmark cleanly to 100% container width
  const wordmarkBand = document.getElementById("footerWordmarkBand");
  const wordmarkLine = document.getElementById("footerWordmarkLine");
  if (wordmarkBand && wordmarkLine) {
    const fitWordmark = () => {
      const targetWidth = wordmarkBand.clientWidth;
      if (!targetWidth) return;
      wordmarkLine.style.fontSize = "";
      const currentSize = parseFloat(window.getComputedStyle(wordmarkLine).fontSize) || 120;
      const lineWidth = wordmarkLine.getBoundingClientRect().width || wordmarkLine.scrollWidth;
      if (!lineWidth) return;
      const scaledSize = Math.max(36, currentSize * ((targetWidth * 0.996) / lineWidth));
      wordmarkLine.style.fontSize = `${scaledSize.toFixed(2)}px`;
    };

    fitWordmark();
    window.addEventListener("resize", fitWordmark);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitWordmark).catch(() => {});
    }
  }

  // Store Policy, Terms & Shipping Disclosure Modal
  const policyBackdrop = document.getElementById("policyModalBackdrop");
  const policyDialog = policyBackdrop && policyBackdrop.querySelector(".policy-modal-dialog");
  const policyTitleEl = document.getElementById("policyModalTitle");
  const policyBodyEl = document.getElementById("policyModalBody");
  const policyCloseBtn = document.getElementById("policyModalClose");
  const policyTriggers = document.querySelectorAll("[data-policy-open]");

  if (policyBackdrop && policyTitleEl && policyBodyEl && policyTriggers.length) {
    const POLICY_COPY = {
      privacy: {
        title: "Privacy Policy",
        html:
          "<p><strong>No silent data collection:</strong> This showcase website does not set advertising cookies, third-party trackers, or background lead storage forms.</p>" +
          "<p><strong>Direct WhatsApp inquiries:</strong> When you click an Order or Inquiry action, your browser opens WhatsApp with the text you entered so our framing team at +91 97470 99559 can assist you directly.</p>" +
          "<p><strong>Showroom &amp; Contact:</strong> Raigon Art Gallery, Thiruvananthapuram, Kerala. Questions about your inquiry data can be raised directly on +91 97470 99559.</p>",
      },
      terms: {
        title: "Terms & Conditions",
        html:
          "<p><strong>Custom Sizing &amp; Quotes:</strong> Catalog prices listed in Indian Rupees (&#8377;) reflect standard reference sizes. Custom dimensions, museum glass, wood moulding, and bulk wholesale pricing are confirmed prior to order production.</p>" +
          "<p><strong>Handcrafted Variations:</strong> Solid teak, polyresin finishes, and bespoke matte mounts are crafted by hand in our studio; subtle grain or tone variations are natural marks of craft framing.</p>" +
          "<p><strong>Order Approval:</strong> Production begins only after design, dimensions, and delivery timeline are confirmed with you on WhatsApp or in showroom.</p>",
      },
      shipping: {
        title: "Shipping, Packing & Care",
        html:
          "<p><strong>Safe Dispatch:</strong> Every frame and 3D shadow box is corner-protected, foam-wrapped, and crated for Kerala delivery, pan-India transport, and international export including New Zealand.</p>" +
          "<p><strong>Outlets &amp; Pickup:</strong> Walk-in pickup and installation assistance are available across our Trivandrum, Ernakulam, Tamil Nadu, and New Zealand outlets.</p>" +
          "<p><strong>Frame Care:</strong> Wipe frames and acrylic or glass faces using a dry microfiber cloth away from direct harsh sunlight or damp walls.</p>",
      },
    };

    let lastTriggerEl = null;

    const closePolicyModal = () => {
      policyBackdrop.hidden = true;
      document.body.style.overflow = "";
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
      lastTriggerEl = null;
    };

    const openPolicyModal = (key, triggerEl) => {
      const entry = POLICY_COPY[key] || POLICY_COPY.privacy;
      lastTriggerEl = triggerEl || document.activeElement;
      policyTitleEl.textContent = entry.title;
      policyBodyEl.innerHTML = entry.html;
      policyBackdrop.hidden = false;
      document.body.style.overflow = "hidden";
      if (policyDialog) policyDialog.focus();
    };

    policyTriggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        openPolicyModal(btn.getAttribute("data-policy-open"), btn);
      });
    });

    if (policyCloseBtn) {
      policyCloseBtn.addEventListener("click", closePolicyModal);
    }

    policyBackdrop.addEventListener("click", (e) => {
      if (e.target === policyBackdrop) closePolicyModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !policyBackdrop.hidden) {
        closePolicyModal();
      }
    });
  }
})();
