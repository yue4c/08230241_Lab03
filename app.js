document.addEventListener('DOMContentLoaded', () => {
  greetUser();
  animateSkillBarsOnView();
  setupContactValidation();
  setupBackToTop();
});

/* ---------------------------------------------------------
   1) Dynamic Greeting – time-based message with fade-in in index 
------------------------------------------------------------ */
function greetUser() {
  const greetingEl = document.getElementById('greeting');
  if (!greetingEl) return; // exit if element not found

  const hour = new Date().getHours();
  let message;

  if (hour < 12) message = 'Good morning! 🌞 Welcome to my portfolio ✨';
  else if (hour < 18) message = 'Good afternoon! 🌸 Hope you enjoy✨';
  else message = 'Good evening! 🌙 Thanks for visiting ✨';

  // set the text first
  greetingEl.textContent = message;

  // trigger the fade-in effect
  setTimeout(() => {
    greetingEl.classList.add('show');
  }, 200);
}

/* ---------------------------------------------------------
   2) Animate Skill Bars when visible
------------------------------------------------------------ */
function animateSkillBarsOnView() {
  const spans = document.querySelectorAll('.bar > span[data-width]');
  if (!spans.length) return;

  spans.forEach(span => {
    span.style.width = '0%';
    span.style.transition = 'width 1.2s ease';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const span = entry.target;
        span.style.width = span.getAttribute('data-width');
        observer.unobserve(span);
      }
    });
  }, { threshold: 0.3 });

  spans.forEach(span => observer.observe(span));
}

/* ---------------------------------------------------------
   3) Contact Form Validation
------------------------------------------------------------ */
function setupContactValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const name = form.querySelector('#name');
  const email = form.querySelector('#email');
  const message = form.querySelector('#message');

  form.addEventListener('submit', e => {
    let valid = true;

    // Clear previous errors
    form.querySelectorAll('.error').forEach(err => err.textContent = '');

    // Name validation
    if (name.value.trim().length < 2) {
      showError(name, 'Please enter your name (min 2 characters).');
      valid = false;
    }

    // Email validation
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(email.value.trim())) {
      showError(email, 'Please enter a valid email address.');
      valid = false;
    }

    // Message validation
    if (message.value.trim().length < 10) {
      showError(message, 'Message should be at least 10 characters.');
      valid = false;
    }

    if (!valid) e.preventDefault();
  });

  function showError(field, msg) {
    const err = field.closest('.form-row').querySelector('.error');
    err.textContent = msg;
  }
}

/* ---------------------------------------------------------
   4) Back-to-Top Button
------------------------------------------------------------ */
function setupBackToTop() {
  const btn = document.getElementById('toTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 🌸 Fade-in animation for soft-skill cards
function fadeInSoftCards() {
  const cards = document.querySelectorAll('.soft-card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  cards.forEach(card => observer.observe(card));
}

// 🌟 Star glow animation for hard skills
function glowStars() {
  const stars = document.querySelectorAll('.star');
  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      star.classList.add('glow');
      setTimeout(() => star.classList.remove('glow'), 600);
    });
  });
}

// 🧠 Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  fadeInSoftCards();
  glowStars();
});
// 🌸 Contact Page Interactivity & Validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contactForm");
  const title = document.querySelector("#contactTitle");

  // --- Typing animation for "Contact Me" ---
  if (title) {
    const text = title.textContent;
    title.textContent = "";
    let i = 0;
    function type() {
      if (i < text.length) {
        title.textContent += text.charAt(i);
        i++;
        setTimeout(type, 90);
      }
    }
    type();
  }

  // --- Form validation ---
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.querySelector("#name").value.trim();
      const email = document.querySelector("#email").value.trim();
      const message = document.querySelector("#message").value.trim();
      const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

      if (!name || !email || !message) {
        alert("⚠️ Please fill in all fields before sending.");
        return;
      }

      if (!emailPattern.test(email)) {
        alert("📩 Please enter a valid email address.");
        return;
      }

      alert(`Thank you, ${name}! Your message has been sent successfully 🌸`);
      form.reset();
    });
  }
});
// 🌸 ABOUT PAGE INTERACTIVITY
document.addEventListener("DOMContentLoaded", () => {
  const hello = document.querySelector(".scrap-hello");
  const colorItems = document.querySelectorAll(".lined-list li");
  const fortuneText = document.querySelector("#fortune-text");

  // Typing animation for greeting
  if (hello) {
    const text = hello.textContent;
    hello.textContent = "";
    let i = 0;
    function type() {
      if (i < text.length) {
        hello.textContent += text.charAt(i);
        i++;
        setTimeout(type, 90);
      }
    }
    type();
  }

  // Hover animation for favorite colors
  colorItems.forEach((item) => {
    item.addEventListener("mouseover", () => {
      item.style.background = "#ffe8d6";
      item.style.transition = "background 0.3s ease";
    });
    item.addEventListener("mouseout", () => {
      item.style.background = "transparent";
    });
  });

  // Random fortune generator
  if (fortuneText) {
    const fortunes = [
      "The universe is guiding you to something magical 💫",
      "Trust your intuition — it’s stronger than logic 🌙",
      "Let your creativity flow like sunlight through glass ☀️",
      "Kindness will return to you threefold 💖",
      "Today, your energy attracts good things ✨",
      "Stay soft, even when the world is hard 🌸",
      "You’re exactly where you need to be 🌿"
    ];
    const random = Math.floor(Math.random() * fortunes.length);
    fortuneText.textContent = fortunes[random];
  }
});
// ===== Worksheet Education Animation =====
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".worksheet, .ws-row");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  reveals.forEach((el) => observer.observe(el));
});
