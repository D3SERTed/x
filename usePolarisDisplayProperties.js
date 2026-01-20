__d("usePolarisDisplayProperties", ["CometEventListener", "PolarisBatchDOM", "PolarisUA", "WebPixelRatio", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useState;

    function d() {
        var e, t = (e = window.screen) == null ? void 0 : e.msOrientation,
            n = window.screen && (window.screen.orientation || (window.screen.mozOrientation != null && window.screen.mozOrientation !== "" ? window.screen.mozOrientation : null) || (t != null ? t : null)) || "";
        return n && n.type ? n.type : window.orientation != null ? Math.abs(window.orientation) === 90 ? "landscape-primary" : "portrait-primary" : ""
    }

    function m() {
        var e = c(d()),
            t = e[0],
            n = e[1],
            a = c(o("WebPixelRatio").get()),
            i = a[0],
            l = a[1],
            s = c(window.innerHeight),
            m = s[0],
            p = s[1],
            _ = c(window.innerWidth),
            f = _[0],
            g = _[1];
        return u(function() {
            var e = function() {
                    n(d), l(window.devicePixelRatio), p(window.innerHeight), g(window.innerWidth)
                },
                t = !1,
                a = function() {
                    t || (t = !0, o("PolarisBatchDOM").measure(function() {
                        try {
                            e()
                        } finally {
                            t = !1
                        }
                    }))
                },
                i = null;
            if (o("PolarisUA").isDesktop()) {
                var s = function() {
                    l(window.devicePixelRatio), i = window.setTimeout(s, 1e3)
                };
                s()
            }
            var u = r("CometEventListener").listen(window, "resize", a);
            return function() {
                o("PolarisUA").isDesktop() && window.clearTimeout(i), u.remove()
            }
        }, []), {
            orientation: t,
            pixelRatio: i,
            viewportHeight: m,
            viewportWidth: f
        }
    }
    l.default = m
}), 98)