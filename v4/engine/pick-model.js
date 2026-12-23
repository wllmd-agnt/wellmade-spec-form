/* 0.6: picks the spec file of the studio model a link names ("model=<id>" in the address after #), and loads it.
   No "model=" (every link sent before 0.6) or a model this site does not have: the default model, Presidio XO.
   A link naming a model the site does not have then shows "this link names a studio model this form does not
   have" (readLink compares the link with the loaded spec). Needs spec/models.js and engine/model.js before it.
   document.write keeps the spec a plain blocking script, so the rest of the page works as before. */
(function () {
  var models = window.SPEC_MODELS || { "default": "presidio-xo", list: [] };
  var id = window.SpecEngine ? window.SpecEngine.modelFromHash(location.hash, models) : models["default"];
  window.SPEC_MODEL_ID = id;
  // the publish script adds "?v=<hash>" to this script's address; the spec gets the same, so phones do not keep an old copy
  var me = document.currentScript && document.currentScript.getAttribute("src") || "";
  var v = /\?v=([A-Za-z0-9]+)$/.exec(me);
  document.write('<script src="spec/' + id + '.js' + (v ? "?v=" + v[1] : "") + '"><\/script>');
})();
