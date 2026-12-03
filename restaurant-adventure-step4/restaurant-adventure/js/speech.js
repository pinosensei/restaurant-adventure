/* ===== Restaurant Adventure – pronunciation =====
 * Uses the browser's built-in voices (no audio files).
 * Prefers a friendly female American English voice, rate 0.85,
 * and falls back to any American, then any English voice.
 */
window.RA = window.RA || {};

RA.speech = (function () {
  var synth = window.speechSynthesis;
  var supported = !!(synth && window.SpeechSynthesisUtterance);
  var RATE = 0.85;

  // Female US voices commonly found on iPads, Chromebooks and Windows
  var PREFERRED = [
    "Samantha", "Google US English", "Microsoft Aria", "Microsoft Jenny",
    "Microsoft Zira", "Ava", "Allison", "Susan", "Joelle", "Nicky", "Zoe"
  ];

  var voice = null;
  var activeButton = null;
  var keep = [];            // stops some browsers from losing utterances mid-speech

  function pickVoice() {
    if (!supported) return null;
    var voices = synth.getVoices() || [];
    var us = voices.filter(function (v) { return /^en[-_]US/i.test(v.lang); });

    for (var i = 0; i < PREFERRED.length; i++) {
      for (var j = 0; j < us.length; j++) {
        if (us[j].name.indexOf(PREFERRED[i]) !== -1) return us[j];
      }
    }
    var female = us.filter(function (v) { return /female/i.test(v.name); })[0];
    if (female) return female;
    if (us.length) return us[0];
    return voices.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }

  if (supported) {
    voice = pickVoice();
    if ("onvoiceschanged" in synth) {
      synth.addEventListener("voiceschanged", function () { voice = pickVoice(); });
    }
  }

  function setButton(btn) {
    if (activeButton) activeButton.classList.remove("speaking");
    activeButton = btn || null;
    if (activeButton) activeButton.classList.add("speaking");
  }

  function cancel() {
    if (!supported) return;
    synth.cancel();
    keep = [];
    setButton(null);
  }

  /* speak("Steak") or speak(["Sentence one.", "Sentence two."], button) */
  function speak(text, button) {
    if (!supported) {
      if (RA.toast) RA.toast("Sorry, audio is not available on this device.");
      return;
    }
    cancel();                       // stop any previous speech first
    if (!voice) voice = pickVoice();

    var parts = Array.isArray(text) ? text : [text];
    parts = parts.filter(function (t) { return t && String(t).trim(); });
    if (!parts.length) return;

    setButton(button);
    parts.forEach(function (part, i) {
      var u = new SpeechSynthesisUtterance(String(part));
      u.lang = voice ? voice.lang : "en-US";
      if (voice) u.voice = voice;
      u.rate = RATE;
      u.pitch = 1;
      if (i === parts.length - 1) {
        u.onend = u.onerror = function () {
          if (activeButton === button) setButton(null);
          keep = [];
        };
      }
      keep.push(u);
      synth.speak(u);
    });
  }

  return {
    supported: supported,
    speak: speak,
    cancel: cancel,
    voiceName: function () { return voice ? voice.name : "(browser default)"; }
  };
})();
