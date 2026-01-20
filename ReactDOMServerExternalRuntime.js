__d("ReactDOMServerExternalRuntime", ["Env", "ExecutionEnvironment", "unstable_server-external-runtime-exp", "unstable_server-external-runtime-old"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var u;
        (u = (s || (s = r("Env"))) == null ? void 0 : (s || (s = r("Env"))).ssr_throttle_suspense_fallbacks) != null && u ? n("unstable_server-external-runtime-exp") : n("unstable_server-external-runtime-old"), window._qplInl && typeof window._qplInl == "object" && window._qplInl.addPoint && typeof window._qplInl.addPoint == "function" && window._qplInl.addPoint("ssrPayloadListenerStart")
    }
}), 35)