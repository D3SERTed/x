__d("HeroPlaceholder.react", ["HeroFallbackTracker.react", "HeroInteractionContext", "HeroInteractionIDContext", "HeroPlaceholderUtils", "react", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useLayoutEffect,
        p = u.useRef,
        _ = function(t) {
            var e = t.children;
            return e
        };

    function f(e) {
        var t = e.cb,
            n = p(!1);
        return m(function() {
            n.current || (t(), n.current = !0)
        }), null
    }
    f.displayName = f.name + " [from " + i.id + "]";

    function g(e) {
        var t, n = e.children,
            a = e.fallback,
            i = e.name,
            l = e.unstable_avoidThisFallback,
            u = e.unstable_onSuspense,
            _ = d(o("HeroInteractionContext").Context),
            g = d(r("HeroInteractionIDContext")),
            h = r("useStable")(o("HeroPlaceholderUtils").getSimpleUUID),
            y = (t = e.placeholderUUID) != null ? t : h,
            C = r("useStable")(o("HeroPlaceholderUtils").getSimpleUUID),
            b = p(!1),
            v = n,
            S = c(function(e) {
                if (g != null && _.suspenseCallback(g, y, _.pageletStack, e, i != null ? i : "Unnamed Suspense"), u) {
                    var t, n = (t = o("HeroPlaceholderUtils").createThenableDescription(e)) != null ? t : "";
                    u(n, i != null ? i : "Unnamed Suspense")
                }
            }, [_, g, i, y, u]);
        m(function() {
            if (b.current === !1 && g != null && g != null) return _.hold(g, _.pageletStack, "Hydration", C, i),
                function() {
                    return _.unhold(g, C)
                }
        }, [_, g, i, C]);
        var R = function() {
            b.current = !0, g != null && _.unhold(g, C)
        };
        return s.jsxs(s.Suspense, {
            fallback: s.jsxs(s.Fragment, {
                children: [a, s.jsx(f, {
                    cb: R
                }), s.jsx(r("HeroFallbackTracker.react"), {
                    uuid: y
                })]
            }),
            name: i,
            suspenseCallback: S,
            unstable_avoidThisFallback: l,
            children: [s.jsx(f, {
                cb: R
            }), v]
        })
    }
    g.displayName = g.name + " [from " + i.id + "]", g.displayName = "HeroPlaceholder", l.default = g
}), 98)