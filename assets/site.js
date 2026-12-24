const languageLink = document.querySelector(".switch");
function syncSection() {
  languageLink.hash = location.hash;
}
syncSection();
window.addEventListener("hashchange", syncSection);

// A family of curves suggests vibrating strings on the home page.
const canvas = document.querySelector("canvas");
function drawStrings() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * scale;
  canvas.height = canvas.clientHeight * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(canvas.width / 560, canvas.height / 300);
  for (let index = 0; index <= 60; index++) {
    const t = index / 60;
    ctx.beginPath();
    ctx.moveTo(5, 173 + 32 * t);
    ctx.bezierCurveTo(115, 174 - 290 * t, 142, 364 - 190 * t, 260, 150);
    ctx.bezierCurveTo(390, -150 + t * 525, 410, 275 - 288 * t, 555, 120 - 46 * t);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(20, 80, 177, .67)";
    ctx.stroke();
  }
}
if (canvas) new ResizeObserver(drawStrings).observe(canvas);
