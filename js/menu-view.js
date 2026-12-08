/* ===== Restaurant Adventure – menu view =====
 * Draws the category buttons and the food cards.
 * Uses RA.MENU_ITEMS when a category has real items; otherwise shows
 * clearly labeled placeholder cards (no invented food).
 */
window.RA = window.RA || {};

RA.menuView = (function () {

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name) {
    var span = el("span");
    span.setAttribute("data-icon", name);
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = RA.icons.svg(name);
    return span;
  }

  function formatPrice(price) {
    return typeof price === "number" ? "¥" + price.toLocaleString("ja-JP") : "¥ ---";
  }

  function itemsFor(category) {
    if (category.countryId) return RA.WORLD.itemsFor(category.countryId);
    var real = (RA.MENU_ITEMS || []).filter(function (item) {
      return item.category === category.id;
    });
    if (real.length) return real;

    var placeholders = [];
    for (var i = 1; i <= category.count; i++) {
      placeholders.push({
        id: category.id + "-placeholder-" + i,
        category: category.id,
        en: "Menu Item " + i,
        ja: "（日本語名）",
        price: null,
        placeholder: true
      });
    }
    return placeholders;
  }

  /* ---------- Category buttons ---------- */
  function renderCategories(container, activeId) {
    container.innerHTML = "";
    RA.CATEGORIES.concat([RA.WORLD.category]).forEach(function (cat) {
      var btn = el("button", "cat-btn" + (cat.id === activeId ? " active" : ""));
      btn.type = "button";
      btn.setAttribute("data-category", cat.id);
      btn.setAttribute("aria-pressed", cat.id === activeId ? "true" : "false");

      var label = el("span", "cat-label");
      label.appendChild(el("span", "", cat.id === "world" ? "World Menu" : cat.en));
      label.appendChild(el("span", "ja", cat.ja));
      btn.appendChild(label);
      btn.appendChild(el("span", "count", String(cat.count)));

      container.appendChild(btn);
    });
  }

  function renderWorldNav(container, country) {
    container.replaceChildren();
    if (country) {
      var back = el("button", "world-back", "← All countries");
      back.type = "button";
      back.setAttribute("data-world-country", "");
      back.appendChild(el("span", "ja", "すべての国"));
      container.appendChild(back);
      return;
    }
    var intro = el("p", "world-intro", "Choose a country to see its dishes and desserts.");
    intro.appendChild(el("span", "ja", "国をえらんで、料理やデザートを見てみよう。"));
    container.appendChild(intro);
    var grid = el("div", "world-country-grid");
    RA.WORLD.countries.forEach(function (c) {
      var btn = el("button", "world-country world-" + c.theme);
      btn.type = "button";
      btn.setAttribute("data-world-country", c.id);
      var flag = el("span", "world-flag", c.flag);
      flag.setAttribute("aria-hidden", "true");
      btn.appendChild(flag);
      btn.appendChild(el("strong", "world-country-label", c.en));
      btn.appendChild(el("span", "ja", c.ja));
      btn.appendChild(el("span", "world-country-count", RA.WORLD.itemsFor(c.id).length + " items"));
      grid.appendChild(btn);
    });
    container.appendChild(grid);
  }

  /* ---------- Photo ---------- */
  function photoPlaceholder() {
    var ph = el("div", "photo-placeholder");
    ph.appendChild(icon("photo"));
    ph.appendChild(el("span", "", "Photo coming soon"));
    return ph;
  }

  function photosReady(categoryId) {
    var cat = RA.CATEGORIES.filter(function (c) { return c.id === categoryId; })[0];
    return !!(cat && cat.photosReady);
  }

  function renderPhoto(item) {
    var box = el("div", "food-photo");
    if (item.countryId) {
      var country = RA.WORLD.countryById[item.countryId];
      function illustration() {
        box.classList.add("world-illustration", "world-" + country.theme);
        var art = el("span", "world-food-symbol", item.icon);
        art.setAttribute("aria-hidden", "true");
        box.appendChild(art);
      }
      if (item.image) {
        var worldImage = el("img");
        worldImage.alt = item.en; worldImage.width = 600; worldImage.height = 450;
        worldImage.loading = "lazy"; worldImage.decoding = "async";
        worldImage.onerror = function () { worldImage.remove(); illustration(); };
        worldImage.src = item.image; box.appendChild(worldImage);
      } else illustration();
      return box;
    }
    if (item.image && !item.placeholder && photosReady(item.category)) {
      var img = document.createElement("img");
      img.src = item.image;
      img.alt = item.en;
      img.width = 600;
      img.height = 450;
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = function () {
        img.remove();
        box.appendChild(photoPlaceholder());
      };
      box.appendChild(img);
    } else {
      box.appendChild(photoPlaceholder());
    }
    return box;
  }

  /* ---------- Food card ---------- */
  function renderCard(item) {
    var card = el("article", "food-card");
    card.setAttribute("data-id", item.id);

    if (item.countryId) card.classList.add("world-food-card");
    card.appendChild(renderPhoto(item));

    var body = el("div", "food-body");

    var nameRow = el("div", "food-name-row");
    var names = el("div");
    names.appendChild(el("div", "food-name", item.en));
    names.appendChild(el("div", "ja", item.ja));
    if (item.includes) names.appendChild(el("div", "food-includes", item.includes));
    nameRow.appendChild(names);

    var speak = el("button", "speak-btn");
    speak.type = "button";
    speak.setAttribute("data-action", "speak");
    speak.setAttribute("data-id", item.id);
    speak.setAttribute("aria-label", "Listen: " + item.en);
    speak.appendChild(icon("speaker"));
    nameRow.appendChild(speak);
    body.appendChild(nameRow);
    if (item.description) {
      if (item.kind === "dessert") {
        var tag = el("span", "world-tag", "Dessert");
        tag.appendChild(el("span", "ja", "デザート"));
        body.appendChild(tag);
      }
      body.appendChild(el("p", "world-description", item.description));
    }

    var bottom = el("div", "food-bottom");
    bottom.appendChild(el("span", "price", formatPrice(item.price)));

    var add = el("button", "add-btn");
    add.type = "button";
    add.setAttribute("data-action", "add");
    add.setAttribute("data-id", item.id);
    add.setAttribute("aria-label", "Add " + item.en);
    add.appendChild(icon("plus"));
    add.appendChild(el("span", "", "Add"));
    bottom.appendChild(add);

    body.appendChild(bottom);
    card.appendChild(body);
    return card;
  }

  function renderCards(grid, category) {
    var items = itemsFor(category);
    var frag = document.createDocumentFragment();
    items.forEach(function (item) { frag.appendChild(renderCard(item)); });
    grid.innerHTML = "";
    grid.appendChild(frag);
    return items.length;
  }

  return {
    renderCategories: renderCategories,
    renderCards: renderCards,
    renderWorldNav: renderWorldNav,
    formatPrice: formatPrice
  };
})();
