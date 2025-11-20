// Shrink navbar on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".main-nav");
  if (window.scrollY > 60) {
    nav.classList.add("scrolled-nav");
  } else {
    nav.classList.remove("scrolled-nav");
  }
});



const textArray = ["Software Engineer", "Full Stack Developer", "DevOps Enthusiast"];
let typingIndex = 0;
let charIndex = 0;
let typingElement = document.getElementById("typing");

function typeEffect() {
    if (charIndex < textArray[typingIndex].length) {
        typingElement.textContent += textArray[typingIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 80);
    } else {
        setTimeout(eraseEffect, 1200);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingElement.textContent = textArray[typingIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        typingIndex = (typingIndex + 1) % textArray.length;
        setTimeout(typeEffect, 200);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    typeEffect();
});




// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.length > 1 && document.querySelector(href)){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
      if(window.innerWidth < 992){
        const bsCollapse = document.querySelector('.navbar-collapse');
        if(bsCollapse && bsCollapse.classList.contains('show')){
          new bootstrap.Collapse(bsCollapse).hide();
        }
      }
    }
  });
});

// Simple reveal-on-scroll using IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section-title, .skill-card, .project-card, .timeline-item, .avatar-card, .card').forEach(el => {
  el.classList.add('pre-reveal');
  observer.observe(el);
});

// Contact form (mailto fallback)
const form = document.getElementById('contactForm');
const contactHelp = document.getElementById('contactHelp');
form.addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !message){
    contactHelp.textContent = 'Merci de remplir tous les champs.';
    contactHelp.classList.add('text-danger');
    return;
  }
  // mailto fallback
  const subject = encodeURIComponent('Message depuis portfolio — ' + name);
  const body = encodeURIComponent(message + '\n\n---\n' + name + '\n' + email);
  const mailto = `mailto:rabebhamza26@gmail.com?subject=${subject}&body=${body}`;
  window.location.href = mailto;
  contactHelp.textContent = 'Ouverture du client mail...';
  contactHelp.classList.remove('text-danger');
});

// small CSS-injection for reveal animations (keeps file separate but quick)
const style = document.createElement('style');
style.textContent = `
.pre-reveal { opacity: 0; transform: translateY(18px); transition: all .6s cubic-bezier(.2,.9,.3,1); }
.reveal { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);





