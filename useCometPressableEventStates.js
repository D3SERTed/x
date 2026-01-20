__d("useCometPressableEventStates", ["ExecutionEnvironment", "ReactFocusEvent.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useCallback,
        d = u.useEffect,
        m = u.useState;

    function p(e) {
        var t = e.onFocusChange,
            n = e.onFocusVisibleChange,
            r = e.onHoverChange,
            a = e.onPressChange,
            i = e.ref,
            l = e.testOnly_pressed,
            s = l === void 0 ? !1 : l,
            u = m(s),
            p = u[0],
            _ = u[1],
            f = m(!1),
            g = f[0],
            h = f[1],
            y = m(!1),
            C = y[0],
            b = y[1],
            v = m(!1),
            S = v[0],
            R = v[1],
            L = c(function(e) {
                _(e || s), a && a(e)
            }, [a, s]),
            E = c(function(e) {
                h(e), t && t(e)
            }, [t]),
            k = c(function(e) {
                b(e), n && n(e)
            }, [n]),
            I = c(function(e) {
                R(e), r && r(e)
            }, [r]);
        return d(function() {
            var e = i.current;
            e != null && e === document.activeElement && (E(!0), o("ReactFocusEvent.react").getGlobalFocusVisible() && k(!0))
        }, [i, E, k]), {
            focused: g,
            focusVisible: C,
            hovered: S,
            onFocusChangeHandler: E,
            onFocusVisibleChangeHandler: k,
            onHoverChangeHandler: I,
            onPressChangesHandler: L,
            pressed: p
        }
    }

    function _(e) {
        var t = e.onFocusChange,
            n = e.onFocusVisibleChange,
            o = e.onHoverChange,
            a = e.onPressChange,
            i = e.ref,
            l = e.testOnly_pressed,
            s = l === void 0 ? !1 : l;
        return {
            focused: !1,
            focusVisible: !1,
            hovered: !1,
            onFocusChangeHandler: r("emptyFunction"),
            onFocusVisibleChangeHandler: r("emptyFunction"),
            onHoverChangeHandler: r("emptyFunction"),
            onPressChangesHandler: r("emptyFunction"),
            pressed: s
        }
    }
    var f = (e || (e = r("ExecutionEnvironment"))).canUseDOM ? p : _,
        g = f;
    l.default = g
}), 98)