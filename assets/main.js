(function () {
  var cfg = window.SITE_CONFIG || {};

  // Marka adı
  if (cfg.name) {
    document.querySelectorAll("[data-brand]").forEach(function (el) {
      el.textContent = cfg.name;
    });
    document.title = document.title.replace("Sessiz Nöbet", cfg.name);
  }

  // Slogan
  if (cfg.slogan) {
    document.querySelectorAll("[data-slogan]").forEach(function (el) {
      el.textContent = cfg.slogan;
    });
  }

  // E-posta
  if (cfg.contactEmail) {
    document.querySelectorAll("[data-email]").forEach(function (el) {
      el.href = "mailto:" + cfg.contactEmail;
    });
  }

  // Yıl
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Video
  var video = document.querySelector("[data-video]");
  if (video && cfg.videoUrl) {
    video.innerHTML =
      '<iframe src="' + cfg.videoUrl + '" title="Tanıtım videosu" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
      "allowfullscreen></iframe>";
  }

  // Bekleme listesi
  var form = document.querySelector("[data-waitlist]");
  var msg = document.querySelector("[data-waitlist-msg]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button");
      btn.disabled = true;

      var done = function (ok) {
        msg.textContent = ok
          ? "Teşekkürler! Listeye eklendiniz, ilk sizi haberdar edeceğiz."
          : "Bir sorun oluştu, lütfen biraz sonra tekrar deneyin.";
        msg.className = "waitlist__msg " + (ok ? "is-ok" : "is-err");
        if (ok) form.reset();
        btn.disabled = false;
      };

      if (!cfg.waitlistEndpoint) {
        // Deneme modu: henüz form servisi bağlanmadı
        console.info("Bekleme listesi deneme modunda:", Object.fromEntries(new FormData(form)));
        done(true);
        return;
      }

      fetch(cfg.waitlistEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (r) { done(r.ok); })
        .catch(function () { done(false); });
    });
  }
})();

// ============ ANİMASYONLAR ============
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  // Menü gölgesi
  var nav = document.querySelector(".nav");
  var onScroll = function () { nav && nav.classList.toggle("is-scrolled", window.scrollY > 10); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("js-anim");

  // Kaydırınca beliren öğeler (aynı gruptakiler sırayla)
  var targets = document.querySelectorAll(
    ".section .eyebrow, .section h2, .section .lead, .compare-label, .card, .figure, .step, " +
    ".ring-steps li, .rings, .stat, .video, .waitlist, .investor > div:first-child, .note, .source"
  );
  targets.forEach(function (el) {
    el.classList.add("reveal");
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains("reveal"); });
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 0.09 + "s";
  });

  var fmt = function (n, dec) { return n.toFixed(dec).replace(".", ","); };
  var countUp = function (el) {
    var end = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || "0", 10);
    var pre = el.dataset.prefix || "", suf = el.dataset.suffix || "", t0 = null;
    var step = function (t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(end * e, dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      en.target.querySelectorAll && en.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(function (el) { io.observe(el); });
  document.querySelectorAll("[data-line]").forEach(function (el) { io.observe(el); });

  // Hero canlı demo: ışık halkası + bildirimler
  var device = document.querySelector("[data-device]");
  var label = document.querySelector("[data-device-label]");
  var notifs = document.querySelectorAll(".phone .notif");
  if (!device) return;
  var names = ["Sessiz nöbet", "Önce sorar", "Haber verir", "İlgileniliyor", "Yardım yolda"];
  var times = [2200, 2600, 2600, 2000, 3800];
  var stage = 0;
  var tick = function () {
    device.dataset.stage = stage;
    label.textContent = names[stage];
    notifs.forEach(function (n) {
      var show = n.dataset.only !== undefined ? +n.dataset.only === stage : (+n.dataset.at <= stage && stage > 0);
      n.classList.toggle("is-in", show);
      n.classList.toggle("is-gone", n.dataset.only !== undefined && !show);
    });
    var wait = times[stage];
    stage = (stage + 1) % names.length;
    setTimeout(tick, wait);
  };
  setTimeout(tick, 900);
})();
