// Theme Toggle (saves user choice across pages)
const themeBtn = document.getElementById('themeBtn');
if (localStorage.getItem('aether-theme') === 'light') {
  document.body.classList.add('light');
  if (themeBtn) themeBtn.textContent = '🌙';
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeBtn.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('aether-theme', isLight ? 'light' : 'dark');
  });
}

// Mobile Menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Products / Portfolio Data
const projects = [
  {
    title: 'Nova Dashboard',
    category: 'web',
    label: 'Web App',
    price: '$49',
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    desc: 'A sleek dark-mode analytics dashboard layout with responsive grids, charts, and clean typography.'
  },
  {
    title: 'Kairo Brand Kit',
    category: 'design',
    label: 'Branding',
    price: '$39',
    gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    desc: 'Complete visual identity kit including logo marks, color tokens, and social media templates.'
  },
  {
    title: 'Orbit SaaS UI',
    category: 'ui',
    label: 'UI Kit',
    price: '$59',
    gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
    desc: '40+ glassmorphism components designed for modern startups, pricing pages, and onboarding flows.'
  },
  {
    title: 'Solstice Landing',
    category: 'web',
    label: 'Web Template',
    price: '$29',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    desc: 'High-converting product launch website with smooth scroll sections and mobile navigation.'
  },
  {
    title: 'Vortex Icons Pack',
    category: 'design',
    label: 'Design',
    price: '$19',
    gradient: 'linear-gradient(135deg, #6366f1, #22d3ee)',
    desc: 'Crisp minimalist SVG icon set tailored for dashboards, portfolios, and creative agencies.'
  },
  {
    title: 'Pulse Mobile UI',
    category: 'ui',
    label: 'UI Kit',
    price: '$45',
    gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
    desc: 'Clean mobile-first interface kit focused on habit tracking, profiles, and dark-mode polish.'
  }
];

const grid = document.getElementById('projectsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('projectModal');
const closeModal = document.getElementById('closeModal');

function renderProjects(filter = 'all') {
  if (!grid) return;
  const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);
  grid.innerHTML = '';

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-banner" style="background: ${p.gradient};">${p.title}</div>
      <div class="project-body">
        <span class="tag">${p.label}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-footer">
          <span class="price-pill">${p.price}</span>
          <span style="font-size: 0.85rem; color: var(--muted);">View →</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => {
      if (!modal) return;
      document.getElementById('modalTag').textContent = p.label;
      document.getElementById('modalTitle').textContent = p.title;
      document.getElementById('modalDesc').textContent = p.desc;
      document.getElementById('modalPrice').textContent = p.price;
      modal.classList.add('open');
    });
    grid.appendChild(card);
  });
}

if (grid) renderProjects('all');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

if (closeModal && modal) {
  closeModal.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });
}

// Contact Form Toast
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
if (contactForm && toast) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    toast.classList.add('show');
    contactForm.reset();
    setTimeout(() => toast.classList.remove('show'), 4000);
  });
}
