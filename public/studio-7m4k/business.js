function WorkProcess() {
  return jsx.jsx("section", {
    id: "process",
    className: "aboutSection",
    children: jsx.jsx(Container, {
      children: jsx.jsx("div", {
        className: "sectionContent",
        children: jsx.jsxs(Row, {
          className: "align-items-center",
          children: [
            jsx.jsx(Column, {
              lg: 6,
              className: "mb-5 mb-lg-0",
              children: jsx.jsxs("div", {
                className: "aboutTextContent",
                children: [
                  jsx.jsx("span", {
                    className: "sectionLabel",
                    children: "Our process",
                  }),
                  jsx.jsx("div", {
                    className: "sectionDivider",
                  }),
                  jsx.jsx("h2", {
                    className: "sectionTitle",
                    children: "How we work together",
                  }),
                  jsx.jsx("p", {
                    className: "sectionText",
                    children:
                      "We start with a real task your team handles every day. You get a written recommendation with costs and risks before you decide whether to build.",
                  }),
                ],
              }),
            }),
            jsx.jsx(Column, {
              lg: 6,
              children: jsx.jsxs("div", {
                className: "timeline",
                children: [
                  jsx.jsxs("div", {
                    className: "timelineLine",
                    children: [
                      jsx.jsx("div", {
                        className: "timelineBubble",
                      }),
                      jsx.jsx("div", {
                        className: "timelineGlow",
                      }),
                      jsx.jsx("span", {
                        className: "timelineComplete",
                        children: "Ongoing support",
                      }),
                    ],
                  }),
                  jsx.jsxs("div", {
                    className: "timelineSteps",
                    children: [
                      jsx.jsxs("div", {
                        className: "timelineStep",
                        children: [
                          jsx.jsx("div", {
                            className: "timelineDot",
                          }),
                          jsx.jsxs("div", {
                            className: "timelineContent",
                            children: [
                              jsx.jsx("span", {
                                className: "timelineWeek",
                                children: "Step 01",
                              }),
                              jsx.jsx("h4", {
                                className: "timelineTitle",
                                children: "Find the bottleneck",
                              }),
                              jsx.jsx("p", {
                                className: "timelineDesc",
                                children:
                                  "We follow the work across people and systems to see where time is lost or mistakes creep in.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsx.jsxs("div", {
                        className: "timelineStep",
                        children: [
                          jsx.jsx("div", {
                            className: "timelineDot",
                          }),
                          jsx.jsxs("div", {
                            className: "timelineContent",
                            children: [
                              jsx.jsx("span", {
                                className: "timelineWeek",
                                children: "Step 02",
                              }),
                              jsx.jsx("h4", {
                                className: "timelineTitle",
                                children: "Compare the options",
                              }),
                              jsx.jsx("p", {
                                className: "timelineDesc",
                                children:
                                  "We weigh improving your tools, switching platforms or building custom software.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsx.jsxs("div", {
                        className: "timelineStep",
                        children: [
                          jsx.jsx("div", {
                            className: "timelineDot",
                          }),
                          jsx.jsxs("div", {
                            className: "timelineContent",
                            children: [
                              jsx.jsx("span", {
                                className: "timelineWeek",
                                children: "Step 03",
                              }),
                              jsx.jsx("h4", {
                                className: "timelineTitle",
                                children: "Build, test and hand over",
                              }),
                              jsx.jsx("p", {
                                className: "timelineDesc",
                                children:
                                  "We test with your team, document the setup and train everyone who uses it. We refine it as your needs change.",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
      }),
    }),
  });
}
const offers = [
  {
    title: "Data Integration",
    image: "services/integration.webp",
    slug: "inventory",
    copy: "We connect your systems and match records across them so your team can trust the numbers.",
    example: "For a manufacturer, we combined factory, warehouse, shipping and store data so staff could locate stock before ordering more.",
  },
  {
    title: "Custom Software",
    image: "services/software.webp",
    slug: "education",
    copy: "We build tools around the steps your team takes every day, from collecting information to deciding what happens next.",
    example: "For an education company, we built a system that uses class attendance to send the right follow-up to each student.",
  },
  {
    title: "AI & Automation",
    image: "services/automation.webp",
    slug: "forecast",
    copy: "We automate recurring reports and use your sales history to forecast demand.",
    example: "For an online retailer, we built daily forecasts by product category. Buyers can compare the next 30, 60 and 90 days before placing orders.",
  },
];
function Offerings({ go }) {
  const h = React.createElement;
  return h(
    "section",
    {
      id: "services",
      className: "servicesSection",
      "aria-labelledby": "services-title",
    },
    h(
      "div",
      { className: "offer-inner" },
      h(
        "div",
        { className: "text-center" },
        h("span", { className: "sectionLabel" }, "What We Offer"),
        h("div", { className: "sectionDivider" }),
        h(
          "h2",
          { id: "services-title", className: "sectionTitle" },
          "Our Services",
        ),
        h(
          "p",
          { className: "sectionSubtext" },
          "Connected data, custom software and AI for your business.",
        ),
      ),
      h(
        "div",
        { className: "offer-grid" },
        offers.map(offer => h(ServiceTile, { ...offer, key: offer.slug, go })),
      ),
    ),
  );
}
function ServiceTile({ title, image, slug, go, copy, example }) {
  const h = React.createElement,
    [open, setOpen] = React.useState(false);
  return h(
    "article",
    {
      className: "service-tile" + (open ? " flipCardFlipped" : ""),
      onPointerEnter: (e) => {
        if (e.pointerType === "mouse") setOpen(true);
      },
      onPointerLeave: (e) => {
        if (
          e.pointerType === "mouse" &&
          !e.currentTarget.matches(":focus-within")
        )
          setOpen(false);
      },
      onBlur: (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      },
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          setOpen(false);
          e.currentTarget.querySelector("button").focus();
        }
      },
    },
    h(
      "div",
      { className: "flipCardInner" },
      h(
        "div",
        { className: "offer-photo flipCardFront", "aria-hidden": true },
        h("img", { src: "assets/" + image, alt: "", loading: "lazy" }),
        h("span", { className: "flipCardMask" }),
        h(
          "span",
          { className: "flipCardLabel" },
          h("span", { className: "serviceTitle" }, title),
        ),
      ),
      h(
        "div",
        { className: "flipCardBack", "aria-hidden": !open },
        h("h3", { className: "serviceTitle" }, title),
        h("p", null, copy),
        h("p", null, example),
      ),
    ),
    h("button", {
      className: "tile-toggle",
      "aria-label": title,
      "aria-expanded": open,
      onClick: () => setOpen(!open),
    }),
    open &&
      h(
        "button",
        {
          className: "tile-link",
          onClick: () => {
            setOpen(false);
            go("#case-" + slug);
          },
        },
        "View case study ↗",
      ),
  );
}
function AboutFlow({ go }) {
  const h = React.createElement;
  return h(
    "section",
    { id: "about" },
    h(
      "div",
      null,
      h("strong", null, "About FlowSense"),
      h("h2", null, "Experienced people who understand your business."),
    ),
    h(
      "div",
      null,
      h(
        "p",
        null,
        "Growing companies often get a strategy they’re left to implement alone, or a proposal for custom software before anyone has seen the problem firsthand.",
      ),
      h(
        "p",
        null,
        "At FlowSense, you work directly with senior advisors and engineers. The people who sit down with your finance team to trace a month-end report can also build the integration that gets it out on time.",
      ),
      h("button", { onClick: () => go("#contact") }, "Talk to our team ↘"),
    ),
    h(
      "div",
      { className: "pledges" },
      [
        ["Clear ownership", "You keep your data and custom software."],
        ["Maintainable systems", "We leave documentation your team can use."],
        ["Careful data access", "We limit access to what the work requires."],
        ["Ongoing support", "We help adjust workflows as your needs change."],
      ].map(([title, copy]) =>
        h("div", { key: title }, h("h3", null, title), copy),
      ),
    ),
  );
}
function Testimonials() {
  const h = React.createElement,
    [current, select] = React.useState(0);
  const [name, role, portrait, quote] = [
    [
      "Aaron Liberman",
      "COO, Grupo Estrella",
      "aaron-liberman",
      "“FlowSense Solutions not only built us a fully automated CRM for application intake, but also provided additional operations improvements along the way…”",
    ],
    [
      "Patrick McDonnell",
      "CEO, Flapjack",
      "patrick-mcdonnell",
      "“FlowSense Solutions gave us the data foundation we didn’t know we were missing. Our reporting went from a manual headache to a fully automated pipeline, and we finally have the visibility to make confident, data-driven decisions as we scale.”",
    ],
  ][current];
  return h(
    "section",
    { id: "testimonials", "aria-label": "Client testimonials" },
    h(
      "div",
      { className: "client-wrap" },
      h(
        "div",
        { className: "client-head" },
        h("h2", null, "What clients say"),
        h(
          "div",
          null,
          h(
            "button",
            {
              "aria-label": "Previous testimonial",
              onClick: () => select(1 - current),
            },
            "←",
          ),
          h("span", null, "0" + (current + 1) + " / 02"),
          h(
            "button",
            {
              "aria-label": "Next testimonial",
              onClick: () => select(1 - current),
            },
            "→",
          ),
        ),
      ),
      h(
        "figure",
        { "aria-live": "polite", "aria-atomic": true },
        h("blockquote", null, quote),
        current === 0
          ? h(
              "p",
              null,
              "Grupo Estrella now processes ",
              h("strong", null, "9× the loan volume"),
              " with the same team.",
            )
          : h(
              "p",
              null,
              "Flapjack replaced manual reporting with ",
              h("strong", null, "a fully automated data pipeline"),
              ".",
            ),
        h(
          "figcaption",
          null,
          h("img", {
            src: "assets/" + portrait + ".jpg",
            alt: "",
            width: 60,
            height: 60,
          }),
          h("div", null, h("b", null, name), role),
        ),
      ),
    ),
  );
}
function Contact({ go }) {
  const h = React.createElement,
    email = "info@flowsensesolutions.com";
  const dialog = React.useRef(null);
  const [prepared, setPrepared] = React.useState(false);
  function draft(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      data.get("message").trim(),
      "",
      [data.get("name").trim(), data.get("company").trim()]
        .filter(Boolean)
        .join(" · "),
      data.get("email"),
    ].join("\r\n");
    setPrepared(true);
    location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(
        "Discovery call request from " + data.get("name").trim(),
      ) +
      "&body=" +
      encodeURIComponent(body);
  }
  function field(name, label, type, autoComplete) {
    return h(
      "label",
      null,
      label,
      h("input", {
        name,
        type,
        autoComplete,
        required: name !== "company",
        maxLength: 100,
        pattern:
          type === "text" && name !== "company" ? ".*" + "\\S.*" : undefined,
      }),
    );
  }
  return h(
    "section",
    { className: "fs-block", id: "contact" },
    h("h2", null, "What slows", h("br"), "your team down?"),
    h(
      "div",
      { className: "call-details" },
      h(
        "p",
        null,
        "Bring one recurring bottleneck to a discovery call with our senior team. We\u2019ll walk through how the work happens today and explore practical options together.",
      ),
      h(
        "p",
        null,
        "You don\u2019t need a technical brief or a preferred tool. There\u2019s no obligation to build.",
      ),
      h(
        "button",
        { onClick: () => dialog.current.showModal() },
        "Book a discovery call",
      ),
    ),
    h(
      "dialog",
      { ref: dialog, "aria-label": "Request a discovery call" },
      h(
        "form",
        { onSubmit: draft, onChange: () => setPrepared(false) },
        h(
          "button",
          {
            type: "button",
            className: "close-call",
            "aria-label": "Close form",
            onClick: () => dialog.current.close(),
          },
          "×",
        ),
        h("h3", null, "Request a discovery call"),
        field("name", "Your name", "text", "name"),
        field("email", "Work email", "email", "email"),
        field("company", "Company (optional)", "text", "organization"),
        h(
          "label",
          null,
          "How can we help?",
          h("textarea", {
            name: "message",
            rows: 4,
            required: true,
            maxLength: 1000,
            placeholder: "We spend hours each week…",
            onInput: (e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Please describe your project.",
              ),
          }),
        ),
        h("button", { type: "submit" }, "Continue to email ↗"),
        h(
          "small",
          { role: "status" },
          prepared
            ? "Send the draft in your email app. If it didn’t open, email us directly at " +
                email +
                "."
            : "Send the request from your email app. We’ll arrange a time by email.",
        ),
      ),
    ),
    h(
      "footer",
      null,
      h("span", null, "© " + new Date().getFullYear() + " FlowSense Solutions"),
      h("button", { onClick: () => go(".heroSection") }, "Back to top ↑"),
    ),
  );
}
