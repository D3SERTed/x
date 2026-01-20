__d("useLayoutAnimationEvents", ["LayoutAnimationBoundaryContext", "LayoutAnimationEvents", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect,
        d = s.useRef;

    function m(e) {
        var t = u(r("LayoutAnimationBoundaryContext")),
            n = d([]);
        c(function() {
            var r = (t == null ? void 0 : t.animationEventTargets) || [];
            return r.forEach(function(t) {
                    var r = t.addListener(o("LayoutAnimationEvents").LAYOUT_ANIMATION_EVENT, e);
                    n.current = [].concat(n.current, [r])
                }),
                function() {
                    n.current.forEach(function(e) {
                        e.remove()
                    }), n.current = []
                }
        }, [e, t])
    }
    l.default = m
}), 98)