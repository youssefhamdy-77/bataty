/* =========================================================
   For My Love — Fatma 💕
   ========================================================= */

const PASSWORD = "i love you";

/* ---------- Screen transitions ---------- */
const screens = {
  intro:  document.getElementById("screen-intro"),
  login:  document.getElementById("screen-login"),
  name:   document.getElementById("screen-name"),
  letter: document.getElementById("screen-letter"),
};

function showScreen(key) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  // small delay to let opacity transition kick in
  setTimeout(() => screens[key].classList.add("active"), 50);
}

/* ---------- Floating background hearts ---------- */
const bgHearts = document.getElementById("bgHearts");
const HEART_GLYPHS = ["♥", "❤", "💕", "💖", "💘", "🌸"];

function spawnHeart() {
  const h = document.createElement("span");
  h.textContent = HEART_GLYPHS[Math.floor(Math.random() * HEART_GLYPHS.length)];
  h.style.left = Math.random() * 100 + "vw";
  const size = 14 + Math.random() * 26;
  h.style.fontSize = size + "px";
  const duration = 6 + Math.random() * 8;
  h.style.animationDuration = duration + "s";
  h.style.opacity = 0.4 + Math.random() * 0.5;
  bgHearts.appendChild(h);
  setTimeout(() => h.remove(), duration * 1000);
}
setInterval(spawnHeart, 350);
for (let i = 0; i < 14; i++) setTimeout(spawnHeart, i * 120);

/* ---------- Heart burst on transitions ---------- */
const burst = document.getElementById("burst");
function heartBurst(x = innerWidth / 2, y = innerHeight / 2, count = 26) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.textContent = HEART_GLYPHS[Math.floor(Math.random() * HEART_GLYPHS.length)];
    s.style.left = x + "px";
    s.style.top = y + "px";
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 220;
    s.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    s.style.setProperty("--ty", Math.sin(angle) * dist + "px");
    burst.appendChild(s);
    setTimeout(() => s.remove(), 1500);
  }
}

/* ---------- Intro → Login ---------- */
document.getElementById("goLoginBtn").addEventListener("click", (e) => {
  const rect = e.target.getBoundingClientRect();
  heartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  showScreen("login");
});

/* ---------- Login ---------- */
const loginForm   = document.getElementById("loginForm");
const passInput   = document.getElementById("passwordInput");
const loginError  = document.getElementById("loginError");
const toggleEye   = document.getElementById("toggleEye");

toggleEye.addEventListener("click", () => {
  passInput.type = passInput.type === "password" ? "text" : "password";
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = passInput.value.trim().toLowerCase();
  if (value === PASSWORD) {
    loginError.textContent = "";
    const rect = loginForm.getBoundingClientRect();
    heartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);
    showScreen("name");
  } else {
    loginError.textContent = "Not quite, my love — try again 💔";
    loginForm.classList.add("shake");
    setTimeout(() => loginForm.classList.remove("shake"), 400);
  }
});

/* ---------- Name → Letter ---------- */
document.getElementById("goLetterBtn").addEventListener("click", (e) => {
  const rect = e.target.getBoundingClientRect();
  heartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 36);
  showScreen("letter");
});

/* ---------- Envelope open ---------- */
const envelope    = document.getElementById("envelope");
const restartBtn  = document.getElementById("restartBtn");

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("opened")) return;
  envelope.classList.add("opened");
  screens.letter.classList.add("envelope-open");
  const rect = envelope.getBoundingClientRect();
  heartBurst(rect.left + rect.width / 2, rect.top, 50);
  // Continuous gentle bursts to celebrate
  let n = 0;
  const interval = setInterval(() => {
    heartBurst(
      Math.random() * innerWidth,
      Math.random() * innerHeight,
      8
    );
    if (++n >= 6) clearInterval(interval);
  }, 700);
  setTimeout(() => restartBtn.classList.remove("hidden"), 1400);
});

restartBtn.addEventListener("click", () => {
  envelope.classList.remove("opened");
  screens.letter.classList.remove("envelope-open");
  restartBtn.classList.add("hidden");
  passInput.value = "";
  loginError.textContent = "";
  showScreen("intro");
});
