/* ===== Restaurant Adventure – local storage =====
 * Every key is prefixed with "restaurantAdventure." so this site never
 * reads, changes or clears data from other Pino Sensei sites
 * (they all share the pinosensei.github.io storage).
 * Never call localStorage.clear() anywhere in this project.
 */
window.RA = window.RA || {};

RA.storage = (function () {
  var PREFIX = "restaurantAdventure.";

  function get(key, fallback) {
    try {
      var value = window.localStorage.getItem(PREFIX + key);
      return value === null ? fallback : value;
    } catch (e) {
      return fallback; // storage blocked (e.g. private mode) – keep working
    }
  }

  function set(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, String(value));
    } catch (e) { /* ignore */ }
  }

  function remove(key) {
    try {
      window.localStorage.removeItem(PREFIX + key);
    } catch (e) { /* ignore */ }
  }

  return {
    KEYS: {
      restaurantName: "restaurantName",
      showJapanese: "showJapanese",
      englishPractice: "englishPractice"
    },
    get: get,
    set: set,
    remove: remove
  };
})();
