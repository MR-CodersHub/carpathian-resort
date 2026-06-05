document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const phoneInput = document.getElementById("contact-phone");
      const subjectInput = document.getElementById("contact-subject");
      const messageInput = document.getElementById("contact-message");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let hasErrors = false;

      // Validate name
      if (name.length < 3) {
        showInputError(nameInput, "Name must be at least 3 characters long.");
        hasErrors = true;
      } else {
        clearInputError(nameInput);
      }

      // Validate email
      if (!validateEmail(email)) {
        showInputError(emailInput, "Please enter a valid email address.");
        hasErrors = true;
      } else {
        clearInputError(emailInput);
      }

      // Validate phone
      if (phone.length < 7) {
        showInputError(phoneInput, "Enter a valid phone number (min 7 digits).");
        hasErrors = true;
      } else {
        clearInputError(phoneInput);
      }

      // Validate subject
      if (subject.length < 4) {
        showInputError(subjectInput, "Subject must be at least 4 characters.");
        hasErrors = true;
      } else {
        clearInputError(subjectInput);
      }

      // Validate message
      if (message.length < 10) {
        showInputError(messageInput, "Message must be at least 10 characters.");
        hasErrors = true;
      } else {
        clearInputError(messageInput);
      }

      if (hasErrors) return;

      // Handle successful submission
      const newSubmission = {
        id: Date.now().toString(),
        name,
        email,
        phone,
        subject,
        message,
        timestamp: new Date().toLocaleTimeString() + " " + new Date().toLocaleDateString()
      };

      // Store in submissions history for Admin Dashboard to read
      const submissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
      submissions.unshift(newSubmission);
      localStorage.setItem("contactSubmissions", JSON.stringify(submissions.slice(0, 50)));

      // Log event
      if (window.logRecentActivity) {
        window.logRecentActivity("Contact Form Submitted", `From: ${name} (Phone: ${phone}, Subject: ${subject})`);
      }

      // Success feedback
      if (window.showToast) {
        window.showToast("Message Sent!", "Thank you for contacting us. We'll reply within 24 hours.", "success");
      }

      // Reset form
      contactForm.reset();
    });
  }
});

// Reuse validation helper structures
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showInputError(inputEl, message) {
  inputEl.classList.add("border-red-500", "focus:border-red-500");
  inputEl.classList.remove("border-border-color", "focus:border-accent");
  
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
