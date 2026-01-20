__d("usePolarisSelectorWithLoggingInternal", ["FBLogger", "QuickPerformanceLogger", "err", "getErrorSafe", "qpl", "react", "react-redux-wwwig", "useGetCometRouteTracePolicy"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s || (s = o("react"))).useCallback,
        c = null,
        d = null,
        m = new Map,
        p = [],
        _ = !1;

    function f(e) {
        return {
            get: function(n, o, a) {
                try {
                    var t = Reflect.get(n, o, a),
                        i = e + "." + o;
                    return m.get(i) !== t && (p.push(i), m.set(i, t)), t
                } catch (e) {
                    var l = r("getErrorSafe")(e);
                    return r("FBLogger")("ig_web").catching(l).mustfix("Error selecting state"), _ = !0, n[o]
                }
            }
        }
    }

    function g() {
        var e = new Map;
        return {
            get: function(n, o, a) {
                try {
                    if (!e.has(o)) {
                        var t = Reflect.get(n, o, a);
                        e.set(o, new Proxy(t, f(o)))
                    }
                    return e.get(o)
                } catch (e) {
                    var i = r("getErrorSafe")(e);
                    return r("FBLogger")("ig_web").catching(i).mustfix("Error creating proxy"), _ = !0, n[o]
                }
            }
        }
    }

    function h(t, n) {
        var a = r("useGetCometRouteTracePolicy")(),
            i = u(function(n) {
                if (_) return t(n);
                var o = (e || (e = r("QuickPerformanceLogger"))).currentTimestamp();
                p = [];
                var i;
                try {
                    if (c !== n && (c = n, d = new Proxy(n, g())), d == null) throw r("err")("State proxy is null");
                    i = t(d)
                } catch (e) {
                    var l = r("getErrorSafe")(e);
                    r("FBLogger")("ig_web").catching(l).mustfix("Error in selecting state with proxy"), _ = !0, i = t(n)
                }
                return p.length > 0 && ((e || (e = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(706686551, "1885"), void 0, o), e.markerAnnotate(r("qpl")._(706686551, "1885"), {
                    string: {
                        tracePolicy: a()
                    },
                    string_array: {
                        selectors: p
                    }
                }), e.markerEnd(r("qpl")._(706686551, "1885"), _ ? 3 : 2), p = []), i
            }, [a, t]);
        return o("react-redux-wwwig").useSelector(i, n)
    }
    l.default = h
}), 98)