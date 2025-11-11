// --- Testo introduttivo modificabile ---
const introText = "Cia Viola, Tanti auguri di buon compleanno, questo è un piccolo pensiero per una persona speciale, uyn piccolo spazio dove poter ricordare le nostre avventure.";

// --- Foto e didascalie modificabili ---
const photos = [
  { src: "img/1.jpg", caption: "Il nostro prima viaggio❤️" },
  { src: "img/2.jpg", caption: "Con le nostre migliori amiche✨" },
  { src: "img/3.jpg", caption: "🍂" }
];

// --- Effetto macchina da scrivere ---
const textElement = document.getElementById("typed-text");
let i = 0;
function typeWriter() {
  if (i < introText.length) {
    textElement.textContent += introText.charAt(i);
    i++;
    setTimeout(typeWriter, 50);
  } else {
    document.getElementById("heart-btn").classList.remove("hidden");
  }
}
typeWriter();

// --- Passaggio al carosello ---
const heartBtn = document.getElementById("heart-btn");
heartBtn.addEventListener("click", () => {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("carousel-page").classList.remove("hidden");
  showImage();
});

let currentIndex = 0;
const imgEl = document.getElementById("carousel-image");
const captionEl = document.getElementById("caption");

function showImage() {
  const { src, caption } = photos[currentIndex];
  imgEl.src = src;
  captionEl.textContent = caption;
}

// --- Navigazione ---
document.getElementById("next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % photos.length;
  showImage();
});

document.getElementById("prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  showImage();
});

// --- Swipe su mobile ---
let startX = 0;
imgEl.addEventListener("touchstart", e => startX = e.touches[0].clientX);
imgEl.addEventListener("touchend", e => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) {
    currentIndex = (currentIndex + 1) % photos.length;
  } else if (endX - startX > 50) {
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  }
  showImage();
});

// --- Doppio tocco: cuori a cascata ---
let lastTap = 0;
document.addEventListener("touchend", e => {
  const currentTime = new Date().getTime();
  if (currentTime - lastTap < 300) {
    spawnHearts();
  }
  lastTap = currentTime;
});

function spawnHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.textContent = "❤️";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}

