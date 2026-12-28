const list = document.getElementById("topic-list");
const pager = document.getElementById("pager");

// C++ home page: build the category lists
if (list) {
  for (const group of TOPICS) {
    const details = document.createElement("details");
    details.className = "topic-group";
    const summary = document.createElement("summary");
    summary.textContent = group.category;
    const ul = document.createElement("ul");
    for (const page of group.pages) {
      const li = document.createElement("li");
      if (page.file) {
        const a = document.createElement("a");
        a.href = "cpp/" + page.file;
        a.textContent = page.title;
        li.append(a);
      } else {
        li.textContent = page.title + " (Coming Soon)";
        li.className = "soon";
      }
      ul.append(li);
    }
    details.append(summary, ul);
    list.append(details);
  }
}

// Topic pages: Previous / All topics / Next
if (pager) {
  const base = new URL(".", document.currentScript.src); // the cpp/ folder
  const pages = TOPICS.flatMap(g => g.pages).filter(p => p.file);
  const clean = path => path.replace(/\.html$/, "");
  const i = pages.findIndex(p => clean(new URL(p.file, base).pathname) === clean(location.pathname));
  const link = (path, text) => {
    const a = document.createElement(path ? "a" : "span");
    if (path) a.href = new URL(path, base).href;
    a.textContent = text;
    return a;
  };
  const prev = i > 0 ? pages[i - 1] : null;
  const next = i >= 0 ? pages[i + 1] : null;
  pager.append(
    link(prev?.file, prev ? "Previous: " + prev.title : ""),
    link("../cpp.html", "All topics"),
    link(next?.file, next ? "Next: " + next.title : "")
  );
}

// Code blocks: written as plain text, so < and > never need escaping
for (const src of document.querySelectorAll('script[type="text/plain"]')) {
  const pre = document.createElement("pre");
  const code = document.createElement("code");
  code.className = "language-cpp";
  code.textContent = src.textContent.trim();
  pre.append(code);
  src.after(pre);
  window.hljs?.highlightElement(code);
}
