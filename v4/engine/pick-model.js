/* 0.6: picks the spec file of the studio model a link names ("model=<id>" in the address after #), and loads it.
   No "model=" (every link sent before 0.6) or a model this site does not have: the default model, Presidio XO.
   A link naming a model the site does not have then shows "this link names a studio model this form does not
   have" (readLink compares the link with the loaded spec). Needs spec/models.js and engine/model.js before it.
   document.write keeps the spec a plain blocking script, so the rest of the page works as before.
   0.7: the door side the client last chose on this device for this link wins over the side the link names, so the
   link from the email reopens the chosen side; the address is corrected to say so. Not on a signed link
   ("signed=1"): there the contract sets the side. */
(function () {
  var models = window.SPEC_MODELS || { "default": "presidio-xo", list: [] };
  var E = window.SpecEngine;
  var id = E ? E.modelFromHash(location.hash, models) : models["default"];
  if (E && E.linkIdInHash && !E.signedInHash(location.hash)) {
    try {
      var lid = E.linkIdInHash(location.hash);
      var chosen = lid ? localStorage.getItem("spec-form-v2:side:link:" + lid) : null;
      var me = (models.list || []).filter(function (m) { return m.id === id; })[0];
      if (chosen && me && me.pair === chosen) {
        id = chosen;
        if (history.replaceState) history.replaceState(history.state, "", location.pathname + location.search + E.sideHash(location.hash, id));
      }
    } catch (err) { /* storage blocked: the side the link names */ }
  }
  window.SPEC_MODEL_ID = id;
  // the publish script adds "?v=<hash>" to this script's address; the spec gets the same, so phones do not keep an old copy
  var me2 = document.currentScript && document.currentScript.getAttribute("src") || "";
  var v = /\?v=([A-Za-z0-9]+)$/.exec(me2);
  document.write('<script src="spec/' + id + '.js' + (v ? "?v=" + v[1] : "") + '"><\/script>');
})();
