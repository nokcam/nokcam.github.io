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
    "footer.col.project": { ru: "Проект", en: "Project" },
    "footer.col.legal": { ru: "Документы", en: "Legal" },
    "footer.privacy": { ru: "Конфиденциальность", en: "Privacy" },
    "footer.terms": { ru: "Условия использования", en: "Terms of Use" },

    "priv.meta.title": { ru: "nokcam — Политика конфиденциальности", en: "nokcam — Privacy Policy" },
    "priv.meta.desc": {
      ru: "Какие данные обрабатывает nokcam: что остаётся на ваших устройствах, что покидает их и только по вашему выбору, и что изменится с будущими облачными сервисами.",
      en: "What data nokcam handles: what stays on your devices, what leaves them only by your choice, and what changes with future cloud services."
    },
    "priv.h1": { ru: "Политика конфиденциальности", en: "Privacy Policy" },
    "priv.updated": {
      ru: "Обновлено: 22 декабря 2026 г. Применяется к приложению nokcam для Android, программе-хабу для ПК/сервера и сайту nokcam.com.",
      en: "Updated: December 22, 2026. Applies to the nokcam Android app, the desktop/server hub, and the nokcam.com website."
    },
    "priv.intro": {
      ru: "nokcam — открытая система видеонаблюдения с локальным хранением. Она спроектирована так, что для работы не нужен централизованный аккаунт и обязательная облачная подписка. Ниже — честно и по сценариям: что остаётся у вас, что может покинуть устройство и при каких условиях.",
      en: "nokcam is an open, local-first camera system. It is designed so that no central account or mandatory cloud subscription is needed. Below — honestly and scenario by scenario: what stays with you, what can leave the device, and under which conditions."
    },
    "priv.s1.h": { ru: "Что остаётся на ваших устройствах", en: "What stays on your devices" },
    "priv.s1.list": {
      ru: "<li><strong>Видео, аудио и снимки:</strong> все ролики движения, кадры и журнал событий хранятся локально в закрытой области приложения на вашем Android-устройстве или на вашем компьютере/VPS.</li><li><strong>Ключи шифрования и секреты сопряжения:</strong> системный ключ, токен бота, учётные данные точки доступа и SSH-ключи хранятся в зашифрованном хранилище приложения и никогда не попадают в открытые логи.</li><li><strong>Локальный журнал диагностики (diag.jsonl):</strong> ограниченный по размеру технический журнал на каждом устройстве для разбора проблем со сном, сетью и камерой. Токены, пароли, идентификаторы чатов, названия Wi-Fi (SSID), MAC- и IP-адреса маскируются или хешируются до записи.</li>",
      en: "<li><strong>Video, audio, and snapshots:</strong> all motion clips, frames, and the event journal are stored locally in the app's private storage on your Android device or your own computer/VPS.</li><li><strong>Encryption keys and pairing secrets:</strong> the system key, bot token, hotspot credentials, and SSH keys are kept in the app's encrypted storage and never appear in open logs.</li><li><strong>On-device diagnostic log (diag.jsonl):</strong> a size-capped technical log on each device for diagnosing sleep, network, and camera issues. Tokens, passwords, chat IDs, Wi-Fi names (SSIDs), MAC and IP addresses are redacted or hashed before being written.</li>"
    },
    "priv.s2.h": { ru: "Что покидает устройство — и только по вашему выбору", en: "What leaves your device — only by your choice" },
    "priv.s2.p": {
      ru: "У проекта нет централизованного ретранслятора видео и системы аналитики. Данные уходят с устройства только через подключения, которые вы настроили сами:",
      en: "The project runs no central video relay and no analytics backend. Data leaves the device only through integrations you configured yourself:"
    },
    "priv.s2.list": {
      ru: "<li><strong>Уведомления в Telegram:</strong> если вы подключаете бота, тревоги, кадры и ответы на команды отправляются напрямую на серверы Telegram (api.telegram.org) вашим собственным токеном.</li><li><strong>Облачные копии:</strong> если вы добавляете своё хранилище (WebDAV, SMB, S3, Telegram-канал, Google Диск, Dropbox или Яндекс.Диск), копии роликов загружаются напрямую этому провайдеру. Опциональное сквозное шифрование (XChaCha20-Poly1305) использует фразу восстановления из 24 слов, которая хранится только у вас.</li><li><strong>Email-уведомления:</strong> при настройке вашего SMTP-аккаунта (например, Gmail или Яндекс) письма с тревогами идут напрямую через вашего почтового провайдера.</li><li><strong>Вебхуки:</strong> если вы добавляете URL вебхука (Home Assistant, ntfy, Discord, Slack или свой сервер), туда отправляются уведомления о событиях.</li><li><strong>P2P-соединения (iroh):</strong> устройства находят друг друга и соединяются напрямую с шифрованием. Если прямое соединение невозможно, зашифрованный релей пересылает трафик, не имея доступа к содержимому. По умолчанию используются публичные релеи n0; при желании вы переключаетесь на свой релей на своём VPS.</li><li><strong>Временные туннели просмотра:</strong> при открытии ссылки «Вживую» из Telegram без своего VPS поднимается временный HTTPS-туннель (Pinggy или localhost.run) на срок до 30 минут.</li>",
      en: "<li><strong>Telegram alerts:</strong> if you connect a bot, alerts, frames, and command responses go directly to Telegram's servers (api.telegram.org) with your own bot token.</li><li><strong>Cloud backups:</strong> if you add your own storage (WebDAV, SMB, S3, Telegram channel, Google Drive, Dropbox, or Yandex Disk), clip copies are uploaded directly to that provider. Optional end-to-end encryption (XChaCha20-Poly1305) uses a 24-word recovery phrase that only you hold.</li><li><strong>Email alerts:</strong> when you configure your own SMTP account (Gmail, Yandex, and others), alert emails go directly through your mail provider.</li><li><strong>Webhooks:</strong> if you add a webhook URL (Home Assistant, ntfy, Discord, Slack, or a custom endpoint), event notifications are sent there.</li><li><strong>P2P connections (iroh):</strong> devices find each other and connect directly with encryption. When a direct path is impossible, an encrypted relay forwards traffic without access to the payload. Public n0 relays are used by default; you can switch to your own relay on your VPS.</li><li><strong>Temporary live-view tunnels:</strong> opening a live link from Telegram without a VPS raises a temporary HTTPS tunnel (Pinggy or localhost.run) for up to 30 minutes.</li>"
    },
    "priv.s3.h": { ru: "Диагностика и отчёты об ошибках", en: "Diagnostics and bug reports" },
    "priv.s3.p": {
      ru: "nokcam не собирает рекламные идентификаторы, контакты, журналы звонков, текст SMS и точные GPS-координаты для аналитики. Отчёт об ошибке создаётся только вручную: кнопка «Сообщить о проблеме» в настройках собирает архив локально и открывает ваше приложение для отправки — без вашего действия ничего никуда не уходит. Если в будущем появится автоматический анонимный сбор сбоев, он будет строго по выбору пользователя и ограничен моделью устройства, версией Android, классом чипа и кодом ошибки — никогда без IP-адресов, названий сетей и медиа.",
      en: "nokcam does not collect advertising IDs, contacts, call logs, SMS content, or precise GPS coordinates for analytics. A bug report is created only manually: the “Report a bug” button in Settings builds an archive locally and opens your sharing app — nothing is uploaded without your action. If automated anonymous crash reporting ever ships, it will be strictly opt-in and limited to device model, Android version, chip class, and an error code — never IP addresses, network names, or media."
    },
    "priv.s4.h": { ru: "Разрешения Android", en: "Android permissions" },
    "priv.s4.list": {
      ru: "<li><strong>Камера</strong> — для захвата видео и снимков.</li><li><strong>Микрофон</strong> — только если вы включаете запись звука, ночной слух по уровню звука или мегафон.</li><li><strong>Уведомления</strong> — для фонового статуса охраны и полноэкранных тревог.</li><li><strong>Исключение из оптимизации батареи и точные будильники</strong> — чтобы система не прерывала круглосуточную охрану и отложенную постановку.</li><li><strong>Устройства поблизости / Bluetooth</strong> — для офлайн-ретрансляции тревог и обмена ключами аварийной точки доступа между вашими узлами.</li><li><strong>Геолокация</strong> — Android (до версии 12) требует её для чтения имени текущей Wi-Fi-сети и подключения к аварийной точке доступа. nokcam не отслеживает местоположение и не отправляет его на сервер.</li>",
      en: "<li><strong>Camera</strong> — to capture video and snapshots.</li><li><strong>Microphone</strong> — only if you enable audio recording, sound-level night detection, or the megaphone.</li><li><strong>Notifications</strong> — for the background guard status and full-screen incident alerts.</li><li><strong>Battery optimization exemption and exact alarms</strong> — so the system does not interrupt 24/7 guard monitoring or delayed arming.</li><li><strong>Nearby devices / Bluetooth</strong> — for the offline alarm relay and emergency-hotspot key exchange between your own nodes.</li><li><strong>Location</strong> — Android (up to version 12) requires it to read the current Wi-Fi network name or join the emergency hotspot. nokcam does not track your location or send it to a server.</li>"
    },
    "priv.s5.h": { ru: "Сайт nokcam.com", en: "The nokcam.com website" },
    "priv.s5.p": {
      ru: "Сайт не использует cookie для отслеживания и аналитики. Выбор темы и языка сохраняется в локальном хранилище вашего браузера и никуда не отправляется. Мы не ведём рекламу, фингерпринтинг и поведенческую аналитику.",
      en: "The website uses no tracking or analytics cookies. Your theme and language choices are stored in the browser's local storage and never sent anywhere. We run no advertising, fingerprinting, or behavioural analytics."
    },
    "priv.s6.h": { ru: "Будущие сервисы с регистрацией (NokCam Cloud)", en: "Future account services (NokCam Cloud)" },
    "priv.s6.p": {
      ru: "Если мы запустим сервисы с регистрацией (например, синхронизацию аккаунтов между объектами, семейные и бизнес-профили или пробные подписки), у них будут собственные условия, показанные до регистрации. Кратко, без ограничения того, что будет раскрыто при запуске:",
      en: "If we launch services that require registration (for example multi-site account sync, family and business profiles, or trial subscriptions), they will carry their own terms shown before sign-up. In short, and without limiting what is disclosed at launch:"
    },
    "priv.s6.list": {
      ru: "<li>регистрационные данные будут ограничены необходимым минимумом (например, email и хеш пароля);</li><li>платежи будут обрабатывать платёжные провайдеры — <strong>мы не увидим и не храним полные номера карт</strong>;</li><li>вы сможете выгрузить свои данные и удалить аккаунт, а удаление сотрёт серверные данные в обозначенный срок;</li><li>медиапотоки по-прежнему будут идти напрямую между вашими устройствами или через ваш сервер, а не через нашу инфраструктуру.</li>",
      en: "<li>registration data will be limited to the minimum needed (for example, email and a password hash);</li><li>payments will be handled by payment providers — <strong>we will never see or store full card numbers</strong>;</li><li>you will be able to export your data and delete your account, and deletion will remove server-side data within a stated period;</li><li>media streams will keep flowing directly between your devices or through your own server, not our infrastructure.</li>"
    },
    "priv.s7.h": { ru: "Ваш контроль", en: "Your control" },
    "priv.s7.p": {
      ru: "Вы можете в любой момент остановить службу охраны, отозвать любое разрешение, удалить все записи или удалить приложение. Удаление приложения стирает его локальное хранилище. Исходный код открыт — любой может проверить эти утверждения: github.com/nokcam/nokcam.",
      en: "You can stop the guard service, revoke any permission, delete all recordings, or uninstall the app at any time. Uninstalling deletes the app's local storage. The source code is open — anyone can verify these claims: github.com/nokcam/nokcam."
    },
    "priv.s8.h": { ru: "Контакты", en: "Contact" },
    "priv.s8.p": {
      ru: "Вопросы о конфиденциальности и сообщения об уязвимостях: откройте issue на github.com/nokcam/nokcam/issues (пожалуйста, без неотредактированных видео и токенов) или напишите на nokcam.project@gmail.com.",
      en: "Privacy questions and vulnerability reports: open an issue at github.com/nokcam/nokcam/issues (please, no unredacted videos or tokens) or write to nokcam.project@gmail.com."
    },

    "terms.meta.title": { ru: "nokcam — Условия использования", en: "nokcam — Terms of Use" },
    "terms.meta.desc": {
      ru: "Условия использования nokcam: открытое ПО без гарантий защиты, ответственность за оборудование и законное использование, бесплатные функции и возможные платные сервисы.",
      en: "nokcam Terms of Use: open software with no protection guarantees, your hardware and lawful use, free core features and possible paid services."
    },
    "terms.h1": { ru: "Условия использования", en: "Terms of Use" },
    "terms.updated": {
      ru: "Обновлено: 22 декабря 2026 г. Применяется к приложению nokcam для Android, программе-хабу для ПК/сервера, сайту nokcam.com и сервисам nokcam, ссылающимся на эти условия.",
      en: "Updated: December 22, 2026. Applies to the nokcam Android app, the desktop/server hub, the nokcam.com website, and any nokcam services referencing these terms."
    },
    "terms.s1.h": { ru: "1. Что такое nokcam", en: "1. What nokcam is" },
    "terms.s1.p": {
      ru: "nokcam — открытое программное обеспечение, которое превращает ваши собственные Android-устройства в систему домашнего видеонаблюдения. Исходный код опубликован под лицензией <strong>GNU Affero General Public License v3.0</strong>. Вы можете свободно использовать, изучать, изменять и распространять программу на условиях этой лицензии. Имя «nokcam» и логотип — идентификаторы проекта (товарные знаки): лицензия распространяется на код, а не на бренд, и модифицированную сборку нельзя выдавать за официальный продукт nokcam.",
      en: "nokcam is open-source software that turns your own Android devices into a home security camera system. The source code is published under the <strong>GNU Affero General Public License v3.0</strong>. You may freely use, study, modify, and distribute the software under that license. The “nokcam” name and logo are project identifiers (trademarks): the license covers the code, not the brand, and a modified build must not be presented as an official nokcam product."
    },
    "terms.s2.h": { ru: "2. Приложение — инструмент, а не гарантия защиты", en: "2. A tool, not a protection guarantee" },
    "terms.s2.p": {
      ru: "nokcam создан, чтобы <strong>снижать риски и давать спокойствие</strong>: он замечает движение, записывает события, поднимает сирену и уведомляет вас, пока ещё есть время среагировать. Это <strong>не</strong>: гарантия предотвращения или записи проникновения, кражи, пожара или иного происшествия; страхование жизни, здоровья или имущества; служба экстренного реагирования. Такое не может обещать ни одно ПО и ни одна потребительская камера. Физическую безопасность дома и реакцию на тревоги обеспечиваете вы сами.",
      en: "nokcam is built to <strong>reduce risks and give peace of mind</strong>: it notices motion, records events, raises the siren, and notifies you while there is still time to react. It is <strong>not</strong>: a guarantee that a break-in, theft, fire, or other incident will be prevented or recorded; insurance for life, health, or property; an emergency response service. No software or consumer camera can promise that. You remain responsible for the physical security of your home and for reacting to alerts."
    },
    "terms.s3.h": { ru: "3. Ваше оборудование — ваша ответственность", en: "3. Your hardware, your responsibility" },
    "terms.s3.p": {
      ru: "Круглосуточная работа телефона или планшета на зарядке месяцами — режим, под который большинство бытовых устройств не проектировалось. Постоянная нагрузка камеры, кодировщика и сети, повышенная температура и непрерывная зарядка ускоряют износ батареи и в редких случаях могут способствовать выходу оборудования из строя. <strong>Вы используете свои устройства на свой риск:</strong> следуйте рекомендациям производителя и здравому смыслу (качественный зарядный блок, проветриваемое место, исправный аккумулятор). В nokcam есть троттлинг при нагреве и защита батареи, но мы не отвечаем за износ, повреждение или поломку вашего оборудования.",
      en: "Running a phone or tablet 24/7 on a charger for months is a mode most consumer devices were never designed for. Continuous camera, encoder, and network load, elevated temperature, and permanent charge accelerate battery wear and can, in rare cases, contribute to hardware failure. <strong>You use your own devices at your own risk:</strong> follow the manufacturer's guidance and common sense (a quality charger, a ventilated spot, a healthy battery). nokcam includes thermal throttling and battery safeguards, but we are not liable for wear, damage, or failure of your equipment."
    },
    "terms.s4.h": { ru: "4. Только законное использование", en: "4. Lawful use only" },
    "terms.s4.p": {
      ru: "Вы можете использовать nokcam только для наблюдения за помещениями, которыми владеете или на которое у вас есть явное разрешение. Направление камер в места, где люди вправе рассчитывать на уединение — окна соседей, общие зоны домов без согласия жильцов, рабочие места, чужую собственность, — может нарушать местное законодательство и права других людей. Ответственность за это несёте вы.",
      en: "You may use nokcam only to monitor spaces you own or are explicitly authorized to monitor. Pointing cameras at places where people have a reasonable expectation of privacy — neighbours' windows, shared areas without residents' consent, workplaces, other people's property — may violate local law and the rights of others. That responsibility is yours."
    },
    "terms.s5.h": { ru: "5. Бесплатные функции и платные сервисы", en: "5. Free features and paid services" },
    "terms.s5.p": {
      ru: "Приложение nokcam и его основные функции (локальная запись, детектор движения, сирена, P2P между вашими устройствами, уведомления через вашего бота, установка собственного сервера) <strong>бесплатны: без ограничения числа устройств и без обязательной подписки</strong>. Проект может предлагать <strong>дополнительные платные сервисы</strong> — например, размещённую координацию аккаунтов (синхронизация объектов, семейные и бизнес-профили), управляемую инфраструктуру или поддержку для бизнеса. Платные сервисы регулируются собственными условиями и ценами, раскрываемыми до покупки. Для базовой локальной работы платить не потребуется никогда.",
      en: "The nokcam app and its core features (local recording, motion detection, siren, P2P between your devices, notifications through your own bot, self-hosted server setup) are <strong>free: no device limit and no mandatory subscription</strong>. The project may offer <strong>additional paid services</strong> — for example hosted account coordination (multi-site sync, family and business profiles), managed infrastructure, or business support. Paid services are governed by their own terms and pricing disclosed before purchase. Basic local operation will never require payment."
    },
    "terms.s6.h": { ru: "6. Без гарантий", en: "6. No warranty" },
    "terms.s6.p": {
      ru: "Программа предоставляется <strong>«как есть»</strong>, без каких-либо гарантий, явных или подразумеваемых, включая товарную пригодность, пригодность для конкретной цели и ненарушение прав третьих лиц. Мы не гарантируем бесперебойную работу, отсутствие ошибок и регистрацию каждого события: пропущенные тревоги возможны всегда (разрядившаяся батарея, обновление системы, обрыв сети, закрытый объектив).",
      en: "The software is provided <strong>“as is”</strong>, without warranty of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement. We do not warrant uninterrupted operation, error-free behaviour, or that every event will be recorded: missed alerts are always possible (a dead battery, a system update, a network outage, a covered lens)."
    },
    "terms.s7.h": { ru: "7. Ограничение ответственности", en: "7. Limitation of liability" },
    "terms.s7.p": {
      ru: "В максимальной степени, разрешённой законом, проект nokcam и его участники <strong>не несут ответственности</strong> за любой косвенный, случайный, специальный или последующий ущерб — включая упущенную выгоду, утрату данных, утрату имущества, кражу или иной ущерб любого рода — возникший из использования или невозможности использования программы, даже если о такой возможности было сообщено. Весь риск использования остаётся на вас.",
      en: "To the maximum extent permitted by law, the nokcam project and its contributors are <strong>not liable</strong> for any indirect, incidental, special, or consequential damages — including lost profits, lost data, property loss, theft, or any other damage — arising from the use or inability to use the software, even if advised of the possibility. The entire risk of use remains with you."
    },
    "terms.s8.h": { ru: "8. Ваши данные и сторонние сервисы", en: "8. Your data and third-party services" },
    "terms.s8.p": {
      ru: "nokcam работает локально в первую очередь. Что остаётся на устройствах, что может их покидать и при каких условиях — описано в <a href=\"privacy.html\">Политике конфиденциальности</a>. Когда вы направляете уведомления через Telegram, свой SMTP, своё облачное хранилище или сторонние туннели, ваши отношения с этими сервисами регулируются их собственными условиями.",
      en: "nokcam is local-first. What stays on your devices, what can leave them, and under which conditions is described in the <a href=\"privacy.html\">Privacy Policy</a>. When you route alerts through Telegram, your own SMTP, your own cloud storage, or third-party tunnels, your relationship with those providers is governed by their own terms."
    },
    "terms.s9.h": { ru: "9. Изменение условий", en: "9. Changes to these terms" },
    "terms.s9.p": {
      ru: "Мы можем обновлять эти условия по мере развития проекта (например, при запуске платных сервисов). Дата сверху — последняя редакция. Продолжая использовать программу после изменений, вы принимаете новую редакцию. Существенные изменения будут отмечены в репозитории и на сайте.",
      en: "We may update these terms as the project evolves (for example, when paid services launch). The date above is the latest revision. Continuing to use the software after changes means you accept the updated terms. Material changes will be noted in the repository and on the website."
    },
    "terms.s10.h": { ru: "10. Контакты", en: "10. Contact" },
    "terms.s10.p": {
      ru: "Вопросы об условиях: откройте issue на github.com/nokcam/nokcam/issues или напишите на nokcam.project@gmail.com.",
      en: "Questions about these terms: open an issue at github.com/nokcam/nokcam/issues or write to nokcam.project@gmail.com."
    }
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
    var metaKey = document.body ? document.body.getAttribute("data-meta-key") : null;
    var titleKey = metaKey ? metaKey + ".title" : "meta.title";
    var descKey = metaKey ? metaKey + ".desc" : "meta.desc";
    if (T[titleKey] && T[titleKey][lang]) {
      document.title = T[titleKey][lang];
    }
    var descNode = document.querySelector("meta[name='description']");
    if (descNode && T[descKey] && T[descKey][lang]) {
      descNode.setAttribute("content", T[descKey][lang]);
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
