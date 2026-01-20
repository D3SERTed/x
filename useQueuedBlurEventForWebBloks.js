__d("useQueuedBlurEventForWebBloks", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e, t) {
        var n = c(!1);
        u(function() {
            var e = function() {
                    n.current = !0
                },
                t = function() {
                    n.current = !1
                };
            return window.addEventListener("mousedown", e), window.addEventListener("mouseup", t),
                function() {
                    window.removeEventListener("mousedown", e), window.removeEventListener("mouseup", t)
                }
        }, []);
        var r = function() {
            if (n.current === !1) t();
            else {
                var r = function() {
                    window.setTimeout(function() {
                        e.current !== document.activeElement && t(), window.removeEventListener("mouseup", r)
                    }, 0)
                };
                window.addEventListener("mouseup", r)
            }
        };
        return r
    }
    l.default = d
}), 98)