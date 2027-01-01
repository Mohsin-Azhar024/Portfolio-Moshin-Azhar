// Shared application frame for the project demos:
// turns the sections of a page into an app with header, sidebar and views.
(() => {
  const main = document.querySelector("main");
  const title = main && main.querySelector("h1");
  if (!title) return;

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const link = (text, href) => {
    const a = el("a", "", text);
    a.href = href;
    return a;
  };

  // Header
  const [name, ...rest] = title.textContent.split(": ");
  const code = main.querySelector('a[href*="github.com/"]');
  const top = el("header", "top");
  const right = el("nav", "right");
  right.setAttribute("aria-label", "Links");
  if (code) right.append(link("Code", code.href));
  right.append(link("Portfolio", "index.html"));
  top.append(el("div", "brand", name), el("span", "tag", "Browser demo"), right);
  title.textContent = rest.join(": ") || name;
  const back = main.querySelector(':scope > a[href="index.html"]');
  if (back) back.remove();

  // Numbered sections stay together in the workspace, the others form the About view
  const sections = [...main.querySelectorAll("section")].filter(s => s.querySelector("h2"));
  const about = el("div", "about");
  about.hidden = true;
  about.append(el("h1", "", "About this project"));
  const note = main.querySelector(":scope > .note");
  const work = el("div", "work");
  work.append(...main.childNodes);
  if (note) work.append(note);
  main.append(work, about);

  // Sidebar
  const side = el("nav", "side");
  side.setAttribute("aria-label", "Sections");
  const items = [];
  const mark = b => items.forEach(i => i === b ? i.setAttribute("aria-current", "page") : i.removeAttribute("aria-current"));
  const add = (text, open) => {
    const b = el("button", "", text);
    b.type = "button";
    b.onclick = () => { open(); mark(b); };
    items.push(b);
    side.append(b);
  };
  const show = isAbout => { about.hidden = !isAbout; work.hidden = isAbout; };
  add("Overview", () => { show(false); scrollTo(0, 0); });
  sections.forEach(s => {
    const h = s.querySelector("h2");
    if (!/^\d+\. /.test(h.textContent)) { about.append(s); return; }
    h.textContent = h.textContent.replace(/^\d+\. /, "");
    add(h.textContent, () => { show(false); s.scrollIntoView({ block: "start" }); });
  });
  if (about.children.length > 1) add("About this project", () => { show(true); scrollTo(0, 0); });
  mark(items[0]);

  const shell = el("div", "shell");
  main.replaceWith(shell);
  shell.append(side, main);
  document.body.prepend(top);
  document.body.classList.add("app");
})();
