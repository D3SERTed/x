__d("PolarisReelsNavItem.react", ["PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationStrings", "PolarisReactRedux.react", "PolarisRoutes", "PolarisUA", "polarisNavigationSelectors", "qex", "react", "react-compiler-runtime", "usePolarisIsOnReelsPage", "usePolarisNavigationIconHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.isActivityModalOpen,
            a = e.isCreationMenuOpen,
            i = e.onClick,
            l = e.productAttribution,
            u = e.size,
            c = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsLiveCreationModalOpen),
            d = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDesktopNavMenuOpen),
            m = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDirectDropdownOpen),
            p = r("usePolarisIsOnReelsPage")(),
            _ = !n && !a && !d && !m && !c && p,
            f = o("usePolarisNavigationIconHandler").usePolarisNavigationIconHandler("Reels", _),
            g;
        t[0] !== f || t[1] !== u ? (g = s.jsx(f, {
            alt: o("PolarisNavigationStrings").REELS_TEXT,
            size: u
        }), t[0] = f, t[1] = u, t[2] = g) : g = t[2];
        var h;
        if (t[3] === Symbol.for("react.memo_cache_sentinel")) {
            var y;
            h = o("PolarisUA").isDesktop() && (y = r("qex")._("207")) != null ? y : !1, t[3] = h
        } else h = t[3];
        var C;
        return t[4] !== _ || t[5] !== i || t[6] !== l || t[7] !== g ? (C = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuReelsClick",
            href: o("PolarisRoutes").POLARIS_CLIPS_TAB_PAGE_PATH,
            icon: g,
            isActive: _,
            label: o("PolarisNavigationStrings").REELS_TEXT,
            onClick: i,
            prefetchQueriesOnHover: h,
            productAttribution: l,
            section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_REELS
        }), t[4] = _, t[5] = i, t[6] = l, t[7] = g, t[8] = C) : C = t[8], C
    }
    l.default = u
}), 98)