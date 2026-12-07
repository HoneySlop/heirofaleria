// To add an episode: add a line at the end with the next number and date,
// and save its thumbnail as assets/episode-12.jpg (808 x 568).
var EPISODES = [
  { n: 1,  date: "May 25, 2026" },
  { n: 2,  date: "Jun 2, 2026" },
  { n: 3,  date: "Jun 10, 2026" },
  { n: 4,  date: "Jun 21, 2026" },
  { n: 5,  date: "Jul 2, 2026" },
  { n: 6,  date: "Jul 17, 2026" },
  { n: 7,  date: "Aug 7, 2026" },
  { n: 8,  date: "Aug 20, 2026" },
  { n: 9,  date: "Oct 22, 2026" },
  { n: 10, date: "Nov 3, 2026" },
  { n: 11, date: "Dec 2, 2026" }
];

(function () {
  var list = document.getElementById("episode-list");
  if (!list) return;
  var latest = EPISODES[EPISODES.length - 1].n;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  EPISODES.forEach(function (e) {
    var a = el("a", "ep" + (e.n === 1 ? " ep-first" : "") + (e.n === latest ? " ep-latest" : ""));
    a.href = "https://www.webtoons.com/en/canvas/heir-of-aleria/episode-" + e.n +
      "/viewer?title_no=1146486&episode_no=" + e.n;
    var img = document.createElement("img");
    img.src = e.n === 1 ? "assets/episode-01-large.jpg" : "assets/episode-" + (e.n < 10 ? "0" : "") + e.n + ".jpg";
    img.alt = ""; img.loading = "lazy"; img.width = 808; img.height = 568;
    a.appendChild(img);
    var cap = el("span", "ep-cap");
    if (e.n === 1) cap.appendChild(el("b", "ep-flag", "Start here"));
    if (e.n === latest) cap.appendChild(el("b", "ep-flag ep-flag-new", "Latest"));
    cap.appendChild(el("strong", "", "Episode " + e.n));
    cap.appendChild(el("em", "", e.n === 1 ? "Where the story begins." : e.date));
    a.appendChild(cap);
    list.appendChild(a);
  });
})();
