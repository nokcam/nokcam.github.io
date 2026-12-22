/* nokcam site — strict ES5: theme/lang toggles, i18n, soft scroll reveal */
(function () {
  "use strict";

  /* mark JS as available so CSS can safely hide reveal targets */
  document.documentElement.className += " js";

  var LANG_KEY = "nksite-lang";
  var THEME_KEY = "nksite-theme";

  var T = {
    "meta.title": {
      ru: "nokcam: старый телефон становится охранной камерой",
      en: "nokcam: turn an old phone into a security camera"
    },
    "meta.desc": {
      ru: "Открытое приложение, которое превращает лишний Android в охранную камеру с детектором движения, сиреной и уведомлениями. Без подписки и облака.",
      en: "Open app that turns a spare Android into a security camera with motion detection, siren and alerts. No subscription, no cloud."
    },
    "nav.features": { ru: "Возможности", en: "Features" },
    "nav.how": { ru: "Как это работает", en: "How it works" },
    "nav.faq": { ru: "Вопросы", en: "FAQ" },
    "nav.github": { ru: "GitHub", en: "GitHub" },

    "hero.title": {
      ru: "Старый телефон становится охранной камерой",
      en: "Your old phone becomes a security camera"
    },
    "hero.sub": {
      ru: "nokcam превращает лишний Android в камеру наблюдения с детектором движения, сиреной и уведомлениями. Приложение бесплатно: данные остаются у вас.",
      en: "nokcam turns a spare Android into a surveillance camera with motion detection, siren and alerts. The app is free: your data stays with you."
    },
    "hero.cta.primary": { ru: "Скачать APK", en: "Download APK" },
    "hero.cta.secondary": { ru: "Исходный код", en: "Source code" },
    "hero.note": {
      ru: "Приложение бесплатно и с открытым кодом. Сервер не обязателен.",
      en: "The app is free and open source. A server is optional."
    },
    "hero.cap": { ru: "Интерфейс приложения", en: "App interface" },
    "alt.guard": { ru: "Экран приложения nokcam: охрана, плитки камер", en: "nokcam app screen: guard, camera tiles" },
    "alt.events": { ru: "Экран событий nokcam", en: "nokcam events screen" },

    "strip.opensource": { ru: "Открытый код", en: "Open source" },
    "strip.nosub": { ru: "Бесплатно, без обязательной подписки", en: "Free, no mandatory subscription" },
    "strip.local": { ru: "Данные хранятся у вас дома", en: "Data stays in your home" },

    "features.h2": { ru: "Что умеет", en: "What it does" },
    "features.lead": {
      ru: "Всё необходимое для домашнего наблюдения, без лишнего.",
      en: "Everything needed for home watch, nothing extra."
    },
    "features.zones.t": { ru: "Зоны «не следить»", en: "Ignore zones" },
    "features.zones.p": {
      ru: "Закрасьте окно с деревом, аквариум или дорогу: движение там не будет вызывать тревогу.",
      en: "Mask out a window with a tree, an aquarium or a road: motion there will not raise an alarm."
    },
    "features.zones.c1": { ru: "Окно с деревом", en: "Tree by the window" },
    "features.zones.c2": { ru: "Аквариум", en: "Aquarium" },
    "features.zones.c3": { ru: "Дорога за окном", en: "Road outside" },
    "features.night.t": { ru: "Ночной режим", en: "Night mode" },
    "features.night.p": {
      ru: "Следит в темноте, подсвечивает сцену вспышкой при событии, бережно к батарее.",
      en: "Watches in the dark, lights the scene with the flash on an event, gentle on battery."
    },
    "features.siren.t": { ru: "Сирена, мегафон, голосовые", en: "Siren, megaphone, voice" },
    "features.siren.p": {
      ru: "Отпугните незваного гостя звуком, скажите голосом через камеру или оставьте голосовое.",
      en: "Scare off an intruder with sound, speak through the camera live or leave a voice message."
    },
    "features.events.t": { ru: "Снимки и записи по событиям", en: "Event snapshots and clips" },
    "features.events.p": {
      ru: "Каждое событие: кадр, короткая запись, журнал. Понятно, что случилось и где.",
      en: "Every event: a frame, a short clip, a journal. Clear what happened and where."
    },
    "features.telegram.t": { ru: "Уведомления в Telegram", en: "Telegram alerts" },
    "features.telegram.p": {
      ru: "Тревога приходит вам и близким с кадром. Доступ без установки приложения.",
      en: "Alarms reach you and your family with a frame. Access without installing the app."
    },
    "features.multi.t": { ru: "Несколько устройств и зон", en: "Many devices and zones" },
    "features.multi.p": {
      ru: "Квартира, дача, гараж: объединяйте камеры в зоны и управляйте всем с одного экрана.",
      en: "Flat, cottage, garage: group cameras into zones and control everything from one screen."
    },
    "features.local.t": { ru: "Работает без интернета", en: "Works without internet" },
    "features.local.p": {
      ru: "Дома устройства общаются по локальной сети напрямую. Сирена, записи и журнал работают без интернета. Для уведомлений и просмотра издалека интернет нужен: есть куда отправлять.",
      en: "At home devices talk over the local network directly. Siren, recordings and the journal work without internet. Alerts and remote viewing need internet: there must be somewhere to send them."
    },
    "features.shot.cap": { ru: "Лента событий с кадрами", en: "Event feed with frames" },

    "how.h2": { ru: "Как это работает", en: "How it works" },
    "how.lead": {
      ru: "Три шага, и лежавший в ящике телефон снова на службе.",
      en: "Three steps and the phone in your drawer is back on duty."
    },
    "how.s1.t": { ru: "Установите на старый телефон", en: "Install on the old phone" },
    "how.s1.p": { ru: "Android 7.0 или новее. Мастер первого запуска проведёт за пару минут.", en: "Android 7.0 or newer. The first-run wizard takes a couple of minutes." },
    "how.s2.t": { ru: "Поставьте на место", en: "Place it on the spot" },
    "how.s2.p": { ru: "Выберите ракурс, зону обзора и зоны «не следить». Подключите зарядку.", en: "Pick the angle, the view and the ignore zones. Keep it on charge." },
    "how.s3.t": { ru: "Включите охрану", en: "Arm it" },
    "how.s3.p": { ru: "Одна кнопка на вашем телефоне. Уведомления придут, когда что-то случится.", en: "One button on your phone. Alerts arrive when something happens." },

    "honest.h2": { ru: "Честно о возможностях", en: "Honest limitations" },
    "honest.lead": {
      ru: "Мы не обещаем чудес. Вот чего nokcam пока не умеет.",
      en: "We do not promise miracles. Here is what nokcam cannot do yet."
    },
    "honest.1": {
      ru: "<strong>Не защищает от кражи самого телефона.</strong> Система фиксирует проникновение и заранее отправляет уведомления со снимками, но физически удержать устройство не может.",
      en: "<strong>It cannot protect the phone itself from being stolen.</strong> The system records the intrusion and sends alerts with frames in advance, but it cannot physically hold the device."
    },
    "honest.2": {
      ru: "<strong>Качество картинки зависит от камеры старого телефона.</strong> Это не профессиональная IP-камера: в темноте и на дальних дистанциях видно хуже.",
      en: "<strong>Image quality depends on the old phone camera.</strong> This is not a professional IP camera: darker scenes and long distances look worse."
    },
    "honest.3": {
      ru: "<strong>Локальный ИИ-фильтр «человек или питомец» экспериментальный</strong> и по умолчанию выключен. Точность на живых питомцах не проверена.",
      en: "<strong>The on-device AI filter (person or pet) is experimental</strong> and off by default. Accuracy with real pets is unverified."
    },
    "honest.4": {
      ru: "<strong>Для просмотра издалека удобнее всего свой сервер (VPS).</strong> Для работы дома он не нужен совсем.",
      en: "<strong>Remote viewing works best with your own server (VPS).</strong> For use at home you do not need one at all."
    },

    "shots.h2": { ru: "Интерфейс", en: "Interface" },
    "shots.lead": {
      ru: "Тёмная и светлая темы. Начинаем с русского и английского, список языков будет расти.",
      en: "Dark and light themes. We start with Russian and English; more languages are coming."
    },
    "shots.1.cap": { ru: "Охрана: все камеры", en: "Guard: all cameras" },
    "shots.2.cap": { ru: "Карточка камеры", en: "Camera card" },
    "shots.3.cap": { ru: "События и реакция", en: "Events and response" },
    "shots.4.cap": { ru: "Настройки", en: "Settings" },
    "shots.5.cap": { ru: "Экран блокировки устройства", en: "Device lock screen" },
    "shots.6.cap": { ru: "Светлая тема", en: "Light theme" },

    "faq.h2": { ru: "Вопросы", en: "Questions" },
    "faq.lead": {
      ru: "Коротко о главном. Подробности: в репозитории.",
      en: "Short answers to the big ones. Details live in the repository."
    },
    "faq.q1": { ru: "Сколько это стоит?", en: "How much does it cost?" },
    "faq.a1": {
      ru: "Приложение бесплатно и с открытым кодом, платить за него не нужно. Планируются платные серверные решения для тех, кто хочет доступ издалека без возни с собственным сервером, и отдельные предложения для бизнеса. Для работы дома они не нужны.",
      en: "The app is free and open source, there is nothing to pay for it. Paid server solutions are planned for those who want remote access without running their own server, plus separate offerings for business. Neither is needed for use at home."
    },
    "faq.q2": { ru: "Какой телефон подойдёт?", en: "Which phone works?" },
    "faq.a2": {
      ru: "Android 7.0 и новее. Лучше всего: постоянно включённый телефон с исправной камерой, на зарядке, в зоне Wi-Fi.",
      en: "Android 7.0 and newer. Best: a phone that stays on, with a working camera, on charge, within Wi-Fi."
    },
    "faq.q3": { ru: "Нужен ли интернет?", en: "Do I need internet?" },
    "faq.a3": {
      ru: "Для работы дома нет: устройства общаются по локальной сети напрямую. Интернет нужен для уведомлений и просмотра издалека.",
      en: "Not at home: devices talk directly over the local network. Internet is needed for alerts and remote viewing."
    },
    "faq.q4": { ru: "Насколько это безопасно?", en: "How secure is it?" },
    "faq.a4": {
      ru: "Код открыт и может быть проверен кем угодно. Ключи хранятся в защищённом хранилище телефона, данные не проходят через чужие серверы. Канал между устройствами зашифрован.",
      en: "The code is open for anyone to audit. Keys live in the phone secure storage, data never passes through third-party servers. The channel between devices is encrypted."
    },
    "faq.q5": { ru: "Что если злоумышленник выключит или заберёт телефон?", en: "What if an intruder switches off or takes the phone?" },
    "faq.a5": {
      ru: "nokcam фиксирует вскрытие и записывает доказательства. Если у устройства есть выход в сеть, или рядом есть устройство с выходом в сеть, оно заранее отправит вам уведомления и снимки. Физически удержать телефон не может, как и любая камера наблюдения.",
      en: "nokcam records tampering and keeps evidence. If the device has a network connection, or a nearby device does, it sends you alerts and frames in advance. It cannot physically hold the phone, like any surveillance camera."
    },
    "faq.q6": { ru: "Где скачать?", en: "Where do I download it?" },
    "faq.a6": {
      ru: "В разделе релизов на GitHub. Появление в магазинах приложений анонсируем там же.",
      en: "In the releases section on GitHub. Store listings will be announced there."
    },

    "dl.h2": { ru: "Попробуйте сегодня", en: "Try it today" },
    "dl.p": {
      ru: "Найдите старый телефон, установите nokcam, поставьте на охрану. Вечером уже смотрите, что происходит дома.",
      en: "Find an old phone, install nokcam, arm it. By evening you are watching over your home."
    },
    "dl.cta": { ru: "Скачать APK с GitHub", en: "Download APK from GitHub" },
    "dl.side": {
      ru: "Открытый код: вы можете проверить, что внутри, и собрать приложение самостоятельно. Появление в магазинах приложений объявим позже.",
      en: "Open source: you can audit what is inside and build the app yourself. Store listings will be announced later."
    },

    "footer.rights": { ru: "© nokcam. Открытый код.", en: "© nokcam. Open source." },
    "footer.issues": { ru: "Вопросы и поддержка", en: "Issues and support" },
    "footer.slogan": {
      ru: "Старый друг снова на посту.",
      en: "An old friend back on duty."
    },
    "footer.contact": { ru: "Написать нам", en: "Contact us" },
    "footer.copied": { ru: "Адрес скопирован в буфер обмена", en: "Address copied to clipboard" },
    "footer.col.product": { ru: "Продукт", en: "Product" },
    "footer.col.project": { ru: "Проект", en: "Project" }
  };

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode: keep in memory */ }
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function applyLang(lang) {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (T[key] && T[key][lang]) {
        nodes[i].innerHTML = T[key][lang];
      }
    }
    document.documentElement.setAttribute("lang", lang === "ru" ? "ru" : "en");
    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var a = 0; a < altNodes.length; a++) {
      var altKey = altNodes[a].getAttribute("data-i18n-alt");
      if (T[altKey] && T[altKey][lang]) {
        altNodes[a].setAttribute("alt", T[altKey][lang]);
      }
    }
    if (T["meta.title"] && T["meta.title"][lang]) {
      document.title = T["meta.title"][lang];
    }
    var descNode = document.querySelector("meta[name='description']");
    if (descNode && T["meta.desc"] && T["meta.desc"][lang]) {
      descNode.setAttribute("content", T["meta.desc"][lang]);
    }
    var imgNodes = document.querySelectorAll("[data-img-ru]");
    for (var m = 0; m < imgNodes.length; m++) {
      imgNodes[m].setAttribute("src", lang === "en" ? imgNodes[m].getAttribute("data-img-en") : imgNodes[m].getAttribute("data-img-ru"));
    }
    var langBtn = document.getElementById("langToggle");
    if (langBtn) { langBtn.textContent = lang === "ru" ? "EN" : "RU"; }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector("meta[name='theme-color']");
    if (meta) { meta.setAttribute("content", theme === "light" ? "#FAFAF9" : "#050506"); }
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  function initReveal() {
    var nodes = document.querySelectorAll(".nk-reveal");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < nodes.length; i++) { nodes[i].classList.add("is-in"); }
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add("is-in");
          io.unobserve(entries[j].target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    for (var k = 0; k < nodes.length; k++) { io.observe(nodes[k]); }
  }

  function initFilm() {
    var wrap = document.querySelector(".site-film-wrap");
    if (!wrap) { return; }
    var film = wrap.querySelector(".site-film");
    var prev = wrap.querySelector(".site-film-prev");
    var next = wrap.querySelector(".site-film-next");
    if (!film) { return; }

    function step() {
      var fig = film.querySelector("figure");
      return fig ? fig.clientWidth + 16 : 320;
    }

    function update() {
      var max = film.scrollWidth - film.clientWidth;
      var x = film.scrollLeft;
      if (prev) {
        if (x > 4) { prev.classList.add("is-show"); } else { prev.classList.remove("is-show"); }
      }
      if (next) {
        if (x < max - 4) { next.classList.add("is-show"); } else { next.classList.remove("is-show"); }
      }
    }

    function scrollByStep(dir) {
      var delta = step() * dir;
      if (typeof film.scrollBy === "function") {
        try {
          film.scrollBy({ left: delta, behavior: "smooth" });
          return;
        } catch (e1) { /* older engines: fall through */ }
      }
      film.scrollLeft = film.scrollLeft + delta;
    }

    if (prev) { prev.onclick = function () { scrollByStep(-1); }; }
    if (next) { next.onclick = function () { scrollByStep(1); }; }
    film.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    update();
  }

  /* click on the contact link: also copy the address, because many systems
     have no mail client behind mailto: and the click then looks dead */
  function initContactCopy(lang) {
    var link = document.querySelector("a[data-i18n='footer.contact']");
    if (!link) { return; }
    link.addEventListener("click", function () {
      var addr = "nokcam.project@gmail.com";
      function toast() {
        var t = document.createElement("div");
        t.className = "site-toast";
        t.textContent = T["footer.copied"] && T["footer.copied"][lang] ? T["footer.copied"][lang] : addr;
        document.body.appendChild(t);
        setTimeout(function () { t.classList.add("is-in"); }, 16);
        setTimeout(function () {
          t.classList.remove("is-in");
          setTimeout(function () { if (t.parentNode) { t.parentNode.removeChild(t); } }, 300);
        }, 2200);
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).then(toast, toast);
        } else {
          var ta = document.createElement("textarea");
          ta.value = addr;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e0) { /* best effort */ }
          document.body.removeChild(ta);
          toast();
        }
      } catch (e) { toast(); }
    });
  }

  function init() {
    var storedLang = read(LANG_KEY);
    var lang = storedLang === "en" ? "en" : "ru";
    var storedTheme = read(THEME_KEY);
    var theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : "dark";

    applyLang(lang);
    applyTheme(theme);

    var langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.onclick = function () {
        lang = lang === "ru" ? "en" : "ru";
        store(LANG_KEY, lang);
        applyLang(lang);
      };
    }
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.onclick = function () {
        theme = theme === "dark" ? "light" : "dark";
        store(THEME_KEY, theme);
        applyTheme(theme);
      };
    }
    initReveal();
    initFilm();
    initContactCopy(lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
