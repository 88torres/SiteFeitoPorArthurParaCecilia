const slides = document.querySelectorAll(".slide");
const nextButtons = document.querySelectorAll("[data-next]");
const prevButtons = document.querySelectorAll("[data-prev]");
const restartBtn = document.getElementById("restartBtn");
const starsContainer = document.getElementById("stars");
const sparklesContainer = document.getElementById("sparkles");
const typingText = document.getElementById("typingText");

let currentSlideIndex = 0;
let typingStarted = false;
let typingInterval = null;

const slideIds = ["slide1", "slide2", "slide3", "slide4", "slide5", "slide6"];

const message = `Cecilia...

Eu queria te dizer que você se tornou alguém muito importante para mim.

Sua presença faz diferença nos meus dias.
Seu jeito, seu carinho e tudo em você conseguem deixar minha vida mais leve,
mais bonita e mais especial.

Estar com você é uma daquelas coisas que o coração sente de verdade.

E eu só espero continuar vivendo momentos lindos ao seu lado,
porque você é, sem dúvida, uma das pessoas mais especiais para mim.`;

function showSlideByIndex(newIndex) {
  if (newIndex < 0 || newIndex >= slides.length || newIndex === currentSlideIndex) return;

  const current = slides[currentSlideIndex];
  const next = slides[newIndex];

  current.classList.remove("active");
  current.classList.add("leaving");

  setTimeout(() => {
    current.classList.remove("leaving");
    next.classList.add("active");
    currentSlideIndex = newIndex;

    if (slideIds[newIndex] === "slide3") {
      clearInterval(typingInterval);
      typingText.textContent = "";
      startTyping();
      typingStarted = true;
    }
  }, 500);
}

nextButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-next");
    const targetIndex = slideIds.indexOf(targetId);
    showSlideByIndex(targetIndex);
  });
});

prevButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-prev");
    const targetIndex = slideIds.indexOf(targetId);
    showSlideByIndex(targetIndex);
  });
});

restartBtn.addEventListener("click", () => {
  clearInterval(typingInterval);
  typingStarted = false;
  typingText.textContent = "";

  slides.forEach((slide, index) => {
    slide.classList.remove("active", "leaving");
    if (index === 0) {
      slide.classList.add("active");
    }
  });

  currentSlideIndex = 0;
});

function startTyping() {
  typingText.textContent = "";
  let i = 0;

  typingInterval = setInterval(() => {
    typingText.textContent += message.charAt(i);
    i++;

    if (i >= message.length) {
      clearInterval(typingInterval);
    }
  }, 28);
}

function createStars() {
  for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");
    star.classList.add("star");

    const size = Math.random() * 2.5 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    star.style.animationDelay = `${Math.random() * 2}s`;

    starsContainer.appendChild(star);
  }
}

function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");

  const symbols = ["✦", "✧", "•", "♥"];
  sparkle.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
  sparkle.style.left = `${Math.random() * 100}vw`;
  sparkle.style.fontSize = `${Math.random() * 16 + 10}px`;
  sparkle.style.animationDuration = `${Math.random() * 5 + 6}s`;
  sparkle.style.opacity = `${Math.random() * 0.4 + 0.15}`;

  sparklesContainer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 11000);
}

createStars();
setInterval(createSparkle, 320);

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" && currentSlideIndex < slides.length - 1) {
    showSlideByIndex(currentSlideIndex + 1);
  }

  if (e.key === "ArrowLeft" && currentSlideIndex > 0) {
    showSlideByIndex(currentSlideIndex - 1);
  }
});