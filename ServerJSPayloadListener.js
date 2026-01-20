__d("ServerJSPayloadListener", ["FBLogger", "GHLDetectionUtilsPreludeSafe", "ServerJS", "err", "json5"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e instanceof HTMLScriptElement) {
            var t = e.dataset.contentLen;
            if (!(e.dataset.processed || e.textContent.length.toString() !== t)) {
                e.dataset.processed = "1";
                var n = null;
                try {
                    var a, i = ((a = window.Env) == null ? void 0 : a.ghljssj) === !0;
                    if (i && o("GHLDetectionUtilsPreludeSafe").isJSONParseShimmedImpl()) try {
                        n = r("json5").parse(e.textContent)
                    } catch (t) {
                        r("FBLogger")("ad_blocker_defense_ghost_owl").catching(t).mustfix("Failed to parse ServerJS payload using json5"), n = JSON.parse(e.textContent)
                    } else n = JSON.parse(e.textContent);
                    if (n == null) throw r("err")("ServerJS payload marked with data-sjs was parsed as null");
                    new(r("ServerJS"))().handle(n)
                } catch (e) {
                    r("FBLogger")("serverjs_listener").catching(e).mustfix("ServerJS based data-sjs payload failed to parse and execute.")
                }
            }
        }
    }

    function s() {
        if (t.document != null) {
            var n = document.querySelectorAll("script[data-sjs]:not([data-processed])");
            for (var r of n) e(r)
        }
    }
    l.process = s
}), 99)