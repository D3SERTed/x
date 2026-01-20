__d("BaseViewportMarginsAddonContextProvider.react", ["BaseViewportMarginsContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = {
            bottom: 0,
            left: 0,
            right: 0,
            top: 0
        },
        p = function(t, n) {
            return t === void 0 && (t = m), n === void 0 && (n = m), {
                bottom: t.bottom + n.bottom,
                left: t.left + n.left,
                right: t.right + n.right,
                top: t.top + n.top
            }
        };

    function _(e) {
        var t = e.addon,
            n = e.children,
            o = c(r("BaseViewportMarginsContext")),
            a = d(function() {
                return typeof t == "number" ? babelHelpers.extends({}, m, {
                    top: t
                }) : t
            }, [t]),
            i = d(function() {
                return p(o, a)
            }, [a, o]);
        return s.jsx(r("BaseViewportMarginsContext").Provider, {
            value: i,
            children: n
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)