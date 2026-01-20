__d("useGetComposingState", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useEffect,
        d = s.useRef;

    function m() {
        var e = d(!1),
            t = u(function(t) {
                e.current = !0
            }, [e]),
            n = u(function(t) {
                e.current = !1
            }, [e]);
        return c(function() {
                return window.addEventListener("compositionstart", t), window.addEventListener("compositionend", n),
                    function() {
                        window.removeEventListener("compositionstart", t), window.removeEventListener("compositionend", n)
                    }
            }, [n, t]),
            function(t) {
                return t.isComposing || e.current
            }
    }
    l.default = m
}), 98)