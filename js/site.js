(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var navBtn = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  var year = document.getElementById("year");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(next, persist) {
    root.setAttribute("data-theme", next);
    if (persist) {
      try {
        localStorage.setItem("theme", next);
      } catch (err) {}
    }
    var dark = next === "dark";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.textContent = dark ? "Light" : "Dark";
      themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", dark ? "#09090B" : "#FAFAFA");
    }
  }

  applyTheme(currentTheme(), false);

  var storedTheme = null;
  try {
    storedTheme = localStorage.getItem("theme");
  } catch (err) {}
  if (storedTheme !== "light" && storedTheme !== "dark") {
    try {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (event) {
        applyTheme(event.matches ? "dark" : "light", false);
      });
    } catch (err) {}
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  function setNav(open) {
    if (!nav || !navBtn) return;
    nav.classList.toggle("is-open", open);
    navBtn.setAttribute("aria-expanded", open ? "true" : "false");
    navBtn.textContent = open ? "Close" : "Menu";
  }

  if (navBtn && nav) {
    navBtn.addEventListener("click", function () {
      setNav(navBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  if (year) year.textContent = String(new Date().getFullYear());

  function revealProjects() {
    if (!window.gsap || !window.ScrollTrigger || motionQuery.matches) return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    var mm = window.gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      window.gsap.from(".project-card", {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".project-grid",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  function loadMotion() {
    if (motionQuery.matches || root.dataset.motionLoading === "1") return;
    root.dataset.motionLoading = "1";
    loadScript("js/vendor/gsap.min.js")
      .then(function () {
        return loadScript("js/vendor/ScrollTrigger.min.js");
      })
      .then(revealProjects)
      .catch(function () {});
  }

  var projects = document.getElementById("projects");
  if (projects && !motionQuery.matches && "IntersectionObserver" in window) {
    var watcher = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          watcher.disconnect();
          loadMotion();
        });
      },
      { threshold: 0.2 }
    );
    watcher.observe(projects);
    motionQuery.addEventListener("change", function () {
      if (motionQuery.matches) watcher.disconnect();
    });
  }
})();
