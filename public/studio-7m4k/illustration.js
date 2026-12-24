// Layered, screen-printed landscape for the forecasting story.
function drawForecast(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = 1200;
  const height = 760;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, width, height);

  function noise(i) {
    const value = Math.sin(i * 173.5) * 43251.74;
    return value - Math.floor(value);
  }
  function ridge(points, color, tone, seed) {
    const outline = new Path2D();
    outline.moveTo(0, height);
    for (let x = 0; x <= width; x++) {
      let i = 1;
      while (points[i][0] < x) i++;
      const [start, bottom] = points[i - 1];
      const [end, top] = points[i];
      const fraction = (x - start) / (end - start);
      let y = bottom + (top - bottom) * fraction;
      for (const step of [2, 5, 13, 31]) {
        const n = Math.floor(x / step) + seed;
        y +=
          (noise(n) - 0.5 + ((noise(n + 1) - noise(n)) * (x % step)) / step) *
          step *
          0.78;
      }
      outline.lineTo(x, y);
    }
    outline.lineTo(width, height);
    outline.closePath();
    ctx.fillStyle = color;
    ctx.fill(outline);
    ctx.save();
    ctx.clip(outline);
    ctx.fillStyle = tone;
    ctx.beginPath();
    for (let y = 0; y < height; y += 4) {
      for (let x = y % 8 ? 0 : 2; x < width; x += 4) {
        const radius =
          0.28 +
          noise(x + y * 11) * 0.65 +
          0.95 * (0.5 + 0.5 * Math.sin(x / 88 + y / 53 + seed));
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      }
    }
    ctx.fill();
    ctx.restore();
  }
  ridge(
    [
      [0, 850],
      [480, 608],
      [680, 469],
      [804, 362],
      [835, 373],
      [962, 227],
      [990, 245],
      [1090, 138],
      [1115, 156],
      [1200, 89],
    ],
    "#dce5ff",
    "#8facf7",
    54,
  );
  ridge(
    [
      [0, 860],
      [358, 697],
      [618, 495],
      [659, 512],
      [796, 408],
      [884, 431],
      [1040, 287],
      [1070, 298],
      [1200, 205],
    ],
    "#98b7ff",
    "#4777e9",
    92,
  );
  ridge(
    [
      [0, 847],
      [295, 725],
      [496, 671],
      [630, 596],
      [711, 554],
      [807, 543],
      [881, 482],
      [981, 443],
      [1050, 366],
      [1121, 341],
      [1200, 257],
    ],
    "#3868e1",
    "#1949b3",
    4,
  );
  ridge(
    [
      [0, 814],
      [310, 763],
      [507, 735],
      [667, 652],
      [730, 644],
      [817, 606],
      [908, 569],
      [998, 502],
      [1094, 472],
      [1200, 409],
    ],
    "#163793",
    "#0c215d",
    640,
  );
  ridge(
    [
      [0, 873],
      [545, 789],
      [726, 717],
      [844, 686],
      [946, 633],
      [995, 647],
      [1093, 586],
      [1200, 559],
    ],
    "#0d1945",
    "#26449b",
    13,
  );
}
