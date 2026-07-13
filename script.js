(function () {
  "use strict";

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (!("IntersectionObserver" in window)) {
    return;
  }

  var links = Array.prototype.slice.call(document.querySelectorAll(".primary-nav a[href^='#']"));
  var targets = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if (!links.length || !targets.length) {
    return;
  }

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        setCurrent(entry.target.id);
      }
    });
  }, {
    rootMargin: "-24% 0px -64% 0px",
    threshold: 0
  });

  targets.forEach(function (target) {
    observer.observe(target);
  });
})();
