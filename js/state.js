/* ===== Restaurant Adventure – current order =====
 * Kept in memory only: the order resets when the page reloads.
 * Nothing here is saved to localStorage.
 */
window.RA = window.RA || {};

RA.order = (function () {
  var index = Object.create(null);            // id -> menu item
  (RA.MENU_ITEMS || []).concat(RA.WORLD.items).forEach(function (item) { index[item.id] = item; });

  var lines = [];            // [{ id, qty }] in the order items were first added
  var listeners = [];

  function find(id) {
    for (var i = 0; i < lines.length; i++) if (lines[i].id === id) return i;
    return -1;
  }

  function notify(changedId) {
    listeners.forEach(function (fn) { fn(changedId); });
  }

  function add(id) {
    if (!index[id]) return;
    var i = find(id);
    if (i === -1) lines.push({ id: id, qty: 1 });
    else lines[i].qty += 1;
    notify(id);
  }

  function decrease(id) {
    var i = find(id);
    if (i === -1) return;
    lines[i].qty -= 1;
    if (lines[i].qty <= 0) lines.splice(i, 1);
    notify(id);
  }

  function clear() {
    lines = [];
    notify(null);
  }

  /* Lines with full item info and subtotals, ready to display. */
  function items() {
    return lines.map(function (line) {
      var item = index[line.id];
      return { item: item, qty: line.qty, subtotal: item.price * line.qty };
    });
  }

  function count() {
    return lines.reduce(function (sum, l) { return sum + l.qty; }, 0);
  }

  function total() {
    return items().reduce(function (sum, l) { return sum + l.subtotal; }, 0);
  }

  function quantityOf(id) {
    var i = find(id);
    return i === -1 ? 0 : lines[i].qty;
  }

  return {
    add: add,
    decrease: decrease,
    clear: clear,
    items: items,
    count: count,
    total: total,
    quantityOf: quantityOf,
    isEmpty: function () { return lines.length === 0; },
    onChange: function (fn) { listeners.push(fn); }
  };
})();
