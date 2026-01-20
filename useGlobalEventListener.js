__d("useGlobalEventListener", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect,
        u = {
            fullscreenchange: ["webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange", "fullscreenchange"]
        };

    function c(e, t, n) {
        s(function() {
            if (t != null) {
                var r, o = (r = u[e]) != null ? r : e;
                return window.addEventListener(o, t, n),
                    function() {
                        window.removeEventListener(o, t, typeof n == "boolean" ? n : n == null ? void 0 : n.capture)
                    }
            }
        }, [t, e, n])
    }
    var d = c;
    l.default = d
}), 98)