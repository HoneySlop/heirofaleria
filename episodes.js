// To add an episode: add its number at the end of this list and save its
// thumbnail as assets/episode-12.jpg (808 x 568). Nothing else needs editing:
// the episode count on the page and the grid layout update by themselves.
var EPISODES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

(function () {
  var total = EPISODES.length;
  var latest = EPISODES[total - 1];

  // Episode count wherever the page mentions it
  var words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven",
    "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
  document.querySelectorAll("[data-ep-count]").forEach(function (s) { s.textContent = total; });
  document.querySelectorAll("[data-ep-count-word]").forEach(function (s) { s.textContent = words[total] || total; });

  var list = document.getElementById("episode-list");
  if (!list) return;

  // Size the newest card so the last row of the grid is always full or centred.
  // Wide screens: 5 columns, Episode 1 takes a 2 x 2 block with 6 cards beside it.
  // Phones: 2 columns, Episode 1 takes a full row.
  var small = Math.max(total - 2, 0);                 // cards between Episode 1 and the newest
  var left = small > 6 ? (small - 6) % 5 : -1;        // small cards sitting in the newest card's row
  var wide = left < 0 ? 2 : [3, 2, 3, 2, 1][left];    // columns the newest card spans on wide screens
  var indent = left === 0 || left === 1;              // centre a short last row
  var phoneWide = small % 2 === 0;                    // full row on phones when it would sit alone

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  EPISODES.forEach(function (n, i) {
    var cls = "ep";
    if (n === 1) cls += " ep-first";
    if (n === latest && total > 1) {
      cls += " ep-last d-w" + wide + (wide > 1 ? " d-wide" : "") + (phoneWide ? " m-wide" : "");
      if (indent && left === 0) cls += " d-s2";
    }
    if (indent && left === 1 && i === total - 2) cls += " d-s2";
    var a = el("a", cls);
    a.href = "https://www.webtoons.com/en/canvas/heir-of-aleria/episode-" + n +
      "/viewer?title_no=1146486&episode_no=" + n;
    var img = document.createElement("img");
    img.src = n === 1 ? "assets/episode-01-large.jpg" : "assets/episode-" + (n < 10 ? "0" : "") + n + ".jpg";
    img.alt = ""; img.loading = "lazy"; img.width = 808; img.height = 568;
    a.appendChild(img);
    var cap = el("span", "ep-cap");
    if (n === 1) cap.appendChild(el("b", "ep-flag", "Start here"));
    if (n === latest && total > 1) cap.appendChild(el("b", "ep-flag ep-flag-new", "Latest"));
    cap.appendChild(el("strong", "", "Episode " + n));
    if (n === 1) cap.appendChild(el("em", "", "Where the story begins."));
    a.appendChild(cap);
    list.appendChild(a);
  });
})();
