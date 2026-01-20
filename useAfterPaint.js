__d("useAfterPaint", ["cancelAnimationFrame", "react", "requestAnimationFrame"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e) {
        s(function() {
            var t = null,
                n = r("requestAnimationFrame")(function() {
                    n = r("requestAnimationFrame")(function() {
                        t = e()
                    })
                });
            return function() {
                r("cancelAnimationFrame")(n), t && t()
            }
        }, [e])
    }
    l.default = u
}), 98)