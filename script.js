const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

document.addEventListener('mousemove', function(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
  requestAnimationFrame(animateCursor);
}

animateCursor();

const hoverTargets = document.querySelectorAll(
  'a, button, .skill-card, .project-card, .stat-card'
);

hoverTargets.forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    ring.style.width = '54px';
    ring.style.height = '54px';
    ring.style.marginLeft = '-9px';
    ring.style.marginTop = '-9px';
    ring.style.borderColor = 'rgba(232,255,71,0.6)';
  });

  el.addEventListener('mouseleave', function() {
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.marginLeft = '0';
    ring.style.marginTop = '0';
    ring.style.borderColor = 'var(--accent)';
  });
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function() {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(function(link) {
  link.addEventListener('click', function() {
    navLinks.classList.remove('open');
  });
});

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(function(el) {
  revealObserver.observe(el);
});

const staggerGrids = document.querySelectorAll(
  '.skills-grid, .projects-grid, .about-stats, .contact-links'
);

staggerGrids.forEach(function(grid) {
  Array.from(grid.children).forEach(function(child, index) {
    child.style.transitionDelay = (index * 0.1) + 's';
  });
});