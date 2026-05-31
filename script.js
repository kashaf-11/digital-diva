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
  grid.innerHTML = data.map(s => `
    <div class="card">
      <span class="card-icon">${s.icon}</span>
      <span class="card-tag">${s.cat}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join('');
}

renderCards(services);

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    const filtered = filter === 'all' ? services : services.filter(s => s.cat === filter);
    renderCards(filtered);
  });
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', function () {
  this.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// ===== CONTACT FORM =====
function submitForm() {
  const fname = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!fname || !email) {
    alert('Please fill in your name and email.');
    return;
  }

  const toast = document.getElementById('toast');
  toast.style.display = 'block';
  setTimeout(() => toast.style.display = 'none', 3000);

  document.getElementById('fname').value   = '';
  document.getElementById('lname').value   = '';
  document.getElementById('email').value   = '';
  document.getElementById('msg').value     = '';
  document.getElementById('service').value = '';
}