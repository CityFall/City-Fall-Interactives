/*********************************
 PARTICLES BACKGROUND (SOFTER)
**********************************/
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = Array.from({ length: 60 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.5 + 0.5,
  dx: (Math.random() - 0.5) * 0.25,
  dy: (Math.random() - 0.5) * 0.25
}));

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.45)";

  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}
animateParticles();

/*********************************
 REVEAL ON SCROLL (SMOOTH & MODERN)
**********************************/
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach(el => observer.observe(el));

/*********************************
 MOBILE NAVBAR TOGGLE (SAFE)
**********************************/
const navToggle = document.querySelector(".hamburger");
const nav = document.querySelector(".navbar nav");

navToggle.addEventListener("click", () => {
  nav.classList.toggle("show");
});

/*********************************
 ABSTRACT BACKGROUND DRIFT (SUBTLE)
**********************************/
let drift = 0;
function driftBackground() {
  drift += 0.15;
  document.body.style.backgroundPosition = `
    ${50 + Math.sin(drift * 0.01) * 5}% 
    ${50 + Math.cos(drift * 0.01) * 5}%
  `;
  requestAnimationFrame(driftBackground);
}
driftBackground();

/*********************************
 EMAILJS FORM SUBMISSION
**********************************/
emailjs.init("PrB4vhL-1WfKwBlfX");

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", e => {
  e.preventDefault();
  status.innerText = "Sending...";

  emailjs
    .sendForm("service_zyfmqho", "template_1th5hwd", form)
    .then(() => {
      status.innerText = "✅ Quote request sent successfully!";
      form.reset();
    })
    .catch(() => {
      status.innerText = "❌ Failed to send. Please try again.";
    });
});
