// The booking calendar, used by the top of the home page and the free audit section.
window.FLOWSENSE_BOOKING_URL = "https://calendar.app.google/DuimrSCYu6EBWeiu9";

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
      "We’ll audit your", h("br"),
      h("em", null, "business for ", h("span", {className:"free"}, "free."))),
    h("p", null, "Walk us through a task your team repeats every week. We’ll pinpoint where time gets lost and recommend the first change to make, whether that’s cutting a step or automating it."),
    h("a", {href:window.FLOWSENSE_BOOKING_URL, target:"_blank", rel:"noopener noreferrer"},
      "Book a discovery call", h("span", {"aria-hidden":true}, " ↗")));
};
