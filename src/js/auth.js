document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  // Default Admin Account (for quick demo purposes if not existing)
  const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
  const hasAdmin = users.some(u => u.role === "admin");
  if (!hasAdmin) {
    users.push({
      username: "Admin Chief",
      email: "admin@carpathian.com",
      password: "adminpassword",
      role: "admin"
    });
    localStorage.setItem("registeredUsers", JSON.stringify(users));
  }

  // Handle Login Form
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const emailInput = document.getElementById("login-email");
      const passwordInput = document.getElementById("login-password");
      
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      // 1. Validation
      if (!validateEmail(email)) {
        showInputError(emailInput, "Please enter a valid email address.");
        return;
      }
      clearInputError(emailInput);

      if (password.length < 6) {
        showInputError(passwordInput, "Password must be at least 6 characters.");
        return;
      }
      clearInputError(passwordInput);

      // 2. Authentication Check
      const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
      const matchedUser = registeredUsers.find(u => u.email === email && u.password === password);

      if (!matchedUser) {
        window.showToast("Login Failed", "Invalid email or password. Use admin@carpathian.com / adminpassword for admin mode.", "error");
        return;
      }

      // 3. Set Session & Log Action
      localStorage.setItem("currentUser", JSON.stringify(matchedUser));
      window.logRecentActivity("User logged in", `Authenticated as ${matchedUser.username} (${matchedUser.role})`);
      
      window.showToast("Welcome Back!", `Successfully logged in as ${matchedUser.username}`, "success");

      // Redirect based on role
      setTimeout(() => {
        if (matchedUser.role === "admin") {
          window.location.href = "../auth/admin/admin-dashboard.html";
        } else {
          window.location.href = "../auth/user/user-dashboard.html";
        }
      }, 1000);
    });
  }

  // Handle Signup Form
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const usernameInput = document.getElementById("signup-username");
      const emailInput = document.getElementById("signup-email");
      const passwordInput = document.getElementById("signup-password");
      const confirmPasswordInput = document.getElementById("signup-confirm-password");
      const roleSelect = document.getElementById("signup-role");

      const username = usernameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;
      const role = roleSelect ? roleSelect.value : "user";

      let hasErrors = false;

      // Validate inputs
      if (username.length < 3) {
        showInputError(usernameInput, "Username must be at least 3 characters.");
        hasErrors = true;
      } else {
        clearInputError(usernameInput);
      }

      if (!validateEmail(email)) {
        showInputError(emailInput, "Enter a valid email address.");
        hasErrors = true;
      } else {
        clearInputError(emailInput);
      }

      if (password.length < 6) {
        showInputError(passwordInput, "Password must be at least 6 characters.");
        hasErrors = true;
      } else {
        clearInputError(passwordInput);
      }

      if (password !== confirmPassword) {
        showInputError(confirmPasswordInput, "Passwords do not match.");
        hasErrors = true;
      } else {
        clearInputError(confirmPasswordInput);
      }

      if (hasErrors) return;

      // Check if user already exists
      const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
      const userExists = registeredUsers.some(u => u.email === email);

      if (userExists) {
        window.showToast("Signup Failed", "A user with this email already exists.", "error");
        return;
      }

      // Save user
      const newUser = { username, email, password, role };
      registeredUsers.push(newUser);
      localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));

      // Set session & Log
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      window.logRecentActivity("User signed up", `Created account: ${username} (${role})`);

      window.showToast("Registration Success", `Welcome to Carpathian Resort, ${username}!`, "success");

      // Redirect
      setTimeout(() => {
        if (role === "admin") {
          window.location.href = "../auth/admin/admin-dashboard.html";
        } else {
          window.location.href = "../auth/user/user-dashboard.html";
        }
      }, 1000);
    });
  }
});

// Input validation helpers
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showInputError(inputEl, message) {
  inputEl.classList.add("border-red-500", "focus:border-red-500");
  inputEl.classList.remove("border-border-color", "focus:border-accent");
  
  // Find or create validation tooltip
  let errorEl = inputEl.parentElement.querySelector(".validation-error");
  if (!errorEl) {
    errorEl = document.createElement("p");
    errorEl.className = "validation-error text-xs text-red-400 mt-1 flex items-center gap-1";
    inputEl.parentElement.appendChild(errorEl);
  }
  errorEl.innerHTML = `<i data-lucide="alert-circle" class="w-3.5 h-3.5"></i> ${message}`;
  lucide.createIcons();
}

function clearInputError(inputEl) {
  inputEl.classList.remove("border-red-500", "focus:border-red-500");
  inputEl.classList.add("border-border-color", "focus:border-accent");
  const errorEl = inputEl.parentElement.querySelector(".validation-error");
  if (errorEl) {
    errorEl.remove();
  }
}
