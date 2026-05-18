/* ════════════════════════════════════════════════
   VASU BALDIREDDY · PORTFOLIO  — script.js
   ════════════════════════════════════════════════ */

/* ═══ 1. CUSTOM CURSOR ═══ */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth follower
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Hover effect on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .contact-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hovered');
    cursorFollower.classList.add('hovered');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovered');
    cursorFollower.classList.remove('hovered');
  });
});


/* ═══ 2. NAVBAR — scroll behaviour ═══ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  // Sticky shadow
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlight
  let current = '';
  document.querySelectorAll('section').forEach(sec => {
    const sectionTop = sec.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});


/* ═══ 3. HAMBURGER / MOBILE MENU ═══ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link, .mob-resume').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});


/* ═══ 4. TYPEWRITER ═══ */
const phrases = [
  'full-stack apps.',
  'clean UIs.',
  'Python scripts.',
  'elegant code.',
  'the web.',
];
let pIdx = 0, cIdx = 0, deleting = false;
const twEl = document.getElementById('typewriter');

function typeLoop() {
  const phrase = phrases[pIdx];

  if (!deleting) {
    // Typing
    twEl.textContent = phrase.slice(0, ++cIdx);
    if (cIdx === phrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
    setTimeout(typeLoop, 75);
  } else {
    // Deleting
    twEl.textContent = phrase.slice(0, --cIdx);
    if (cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 45);
  }
}
typeLoop();


/* ═══ 5. INTERSECTION OBSERVER (scroll animations) ═══ */
const aosEls = document.querySelectorAll('[data-aos]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('aos-animate');

      // Skill bars
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });

      // Counter numbers
      entry.target.querySelectorAll('.stat-num').forEach(num => {
        animateCounter(num, parseInt(num.dataset.target), 1500);
      });
    }
  });
}, { threshold: 0.15 });

aosEls.forEach(el => observer.observe(el));

// Also observe skill cards and about cards individually
document.querySelectorAll('.skill-card, .about-card, .project-card').forEach(card => {
  observer.observe(card);
});

// Observe about-stats separately
const aboutStats = document.querySelector('.about-stats');
if (aboutStats) observer.observe(aboutStats);

// Trigger for hero (always visible)
document.querySelectorAll('#home [data-aos]').forEach(el => {
  setTimeout(() => el.classList.add('aos-animate'), 200);
});


/* ═══ 6. COUNTER ANIMATION ═══ */
function animateCounter(el, target, duration) {
  const start = performance.now();
  const startVal = 0;

  function step(timestamp) {
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    el.textContent = Math.round(startVal + eased * (target - startVal));
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}


/* ═══ 7. SKILL BARS on scroll ═══ */
const skillSection = document.getElementById('skills');
let skillsAnimated = false;

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !skillsAnimated) {
      skillsAnimated = true;
      document.querySelectorAll('.skill-fill').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width;
        }, i * 120);
      });
    }
  });
}, { threshold: 0.3 });

if (skillSection) skillObserver.observe(skillSection);


/* ═══ 8. ABOUT SECTION — counters ═══ */
const aboutSection = document.getElementById('about');
let countersRun = false;

const aboutObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersRun) {
      countersRun = true;
      document.querySelectorAll('.stat-num').forEach(num => {
        animateCounter(num, parseInt(num.dataset.target), 1400);
      });
    }
  });
}, { threshold: 0.4 });

if (aboutSection) aboutObserver.observe(aboutSection);


/* ═══ 9. CONTACT FORM — send button feedback ═══ */
const sendBtn = document.getElementById('send-btn');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.form-input');
    let allFilled = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) {
        inp.style.borderColor = '#ff4d6d';
        allFilled = false;
        setTimeout(() => inp.style.borderColor = '', 2000);
      }
    });

    if (allFilled) {
      sendBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
      sendBtn.style.background = 'linear-gradient(135deg, #00ffd5, #00b894)';
      sendBtn.disabled = true;
      inputs.forEach(inp => inp.value = '');
      setTimeout(() => {
        sendBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        sendBtn.style.background = '';
        sendBtn.disabled = false;
      }, 3000);
    }
  });
}


/* ═══ 10. SMOOTH SCROLL for all anchor links ═══ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ═══ 11. PARALLAX on hero blobs ═══ */
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  const blob1 = document.querySelector('.blob-1');
  const blob2 = document.querySelector('.blob-2');
  if (blob1) blob1.style.transform = `translate(${x*20}px, ${y*15}px)`;
  if (blob2) blob2.style.transform = `translate(${-x*20}px, ${-y*15}px)`;
});


/* ═══ 12. PAGE LOAD — stagger hero elements ═══ */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 50);
});