__d("FocusWithinHandler.react", ["ReactFocusEvent.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useInsertionEffect,
        d = u.useMemo,
        m = u.useRef,
        p = u.useState,
        _ = s.unstable_Scope;

    function f(e) {
        var t, n, r = e.children,
            a = e.onBlurWithin,
            i = e.onFocusChange,
            l = e.onFocusVisibleChange,
            u = e.onFocusWithin,
            f = e.testOnly,
            g = m(null),
            h = p((t = f && f.focus) != null ? t : !1),
            y = h[0],
            C = h[1],
            b = p((n = f && f.focusVisible) != null ? n : !1),
            v = b[0],
            S = b[1],
            R = o("ReactFocusEvent.react").useFocusWithin(d(function() {
                return {
                    onBlurWithin: function(t) {
                        a && y && a(t)
                    },
                    onFocusWithin: function(t) {
                        u && !y && u(t)
                    },
                    onFocusWithinChange: i ? function(e) {
                        C(e), i(e)
                    } : C,
                    onFocusWithinVisibleChange: l ? function(e) {
                        S(e), l(e)
                    } : S
                }
            }, [y, a, i, l, u]));
        return c(function() {
            return R(g.current),
                function() {
                    R(null)
                }
        }, [g, R]), s.jsx(_, {
            ref: g,
            children: typeof r == "function" ? r(y, v) : r
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)