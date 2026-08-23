// MARG — site interactivity. No dependencies, no build step.
//
// Each feature below is isolated in its own try/catch so a failure in
// one (an unsupported API, an older browser) can never silently break
// the others or leave page content permanently hidden. NodeLists are
// walked with plain for-loops rather than .forEach for the widest
// possible browser support.

function eachNode(nodeList, fn) {
  for (var i = 0; i < nodeList.length; i++) fn(nodeList[i], i);
}

// Mark JS as active before anything else so CSS can safely hide
// .reveal elements only when we can guarantee they'll be revealed.
// If this line never runs (JS blocked/fails to load), .reveal has no
// opacity rule at all and content stays visible by default.
document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Mobile nav toggle ---------- */
  try {
    var toggle = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var isOpen = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
      eachNode(links.querySelectorAll("a"), function (a) {
        a.addEventListener("click", function () { links.classList.remove("is-open"); });
      });
    }
  } catch (e) { /* nav still works without JS, just not collapsible */ }

  /* ---------- Scroll reveal (with hard fallback) ---------- */
  try {
    var revealEls = document.querySelectorAll(".reveal");
    var showAll = function () {
      eachNode(revealEls, function (el) { el.classList.add("is-visible"); });
    };

    if (revealEls.length) {
      var revealed = false;
      try {
        if ("IntersectionObserver" in window) {
          var io = new IntersectionObserver(
            function (entries) {
              for (var i = 0; i < entries.length; i++) {
                var entry = entries[i];
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  io.unobserve(entry.target);
                }
              }
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
          );
          eachNode(revealEls, function (el) { io.observe(el); });
          revealed = true;
        }
      } catch (e) { revealed = false; }

      if (!revealed) showAll();

      // Hard safety net regardless of the path above: content can
      // never stay hidden for more than a few seconds, even if the
      // observer silently stalls in some environment.
      setTimeout(showAll, 4000);
    }
  } catch (e) {
    eachNode(document.querySelectorAll(".reveal"), function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Hero route-path draw-in (purely decorative) ---------- */
  try {
    var path = document.querySelector(".route-path");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (path && !reduceMotion && typeof path.getTotalLength === "function") {
      var length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      requestAnimationFrame(function () {
        path.style.transition = "stroke-dashoffset 1.8s ease 0.3s";
        path.style.strokeDashoffset = "0";
        setTimeout(function () {
          path.style.transition = "none";
          path.style.strokeDasharray = "9 10";
          path.style.strokeDashoffset = "0";
        }, 2200);
      });
    }
  } catch (e) { /* decorative only — safe to skip on failure */ }

  /* ---------- Active nav link on current page ---------- */
  try {
    var here = location.pathname.split("/").pop() || "index.html";
    eachNode(document.querySelectorAll(".nav-links a"), function (a) {
      var target = (a.getAttribute("href") || "").split("#")[0] || "index.html";
      if (target === here) a.classList.add("is-active");
    });
  } catch (e) { /* cosmetic only */ }
});
