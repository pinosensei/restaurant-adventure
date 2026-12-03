/* ===== Restaurant Adventure – order panel, receipt and dialogs ===== */
window.RA = window.RA || {};

RA.orderView = (function () {
  var listEl, totalEl, countEl, confirmBtn, clearBtn, practiceBtn;
  var overlay, receiptDialog, clearDialog, lastFocus;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function iconBtn(name, className, label, action, id) {
    var b = el("button", className);
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.setAttribute("data-action", action);
    b.setAttribute("data-id", id);
    var s = el("span");
    s.setAttribute("data-icon", name);
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = RA.icons.svg(name);
    b.appendChild(s);
    return b;
  }

  var price = function (n) { return RA.menuView.formatPrice(n); };
  var itemsLabel = function (n) { return n + (n === 1 ? " item" : " items"); };

  /* ---------- Order panel ---------- */
  function emptyState() {
    var box = el("div", "order-empty");
    var ic = el("span", "order-empty-icon");
    ic.setAttribute("data-icon", "receipt");
    ic.setAttribute("aria-hidden", "true");
    ic.innerHTML = RA.icons.svg("receipt");
    box.appendChild(ic);
    box.appendChild(el("p", "", "Your order is empty."));
    box.appendChild(el("p", "ja", "まだ注文がありません。"));
    return box;
  }

  function orderRow(line) {
    var item = line.item;
    var row = el("div", "order-row");
    row.setAttribute("data-id", item.id);

    var top = el("div", "row-top");
    var names = el("div", "row-names");
    names.appendChild(el("div", "row-name", item.en));
    names.appendChild(el("div", "ja", item.ja));
    top.appendChild(names);
    top.appendChild(el("div", "row-subtotal", price(line.subtotal)));
    row.appendChild(top);

    var bottom = el("div", "row-bottom");
    bottom.appendChild(el("span", "row-each", price(item.price) + " each"));

    var qty = el("div", "qty");
    qty.appendChild(iconBtn("minus", "qty-btn", "One less " + item.en, "decrease", item.id));
    qty.appendChild(el("span", "qty-num", String(line.qty)));
    qty.appendChild(iconBtn("plus", "qty-btn", "One more " + item.en, "increase", item.id));
    bottom.appendChild(qty);
    row.appendChild(bottom);
    return row;
  }

  function render(changedId) {
    var lines = RA.order.items();
    listEl.innerHTML = "";
    if (!lines.length) {
      listEl.appendChild(emptyState());
    } else {
      lines.forEach(function (line) { listEl.appendChild(orderRow(line)); });
    }

    var n = RA.order.count();
    totalEl.textContent = price(RA.order.total());
    countEl.textContent = itemsLabel(n);
    countEl.hidden = n === 0;

    var empty = RA.order.isEmpty();
    confirmBtn.disabled = empty;
    clearBtn.disabled = empty;
    practiceBtn.disabled = empty;

    // Show and briefly highlight the row that just changed
    if (changedId) {
      var row = listEl.querySelector('.order-row[data-id="' + changedId + '"]');
      if (row) {
        row.classList.add("flash");
        if (row.scrollIntoView) row.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }

  /* ---------- Dialogs ---------- */
  function openDialog(dialog) {
    lastFocus = document.activeElement;
    var all = overlay.querySelectorAll(".dialog");
    for (var i = 0; i < all.length; i++) all[i].hidden = all[i] !== dialog;
    overlay.hidden = false;
    requestAnimationFrame(function () { overlay.classList.add("show"); });
    var focusTarget = dialog.querySelector("[data-autofocus]");
    if (focusTarget) focusTarget.focus();
  }

  function closeDialog() {
    if (RA.speech) RA.speech.cancel();
    overlay.classList.remove("show");
    overlay.hidden = true;
    if (lastFocus && lastFocus.focus && !lastFocus.disabled) lastFocus.focus();
  }

  function restaurantName() {
    var input = document.getElementById("restaurantNameInput");
    return (input && input.value.trim()) || "My Restaurant";
  }

  function buildReceipt() {
    document.getElementById("receiptName").textContent = restaurantName();

    var body = document.getElementById("receiptLines");
    body.innerHTML = "";
    RA.order.items().forEach(function (line) {
      var row = el("div", "receipt-line");
      row.appendChild(el("span", "receipt-qty", line.qty + " ×"));
      var name = el("span", "receipt-item");
      name.appendChild(el("span", "", line.item.en));
      name.appendChild(el("span", "receipt-each", price(line.item.price) + " each"));
      row.appendChild(name);
      row.appendChild(el("span", "receipt-sub", price(line.subtotal)));
      body.appendChild(row);
    });

    document.getElementById("receiptCount").textContent = itemsLabel(RA.order.count());
    document.getElementById("receiptTotal").textContent = price(RA.order.total());
  }

  function init() {
    listEl     = document.getElementById("orderList");
    totalEl    = document.getElementById("orderTotal");
    countEl    = document.getElementById("orderCount");
    confirmBtn = document.getElementById("confirmBtn");
    clearBtn   = document.getElementById("clearBtn");
    practiceBtn = document.getElementById("practiceBtn");
    overlay       = document.getElementById("overlay");
    receiptDialog = document.getElementById("receiptDialog");
    clearDialog   = document.getElementById("clearDialog");

    RA.order.onChange(render);

    listEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-action]");
      if (!btn) return;
      var id = btn.getAttribute("data-id");
      if (btn.getAttribute("data-action") === "increase") RA.order.add(id);
      if (btn.getAttribute("data-action") === "decrease") RA.order.decrease(id);
    });

    confirmBtn.addEventListener("click", function () {
      if (RA.order.isEmpty()) return;
      buildReceipt();
      openDialog(receiptDialog);
    });

    clearBtn.addEventListener("click", function () {
      if (RA.order.isEmpty()) return;
      openDialog(clearDialog);
    });

    document.getElementById("receiptBack").addEventListener("click", closeDialog);
    document.getElementById("receiptNew").addEventListener("click", function () {
      RA.order.clear();
      closeDialog();
    });
    document.getElementById("clearCancel").addEventListener("click", closeDialog);
    document.getElementById("clearYes").addEventListener("click", function () {
      RA.order.clear();
      closeDialog();
    });

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeDialog();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !overlay.hidden) closeDialog();
    });

    render(null);
  }

  RA.dialogs = {
    open: function (dialog) { openDialog(dialog); },
    close: function () { closeDialog(); }
  };

  return { init: init };
})();
