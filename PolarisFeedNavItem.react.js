__d("PolarisFeedNavItem.react", ["InstagramODS", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationLayoutContext", "PolarisNavigationStrings", "PolarisReactRedux.react", "PolarisRoutes", "gkx", "polarisNavigationSelectors", "react", "react-compiler-runtime", "usePolarisIsOnFeedPage", "usePolarisNavigationIconHandler", "usePolarisOnHomeClick"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(17),
            n = e.closeAllSubpanels,
            a = e.isActivityModalOpen,
            i = e.isSearchSubpanelOpen,
            l = e.productAttribution,
            u = e.size,
            c = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDesktopNavMenuOpen),
            d = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDirectDropdownOpen),
            m = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsLiveCreationModalOpen),
            p = r("usePolarisIsOnFeedPage")(),
            _ = !a && !c && !d && !m && !i && p,
            f = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            g = f.showLabels,
            h = r("usePolarisOnHomeClick")(),
            y;
        t[0] !== n || t[1] !== p || t[2] !== h ? (y = function() {
            r("InstagramODS").incr("web.navigation.click.desktop.feed"), h(), n(), p || r("gkx")("9232")
        }, t[0] = n, t[1] = p, t[2] = h, t[3] = y) : y = t[3];
        var C = y,
            b = o("usePolarisNavigationIconHandler").usePolarisNavigationIconHandler("Feed", _),
            v;
        t[4] !== g ? (v = {
            0: {
                className: "x1n2onr6"
            },
            1: {
                className: "x1n2onr6 x6s0dn4 x78zum5"
            }
        } [!g << 0], t[4] = g, t[5] = v) : v = t[5];
        var S;
        t[6] !== b || t[7] !== u ? (S = s.jsx(b, {
            alt: o("PolarisNavigationStrings").HOME_TEXT,
            size: u
        }), t[6] = b, t[7] = u, t[8] = S) : S = t[8];
        var R;
        t[9] !== C || t[10] !== _ || t[11] !== l || t[12] !== S ? (R = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuHomeClick",
            href: o("PolarisRoutes").FEED_PATH,
            icon: S,
            isActive: _,
            label: o("PolarisNavigationStrings").HOME_TEXT,
            onClick: C,
            preloadCodeOnMount: r("gkx")("9233"),
            productAttribution: l,
            section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_HOME
        }), t[9] = C, t[10] = _, t[11] = l, t[12] = S, t[13] = R) : R = t[13];
        var L;
        return t[14] !== v || t[15] !== R ? (L = s.jsx("div", babelHelpers.extends({}, v, {
            children: R
        })), t[14] = v, t[15] = R, t[16] = L) : L = t[16], L
    }
    l.default = u
}), 98)