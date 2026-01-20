__d("PolarisHttp500UnexpectedErrorPageComp.react", ["CometPlaceholder.react", "IGDSSpinner.react", "JSResourceForInteraction", "lazyLoadComponent", "react", "react-compiler-runtime", "usePolarisShow500PageRedesign"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("lazyLoadComponent")(r("JSResourceForInteraction")("PolarisHttp500UnexpectedErrorPageImplV2.react").__setRef("PolarisHttp500UnexpectedErrorPageComp.react")),
        c = r("lazyLoadComponent")(r("JSResourceForInteraction")("PolarisHttp500UnexpectedErrorPageImpl.react").__setRef("PolarisHttp500UnexpectedErrorPageComp.react")),
        d = r("lazyLoadComponent")(r("JSResourceForInteraction")("RateLimitRedirectErrorPage.react").__setRef("PolarisHttp500UnexpectedErrorPageComp.react"));

    function m(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.description,
            a = e.header,
            l = e.onClick,
            m = o("usePolarisShow500PageRedesign").usePolarisShow500PageRedesign(),
            p = new URLSearchParams(self.location.search);
        if (p.get("source") === "omni_redirect") {
            var _;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = s.jsx(d, {}), t[0] = _) : _ = t[0], _
        }
        var f;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = s.jsx(r("IGDSSpinner.react"), {
            position: "absolute"
        }), t[1] = f) : f = t[1];
        var g;
        return t[2] !== n || t[3] !== a || t[4] !== l || t[5] !== m ? (g = s.jsx(r("CometPlaceholder.react"), {
            fallback: f,
            name: i.id,
            children: m ? s.jsx(u, {}) : s.jsx(c, {
                description: n,
                header: a,
                onClick: l
            })
        }), t[2] = n, t[3] = a, t[4] = l, t[5] = m, t[6] = g) : g = t[6], g
    }
    l.default = m
}), 98)