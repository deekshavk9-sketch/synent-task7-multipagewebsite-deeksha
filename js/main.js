const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.querySelector('.menu-toggle');
const navLinksContainer = document.querySelector('.nav-links');
const contactForm = document.querySelector('#contact-form');

menuToggle.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
  menuToggle.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
    menuToggle.classList.remove('open');
  });
});

const setActiveNav = () => {
  const path = window.location.pathname;
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (path.endsWith(href) || (href === 'index.html' && path.endsWith('/'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
};

setActiveNav();

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.querySelector('#name');
    const email = document.querySelector('#email');
    const subject = document.querySelector('#subject');
    const message = document.querySelector('#message');
    const formMessage = document.querySelector('#form-message');
    let valid = true;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    formMessage.textContent = '';

    if (!name.value.trim()) {
      formMessage.textContent = 'Please enter your name.';
      valid = false;
    } else if (!emailPattern.test(email.value)) {
      formMessage.textContent = 'Please enter a valid email address.';
      valid = false;
    } else if (!subject.value.trim()) {
      formMessage.textContent = 'Please enter a subject.';
      valid = false;
    } else if (!message.value.trim()) {
      formMessage.textContent = 'Please enter a message.';
      valid = false;
    }

    if (valid) {
      formMessage.style.color = '#6de5bc';
      formMessage.textContent = 'Message sent successfully! We will contact you soon.';
      contactForm.reset();
    } else {
      formMessage.style.color = '#ff8a8a';
    }
  });
}
