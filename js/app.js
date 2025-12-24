// Simple UI behaviors: mobile nav toggle and card actions
document.addEventListener('DOMContentLoaded',()=>{
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const themeToggle = document.getElementById('themeToggle');

  // Theme handling: read saved preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');

  function applyTheme(theme){
    if(theme === 'dark'){
      document.body.setAttribute('data-theme','dark');
      if(themeToggle) themeToggle.textContent = '☀️';
      if(themeToggle) themeToggle.setAttribute('aria-pressed','true');
    } else {
      document.body.removeAttribute('data-theme');
      if(themeToggle) themeToggle.textContent = '🌙';
      if(themeToggle) themeToggle.setAttribute('aria-pressed','false');
    }
  }

  applyTheme(initialTheme);

  if(themeToggle){
    themeToggle.addEventListener('click',()=>{
      const current = document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  navToggle.addEventListener('click',()=>{
    const open = primaryNav.getAttribute('data-open') === 'true';
    primaryNav.setAttribute('data-open', String(!open));
    navToggle.setAttribute('aria-expanded', String(!open));
  });

  // Card actions
  document.querySelectorAll('.card-action').forEach((btn)=>{
    btn.addEventListener('click',(e)=>{
      const card = e.target.closest('.card');
      card.classList.toggle('active');
      alert('You clicked an action — customize as needed.');
    });
  });

  // Make cards keyboard-activatable (Enter)
  document.querySelectorAll('.card').forEach((card)=>{
    card.addEventListener('keydown',(e)=>{
      if(e.key === 'Enter'){
        const btn = card.querySelector('.card-action');
        if(btn) btn.click();
      }
    });
  });
});