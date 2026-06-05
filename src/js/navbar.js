document.addEventListener("DOMContentLoaded", () => {
  // Inject Navbar, Footer, and Extra Sections
  injectNavbar();
  injectFooter();
  injectExtraSections();
  initTheme();
  initDropdowns();
  initMobileMenu();
  
  // Initialize scroll animations
  setTimeout(() => {
    initScrollReveal();
  }, 150);
});

function getPrefix() {
  const navPlaceholder = document.getElementById("navbar-placeholder");
  if (navPlaceholder) {
    return navPlaceholder.getAttribute("data-path-prefix") || "";
  }
  
  const currentPath = window.location.pathname;
  if (currentPath.includes("/public/pages/")) {
    return "../../";
  } else if (currentPath.includes("/auth/admin/") || currentPath.includes("/auth/user/")) {
    return "../../../";
  } else if (currentPath.includes("/auth/")) {
    return "../";
  }
  return "";
}

function injectNavbar() {
  let placeholder = document.getElementById("navbar-placeholder");
  
  if (!placeholder) {
    placeholder = document.createElement("div");
    placeholder.id = "navbar-placeholder";
    const computedPrefix = getPrefix();
    placeholder.setAttribute("data-path-prefix", computedPrefix);
    document.body.prepend(placeholder);
  }

  const prefix = getPrefix();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  const currentPath = window.location.pathname.toLowerCase();
  
  const isNoLinksPage = 
    currentPath.includes("404.html") || 
    currentPath.includes("coming-soon.html") || 
    currentPath.includes("login.html") || 
    currentPath.includes("signup.html") || 
    currentPath.includes("admin-dashboard.html") || 
    currentPath.includes("user-dashboard.html");

  const isIndex = currentPath.endsWith("index.html") || currentPath.endsWith("/");
  const isHome2 = currentPath.includes("home-2.html");
  const isAbout = currentPath.includes("about.html");
  const isServices = currentPath.includes("services.html") || currentPath.includes("service-details.html");
  const isBlog = currentPath.includes("blog.html") || currentPath.includes("blog-details.html");
  const isGallery = currentPath.includes("gallery.html");
  const isContact = currentPath.includes("contact.html");

  const linkClass = (active) =>
    `px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
      active
        ? "text-accent border-b border-accent"
        : "text-text-secondary hover:text-text-primary"
    }`;

  const navHtml = `
    <nav class="relative z-50 border-b border-border-color bg-bg-primary/95 backdrop-blur-md transition-colors duration-400">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo Section -->
          <div class="flex-shrink-0 flex items-center">
            <a href="${prefix}index.html" class="flex items-center gap-2 font-serif text-2xl font-bold tracking-wider text-text-primary">
              <i data-lucide="mountain" class="w-6 h-6 text-accent"></i>
              <span>CARPATHIAN</span>
            </a>
          </div>

          <!-- Main Desktop Links -->
          ${
            !isNoLinksPage
              ? `
            <div class="hidden md:flex items-center space-x-6">
              <a href="${prefix}index.html" class="${linkClass(isIndex)}">Home</a>
              <a href="${prefix}public/pages/home-2.html" class="${linkClass(isHome2)}">Adventure</a>
              <a href="${prefix}public/pages/about.html" class="${linkClass(isAbout)}">About</a>
              <a href="${prefix}public/pages/services.html" class="${linkClass(isServices)}">Services</a>
              <a href="${prefix}public/pages/blog.html" class="${linkClass(isBlog)}">Blog</a>
              <a href="${prefix}public/pages/gallery.html" class="${linkClass(isGallery)}">Gallery</a>
              <a href="${prefix}public/pages/contact.html" class="${linkClass(isContact)}">Contact</a>
              
              <!-- Book Now Action Button -->
              <a href="${prefix}public/pages/booking.html" class="ml-2 px-4 py-2 bg-accent hover:bg-accent-hover text-[#0b110e] font-semibold text-xs uppercase tracking-wider rounded transition-all shadow-md hover:shadow-lg">
                Book Now
              </a>
            </div>
            `
              : ""
          }

          <!-- Right Controls (Theme & Profile Dropdown) -->
          <div class="flex items-center gap-4">
            <!-- Theme Toggle -->
            <button id="theme-toggle-btn" class="p-2 text-text-secondary hover:text-text-primary rounded-full hover:bg-bg-tertiary transition-colors" aria-label="Toggle Theme">
              <i data-lucide="moon" class="w-5 h-5 dark-icon"></i>
              <i data-lucide="sun" class="w-5 h-5 light-icon hidden"></i>
            </button>

            <!-- Profile Dropdown Container -->
            <div class="relative" id="profile-dropdown-container">
              <button id="profile-dropdown-btn" class="flex items-center justify-center w-10 h-10 rounded-full border border-border-color bg-bg-secondary text-text-secondary hover:text-text-primary hover:border-accent transition-all duration-300" aria-expanded="false" aria-haspopup="true">
                <i data-lucide="user" class="w-5 h-5"></i>
              </button>
              
              <!-- Dropdown Content -->
              <div id="profile-dropdown-menu" class="hidden absolute right-0 mt-2 w-64 rounded bg-bg-secondary border border-border-color shadow-2xl py-2 z-50 transform origin-top-right transition-all duration-200" role="menu">
                ${
                  currentUser
                    ? `
                  <div class="px-4 py-3 border-b border-border-color">
                    <p class="text-xs text-text-secondary">Logged in as</p>
                    <p class="text-sm font-medium text-text-primary truncate">${currentUser.username}</p>
                    <span class="inline-block mt-1 text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-accent/10 text-accent">${currentUser.role}</span>
                  </div>
                  <a href="${prefix}auth/user/user-dashboard.html" class="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary" role="menuitem">
                    <i data-lucide="layout-dashboard" class="w-4 h-4 text-accent"></i> User Dashboard
                  </a>
                  <a href="${prefix}auth/admin/admin-dashboard.html" class="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary" role="menuitem">
                    <i data-lucide="shield" class="w-4 h-4 text-accent"></i> Admin Dashboard
                  </a>
                  <button id="logout-btn" class="w-full flex items-center gap-2 px-4 py-3 text-sm text-left text-red-400 hover:bg-bg-tertiary" role="menuitem">
                    <i data-lucide="log-out" class="w-4 h-4"></i> Sign Out
                  </button>
                `
                    : `
                  <div class="px-4 py-2 border-b border-border-color">
                    <p class="text-xs text-text-secondary font-medium uppercase tracking-wider">Welcome Guest</p>
                  </div>
                  <a href="${prefix}auth/login.html" class="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary" role="menuitem">
                    <i data-lucide="log-in" class="w-4 h-4 text-accent"></i> Log In
                  </a>
                  <a href="${prefix}auth/signup.html" class="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary" role="menuitem">
                    <i data-lucide="user-plus" class="w-4 h-4 text-accent"></i> Sign Up
                  </a>
                  <div class="border-t border-border-color mt-1 pt-1">
                    <a href="${prefix}auth/user/user-dashboard.html" class="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary" role="menuitem">
                      <i data-lucide="layout-dashboard" class="w-4 h-4"></i> User Dashboard
                    </a>
                    <a href="${prefix}auth/admin/admin-dashboard.html" class="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary" role="menuitem">
                      <i data-lucide="shield" class="w-4 h-4"></i> Admin Dashboard
                    </a>
                  </div>
                `
                }
              </div>
            </div>

            <!-- Mobile Menu Toggle Button -->
            ${
              !isNoLinksPage
                ? `
              <button id="mobile-menu-btn" class="md:hidden p-2 text-text-secondary hover:text-text-primary rounded-lg transition-colors" aria-label="Open Mobile Menu">
                <i data-lucide="menu" class="w-6 h-6"></i>
              </button>
              `
                : ""
            }
          </div>
        </div>
      </div>

      <!-- Mobile Dropdown Links -->
      ${
        !isNoLinksPage
          ? `
        <div id="mobile-menu-links" class="hidden md:hidden border-t border-border-color bg-bg-primary/95 transition-all duration-300">
          <div class="px-4 py-4 space-y-2 flex flex-col">
            <a href="${prefix}index.html" class="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded">Home</a>
            <a href="${prefix}public/pages/home-2.html" class="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded">Adventure</a>
            <a href="${prefix}public/pages/about.html" class="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded">About</a>
            <a href="${prefix}public/pages/services.html" class="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded">Services</a>
            <a href="${prefix}public/pages/blog.html" class="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded">Blog</a>
            <a href="${prefix}public/pages/gallery.html" class="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded">Gallery</a>
            <a href="${prefix}public/pages/contact.html" class="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded">Contact</a>
            
            <!-- Mobile Book Now Button -->
            <a href="${prefix}public/pages/booking.html" class="block text-center px-4 py-2.5 bg-accent hover:bg-accent-hover text-[#0b110e] font-semibold text-xs uppercase tracking-wider rounded transition-colors shadow-md mt-4">
              Book Now
            </a>
          </div>
        </div>
        `
          : ""
      }
    </nav>
  `;

  placeholder.innerHTML = navHtml;
  lucide.createIcons();
}

function injectFooter() {
  const placeholder = document.getElementById("footer-placeholder");
  if (!placeholder) return;

  const prefix = getPrefix();
  const footerHtml = `
    <footer class="border-t border-border-color bg-bg-secondary py-12 transition-colors duration-400">
      <div class="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h4 class="font-serif text-xl font-bold tracking-wider text-text-primary flex items-center gap-2 mb-4">
            <i data-lucide="mountain" class="w-5 h-5 text-accent"></i>
            CARPATHIAN
          </h4>
          <p class="text-sm text-text-secondary">
            Experience high-end sustainable lodging, wild adventures, and premium forest wellness in the heart of the Ukrainian Carpathian mountains.
          </p>
        </div>
        <div>
          <h5 class="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">Quick Links</h5>
          <ul class="space-y-2 text-sm text-text-secondary">
            <li><a href="${prefix}public/pages/home-2.html" class="hover:text-accent">Adventure</a></li>
            <li><a href="${prefix}public/pages/about.html" class="hover:text-accent">About Us</a></li>
            <li><a href="${prefix}public/pages/services.html" class="hover:text-accent">Services</a></li>
            <li><a href="${prefix}public/pages/blog.html" class="hover:text-accent">Blog</a></li>
            <li><a href="${prefix}public/pages/gallery.html" class="hover:text-accent">Gallery</a></li>
            <li><a href="${prefix}public/pages/booking.html" class="hover:text-accent">Booking</a></li>
          </ul>
        </div>
        <div>
          <h5 class="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">Legals & Support</h5>
          <ul class="space-y-2 text-sm text-text-secondary">
            <li><a href="${prefix}public/pages/contact.html" class="hover:text-accent">Contact</a></li>
            <li><a href="${prefix}public/pages/Privacy-policy.html" class="hover:text-accent">Privacy Policy</a></li>
            <li><a href="${prefix}public/pages/Terms-of-service.html" class="hover:text-accent">Terms of Service</a></li>
            <li><a href="${prefix}public/pages/FAQ.html" class="hover:text-accent">General FAQ</a></li>
            <li><a href="${prefix}public/pages/coming-soon.html" class="hover:text-accent">Winter Season Teaser</a></li>
          </ul>
        </div>
        <div>
          <h5 class="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">Newsletter</h5>
          <p class="text-sm text-text-secondary mb-3">Subscribe to get mountain safety notifications and special packages.</p>
          <form class="flex gap-2" id="newsletter-form-footer">
            <label for="newsletter-email" class="sr-only">Email address</label>
            <input type="email" id="newsletter-email" placeholder="alpine@retreat.com" required 
              class="w-full px-3 py-2 text-xs bg-bg-primary text-text-primary rounded border border-border-color focus:border-accent focus:outline-none" />
            <button type="submit" class="px-4 py-2 bg-accent text-bg-primary font-medium text-xs rounded hover:bg-accent-hover transition-colors" aria-label="Subscribe">
              Join
            </button>
          </form>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-6 lg:px-8 mt-12 pt-6 border-t border-border-color/50 text-center text-xs text-text-secondary flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; 2026 Carpathian Resort & Spa. Proudly crafted for natural exploration.</p>
        <div class="flex gap-4">
          <a href="#" class="hover:text-accent" aria-label="Facebook"><i data-lucide="facebook" class="w-4 h-4"></i></a>
          <a href="#" class="hover:text-accent" aria-label="Instagram"><i data-lucide="instagram" class="w-4 h-4"></i></a>
          <a href="#" class="hover:text-accent" aria-label="Twitter"><i data-lucide="twitter" class="w-4 h-4"></i></a>
        </div>
      </div>
    </footer>
  `;

  placeholder.innerHTML = footerHtml;
  lucide.createIcons();

  const form = document.getElementById("newsletter-form-footer");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletter-email").value;
      logRecentActivity("Newsletter subscription", `Subscribed email: ${email}`);
      showToast("Thank you!", "You've successfully subscribed to our newsletter.", "success");
      form.reset();
    });
  }
}

function initTheme() {
  const currentTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const toggleBtn = document.getElementById("theme-toggle-btn");

  const isLight = currentTheme === "light" || (!currentTheme && !prefersDark);

  if (isLight) {
    document.documentElement.classList.add("light");
    toggleBtn?.querySelector(".dark-icon")?.classList.add("hidden");
    toggleBtn?.querySelector(".light-icon")?.classList.remove("hidden");
  } else {
    document.documentElement.classList.remove("light");
    toggleBtn?.querySelector(".dark-icon")?.classList.remove("hidden");
    toggleBtn?.querySelector(".light-icon")?.classList.add("hidden");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isLightMode = document.documentElement.classList.toggle("light");
      localStorage.setItem("theme", isLightMode ? "light" : "dark");

      if (isLightMode) {
        toggleBtn.querySelector(".dark-icon")?.classList.add("hidden");
        toggleBtn.querySelector(".light-icon")?.classList.remove("hidden");
        logRecentActivity("Theme changed", "Switched layout to Light Mode");
      } else {
        toggleBtn.querySelector(".dark-icon")?.classList.remove("hidden");
        toggleBtn.querySelector(".light-icon")?.classList.add("hidden");
        logRecentActivity("Theme changed", "Switched layout to Dark Mode");
      }
    });
  }
}

function initDropdowns() {
  const dropdownBtn = document.getElementById("profile-dropdown-btn");
  const dropdownMenu = document.getElementById("profile-dropdown-menu");
  const dropdownContainer = document.getElementById("profile-dropdown-container");

  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isExpanded = dropdownBtn.getAttribute("aria-expanded") === "true";
      dropdownBtn.setAttribute("aria-expanded", !isExpanded);
      dropdownMenu.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!dropdownContainer.contains(e.target)) {
        dropdownBtn.setAttribute("aria-expanded", "false");
        dropdownMenu.classList.add("hidden");
      }
    });
  }

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      const user = JSON.parse(localStorage.getItem("currentUser"));
      if (user) {
        logRecentActivity("User logged out", `${user.username} successfully signed out.`);
      }
      localStorage.removeItem("currentUser");
      showToast("Signed Out", "You have successfully logged out.", "info");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    });
  }
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const links = document.getElementById("mobile-menu-links");

  if (btn && links) {
    btn.addEventListener("click", () => {
      links.classList.toggle("hidden");
      const isHidden = links.classList.contains("hidden");
      btn.innerHTML = isHidden 
        ? `<i data-lucide="menu" class="w-6 h-6"></i>`
        : `<i data-lucide="x" class="w-6 h-6"></i>`;
      lucide.createIcons();
    });
  }
}

// Utility: Logging activity dynamically (Event-driven)
function logRecentActivity(action, details) {
  const logs = JSON.parse(localStorage.getItem("recentActivities") || "[]");
  const newLog = {
    id: Date.now().toString(),
    action,
    details,
    timestamp: new Date().toLocaleTimeString() + " " + new Date().toLocaleDateString()
  };
  logs.unshift(newLog);
  localStorage.setItem("recentActivities", JSON.stringify(logs.slice(0, 50)));
}

// Global exposure for logs and toasts
window.logRecentActivity = logRecentActivity;

function showToast(title, message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  
  let iconName = "check-circle";
  let iconColor = "text-green-400";
  if (type === "error") {
    iconName = "alert-triangle";
    iconColor = "text-red-400";
  } else if (type === "info") {
    iconName = "info";
    iconColor = "text-blue-400";
  }

  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-5 h-5 ${iconColor}"></i>
    <div>
      <h5 class="text-sm font-semibold text-text-primary">${title}</h5>
      <p class="text-xs text-text-secondary">${message}</p>
    </div>
  `;

  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => toast.classList.add("show"), 10);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

window.showToast = showToast;

// ==========================================
// SCROLL REVEAL INTERSECTION OBSERVER
// ==========================================
function initScrollReveal() {
  const elements = document.querySelectorAll(
    "section:not(.relative.min-h-\\[90vh\\]):not(.relative.min-h-\\[85vh\\]), .card-glow, #services-cards-container > div, #blog-cards-container > article, form"
  );
  
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.20
  });

  const grids = document.querySelectorAll(".grid");
  grids.forEach(grid => {
    const cls = grid.className;
    if (cls.includes("grid-cols-3") || cls.includes("md:grid-cols-3") || cls.includes("lg:grid-cols-3")) {
      Array.from(grid.children).forEach((child, index) => {
        const staggerIndex = index % 3;
        const delay = staggerIndex * 0.1;
        child.style.transitionDelay = `${delay}s`;
      });
    }
  });

  elements.forEach(el => {
    el.classList.add("scroll-reveal");
    observer.observe(el);
  });
}

window.initScrollReveal = initScrollReveal;

// ==========================================
// 3 MORE SECTIONS DYNAMIC INJECTOR
// ==========================================
function injectExtraSections() {
  const path = window.location.pathname.toLowerCase();
  
  const isExcluded = 
    path.includes("404.html") ||
    path.includes("faq.html") ||
    path.includes("coming-soon.html") ||
    path.includes("privacy-policy.html") ||
    path.includes("login.html") ||
    path.includes("terms-of-service.html") ||
    path.includes("signup.html") ||
    path.includes("admin-dashboard.html") ||
    path.includes("user-dashboard.html");

  if (isExcluded) return;

  const main = document.querySelector("main");
  if (!main) return;

  const extraHtml = `
    <!-- Section 1: Alpine Activities Staggered Deck -->
    <section class="py-20 border-t border-border-color bg-bg-secondary/10">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center max-w-xl mx-auto mb-12">
          <span class="text-xs uppercase font-bold tracking-widest text-accent mb-2 block">Alpine Adventures</span>
          <h3 class="font-serif text-3xl font-bold text-text-primary">Seasonal Mountain Guide</h3>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="card-glow p-6 bg-bg-secondary border border-border-color rounded space-y-3">
            <i data-lucide="snowflake" class="w-8 h-8 text-accent"></i>
            <h4 class="font-serif text-xl font-bold text-text-primary">Winter Powder</h4>
            <p class="text-xs text-text-secondary">Skiing & freeride touring on Mount Stih from November to May.</p>
          </div>
          <div class="card-glow p-6 bg-bg-secondary border border-border-color rounded space-y-3">
            <i data-lucide="leaf" class="w-8 h-8 text-accent"></i>
            <h4 class="font-serif text-xl font-bold text-text-primary">Spring Foraging</h4>
            <p class="text-xs text-text-secondary">Harvesting wild Carpathian mushrooms, elderberries, and pine herbs.</p>
          </div>
          <div class="card-glow p-6 bg-bg-secondary border border-border-color rounded space-y-3">
            <i data-lucide="compass" class="w-8 h-8 text-accent"></i>
            <h4 class="font-serif text-xl font-bold text-text-primary">Summer Ridgelines</h4>
            <p class="text-xs text-text-secondary">Guided multi-day treks along the high Chornohora biosafari peaks.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Sustainability Bar -->
    <section class="py-16 border-t border-border-color bg-bg-secondary/40">
      <div class="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div class="space-y-1">
          <h4 class="font-serif text-3xl font-bold text-accent">0% Carbon</h4>
          <p class="text-[10px] uppercase tracking-widest text-text-secondary">Operational Footprint</p>
        </div>
        <div class="space-y-1 border-y md:border-y-0 md:border-x border-border-color/50 py-4 md:py-0">
          <h4 class="font-serif text-3xl font-bold text-accent">100% Local</h4>
          <p class="text-[10px] uppercase tracking-widest text-text-secondary">Artisan & Shepherd Backing</p>
        </div>
        <div class="space-y-1">
          <h4 class="font-serif text-3xl font-bold text-accent">1,707m</h4>
          <p class="text-[10px] uppercase tracking-widest text-text-secondary">Summit elevation base</p>
        </div>
      </div>
    </section>

    <!-- Section 3: Weather Broadcast Coordinate banner -->
    <section class="py-12 border-t border-border-color bg-bg-primary relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-text-secondary tracking-wider uppercase font-medium">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span>Base Station Broadcast: Active</span>
        </div>
        <div class="flex flex-wrap items-center gap-6 justify-center">
          <span>Stih Peak: -1°C</span>
          <span>Snowpack: 152 cm</span>
          <span>Wind: 14 km/h NW</span>
        </div>
        <div>Coords: 48.2494° N, 24.2386° E</div>
      </div>
    </section>
  `;

  main.insertAdjacentHTML("beforeend", extraHtml);
  lucide.createIcons();
}
