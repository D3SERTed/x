__d("PolarisShellChatTabsRoot.react", ["CometErrorBoundary.react", "CometPlaceholder.react", "IGDChatTabsJewelPlaceholder.react", "QuickPerformanceLogger", "deferredLoadComponent", "qpl", "react", "react-compiler-runtime", "requireDeferredForDisplay", "useIsFullscreenTimeToolsScreenActive"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = r("deferredLoadComponent")(r("requireDeferredForDisplay")("IGDChatTabsRoot.react").__setRef("PolarisShellChatTabsRoot.react"));

    function d() {
        var t = o("react-compiler-runtime").c(2),
            n = r("useIsFullscreenTimeToolsScreenActive")();
        if (n) return null;
        (e || (e = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(882775198, "2787"));
        var a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = u.jsx(r("IGDChatTabsJewelPlaceholder.react"), {}), t[0] = a) : a = t[0];
        var l;
        return t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = u.jsx(r("CometErrorBoundary.react"), {
            fallback: void 0,
            type: "warn",
            children: u.jsx(r("CometPlaceholder.react"), {
                fallback: a,
                name: i.id,
                children: u.jsx(c, {})
            })
        }), t[1] = l) : l = t[1], l
    }
    l.default = d
}), 98)