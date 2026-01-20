__d("PolarisLegacyGraphQLPaginationUtils", ["invariant", "FBLogger", "PolarisAPIQuery", "PolarisPaginationUtils", "Promise", "isStringNullOrEmpty", "warning"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e;

    function u(t) {
        var a = t.getState,
            i = t.onError,
            l = t.onUpdate,
            u = t.pageSize,
            c = u === void 0 ? 12 : u,
            d = t.pagesToPreload,
            m = d === void 0 ? 1 : d,
            p = t.queryBefore,
            _ = t.queryId,
            f = t.queryOptions,
            g = t.queryParams;

        function h(e, t, n, r, a, i, l) {
            var s = typeof _ == "function" ? _(t, n, r, a, i, l) : _;
            return o("PolarisAPIQuery").query(s, babelHelpers.extends({}, g == null ? {} : g(t, n, r, a, i, l), e), f, p)
        }
        return {
            first: function(r, s, u, d, p, _) {
                return function(t, f) {
                    return a(f(), r, s, u, d, p, _) ? (e || (e = n("Promise"))).resolve() : (t(l({
                        isFetching: !0,
                        type: o("PolarisPaginationUtils").FETCH_NOOP,
                        visibleTarget: c
                    }, void 0, r, s, u, d, p, _)), h({
                        first: c * (m + 1)
                    }, r, s, u, d, p, _).then(function(e) {
                        var n = e.data;
                        return t(l({
                            isFetching: !1,
                            type: o("PolarisPaginationUtils").FETCH_FIRST,
                            visibleTarget: c
                        }, n, r, s, u, d, p, _))
                    }, function(e) {
                        return t(i(e, {
                            type: o("PolarisPaginationUtils").FETCH_FAILURE
                        }, r, s, u, d, p, _))
                    }))
                }
            },
            firstPrefetched: function(r, i, s, u, d, m, p) {
                return function(t, _) {
                    return a(_(), i, s, u, d, m, p) ? (e || (e = n("Promise"))).resolve() : t(l({
                        isFetching: !1,
                        type: o("PolarisPaginationUtils").FETCH_FIRST,
                        visibleTarget: c
                    }, r, i, s, u, d, m, p))
                }
            },
            next: function(u, d, p, _, f, g) {
                return function(t, y) {
                    var C = a(y(), u, d, p, _, f, g);
                    C || s(0, 51424);
                    var b = C.endCursor,
                        v = C.hasNextPage,
                        S = C.isFetching,
                        R = C.loadedCount,
                        L = C.visibleCount;
                    if (S) return r("warning")(!1, "can only perform one fetch at a time"), (e || (e = n("Promise"))).resolve();
                    v != null || s(0, 51425);
                    var E = L + c,
                        k = v && !!(E > R || m && E + c > R);
                    if (L < R || k ? t(l({
                            isFetching: k,
                            type: o("PolarisPaginationUtils").FETCH_NOOP,
                            visibleTarget: E
                        }, void 0, u, d, p, _, f, g)) : r("FBLogger")("ig_web").mustfix("could not update, check hasNextPage before calling getNextPageFetch"), k) {
                        !r("isStringNullOrEmpty")(b) || s(0, 51422);
                        var I = E - R + c * m;
                        return h({
                            after: b,
                            first: I
                        }, u, d, p, _, f, g).then(function(e) {
                            var n = e.data;
                            return t(l({
                                isFetching: !1,
                                type: o("PolarisPaginationUtils").FETCH_FIRST_AFTER,
                                visibleTarget: E
                            }, n, u, d, p, _, f, g))
                        }, function(e) {
                            return t(i(e, {
                                type: o("PolarisPaginationUtils").FETCH_FAILURE
                            }, u, d, p, _, f, g))
                        })
                    }
                    return (e || (e = n("Promise"))).resolve()
                }
            }
        }
    }
    l.generatePaginationActionCreators = u
}), 98)