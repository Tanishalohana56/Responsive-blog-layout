document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const modeToggle = document.getElementById('modeToggle');
  const scrollBtn = document.getElementById('scrollTopBtn');
  const searchInput = document.getElementById('searchInput');
  const blogCards = document.querySelectorAll('.blog-card');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const progressBar = document.createElement('div');

  progressBar.id = 'progressBar';
  document.body.prepend(progressBar);
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${progress}%`;

    scrollBtn.style.display = scrollTop > 300 ? 'flex' : 'none';
  });

  const savedMode = localStorage.getItem('mode');
  if (savedMode === 'dark') {
    body.classList.add('dark-mode');
  }
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('show');
    });
  }
  modeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const newMode = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('mode', newMode);
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    blogCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(term) ? 'block' : 'none';
    });
  });
  const modal = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.read-more').forEach(button => {
    button.addEventListener('click', e => {
      e.preventDefault();
      const blogCard = button.closest('.blog-card');
      modalTitle.textContent = blogCard.getAttribute('data-title');
      modalContent.textContent = blogCard.getAttribute('data-full');
      modal.classList.add('show');
    });
  });

  modalClose.addEventListener('click', () => {
    modal.classList.remove('show');
  });

  modal.addEventListener('click', e => {
    if (e.target === modal) {
      modal.classList.remove('show');
    }
  });
});
