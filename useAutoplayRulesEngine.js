__d("useAutoplayRulesEngine", ["AutoplayRulesEngine", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef,
        d = s.useState;

    function m(e) {
        var t = c(e),
            n = d(function() {
                return new(r("AutoplayRulesEngine"))(e)
            }),
            o = n[0],
            a = n[1];
        return u(function() {
            t.current !== e && a(function() {
                return new(r("AutoplayRulesEngine"))(e)
            })
        }, [e]), u(function() {
            t.current = o.getRules()
        }, [o]), o
    }
    l.default = m
}), 98)