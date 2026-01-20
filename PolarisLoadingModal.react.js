__d("PolarisLoadingModal.react", ["CometPlaceholder.react", "IGDSBox.react", "IGDSSpinner.react", "deferredLoadComponent", "react", "react-compiler-runtime", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("deferredLoadComponent")(r("requireDeferred")("IGCoreModal.react").__setRef("PolarisLoadingModal.react"));

    function c() {
        var e = o("react-compiler-runtime").c(1),
            t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: s.jsx(u, {
                children: s.jsx(r("IGDSBox.react"), {
                    alignItems: "center",
                    padding: 8,
                    position: "relative",
                    children: s.jsx(r("IGDSSpinner.react"), {})
                })
            })
        }), e[0] = t) : t = e[0], t
    }
    l.default = c
}), 98)