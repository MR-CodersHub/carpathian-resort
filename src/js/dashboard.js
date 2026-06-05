document.addEventListener("DOMContentLoaded", () => {
  const isAdminDashboard = document.getElementById("admin-dashboard-view");
  const isUserDashboard = document.getElementById("user-dashboard-view");

  if (isAdminDashboard) initAdminDashboard();
  if (isUserDashboard) initUserDashboard();
});

// ==========================================
// 1. ADMIN DASHBOARD RENDERER
// ==========================================
function initAdminDashboard() {
  renderAdminStats();
  renderAdminActivities();
  renderAdminSubmissions();

  // Clear Logs Button Handler
  const clearBtn = document.getElementById("clear-logs-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.setItem("recentActivities", JSON.stringify([]));
      window.showToast("Logs Cleared", "System activity logs have been reset.", "info");
      renderAdminActivities();
      renderAdminStats();
    });
  }

  // Generate Demo Data Button Handler
  const simulateBtn = document.getElementById("simulate-activity-btn");
  if (simulateBtn) {
    simulateBtn.addEventListener("click", () => {
      // Add fake bookings and contact submissions
      const fakeSubmissions = [
        { id: "1", name: "Igor Shevchenko", email: "igor@gmail.com", subject: "Helicopter inquiry", message: "Do you offer flights in heavy snow?", timestamp: "10:15 AM Today" },
        { id: "2", name: "Nataliia Koval", email: "nataliia@ukr.net", subject: "Spa reservation", message: "Is the forest sauna open on Mondays?", timestamp: "09:30 AM Yesterday" }
      ];
      localStorage.setItem("contactSubmissions", JSON.stringify(fakeSubmissions));

      const fakeBookings = [
        { id: "1", title: "Luxury Eco-Lodge Cabins", tier: "Premium Duplex", date: "06/05/2026", status: "Confirmed" },
        { id: "2", title: "Carpathian Wellness & Forest Spa", tier: "Traditional Chan Cauldron", date: "06/04/2026", status: "Confirmed" }
      ];
      localStorage.setItem("userBookings", JSON.stringify(fakeBookings));

      // Add activity logs
      window.logRecentActivity("System Simulation", "Simulated booking database injection");
      window.logRecentActivity("Guest View", "User from Kyiv viewed Eco-Lodge");

      window.showToast("Simulation Loaded", "Injected mock registrations, bookings, and form inquiries.", "success");
      
      renderAdminStats();
      renderAdminActivities();
      renderAdminSubmissions();
    });
  }
}

function renderAdminStats() {
  const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
  const bookings = JSON.parse(localStorage.getItem("userBookings") || "[]");
  const submissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
  const logs = JSON.parse(localStorage.getItem("recentActivities") || "[]");

  const usersCount = document.getElementById("stat-users");
  const bookingsCount = document.getElementById("stat-bookings");
  const submissionsCount = document.getElementById("stat-submissions");
  const logsCount = document.getElementById("stat-logs");

  if (usersCount) usersCount.textContent = Math.max(users.length, 1);
  if (bookingsCount) bookingsCount.textContent = bookings.length;
  if (submissionsCount) submissionsCount.textContent = submissions.length;
  if (logsCount) logsCount.textContent = logs.length;
}

function renderAdminActivities() {
  const container = document.getElementById("admin-activities-list");
  if (!container) return;

  const logs = JSON.parse(localStorage.getItem("recentActivities") || "[]");

  if (logs.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-text-secondary text-sm">
        <p>No recent activity logs available. Trigger events (sign up, log in, view details) to record them.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = logs
    .map(
      (log) => `
    <div class="flex items-start justify-between p-3.5 border-b border-border-color last:border-0 hover:bg-bg-tertiary/50 transition-colors">
      <div>
        <h5 class="text-sm font-semibold text-text-primary">${escapeHtml(log.action)}</h5>
        <p class="text-xs text-text-secondary mt-0.5">${escapeHtml(log.details)}</p>
      </div>
      <span class="text-[10px] text-accent font-medium">${log.timestamp}</span>
    </div>
  `
    )
    .join("");
}

function renderAdminSubmissions() {
  const container = document.getElementById("admin-submissions-list");
  if (!container) return;

  const submissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");

  if (submissions.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-text-secondary text-sm">
        <p>No client inquiries submitted yet.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = submissions
    .map(
      (sub) => `
    <div class="p-4 border border-border-color bg-bg-secondary rounded hover:border-accent transition-colors flex flex-col justify-between">
      <div>
        <div class="flex justify-between items-start gap-2 mb-2">
          <h4 class="font-serif text-lg font-bold text-text-primary leading-tight">${escapeHtml(sub.subject)}</h4>
          <span class="text-[10px] text-text-secondary whitespace-nowrap">${sub.timestamp}</span>
        </div>
        <p class="text-xs text-text-secondary mb-3">${escapeHtml(sub.message)}</p>
      </div>
      <div class="border-t border-border-color/50 pt-2.5 flex items-center justify-between text-[11px]">
        <span class="font-medium text-accent">${escapeHtml(sub.name)}</span>
        <a href="mailto:${escapeHtml(sub.email)}" class="text-text-secondary hover:text-text-primary flex items-center gap-1">
          <i data-lucide="mail" class="w-3.5 h-3.5"></i> Reply
        </a>
      </div>
    </div>
  `
    )
    .join("");

  lucide.createIcons();
}

// ==========================================
// 2. USER DASHBOARD RENDERER
// ==========================================
function initUserDashboard() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const defaultUser = { username: "Alpine Explorer", email: "guest@example.com", role: "user" };
  const user = currentUser || defaultUser;

  // Set Profile UI
  const banner = document.getElementById("user-welcome-banner");
  const detailsName = document.getElementById("user-details-name");
  const detailsEmail = document.getElementById("user-details-email");
  const detailsRole = document.getElementById("user-details-role");

  if (banner) banner.textContent = `Welcome back, ${user.username}!`;
  if (detailsName) detailsName.textContent = user.username;
  if (detailsEmail) detailsEmail.textContent = user.email;
  if (detailsRole) detailsRole.textContent = user.role.toUpperCase();

  renderUserBookings();
  renderUserBrowsingLogs();
}

function renderUserBookings() {
  const container = document.getElementById("user-bookings-list");
  if (!container) return;

  const bookings = JSON.parse(localStorage.getItem("userBookings") || "[]");

  if (bookings.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 border border-dashed border-border-color rounded bg-bg-secondary/40">
        <i data-lucide="calendar" class="w-8 h-8 text-accent mx-auto mb-2"></i>
        <p class="text-sm text-text-secondary">No reservations found.</p>
        <p class="text-xs text-text-secondary/80 mt-1">Explore our high-end eco-services to book a package.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = bookings
    .map(
      (b) => `
    <div class="p-4 border border-border-color bg-bg-secondary rounded flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
          <i data-lucide="check" class="w-5 h-5"></i>
        </div>
        <div>
          <h4 class="font-serif text-base font-bold text-text-primary">${escapeHtml(b.title)}</h4>
          <p class="text-xs text-text-secondary">${escapeHtml(b.tier)}</p>
        </div>
      </div>
      <div class="text-right">
        <span class="inline-block px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest bg-green-500/10 text-green-400 mb-1">
          ${b.status}
        </span>
        <p class="text-xs text-text-secondary">Booked: ${b.date}</p>
      </div>
    </div>
  `
    )
    .join("");

  lucide.createIcons();
}

function renderUserBrowsingLogs() {
  const container = document.getElementById("user-browsing-list");
  if (!container) return;

  const logs = JSON.parse(localStorage.getItem("recentActivities") || "[]");
  // Filter activities to show user relevant actions (logins, views, submissions)
  const userLogs = logs.filter(log => 
    log.action.includes("Viewed Service") || 
    log.action.includes("Read Blog") || 
    log.action.includes("Booked Service") ||
    log.action.includes("User logged in")
  ).slice(0, 5);

  if (userLogs.length === 0) {
    container.innerHTML = `
      <p class="text-xs text-text-secondary">No browsing activity logged yet.</p>
    `;
    return;
  }

  container.innerHTML = userLogs
    .map(
      (log) => `
    <div class="flex items-center gap-2 text-xs py-2 border-b border-border-color/50 last:border-0">
      <span class="w-1.5 h-1.5 rounded-full bg-accent"></span>
      <p class="text-text-secondary flex-grow"><span class="font-medium text-text-primary">${escapeHtml(log.action)}</span>: ${escapeHtml(log.details)}</p>
      <span class="text-[10px] text-text-secondary/70 whitespace-nowrap">${log.timestamp.split(" ")[0]}</span>
    </div>
  `
    )
    .join("");
}

// Utility HTML escape to prevent XSS
function escapeHtml(str) {
  if (typeof str !== "string") return str;
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
