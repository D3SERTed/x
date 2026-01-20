__d("PolarisNotificationsNavItem.react", ["CometErrorBoundary.react", "CometPlaceholder.react", "HeroInteractionIgnoreWithDiv.react", "IGDSHeartPanoFilledIcon.react", "IGDSHeartPanoOutlineIcon.react", "InstagramODS", "PolarisActivityStoryActions", "PolarisNavigationActionConstants", "PolarisNavigationHelpers", "PolarisNavigationItem.react", "PolarisNavigationStrings", "PolarisReactRedux.react", "PolarisRoutes", "deferredLoadComponent", "polarisNavigationSelectors", "react", "react-compiler-runtime", "requireDeferred", "useCurrentRoute", "useMatchViewport", "usePolarisNotificationsActivityFeedChecked"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useState,
        m = r("deferredLoadComponent")(r("requireDeferred")("PolarisNotificationsNavBadge.react").__setRef("PolarisNotificationsNavItem.react")),
        p = r("deferredLoadComponent")(r("requireDeferred")("PolarisNotificationsNavBannerWrapper.react").__setRef("PolarisNotificationsNavItem.react"));

    function _(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = s.jsx(r("HeroInteractionIgnoreWithDiv.react"), {
            children: s.jsx(f, babelHelpers.extends({}, e))
        }), t[0] = e, t[1] = n) : n = t[1], n
    }

    function f(e) {
        var t, n = o("react-compiler-runtime").c(15),
            a = o("PolarisReactRedux.react").useDispatch(),
            l = r("usePolarisNotificationsActivityFeedChecked")(),
            u = d(!1),
            c = u[0],
            _ = u[1],
            f = r("useCurrentRoute")(),
            h = (f == null || (t = f.polarisRouteConfig) == null ? void 0 : t.pageID) === "boostMediaPage",
            y = c && !h,
            C = e.onClick,
            b;
        n[0] !== a || n[1] !== c || n[2] !== l || n[3] !== C ? (b = function() {
            c && (a(o("PolarisActivityStoryActions").activityFeedChecked()), l()), C()
        }, n[0] = a, n[1] = c, n[2] = l, n[3] = C, n[4] = b) : b = n[4];
        var v = b,
            S;
        n[5] !== a ? (S = function() {
            a(o("PolarisActivityStoryActions").activityBannerDismissed())
        }, n[5] = a, n[6] = S) : S = n[6];
        var R = S,
            L;
        n[7] !== v || n[8] !== R ? (L = function(t) {
            return s.jsx(r("CometErrorBoundary.react"), {
                type: "warn",
                children: s.jsx(r("CometPlaceholder.react"), {
                    fallback: null,
                    name: i.id,
                    children: s.jsx(p, {
                        children: t,
                        onClick: v,
                        onTooltipHide: R
                    })
                })
            })
        }, n[7] = v, n[8] = R, n[9] = L) : L = n[9];
        var E = L,
            k;
        n[10] === Symbol.for("react.memo_cache_sentinel") ? (k = s.jsx(r("CometErrorBoundary.react"), {
            type: "warn",
            children: s.jsx(r("CometPlaceholder.react"), {
                fallback: null,
                name: i.id,
                children: s.jsx(m, {
                    onBadgeStateChange: _
                })
            })
        }), n[10] = k) : k = n[10];
        var I = y ? E : void 0,
            T;
        return n[11] !== v || n[12] !== e || n[13] !== I ? (T = s.jsx(g, babelHelpers.extends({
            badge: k,
            handleClick: v,
            tooltip: I
        }, e)), n[11] = v, n[12] = e, n[13] = I, n[14] = T) : T = n[14], T
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(17),
            n = e.badge,
            a = e.handleClick,
            i = e.tooltip,
            l = e.hasOpenSubpanel,
            u = e.hasPadding,
            c = e.modalOpen,
            d = e.productAttribution,
            m = e.size,
            p = e.testid,
            _ = l === void 0 ? !1 : l,
            f = u === void 0 ? !0 : u,
            g = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDesktopNavMenuOpen),
            h = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDirectDropdownOpen),
            y = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsLiveCreationModalOpen),
            C = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getCurrentNavSelection) === o("PolarisNavigationActionConstants").NAVIGATION_SECTION_ACTIVITY,
            b = (c || C) && !g && !h && !y,
            v = r(b ? "IGDSHeartPanoFilledIcon.react" : "IGDSHeartPanoOutlineIcon.react"),
            S;
        t[0] !== v || t[1] !== m ? (S = s.jsx(v, {
            alt: o("PolarisNavigationStrings").NOTIFICATIONS_TEXT,
            size: m
        }), t[0] = v, t[1] = m, t[2] = S) : S = t[2];
        var R = S,
            L;
        t[3] !== a ? (L = function(t) {
            r("InstagramODS").incr("web.navigation.click.desktop.activity"), t.preventDefault(), a()
        }, t[3] = a, t[4] = L) : L = t[4];
        var E = L,
            k = r("useMatchViewport")("max", "width", o("PolarisNavigationHelpers").BOTTOM_STYLING_MAX_WIDTH),
            I = !k,
            T = k ? o("PolarisRoutes").ACTIVITY_FEED_PATH : void 0,
            D = I ? void 0 : o("PolarisNavigationActionConstants").NAVIGATION_SECTION_ACTIVITY,
            x;
        return t[5] !== n || t[6] !== E || t[7] !== _ || t[8] !== f || t[9] !== R || t[10] !== b || t[11] !== d || t[12] !== T || t[13] !== D || t[14] !== p || t[15] !== i ? (x = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuNotificationsClick",
            badge: n,
            "data-testid": void 0,
            hasOpenSubpanel: _,
            hasPadding: f,
            href: T,
            icon: R,
            isActive: b,
            label: o("PolarisNavigationStrings").NOTIFICATIONS_TEXT,
            onClick: E,
            productAttribution: d,
            section: D,
            tooltip: i
        }), t[5] = n, t[6] = E, t[7] = _, t[8] = f, t[9] = R, t[10] = b, t[11] = d, t[12] = T, t[13] = D, t[14] = p, t[15] = i, t[16] = x) : x = t[16], x
    }
    l.default = _
}), 98)