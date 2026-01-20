__d("PolarisSwitchAccountsModalLazy.react", ["CometPlaceholder.react", "IGCoreModal.react", "IGDSBox.react", "IGDSSpinner.react", "JSResourceForInteraction", "lazyLoadComponent", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("lazyLoadComponent")(r("JSResourceForInteraction")("PolarisSwitchAccountsModal.react").__setRef("PolarisSwitchAccountsModalLazy.react"));

    function c() {
        var e = o("react-compiler-runtime").c(2),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = s.jsx(r("IGCoreModal.react"), {
            children: s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                height: 112,
                justifyContent: "center",
                position: "relative",
                width: "100%",
                children: s.jsx(r("IGDSSpinner.react"), {
                    size: "medium"
                })
            })
        }), e[0] = t) : t = e[0];
        var n;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = s.jsx(r("CometPlaceholder.react"), {
            fallback: t,
            name: i.id,
            children: s.jsx(u, {})
        }), e[1] = n) : n = e[1], n
    }
    l.default = c
}), 98)