__d("useVideoPlayerControllerSubscriptionProvidingNullableController", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef,
        d = s.useState;

    function m(e, t) {
        var n = d(function() {
                return t(e, null)
            }),
            r = n[0],
            o = n[1],
            a = c(t);
        return u(function() {
            a.current = t
        }, [t]), u(function() {
            o(function(t) {
                return a.current(e, t)
            });
            var t = e == null ? void 0 : e.subscribe(function() {
                o(function(t) {
                    return a.current(e, t)
                })
            });
            return function() {
                t == null || t.remove()
            }
        }, [e]), r
    }
    l.default = m
}), 98)