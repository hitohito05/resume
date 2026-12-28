// Переключение светлой/тёмной темы с сохранением выбора
(function () {
  const html = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const STORAGE_KEY = "resume-theme";

  // Восстанавливаем сохранённую тему; если выбора нет — тёмная по умолчанию
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") {
    html.setAttribute("data-theme", saved);
  } else {
    html.setAttribute("data-theme", "dark");
  }

  toggle.addEventListener("click", function () {
    const next =
      html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEY, next);
  });
})();

// Раскрытие карточек проектов по тапу на тач-устройствах (:hover там не работает)
(function () {
  const cards = document.querySelectorAll(".project-card");
  if (!cards.length) return;

  // Класс .is-open переключает раскрытое состояние (стили — в style.css)
  function handleTap(event) {
    // Клики по ссылкам внутри карточки («Посмотреть код →») не перехватываем
    if (event.target.closest("a")) return;
    event.currentTarget.classList.toggle("is-open");
  }

  function bind() {
    cards.forEach(function (card) {
      card.addEventListener("click", handleTap);
    });
  }

  // Класс .is-open выставляем только на тач-устройствах, чтобы не мешать :hover на десктопе
  const touchQuery = window.matchMedia("(hover: none)");

  function applyMode() {
    if (touchQuery.matches) {
      bind();
    } else {
      cards.forEach(function (card) {
        card.classList.remove("is-open");
      });
    }
  }

  // Реагируем на смену типа устройства (например, подключили мышь к планшету)
  if (typeof touchQuery.addEventListener === "function") {
    touchQuery.addEventListener("change", applyMode);
  }

  applyMode();
})();

// Плавное появление секций при скролле (fade-in + translateY)
(function () {
  const sections = document.querySelectorAll("main .section");

  // Если IntersectionObserver не поддерживается — просто показываем всё
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  sections.forEach(function (section) {
    section.classList.add("reveal");
    observer.observe(section);
  });
})();