/* =========================
   🔔 NOTIFICATIONS
========================= */

// Request permission on first load
if ("Notification" in window && Notification.permission !== "granted") {
  Notification.requestPermission();
}

// Send notification
function sendNotification(text) {
  if (Notification.permission === "granted") {
    new Notification("Hydration Reminder 💧", {
      body: text,
      icon: "https://cdn-icons-png.flaticon.com/512/992/992700.png"
    });
  }
}

/* =========================
   💖 APP CONFIG
========================= */

const goal = 8;
const herName = "Madam Ji";

document.getElementById("name").innerText = herName;

const cuteMessages = [
  "Wow! My love drank water 💖",
  "Good job, my sweetheart 💕",
  "Your smile will shine even brighter now ✨",
  "My healthy queen 👑",
  "You look even more beautiful after drinking water 😘",
  "Good girl! Keep taking care of yourself ❤️",
  "Your health means everything to me 💞",
  "One more glass = one more kiss 😍"
];

let count = 0;
let streak = 0;
let lastDate = "";

/* =========================
   🚀 INIT
========================= */

init();

function init() {
  const today = new Date().toDateString();

  count = parseInt(localStorage.getItem("count")) || 0;
  streak = parseInt(localStorage.getItem("streak")) || 0;
  lastDate = localStorage.getItem("lastDate");

  // Reset count if new day
  if (lastDate !== today) {
    count = 0;
    localStorage.setItem("count", 0);
    localStorage.setItem("lastDate", today);
  }

  updateUI();

  if (count >= goal) {
    celebrateGoal();
  }
}

/* =========================
   💧 DRINK WATER
========================= */

function drinkWater() {
  if (count >= goal) return;

  count++;
  localStorage.setItem("count", count);

  showHearts();
  showCuteMessage();
  cheerMascot();
  updateUI();

  if (count === goal) {
    updateStreak();
    celebrateGoal();
    sendNotification("🎉 Goal complete! I'm proud of you 💖");
  }
}

/* =========================
   📊 UI UPDATE
========================= */

function updateUI() {
  const percent = Math.min((count / goal) * 100, 100);

  document.getElementById("count").innerText =
    `${count} / ${goal} glasses`;

  document.getElementById("progressBar").style.width =
    percent + "%";

  document.getElementById("streak").innerText =
    `🔥 Streak: ${streak} days`;
}

/* =========================
   🎉 GOAL COMPLETE
========================= */

function celebrateGoal() {
  document.getElementById("message").innerText =
    "🎉 Goal complete! Proud of you 💖";

  const btn = document.getElementById("drinkBtn");
  btn.disabled = true;
  btn.innerText = "Goal Complete 💕";
}

/* =========================
   💖 HEART ANIMATION
========================= */

function showHearts() {
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}

/* =========================
   🌸 FULLSCREEN MESSAGE
========================= */

function showCuteMessage() {
  const msg = cuteMessages[Math.floor(Math.random() * cuteMessages.length)];
  document.getElementById("cuteText").innerText = msg;

  const popup = document.getElementById("fullscreenMsg");
  popup.classList.add("show");

  setTimeout(() => popup.classList.remove("show"), 2000);
}

/* =========================
   🐻 MASCOT MESSAGE
========================= */

function cheerMascot() {
  const messages = ["Yay! 💕", "Keep shining ✨", "Hydrated & happy 😊"];
  document.getElementById("message").innerText =
    messages[Math.floor(Math.random() * messages.length)];
}

/* =========================
   🔥 STREAK SYSTEM (FIXED)
========================= */

function updateStreak() {
  const today = new Date().toDateString();

  if (lastDate !== today) {
    streak++;
    localStorage.setItem("streak", streak);
    localStorage.setItem("lastDate", today);
    lastDate = today;
  }
}

/* =========================
   🌙 MIDNIGHT RESET
========================= */

setInterval(() => {
  const now = new Date();
  if (now.getHours() === 0 && now.getMinutes() === 0) {
    localStorage.setItem("count", 0);
    location.reload();
  }
}, 1000);

/* =========================
   🔔 HOURLY REMINDER
========================= */

setInterval(() => {
  sendNotification(`${herName}, drink water 💖`);
}, 3600000);

/* =========================
   🔄 RESET TRACKER
========================= */

function resetTracker() {
  localStorage.clear();
  count = 0;
  streak = 0;

  const btn = document.getElementById("drinkBtn");
  btn.disabled = false;
  btn.innerText = "I drank 💧";

  updateUI();
}
