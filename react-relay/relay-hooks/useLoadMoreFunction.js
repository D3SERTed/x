__d("react-relay/relay-hooks/useLoadMoreFunction", ["invariant", "react", "react-relay/relay-hooks/getConnectionState", "react-relay/relay-hooks/useFetchTrackingRef", "react-relay/relay-hooks/useIsMountedRef", "react-relay/relay-hooks/useIsOperationNodeActive", "react-relay/relay-hooks/useLoadMoreFunction_EXPERIMENTAL", "react-relay/relay-hooks/useRelayEnvironment", "relay-runtime", "warning"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = n("react")),
        u = s.useCallback,
        c = s.useEffect,
        d = s.useState,
        m = n("relay-runtime").__internal.fetchQuery,
        p = n("relay-runtime").RelayFeatureFlags,
        _ = n("relay-runtime").createOperationDescriptor,
        f = n("relay-runtime").getPaginationVariables,
        g = n("relay-runtime").getRefetchMetadata,
        h = n("relay-runtime").getSelector;

    function y(e) {
        return p.ENABLE_ACTIVITY_COMPATIBILITY ? n("react-relay/relay-hooks/useLoadMoreFunction_EXPERIMENTAL")(e) : C(e)
    }

    function C(e) {
        var t = e.direction,
            r = e.fragmentNode,
            o = e.fragmentRef,
            a = e.fragmentIdentifier,
            i = e.fragmentData,
            s = e.connectionPathInFragmentData,
            p = e.paginationRequest,
            y = e.paginationMetadata,
            C = e.componentDisplayName,
            b = e.observer,
            v = e.onReset,
            S = n("react-relay/relay-hooks/useRelayEnvironment")(),
            R = n("react-relay/relay-hooks/useFetchTrackingRef")(),
            L = R.isFetchingRef,
            E = R.startFetch,
            k = R.disposeFetch,
            I = R.completeFetch,
            T = g(r, C),
            D = T.identifierInfo,
            x = (D == null ? void 0 : D.identifierField) != null && i != null && typeof i == "object" ? i[D.identifierField] : null,
            $ = n("react-relay/relay-hooks/useIsMountedRef")(),
            P = d(S),
            N = P[0],
            M = P[1],
            w = d(a),
            A = w[0],
            F = w[1],
            O = n("react-relay/relay-hooks/useIsOperationNodeActive")(r, o),
            B = S !== N || a !== A;
        B && (k(), v(), M(S), F(a));
        var W = n("react-relay/relay-hooks/getConnectionState")(t, r, i, s),
            q = W.cursor,
            U = W.hasMore;
        c(function() {
            return function() {
                k()
            }
        }, [k]);
        var V = i == null || O,
            H = u(function(e, a) {
                var i = a == null ? void 0 : a.onComplete;
                if ($.current !== !0) return n("warning")(!1, "Relay: Unexpected fetch on unmounted component for fragment `%s` in `%s`. It looks like some instances of your component are still trying to fetch data but they already unmounted. Please make sure you clear all timers, intervals, async calls, etc that may trigger a fetch.", r.name, C), {
                    dispose: function() {}
                };
                var s = h(r, o);
                if (L.current === !0 || V) return s == null && n("warning")(!1, "Relay: Unexpected fetch while using a null fragment ref for fragment `%s` in `%s`. When fetching more items, we expect initial fragment data to be non-null. Please make sure you're passing a valid fragment ref to `%s` before paginating.", r.name, C, C), i && i(null), {
                    dispose: function() {}
                };
                s != null && s.kind !== "PluralReaderSelector" || l(0, 14120, r.name, C);
                var u = s.owner.variables,
                    c = s.variables,
                    d = a == null ? void 0 : a.UNSTABLE_extraVariables,
                    g = babelHelpers.extends({}, u, c),
                    v = f(t, e, q, g, babelHelpers.extends({}, d), y);
                D != null && (typeof x != "string" && n("warning")(!1, "Relay: Expected result to have a string  `%s` in order to refetch, got `%s`.", D.identifierField, x), v[D.identifierQueryVariableName] = x);
                var R = _(p, v, {
                    force: !0
                });
                return m(S, R).subscribe(babelHelpers.extends({}, b, {
                    start: function(t) {
                        E(t), b.start && b.start(t)
                    },
                    complete: function() {
                        I(), b.complete && b.complete(), i && i(null)
                    },
                    error: function(t) {
                        I(), b.error && b.error(t), i && i(t)
                    }
                })), {
                    dispose: k
                }
            }, [S, x, t, q, E, k, I, L, V, r.name, o, C]);
        return [H, U, k]
    }
    a.exports = y
}), null)