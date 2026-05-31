// ===== SERVICES DATA =====
const services = [
  { cat: 'design',      icon: '🎨', title: 'UI/UX Design',     desc: 'Beautiful, user-friendly interfaces designed in Figma.' },
  { cat: 'development', icon: '💻', title: 'Web Development',   desc: 'Responsive websites built with modern HTML, CSS & JS.' },
  { cat: 'marketing',   icon: '📣', title: 'Social Media',      desc: 'Grow your brand presence across all major platforms.' },
  { cat: 'design',      icon: '✏️',  title: 'Brand Identity',   desc: 'Logos, color palettes, and complete brand guidelines.' },
  { cat: 'development', icon: '📱', title: 'Mobile-Friendly',   desc: 'Cross-browser and mobile-optimized web experiences.' },
  { cat: 'marketing',   icon: '📈', title: 'SEO Optimization',  desc: 'Rank higher on Google with on-page SEO strategies.' },
  { cat: 'development', icon: '🔗', title: 'API Integration',   desc: 'Connect third-party services and automate workflows.' },
  { cat: 'design',      icon: '🖼️',  title: 'Landing Pages',   desc: 'High-converting pages designed to capture leads.' },
  { cat: 'marketing',   icon: '📧', title: 'Email Campaigns',   desc: 'Targeted email marketing that drives real results.' },
];

// ===== RENDER CARDS =====
function renderCards(data) {
  const grid = document.getElementById('cardsGrid');
  if (!grid) return;
  grid.innerHTML = data.map(s => `
    <div class="card">
      <span class="card-icon">${s.icon}</span>
      <span class="card-tag">${s.cat}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join('');
}

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    renderCards(filter === 'all' ? services : services.filter(s => s.cat === filter));
  });
});

// ===== PAGE NAVIGATION =====
function showPage(pageName) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + pageName).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');

  // Render cards when services page is shown
  if (pageName === 'services') renderCards(services);
}

// ===== HAMBURGER MENU =====
document.getElementById('hamburger').addEventListener('click', function () {
  this.classList.toggle('open');
  document.getElementById('navLinks').classList.toggle('open');
});

// ===== DARK / LIGHT MODE =====
function toggleMode() {
  const html = document.documentElement;
  const icon = document.getElementById('modeIcon');
  if (html.getAttribute('data-theme') === 'dark') {
    html.setAttribute('data-theme', 'light');
    icon.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  } else {
    html.setAttribute('data-theme', 'dark');
    icon.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
}

// Load saved theme
window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('modeIcon').textContent = saved === 'dark' ? '☀️' : '🌙';
  renderCards(services);
});

// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);

  fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(data).toString()
  })
  .then(() => {
    const toast = document.getElementById('toast');
    toast.style.display = 'block';
    setTimeout(() => toast.style.display = 'none', 4000);
    form.reset();
  })
  .catch(() => alert('Something went wrong. Please try again.'));
}
