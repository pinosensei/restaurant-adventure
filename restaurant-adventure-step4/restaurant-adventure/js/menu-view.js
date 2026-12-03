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
    RA.CATEGORIES.forEach(function (cat) {
      var btn = el("button", "cat-btn" + (cat.id === activeId ? " active" : ""));
      btn.type = "button";
      btn.setAttribute("data-category", cat.id);
      btn.setAttribute("aria-pressed", cat.id === activeId ? "true" : "false");

      var label = el("span", "cat-label");
      label.appendChild(el("span", "", cat.en));
      label.appendChild(el("span", "ja", cat.ja));
      btn.appendChild(label);
      btn.appendChild(el("span", "count", String(cat.count)));

      container.appendChild(btn);
    });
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
    formatPrice: formatPrice
  };
})();
