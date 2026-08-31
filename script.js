/**
 * Tirumalanadhuni Naga Satya Avinash - Portfolio Script
 * Interactive Features: Canvas Particles, Typing Animation, Project Modals, Filtering, Form & Toast
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initProjectFiltering();
  initProjectModal();
  initCVModal();
  initStatsCounters();
  initContactForm();
  initMobileMenu();
  initScrollSpy();
});

/* ==========================================================================
   1. Interactive Particle Network Canvas
   ========================================================================== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 18), 75);
  const maxDistance = 140;

  const mouse = {
    x: null,
    y: null,
    radius: 150
  };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.size = Math.random() * 2 + 1;
      this.baseColor = Math.random() > 0.5 ? 'rgba(56, 189, 248,' : 'rgba(99, 102, 241,';
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;

      // Mouse gentle repulsion / pull
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `${this.baseColor}${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = 1 - dist / maxDistance;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha * 0.18})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. Project Data & Modals
   ========================================================================== */
const projectData = {
  pathogen: {
    title: 'Pathogen Detection and Correction System',
    subtitle: 'ESP8266, IoT, Embedded C, Sensor Fusion & Edge Risk Classification',
    category: 'IoT & Embedded Systems',
    timeline: 'August 2026',
    department: 'Team Project — ECE-279 Project Synopsis, Dept. of Data Science & Machine Learning, LPU',
    overview: 'An advanced, battery-operated embedded system for continuous indoor air quality and pathogen threat surveillance. Fuses multiple multi-modal environmental sensors on a synchronized I²C bus with edge-computed real-time risk classification.',
    highlights: [
      '**Hardware Integration**: Integrated SCD40 (photoacoustic CO₂ sensor), DHT11 (temp/humidity), BH1750 (ambient light), and PCF8563 (Real-Time Clock) on a single shared I²C bus.',
      '**Dynamic Threshold Logic**: Developed a humidity-adjusted dynamic CO₂ threshold formula and real-time trend-slope calculus for multi-tier risk classification (Safe / Stale / Danger).',
      '**Multi-Modal Alerting**: Instant edge feedback with RGB status LED indicators, 0.96" I²C OLED display metrics, and audible buzzer alarms for hazardous air spikes.',
      '**IoT Cloud Dashboard**: Integrated Blynk virtual-pin mapping for real-time remote telemetry, sensor calibration triggering, and historical graph monitoring.',
      '**Simulation & Validation**: Full circuit and microcontroller firmware simulation verified using Proteus Design Suite prior to hardware prototyping.',
      '**Patent & Literature Benchmark**: Grounded in standards review (ASHRAE 62.1-2022 ventilation standards) and patent analysis (US5394934A, US7302313B2) to validate edge-computing novel contributions.'
    ],
    techStack: ['ESP8266 NodeMCU', 'Embedded C / C++', 'SCD40 (CO₂)', 'DHT11', 'BH1750', 'PCF8563 RTC', 'I²C Protocol', 'Blynk IoT', 'Proteus Design Suite', 'Edge Analytics'],
    codeSnippet: `// Edge-Computed Three-Tier Risk Classification
void evaluateAirRisk(float co2Ppm, float humidity, float temp) {
  // Humidity-adjusted dynamic CO2 compensation
  float adjustedCO2 = co2Ppm * (1.0 + (humidity - 50.0) * 0.0035);
  float trendSlope = calculateSlope(co2PpmHistory, 10);
  
  if (adjustedCO2 > 1400.0 || trendSlope > 15.0) {
    triggerAlert(RISK_DANGER, "DANGER: Pathogen/Air Hazard High");
    setRGB(255, 0, 0); // Red Warning
    buzzerPulse(3);
  } else if (adjustedCO2 > 900.0 || trendSlope > 7.0) {
    triggerAlert(RISK_STALE, "STALE: Air Refresh Advised");
    setRGB(255, 180, 0); // Amber Notice
  } else {
    triggerAlert(RISK_SAFE, "SAFE: Optimal Air Quality");
    setRGB(0, 255, 0); // Green Normal
  }
}`
  },
  wimbledon: {
    title: 'Wimbledon Championship Analytics Command Center',
    subtitle: 'Tableau, Data Visualization, Python, ETL & Historical Sports Analytics',
    category: 'Data Analytics & ML',
    timeline: '2026',
    department: 'Team Project (with Jashwanth) — Final Project Presentation, Lovely Professional University',
    overview: 'An enterprise-grade interactive Tableau analytics dashboard examining 253 historical Wimbledon finals (1877–present), tracking 119 distinct champions across 15 nations with deep era segmentation and dynamic cross-filtering.',
    highlights: [
      '**Dataset Architecture & ETL**: Structured, cleaned, and normalized comprehensive historical match records, player biomechanics, nationalities, and set-level statistics into an analytical schema.',
      '**Interactive Command Center**: Engineered executive KPI metrics (total matches, average duration, nation dominance index, tie-break frequency).',
      '**Geospatial Visualization**: Interactive world distribution choropleth mapping champion origin countries with dynamic drill-down capabilities.',
      '**Era Segmentation Analysis**: In-depth comparison of match duration trends, rally lengths, and ace distributions across Pre-Open vs. Modern Open Eras.',
      '**Cross-Filtering Engine**: Built seamless cross-filtering enabling users to select any nation or era to immediately refresh leaderboards, trendlines, and player comparison matrices.',
      '**Data Presentation**: Delivered comprehensive analytics presentation showcasing high-dimensional sports data storytelling.'
    ],
    techStack: ['Tableau Desktop', 'Data Visualization', 'Python ETL', 'Pandas', 'SQL Data Cleaning', 'KPI Dashboarding', 'Sports Analytics'],
    codeSnippet: `// Tableau Calculated Field: Era Duration Deviation
IF [Tournament Year] < 1968 THEN
    "Pre-Open Era (Amateur)"
ELSE
    "Open Era (Professional)"
END

// Dynamic Champion Win Rate & Dominance Score
SUM([Grand Slam Titles]) / 
ATTR({ FIXED [Country Code] : COUNTD([Tournament Year]) })`
  }
};

function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active', 'bg-indigo-600', 'text-white'));
      filterBtns.forEach((b) => b.classList.add('bg-slate-800/60', 'text-slate-300'));

      btn.classList.add('active', 'bg-indigo-600', 'text-white');
      btn.classList.remove('bg-slate-800/60', 'text-slate-300');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.classList.add('animate-fadeIn');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalContent = document.getElementById('modal-body');
  const triggers = document.querySelectorAll('.open-modal-btn');

  if (!modal || !modalClose || !modalContent) return;

  function openModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    modalContent.innerHTML = `
      <div class="space-y-6">
        <div class="border-b border-slate-700/60 pb-4">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              ${data.category}
            </span>
            <span class="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
              ${data.timeline}
            </span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold text-white mb-1">${data.title}</h2>
          <p class="text-sm text-cyan-300 font-mono">${data.subtitle}</p>
          <p class="text-xs text-slate-400 mt-2 italic">${data.department}</p>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-slate-200 mb-2 flex items-center gap-2">
            <svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Project Summary
          </h3>
          <p class="text-slate-300 leading-relaxed text-sm">${data.overview}</p>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Key Innovations & Contributions
          </h3>
          <ul class="space-y-2 text-sm text-slate-300">
            ${data.highlights
              .map(
                (h) => `
              <li class="flex items-start gap-2.5 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                <span class="text-cyan-400 mt-0.5">✦</span>
                <div>${h.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')}</div>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-slate-200 mb-2 flex items-center gap-2">
            <svg class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
            Logic & Architecture Preview
          </h3>
          <div class="code-block-preview">
            <pre><code>${escapeHtml(data.codeSnippet)}</code></pre>
          </div>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-slate-200 mb-2">Technologies & Tools</h3>
          <div class="flex flex-wrap gap-2">
            ${data.techStack
              .map(
                (tech) => `
              <span class="px-3 py-1 text-xs rounded-md bg-slate-800 text-slate-200 border border-slate-700 font-mono">
                ${tech}
              </span>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      openModal(projectId);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ==========================================================================
   4. Stats Counters Animation
   ========================================================================== */
function initStatsCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  let hasAnimated = false;

  function countUp() {
    counters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      const duration = 1600;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.ceil(current);
        }
      }, stepTime);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          countUp();
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* ==========================================================================
   5. Copy to Clipboard & Toast Notifications
   ========================================================================== */
window.copyToClipboard = function (text, message = 'Copied to clipboard!') {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(message));
  } else {
    // Fallback
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast(message);
    } catch (err) {
      showToast('Failed to copy');
    }
    document.body.removeChild(textArea);
  }
};

window.showToast = function (message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
};

/* ==========================================================================
   6. Interactive Contact Form Handler
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.');
      return;
    }

    // Direct mailto construction
    const mailtoUrl = `mailto:avinashtirumalanadhuni@gmail.com?subject=${encodeURIComponent(
      subject || `Portfolio Message from ${name}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

    window.location.href = mailtoUrl;
    showToast('Opening your default mail client with prefilled message...');
    form.reset();
  });
}

/* ==========================================================================
   7. Mobile Menu & Smooth Navigation
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

/* ==========================================================================
   8. ScrollSpy Active Link Tracking
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('text-cyan-400', 'border-b-2', 'border-cyan-400');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-cyan-400');
      }
    });
  });
}

/* ==========================================================================
   9. Interactive CV / Resume Modal Controls
   ========================================================================== */
function initCVModal() {
  const cvModal = document.getElementById('cv-modal');
  const cvCloseBtn = document.getElementById('cv-modal-close');
  const cvTriggers = document.querySelectorAll('.open-cv-btn');

  if (!cvModal) return;

  window.openCVModal = function () {
    cvModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeCVModal = function () {
    cvModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  cvTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.openCVModal();
    });
  });

  if (cvCloseBtn) {
    cvCloseBtn.addEventListener('click', window.closeCVModal);
  }

  cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) window.closeCVModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvModal.classList.contains('active')) {
      window.closeCVModal();
    }
  });
}

window.printCV = function() {
  window.print();
};

