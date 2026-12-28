// Draws a simple picture, so nothing is ever blank (no internet needed).
function art(sky, land) {
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="${sky}"/>
    <circle cx="580" cy="190" r="75" fill="#fff3c4"/>
    <path d="M0 420 Q200 260 420 420 T800 370 V600 H0Z" fill="${land}" opacity="0.7"/>
    <path d="M0 500 Q260 400 500 500 T800 480 V600 H0Z" fill="${land}"/>
  </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

// OPTIONAL real photos: put files with these names in an "images" folder.
const images = [
  { title: "Misty forest", category: "nature", file: "forest.jpg", src: art("#4f8f86", "#123b2f") },
  { title: "City dusk", category: "city", file: "dusk.jpg", src: art("#d9737a", "#1b1035") },
  { title: "Calm tide", category: "ocean", file: "tide.jpg", src: art("#6cc3d5", "#0b4466") },
  { title: "Golden hills", category: "nature", file: "hills.jpg", src: art("#f5a84b", "#7a4b1e") },
  { title: "Night streets", category: "city", file: "night.jpg", src: art("#3b2a66", "#0b1026") },
  { title: "Coral evening", category: "ocean", file: "coral.jpg", src: art("#e89ab0", "#1f5673") },
  { title: "Spring valley", category: "nature", file: "valley.jpg", src: art("#8cc8ee", "#3e7b3a") },
  { title: "Old town", category: "city", file: "town.jpg", src: art("#e7b47e", "#4a1f2d") },
  { title: "Deep blue", category: "ocean", file: "blue.jpg", src: art("#2a7fa8", "#021a36") },
];

const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");
const big = document.querySelector("#big");
const caption = document.querySelector("#caption");
let visible = images; // images in the current filter
let current = 0;      // position inside "visible"

// 1. Build the thumbnails
const cards = images.map((image, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.style.animationDelay = `${i * 70}ms`;
  card.innerHTML = `<img src="${image.src}" alt="${image.title}" loading="lazy"><span>${image.title}</span>`;
  card.addEventListener("click", () => {
    show(visible.indexOf(image));
    lightbox.showModal();
  });
  gallery.appendChild(card);

  // Use your photo only if the file really exists
  const test = new Image();
  test.onload = () => {
    image.src = test.src;
    card.querySelector("img").src = test.src;
  };
  test.src = `images/${image.file}`;
  return card;
});

// 2. Show one image in the lightbox. % makes it loop around.
function show(index) {
  current = (index + visible.length) % visible.length;
  const image = visible[current];
  big.src = image.src;
  big.classList.remove("change");
  void big.offsetWidth; // restarts the animation
  big.classList.add("change");
  big.alt = image.title;
  caption.textContent = `${image.title} (${current + 1} of ${visible.length})`;
}

// 3. Navigation
document.querySelector("#prev").addEventListener("click", () => show(current - 1));
document.querySelector("#next").addEventListener("click", () => show(current + 1));
document.querySelector("#close").addEventListener("click", () => lightbox.close());
document.addEventListener("keydown", (e) => {
  if (!lightbox.open) return;
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
}); // Esc closes a <dialog> automatically

// 4. Category filters
const filterButtons = document.querySelectorAll("#filters button");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", b === button);
    });
    images.forEach((image, i) => {
      cards[i].hidden = filter !== "all" && image.category !== filter;
    });
    visible = images.filter((image) => filter === "all" || image.category === filter);
  });
});
