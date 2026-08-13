(() => {
  "use strict";

  /* ---------------- Navbar scroll transition ---------------- */
  const navbar = document.querySelector(".navbar");
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile hamburger menu ---------------- */
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const setMenu = (open) => {
    if (!hamburger || !mobileMenu) return;
    hamburger.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  hamburger?.addEventListener("click", () => {
    setMenu(hamburger.getAttribute("aria-expanded") !== "true");
  });
  mobileMenu?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------------- Active nav link on scroll ---------------- */
  const navLinks = document.querySelectorAll(".nav-links a[href^='#'], .mobile-menu a[href^='#']");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          document.querySelectorAll(".nav-links a").forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------------- Scroll-reveal animations ---------------- */
  const revealEls = document.querySelectorAll(".reveal, .reveal-scale");
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------------- Menu: build & filter ---------------- */
  const menuTabsEl = document.querySelector(".menu-tabs");
  const menuPanelsEl = document.querySelector(".menu-panels");

  const priceLabel = (item) =>
    item.placeholder || item.price == null
      ? "يُحدَّد عند الطلب"
      : `${item.price} ﷼`;

  const emptyStateHTML = () => `
    <div class="menu-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V6a2 2 0 0 1 2-2h9l5 5v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M14 4v4a1 1 0 0 0 1 1h4"/><path d="M9 13h6M9 17h6"/></svg>
      <strong>هذا القسم قيد التحديث</strong>
      <p>سيتم إضافة الأصناف والأسعار فور توفر البيانات الرسمية من قائمة Foodlee. يمكنك تصفح الطلب مباشرة من المنصة الآن.</p>
      <a class="btn btn-sm btn-ghost order-link" href="https://foodlee.io/home?q=6q2pA2pncerv31qtUZnR" target="_blank" rel="noopener noreferrer">تصفح المنيو على Foodlee</a>
    </div>`;

  const itemHTML = (item) => `
    <article class="menu-item">
      <div class="thumb"><img src="${item.image}" alt="${item.name}" loading="lazy" width="84" height="84"></div>
      <div class="info">
        <h4>${item.name}</h4>
        <p>${item.description}</p>
      </div>
      <div class="side">
        <span class="price ${item.placeholder ? "is-placeholder" : ""}">${priceLabel(item)}</span>
        <a class="btn btn-sm btn-gold order-link" href="https://foodlee.io/home?q=6q2pA2pncerv31qtUZnR" target="_blank" rel="noopener noreferrer">اطلب الآن</a>
      </div>
    </article>`;

  function initMenu() {
    if (!menuTabsEl || !menuPanelsEl || typeof MENU_CATEGORIES === "undefined") return;

    menuTabsEl.innerHTML = MENU_CATEGORIES.map(
      (cat, i) =>
        `<button class="menu-tab${i === 0 ? " is-active" : ""}" data-target="panel-${cat.id}" role="tab" aria-selected="${i === 0}">${cat.label}</button>`
    ).join("");

    menuPanelsEl.innerHTML = MENU_CATEGORIES.map((cat, i) => {
      const items = MENU_ITEMS[cat.id] || [];
      const body = items.length ? items.map(itemHTML).join("") : emptyStateHTML();
      return `<div class="menu-panel${i === 0 ? " is-active" : ""}" id="panel-${cat.id}" role="tabpanel">
                <div class="menu-items">${items.length ? body : ""}</div>
                ${items.length ? "" : body}
              </div>`;
    }).join("");

    menuTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".menu-tab");
      if (!btn) return;
      menuTabsEl.querySelectorAll(".menu-tab").forEach((t) => {
        t.classList.toggle("is-active", t === btn);
        t.setAttribute("aria-selected", String(t === btn));
      });
      menuPanelsEl.querySelectorAll(".menu-panel").forEach((p) => {
        p.classList.toggle("is-active", p.id === btn.dataset.target);
      });
    });
  }
  initMenu();

  /* ---------------- Gallery lightbox ---------------- */
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector("figcaption");
  let currentIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !lightboxImg) return;
    currentIndex = index;
    const item = galleryItems[currentIndex];
    const img = item.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = img.alt;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox?.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  function stepLightbox(dir) {
    currentIndex = (currentIndex + dir + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  }

  galleryItems.forEach((item, i) =>
    item.addEventListener("click", () => openLightbox(i))
  );
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.querySelector(".lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
  lightbox?.querySelector(".lightbox-next")?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") stepLightbox(1);
    if (e.key === "ArrowLeft") stepLightbox(-1);
  });

  /* ---------------- Reservation form (front-end only, no backend) ---------------- */
  const resForm = document.querySelector(".res-form");
  const resStatus = document.querySelector(".res-status");

  function setFieldError(field, message) {
    const wrap = field.closest(".field");
    const errorEl = wrap?.querySelector(".error-msg");
    wrap?.classList.toggle("has-error", Boolean(message));
    if (errorEl) errorEl.textContent = message || "";
  }

  function validateReservation(form) {
    let valid = true;
    const name = form.querySelector("#res-name");
    const phone = form.querySelector("#res-phone");
    const date = form.querySelector("#res-date");
    const time = form.querySelector("#res-time");
    const guests = form.querySelector("#res-guests");

    if (!name.value.trim()) {
      setFieldError(name, "يرجى إدخال الاسم الكامل.");
      valid = false;
    } else setFieldError(name, "");

    const phonePattern = /^(05|5)[0-9]{8}$/;
    if (!phonePattern.test(phone.value.trim().replace(/\s|-/g, ""))) {
      setFieldError(phone, "يرجى إدخال رقم جوال سعودي صحيح، مثال: 05XXXXXXXX");
      valid = false;
    } else setFieldError(phone, "");

    if (!date.value) {
      setFieldError(date, "يرجى اختيار التاريخ.");
      valid = false;
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(date.value);
      if (chosen < today) {
        setFieldError(date, "لا يمكن اختيار تاريخ سابق.");
        valid = false;
      } else setFieldError(date, "");
    }

    if (!time.value) {
      setFieldError(time, "يرجى اختيار الوقت.");
      valid = false;
    } else setFieldError(time, "");

    if (!guests.value || Number(guests.value) < 1) {
      setFieldError(guests, "يرجى تحديد عدد الأشخاص.");
      valid = false;
    } else setFieldError(guests, "");

    return valid;
  }

  resForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    resStatus?.classList.remove("is-visible", "is-error");
    if (!validateReservation(resForm)) return;

    /* لا يوجد نظام حجوزات فعلي (Backend) متصل بعد — هذا نموذج طلب أولي فقط. */
    if (resStatus) {
      resStatus.textContent =
        "تم استلام طلب الحجز. هذا النموذج حاليًا لالتقاط الطلبات فقط ولا يُمثّل تأكيدًا نهائيًا — سيتواصل معك فريق شهرامان هاتفيًا لتأكيد الحجز.";
      resStatus.classList.add("is-visible");
    }
    resForm.reset();
  });

  /* ---------------- Footer year ---------------- */
  const yearEl = document.querySelector("#footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
