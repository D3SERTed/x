__d("createVideoStateHook", ["VideoPlayerHooks", "emptyFunction", "gkx", "react", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.useEffect,
        d = u.useMemo,
        m = u.useSyncExternalStore,
        p = new Set,
        _ = function(t) {
            var e = new Map;
            p.add(e);
            var n = r("emptyFunction");

            function a(t, n) {
                var r = e.get(t);
                return r || (r = {
                    consumers: new Set,
                    key: t,
                    lastValue: n
                }, e.set(t, r)), r
            }

            function i(t, n) {
                return {
                    getSnapshot: function() {
                        var r = e.get(t);
                        return r == null ? n : r.lastValue
                    },
                    setValue: function(r) {
                        var e = a(t, n),
                            o;
                        typeof r == "function" ? o = r(e.lastValue) : o = r, e.lastValue = o, e.consumers.forEach(function(e) {
                            e(o)
                        })
                    },
                    subscribe: function(r) {
                        var e = a(t, n);
                        return e.consumers.add(r),
                            function() {
                                e.consumers.delete(r)
                            }
                    }
                }
            }

            function l(e) {
                var t = r("useStable")(function() {
                        return e
                    }),
                    n = (s || (s = o("VideoPlayerHooks"))).useInstanceKey(),
                    a = d(function() {
                        return i(n, t)
                    }, [t, n]),
                    l = a.getSnapshot,
                    u = a.setValue,
                    c = a.subscribe,
                    p = m(c, l, function() {
                        return t
                    });
                return [p, u]
            }

            function u(e) {
                var t = r("useStable")(function() {
                        return e
                    }),
                    n = (s || (s = o("VideoPlayerHooks"))).useInstanceKey(),
                    a = d(function() {
                        return i(n, t)
                    }, [t, n]),
                    l = a.setValue;
                return l
            }

            function c(e) {
                var t = r("useStable")(function() {
                        return e
                    }),
                    n = (s || (s = o("VideoPlayerHooks"))).useInstanceKey(),
                    a = d(function() {
                        return i(n, t)
                    }, [t, n]),
                    l = a.getSnapshot,
                    u = a.subscribe;
                return m(u, l, function() {
                    return t
                })
            }
            return {
                setterHook: u,
                stateHook: l,
                valueHook: c
            }
        };

    function f(e) {
        c(function() {
            return function() {
                p.forEach(function(t) {
                    t.delete(e)
                })
            }
        }, [e])
    }
    var g = _,
        h = f;
    l.createVideoStateHookImpl_SafeForConcurrentRendering = _, l.createVideoStateHook = g, l.useCleanupVideoStateHooks_INTERNAL = h
}), 98)