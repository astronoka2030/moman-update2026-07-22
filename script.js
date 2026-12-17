const tabs = document.querySelectorAll('.tab-link');
const sections = document.querySelectorAll('.section-block');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      tabs.forEach(t => {
        t.classList.toggle('active', t.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-20% 0px -65% 0px' });

sections.forEach(s => observer.observe(s));
