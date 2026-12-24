(() => {
  const config = window.GIFT_CONFIG || {};
  const name = config.recipient?.name || "Ahmed";

  function personalizeRecipient() {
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
        if (value?.includes("Sarwat")) {
          element.setAttribute(attribute, value.replaceAll("Sarwat", name));
        }
      });
    });
  }

  function applyGiftContent() {
    const content = config.content || {};
    const language = window.GiftI18n?.language || document.documentElement.lang || "en";

    document.querySelectorAll("[data-gift-content]").forEach(element => {
      const key = element.dataset.giftContent;
      const value = content[key];
      if (value == null) return;

      const localized = typeof value === "string"
        ? value
        : (value[language] || value.en || "");
      if (localized) element.textContent = localized;
    });
  }

  function personalize() {
    personalizeRecipient();
    applyGiftContent();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", personalize, { once: true });
  } else {
    personalize();
  }

  window.addEventListener("gift:languagechange", applyGiftContent);
})();
