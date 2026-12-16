(() => {
  const name = window.GIFT_CONFIG?.recipient?.name || "Ahmed";

  function personalize() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      if (node.nodeValue.includes("Sarwat")) {
        node.nodeValue = node.nodeValue.replaceAll("Sarwat", name);
      }
    });

    document.title = document.title.replaceAll("Sarwat", name);
    document.querySelectorAll("[alt], [title], [aria-label]").forEach(element => {
      ["alt", "title", "aria-label"].forEach(attribute => {
        const value = element.getAttribute(attribute);
        if (value?.includes("Sarwat")) element.setAttribute(attribute, value.replaceAll("Sarwat", name));
      });
    });
  }

  personalize();
  window.addEventListener("DOMContentLoaded", personalize, { once: true });
})();
