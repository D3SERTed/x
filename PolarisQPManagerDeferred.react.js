__d("PolarisQPManagerDeferred.react", ["CometPlaceholder.react", "deferredLoadComponent", "react", "react-compiler-runtime", "requireDeferredForDisplay"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("deferredLoadComponent")(r("requireDeferredForDisplay")("PolarisQPManager.react").__setRef("PolarisQPManagerDeferred.react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.slot,
            a;
        return t[0] !== n ? (a = s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: s.jsx(u, {
                slot: n
            })
        }), t[0] = n, t[1] = a) : a = t[1], a
    }
    l.default = c
}), 98)