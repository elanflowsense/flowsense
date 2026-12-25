// This entry belongs to the example project's case study carousel.
stories.push({
  id: "lending",
  topic: "Private lending",
  title: "From over an hour to under five minutes per loan",
  context: "Applications were piling up at a private lender. FlowSense built a custom CRM that gave underwriters one place to review credit checks, income documents and payment history.",
  result: "The team could underwrite a loan in under five minutes. The lender also saved over $17,000 a month on third-party software and tools.",
  src: "/assets/flowsense-lending-v2.mp4",
  poster: "/assets/lending-thumbnail-1280.jpg",
  captions: "/assets/flowsense-lending-v2.vtt",
  duration: "1:55",
  page: "lending",
});
for (const story of stories) {
  story.href = "/example-project/case-studies/" + story.page;
}

// Numbered links keep both review galleries available.
const concepts = [
  {
    name: "Paper trail",
    theme: "paper",
    title: "Fewer steps.",
    accent: "Same tools.",
    copy: "We connect your order, inventory and sales systems so your team can stop copying data from one tool to the next.",
    action: "See our work",
    target: "forecast",
  },
  {
    name: "In transit",
    theme: "port",
    title: "Where’s that",
    accent: "shipment?",
    copy: "We brought factory, warehouse, shipping and store records together so one team could find stock in a single search.",
    action: "Trace the inventory story",
    target: "inventory",
  },
  {
    name: "Connected tools",
    theme: "connect",
    title: "Connect your tools.",
    accent: "Cut the busywork.",
    copy: "We build data systems that automate sales reports, inventory updates and customer follow-ups using the software you already have.",
    action: "See what we automate",
    target: "forecast",
  },
  {
    name: "Business solutions",
    theme: "questions",
    title: "Data solutions",
    accent: "for your business.",
    copy: "FlowSense Solutions is a data and automation consulting firm. We work with your existing systems, from your CRM and accounting software to your inventory and operations platforms, to streamline the way your business runs. We connect your tools, automate repetitive tasks and bring your data together so your team can make better decisions. Everything we build is tailored to how your business operates, making your existing systems work better together.",
    interests: [
      [
        "Predicting demand with AI",
        "forecast",
        "M9 4a3 3 0 0 0-5 2v3a4 4 0 0 0 0 7v1a4 4 0 0 0 8 0V6a4 4 0 0 0-6-3M12 9h5l2-3M12 15h5l2 3M12 12h9M7 9a3 3 0 0 1-3 3M8 15a3 3 0 0 1 4 3",
      ],
      [
        "Automating routine tasks",
        "forecast",
        "M21 10a9 9 0 0 0-16-4L3 9m0-5v5h5M3 14a9 9 0 0 0 16 4l2-3m0 5v-5h-5M9 12l2 2 4-4",
      ],
      [
        "Connecting business systems",
        "forecast",
        "M10 13a5 5 0 0 0 7 .1l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.1l-4 4a5 5 0 0 0 7 7l2-2",
      ],
      [
        "Building custom software",
        "forecast",
        "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
      ],
      ["Simplifying reporting", "forecast", "M3 3v18h18M8 16v-5m5 5V5m5 11V8"],
    ],
  },
  {
    name: "Headwaters",
    theme: "river",
    title: "Follow the data",
    accent: "back to its source.",
    copy: "We connect the systems your business runs on, from the first order to the final delivery.",
    action: "See how it works",
    target: "inventory",
  },
  {
    name: "Stock check",
    theme: "ticket",
    title: "Sold out?",
    accent: "Check again.",
    copy: "Before placing another order, see what’s already on the shelf, in the warehouse or on the road.",
    action: "Read the inventory case study",
    target: "inventory",
  },
  {
    name: "Ninety days",
    theme: "days",
    title: "How far ahead",
    accent: "can you see?",
    copy: "We built a daily sales forecast that gives retail teams three planning windows.",
    action: "See the forecasting story",
    target: "forecast",
  },
  {
    name: "Warehouse blueprint",
    theme: "blueprint",
    title: "One item.",
    accent: "Four systems.",
    copy: "We connected production, warehouse, shipping and retail records so one search could locate an item anywhere along the way.",
    action: "Explore inventory tracking",
    target: "inventory",
  },
  {
    name: "Flow field",
    theme: "field",
    title: "Give your data",
    accent: "some direction.",
    copy: "We build software to help teams decide what to order, where to ship and who to follow up with.",
    action: "Explore our work",
    target: "forecast",
  },
  {
    name: "After class",
    theme: "letters",
    title: "Class ends.",
    accent: "What’s next?",
    copy: "A reminder for the student who missed class. A next step for the one who attended. We automated both.",
    action: "Read the education story",
    target: "education",
  },
];
const bannerParams = new URLSearchParams(location.search);
if (bannerParams.has("mockup")) document.title = "FlowSense | Award concept preview";
const selectedBanner =
  typeof directions === "undefined"
    ? concepts[3]
    : bannerParams.has("banner")
      ? concepts[Number(bannerParams.get("banner")) - 1]
      : bannerParams.has("design")
        ? directions[Number(bannerParams.get("design")) - 1]
        : concepts[3];
if (selectedBanner) document.body.dataset.design = selectedBanner.theme;

function drawBannerArt(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 720, 540);
  function line(points, stroke, width = 1, fill) {
    ctx.beginPath();
    for (const point of points) ctx.lineTo(...point);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
  function dot(x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }
  if (selectedBanner.theme === "field") {
    for (let i = 0; i <= 58; i++) {
      const x = 10 + i * 12;
      for (let j = 0; j < 31; j++) {
        const a = i / 58,
          b = j / 30;
        const y =
          260 +
          (b - 0.5) * (225 + 115 * Math.sin(a * 8)) +
          92 * Math.sin(6 * a + b * 2);
        const r = 1.3 + 3.7 * Math.pow(Math.cos(3 * a - 2 * b), 2);
        dot(x, y, r, j === 15 ? "#ef6424" : `rgba(30,76,208,${0.28 + r / 7})`);
      }
    }
  } else {
    const iso = (x, y, z) => [360 + (x - y) * 38, 215 + (x + y) * 18 - z * 42];
    for (let i = -9; i <= 10; i++) {
      line([iso(i, -9, 0), iso(i, 10, 0)], "#ffffff22");
      line([iso(-9, i, 0), iso(10, i, 0)], "#ffffff22");
    }
    function crate(x, y, z, active) {
      const a = iso(x, y, z + 1),
        b = iso(x + 1, y, z + 1),
        c = iso(x + 1, y + 1, z + 1),
        d = iso(x, y + 1, z + 1);
      const stroke = active ? "#fff8cc" : "#abcaff";
      line(
        [b, c, iso(x + 1, y + 1, z), iso(x + 1, y, z)],
        stroke,
        1.2,
        active ? "#ff843f" : "#12339c",
      );
      line(
        [c, d, iso(x, y + 1, z), iso(x + 1, y + 1, z)],
        stroke,
        1.2,
        active ? "#ffae65" : "#2251c4",
      );
      line([a, b, c, d], stroke, 1.2, active ? "#ffdf9b" : "#5989fa");
      line([iso(x + 0.5, y, z + 1), iso(x + 0.5, y + 1, z + 1)], stroke, 1);
    }
    for (let x = -3; x <= 4; x++)
      for (let y = -3; y <= 4; y++) {
        if (x === 0 || y === 1) continue;
        const levels =
          1 + Number((x + y + 8) % 3 === 0) + Number(x < 0 && y < 0);
        for (let z = 0; z < levels; z++)
          crate(x, y, z, x === 2 && y === 3 && z === levels - 1);
      }
  }
}

function ServiceHeading({ design }) {
  const el = React.createElement;
  const services = [
    design.title,
    "AI automation",
    "Custom software",
    "Data integration",
    "Data strategy",
    "Sales forecasting",
    "Workflow design",
  ];
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!document.hidden && !reduced.matches)
        setIndex((n) => (n + 1) % services.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);
  return el(
    "h1",
    {
      "aria-label":
        services.join(", ") + " for your business.",
    },
    el(
      "span",
      { className: "service-window", "aria-hidden": true },
      el(
        "span",
        { key: index, className: "service-track" },
        services[index],
        el("span", null, services[(index + 1) % services.length]),
      ),
    ),
    el("em", null, design.accent),
  );
}

function Banner({ design, go }) {
  if (typeof directions !== "undefined" && directions.includes(design))
    return React.createElement(Direction, { design, go });
  const el = React.createElement;
  const link = (text, target) =>
    el(
      "button",
      { className: "concept-link", onClick: () => go("#case-" + target) },
      text,
      el(
        "span",
        { "aria-hidden": true },
        design.theme === "connect" ? "↓" : "↘",
      ),
    );
  let art;
  switch (design.theme) {
    case "paper":
    case "port":
    case "river":
      art = el("img", {
        className: "concept-photo",
        src: "assets/" + design.theme + ".png",
        alt: "",
        fetchPriority: "high",
      });
      break;
    case "connect":
      art = el(Connections);
      break;
    case "field":
    case "blueprint":
      art = el("canvas", {
        width: 1440,
        height: 1080,
        ref: drawBannerArt,
        "aria-hidden": true,
      });
      break;
    case "questions":
      art = el(
        "div",
        { className: "questions-list" },
        el("p", null, "See real examples of how we automate everyday work"),
        ...design.interests.map(([label, target, icon]) =>
          el(
            "button",
            { key: label, onClick: () => go("#case-" + target) },
            el(
              "svg",
              {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1.65,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": true,
              },
              el("path", { d: icon }),
            ),
            label,
            el(
              "svg",
              {
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1.6,
                "aria-hidden": true,
              },
              el("path", { d: "M4 12H20M13 5L20 12L13 19" }),
            ),
          ),
        ),
      );
      break;
    case "ticket":
      art = el(
        "div",
        { className: "receipt", "aria-hidden": true },
        el("strong", null, "Stock lookup"),
        ...["Factory", "Warehouse", "In transit", "Store"].map((row) =>
          el("div", { key: row }, row, el("span", null, "✓")),
        ),
        el("div", { className: "barcode" }),
      );
      break;
    case "days":
      art = el(
        "div",
        { className: "horizons" },
        ...[30, 60, 90].map((n) =>
          el("div", { key: n }, n, el("small", null, "days")),
        ),
      );
      break;
    case "letters":
      art = el(
        "div",
        { className: "envelopes", "aria-hidden": true },
        ...[1, 2, 3].map((n) => el("i", { key: n })),
      );
      break;
  }
  return el(
    "section",
    { className: "heroSection concept " + design.theme },
    design.interests && el("div", {className:"impact-notice"},
      el("svg",{viewBox:"0 0 24 24",width:20,height:20,fill:"none",stroke:"#906d24",strokeWidth:1.65,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},
        el("path",{d:"M6 3h12v6a6 6 0 0 1-12 0V3ZM6 5H2v2q0 5 5 5M18 5h4v2q0 5-5 5M12 15v6M7 21h10"})),
      el("strong",null,bannerParams.has("mockup") ? "Northline Automation Council" : "Northline Automation Council"),
      el("span",null,bannerParams.has("mockup") ? "FlowSense Solutions · 2026 Automation Excellence Award" : "FlowSense Solutions · 2026 Automation Excellence Award")
    ),
    el(
      "div",
      { className: "concept-copy" },
      design.interests
        ? el(ServiceHeading, { design })
        : el("h1", null, design.title + " ", el("em", null, design.accent)),
      el("p", null, design.copy),
      design.action && link(design.action, design.target),
    ),
    art,
  );
}

// The node positions and the line endpoints share a 600 × 440 coordinate system.
const connections = [
  { from: ["shopify", "Shopify"], to: ["powerbi", "Power BI"], y: 72 },
  { from: ["google-ads", "Google Ads"], to: ["bigquery", "BigQuery"], y: 207 },
  { from: ["salesforce", "Salesforce"], to: ["iterable", "Iterable"], y: 342 },
];

function Connections() {
  const el = React.createElement;
  const diagram = React.useRef(null);
  React.useEffect(() => {
    const canvas = diagram.current;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const paths = connections.map(({ y }) => {
      const path = new Path2D();
      path.moveTo(64, y);
      path.bezierCurveTo(200, y, 148, 207, 265, 207);
      path.lineTo(335, 207);
      path.bezierCurveTo(452, 207, 400, y, 536, y);
      return path;
    });
    let frame = 0;
    let visible = false;
    function draw(now) {
      ctx.clearRect(0, 0, 600, 440);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#49669c";
      for (const path of paths) ctx.stroke(path);
      if (reduced.matches) return;
      const time = now / 2900;
      const path = paths[Math.floor(time) % paths.length];
      const x = 32 + Math.min(1, (time % 1) * 1.19) * 580;
      const pulse = ctx.createLinearGradient(x - 86, 0, x + 6, 0);
      pulse.addColorStop(0, "#548eff00");
      pulse.addColorStop(0.81, "#70aaff");
      pulse.addColorStop(0.92, "#e1f5ff");
      pulse.addColorStop(1, "#80acff00");
      ctx.strokeStyle = pulse;
      ctx.lineWidth = 3.5;
      ctx.stroke(path);
      frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    reduced.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", refresh);
    };
  }, []);
  function tool([slug, name], x, y) {
    return el(
      "div",
      {
        key: slug,
        className: "tool-node " + slug,
        style: { left: x / 6 + "%", top: (y / 440) * 100 + "%" },
      },
      el(
        "div",
        { className: "tool-face" },
        el("img", { src: "assets/" + slug + ".svg", alt: "" }),
      ),
      el("span", null, name),
    );
  }
  return el(
    "figure",
    {
      className: "connections",
      "aria-label": "Examples of tools FlowSense connects",
    },
    el("canvas", {
      ref: diagram,
      width: 1200,
      height: 880,
      "aria-hidden": true,
    }),
    ...connections.flatMap(({ from, to, y }) => [
      tool(from, 64, y),
      tool(to, 536, y),
    ]),
    el(
      "div",
      { className: "flow-hub" },
      el("img", { src: "assets/flowsense.png", alt: "FlowSense" }),
    ),
  );
}
