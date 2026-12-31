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

/* Publications: at INU / before INU, then by year */
function paperList(list) {
  const years = [...new Set(list.map(p => p.year))];
  return years.map(y =>
    `<section class="year"><h3>${y}</h3><div>` +
    list.filter(p => p.year === y).map(p =>
      `<p><a href="${p.link}">${p.title}</a>
       <small>${bold(p.authors)}</small>
       <small>${p.journal}${p.note ? ` <b>${p.note}</b>` : ""}</small></p>`
    ).join("") +
    `</div></section>`
  ).join("");
}

const isBefore = p => p.year < 2025 || p.before;

const papers = document.querySelector("#papers");
if (papers) {
  papers.innerHTML =
    `<h2>At INU</h2>` + paperList(PAPERS.filter(p => !isBefore(p))) +
    `<h2>Before INU</h2>` + paperList(PAPERS.filter(isBefore));
}

/* News page: photos are optional */
const allnews = document.querySelector("#allnews");
if (allnews) {
  allnews.innerHTML = NEWS.map(n => {
    const photos = (n.photos || []).map(f =>
      `<a href="img/${f}"><img src="img/${f}" alt="${n.date}"></a>`
    ).join("");
    return `<section class="item"><h3>${n.date}</h3><div>
      <p>${n.text}</p>
      <div class="photos">${photos}</div>
    </div></section>`;
  }).join("");
}

/* news page */
#allnews {
  grid-column: 1 / -1;
}

.item {
  display: grid;
  grid-template-columns: 190px 1fr;
  padding: 24px 0 8px;
  border-top: 1px solid #dfe2e6;
}

.item h3 {
  margin: 0;
  font-size: 18px;
  line-height: 1.4;
}

.photos {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.photos img {
  width: auto;
  max-width: 100%;
  height: 220px;
  margin-bottom: 12px;
  border-radius: 6px;
}
