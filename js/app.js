/* ===== Restaurant Adventure – app start =====
 * Category switching, restaurant name, Japanese toggle (Step 1),
 * ordering (Step 3), pronunciation and English Practice (Step 4).
 */
(function () {
  var DEFAULT_NAME = "My Restaurant";
  var K = RA.storage.KEYS;

  var nameInput   = document.getElementById("restaurantNameInput");
  var jaToggle    = document.getElementById("jaToggle");
  var practiceToggle = document.getElementById("practiceToggle");
  var categoryNav = document.getElementById("categoryNav");
  var menuPanel   = document.getElementById("menuPanel");
  var cardGrid    = document.getElementById("cardGrid");
  var menuTitle   = document.getElementById("menuTitle");
  var menuTitleJa = document.getElementById("menuTitleJa");
  var menuCount   = document.getElementById("menuCount");
  var toastEl     = document.getElementById("toast");

  var activeCategoryId = RA.CATEGORIES[0].id;

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  RA.toast = toast;

  /* ---------- Restaurant name ---------- */
  function applyName(name) {
    document.title = name + " – Restaurant Adventure";
  }

  function initName() {
    var saved = RA.storage.get(K.restaurantName, DEFAULT_NAME);
    nameInput.value = saved;
    applyName(saved);

    nameInput.addEventListener("input", function () {
      var name = nameInput.value.trim();
      if (name) {
        RA.storage.set(K.restaurantName, name);
        applyName(name);
      }
    });

    nameInput.addEventListener("blur", function () {
      var name = nameInput.value.trim();
      if (!name) {
        name = DEFAULT_NAME;
        RA.storage.set(K.restaurantName, name);
      }
      nameInput.value = name;
      applyName(name);
    });

    nameInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") nameInput.blur();
    });

    nameInput.addEventListener("focus", function () {
      if (nameInput.value === DEFAULT_NAME) nameInput.select();
    });
  }

  /* ---------- Japanese toggle (OFF by default) ---------- */
  function setJapanese(on) {
    document.body.classList.toggle("show-ja", on);
    jaToggle.setAttribute("aria-checked", on ? "true" : "false");
    jaToggle.querySelector(".ja-state").textContent = on ? "ON" : "OFF";
    RA.storage.set(K.showJapanese, on ? "1" : "0");
  }

  function initJapanese() {
    setJapanese(RA.storage.get(K.showJapanese, "0") === "1");
    jaToggle.addEventListener("click", function () {
      setJapanese(jaToggle.getAttribute("aria-checked") !== "true");
    });
  }

  /* ---------- English Practice toggle (OFF by default) ---------- */
  function setPractice(on) {
    document.body.classList.toggle("practice-on", on);
    practiceToggle.setAttribute("aria-checked", on ? "true" : "false");
    practiceToggle.querySelector(".toggle-state").textContent = on ? "ON" : "OFF";
    RA.storage.set(K.englishPractice, on ? "1" : "0");
  }

  function initPractice() {
    setPractice(RA.storage.get(K.englishPractice, "0") === "1");
    practiceToggle.addEventListener("click", function () {
      setPractice(practiceToggle.getAttribute("aria-checked") !== "true");
    });
    RA.practice.init();
  }

  /* ---------- Categories + cards ---------- */
  function showCategory(id) {
    var cat = RA.CATEGORIES.filter(function (c) { return c.id === id; })[0];
    if (!cat) return;
    activeCategoryId = id;

    RA.menuView.renderCategories(categoryNav, id);
    menuTitle.textContent = cat.en;
    menuTitleJa.textContent = cat.ja;
    var n = RA.menuView.renderCards(cardGrid, cat);
    menuCount.textContent = n + " items";
    menuPanel.scrollTop = 0;
  }

  function findItem(id) {
    return (RA.MENU_ITEMS || []).filter(function (i) { return i.id === id; })[0];
  }

  function initMenu() {
    categoryNav.addEventListener("click", function (e) {
      var btn = e.target.closest(".cat-btn");
      if (btn && btn.getAttribute("data-category") !== activeCategoryId) {
        showCategory(btn.getAttribute("data-category"));
      }
    });

    cardGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-action]");
      if (!btn) return;
      var action = btn.getAttribute("data-action");
      if (action === "add") {
        RA.order.add(btn.getAttribute("data-id"));
        btn.classList.remove("added");
        void btn.offsetWidth;            // restart the tap animation
        btn.classList.add("added");
      }
      if (action === "speak") {
        var item = findItem(btn.getAttribute("data-id"));
        if (item) RA.speech.speak(item.en, btn);   // food name only
      }
    });

    showCategory(activeCategoryId);
  }

  /* ---------- Order panel ---------- */
  function initOrder() {
    RA.orderView.init();
  }

  /* ---------- Start ---------- */
  RA.icons.render(document);
  initName();
  initJapanese();
  initMenu();
  initOrder();
  initPractice();
})();
