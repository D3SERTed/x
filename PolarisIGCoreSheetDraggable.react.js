__d("PolarisIGCoreSheetDraggable.react", ["PolarisIGCoreSheetContext.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext;

    function m(e) {
        var t = e.children,
            n = d(r("PolarisIGCoreSheetContext.react")),
            o = c(function() {
                n.current = !0
            }, [n]),
            a = c(function() {
                n.current = !1
            }, [n]);
        return s.jsx("div", {
            className: "x1qjc9v5 x78zum5 xdt5ytf",
            onPointerMove: function(t) {
                return t.stopPropagation()
            },
            onTouchEnd: a,
            onTouchStart: o,
            children: t
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)