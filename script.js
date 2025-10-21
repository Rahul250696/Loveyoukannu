const revealBtn = document.getElementById("revealBtn");
const messageBox = document.getElementById("messageBox");
const bgMusic = document.getElementById("bgMusic");

revealBtn.addEventListener("click", () => {
  messageBox.classList.toggle("hidden");
  bgMusic.play();
  createHearts();
});

// Floating hearts animation
function createHearts() {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let hearts = [];

  function Heart() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 100;
    this.size = Math.random() * 20 + 10;
    this.speed = Math.random() * 2 + 1;
    this.alpha = 1;
    this.color = `rgba(255,105,180,${this.alpha})`;
  }

  for (let i = 0; i < 60; i++) hearts.push(new Heart());

  function drawHeart(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
    ctx.bezierCurveTo(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach((h, i) => {
      ctx.fillStyle = h.color;
      drawHeart(h.x, h.y, h.size);
      h.y -= h.speed;
      h.alpha -= 0.003;
      h.color = `rgba(255,105,180,${h.alpha})`;
      if (h.alpha <= 0) hearts[i] = new Heart();
    });
    requestAnimationFrame(animate);
  }

  animate();
}
