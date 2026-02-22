//  Gallery card section javascript code 

// Simple scroll reveal with bloom
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.bloom-target');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // observer.unobserve(entry.target); // uncomment if you want one-time animation
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
  });

  targets.forEach(el => observer.observe(el));
});


// Gallery card section 


// Simple scroll reveal with bloom
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.bloom-target');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // observer.unobserve(entry.target); // uncomment if you want one-time animation
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
  });

  targets.forEach(el => observer.observe(el));
});

// Gallery Horizontal section 

