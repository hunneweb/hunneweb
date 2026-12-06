document.querySelectorAll("svg.shape[data-n]").forEach(function (s) {
  var n = +s.dataset.n,
    a = +s.dataset.a,
    d = "";
  for (var i = 0; i <= 180; i++) {
    var t = (i / 180) * Math.PI * 2,
      r = 50 * (1 - a + a * Math.cos(n * t));
    d +=
      (i ? "L" : "M") +
      (r * Math.cos(t)).toFixed(2) +
      " " +
      (r * Math.sin(t)).toFixed(2);
  }
  s.innerHTML = '<path d="' + d + 'Z"/>';
});
document.getElementById("theme").addEventListener("click", function () {
  var r = document.documentElement,
    c = r.getAttribute("data-theme");
  var dark = c
    ? c === "dark"
    : matchMedia("(prefers-color-scheme:dark)").matches;
  r.setAttribute("data-theme", dark ? "light" : "dark");
});
