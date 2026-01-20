__d("GlobalVideoPorts.react", ["CometErrorBoundary.react", "FBLogger", "GlobalVideoPortsContexts", "Promise", "emptyFunction", "gkx", "react", "requireDeferredForDisplay", "requireWeak", "useEmptyFunction", "useInterval"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useEffect,
        p = c.useRef,
        _ = c.useState,
        f = r("requireDeferredForDisplay")("GlobalVideoPortsImpl.react").__setRef("GlobalVideoPorts.react"),
        g = r("emptyFunction");

    function h(t) {
        var r = t.debugLoadDelayMs,
            o = t.onError,
            a = t.onLoaded,
            i = null;
        return function() {
            if (i != null) return i;
            var t = f.getModuleIfRequireable();
            return i = (t ? (e || (e = n("Promise"))).resolve(t) : f.load()).then(function(e) {
                return e
            }).then(function(e) {
                a(e)
            }).catch(function(e) {
                o(e)
            }), i
        }
    }
    var y = r("useEmptyFunction"),
        C = 3e4;

    function b(e) {
        var t = e.children,
            n = e.debugLoadDelayMs,
            a = e.debugLoadImmediately,
            i = _(function() {
                return {
                    places: new Map,
                    placesSequenceNumberNext: 0,
                    videos: new Map
                }
            }),
            l = i[0],
            s = i[1],
            c = _(null),
            f = c[0],
            g = c[1],
            b = _(null),
            v = b[0],
            S = b[1],
            R = p(s),
            L = p(g);
        m(function() {
            return R.current === null && (R.current = s), L.current === null && (L.current = g),
                function() {
                    R.current = null, L.current = null
                }
        }, []), r("useInterval")(f != null ? function() {
            f.collectGarbage()
        } : null, C, [f]);
        var E = _(function() {
                return h({
                    debugLoadDelayMs: n,
                    onError: function(t) {
                        r("FBLogger")("video").catching(t).warn("GlobalVideoPortsImpl failed to load")
                    },
                    onLoaded: function(t) {
                        S(function() {
                            return t
                        })
                    }
                })
            }),
            k = E[0];
        y(a, S);
        var I = d(function(e) {
            var t = L.current;
            if (t) {
                var n = e(function(e) {
                    var t = R.current;
                    t && t(e)
                });
                t(n)
            }
        }, []);
        return u.jsx(o("GlobalVideoPortsContexts").GlobalVideoPortsLoaderContextProvider, {
            value: k,
            children: u.jsx(o("GlobalVideoPortsContexts").GlobalVideoPortsManagerContextProvider, {
                value: f,
                children: u.jsxs(o("GlobalVideoPortsContexts").GlobalVideoPortsStateContextProvider, {
                    value: l,
                    children: [v ? u.jsx(r("CometErrorBoundary.react"), {
                        children: u.jsx(v, {
                            setGlobalVideoPortsManager: I
                        })
                    }) : null, t]
                })
            })
        })
    }
    b.displayName = b.name + " [from " + i.id + "]", l.default = b
}), 98)