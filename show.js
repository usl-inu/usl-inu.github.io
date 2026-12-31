/* Menu */
document.querySelector("nav").innerHTML = MENU.map(m =>
  `<a href="${m.link}">${m.name}</a>`
).join("");

/* Lab members */
function bold(authors) {
  for (const name of LAB) {
    authors = authors.replace(name, `<b>${name}</b>`);
  }
  return authors;
}

/* Main:news */
const news = document.querySelector("#news");
if (news) {
  news.innerHTML = NEWS.slice(0, 3).map(n =>
    `<p><small>${n.date}</small>${n.text}</p>`
  ).join("");
}

/* Main:publications */
const recent = document.querySelector("#recent");
if (recent) {
  recent.innerHTML = PAPERS.slice(0, 3).map(p =>
    `<p><a href="${p.link}">${p.title}</a><small>${p.journal}</small></p>`
  ).join("");
}

/* Publications */
const papers = document.querySelector("#papers");
if (papers) {
  const years = [...new Set(PAPERS.map(p => p.year))];
  papers.innerHTML = years.map(y =>
    `<section class="year"><h2>${y}</h2><div>` +
    PAPERS.filter(p => p.year === y).map(p =>
      `<p><a href="${p.link}">${p.title}</a>
       <small>${bold(p.authors)}</small>
       <small>${p.journal}${p.note ? ` <b>${p.note}</b>` : ""}</small></p>`
    ).join("") +
    `</div></section>`
  ).join("");
}
