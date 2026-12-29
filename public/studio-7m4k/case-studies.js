const stories = [
  {
    id: "forecast",
    topic: "Revenue forecasting",
    title: "Seeing sales trends before placing the next order",
    context:
      "An online retailer needed to order stock and plan ad spending before it knew how each category would sell. FlowSense Solutions built 30-, 60- and 90-day forecasts that update daily against actual sales.",
    result:
      "The team could adjust orders and ad spending as soon as a category drifted from forecast.",
    film: "flowsense-forecast-v1.mp4",
    duration: "1:39",
    page: "forecast",
  },
  {
    id: "inventory",
    topic: "Inventory tracking",
    title: "One view of stock from plant to store",
    context:
      "Finding an item meant checking several systems and combining the results in a spreadsheet. FlowSense Solutions connected factory, warehouse, shipping and store records in one inventory view.",
    result:
      "The team could locate stock it already owned and move it before buying or making more.",
    film: "flowsense-inventory-v7.mp4",
    poster: "/assets/inventory-cover-1280.jpg",
    duration: "1:21",
    page: "inventory",
  },
  {
    id: "education",
    topic: "Education",
    title: "A personal follow-up after every class",
    context:
      "Staff used to sort student lists by hand after each class. FlowSense Solutions connected registration, attendance and customer records to automate the next email.",
    result:
      "Students received reminders, follow-ups and class suggestions based on their own attendance.",
    film: "flowsense-education-v4.mp4",
    duration: "1:39",
    page: "attendance",
  },
];

function CaseFilm({ story }) {
  const player = React.useRef(null);
  const [started, setStarted] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const page =
    story.href || "/studio-7m4k/case-studies/" + story.page;
  function play() {
    setStarted(true);
    player.current.play().catch((error) => {
      if (error.name !== "AbortError") setFailed(true);
    });
  }
  return jsx.jsxs("div", {
    className: "case-film",
    children: [
      jsx.jsx("video", {
        ref: player,
        controls: started,
        playsInline: true,
        preload: "none",
        poster: story.poster || "assets/" + story.id + ".jpg",
        src: story.src || "https://www.flowsensesolutions.com/assets/" + story.film,
        children: story.captions && jsx.jsx("track", {
          kind: "captions",
          src: story.captions,
          srcLang: "en",
          label: "English",
        }),
        "aria-label": story.topic + " case study",
        onEnded: () => setStarted(false),
        onError: () => setFailed(true),
      }),
      failed
        ? jsx.jsx("a", {
            className: "film-launch",
            href: page,
            children: "Watch on FlowSense ↗",
          })
        : !started &&
          jsx.jsxs("button", {
            type: "button",
            className: "film-launch",
            onClick: play,
            "aria-label": "Play " + story.topic + " film, " + story.duration,
            children: [
              jsx.jsx("span", { className: "play-icon", "aria-hidden": true }),
              "Play film",
              jsx.jsx("span", {
                className: "film-duration",
                children: story.duration,
              }),
            ],
          }),
    ],
  });
}

function CaseStudies() {
  const host = React.useRef(null);
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const group = host.current;
    const root = group.closest(".homepage");
    const panels = [...group.querySelectorAll("article")];
    const videos = panels.map((panel) => panel.querySelector("video"));
    let frame = 0;
    function update() {
      frame = 0;
      const tops = panels.map((panel) => panel.getBoundingClientRect().top);
      let progress = 0;
      for (let i = 1; i < tops.length; i++) {
        const span = tops[i] - tops[i - 1];
        progress += Math.min(1, Math.max(0, -tops[i - 1] / span));
      }
      group.style.setProperty(
        "--progress",
        (progress / (panels.length - 1)) * 100 + "%",
      );
      setActive(Math.round(progress));
      videos.forEach((video) => {
        if (video.paused) return;
        const rect = video.getBoundingClientRect();
        if (
          rect.bottom < rect.height * 0.25 ||
          rect.top > root.clientHeight - rect.height * 0.25
        )
          video.pause();
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    panels.forEach((panel) => observer.observe(panel));
    root.addEventListener("scroll", schedule, { passive: true });
    update();
    return () => {
      root.removeEventListener("scroll", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return jsx.jsxs("div", {
    ref: host,
    className: "cases",
    role: "region",
    "aria-label": "Case studies",
    children: [
      jsx.jsx("nav", {
        className: "case-rail",
        "aria-label": "Choose a case study",
        children: jsx.jsx("div", {
          className: "case-track",
          children: stories.map((story, index) =>
            jsx.jsx(
              "button",
              {
                type: "button",
                title: story.topic,
                "aria-label": story.topic,
                "aria-current": active === index ? "step" : undefined,
                onClick: () =>
                  document
                    .getElementById("case-" + story.id)
                    .scrollIntoView({ block: "start" }),
              },
              story.id,
            ),
          ),
        }),
      }),
      jsx.jsx("div", {
        className: "case-pages",
        children: stories.map((story, index) =>
          jsx.jsxs(
            "article",
            {
              className: "case-page",
              id: "case-" + story.id,
              "aria-labelledby": "title-" + story.id,
              "data-current": active === index,
              children: [
                jsx.jsxs("div", {
                  className: "case-copy",
                  children: [
                    jsx.jsxs("p", {
                      className: "case-index",
                      children: [
                        "Case studies ",
                        jsx.jsx("span", {
                          children: "0" + (index + 1) + " / 0" + stories.length,
                        }),
                      ],
                    }),
                    jsx.jsx("h2", {
                      id: "title-" + story.id,
                      children: story.title,
                    }),
                    jsx.jsx("p", { children: story.context }),
                    jsx.jsx("p", {
                      className: "case-result",
                      children: story.result,
                    }),
                    jsx.jsx("a", {
                      href:
                        story.href || "/studio-7m4k/case-studies/" + story.page,
                      children: "Read the full case study ↗",
                    }),
                  ],
                }),
                jsx.jsx(CaseFilm, { story }),
              ],
            },
            story.id,
          ),
        ),
      }),
    ],
  });
}
