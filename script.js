// COUNTER
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    const update = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        const speed = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + speed);
            setTimeout(update, 20);
        } else {
            counter.innerText = target + "+";
        }
    };
    update();
});

// PARTICLES BACKGROUND
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    move: { speed: 2 },
    line_linked: { enable: true },
  }
});
const text = "AI Automation Engineer | Full Stack Developer | DSA Specialist";
let i = 0;

function typingEffect() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 40);
  }
}

typingEffect();
ScrollReveal().reveal('.card', { delay: 200, origin: 'bottom', distance: '50px' });
ScrollReveal().reveal('.project-card', { delay: 300, origin: 'left' });
ScrollReveal().reveal('.skill', { delay: 200, origin: 'right' });