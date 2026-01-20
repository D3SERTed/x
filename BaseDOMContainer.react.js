__d("BaseDOMContainer.react", ["react", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useLayoutEffect,
        d = u.useRef;

    function m(e) {
        var t = e.node,
            n = e.ref,
            o = d(null);
        c(function() {
            var e = o.current;
            if (t != null && e != null) return e.appendChild(t),
                function() {
                    e.removeChild(t)
                }
        }, [t]);
        var a = r("useMergeRefs")(n, o);
        return s.jsx("div", {
            ref: a
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";
    var p = s.memo(m);
    l.default = p
}), 98)