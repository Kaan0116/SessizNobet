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
