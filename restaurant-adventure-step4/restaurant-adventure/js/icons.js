/* ===== Restaurant Adventure – icons =====
 * Inline SVG icons, so they display the same on iPads and Chromebooks
 * with no icon font or internet connection needed.
 * Usage in HTML: <span data-icon="speaker"></span>
 */
window.RA = window.RA || {};

RA.icons = (function () {
  var open = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
             'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  var close = '</svg>';

  var paths = {
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    plus:    '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus:   '<path d="M5 12h14"/>',
    check:   '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    trash:   '<path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12"/><path d="M9 7V4h6v3"/>',
    edit:    '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    photo:   '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 16l-5-5-9 8"/>',
    back:    '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    next:    '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    chat:    '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8"/><path d="M8 12.5h5"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h3"/>'
  };

  function svg(name) {
    return paths[name] ? open + paths[name] + close : "";
  }

  /* Fill every [data-icon] element inside `root` that is still empty. */
  function render(root) {
    var els = (root || document).querySelectorAll("[data-icon]");
    for (var i = 0; i < els.length; i++) {
      if (!els[i].firstChild) els[i].innerHTML = svg(els[i].getAttribute("data-icon"));
    }
  }

  return { svg: svg, render: render };
})();
