__d("useFBMutationWithTracing", ["react", "useCometInteractionTracing", "useFBMutation"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e, t) {
        var n = t.interactionClass,
            o = t.qplEvent,
            a = t.tracePolicy,
            i = t.traceType,
            l = i === void 0 ? "INTERACTION" : i,
            u = r("useFBMutation")(e),
            c = u[0],
            d = u[1],
            m = r("useCometInteractionTracing")(o, n, l, a),
            p = s(function(e) {
                var t = null,
                    n = null,
                    r = {
                        dispose: function() {
                            var e, r;
                            (e = t) == null || e.failTrace("Mutation cancelled", !0), (r = n) == null || r.dispose(), t = null, n = null
                        }
                    },
                    o = m(function(o) {
                        t = o;
                        var a = function(t) {
                            var e = t.onError,
                                a = babelHelpers.extends({}, t, {
                                    onError: function(n) {
                                        e == null || e(n), o.addAnnotation("errorName", n.name), o.failTrace(n.message, !0)
                                    }
                                });
                            return n = c(a), r
                        };
                        e(o, a)
                    });
                return [o, r]
            }, [m, c]);
        return [p, d]
    }
    l.useFBMutationWithTracing = u
}), 98)