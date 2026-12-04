const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('navbar');
const contactForm = document.getElementById('contactForm');
const pageLoader = document.getElementById('pageLoader');
const cursor = document.getElementById('customCursor');
const trail = document.getElementById('cursorTrail');
const typingElement = document.querySelector('.typing');

const texts = ['Full Stack Developer', 'AI & Cloud Enthusiast', 'Problem Solver', 'Web & Cloud Engineer'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
  const currentText = texts[textIndex];
  const displayedText = isDeleting ? currentText.slice(0, charIndex - 1) : currentText.slice(0, charIndex + 1);
  if (typingElement) typingElement.textContent = displayedText;

  if (!isDeleting && charIndex < currentText.length) {
    charIndex++;
    setTimeout(typeEffect, 90);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 40);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) textIndex = (textIndex + 1) % texts.length;
    setTimeout(typeEffect, isDeleting ? 700 : 1500);
  }
};

typeEffect();

const updateActiveNav = () => {
  const scrollPosition = window.scrollY + window.innerHeight * 0.2;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (scrollPosition >= top && scrollPosition < top + height) {
      navLinks.forEach((item) => item.classList.remove('active'));
      if (link) link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', () => {
  updateActiveNav();
  if (scrollTopBtn) scrollTopBtn.classList.toggle('show', window.scrollY > 400);
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (navToggle) {
  navToggle.addEventListener('click', () => nav.classList.toggle('open'));
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (nav.classList.contains('open')) nav.classList.remove('open');
  });
});

const counters = document.querySelectorAll('.counter');
const animateCounter = (counter) => {
  const target = +counter.dataset.target;
  const count = +counter.innerText;
  const increment = Math.ceil(target / 120);
  if (count < target) {
    counter.innerText = Math.min(count + increment, target);
    setTimeout(() => animateCounter(counter), 20);
  }
};

const runCounters = () => {
  counters.forEach((counter) => {
    const sectionTop = counter.closest('.hero-stats')?.offsetTop || 0;
    if (window.scrollY + window.innerHeight > sectionTop + 100) {
      if (+counter.innerText === 0) animateCounter(counter);
    }
  });
};

window.addEventListener('scroll', runCounters);
runCounters();

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.querySelector('#name');
    const email = contactForm.querySelector('#email');
    const message = contactForm.querySelector('#message');

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      alert('Please complete all fields before sending your message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      alert('Please provide a valid email address.');
      email.focus();
      return;
    }

    alert('Thank you! Your message has been queued. Add backend integration to send it for real.');
    contactForm.reset();
  });
}

window.addEventListener('mousemove', (event) => {
  const x = event.clientX;
  const y = event.clientY;
  if (cursor) cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  if (trail) trail.style.transform = `translate3d(${x}px, ${y}px, 0)`;
});

window.addEventListener('load', () => {
  if (pageLoader) {
    pageLoader.classList.add('loaded');
    setTimeout(() => pageLoader.remove(), 700);
  }
  AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });
});

const circleCharts = document.querySelectorAll('.circle-chart');
circleCharts.forEach((chart) => {
  const percent = chart.dataset.percent;
  chart.style.background = `conic-gradient(var(--accent) ${percent * 3.6}deg, rgba(255,255,255,0.08) 0deg)`;
});

const heroParticles = document.querySelector('.hero-particles');
if (heroParticles) {
  const canvas = document.createElement('canvas');
  heroParticles.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const particles = [];
  const colors = ['rgba(108, 99, 255, 0.26)', 'rgba(56, 189, 248, 0.18)', 'rgba(255,255,255,0.14)'];

  const resize = () => {
    canvas.width = heroParticles.offsetWidth;
    canvas.height = heroParticles.offsetHeight;
  };

  window.addEventListener('resize', () => {
    resize();
    particles.length = 0;
    createParticles();
  });

  const createParticles = () => {
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5 + 1,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const update = () => {
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
  };

  const animate = () => {
    draw();
    update();
    requestAnimationFrame(animate);
  };

  resize();
  createParticles();
  animate();
}

updateActiveNav();
