/* ===== Restaurant Adventure – English practice =====
 * Builds ordering sentences from the current order using data/grammar.js.
 *   Full Order  – "I'd like a steak, two mushroom soups, and a glass of milk, please."
 *   One by One  – one sentence for each different item.
 * Long orders are split into sentences of up to three items.
 */
window.RA = window.RA || {};

RA.practice = (function () {
  var MAX_PER_SENTENCE = 3;

  /* ---------- Grammar helpers ---------- */
  var ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
              "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
              "seventeen", "eighteen", "nineteen"];
  var TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

  function numberWord(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
    return String(n);
  }

  /* "a steak" / "two steaks" */
  function phrase(id, qty) {
    var g = RA.GRAMMAR[id] || RA.WORLD.grammar[id];
    if (!g) return null;
    return qty === 1 ? g.one : numberWord(qty) + " " + g.many;
  }

  /* ["a", "b", "c"] → "a, b, and c" */
  function joinList(parts) {
    if (parts.length === 1) return parts[0];
    if (parts.length === 2) return parts[0] + " and " + parts[1];
    return parts.slice(0, -1).join(", ") + ", and " + parts[parts.length - 1];
  }

  /* Split into balanced groups of at most MAX_PER_SENTENCE (7 → 3, 2, 2) */
  function chunk(list) {
    var groups = Math.ceil(list.length / MAX_PER_SENTENCE);
    var out = [], start = 0;
    for (var g = 0; g < groups; g++) {
      var size = Math.ceil((list.length - start) / (groups - g));
      out.push(list.slice(start, start + size));
      start += size;
    }
    return out;
  }

  function phrasesFromOrder(lines) {
    return lines.map(function (l) {
      return { id: l.item.id, en: l.item.en, qty: l.qty, text: phrase(l.item.id, l.qty) };
    }).filter(function (p) { return p.text; });
  }

  function fullOrder(lines) {
    return chunk(phrasesFromOrder(lines)).map(function (group, i) {
      var start = i === 0 ? "I'd like " : "I'd also like ";
      return start + joinList(group.map(function (p) { return p.text; })) + ", please.";
    });
  }

  function oneByOne(lines) {
    return phrasesFromOrder(lines).map(function (p) {
      return { id: p.id, en: p.en, qty: p.qty, sentence: "I'd like " + p.text + ", please." };
    });
  }

  /* ---------- Popup ---------- */
  var dialog, mode = "full", step = 0, steps = [];

  function $(id) { return document.getElementById(id); }

  function setMode(next) {
    mode = next;
    RA.speech.cancel();
    $("modeFull").setAttribute("aria-selected", mode === "full" ? "true" : "false");
    $("modeOne").setAttribute("aria-selected", mode === "one" ? "true" : "false");
    $("practiceFull").hidden = mode !== "full";
    $("practiceOne").hidden = mode !== "one";
  }

  function renderFull() {
    var box = $("fullSentences");
    box.innerHTML = "";
    fullOrder(RA.order.items()).forEach(function (s) {
      var p = document.createElement("p");
      p.className = "practice-sentence";
      p.textContent = s;
      box.appendChild(p);
    });
  }

  function renderStep() {
    var s = steps[step];
    $("oneCounter").textContent = (step + 1) + " / " + steps.length;
    $("oneItem").textContent = s.qty + " × " + s.en;
    $("oneSentence").textContent = s.sentence;
    $("onePrev").disabled = step === 0;
    $("oneNext").disabled = step === steps.length - 1;
  }

  function open() {
    if (RA.order.isEmpty()) return;
    renderFull();
    steps = oneByOne(RA.order.items());
    step = 0;
    renderStep();
    setMode(mode);
    RA.dialogs.open(dialog);
  }

  function init() {
    dialog = $("practiceDialog");

    $("practiceBtn").addEventListener("click", open);
    $("modeFull").addEventListener("click", function () { setMode("full"); });
    $("modeOne").addEventListener("click", function () { setMode("one"); });

    $("serverListen").addEventListener("click", function () {
      RA.speech.speak("What would you like?", this);
    });
    $("fullListen").addEventListener("click", function () {
      RA.speech.speak(fullOrder(RA.order.items()), this);
    });
    $("oneListen").addEventListener("click", function () {
      RA.speech.speak(steps[step].sentence, this);
    });
    $("onePrev").addEventListener("click", function () {
      if (step > 0) { step--; RA.speech.cancel(); renderStep(); }
    });
    $("oneNext").addEventListener("click", function () {
      if (step < steps.length - 1) { step++; RA.speech.cancel(); renderStep(); }
    });
    $("practiceDone").addEventListener("click", function () {
      RA.speech.cancel();
      RA.dialogs.close();
    });
  }

  return {
    init: init,
    open: open,
    // exposed for testing
    numberWord: numberWord,
    phrase: phrase,
    fullOrder: fullOrder,
    oneByOne: oneByOne
  };
})();
