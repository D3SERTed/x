__d("useAnchorVisibilityObserver", ["react", "useVisibilityObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useImperativeHandle,
        c = s.useRef,
        d = s.useState;

    function m() {
        var e = d(!0),
            t = e[0],
            n = e[1],
            o = r("useVisibilityObserver")({
                onIntersection: function(t) {
                    var e = t.entry;
                    e.intersectionRatio < .5 ? n(!1) : n(!0)
                },
                options: {
                    thresholdOverride: "MODERATE"
                }
            }),
            a = c(null);
        return u(o, function() {
            return a.current
        }), [a, t]
    }
    l.default = m
}), 98)