// ========================================================
// Bismillah Seat Covers & Bag Works — Premium Interactions Engine
// ========================================================

const WHATSAPP_NUM = '+918072009756';

// ================= PRELOADER =================
const initPreloader = () => {
  const preloader = document.querySelector('.preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('loaded');
      setTimeout(() => preloader.remove(), 600);
    }, 800);
  });

  // Failsafe: remove after 3s max
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('loaded')) {
      preloader.classList.add('loaded');
      setTimeout(() => preloader.remove(), 600);
    }
  }, 3000);
};


// ================= SCROLL PROGRESS BAR =================
const initScrollProgress = () => {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
};


// ================= TOAST NOTIFICATIONS =================
const showToast = (message, icon = 'fa-check-circle') => {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);

  // Trigger show
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  // Auto dismiss
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3000);
};


// ================= UI SETUP =================
const setupUI = () => {
  // ===== MENU =====
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');

  // ===== NAVBAR SCROLL + GLASSMORPHISM =====
  const header = document.querySelector('.header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = scrollY;
    }, { passive: true });
  }

  // Mobile menu toggle
  if (mobileToggle && mobileMenu) {
    mobileToggle.onclick = () => {
      mobileMenu.classList.add('active');
      if (menuOverlay) menuOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };
  }

  const closeMenuFn = () => {
    if (mobileMenu) mobileMenu.classList.remove('active');
    if (menuOverlay) menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (menuOverlay) menuOverlay.onclick = closeMenuFn;

  const closeMenu = document.getElementById('close-menu');
  if (closeMenu) closeMenu.onclick = closeMenuFn;

  // Close menu on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenuFn();
    }
  });

  // ===== INIT EFFECTS =====
  initObserver();
  observeElements();
  initParallax();
  initScrollProgress();
};


// ================= INTERSECTION OBSERVER =================
let observer;

function initObserver() {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
}

function observeElements() {
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    if (!el.classList.contains('observed')) {
      observer.observe(el);
      el.classList.add('observed');
    }
  });
}

window.observeNewElements = observeElements;


// ================= HERO PARALLAX =================
const initParallax = () => {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  // Disable parallax on touch devices
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroHeight = document.querySelector('.hero')?.offsetHeight || window.innerHeight;
        if (scrollY < heroHeight) {
          heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
};


// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  setupUI();
});