(function () {
  var nav = document.getElementById("TOC");
  if (nav === null) { return; }
  document.documentElement.classList.add("has-toc");
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "toc-toggle";
  btn.textContent = "Contents";
  btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.parentNode.insertBefore(btn, nav);
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  });
  var items = Array.prototype.slice.call(nav.querySelectorAll(":scope > ul > li > ul > li")).map(function (li) {
    var a = li.querySelector("a");
    return { li: li, target: document.getElementById(a.getAttribute("href").slice(1)) };
  }).filter(function (x) { return x.target; });
  var current = null;
  function update() {
    var pick = items[0];
    for (var i = 0; i < items.length; i++) {
      if (items[i].target.getBoundingClientRect().top <= 120) { pick = items[i]; } else { break; }
    }
    if (pick === undefined || pick === current) { return; }
    if (current) { current.li.classList.remove("active"); }
    pick.li.classList.add("active");
    current = pick;
    if (window.innerWidth >= 1200) {
      var t = pick.li.offsetTop;
      if (t < nav.scrollTop + 40 || t > nav.scrollTop + nav.clientHeight - 80) { nav.scrollTop = t - 80; }
    }
  }
  var queued = false;
  window.addEventListener("scroll", function () {
    if (queued) { return; }
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  update();
})();
