__d("useSubscriptionValue", ["cr:10773", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useEffect,
        d = s.useState;

    function m(e) {
        var t = e.getCurrentValue,
            r = e.subscribe,
            o = d(function() {
                return t()
            }),
            a = o[0],
            i = o[1],
            l = u(function() {
                i(t)
            }, [t]),
            s = d(function() {
                return t
            }),
            m = s[0],
            p = s[1];
        return m !== t && (p(function() {
            return t
        }), l()), c(function() {
            var e = !1,
                t = function() {
                    e || l()
                },
                o = r(t);
            return l(), n("cr:10773") == null || n("cr:10773").logIfTransitionIsPending(),
                function() {
                    e = !0, o()
                }
        }, [l, r]), a
    }
    l.default = m
}), 98)