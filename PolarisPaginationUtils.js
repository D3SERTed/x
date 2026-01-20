__d("PolarisPaginationUtils", ["invariant", "polarisGetPaginationInfoFromPageInfo"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
            endCursor: null,
            hasNextPage: null,
            hasPreviousPage: null,
            isFetching: !1,
            loadedCount: 0,
            startCursor: null,
            visibleCount: 0
        },
        u = "FETCH_NOOP",
        c = "FETCH_FIRST",
        d = "FETCH_FIRST_AFTER",
        m = "FETCH_FAILURE";

    function p(t) {
        var n = t != null ? t : e;
        return n.hasNextPage
    }

    function _(t) {
        var n = t != null ? t : e;
        return n.loadedCount && n.loadedCount > n.visibleCount || p(n)
    }

    function f(t) {
        var n = t != null ? t : e;
        return n.hasPreviousPage
    }

    function g(t) {
        var n = t != null ? t : e;
        return n.visibleCount
    }

    function h(t) {
        var n = t != null ? t : e;
        return n.loadedCount
    }

    function y(t) {
        var n = t != null ? t : e;
        return n.isFetching
    }

    function C(t) {
        var n = t != null ? t : e;
        return n.endCursor
    }

    function b(t) {
        var n, r, o, a;
        return t == null ? e : {
            endCursor: (n = t.endCursor) != null ? n : "",
            hasNextPage: (r = t.hasNextPage) != null ? r : !1,
            hasPreviousPage: (o = t.hasPreviousPage) != null ? o : null,
            isFetching: t.isFetching,
            loadedCount: t.loadedCount,
            startCursor: (a = t.startCursor) != null ? a : null,
            visibleCount: t.visibleCount
        }
    }

    function v(t, n) {
        return t === void 0 && (t = e), babelHelpers.extends({}, t, {
            isFetching: n
        })
    }

    function S(t, n, o, a, i) {
        t === void 0 && (t = e), i === void 0 && (i = !1);
        var l = t,
            p = l.isFetching,
            _ = l.loadedCount,
            f = l.visibleCount,
            g = a ? r("polarisGetPaginationInfoFromPageInfo")(a) : {};
        switch (n.type) {
            case u:
                f = Math.min(n.visibleTarget, _), p = n.isFetching;
                break;
            case c:
                _ = 0;
            case d:
                o != null && a != null || s(0, 51423), _ += o.length, f = i ? 0 : Math.min(n.visibleTarget, _), p = n.isFetching;
                break;
            case m:
                p = !1;
                break
        }
        return babelHelpers.extends({}, t, g, {
            isFetching: p,
            loadedCount: _,
            visibleCount: f
        })
    }

    function R(t, n, o, a) {
        return a === void 0 && (a = !1), babelHelpers.extends({}, e, r("polarisGetPaginationInfoFromPageInfo")(o), {
            loadedCount: n.length,
            visibleCount: a ? 0 : Math.min(t, n.length)
        })
    }

    function L(t, n) {
        t === void 0 && (t = e);
        var r = babelHelpers.extends({}, t, n({
                loadedCount: t.loadedCount,
                visibleCount: t.visibleCount
            })),
            o = r.loadedCount,
            a = r.visibleCount;
        return babelHelpers.extends({}, t, {
            loadedCount: o,
            visibleCount: Math.min(a, o)
        })
    }

    function E(t, n) {
        return t === void 0 && (t = e), n === void 0 && (n = e), babelHelpers.extends({}, n, {
            loadedCount: n.loadedCount + t.loadedCount,
            visibleCount: n.visibleCount + t.visibleCount
        })
    }
    l.FETCH_NOOP = u, l.FETCH_FIRST = c, l.FETCH_FIRST_AFTER = d, l.FETCH_FAILURE = m, l.canFetchMorePagination = p, l.hasNextPage = _, l.hasPreviousPage = f, l.getVisibleCount = g, l.getLoadedCount = h, l.isFetching = y, l.getEndCursor = C, l.createPaginationState = b, l.setPaginationFetching = v, l.reduceFetchResult = S, l.reducePrefetchedResult = R, l.updatePaginationCounts = L, l.updatePagination = E
}), 98)