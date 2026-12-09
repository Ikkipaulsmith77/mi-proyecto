const hello = document.querySelector("#hello");
const word = document.querySelector("#word");
const refreshButton = document.querySelector("#refresh");
const starfield = document.querySelector("#starfield");
const message = "Hello World!";

function createStarfield() {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 42; i += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = Math.random() > 0.35 ? "✦" : "✧";
    star.style.setProperty("--left", `${Math.random() * 100}%`);
    star.style.setProperty("--size", `${8 + Math.random() * 13}px`);
    star.style.setProperty("--duration", `${6 + Math.random() * 9}s`);
    star.style.setProperty("--delay", `-${Math.random() * 15}s`);
    star.style.setProperty("--drift", `${(Math.random() - 0.5) * 150}px`);
    star.style.opacity = `${0.35 + Math.random() * 0.65}`;
    fragment.append(star);
  }

  starfield.append(fragment);
}

function buildLetters() {
  word.replaceChildren();

  [...message].forEach((character, index) => {
    const letter = document.createElement("span");
    letter.className = character === " " ? "letter space" : "letter";
    letter.textContent = character === " " ? "\u00a0" : character;
    letter.style.setProperty("--i", index);
    letter.style.setProperty("--hue", (index * 37 + 185) % 360);
    letter.style.setProperty("--dx", `${(Math.random() - 0.5) * 46}px`);
    letter.style.setProperty("--dy", `${(Math.random() - 0.5) * 54}px`);
    letter.style.setProperty("--turn", `${(Math.random() - 0.5) * 100}deg`);
    word.append(letter);
  });
}

function makeParticles() {
  hello.querySelectorAll(".particle").forEach((particle) => particle.remove());

  for (let i = 0; i < 34; i += 1) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 34;
    const distance = 55 + Math.random() * 115;

    particle.className = "particle";
    particle.style.setProperty("--x", `${45 + Math.random() * 10}%`);
    particle.style.setProperty("--y", `${35 + Math.random() * 30}%`);
    particle.style.setProperty("--size", `${4 + Math.random() * 6}px`);
    particle.style.setProperty("--hue", Math.floor(Math.random() * 360));
    particle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
    hello.append(particle);

    particle.addEventListener("animationend", () => particle.remove(), { once: true });
  }
}

function explode() {
  hello.classList.remove("burst");
  // Reinicia la animación para que también funcione en clics consecutivos.
  void hello.offsetWidth;
  hello.classList.add("burst");
  makeParticles();
}

function changeBackgroundColor() {
  const currentHue = Number(document.body.dataset.hue || 220);
  const nextHue = (currentHue + 65 + Math.random() * 110) % 360;

  document.body.dataset.hue = nextHue;
  document.body.style.backgroundColor = `hsl(${nextHue}, 55%, 42%)`;
}

createStarfield();
buildLetters();
window.setTimeout(explode, 250);

// El fondo cambia a un nuevo color cada segundo.
window.setInterval(changeBackgroundColor, 1000);

hello.addEventListener("click", explode);
refreshButton.addEventListener("click", () => {
  window.location.reload();
});

hello.addEventListener("animationend", (event) => {
  if (event.animationName === "burst") {
    hello.classList.remove("burst");
  }
});
