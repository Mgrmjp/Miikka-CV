import { hyphenateSync } from "hyphen/fi";

const main = document.querySelector("main");
if (main) {
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const options = { exceptions: ["toiminnan-ohjauksen"] };
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent.matches(":lang(fi)") || !parent.closest("p, li, dd, h1, h2, h3, h4, blockquote")) continue;
    if (parent.closest("a, button, form, code, pre, kbd, samp, script, style, .tag-row, .cv-project__host")) continue;

    // Keep URLs, identifiers, mixed-case product names and explicit soft hyphens intact.
    const text = node.nodeValue.replace(
      /(?<!\S)[A-Za-zÅÄÖåäö][a-zåäö]{11,}(?=[.,;:!?]?(?:\s|$))/gu,
      word => hyphenateSync(word, options)
    );
    if (text !== node.nodeValue) node.nodeValue = text;
  }
}
