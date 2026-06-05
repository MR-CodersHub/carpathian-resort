document.addEventListener("DOMContentLoaded", () => {
  const isBlogList = document.getElementById("blog-cards-container");
  const isBlogDetail = document.getElementById("blog-detail-view");
  const isServiceDetail = document.getElementById("service-detail-view");
  const isServiceList = document.getElementById("services-cards-container");

  if (isBlogList) initBlogList();
  if (isBlogDetail) initBlogDetail();
  if (isServiceDetail) initServiceDetail();
  if (isServiceList) initServiceList();
});

// ==========================================
// 1. SERVICES LIST RENDERER (WITH FILTER)
// ==========================================
function initServiceList() {
  const container = document.getElementById("services-cards-container");
  const categoryContainer = document.getElementById("services-categories");
  if (!container || !window.servicesData) return;

  let activeCategory = "all";

  function renderServices() {
    const filtered = window.servicesData.filter((service) => {
      return activeCategory === "all" || service.category.toLowerCase() === activeCategory.toLowerCase();
    });

    container.innerHTML = filtered
      .map(
        (service) => `
      <div class="card-glow flex flex-col h-full rounded-lg overflow-hidden border border-border-color bg-bg-secondary transition-all">
        <div class="h-64 overflow-hidden relative">
          <img src="${service.image}" alt="${service.title}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
          <div class="absolute bottom-4 left-4 bg-bg-primary/80 backdrop-blur-sm px-3 py-1 border border-border-color text-xs uppercase tracking-widest text-accent font-semibold">
            ${service.price}
          </div>
          <span class="absolute top-4 left-4 bg-accent text-bg-primary text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
            ${service.category}
          </span>
        </div>
        <div class="p-6 flex-grow flex flex-col justify-between">
          <div>
            <h3 class="font-serif text-2xl font-bold mb-3 text-text-primary hover:text-accent transition-colors">
              <a href="service-details.html?id=${service.id}">${service.title}</a>
            </h3>
            <p class="text-sm text-text-secondary line-clamp-3 mb-6">${service.shortDescription}</p>
          </div>
          <div class="border-t border-border-color/50 pt-4 flex justify-between items-center">
            <span class="text-xs text-text-secondary flex items-center gap-1.5">
              <i data-lucide="compass" class="w-4 h-4 text-accent"></i> Eco-Luxury
            </span>
            <a href="service-details.html?id=${service.id}" class="text-accent hover:text-accent-hover text-sm font-semibold tracking-wide flex items-center gap-1">
              Explore Details <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    lucide.createIcons();

    // Trigger animations after dynamic items render
    if (window.initScrollReveal) {
      window.initScrollReveal();
    }
  }

  function updateCategoryActiveState() {
    if (!categoryContainer) return;
    categoryContainer.querySelectorAll("[data-category]").forEach((btn) => {
      const cat = btn.getAttribute("data-category");
      if (cat === activeCategory) {
        btn.classList.add("bg-accent", "text-bg-primary");
        btn.classList.remove("bg-bg-secondary", "text-text-secondary");
      } else {
        btn.classList.remove("bg-accent", "text-bg-primary");
        btn.classList.add("bg-bg-secondary", "text-text-secondary");
      }
    });
  }

  if (categoryContainer) {
    categoryContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (btn) {
        activeCategory = btn.getAttribute("data-category");
        updateCategoryActiveState();
        renderServices();
      }
    });
  }

  updateCategoryActiveState();
  renderServices();
}

// ==========================================
// 2. BLOG LIST RENDERER (SEARCH & FILTER)
// ==========================================
function initBlogList() {
  const container = document.getElementById("blog-cards-container");
  const searchInput = document.getElementById("blog-search");
  const categoryContainer = document.getElementById("blog-categories");
  if (!container || !window.blogsData) return;

  let activeCategory = "all";
  let searchQuery = "";

  function renderBlogs() {
    const filtered = window.blogsData.filter((blog) => {
      const matchCategory = activeCategory === "all" || blog.category.toLowerCase() === activeCategory.toLowerCase();
      const matchSearch =
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center text-text-secondary">
          <i data-lucide="search-code" class="w-12 h-12 text-accent mx-auto mb-4"></i>
          <p class="text-lg font-serif">No articles match your criteria.</p>
          <button id="reset-filters-btn" class="mt-4 px-4 py-2 bg-accent text-bg-primary font-medium text-xs uppercase tracking-wider rounded">Reset Search</button>
        </div>
      `;
      lucide.createIcons();
      document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        searchQuery = "";
        activeCategory = "all";
        updateCategoryActiveState();
        renderBlogs();
      });
      return;
    }

    container.innerHTML = filtered
      .map(
        (blog) => `
      <article class="card-glow rounded-lg overflow-hidden bg-bg-secondary flex flex-col justify-between h-full transition-all">
        <div>
          <div class="h-56 overflow-hidden relative">
            <img src="${blog.image}" alt="${blog.title}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
            <span class="absolute top-4 left-4 bg-accent text-bg-primary text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
              ${blog.category}
            </span>
          </div>
          <div class="p-6">
            <div class="flex items-center gap-3 text-xs text-text-secondary mb-3">
              <span>${blog.date}</span>
              <span class="w-1 h-1 rounded-full bg-border-color"></span>
              <span>${blog.readTime}</span>
            </div>
            <h3 class="font-serif text-2xl font-bold mb-3 text-text-primary hover:text-accent transition-colors">
              <a href="blog-details.html?id=${blog.id}">${blog.title}</a>
            </h3>
            <p class="text-sm text-text-secondary line-clamp-3 mb-4">${blog.summary}</p>
          </div>
        </div>
        <div class="p-6 pt-0 border-t border-border-color/50 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <img src="${blog.authorImage}" alt="${blog.author}" class="w-8 h-8 rounded-full object-cover" />
            <span class="text-xs font-medium text-text-primary">${blog.author}</span>
          </div>
          <a href="blog-details.html?id=${blog.id}" class="text-accent hover:text-accent-hover text-sm font-semibold flex items-center gap-0.5">
            Read <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
          </a>
        </div>
      </article>
    `
      )
      .join("");

    lucide.createIcons();

    // Trigger animations after dynamic items render
    if (window.initScrollReveal) {
      window.initScrollReveal();
    }
  }

  function updateCategoryActiveState() {
    if (!categoryContainer) return;
    categoryContainer.querySelectorAll("[data-category]").forEach((btn) => {
      const cat = btn.getAttribute("data-category");
      if (cat === activeCategory) {
        btn.classList.add("bg-accent", "text-bg-primary");
        btn.classList.remove("bg-bg-secondary", "text-text-secondary");
      } else {
        btn.classList.remove("bg-accent", "text-bg-primary");
        btn.classList.add("bg-bg-secondary", "text-text-secondary");
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderBlogs();
    });
  }

  if (categoryContainer) {
    categoryContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (btn) {
        activeCategory = btn.getAttribute("data-category");
        updateCategoryActiveState();
        renderBlogs();
      }
    });
  }

  updateCategoryActiveState();
  renderBlogs();
}

// ==========================================
// 3. SERVICE DETAILS RENDERER (DYNAMIC)
// ==========================================
function initServiceDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const service = window.servicesData?.find((s) => s.id === id);

  if (!service) {
    window.location.href = "404.html";
    return;
  }

  if (window.logRecentActivity) {
    window.logRecentActivity("Viewed Service", `Looked at details for: ${service.title}`);
  }

  const skeleton = document.getElementById("service-detail-skeleton");
  const mainContent = document.getElementById("service-detail-view");

  setTimeout(() => {
    if (skeleton) skeleton.classList.add("hidden");
    if (mainContent) mainContent.classList.remove("hidden");

    document.getElementById("srv-title").textContent = service.title;
    document.getElementById("srv-title-breadcrumbs").textContent = service.title;
    document.getElementById("srv-desc").textContent = service.description;
    document.getElementById("srv-image").src = service.image;
    document.getElementById("srv-image").alt = service.title;
    document.getElementById("srv-price").textContent = service.price;

    const featuresList = document.getElementById("srv-features");
    featuresList.innerHTML = service.features
      .map(
        (feat) => `
      <li class="flex items-start gap-2.5 text-sm text-text-secondary">
        <i data-lucide="check-circle" class="w-4 h-4 text-accent mt-0.5 flex-shrink-0"></i>
        <span>${feat}</span>
      </li>
    `
      )
      .join("");

    const processSteps = document.getElementById("srv-process-steps");
    if (processSteps) {
      processSteps.innerHTML = `
        <div class="flex gap-4 items-start">
          <span class="font-serif text-3xl text-accent font-bold">01</span>
          <div>
            <h5 class="text-sm font-semibold text-text-primary">Customize Booking Option</h5>
            <p class="text-xs text-text-secondary mt-1">Select your pricing tier plan and send coordinates check request.</p>
          </div>
        </div>
        <div class="flex gap-4 items-start">
          <span class="font-serif text-3xl text-accent font-bold">02</span>
          <div>
            <h5 class="text-sm font-semibold text-text-primary">Coordinate Transit Logistics</h5>
            <p class="text-xs text-text-secondary mt-1">Our team arranges 4x4 offroad shuttle ascent or helipad clearances.</p>
          </div>
        </div>
        <div class="flex gap-4 items-start">
          <span class="font-serif text-3xl text-accent font-bold">03</span>
          <div>
            <h5 class="text-sm font-semibold text-text-primary">Enjoy Premium Wilderness</h5>
            <p class="text-xs text-text-secondary mt-1">Ascend into Dragobrat valley and check in to your eco-cabin.</p>
          </div>
        </div>
      `;
    }

    const pricingGrid = document.getElementById("srv-pricing");
    pricingGrid.innerHTML = service.pricingTiers
      .map(
        (tier) => `
      <div class="card-glow rounded-lg bg-bg-secondary p-8 flex flex-col justify-between border border-border-color">
        <div>
          <h4 class="font-serif text-2xl font-semibold mb-1 text-text-primary">${tier.name}</h4>
          <p class="text-xs text-text-secondary mb-4">${tier.description}</p>
          <div class="flex items-baseline gap-1 my-6">
            <span class="text-4xl font-serif text-accent">${tier.price}</span>
            <span class="text-xs text-text-secondary">/ ${tier.period}</span>
          </div>
          <ul class="space-y-3 border-t border-border-color/50 pt-6">
            ${tier.features
              .map(
                (f) => `
              <li class="flex items-center gap-2 text-xs text-text-secondary">
                <i data-lucide="check" class="w-4 h-4 text-accent"></i> ${f}
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
        <button onclick="bookService('${service.title}', '${tier.name}')" class="btn-gold-glow w-full mt-8 py-2.5 rounded font-medium text-xs uppercase tracking-wider text-bg-primary transition-all">
          Book Package
        </button>
      </div>
    `
      )
      .join("");

    const faqAccordion = document.getElementById("srv-faqs");
    faqAccordion.innerHTML = service.faqs
      .map(
        (faq, index) => `
      <div class="border-b border-border-color/80 py-4">
        <button onclick="toggleAccordion('faq-${index}')" class="w-full flex items-center justify-between text-left font-serif text-lg font-medium text-text-primary hover:text-accent transition-colors" aria-expanded="false" id="faq-btn-${index}">
          <span>${faq.question}</span>
          <i data-lucide="chevron-down" class="w-5 h-5 text-text-secondary transition-transform duration-300" id="faq-icon-${index}"></i>
        </button>
        <div class="hidden mt-3 text-sm text-text-secondary max-w-4xl" id="faq-panel-${index}">
          <p>${faq.answer}</p>
        </div>
      </div>
    `
      )
      .join("");

    lucide.createIcons();

    // Trigger animations after dynamic details render
    if (window.initScrollReveal) {
      window.initScrollReveal();
    }
  }, 600);
}

// Global booking handler: Redirects directly to the Booking Request Form page
function bookService(title, tier) {
  const navPlaceholder = document.getElementById("navbar-placeholder");
  const prefixPath = navPlaceholder ? navPlaceholder.getAttribute("data-path-prefix") || "" : "";
  window.location.href = `${prefixPath}public/pages/booking.html?service=${encodeURIComponent(title)}&tier=${encodeURIComponent(tier)}`;
}
window.bookService = bookService;

// Accordion Toggle
function toggleAccordion(id) {
  const index = id.split("-")[1];
  const panel = document.getElementById(`faq-panel-${index}`);
  const icon = document.getElementById(`faq-icon-${index}`);
  const btn = document.getElementById(`faq-btn-${index}`);

  if (panel && icon && btn) {
    const isHidden = panel.classList.contains("hidden");
    if (isHidden) {
      panel.classList.remove("hidden");
      icon.classList.add("rotate-180");
      btn.setAttribute("aria-expanded", "true");
    } else {
      panel.classList.add("hidden");
      icon.classList.remove("rotate-180");
      btn.setAttribute("aria-expanded", "false");
    }
  }
}
window.toggleAccordion = toggleAccordion;

// ==========================================
// 4. BLOG DETAILS RENDERER (DYNAMIC)
// ==========================================
function initBlogDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const blog = window.blogsData?.find((b) => b.id === id);

  if (!blog) {
    window.location.href = "404.html";
    return;
  }

  if (window.logRecentActivity) {
    window.logRecentActivity("Read Blog", `Opened article: ${blog.title}`);
  }

  const skeleton = document.getElementById("blog-detail-skeleton");
  const mainContent = document.getElementById("blog-detail-view");

  setTimeout(() => {
    if (skeleton) skeleton.classList.add("hidden");
    if (mainContent) mainContent.classList.remove("hidden");

    document.getElementById("blog-title").textContent = blog.title;
    document.getElementById("blog-title-breadcrumbs").textContent = blog.title;
    document.getElementById("blog-category").textContent = blog.category;
    document.getElementById("blog-date").textContent = blog.date;
    document.getElementById("blog-readtime").textContent = blog.readTime;
    document.getElementById("blog-author").textContent = blog.author;
    document.getElementById("blog-author-img").src = blog.authorImage;
    document.getElementById("blog-image").src = blog.image;
    document.getElementById("blog-image").alt = blog.title;
    document.getElementById("blog-body").innerHTML = blog.content;

    const authorBio = document.getElementById("blog-author-bio");
    const authorCardImg = document.getElementById("blog-author-card-img");
    const authorCardName = document.getElementById("blog-author-card-name");
    
    if (authorCardName) authorCardName.textContent = blog.author;
    if (authorCardImg) authorCardImg.src = blog.authorImage;
    if (authorBio) {
      authorBio.textContent = `Senior Carpathian safety analyst and nature explorer. Dedicated to preserving the ecological trails of Svydovets.`;
    }

    const sidebarList = document.getElementById("blog-sidebar-popular");
    if (sidebarList && window.blogsData) {
      const popular = window.blogsData.filter((b) => b.id !== id).slice(0, 3);
      sidebarList.innerHTML = popular
        .map(
          (p) => `
        <a href="blog-details.html?id=${p.id}" class="group flex gap-3 pb-4 border-b border-border-color last:border-0 last:pb-0">
          <img src="${p.image}" alt="${p.title}" class="w-16 h-16 object-cover rounded flex-shrink-0" />
          <div>
            <h5 class="text-xs font-semibold text-accent uppercase tracking-wider mb-1">${p.category}</h5>
            <h4 class="text-sm font-medium text-text-primary group-hover:text-accent transition-colors line-clamp-2">${p.title}</h4>
          </div>
        </a>
      `
        )
        .join("");
    }

    lucide.createIcons();

    // Trigger animations after dynamic details render
    if (window.initScrollReveal) {
      window.initScrollReveal();
    }
  }, 600);
}
