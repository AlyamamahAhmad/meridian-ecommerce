/**
 * MERIDIAN — Complete watch storefront
 */
(function () {
  "use strict";

  const CATALOG = {
    "azure-pro": {
      id: "azure-pro",
      name: "Azure Pro",
      ref: "MRD-2026-AP",
      price: 12400,
      category: "sport",
      badge: "Best Seller",
      img: "065ac87fc4fe7aac47541eb34dca55f7.jpg",
      desc: "A sport-luxury watch with a ceramic bezel, 200m water resistance, and a highly accurate Swiss automatic movement.",
      specs: ["SW200 automatic movement", "Sapphire crystal", "42-hour reserve", "41mm case"],
      stars: 5,
    },
    "noir-classic": {
      id: "noir-classic",
      name: "Noir Classic",
      ref: "MRD-2026-NC",
      price: 8900,
      category: "classic",
      img: "Noir Classic.jpg",
      desc: "Timeless elegance with a deep black dial and gold-plated indices — the perfect companion for formal occasions.",
      specs: ["Hand-wound movement", "Italian calfskin strap", "40mm case", "5 ATM"],
      stars: 5,
    },
    "sol-gold": {
      id: "sol-gold",
      name: "Sol Gold",
      ref: "MRD-2026-SG",
      price: 18500,
      category: "luxury",
      img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=90&auto=format&fit=crop",
      desc: "18k rose gold case with a sunburst champagne dial — a masterpiece that catches light with every gesture.",
      specs: ["18K rose gold", "Applied indices", "Exhibition caseback", "5-year warranty"],
      stars: 5,
    },
    "lunar-skeleton": {
      id: "lunar-skeleton",
      name: "Lunar Skeleton",
      ref: "MRD-2026-LS",
      price: 32000,
      category: "limited",
      badge: "Limited — 50 pcs",
      badgeType: "ltd",
      img: "Lunar Skeleton.jpg",
      desc: "Open-worked movement with Côtes de Genève finishing — 50 hand-numbered pieces from Geneva.",
      specs: ["Edition 50/50", "Titanium case", "72-hour reserve", "Numbered certificate"],
      stars: 5,
    },
    "deep-diver": {
      id: "deep-diver",
      name: "Deep Diver",
      ref: "MRD-2026-DD",
      price: 9800,
      category: "sport",
      img: "Deep Diver.jpg",
      desc: "Professional diver with ceramic rotating bezel and Super-LumiNova hands.",
      specs: ["300m rated", "Rotating bezel", "Helium valve", "COSC certified"],
      stars: 4,
    },
    "mist-rose": {
      id: "mist-rose",
      name: "Mist Rose",
      ref: "MRD-2026-MR",
      price: 14200,
      category: "luxury",
      img: "Mist Rose.jpg",
      desc: "Mother-of-pearl dial with diamond hour markers — soft evening luxury.",
      specs: ["Rose gold", "VS1 diamonds", "Satin strap", "Wooden presentation box"],
      stars: 5,
    },
    "steel-edge": {
      id: "steel-edge",
      name: "Steel Edge",
      ref: "MRD-2026-SE",
      price: 6200,
      category: "classic",
      img: "Steel Edge.jpg",
      desc: "Minimalist design — polished steel, deep blue dial, refined everyday wear.",
      specs: ["316L steel", "Integrated bracelet", "100m WR", "Lightweight"],
      stars: 4,
    },
    "chrono-pilot": {
      id: "chrono-pilot",
      name: "Chrono Pilot",
      ref: "MRD-2026-CP",
      price: 15800,
      category: "sport",
      badge: "New",
      img: "Chrono Pilot.jpg",
      desc: "Aviation chronograph with gradient dial and tachymeter — golden-age airport spirit.",
      specs: ["Chronograph", "Tachymeter scale", "Domed crystal", "25 jewels"],
      stars: 5,
    },
  };

  const SHOWCASE_IDS = ["azure-pro", "noir-classic", "sol-gold", "lunar-skeleton"];
  let cart = loadCart();
  let wishlist = loadWishlist();
  let currentFilter = "all";
  let currentSort = "featured";
  let showcaseId = "azure-pro";
  let reviewIndex = 0;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = (n) => "$" + n.toLocaleString("en-US");

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem("meridian-cart") || "[]");
    } catch {
      return [];
    }
  }
  function saveCart() {
    localStorage.setItem("meridian-cart", JSON.stringify(cart));
  }
  function loadWishlist() {
    try {
      return JSON.parse(localStorage.getItem("meridian-wishlist") || "[]");
    } catch {
      return [];
    }
  }
  function saveWishlist() {
    localStorage.setItem("meridian-wishlist", JSON.stringify(wishlist));
  }

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 3000);
  }

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function lockBody(lock) {
    document.body.classList.toggle("is-locked", lock);
  }

  function getSortedProducts() {
    let list = Object.values(CATALOG);
    if (currentFilter !== "all") {
      list = list.filter((p) => p.category === currentFilter);
    }
    switch (currentSort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return list;
  }

  function initLoader() {
    window.addEventListener("load", () => {
      setTimeout(() => $("#loader")?.classList.add("is-done"), 600);
    });
  }

  function initHeader() {
    const header = $("#header");
    window.addEventListener(
      "scroll",
      () => {
        header?.classList.toggle("is-scrolled", scrollY > 40);
        $("#backTop")?.classList.toggle("is-visible", scrollY > 500);
      },
      { passive: true }
    );

    const burger = $("#burger");
    const mobileNav = $("#mobileNav");
    burger?.addEventListener("click", () => {
      const open = burger.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open);
      mobileNav.hidden = !open;
    });
    $$(".mobile-nav a, .header__nav a").forEach((a) => {
      a.addEventListener("click", () => {
        burger?.classList.remove("is-open");
        if (mobileNav) mobileNav.hidden = true;
      });
    });

    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href").slice(1);
        if (document.getElementById(id)) {
          e.preventDefault();
          scrollTo(id);
        }
      });
    });

    $("#backTop")?.addEventListener("click", () => scrollTo("hero"));
    $("#heroBadgeBtn")?.addEventListener("click", () => addToCart("azure-pro"));
  }

  function initReveal() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  function initCounters() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const target = +el.dataset.count;
          let cur = 0;
          const step = Math.max(1, Math.floor(target / 60));
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) {
              el.textContent = target + (target >= 100 ? "+" : "");
              clearInterval(t);
            } else el.textContent = cur;
          }, 20);
          io.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    $$("[data-count]").forEach((el) => io.observe(el));
  }

  function initHero() {
    const watch = $("#heroWatch");
    if (!watch || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = $("#hero");
    hero?.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      watch.style.transform = `translate(${x * 16}px, ${y * 16}px)`;
    });
    hero?.addEventListener("mouseleave", () => {
      watch.style.transform = "";
    });
  }

  function toggleWishlist(id) {
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter((w) => w !== id);
      toast("Removed from wishlist");
    } else {
      wishlist.push(id);
      toast("Added to wishlist");
    }
    saveWishlist();
    renderShop();
  }

  function renderShop() {
    const grid = $("#shopGrid");
    const emptyEl = $("#shopEmpty");
    const countEl = $("#shopCount");
    if (!grid) return;

    const products = getSortedProducts();
    if (countEl) {
      countEl.textContent = `${products.length} timepiece${products.length !== 1 ? "s" : ""}`;
    }

    if (!products.length) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    grid.innerHTML = products
      .map((p) => {
        const badgeClass = p.badgeType === "ltd" ? "product-card__badge--ltd" : "";
        const stars = "★".repeat(p.stars) + "☆".repeat(5 - p.stars);
        const wished = wishlist.includes(p.id);
        return `
          <article class="product-card" data-id="${p.id}" data-category="${p.category}">
            <div class="product-card__img">
              <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="400" />
              <button type="button" class="product-card__wish${wished ? " is-active" : ""}" data-wish="${p.id}" aria-label="Wishlist">♥</button>
              ${p.badge ? `<span class="product-card__badge ${badgeClass}">${p.badge}</span>` : ""}
            </div>
            <div class="product-card__body">
              <h3 class="product-card__name">${p.name}</h3>
              <p class="product-card__ref">${p.ref}</p>
              <div class="product-card__foot">
                <span class="product-card__price">${fmt(p.price)}</span>
                <span class="product-card__stars" aria-hidden="true">${stars}</span>
              </div>
              <button type="button" class="btn btn--primary product-card__add" data-add="${p.id}">Add to Bag</button>
            </div>
          </article>`;
      })
      .join("");

    $$(".product-card", grid).forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-add], [data-wish]")) return;
        openModal(card.dataset.id);
      });
    });
    $$("[data-add]", grid).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.add);
      });
    });
    $$("[data-wish]", grid).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.wish);
      });
    });
  }

  function initFilters() {
    $$(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$(".filter-chip").forEach((c) => {
          c.classList.remove("is-active");
          c.setAttribute("aria-selected", "false");
        });
        chip.classList.add("is-active");
        chip.setAttribute("aria-selected", "true");
        currentFilter = chip.dataset.filter;
        renderShop();
      });
    });
    $("#shopSort")?.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderShop();
    });
  }

  function openModal(id) {
    const p = CATALOG[id];
    if (!p) return;
    const modal = $("#productModal");
    const content = $("#modalContent");
    content.innerHTML = `
      <div class="product-modal__img">
        <img src="${p.img}" alt="${p.name}" />
      </div>
      <div class="product-modal__info">
        <h2>${p.name}</h2>
        <p class="product-modal__ref">${p.ref}</p>
        <p class="product-modal__price">${fmt(p.price)}</p>
        <p class="product-modal__desc">${p.desc}</p>
        <ul class="product-modal__specs">
          ${p.specs.map((s) => `<li>${s}</li>`).join("")}
        </ul>
        <div class="product-modal__actions">
          <button type="button" class="btn btn--primary btn--full" data-add-modal="${p.id}">Add to Bag — ${fmt(p.price)}</button>
          <button type="button" class="btn btn--ghost btn--full" data-close-modal>Continue Shopping</button>
        </div>
      </div>`;
    $("[data-add-modal]", content)?.addEventListener("click", () => {
      addToCart(p.id);
      modal.close();
      lockBody(false);
    });
    $("[data-close-modal]", content)?.addEventListener("click", () => {
      modal.close();
      lockBody(false);
    });
    modal.showModal();
    lockBody(true);
  }

  function initModal() {
    const modal = $("#productModal");
    $("#modalClose")?.addEventListener("click", () => {
      modal?.close();
      lockBody(false);
    });
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.close();
        lockBody(false);
      }
    });
    modal?.addEventListener("close", () => lockBody(false));

    $$("[data-open]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(btn.dataset.open);
      });
    });
    $$(".bento__card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".bento__link")) return;
        openModal(card.dataset.product);
      });
    });
  }

  function addToCart(id) {
    const p = CATALOG[id];
    if (!p) return;
    const item = cart.find((c) => c.id === id);
    if (item) item.qty++;
    else cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
    saveCart();
    updateCartUI();
    toast(`${p.name} added to your bag`);
  }

  function updateCartQty(id, delta) {
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty < 1) cart = cart.filter((c) => c.id !== id);
    saveCart();
    updateCartUI();
  }

  function removeFromCart(id) {
    cart = cart.filter((c) => c.id !== id);
    saveCart();
    updateCartUI();
  }

  function updateCartUI() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    $("#cartBadge").textContent = count;
    $("#cartTotal").textContent = fmt(total);
    const list = $("#cartItems");
    const empty = $("#cartEmpty");
    if (!cart.length) {
      list.innerHTML = "";
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";
    list.innerHTML = cart
      .map(
        (c) => `
      <li>
        <img src="${c.img}" alt="" width="56" height="56" />
        <div>
          <strong>${c.name}</strong><br />
          <small>${fmt(c.price)} each</small>
          <div class="cart-panel__qty">
            <button type="button" data-qty-minus="${c.id}" aria-label="Decrease">−</button>
            <span>${c.qty}</span>
            <button type="button" data-qty-plus="${c.id}" aria-label="Increase">+</button>
          </div>
        </div>
        <button type="button" data-remove="${c.id}" aria-label="Remove ${c.name}">×</button>
      </li>`
      )
      .join("");
    $$("[data-remove]", list).forEach((btn) => {
      btn.addEventListener("click", () => removeFromCart(btn.dataset.remove));
    });
    $$("[data-qty-minus]", list).forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(btn.dataset.qtyMinus, -1));
    });
    $$("[data-qty-plus]", list).forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(btn.dataset.qtyPlus, 1));
    });
  }

  function openCart() {
    $("#cartPanel")?.classList.add("is-open");
    $("#overlay")?.classList.add("is-open");
    $("#overlay").hidden = false;
    lockBody(true);
  }
  function closeCart() {
    $("#cartPanel")?.classList.remove("is-open");
    $("#overlay")?.classList.remove("is-open");
    lockBody(false);
    setTimeout(() => {
      $("#overlay").hidden = true;
    }, 400);
  }

  function initCart() {
    $("#btnCart")?.addEventListener("click", openCart);
    $("#cartClose")?.addEventListener("click", closeCart);
    $("#overlay")?.addEventListener("click", closeCart);
    $("#cartCheckout")?.addEventListener("click", () => {
      closeCart();
      scrollTo("contact");
      toast("Complete your details — we will confirm your order");
    });
    updateCartUI();
  }

  function initSearch() {
    const dialog = $("#searchDialog");
    $("#btnSearch")?.addEventListener("click", () => {
      dialog.showModal();
      lockBody(true);
      $("#searchInput")?.focus();
    });
    const closeSearch = () => {
      dialog.close();
      lockBody(false);
    };
    $("#searchClose")?.addEventListener("click", closeSearch);
    dialog?.addEventListener("close", () => lockBody(false));

    function runSearch(q) {
      const results = $("#searchResults");
      const query = q.trim().toLowerCase();
      if (!query) {
        results.innerHTML = "<p style='color:var(--text-dim);padding:1rem'>Type a watch name to search</p>";
        return;
      }
      const hits = Object.values(CATALOG).filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.ref.toLowerCase().includes(query) ||
          p.category.includes(query)
      );
      if (!hits.length) {
        results.innerHTML = "<p style='color:var(--text-dim);padding:1rem'>No results found</p>";
        return;
      }
      results.innerHTML = hits
        .map(
          (p) => `
        <button type="button" class="search-hit" data-pick="${p.id}">
          <strong>${p.name}</strong>
          <span>${fmt(p.price)} · ${p.ref}</span>
        </button>`
        )
        .join("");
      $$("[data-pick]", results).forEach((btn) => {
        btn.addEventListener("click", () => {
          closeSearch();
          openModal(btn.dataset.pick);
        });
      });
    }

    $("#searchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      runSearch($("#searchInput").value);
    });
    $("#searchInput")?.addEventListener("input", (e) => runSearch(e.target.value));
  }

  function initShowcase() {
    const thumbs = $("#showcaseThumbs");
    const img = $("#showcaseImg");
    const desc = $("#showcaseDesc");
    const price = $("#showcasePrice");
    if (!thumbs) return;

    thumbs.innerHTML = SHOWCASE_IDS.map((id, i) => {
      const p = CATALOG[id];
      return `<button type="button" class="showcase__thumb${i === 0 ? " is-active" : ""}" role="tab" data-id="${id}" aria-selected="${i === 0}">
        <img src="${p.img.replace("w=800", "w=150")}" alt="${p.name}" />
      </button>`;
    }).join("");

    function selectShowcase(id) {
      const p = CATALOG[id];
      if (!p) return;
      showcaseId = id;
      img.style.opacity = "0";
      img.style.transform = "scale(0.96)";
      setTimeout(() => {
        img.src = p.img;
        img.alt = p.name;
        desc.textContent = `${p.name} — ${p.desc}`;
        price.textContent = fmt(p.price);
        img.style.opacity = "1";
        img.style.transform = "scale(1)";
      }, 280);
      $$(".showcase__thumb", thumbs).forEach((t) => {
        const on = t.dataset.id === id;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on);
      });
    }

    img.style.transition = "opacity 0.4s, transform 0.4s var(--ease)";
    $$(".showcase__thumb", thumbs).forEach((btn) => {
      btn.addEventListener("click", () => selectShowcase(btn.dataset.id));
    });
    $("#showcaseAdd")?.addEventListener("click", () => addToCart(showcaseId));
  }

  function initReviews() {
    const track = $("#reviewsTrack");
    const dotsEl = $("#reviewDots");
    if (!track || !dotsEl) return;

    const cards = $$(".review-card", track);
    const gap = 20;

    cards.forEach((_, i) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "reviews__dot" + (i === 0 ? " is-active" : "");
      d.setAttribute("aria-label", `Review ${i + 1}`);
      d.addEventListener("click", () => goTo(i));
      dotsEl.appendChild(d);
    });

    function cardWidth() {
      return cards[0].offsetWidth + gap;
    }

    function goTo(i) {
      reviewIndex = Math.max(0, Math.min(i, cards.length - 1));
      track.style.transform = `translateX(-${reviewIndex * cardWidth()}px)`;
      $$(".reviews__dot", dotsEl).forEach((d, idx) => {
        d.classList.toggle("is-active", idx === reviewIndex);
      });
    }

    $("#reviewPrev")?.addEventListener("click", () => goTo(reviewIndex - 1));
    $("#reviewNext")?.addEventListener("click", () => goTo(reviewIndex + 1));
    window.addEventListener("resize", () => goTo(reviewIndex));

    let auto = setInterval(() => goTo(reviewIndex >= cards.length - 1 ? 0 : reviewIndex + 1), 5000);
    track.addEventListener("mouseenter", () => clearInterval(auto));
    track.addEventListener("mouseleave", () => {
      auto = setInterval(() => goTo(reviewIndex >= cards.length - 1 ? 0 : reviewIndex + 1), 5000);
    });
  }

  function initNewsletter() {
    $("#newsletterForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#newsletterEmail");
      if (!input?.value || !input.validity.valid) {
        input?.focus();
        toast("Please enter a valid email");
        return;
      }
      toast("Welcome to the Meridian inner circle");
      input.value = "";
    });
  }

  function initContact() {
    $("#contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      toast("Thank you — we will reply within 24 hours");
      form.reset();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("#searchDialog")?.open && $("#searchDialog").close();
      $("#productModal")?.open && $("#productModal").close();
      closeCart();
      lockBody(false);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initHeader();
    initReveal();
    initCounters();
    initHero();
    renderShop();
    initFilters();
    initModal();
    initCart();
    initSearch();
    initShowcase();
    initReviews();
    initNewsletter();
    initContact();
  });
})();
