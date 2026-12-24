window.FlowSenseOffer = function DiscoveryOffer() {
  const h = React.createElement;
  const panel = React.useRef(null);
  React.useEffect(() => {
    const node = panel.current;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.35) node.classList.add("revealed");
      if (!entry.isIntersecting) node.classList.remove("revealed");
    }, {root: node.closest(".homepage"), threshold:[0, 0.35]});
    node.classList.add("ready");
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return h("section", {ref:panel, id:"free-review", "aria-labelledby":"offer-heading"},
    h("h2", {id:"offer-heading"},
      h("span", null, "Show us what slows your team down."),
      h("span", null, "We’ll show you what to fix first."),
      h("strong", null, "FREE.")),
    h("a", {href:"https://calendar.app.google/L3Vv8qF7wKtuhieX7", target:"_blank", rel:"noopener noreferrer"},
      "Book a discovery call", h("span", {"aria-hidden":true}, " ↗")));
};
