(function () {
  var H = document.getElementById("hearts");
  var COUNTER = document.getElementById("loveCounter");
  var HEART_CHARS = ["♥", "♡", "❤", "💗", "💕", "💞"];
  var SPAWN_MS = 900;
  var MAX = 26;
  function spawnHeart() {
    if (H.children.length > MAX) H.removeChild(H.firstChild);
    var el = document.createElement("span");
    el.className = "heart";
    el.textContent = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)];
    el.style.left = Math.random() * 100 + "vw";
    var dur = 5 + Math.random() * 6;
    el.style.animationDuration = dur + "s";
    el.style.fontSize = (0.9 + Math.random() * 1.1) + "rem";
    el.style.animationDelay = (Math.random() * 4) + "s";
    H.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, dur * 1000 + 4500);
  }
  setInterval(spawnHeart, SPAWN_MS);
  for (var i = 0; i < 10; i++) spawnHeart();
  var chapters = Array.prototype.slice.call(document.querySelectorAll(".chapter"));
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.18 });
  chapters.forEach(function (c) { io.observe(c); });
  var base = 0, ticking = false;
  function step() {
    if (!ticking) {
      requestAnimationFrame(function () {
        base += 1;
        if (COUNTER) COUNTER.textContent = base.toLocaleString("ru-RU");
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener("scroll", step, { passive: true });
  step();
})();