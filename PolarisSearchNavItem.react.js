__d("PolarisSearchNavItem.react", ["InstagramODS", "PolarisGenericStrings", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationLayoutContext", "PolarisReactRedux.react", "emptyFunction", "polarisNavigationSelectors", "react", "react-compiler-runtime", "usePolarisNavigationIconHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.hasOpenSubpanel,
            a = e.isActivityModalOpen,
            i = e.isSubpanelOpen,
            l = e.onClick,
            u = e.productAttribution,
            c = e.size,
            d = n === void 0 ? !1 : n,
            m = l === void 0 ? r("emptyFunction") : l,
            p = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDesktopNavMenuOpen),
            _ = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDirectDropdownOpen),
            f = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsLiveCreationModalOpen),
            g = !a && !p && !_ && !f && i,
            h;
        t[0] !== m ? (h = function() {
            m(), r("InstagramODS").incr("web.navigation.click.desktop.search")
        }, t[0] = m, t[1] = h) : h = t[1];
        var y = h,
            C = o("usePolarisNavigationIconHandler").usePolarisNavigationIconHandler("Search", g),
            b = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            v = b.navigationPosition,
            S = v === "bottom",
            R = !S,
            L;
        t[2] !== C || t[3] !== c ? (L = s.jsx(C, {
            alt: o("PolarisGenericStrings").SEARCH_TEXT,
            size: c
        }), t[2] = C, t[3] = c, t[4] = L) : L = t[4];
        var E = R ? void 0 : o("PolarisNavigationActionConstants").NAVIGATION_SECTION_SEARCH_EXPLORE,
            k;
        return t[5] !== y || t[6] !== d || t[7] !== g || t[8] !== u || t[9] !== L || t[10] !== E ? (k = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuSearchClick",
            hasOpenSubpanel: d,
            icon: L,
            isActive: g,
            label: o("PolarisGenericStrings").SEARCH_TEXT,
            onClick: y,
            productAttribution: u,
            section: E
        }), t[5] = y, t[6] = d, t[7] = g, t[8] = u, t[9] = L, t[10] = E, t[11] = k) : k = t[11], k
    }
    l.default = u
}), 98)