/* ==========================================================================
   Vajrox Games - Shared Behavior Script
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const header = document.querySelector(".site-header");
  const scrollTopBtn = document.querySelector(".scroll-top-btn");
  const menuToggle = document.querySelector("[data-menu-open]");
  const menuCloseButtons = document.querySelectorAll("[data-menu-close]");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");

  // 1. Sticky Header State & Scroll-to-Top Button
  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", y > 420);
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Accessible Mobile Navigation Drawer
  let lastFocusedElement = null;

  function openDrawer() {
    if (!drawer || !backdrop) return;
    lastFocusedElement = document.activeElement;
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
    }
    document.body.style.overflow = "hidden";
    const closeBtn = drawer.querySelector("[data-menu-close]");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
    }
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", openDrawer);
  }

  menuCloseButtons.forEach(function (btn) {
    btn.addEventListener("click", closeDrawer);
  });

  if (backdrop) {
    backdrop.addEventListener("click", closeDrawer);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  // 3. FAQ Accordion
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");

      // Collapse sibling items for a clean single-open accordion feel
      const group = item.closest(".faq-grid");
      if (group) {
        group.querySelectorAll(".faq-item.is-open").forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove("is-open");
            const btn = openItem.querySelector(".faq-trigger");
            if (btn) btn.setAttribute("aria-expanded", "false");
          }
        });
      }

      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // 4. Scroll Reveal Observer
  const revealNodes = document.querySelectorAll("[data-reveal]");
  if (revealNodes.length > 0) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      revealNodes.forEach(function (node) {
        observer.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add("is-revealed");
      });
    }
  }
})();
