__d("useCometRouterLinkEventHandlers", ["ExecutionEnvironment", "ODS", "emptyFunction", "gkx", "react", "useCometRouterLinkEventHandlersBase"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = s || (s = o("react")),
        d = c.useCallback,
        m = c.useMemo,
        p = /async(?:-post)?|dialog(?:-post)?|theater|toggle/;

    function _(e) {
        "use no forget";
        var t = e.dispatcherExtras,
            n = e.href,
            a = e.isRouterLink,
            i = e.onBlur,
            l = e.onFocus,
            s = e.onHoverEnd,
            c = e.onHoverMove,
            _ = e.onHoverStart,
            f = e.onPress,
            g = e.onPressStart,
            h = e.onTransitionOptimistic,
            y = e.prefetchQueriesOnHover,
            C = e.prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING,
            b = e.preloadCodeOnMount,
            v = e.preventLocalNavigation,
            S = e.rel,
            R = e.target,
            L = y === !0 ? "button_aggressive" : "button",
            E = m(function() {
                var e = !r("gkx")("20935") && S != null && S.match(p) != null;
                return a && !e
            }, [a, S]),
            k = d(function() {
                (u || (u = o("ODS"))).bumpEntityKey(2994, "comet_preloading", "prefetch_route_queries." + L + ".preloaded")
            }, [L]),
            I = d(function() {
                (u || (u = o("ODS"))).bumpEntityKey(2994, "comet_preloading", "prefetch_route_queries." + L + ".used")
            }, [L]),
            T = d(function(e) {
                return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
            }, []),
            D = r("useCometRouterLinkEventHandlersBase")({
                delayQueryCleanup: !0,
                dispatcherExtras: t,
                href: n,
                isRouterLink: E,
                onBlur: i,
                onFocus: l,
                onHoverEnd: s,
                onHoverMove: c,
                onHoverStart: _,
                onPress: f,
                onPressStart: g,
                onQueryPreload: k,
                onQueryUsed: I,
                onTransitionOptimistic: h,
                prefetchQueriesOnHover: y,
                prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING: C,
                preloadCodeOnMount: b,
                preventLocalNavigation: v,
                shouldTriggerNavOnPress: T,
                target: R
            }),
            x = D.onBlur,
            $ = D.onFocus,
            P = D.onHoverEnd,
            N = D.onHoverMove,
            M = D.onHoverStart,
            w = D.onPress,
            A = D.onPressStart;
        return {
            onBlur: x,
            onFocus: $,
            onHoverEnd: P,
            onHoverMove: N,
            onHoverStart: M,
            onPress: w,
            onPressStart: A
        }
    }

    function f(e) {
        var t, n = e.dispatcherExtras,
            o = e.href,
            a = e.isRouterLink,
            i = e.onBlur,
            l = e.onFocus,
            s = e.onHoverEnd,
            u = e.onHoverMove,
            c = e.onHoverStart,
            d = e.onPress,
            m = e.onPressStart,
            p = e.onTransitionOptimistic,
            _ = e.prefetchQueriesOnHover,
            f = e.prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING,
            g = e.preloadCodeOnMount,
            h = e.preventLocalNavigation,
            y = e.rel,
            C = e.target;
        return {
            onBlur: t = r("emptyFunction"),
            onFocus: t,
            onHoverEnd: t,
            onHoverMove: t,
            onHoverStart: t,
            onPress: t,
            onPressStart: t
        }
    }
    var g = (e || (e = r("ExecutionEnvironment"))).canUseDOM ? _ : f,
        h = g;
    l.default = h
}), 98)