const starfield = document.querySelector("#starfield");
const character = document.querySelector("#character");
const speech = document.querySelector("#speech");
const waveArm = document.querySelector("#wave-arm");
const replayButton = document.querySelector("#replay");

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

function welcomeAnimation() {
  if (!window.gsap) {
    character.style.opacity = "1";
    speech.style.opacity = "1";
    return;
  }

  gsap.killTweensOf([character, speech, waveArm]);
  gsap.set(character, { clearProps: "all" });
  gsap.set(speech, { clearProps: "all" });
  gsap.set(waveArm, { rotation: 0 });

  const timeline = gsap.timeline();
  timeline
    .fromTo(character,
      { autoAlpha: 0, x: -90, y: 35, scale: 0.82, rotation: -7 },
      { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.85, ease: "back.out(1.7)" }
    )
    .fromTo(speech,
      { autoAlpha: 0, y: 22, scale: 0.94 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: "power2.out" },
      "-=0.35"
    )
    .to(waveArm, { rotation: -18, duration: 0.18, ease: "sine.inOut" })
    .to(waveArm, { rotation: 15, duration: 0.2, repeat: 5, yoyo: true, ease: "sine.inOut" })
    .to(waveArm, { rotation: 0, duration: 0.2, ease: "sine.out" });
}

function changeBackgroundColor() {
  const currentHue = Number(document.body.dataset.hue || 220);
  const nextHue = (currentHue + 65 + Math.random() * 110) % 360;
  document.body.dataset.hue = nextHue;
  document.body.style.backgroundColor = `hsl(${nextHue}, 42%, 17%)`;
}

createStarfield();
welcomeAnimation();
window.setInterval(changeBackgroundColor, 1000);
replayButton.addEventListener("click", welcomeAnimation);
