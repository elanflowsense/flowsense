function WorkProcess() {
  const h = React.createElement;
  const steps = [
    ["Find the bottleneck", "We follow the work across people and systems to see where time is lost or mistakes creep in."],
    ["Compare the options", "We weigh improving your tools, switching platforms or building custom software."],
    ["Build, test and hand over", "We test with your team, document the setup and train everyone who uses it. We refine it as your needs change."],
  ];
  return h("section", { id: "process", "aria-labelledby": "process-title" },
    h("img", { src: "/studio-7m4k/assets/collaboration.jpg", alt: "Two colleagues working side by side at their computers", loading: "lazy", width: 1440, height: 960 }),
    h("div", { className: "process-copy" },
      h("span", null, "Our process"),
      h("h2", { id: "process-title" }, "How we work together"),
      h("p", null, "We start with a real task your team handles every day. You get a written recommendation with costs and risks before you decide whether to build."),
      h("ol", null, steps.map(([title, description], index) =>
        h("li", { key: title },
          h("span", { "aria-hidden": true }, String(index + 1).padStart(2, "0")),
          h("h3", null, title),
          h("p", null, description),
        )
      )),
    ),
  );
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
      h("strong", null, "About FlowSense Solutions"),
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
        "At FlowSense Solutions, you work directly with senior advisors and engineers. The people who sit down with your finance team to trace a month-end report can also build the integration that gets it out on time.",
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
    [current, select] = React.useState(0),
    [direction, setDirection] = React.useState("");
  function advance(value) {
    setDirection(value);
    select(index => 1 - index);
  }
  const clients = [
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
  ];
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
              onClick: () => advance("prev"),
            },
            "←",
          ),
          h("span", null, "0" + (current + 1) + " / 02"),
          h(
            "button",
            {
              "aria-label": "Next testimonial",
              onClick: () => advance("next"),
            },
            "→",
          ),
        ),
      ),
      h(
        "div",
        { className: "client-stage " + direction, "aria-live": "polite", "aria-atomic": true },
        clients.map(([name, role, portrait, quote], index) =>
          h(
            "figure",
            { key: name, "aria-hidden": index !== current },
            h("blockquote", null, quote),
            index === 0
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
          )
        ),
      ),
    ),
  );
}
function Contact({ go }) {
  const h = React.createElement,
    email = "alex@flowsensesolutions.com";
  const mail = () => h("a", { href: "mailto:" + email }, email);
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
        "a",
        {
          className: "book-call",
          href: window.FLOWSENSE_BOOKING_URL,
          target: "_blank",
          rel: "noopener noreferrer",
        },
        "Book a discovery call",
      ),
      h("p", { className: "prefer-email" }, "Prefer email? Reach us at ", mail(), "."),
    ),
    h(
      "footer",
      null,
      h("span", null, "© " + new Date().getFullYear() + " FlowSense Solutions"),
      mail(),
      h("a", { href: "/for-ai" }, "AI and LLM Info"),
      h("a", { href: "/privacy" }, "Privacy Policy"),
      h("a", { href: "/eula" }, "Terms"),
      h("button", { onClick: () => go(".heroSection") }, "Back to top ↑"),
    ),
  );
}
