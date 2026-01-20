__d("react-relay/relay-hooks/usePaginationFragment", ["react", "react-relay/relay-hooks/useLoadMoreFunction", "react-relay/relay-hooks/useRefetchableFragmentInternal", "react-relay/relay-hooks/useRelayEnvironment", "react-relay/relay-hooks/useStaticFragmentNodeWarning", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = l.useCallback,
        u = l.useDebugValue,
        c = l.useState,
        d = n("relay-runtime").RelayFeatureFlags,
        m = n("relay-runtime").getFragment,
        p = n("relay-runtime").getFragmentIdentifier,
        _ = n("relay-runtime").getPaginationMetadata;

    function f(e, t) {
        var r = m(e);
        n("react-relay/relay-hooks/useStaticFragmentNodeWarning")(r, "first argument of usePaginationFragment()");
        var o = "usePaginationFragment()",
            a = _(r, o),
            i = a.connectionPathInFragmentData,
            l = a.paginationRequest,
            u = a.paginationMetadata,
            c = n("react-relay/relay-hooks/useRefetchableFragmentInternal")(r, t, o),
            d = c.fragmentData,
            f = c.fragmentRef,
            h = c.refetch,
            y = p(r, f),
            C = g({
                componentDisplayName: o,
                connectionPathInFragmentData: i,
                direction: "backward",
                fragmentData: d,
                fragmentIdentifier: y,
                fragmentNode: r,
                fragmentRef: f,
                paginationMetadata: u,
                paginationRequest: l
            }),
            b = C[0],
            v = C[1],
            S = C[2],
            R = C[3],
            L = g({
                componentDisplayName: o,
                connectionPathInFragmentData: i,
                direction: "forward",
                fragmentData: d,
                fragmentIdentifier: y,
                fragmentNode: r,
                fragmentRef: f,
                paginationMetadata: u,
                paginationRequest: l
            }),
            E = L[0],
            k = L[1],
            I = L[2],
            T = L[3],
            D = s(function(e, t) {
                return T(), R(), h(e, babelHelpers.extends({}, t, {
                    __environment: void 0
                }))
            }, [T, R, h]);
        return {
            data: d,
            loadNext: E,
            loadPrevious: b,
            hasNext: k,
            hasPrevious: v,
            isLoadingNext: I,
            isLoadingPrevious: S,
            refetch: D
        }
    }

    function g(e) {
        var t = n("react-relay/relay-hooks/useRelayEnvironment")(),
            r = c(!1),
            o = r[0],
            a = r[1],
            i = function(n) {
                var e, r = (e = t.getScheduler()) == null ? void 0 : e.schedule;
                r ? r(function() {
                    a(n)
                }) : a(n)
            },
            l = {
                start: function() {
                    return i(!0)
                },
                complete: function() {
                    return i(!1)
                },
                error: function() {
                    return i(!1)
                },
                unsubscribe: d.ENABLE_USE_PAGINATION_IS_LOADING_FIX ? function() {
                    return i(!1)
                } : void 0
            },
            s = function() {
                return i(!1)
            },
            u = n("react-relay/relay-hooks/useLoadMoreFunction")(babelHelpers.extends({}, e, {
                observer: l,
                onReset: s
            })),
            m = u[0],
            p = u[1],
            _ = u[2];
        return [m, p, o, _]
    }
    a.exports = f
}), null)