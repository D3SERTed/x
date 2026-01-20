__d("react-relay/relay-hooks/useRefetchableFragmentInternal", ["invariant", "react", "react-relay/relay-hooks/ProfilerContext", "react-relay/relay-hooks/QueryResource", "react-relay/relay-hooks/readFragmentInternal", "react-relay/relay-hooks/useFragmentInternal", "react-relay/relay-hooks/useIsMountedRef", "react-relay/relay-hooks/useQueryLoader", "react-relay/relay-hooks/useRelayEnvironment", "relay-runtime", "warning"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = n("react-relay/relay-hooks/QueryResource").getQueryResourceForEnvironment,
        u = e || (e = n("react")),
        c = u.useCallback,
        d = u.useContext,
        m = u.useReducer,
        p = n("relay-runtime").__internal.fetchQuery,
        _ = n("relay-runtime").createOperationDescriptor,
        f = n("relay-runtime").getFragmentIdentifier,
        g = n("relay-runtime").getRefetchMetadata,
        h = n("relay-runtime").getSelector,
        y = n("relay-runtime").getValueAtPath;

    function C(e, t) {
        switch (t.type) {
            case "refetch": {
                var n;
                return babelHelpers.extends({}, e, {
                    fetchPolicy: t.fetchPolicy,
                    mirroredEnvironment: (n = t.refetchEnvironment) != null ? n : e.mirroredEnvironment,
                    onComplete: t.onComplete,
                    refetchEnvironment: t.refetchEnvironment,
                    refetchQuery: t.refetchQuery,
                    renderPolicy: t.renderPolicy
                })
            }
            case "reset":
                return {
                    fetchPolicy: void 0, mirroredEnvironment: t.environment, mirroredFragmentIdentifier: t.fragmentIdentifier, onComplete: void 0, refetchQuery: null, renderPolicy: void 0
                };
            default:
                throw t.type, new Error("useRefetchableFragmentNode: Unexpected action type")
        }
    }

    function b(e, t, r) {
        var o = n("react-relay/relay-hooks/useRelayEnvironment")(),
            a = g(e, r),
            i = a.refetchableRequest,
            u = a.fragmentRefPathInResponse,
            c = a.identifierInfo,
            _ = f(e, t),
            h = m(C, {
                fetchPolicy: void 0,
                mirroredEnvironment: o,
                mirroredFragmentIdentifier: _,
                onComplete: void 0,
                refetchEnvironment: null,
                refetchQuery: null,
                renderPolicy: void 0
            }),
            b = h[0],
            S = h[1],
            R = b.fetchPolicy,
            L = b.mirroredEnvironment,
            E = b.mirroredFragmentIdentifier,
            k = b.onComplete,
            I = b.refetchEnvironment,
            T = b.refetchQuery,
            D = b.renderPolicy,
            x = I != null ? I : o,
            $ = s(x),
            P = d(n("react-relay/relay-hooks/ProfilerContext")),
            N = x !== L || _ !== E,
            M = n("react-relay/relay-hooks/useQueryLoader")(i),
            w = M[0],
            A = M[1],
            F = M[2],
            O = t;
        if (N) S({
            environment: x,
            fragmentIdentifier: _,
            type: "reset"
        }), F();
        else if (T != null && w != null) {
            var B, W = function(t) {
                    k && k(t != null ? t : null)
                },
                q = w.source != null ? w.source : p(x, T),
                U = P.wrapPrepareQueryResource(function() {
                    return $.prepare(T, q, R, D, {
                        complete: function() {
                            W()
                        },
                        error: W
                    }, w.fetchKey, P)
                }),
                V = n("react-relay/relay-hooks/readFragmentInternal")(x, U.fragmentNode, U.fragmentRef, r).data;
            V != null || l(0, 13942);
            var H = y(V, u);
            O = H
        }
        var G = n("react-relay/relay-hooks/useFragmentInternal")(e, O, r),
            z = v(r, S, F, G, _, e, u, c, A, t, i);
        return {
            fragmentData: G,
            fragmentRef: O,
            refetch: z
        }
    }

    function v(e, t, r, o, a, i, l, s, u, d, m) {
        var p = n("react-relay/relay-hooks/useIsMountedRef")(),
            f = (s == null ? void 0 : s.identifierField) != null && o != null && typeof o == "object" ? o[s.identifierField] : null;
        return c(function(o, a) {
            if (p.current !== !0) return n("warning")(!1, "Relay: Unexpected call to `refetch` on unmounted component for fragment `%s` in `%s`. It looks like some instances of your component are still trying to fetch data but they already unmounted. Please make sure you clear all timers, intervals, async calls, etc that may trigger a fetch.", i.name, e), {
                dispose: function() {}
            };
            d == null && n("warning")(!1, "Relay: Unexpected call to `refetch` while using a null fragment ref for fragment `%s` in `%s`. When calling `refetch`, we expect initial fragment data to be non-null. Please make sure you're passing a valid fragment ref to `%s` before calling `refetch`, or make sure you pass all required variables to `refetch`.", i.name, e, e);
            var l = a == null ? void 0 : a.__environment,
                c = a == null ? void 0 : a.fetchPolicy,
                g = a == null ? void 0 : a.UNSTABLE_renderPolicy,
                y = a == null ? void 0 : a.onComplete,
                C = h(i, d),
                b, v;
            if (C == null) b = {}, v = {};
            else if (C.kind === "PluralReaderSelector") {
                var S, R, L, E;
                b = (S = (R = C.selectors[0]) == null ? void 0 : R.owner.variables) != null ? S : {}, v = (L = (E = C.selectors[0]) == null ? void 0 : E.variables) != null ? L : {}
            } else b = C.owner.variables, v = C.variables;
            var k = babelHelpers.extends({}, b, v, o);
            s != null && !Object.prototype.hasOwnProperty.call(o, s.identifierQueryVariableName) && (typeof f != "string" && n("warning")(!1, "Relay: Expected result to have a string  `%s` in order to refetch, got `%s`.", s.identifierField, f), k[s.identifierQueryVariableName] = f);
            var I = _(m, k, {
                force: !0
            });
            return u(I.request.variables, {
                __environment: l,
                __nameForWarning: "refetch",
                fetchPolicy: c
            }), t({
                fetchPolicy: c,
                onComplete: y,
                refetchEnvironment: l,
                refetchQuery: I,
                renderPolicy: g,
                type: "refetch"
            }), {
                dispose: r
            }
        }, [a, t, r, f, u])
    }
    var S;
    a.exports = b
}), null)