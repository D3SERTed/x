__d("useCometRouterLinkEventHandlersBase", ["JSScheduler", "emptyFunction", "react", "useCometPreloader", "useCometRouterDispatcher", "useCometRouterLinkQueryPrefetcher"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["onNavigate_DEPRECATED_FIXME"],
        s, u, c = u || (u = o("react")),
        d = c.startTransition,
        m = c.useCallback,
        p = c.useEffect,
        _ = c.useRef;

    function f(t) {
        var n = t.delayQueryCleanup,
            o = n === void 0 ? !1 : n,
            a = t.dispatcherExtras,
            i = t.href,
            l = t.isRouterLink,
            u = t.onBlur,
            c = t.onFocus,
            f = t.onHoverEnd,
            g = t.onHoverMove,
            h = t.onHoverStart,
            y = t.onNonRouterPress,
            C = t.onPress,
            b = t.onPressStart,
            v = t.onQueryPreload,
            S = t.onQueryUsed,
            R = t.onTransitionOptimistic,
            L = t.prefetchQueriesOnHover,
            E = t.prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING,
            k = t.preloadCodeOnMount,
            I = t.preventLocalNavigation,
            T = t.shouldTriggerNavOnPress,
            D = t.target,
            x = l && I !== !0 && (D == null || D === "_self"),
            $ = L === !0 ? "button_aggressive" : "button",
            P = r("useCometRouterDispatcher")(),
            N = _(null),
            M = _(null),
            w = a != null ? a : {},
            A = w.onNavigate_DEPRECATED_FIXME,
            F = babelHelpers.objectWithoutPropertiesLoose(w, e),
            O = r("useCometRouterLinkQueryPrefetcher")({
                delayCleanup: o,
                dispatcherExtras: F,
                href: i,
                isRouterLink: x,
                onQueryPreload: v,
                onQueryUsed: S
            }),
            B = O.cancelPrefetchRouteQueries,
            W = O.getPrefetchedQueryContainerAndMarkAsUsed,
            q = O.prefetchRouteQueries,
            U = function(t) {
                if (T(t)) {
                    if (!x) y == null || y(t);
                    else if (P && i != null) {
                        var e, n = W();
                        P.go(i, babelHelpers.extends({
                            eventTimestamp: t == null || (e = t.nativeEvent) == null ? void 0 : e.timestamp,
                            onNavigate_DEPRECATED_FIXME: function(t) {
                                n == null || n.cancel(), A == null || A(t)
                            },
                            onTransitionOptimistic: R,
                            prefetcher: n
                        }, a))
                    }
                }
            },
            V = function(t) {
                C == null || C(t), d(function() {
                    R == null || R(), U(t)
                })
            },
            H = a == null ? void 0 : a.target,
            G = m(function() {
                i != null && N.current !== i && x && (s || (s = r("JSScheduler"))).scheduleSpeculativeCallback(function() {
                    P != null && N.current !== i && (N.current = i, P.preloadRouteCode(i, H))
                })
            }, [P, i, H, x]),
            z = r("useCometPreloader")($, G, q, E === !0 ? r("emptyFunction") : B),
            j = z.onFocusInPreloader,
            K = z.onFocusOutPreloader,
            Q = z.onHighIntentPreloader,
            X = z.onHoverInPreloader,
            Y = z.onHoverMovePreloader,
            J = z.onHoverOutPreloader,
            Z = z.onPressInPreloader,
            ee = m(function() {
                i != null && M.current !== i && x && (M.current = i, Q(!0))
            }, [i, x, Q]),
            te = function(t) {
                b == null || b(t), Z(t)
            },
            ne = function(t) {
                h == null || h(t), x && X(t)
            },
            re = function(t) {
                g == null || g(t), Y(t)
            },
            oe = function(t) {
                f == null || f(t), J()
            },
            ae = function(t) {
                c == null || c(t), x && j(t)
            },
            ie = function(t) {
                u == null || u(t), K()
            };
        return p(function() {
            i != null && x && (E === !0 ? ee() : k === !0 ? G() : (s || (s = r("JSScheduler"))).scheduleSpeculativeCallback(function() {
                P == null || P.prefetchRouteDefinition(i)
            }))
        }, [P, i, x, ee, E, k, G]), {
            onBlur: ie,
            onFocus: ae,
            onHoverEnd: oe,
            onHoverMove: re,
            onHoverStart: ne,
            onPress: V,
            onPressStart: te
        }
    }
    l.default = f
}), 98)