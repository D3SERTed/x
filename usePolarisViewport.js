__d("usePolarisViewport", ["PolarisBatchDOM", "PolarisDOMRect", "PolarisDOMRectUtils", "memoize", "nullthrows", "react", "react-compiler-runtime", "vc-tracker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef,
        d = s.useState,
        m = r("memoize")(function() {
            var e = document.createElement("div");
            return e.setAttribute(r("vc-tracker").VisualCompletionConstants.ATTRIBUTE_NAME, r("vc-tracker").VisualCompletionConstants.IGNORE), e.style.position = "fixed", e.style.top = "env(safe-area-inset-top)", e.style.right = "env(safe-area-inset-right)", e.style.bottom = "env(safe-area-inset-bottom)", e.style.left = "env(safe-area-inset-left)", e.style.pointerEvents = "none", e.style.contain = "strict", e.style.zIndex = "-9999", r("nullthrows")(document.body).appendChild(e), e
        });

    function p(e) {
        var t = o("react-compiler-runtime").c(3),
            n = c(e),
            r, a;
        return t[0] !== e ? (r = function() {
            n.current = e
        }, a = [e], t[0] = e, t[1] = r, t[2] = a) : (r = t[1], a = t[2]), u(r, a), n
    }

    function _() {
        return m().getBoundingClientRect()
    }

    function f() {
        var e = o("react-compiler-runtime").c(3),
            t = d(g),
            n = t[0],
            r = t[1],
            a = p(n),
            i, l;
        return e[0] !== a ? (i = function() {
            var e = function() {
                o("PolarisBatchDOM").measure(function() {
                    var e = _(),
                        t = a.current;
                    o("PolarisDOMRectUtils").areRectsEqualish(e, t) || r(e)
                })
            };
            return window.addEventListener("resize", e), e(), (function() {
                window.removeEventListener("resize", e)
            })
        }, l = [a], e[0] = a, e[1] = i, e[2] = l) : (i = e[1], l = e[2]), u(i, l), n
    }

    function g() {
        return new(r("PolarisDOMRect"))(0, 0, window.innerWidth, window.innerHeight)
    }
    l.default = f
}), 98)