(function () {
  "use strict";

  var STORAGE_KEY = "aidea-lab-lang";

  /* Copyright years: "2026" in 2026, then "2026–2027", "2026–2028"... */
  var COPYRIGHT_START = 2026;
  var currentYear = new Date().getFullYear();
  var COPYRIGHT_YEARS = currentYear > COPYRIGHT_START
    ? COPYRIGHT_START + "–" + currentYear
    : String(COPYRIGHT_START);

  var translations = {
    ru: {
      "skip.link": "Перейти к содержимому",
      "nav.about": "Обо мне",
      "nav.portfolio": "Портфолио",
      "nav.contact": "Контакты",
      "nav.back": "Назад",

      "hero.overline": "AI FASHION ART DIRECTOR",
      "hero.firstName": "Юлия",
      "hero.lastName": "Колесникова",
      "hero.taglineLead": "Создаю концепты и AI креативы",
      "hero.taglineRest": "под ДНК вашего бренда для fashion и beauty: от идеи до постпродакшена",
      "hero.cta": "Обсудить проект",
      "hero.portraitAlt": "Портрет Юлии Колесниковой",

      "about.overline": "Обо мне",
      "about.headingLine1": "AI умеет генерировать.",
      "about.headingLine2": "Я умею снимать.",
      "about.p1": "За плечами 10 лет в фотографии и режиссура AI-видео. Я вижу кадр как фотограф, выстраиваю историю как режиссёр и собираю её на актуальных AI-инструментах. На выходе визуал, который выглядит как продуманная реальная съёмка, только без её ограничений.",

      "portfolio.overline": "Видео",
      "portfolio.heading": "Портфолио",
      "portfolio.tagFashion": "Fashion",
      "portfolio.tagBeauty": "Beauty",
      "portfolio.item1Aria": "Открыть видео Fashion",
      "portfolio.item2Aria": "Открыть видео Beauty",
      "portfolio.item3Aria": "Открыть видео Fashion",
      "portfolio.item4Aria": "Открыть видео Beauty",
      "portfolio.modalClose": "Закрыть видео",

      "fashion.videoOverline": "Видео",
      "fashion.photoOverline": "Фотосет",
      "fashion.video1Aria": "Открыть видео Rick Owens",
      "fashion.video2Aria": "Открыть видео Fashion",
      "fashion.video3Aria": "Открыть видео Vivaia",
      "fashion.prevSlide": "Предыдущий",
      "fashion.nextSlide": "Следующий",
      "fashion.openAlbum": "Открыть",
      "fashion.openAlbumAria": "Открыть фотоальбом",
      "fashion.moreHint": "Ещё",

      "beauty.videoOverline": "Видео",
      "beauty.video1Aria": "Открыть видео Beauty",

      "clients.overline": "Клиенты",
      "clients.spbpromptAria": "Питерский Промпт — spbprompt.ru",

      "cta.heading": "Расскажите о своей идее",
      "cta.button": "Обсудить проект",

      "footer.overline": "Контакты",
      "footer.heading": "Открыта к сотрудничеству",
      "footer.note": "* Instagram — продукт компании Meta, признанной экстремистской организацией, деятельность которой запрещена на территории РФ.",
      "footer.copyright": "© {years} aidea lab. Все права защищены."
    },
    en: {
      "skip.link": "Skip to content",
      "nav.about": "About",
      "nav.portfolio": "Portfolio",
      "nav.contact": "Contact",
      "nav.back": "Back",

      "hero.overline": "AI FASHION ART DIRECTOR",
      "hero.firstName": "Yulia",
      "hero.lastName": "Kolesnikova",
      "hero.taglineLead": "I create concepts and AI creatives",
      "hero.taglineRest": "shaped by your brand's DNA for fashion and beauty: from idea to post-production",
      "hero.cta": "Let's talk",
      "hero.portraitAlt": "Portrait of Yulia Kolesnikova",

      "about.overline": "About",
      "about.headingLine1": "AI can generate.",
      "about.headingLine2": "I know how to shoot.",
      "about.p1": "10 years in photography and AI video direction. I see the frame as a photographer, build the story as a director and bring it to life with today's AI tools. The result is visuals that look like a carefully planned real shoot, only without its limitations.",

      "portfolio.overline": "Video",
      "portfolio.heading": "Portfolio",
      "portfolio.tagFashion": "Fashion",
      "portfolio.tagBeauty": "Beauty",
      "portfolio.item1Aria": "Open Fashion video",
      "portfolio.item2Aria": "Open Beauty video",
      "portfolio.item3Aria": "Open Fashion video",
      "portfolio.item4Aria": "Open Beauty video",
      "portfolio.modalClose": "Close video",

      "fashion.videoOverline": "Video",
      "fashion.photoOverline": "Photo set",
      "fashion.video1Aria": "Open Rick Owens video",
      "fashion.video2Aria": "Open Fashion video",
      "fashion.video3Aria": "Open Vivaia video",
      "fashion.prevSlide": "Previous",
      "fashion.nextSlide": "Next",
      "fashion.openAlbum": "Open",
      "fashion.openAlbumAria": "Open photo album",
      "fashion.moreHint": "More",

      "beauty.videoOverline": "Video",
      "beauty.video1Aria": "Open Beauty video",

      "clients.overline": "Clients",
      "clients.spbpromptAria": "Piterskiy Prompt — spbprompt.ru",

      "cta.heading": "Tell me about your idea",
      "cta.button": "Let's talk",

      "footer.overline": "Contact",
      "footer.heading": "Open to collaboration",
      "footer.note": "* Instagram is a product of Meta, an organization recognised as extremist and banned in the Russian Federation.",
      "footer.copyright": "© {years} aidea lab. All rights reserved."
    }
  };

  var titles = {
    ru: {
      main: "aidea lab — AI Video Creator | Юлия Колесникова",
      fashion: "Fashion — aidea lab | Юлия Колесникова",
      beauty: "Beauty — aidea lab | Юлия Колесникова"
    },
    en: {
      main: "aidea lab — AI Video Creator | Yulia Kolesnikova",
      fashion: "Fashion — aidea lab | Yulia Kolesnikova",
      beauty: "Beauty — aidea lab | Yulia Kolesnikova"
    }
  };

  function applyLanguage(lang) {
    var dict = translations[lang];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key].replace("{years}", COPYRIGHT_YEARS);
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var parts = pair.split(":");
        var attr = parts[0].trim();
        var key = parts[1].trim();
        if (dict[key]) {
          el.setAttribute(attr, dict[key]);
        }
      });
    });

    document.documentElement.lang = lang;
    var page = document.documentElement.getAttribute("data-page") || "main";
    document.title = (titles[lang][page] || titles[lang].main);

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage unavailable — ignore */
    }
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  var savedLang = null;
  try {
    savedLang = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    /* localStorage unavailable — ignore */
  }

  if (savedLang === "en" || savedLang === "ru") {
    applyLanguage(savedLang);
  } else {
    /* Default RU markup: only the copyright year needs filling in */
    document.querySelectorAll('[data-i18n="footer.copyright"]').forEach(function (el) {
      el.textContent = translations.ru["footer.copyright"].replace("{years}", COPYRIGHT_YEARS);
    });
  }

  /* Portfolio: play preview video on hover/focus, otherwise show poster */
  document.querySelectorAll(".portfolio-item").forEach(function (item) {
    var video = item.querySelector(".portfolio-item__video");
    if (!video) {
      return;
    }

    var play = function () {
      item.classList.add("is-playing");
      video.play();
    };

    var stop = function () {
      video.pause();
      video.currentTime = 0;
      item.classList.remove("is-playing");
    };

    item.addEventListener("mouseenter", play);
    item.addEventListener("mouseleave", stop);
    item.addEventListener("focus", play);
    item.addEventListener("blur", stop);
  });

  /* Portfolio: open full video in an in-page modal */
  var modal = document.getElementById("video-modal");
  var modalVideo = modal.querySelector(".video-modal__video");

  var openModal = function (src) {
    modal.hidden = false;
    modal.classList.remove("is-loaded");
    document.body.classList.add("has-modal-open");
    modalVideo.src = src;
    modalVideo.load();
    modalVideo.play().catch(function () {
      /* autoplay may be blocked — user can press play in the controls */
    });
  };

  var closeModal = function () {
    modal.hidden = true;
    document.body.classList.remove("has-modal-open");
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
  };

  modalVideo.addEventListener("canplay", function () {
    modal.classList.add("is-loaded");
  });

  modal.querySelectorAll("[data-modal-dismiss]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  var getFullVideoSrc = function (item) {
    var isMobile = window.matchMedia("(max-width: 899px)").matches;
    var mobileSrc = item.getAttribute("data-video-src-mobile");
    return (isMobile && mobileSrc) ? mobileSrc : item.getAttribute("data-video-src");
  };

  document.querySelectorAll(".portfolio-item").forEach(function (item) {
    item.addEventListener("click", function () {
      var src = getFullVideoSrc(item);
      if (src) {
        openModal(src);
      }
    });
  });
})();
