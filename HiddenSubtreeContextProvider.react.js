__d("HiddenSubtreeContextProvider.react", ["HiddenSubtreeContext", "HiddenSubtreePassiveContext", "react", "removeFromArray"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect,
        p = u.useLayoutEffect,
        _ = u.useMemo,
        f = u.useRef;

    function g(e, t) {
        return e.backgrounded === t.backgrounded && e.hidden === t.hidden && e.visibleForAnimation === t.visibleForAnimation
    }

    function h(e, t) {
        var n = e.backgrounded || t.backgrounded,
            r = e.hidden || t.hidden,
            o = e.visibleForAnimation || t.visibleForAnimation;
        return {
            backgrounded: n,
            hidden: r,
            hiddenOrBackgrounded: n || r,
            hiddenOrBackgrounded_FIXME: n || r,
            visibleForAnimation: o
        }
    }

    function y(e) {
        var t = e.children,
            n = e.ignoreParent,
            o = e.isBackgrounded,
            a = o === void 0 ? !1 : o,
            i = e.isHidden,
            l = e.isVisibleForAnimation,
            u = l === void 0 ? !1 : l,
            y = d(r("HiddenSubtreeContext")),
            C = d(r("HiddenSubtreePassiveContext")),
            b = _(function() {
                return {
                    backgrounded: a,
                    hidden: i,
                    hiddenOrBackgrounded: a || i,
                    hiddenOrBackgrounded_FIXME: a || i,
                    visibleForAnimation: u
                }
            }, [a, i, u]),
            v = f(b),
            S = f(null),
            R = f([]),
            L = c(function() {
                var e = n === !0 ? v.current : h(v.current, C.getCurrentState());
                if (S.current == null || !g(e, S.current)) {
                    S.current = e;
                    var t = Array.from(R.current);
                    t.forEach(function(t) {
                        t(e)
                    })
                }
            }, [n, C]);
        p(function() {
            v.current = b, L()
        }, [b, L]), m(function() {
            if (n !== !0) {
                var e = C.subscribeToChanges(L);
                return function() {
                    return e.remove()
                }
            }
        }, [n, L, C]);
        var E = _(function() {
                return {
                    getCurrentState: function() {
                        return n === !0 ? v.current : h(v.current, C.getCurrentState())
                    },
                    subscribeToChanges: function(t) {
                        var e = R.current;
                        return e.push(t), {
                            remove: function() {
                                r("removeFromArray")(e, t)
                            }
                        }
                    }
                }
            }, [C, n]),
            k = n === !0 ? b : h(b, y),
            I = _(function() {
                return {
                    backgrounded: k.backgrounded,
                    hidden: k.hidden,
                    hiddenOrBackgrounded: k.backgrounded || k.hidden,
                    hiddenOrBackgrounded_FIXME: k.backgrounded || k.hidden,
                    visibleForAnimation: k.visibleForAnimation
                }
            }, [k.backgrounded, k.hidden, k.visibleForAnimation]);
        return s.jsx(r("HiddenSubtreeContext").Provider, {
            value: I,
            children: s.jsx(r("HiddenSubtreePassiveContext").Provider, {
                value: E,
                children: t
            })
        })
    }
    y.displayName = y.name + " [from " + i.id + "]", l.default = y
}), 98)