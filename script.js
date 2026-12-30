// ====== Menu Data (Extracted accurately from the restaurant's printed menus) ======

const ICONS = {
  grill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1.5 3 4 4.5 4 8a4 4 0 1 1-8 0c0-1.5.5-3 1.5-4.5C10.5 7 11.5 5 12 2Z"/><path d="M5 19h14"/><path d="M7 15h10l-1 4H8l-1-4Z"/></svg>`,
  plate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`
};

const grillMeals = [
  {
    name: "وجبة اللمة",
    price: 780,
    desc: "فرخة (شيش - تكا) + نص كفتة + نص طرب + سلطة + طحينة + بيبسي",
    img: "assets/kofta-platter.jpg",
    tag: "مناسبة للمجموعات"
  },
  {
    name: "وجبة الشرقاوي",
    price: 210,
    desc: "ربع فرخة + حواوشي + ثمن كفتة + سلطة + طحينة + كانز + أرز",
    img: "assets/chicken-grilled.jpg",
    tag: "الأكثر تميزاً"
  },
  {
    name: "وجبة الصاروخ",
    price: 250,
    desc: "ربع فراخ + ربع كفتة + سلطة + طحينة + كانز + أرز",
    img: "assets/kofta-plate.jpg",
    tag: "مشبعة جداً"
  },
  {
    name: "وجبة التنوع",
    price: 150,
    desc: "ثمن كفتة + ثمن كبدة + ثمن ممبار + سلطة + طحينة + أرز + كانز",
    icon: "plate",
    tag: "تشكيلة مميزة"
  },
  {
    name: "وجبة كفتة",
    price: 110,
    desc: "ربع كفتة + أرز + عيش + طحينة + سلطة + كانز",
    img: "assets/kofta-plate.jpg",
    tag: "وجبة فردية"
  },
  {
    name: "وجبة ربع فرخة",
    price: 100,
    desc: "ربع فرخة + أرز + سلطة + عيش + طحينة",
    img: "assets/chicken-grilled.jpg",
    tag: "وجبة فردية"
  },
  {
    name: "بوكس السعادة",
    price: 150,
    desc: "2 كبدة + 1 مخ + 1 سمك فيليه + بيبسي هدية",
    img: "assets/fillet.jpg",
    tag: "بوكس مميز"
  }
];

const liverMeals = [
  {
    name: "وجبة العائلة",
    price: 850,
    desc: "كيلو كبدة + نص ممبار + ربع مخ + لترين بيبسي + سلطة + طحينة + عيش + مخلل",
    img: "assets/mixed-tray.jpg",
    tag: "عائلية"
  },
  {
    name: "وجبة جمبري وسط",
    price: 150,
    desc: "جمبري + أرز + سلطة + طحينة + 1 كانز",
    img: "assets/shrimp.jpg",
    tag: "بحريات"
  },
  {
    name: "وجبة الفرد الواحد",
    price: 150,
    desc: "ربع كبدة + ثمن ممبار",
    icon: "box",
    tag: "وجبة فردية"
  },
  {
    name: "وجبة مشكل",
    price: 110,
    desc: "كبدة + مخ + أرز + سلطة + طحينة + 1 كانز",
    img: "assets/mixed-liver-brain.jpg",
    tag: "الأكثر طلباً"
  },
  {
    name: "وجبة سمك فيليه",
    price: 100,
    desc: "فيليه + أرز + سلطة + طحينة + 1 كانز",
    img: "assets/fillet.jpg",
    tag: "بحريات"
  },
  {
    name: "وجبة إسكندراني",
    price: 100,
    desc: "إسكندراني + أرز + طحينة + سلطة + 1 كانز",
    icon: "grill",
    tag: "وجبة فردية"
  },
  {
    name: "وجبة كبدة",
    price: 90,
    desc: "كبدة + أرز + سلطة + طحينة + 1 كانز",
    img: "assets/mixed-liver-brain.jpg",
    tag: "توفير"
  }
];

const weightItems = [
  {
    name: "كفتة كندوز",
    category: "grills",
    subtitle: "مشوية على الفحم",
    img: "assets/kofta-platter.jpg",
    options: [
      { label: "ثمن", price: 65 },
      { label: "ربع", price: 130 },
      { label: "ثلث", price: 190 },
      { label: "نص", price: 250 },
      { label: "3/4", price: 370 },
      { label: "كيلو", price: 490 }
    ]
  },
  {
    name: "طرب",
    category: "grills",
    subtitle: "مشوي ومتبّل",
    icon: "grill",
    options: [
      { label: "ثمن", price: 90 },
      { label: "ربع", price: 170 },
      { label: "ثلث", price: 260 },
      { label: "نص", price: 330 },
      { label: "3/4", price: 390 },
      { label: "كيلو", price: 650 }
    ]
  },
  {
    name: "فراخ مشوية",
    category: "grills",
    subtitle: "طازجة على الفحم",
    img: "assets/chicken-grilled.jpg",
    options: [
      { label: "ربع ورك", price: 90 },
      { label: "ربع صدر", price: 95 },
      { label: "نص فرخة", price: 180 },
      { label: "فرخة كاملة", price: 340 }
    ]
  },
  {
    name: "شيش طاووق",
    category: "grills",
    subtitle: "تتبيلة خاصة",
    icon: "grill",
    options: [
      { label: "ربع", price: 130 },
      { label: "نص", price: 250 },
      { label: "3/4", price: 370 },
      { label: "كيلو", price: 490 }
    ]
  },
  {
    name: "فراخ بانيه",
    category: "grills",
    subtitle: "مقرمشة وذهبية",
    icon: "plate",
    options: [
      { label: "ثمن", price: 70 },
      { label: "ربع", price: 130 },
      { label: "نص", price: 250 },
      { label: "3/4", price: 370 },
      { label: "كيلو", price: 490 }
    ]
  },
  {
    name: "الممبار",
    category: "grills",
    subtitle: "بلدي ومتحمّر",
    icon: "box",
    options: [
      { label: "ثمن", price: 45 },
      { label: "ربع", price: 90 },
      { label: "نص", price: 160 },
      { label: "3/4", price: 250 },
      { label: "كيلو", price: 300 }
    ]
  },
  {
    name: "كبدة بانيه وإسكندراني",
    category: "liver-seafood",
    subtitle: "طازجة يومياً",
    img: "assets/mixed-tray.jpg",
    options: [
      { label: "ثمن", price: 65 },
      { label: "ربع", price: 120 },
      { label: "ثلث", price: 180 },
      { label: "نص", price: 220 },
      { label: "3/4", price: 330 },
      { label: "كيلو", price: 440 }
    ]
  },
  {
    name: "المخ",
    category: "liver-seafood",
    subtitle: "مقلي ذهبي مقرمش",
    icon: "plate",
    options: [
      { label: "ثمن", price: 130 },
      { label: "ربع", price: 255 },
      { label: "ثلث", price: 350 },
      { label: "نص", price: 500 },
      { label: "3/4", price: 750 },
      { label: "كيلو", price: 1000 }
    ]
  },
  {
    name: "ركن المشكل",
    category: "liver-seafood",
    subtitle: "كبدة + مخ",
    img: "assets/mixed-liver-brain.jpg",
    options: [
      { label: "ثمن", price: 85 },
      { label: "ربع", price: 160 },
      { label: "ثلث", price: 225 },
      { label: "نص", price: 310 },
      { label: "3/4", price: 480 },
      { label: "كيلو", price: 600 }
    ]
  },
  {
    name: "ركن الجمبري",
    category: "liver-seafood",
    subtitle: "جمبري مقلي ذهبي",
    img: "assets/shrimp.jpg",
    options: [
      { label: "ثمن", price: 160 },
      { label: "ربع", price: 310 },
      { label: "ثلث", price: 460 },
      { label: "نص", price: 610 },
      { label: "3/4", price: 915 },
      { label: "كيلو", price: 1220 }
    ]
  },
  {
    name: "ركن الفيليه",
    category: "liver-seafood",
    subtitle: "سمك فيليه مقرمش",
    img: "assets/fillet.jpg",
    options: [
      { label: "ثمن", price: 75 },
      { label: "ربع", price: 140 },
      { label: "ثلث", price: 210 },
      { label: "نص", price: 240 },
      { label: "3/4", price: 360 },
      { label: "كيلو", price: 480 }
    ]
  }
];

const sandwiches = [
  { name: "ساندوتش كبدة", small: 30, large: 60 },
  { name: "ساندوتش مخ", small: 70, large: 140 },
  { name: "ساندوتش مشكل", small: 50, large: 100 },
  { name: "ساندوتش جمبري", small: 80, large: 160 },
  { name: "ساندوتش فيليه", small: 50, large: 100 },
  { name: "ساندوتش بانيه", small: 60, large: 120 },
  { name: "ساندوتش فراخ شيش", small: 60, large: 120 },
  { name: "ساندوتش كفتة", small: 60, large: 120 },
  { name: "ساندوتش الطرب", small: 80, large: 160 }
];

const hawawshi = [
  { name: "حواوشي صغير", price: 40 },
  { name: "حواوشي كبير", price: 70 },
  { name: "حواوشي موتزاريلا", price: 85 }
];

const extras = [
  { name: "طبق أرز كبير", price: 20 },
  { name: "طبق أرز صغير", price: 15 },
  { name: "طبق باذنجان", price: 15 },
  { name: "طبق خيار", price: 15 },
  { name: "طحينة", price: 10 },
  { name: "سلطة كبدة", price: 10 },
  { name: "سلطة خضراء", price: 10 },
  { name: "طبق مخلل", price: 15 },
  { name: "كانز", price: 20 },
  { name: "مياه صغيرة", price: 10 }
];

// ====== Render Helpers ======

function renderMeals(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = list
    .map(
      (meal) => `
      <article class="meal-card">
        <div>
          <div class="meal-card-top">
            <div class="meal-media">
              ${meal.img ? `<img src="${meal.img}" alt="${meal.name}" loading="lazy" />` : ICONS[meal.icon || "plate"]}
            </div>
            <span class="meal-price-badge">${meal.price} ج.م</span>
          </div>
          <h3 style="margin-top: 12px;">${meal.name}</h3>
          <p>${meal.desc}</p>
        </div>
        <span class="meal-tag">${meal.tag}</span>
      </article>
    `
    )
    .join("");
}

function renderWeightItems(filter = "all") {
  const container = document.getElementById("weightItemsGrid");
  if (!container) return;

  const filtered =
    filter === "all"
      ? weightItems
      : weightItems.filter((item) => item.category === filter);

  container.innerHTML = filtered
    .map((item, idx) => {
      const defaultOpt = item.options[Math.min(1, item.options.length - 1)];
      return `
        <article class="weight-card" data-card-index="${idx}">
          <div class="weight-card-head">
            <div class="weight-thumb">
              ${item.img ? `<img src="${item.img}" alt="${item.name}" loading="lazy" />` : ICONS[item.icon || "grill"]}
            </div>
            <div class="weight-title-wrap">
              <h3>${item.name}</h3>
              <span>${item.subtitle}</span>
            </div>
          </div>
          <div class="weight-card-body">
            <div class="weight-active-price">
              <small class="js-selected-label">السعر (${defaultOpt.label})</small>
              <strong class="js-selected-price">${defaultOpt.price} ج.م</strong>
            </div>
            <div class="weight-chips" role="group" aria-label="اختر الوزن">
              ${item.options
                .map(
                  (opt, i) => `
                  <button type="button"
                    class="w-chip ${opt.label === defaultOpt.label ? "active" : ""}"
                    data-label="${opt.label}"
                    data-price="${opt.price}">
                    ${opt.label}
                  </button>
                `
                )
                .join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll(".weight-card").forEach((card) => {
    const labelEl = card.querySelector(".js-selected-label");
    const priceEl = card.querySelector(".js-selected-price");
    card.querySelectorAll(".w-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        card.querySelectorAll(".w-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        labelEl.textContent = `السعر (${chip.dataset.label})`;
        priceEl.textContent = `${chip.dataset.price} ج.م`;
      });
    });
  });
}

function renderSandwichesAndExtras() {
  const sTable = document.getElementById("sandwichesTable");
  if (sTable) {
    sTable.innerHTML =
      `
      <div class="price-row head">
        <span>الصنف</span>
        <span class="price-cell">عادي</span>
        <span class="price-cell">كبير</span>
      </div>
      ` +
      sandwiches
        .map(
          (s) => `
        <div class="price-row">
          <strong>${s.name}</strong>
          <span class="price-cell">${s.small} ج</span>
          <span class="price-cell">${s.large} ج</span>
        </div>
      `
        )
        .join("");
  }

  const hList = document.getElementById("hawawshiList");
  if (hList) {
    hList.innerHTML = hawawshi
      .map(
        (h) => `
      <div class="simple-price-row">
        <span>${h.name}</span>
        <strong>${h.price} ج.م</strong>
      </div>
    `
      )
      .join("");
  }

  const eGrid = document.getElementById("extrasGrid");
  if (eGrid) {
    eGrid.innerHTML = extras
      .map(
        (e) => `
      <div class="extra-chip">
        <span>${e.name}</span>
        <strong>${e.price} ج</strong>
      </div>
    `
      )
      .join("");
  }
}

// ====== Interactions ======

function initMenuSelectionTabs() {
  const tabs = document.querySelectorAll(".sel-tab");
  const img = document.getElementById("selectionImg");
  const title = document.getElementById("selectionTitle");
  const desc = document.getElementById("selectionDesc");
  const link = document.getElementById("selectionLink");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      if (img) img.src = tab.dataset.img;
      if (title) title.textContent = tab.dataset.title;
      if (desc) desc.textContent = tab.dataset.desc;
      if (link) link.href = tab.dataset.target;
    });
  });
}

function initWeightFilters() {
  const pills = document.querySelectorAll(".filter-pill");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderWeightItems(pill.dataset.filter);
    });
  });
}

function initHeaderAndNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  });

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");

  document.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      img.src = btn.dataset.openLightbox;
      img.alt = btn.dataset.caption || "صورة المنيو";
      caption.textContent = btn.dataset.caption || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) close();
  });
}

function initCopyButtons() {
  const toast = document.getElementById("toast");
  let timer;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const isUrl = value.startsWith("http");
      try {
        await navigator.clipboard.writeText(value);
        showToast(isUrl ? "تم نسخ رابط اللوكيشن بنجاح" : `تم نسخ الرقم: ${value}`);
      } catch {
        showToast(isUrl ? "تم تحديد رابط اللوكيشن" : `الرقم: ${value}`);
      }
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderMeals("grillMealsGrid", grillMeals);
  renderMeals("liverMealsGrid", liverMeals);
  renderWeightItems("all");
  renderSandwichesAndExtras();
  initMenuSelectionTabs();
  initWeightFilters();
  initHeaderAndNav();
  initLightbox();
  initCopyButtons();
  initReveal();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
