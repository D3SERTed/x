__d("PolarisIGViewpoint.react", ["PolarisViewpointReact.react", "QuickPerformanceLogger", "qpl", "react", "react-compiler-runtime", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useEffect,
        d = r("requireDeferred")("vulture").__setRef("PolarisIGViewpoint.react"),
        m = 100;

    function p(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.children,
            r;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = [], t[0] = r) : r = t[0], c(f, r);
        var a;
        return t[1] !== n ? (a = u.jsx(o("PolarisViewpointReact.react").ViewpointProvider, {
            intersectionObserverTickRate: m,
            onStart: _,
            children: n
        }), t[1] = n, t[2] = a) : a = t[2], a
    }

    function _() {
        (e || (e = r("QuickPerformanceLogger"))).markerPoint(r("qpl")._(27459585, "2172"), "viewpoint_start")
    }

    function f() {
        d.onReadyImmediately(g)
    }

    function g(e) {
        return e("mY2ZfQ7dMNM4EgvgrnfUQ-P5UkU=")
    }
    l.IGViewpointProvider = p
}), 98)