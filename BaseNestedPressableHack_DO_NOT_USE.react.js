__d("BaseNestedPressableHack_DO_NOT_USE.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t = e.children,
            n = d(!1),
            r = n[0],
            o = n[1];
        c(function() {
            return o(!0)
        }, []);
        var a = r ? null : {
            height: 0,
            width: 0
        };
        return s.jsx("object", babelHelpers.extends({}, a, {
            type: "nested/pressable",
            children: t
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)