__d("CometRouterFocusRegion.react", ["CometRouterFocusManager.react", "CometRouterStateContext", "HiddenSubtreePassiveContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useEffect,
        m = u.useRef,
        p = s.unstable_Scope,
        _ = s.createContext(-1);

    function f(e) {
        var t = e.autoFocusQuery,
            n = e.children,
            a = m(null),
            i = m(null),
            l = c(r("HiddenSubtreePassiveContext")),
            u = o("CometRouterFocusManager.react").useCometFocusProvider(),
            f = c(_),
            g = c(r("CometRouterStateContext")),
            h = g == null ? void 0 : g.routeKey;
        return d(function() {
            if (h != null && u) {
                if (h !== i.current)
                    if (l.getCurrentState().hiddenOrBackgrounded) {
                        var e = l.subscribeToChanges(function(n) {
                            n.hiddenOrBackgrounded || (u.requestFocus(h, a, f, t), e && (e.remove(), e = null))
                        });
                        return function() {
                            e && (e.remove(), e = null)
                        }
                    } else u.requestFocus(h, a, f, t);
                i.current = h
            }
        }, [t, u, l, h, f]), s.jsx(p, {
            ref: a,
            children: s.jsx(_.Provider, {
                value: f + 1,
                children: n
            })
        })
    }
    f.displayName = f.name + " [from " + i.id + "]";
    var g = f;
    l.default = g
}), 98)