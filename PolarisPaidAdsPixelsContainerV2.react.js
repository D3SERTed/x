__d("PolarisPaidAdsPixelsContainerV2.react", ["CometErrorBoundary.react", "ControlledRefererIFrame.react", "PolarisWebStorage", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 1e3 * 60 * 60 * 24,
        c = u * 7,
        d = "pixel_fire_ts";

    function m() {
        var e = o("react-compiler-runtime").c(5),
            t, n, a, i;
        if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
            i = Symbol.for("react.early_return_sentinel");
            e: {
                if (t = r("PolarisWebStorage").getLocalStorage(), !t) {
                    i = null;
                    break e
                }
                n = parseInt,
                a = t.getItem(d)
            }
            e[0] = t, e[1] = n, e[2] = a, e[3] = i
        } else t = e[0], n = e[1], a = e[2], i = e[3];
        if (i !== Symbol.for("react.early_return_sentinel")) return i;
        var l = n(a, 10);
        if (Date.now() - l < c) return null;
        var u;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = s.jsx(r("ControlledRefererIFrame.react"), {
            hidden: !0,
            onFrameRender: function() {
                t.setItem(d, Date.now().toString())
            },
            src: "/paid_ads/generete_pixels/"
        }, "pixels_iframe"), e[4] = u) : u = e[4], u
    }

    function p() {
        var e = o("react-compiler-runtime").c(1),
            t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = s.jsx(r("CometErrorBoundary.react"), {
            type: "warn",
            children: s.jsx(m, {})
        }), e[0] = t) : t = e[0], t
    }
    l.default = p
}), 98)