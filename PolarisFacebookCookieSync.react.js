__d("PolarisFacebookCookieSync.react", ["CometPlaceholder.react", "HeroInteractionIgnoreWithDiv.react", "deferredLoadComponent", "react", "react-compiler-runtime", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("deferredLoadComponent")(r("requireDeferred")("PolarisFacebookCookieSyncImpl.react").__setRef("PolarisFacebookCookieSync.react"));

    function c() {
        var e = o("react-compiler-runtime").c(1),
            t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = s.jsx(r("HeroInteractionIgnoreWithDiv.react"), {
            hidden: !0,
            children: s.jsx(r("CometPlaceholder.react"), {
                fallback: null,
                name: i.id,
                children: s.jsx(u, {})
            })
        }), e[0] = t) : t = e[0], t
    }
    l.default = c
}), 98)