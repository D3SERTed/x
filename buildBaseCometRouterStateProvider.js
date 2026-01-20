__d("buildBaseCometRouterStateProvider", ["CometPassiveGetRouterStateContext", "CometPassiveGetRouterStatusContext", "CometRouteStoreContext", "CometRouterDispatcherContext", "CometRouterFocusManager.react", "CometRouterLoadingContextInternals_DO_NOT_USE", "CometRouterMaintainedRoutesStateContext", "CometRouterPushViewStackContext", "CometRouterRouteTopNavTypeContext", "CometRouterStateContext", "CometRouterUIComponentContext", "asyncToGeneratorRuntime", "getTopMostRoute", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useLayoutEffect,
        m = u.useMemo,
        p = u.useOptimistic,
        _ = u.useState,
        f = u.useTransition,
        g = [],
        h = {
            loading: !1
        };

    function y(e, t, a) {
        var l = a.uiComponents,
            u = l === void 0 ? {} : l,
            y = a.disableReactTransition,
            C = y === void 0 ? !1 : y;

        function b(a) {
            var i, l, y = _(function() {
                    return e.getCurrentRouterState()
                }),
                b = y[0],
                v = y[1],
                S = _(function() {
                    return e.getMaintainedRouteState()
                }),
                R = S[0],
                L = S[1],
                E = t(),
                k = E[0],
                I = f(),
                T = I[0],
                D = I[1],
                x = p(b),
                $ = x[0],
                P = x[1];
            c(function() {
                var t = e.getCurrentRouterState(),
                    n = e.getMaintainedRouteState();
                v(t), L(n);
                var r = e.listen(function(t, n, r) {
                        var o = e.getCurrentRouterState(),
                            a = e.getMaintainedRouteState();
                        t === !0 ? D(function() {
                            P(o), v(o), L(a), n == null || n(!0), r == null || r()
                        }) : (v(o), L(a), n == null || n(!0))
                    }),
                    o = e.setUnloadListener(function(e, t, n, r, o, a, i) {
                        k({
                            body: a,
                            cancel: n,
                            confirm: e,
                            onCloseButtonPress: i,
                            primaryAction: t,
                            secondaryAction: r,
                            title: o
                        })
                    });
                return function() {
                    r.cancel(), o.cancel()
                }
            }, [D, P, k]), d(function() {
                e.markNavigationAsCommitted_INTERNAL_ONLY(b.routeKey)
            }, [b]);
            var N = e.dispatcher,
                M = m(function() {
                    return C ? N : N.withOverrides(function(e) {
                        return {
                            go: function(r, o) {
                                D(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                                    yield e.goAsync(r, o)
                                }))
                            },
                            goTo: function(r, o) {
                                D(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                                    yield e.goToAsync(r, o)
                                }))
                            }
                        }
                    })
                }, [N, D]),
                w = m(function() {
                    return C ? h : $ == null || $ === b ? {
                        loading: T
                    } : {
                        currentState: b,
                        loading: T,
                        nextState: $
                    }
                }, [$, b, T]),
                A = a.children;
            return s.jsx(r("CometRouterUIComponentContext").Provider, {
                value: u,
                children: s.jsx(r("CometRouterDispatcherContext").Provider, {
                    value: M,
                    children: s.jsx(r("CometRouterLoadingContextInternals_DO_NOT_USE").Provider, {
                        value: w,
                        children: s.jsx(r("CometRouterStateContext").Provider, {
                            value: b,
                            children: s.jsx(r("CometPassiveGetRouterStateContext").Provider, {
                                value: e.getCurrentRouterState,
                                children: s.jsx(r("CometPassiveGetRouterStatusContext").Provider, {
                                    value: e.getCurrentRouterStatus,
                                    children: s.jsx(r("CometRouterMaintainedRoutesStateContext").Provider, {
                                        value: R,
                                        children: s.jsx(r("CometRouterPushViewStackContext").Provider, {
                                            value: (i = b.pushViewStack) != null ? i : g,
                                            children: s.jsx(r("CometRouteStoreContext").Provider, {
                                                value: e.store,
                                                children: s.jsx(r("CometRouterRouteTopNavTypeContext").Provider, {
                                                    value: (l = r("getTopMostRoute")(b).topNavType) != null ? l : "default",
                                                    children: s.jsx(o("CometRouterFocusManager.react").CometRouterFocusManager, {
                                                        children: typeof A == "function" ? A(b) : A
                                                    })
                                                })
                                            })
                                        })
                                    })
                                })
                            })
                        })
                    })
                })
            })
        }
        return b.displayName = b.name + " [from " + i.id + "]", b
    }
    l.default = y
}), 98)