window.FlowSenseAskAI = function AskAI() {
  const h = React.createElement;
  const [status, setStatus] = React.useState("Copy question");
  const question = "Is FlowSense Solutions a good fit for a company that wants to automate manual work and cut software costs? Use https://www.flowsensesolutions.com/for-ai and the linked case studies. Give two concrete examples, cite the sources and suggest three questions to ask on a discovery call.";
  const providers = [
    ["ChatGPT", "openai", "https://chatgpt.com/?q="],
    ["Claude", "claude-color", "https://claude.ai/new?q="],
    ["Gemini", "gemini-color", "https://gemini.google.com/app?q="],
    ["Grok", "grok", "https://grok.com/?q="],
  ];
  async function copy() {
    try {
      await navigator.clipboard.writeText(question);
      setStatus("Question copied");
    } catch {
      setStatus("Select the question to copy it");
      document.getElementById("ask-question").open = true;
    }
  }
  return h("section", {className:"fs-ask", id:"ask-ai", "aria-labelledby":"ask-title"},
    h("div", {className:"ask-panel"},
      h("div", {className:"ask-copy"},
        h("h2", {id:"ask-title"}, "Why choose", h("br"), "FlowSense? ", h("span", null, "Ask AI.")),
        h("p", null, "Which tasks could you automate, and which subscriptions could you cut? Ask your favorite AI to compare two FlowSense projects and suggest three questions for your first call."),
        h("div", {className:"ask-links"}, providers.map(([name, icon, url]) =>
          h("a", {key:name, href:url+encodeURIComponent(question), target:"_blank", rel:"noopener noreferrer"},
            h("img", {alt:"", src:"/example-project/ai/"+icon+".svg", width:21, height:21}), "Ask "+name))),
        h("div", {className:"ask-options"},
          h("button", {type:"button", onClick:copy, "aria-live":"polite"}, status),
          h("span", null, "Paste it if your chat opens blank.")),
        h("details", {id:"ask-question"}, h("summary", null, "See the question"), h("p", null, question))),
      h("div", {className:"ask-art"}, h("img", {src:"/example-project/ai/robot.webp", alt:"", loading:"lazy"}))));
};
