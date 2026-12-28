const {
  React: React,
  jsx: jsx,
  ReactDOM,
  Container: Container,
  Row: Row,
  Column: Column,
  Modal: Modal,
} = window.OnyxUI;
const Homepage = () => {
  const [scrolled, setScrolled] = React.useState(false),
    [darkHeader, setDarkHeader] = React.useState(false),
    [menuOpen, setMenuOpen] = React.useState(false),
    [activeQuestion, setActiveQuestion] = React.useState(null),
    [faqOpen, setFaqOpen] = React.useState(false);
  React.useEffect(() => {
    const escape = (e) => {
      if (e.key === "Escape") {
        setFaqOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, []);
  React.useEffect(() => {
    (document.body.classList.add("homepage-active"),
      document.documentElement.classList.add("homepage-active"));
    const H = document.getElementById("root");
    H && H.classList.add("homepage-active");
    const he = () => {
        const ue = document.querySelector(`.homepage`);
        if (!ue) return;
        setScrolled(ue.scrollTop > 50);
        const Ft = document.querySelector("#contact");
        if (Ft) {
          const Qt = Ft.getBoundingClientRect();
          setDarkHeader(Qt.top <= 80);
        }
      },
      ze = document.querySelector(`.homepage`);
    return (
      he(),
      ze && ze.addEventListener("scroll", he),
      window.addEventListener("resize", he),
      () => {
        (document.body.classList.remove("homepage-active"),
          document.documentElement.classList.remove("homepage-active"),
          H && H.classList.remove("homepage-active"),
          ze && ze.removeEventListener("scroll", he),
          window.removeEventListener("scroll", he),
          window.removeEventListener("resize", he));
      }
    );
  }, []);
  React.useEffect(() => {
    function showLinkedSection() {
      const hash = location.hash.slice(1);
      const aliases = new Map([
        ["work", "case-forecast"], ["capabilities", "services"], ["approach", "process"],
        ...stories.map(story => [story.page, "case-" + story.id]),
      ]);
      const target = aliases.get(hash) || hash;
      if (hash === "top") document.querySelector(".homepage")?.scrollTo(0, 0);
      if (["process", "about", "testimonials", "contact"].includes(target) || target === "services" || target === "ask-ai" || target === "free-review" || stories.some(story => target === "case-" + story.id)) {
        document.getElementById(target)?.scrollIntoView({behavior: "instant", block: "start"});
      }
    }
    const frame = requestAnimationFrame(showLinkedSection);
    window.addEventListener("hashchange", showLinkedSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", showLinkedSection);
    };
  }, []);
  const scrollToSection = (H) => {
      const he = document.querySelector(H);
      (he == null ||
        he.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
        setMenuOpen(!1));
    },
    questions = [
      {
        question: "Do we need to replace our existing software?",
        answer:
          "We start with the systems you use today. If a configuration change or integration solves the problem, we’ll recommend that first.",
      },
      {
        question: "What happens after the initial review?",
        answer:
          "You get a written recommendation comparing scope, costs, risks and disruption. You can implement it internally or ask us to build it with you.",
      },
      {
        question: "Who owns the finished software?",
        answer:
          "You keep your data and custom software. We document how everything works and train the people who use it.",
      },
      {
        question: "How do we get started?",
        answer:
          "Use Get in touch to tell us about a task that takes too long or often goes wrong. A short example is enough to start the conversation.",
      },
    ];
  return jsx.jsxs(jsx.Fragment, {
    children: [
      jsx.jsx(FlowSenseBrand, {
        onHome: () => scrollToSection(".heroSection"),
      }),
      jsx.jsxs("nav", {
        className: `onyxNav ${darkHeader ? "navbarDark" : scrolled ? "navbarScrolled" : ""}`,
        children: [
          jsx.jsxs("div", {
            className: "navLinks",
            children: [
              jsx.jsx("button", {
                className: `navLink ${darkHeader ? "navLinkDark" : ""}`,
                onClick: () => scrollToSection("#case-forecast"),
                children: "Case Studies",
              }),
              jsx.jsx("button", {
                className: `navLink ${darkHeader ? "navLinkDark" : ""}`,
                onClick: () => scrollToSection(`#process`),
                children: "Our process",
              }),
              jsx.jsx("button", {
                className: `navLink ${darkHeader ? "navLinkDark" : ""}`,
                onClick: () => scrollToSection(`#services`),
                children: "Services",
              }),
              jsx.jsx("button", {
                className: `navLink ${darkHeader ? "navLinkDark" : ""}`,
                onClick: () => scrollToSection(`#about`),
                children: "About",
              }),
              jsx.jsx("button", {
                className: `navLink ${darkHeader ? "navLinkDark" : ""}`,
                onClick: () => scrollToSection(`#testimonials`),
                children: "Testimonials",
              }),
              jsx.jsx("button", {
                className: `navLink ${darkHeader ? "navLinkDark" : ""}`,
                onClick: () => setFaqOpen(!0),
                children: "FAQ",
              }),
              jsx.jsx("button", {
                className: `navCta ${darkHeader ? "navCtaDark" : ""}`,
                onClick: () => scrollToSection(`#contact`),
                children: "Get in touch",
              }),
            ],
          }),
          jsx.jsxs("button", {
            "aria-label": "Menu",
            "aria-expanded": menuOpen,
            className: `hamburger ${menuOpen ? "hamburgerOpen" : ""}`,
            onClick: () => setMenuOpen(!menuOpen),
            children: [
              jsx.jsx("span", {
                className: `hamburgerLine ${darkHeader ? "hamburgerLineDark" : ""}`,
              }),
              jsx.jsx("span", {
                className: `hamburgerLine ${darkHeader ? "hamburgerLineDark" : ""}`,
              }),
              jsx.jsx("span", {
                className: `hamburgerLine ${darkHeader ? "hamburgerLineDark" : ""}`,
              }),
            ],
          }),
        ],
      }),
      jsx.jsxs("div", {
        className: `mobileMenu ${menuOpen ? "mobileMenuOpen" : ""}`,
        children: [
          jsx.jsx("button", {
            className: "mobileNavLink",
            onClick: () => scrollToSection("#case-forecast"),
            children: "Case Studies",
          }),
          jsx.jsx("button", {
            className: "mobileNavLink",
            onClick: () => scrollToSection(`#process`),
            children: "Our process",
          }),
          jsx.jsx("button", {
            className: "mobileNavLink",
            onClick: () => scrollToSection(`#services`),
            children: "Services",
          }),
          jsx.jsx("button", {
            className: "mobileNavLink",
            onClick: () => scrollToSection(`#about`),
            children: "About",
          }),
          jsx.jsx("button", {
            className: "mobileNavLink",
            onClick: () => scrollToSection(`#testimonials`),
            children: "Testimonials",
          }),
          jsx.jsx("button", {
            className: "mobileNavLink",
            onClick: () => {
              (setFaqOpen(!0), setMenuOpen(!1));
            },
            children: "FAQ",
          }),
          jsx.jsx("button", {
            className: "mobileNavLink",
            onClick: () => scrollToSection(`#contact`),
            children: "Get in touch",
          }),
        ],
      }),
      jsx.jsxs("div", {
        className: "homepage",
        children: [
          selectedBanner
            ? jsx.jsx(Banner, { design: selectedBanner, go: scrollToSection })
            : jsx.jsxs("section", {
                className: "heroSection",
                children: [
                  jsx.jsxs("div", {
                    className: "heroContent",
                    children: [
                      jsx.jsxs("h1", {
                        className: "heroTitle",
                        children: [
                          "What will sell ",
                          jsx.jsx("span", {
                            className: "heroHighlight",
                            children: "next quarter?",
                          }),
                        ],
                      }),
                      jsx.jsx("p", {
                        className: "heroSubtitle",
                        children:
                          "We built a 90-day sales forecast for an online retailer. It updates daily so the team can adjust orders and ad spending as demand changes.",
                      }),
                      jsx.jsxs("div", {
                        className: "heroButtons",
                        children: [
                          jsx.jsxs("button", {
                            className: "primaryButton",
                            onClick: () => scrollToSection("#case-forecast"),
                            children: [
                              "Explore the case study ",
                              jsx.jsx("span", {
                                "aria-hidden": true,
                                children: "↓",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  jsx.jsx("canvas", {
                    ref: drawForecast,
                    className: "forecast-art",
                    width: 2400,
                    height: 1520,
                    "aria-hidden": true,
                  }),
                ],
              }),
          jsx.jsx(CaseStudies, {}),
          window.FlowSenseOffer && jsx.jsx(window.FlowSenseOffer, {}),
          jsx.jsx(WorkProcess, {}),
          jsx.jsx(Offerings, { go: scrollToSection }),
          jsx.jsx(AboutFlow, { go: scrollToSection }),
          window.FlowSenseAskAI && jsx.jsx(window.FlowSenseAskAI, {}),
          jsx.jsx(Testimonials, {}),
          jsx.jsx(Contact, { go: scrollToSection }),
        ],
      }),
      faqOpen &&
        jsx.jsx("div", {
          className: "faqOverlay",
          onClick: () => setFaqOpen(!1),
          children: jsx.jsxs("div", {
            className: "faqPanel",
            onClick: (H) => H.stopPropagation(),
            children: [
              jsx.jsx("button", {
                className: "faqCloseButton",
                "aria-label": "Close FAQ",
                onClick: () => setFaqOpen(!1),
                children: jsx.jsxs("svg", {
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  children: [
                    jsx.jsx("line", {
                      x1: "18",
                      y1: "6",
                      x2: "6",
                      y2: "18",
                    }),
                    jsx.jsx("line", {
                      x1: "6",
                      y1: "6",
                      x2: "18",
                      y2: "18",
                    }),
                  ],
                }),
              }),
              jsx.jsxs("div", {
                className: "text-center",
                children: [
                  jsx.jsx("span", {
                    className: "sectionLabel",
                    children: "Frequently Asked Questions",
                  }),
                  jsx.jsx("div", {
                    className: "sectionDivider",
                    style: {
                      margin: "0 auto 1.5rem",
                    },
                  }),
                  jsx.jsx("h2", {
                    className: "sectionTitle",
                    children: "Common Questions",
                  }),
                ],
              }),
              jsx.jsx("div", {
                className: "faqList",
                children: questions.map((H, he) =>
                  jsx.jsxs(
                    "div",
                    {
                      className: "faqItem",
                      children: [
                        jsx.jsxs("button", {
                          className: "faqQuestion",
                          onClick: () =>
                            setActiveQuestion(
                              activeQuestion === he ? null : he,
                            ),
                          children: [
                            H.question,
                            jsx.jsx("span", {
                              className: `faqIcon ${activeQuestion === he ? "faqIconOpen" : ""}`,
                              children: "+",
                            }),
                          ],
                        }),
                        jsx.jsx("div", {
                          className: `faqAnswer ${activeQuestion === he ? "faqAnswerOpen" : ""}`,
                          children: H.answer,
                        }),
                      ],
                    },
                    he,
                  ),
                ),
              }),
            ],
          }),
        }),
    ],
  });
};
ReactDOM.createRoot(document.getElementById("root")).render(
  jsx.jsx(Homepage, {}),
);

// Positions follow the seven nodes of the original 83px mark.
function FlowSenseBrand({ onHome }) {
  const nodes = [
    [10, 41],
    [26, 25],
    [26, 57],
    [42, 41],
    [58, 25],
    [58, 57],
    [73, 41],
  ];
  function pulse(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mark = event.currentTarget.querySelector(".flow-mark");
    for (const animation of mark.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  }
  return jsx.jsxs("button", {
    type: "button",
    className: "flow-brand",
    "aria-label": "FlowSense Solutions home",
    onClick(event) {
      pulse(event);
      onHome();
    },
    onPointerEnter(event) {
      if (event.pointerType === "mouse") pulse(event);
    },
    onFocus(event) {
      if (event.currentTarget.matches(":focus-visible")) pulse(event);
    },
    children: [
      jsx.jsxs("span", {
        className: "flow-mark",
        "aria-hidden": true,
        children: [
          jsx.jsx("img", {
            src: "assets/flowsense.png",
            alt: "",
            width: 48,
            height: 48,
          }),
          ...nodes.map(([x, y], index) =>
            jsx.jsx(
              "i",
              {
                style: {
                  left: (x / 83) * 100 + "%",
                  top: (y / 83) * 100 + "%",
                  animationDelay: (x - 10) * 10 + "ms",
                },
              },
              index,
            ),
          ),
        ],
      }),
      jsx.jsxs("span", {
        className: "flow-name",
        children: ["FlowSense", jsx.jsx("b", { children: "Solutions" })],
      }),
    ],
  });
}
