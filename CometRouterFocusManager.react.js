__d("CometRouterFocusManager.react", ["CometRouterStateContext", "FocusAppWrapper.react", "FocusManager", "focusScopeQueries", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect,
        p = u.useMemo,
        _ = u.useRef,
        f = s.createContext({
            requestFocus: function(t, n, r) {}
        });

    function g() {
        return d(f)
    }

    function h(e) {
        var t = e.children,
            n = _(null),
            a = _([]),
            i = d(r("CometRouterStateContext")),
            l = i == null ? void 0 : i.routeKey,
            u = i == null ? void 0 : i.focusReturnRef,
            g = _(l != null ? l : null),
            h = _(l != null ? l : null),
            y = c(function(e) {
                if (g.current !== e) {
                    if (n.current) {
                        if (n.current.focusKey === e) return;
                        window.cancelAnimationFrame(n.current.callback), n.current = null
                    }
                    n.current = {
                        callback: window.requestAnimationFrame(function() {
                            if (g.current !== e) {
                                n.current = null;
                                var t = a.current;
                                a.current = [], t.sort(function(e, t) {
                                    return e.focusLevel - t.focusLevel
                                });
                                for (var r = document.activeElement, i = 0; i < t.length; i++) {
                                    var l = t[i],
                                        s = l.ref.current;
                                    if (s) {
                                        if (o("FocusManager").wasElementAutoFocused(r)) {
                                            g.current = e;
                                            break
                                        }
                                        if (!(r && s.containsNode(r))) {
                                            o("FocusManager").focusFirst(l.autoFocusQuery || o("focusScopeQueries").headerFirstTabbableSecondScopeQuery, s, {
                                                preventScroll: !0
                                            }), g.current = e;
                                            return
                                        }
                                    }
                                }
                            }
                        }),
                        focusKey: e
                    }
                }
            }, []);
        m(function() {
            if (l != null && (h.current = l, g.current !== l)) {
                if (g.current = null, u && u.current) {
                    var e = u.current;
                    g.current = l;
                    var t = window.requestAnimationFrame(function() {
                        e.focus({
                            preventScroll: !0
                        })
                    });
                    return function() {
                        window.cancelAnimationFrame(t)
                    }
                }
                y(l)
            }
        }, [l, u, y]);
        var C = p(function() {
            return {
                requestFocus: function(t, n, r, o) {
                    g.current !== t && (a.current.push({
                        autoFocusQuery: o,
                        focusLevel: r,
                        ref: n
                    }), h.current === t && y(t))
                }
            }
        }, [y]);
        return s.jsx(r("FocusAppWrapper.react"), {
            children: s.jsx(f.Provider, {
                value: C,
                children: t
            })
        })
    }
    h.displayName = h.name + " [from " + i.id + "]";
    var y = h,
        C = g;
    l.CometRouterFocusManager = y, l.useCometFocusProvider = C
}), 98)