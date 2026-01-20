__d("PolarisNavigationLayoutContext", ["PolarisIsLoggedIn", "PolarisNavigationHelpers", "PolarisUA", "react", "react-compiler-runtime", "useHasLoggedOutMobileBottomNav", "useMatchViewport", "usePolarisHideNavQueryParam", "usePolarisIsSmallScreen", "usePolarisRouteConfig", "useShowDailyLimitEnforcementScreenByURL"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useMemo,
        p = c({
            collapseNav: !1,
            enableTopNavOnMediaStyling: !1,
            forceHideMobileLoggedOutDialog: !1,
            forceTransparentTopNav: !1,
            hideBottomNavigation: !1,
            hideNavigation: !1,
            navigationPosition: "start",
            showLabels: !1,
            topNavPrimaryCTA: "none",
            topNavSecondaryCTA: "none"
        });

    function _(e) {
        var t = o("react-compiler-runtime").c(14),
            n = e.children,
            a = e.hideNavigation,
            i = a === void 0 ? !1 : a,
            l = r("usePolarisRouteConfig")(),
            u = l.collapseNav,
            c = l.enableTopNavOnMediaStyling,
            d = l.forceHideMobileLoggedOutDialog,
            m = l.forceTransparentTopNav,
            _ = l.topNavPrimaryCTA,
            f = l.topNavSecondaryCTA,
            g = l.hideBottomNavigation,
            h = l.hideNavigation,
            y = u === void 0 ? !1 : u,
            C = c === void 0 ? !1 : c,
            b = d === void 0 ? !1 : d,
            v = m === void 0 ? !1 : m,
            S = _ === void 0 ? "none" : _,
            R = f === void 0 ? "none" : f,
            L = g === void 0 ? !1 : g,
            E = h === void 0 ? !1 : h,
            k = !r("useHasLoggedOutMobileBottomNav")() && !o("PolarisIsLoggedIn").isLoggedIn() && o("PolarisUA").isMobile() || L,
            I = r("useShowDailyLimitEnforcementScreenByURL")(),
            T = r("usePolarisHideNavQueryParam")() || I || i || E,
            D = r("usePolarisIsSmallScreen")() ? "bottom" : "start",
            x = r("useMatchViewport")("min", "width", o("PolarisNavigationHelpers").SHOW_LABELS_MIN_WIDTH),
            $;
        t[0] !== y || t[1] !== C || t[2] !== b || t[3] !== v || t[4] !== k || t[5] !== T || t[6] !== D || t[7] !== x || t[8] !== S || t[9] !== R ? ($ = {
            collapseNav: y,
            enableTopNavOnMediaStyling: C,
            forceHideMobileLoggedOutDialog: b,
            forceTransparentTopNav: v,
            hideBottomNavigation: k,
            hideNavigation: T,
            navigationPosition: D,
            showLabels: x,
            topNavPrimaryCTA: S,
            topNavSecondaryCTA: R
        }, t[0] = y, t[1] = C, t[2] = b, t[3] = v, t[4] = k, t[5] = T, t[6] = D, t[7] = x, t[8] = S, t[9] = R, t[10] = $) : $ = t[10];
        var P = $,
            N;
        return t[11] !== n || t[12] !== P ? (N = s.jsx(p.Provider, {
            value: P,
            children: n
        }), t[11] = n, t[12] = P, t[13] = N) : N = t[13], N
    }

    function f() {
        return d(p)
    }
    l.PolarisNavigationLayoutContextProvider = _, l.usePolarisNavigationLayoutContext = f
}), 98)