__d("PolarisLiveCreationModalLazy.react", ["CometPlaceholder.react", "IGCoreModal.react", "IGDSBox.react", "IGDSSpinner.react", "JSResourceForInteraction", "PolarisSizing", "lazyLoadComponent", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("lazyLoadComponent")(r("JSResourceForInteraction")("PolarisLiveCreationModal.react").__setRef("PolarisLiveCreationModalLazy.react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(3),
            n;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = s.jsx(r("IGCoreModal.react"), {
            backdropColor: "dark",
            children: s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                height: 112,
                justifyContent: "center",
                maxWidth: o("PolarisSizing").FEED_WIDTH_WIDE,
                position: "relative",
                width: "100%",
                children: s.jsx(r("IGDSSpinner.react"), {
                    size: "medium"
                })
            })
        }), t[0] = n) : n = t[0];
        var a;
        return t[1] !== e ? (a = s.jsx(r("CometPlaceholder.react"), {
            fallback: n,
            name: i.id,
            children: s.jsx(u, babelHelpers.extends({}, e))
        }), t[1] = e, t[2] = a) : a = t[2], a
    }
    l.default = c
}), 98)