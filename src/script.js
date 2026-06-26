document.addEventListener("DOMContentLoaded", () => {

const enterButton = document.getElementById("enterButton");
const welcomeScreen = document.getElementById("welcome-screen");

const heartButton = document.getElementById("heartButton");

const message1 = document.getElementById("message1");
const message2 = document.getElementById("message2");
const message3 = document.getElementById("message3");

const letterSection = document.getElementById("letter-section");
const restartButton = document.getElementById("restartButton");

const effects = document.getElementById("effects");

let opened = false;

/* =========================
   ENTRADA
========================= */

enterButton.addEventListener("click", () => {
  welcomeScreen.style.opacity = "0";

  setTimeout(() => {
    welcomeScreen.style.display = "none";
  }, 800);
});

/* =========================
   CORAZÓN
========================= */

heartButton.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  heartExplosion();
  startPetals();

  typeWriter(message1, "Sos el amor de mi vida ❤️", 60, () => {
    typeWriter(message2, "Gracias por cada momento juntos 💖", 60, () => {
      typeWriter(message3, "Y te volvería a elegir una y mil veces 💫", 60, () => {
        setTimeout(showLetter, 900);
      });
    });
  });
});

/* =========================
   TYPEWRITER
========================= */

function typeWriter(element, text, speed, callback) {
  element.style.opacity = "1";
  element.textContent = "";

  let i = 0;

  function write() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(write, speed);
    } else {
      if (callback) callback();
    }
  }

  write();
}

/* =========================
   EXPLOSIÓN DE CORAZONES
========================= */

function heartExplosion() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "absolute";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 200;

    heart.animate([
      { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
      {
        transform: `translate(${Math.cos(angle) * distance}px,
                               ${Math.sin(angle) * distance}px) scale(0)`,
        opacity: 0
      }
    ], {
      duration: 1500,
      easing: "ease-out"
    });

    effects.appendChild(heart);

    setTimeout(() => heart.remove(), 1500);
  }
}

/* =========================
   PÉTALOS
========================= */

function startPetals() {
  for (let i = 0; i < 15; i++) {
    createPetal();
  }
}

function createPetal() {
  const petal = document.createElement("div");
  petal.innerHTML = "🌸";
  petal.style.position = "absolute";
  petal.style.left = Math.random() * window.innerWidth + "px";
  petal.style.top = "-20px";
  petal.style.fontSize = "18px";
  petal.style.pointerEvents = "none";

  const duration = 4000 + Math.random() * 3000;

  petal.animate([
    { transform: "translateY(0px)", opacity: 1 },
    { transform: `translateY(${window.innerHeight}px)`, opacity: 0 }
  ], {
    duration,
    easing: "linear"
  });

  effects.appendChild(petal);

  setTimeout(() => petal.remove(), duration);
}

/* =========================
   CARTA
========================= */

function showLetter() {
  letterSection.style.display = "flex";
  restartButton.style.display = "inline-block";
}

/* =========================
   REINICIO
========================= */

restartButton.addEventListener("click", () => {
  resetExperience();
});

function resetExperience() {

  opened = false;

  message1.textContent = "";
  message2.textContent = "";
  message3.textContent = "";

  message1.style.opacity = "0";
  message2.style.opacity = "0";
  message3.style.opacity = "0";

  letterSection.style.display = "none";
  restartButton.style.display = "none";

  document.querySelectorAll("#effects div").forEach(el => el.remove());

  welcomeScreen.style.display = "flex";
  welcomeScreen.style.opacity = "1";

}

});