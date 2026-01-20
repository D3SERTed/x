__d("PolarisProfileNavItem.react", ["CometRouteParams", "HeroInteractionIgnoreWithDiv.react", "IGDSUserCirclePrismFilled24Icon.react", "IGDSUserCirclePrismOutline24Icon.react", "PolarisIsLoggedIn", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationStrings", "PolarisProfileNavItemBadge.react", "PolarisSuspenseWithErrorBoundary.react", "PolarisUserAvatar.react", "XPolarisProfileControllerRouteBuilder", "react", "react-compiler-runtime", "usePolarisIsOnProfilePage", "usePolarisNavigationIconHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 24;

    function c(e) {
        var t = o("react-compiler-runtime").c(22),
            n = e.bottomNavigation,
            a = e.onClick,
            i = e.productAttribution,
            l = e.viewer,
            c = l == null ? void 0 : l.username,
            d = r("usePolarisIsOnProfilePage")(),
            m = o("CometRouteParams").useRouteParams().username,
            p = d && m === c,
            _;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
            className: "x1n2onr6"
        }, t[0] = _) : _ = t[0];
        var f;
        t[1] !== n || t[2] !== d ? (f = !d && n && o("PolarisIsLoggedIn").isLoggedIn() ? s.jsx(r("HeroInteractionIgnoreWithDiv.react"), {
            children: s.jsx(r("PolarisSuspenseWithErrorBoundary.react"), {
                loadingRenderer: null,
                children: s.jsx(r("PolarisProfileNavItemBadge.react"), {})
            })
        }) : void 0, t[1] = n, t[2] = d, t[3] = f) : f = t[3];
        var g;
        t[4] !== c ? (g = c != null ? o("PolarisNavigationStrings").PROFILE_TEXT.toString() + " \u2022 " + c : void 0, t[4] = c, t[5] = g) : g = t[5];
        var h;
        t[6] !== c ? (h = c != null ? r("XPolarisProfileControllerRouteBuilder").buildURL({
            username: c
        }) : "", t[6] = c, t[7] = h) : h = t[7];
        var y;
        t[8] !== p || t[9] !== c || t[10] !== (l == null ? void 0 : l.profilePictureUrl) ? (y = (l == null ? void 0 : l.profilePictureUrl) == null && o("usePolarisNavigationIconHandler").getPrismVariant() === o("usePolarisNavigationIconHandler").PrismVariant.BORDERED ? p === !0 ? s.jsx(r("IGDSUserCirclePrismFilled24Icon.react"), {
            alt: o("PolarisNavigationStrings").PROFILE_TEXT,
            size: u
        }) : s.jsx(r("IGDSUserCirclePrismOutline24Icon.react"), {
            alt: o("PolarisNavigationStrings").PROFILE_TEXT,
            size: u
        }) : s.jsxs(s.Fragment, {
            children: [p ? s.jsx("div", {
                className: "xskfcea x15l7z82 x1rx6pd xc5vvuh x1c9tyrk xeusxvb x1pahc9y x1ertn4p x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu xamhcws x1alpsbp xlxy82 xyumdvf x9f619 x1fgtraw x1nrll8i x10l6tqk xwa60dl x11lhmoz xgd8bvy"
            }) : null, s.jsx(r("PolarisUserAvatar.react"), {
                alt: o("PolarisNavigationStrings").PROFILE_TEXT,
                isLink: !1,
                profilePictureUrl: l == null ? void 0 : l.profilePictureUrl,
                size: u,
                username: c
            })]
        }), t[8] = p, t[9] = c, t[10] = l == null ? void 0 : l.profilePictureUrl, t[11] = y) : y = t[11];
        var C;
        t[12] !== a ? (C = function() {
            a()
        }, t[12] = a, t[13] = C) : C = t[13];
        var b;
        return t[14] !== p || t[15] !== i || t[16] !== f || t[17] !== g || t[18] !== h || t[19] !== y || t[20] !== C ? (b = s.jsx("div", babelHelpers.extends({}, _, {
            children: s.jsx(r("PolarisNavigationItem.react"), {
                actionName: "userMenuProfileClick",
                badge: f,
                contextTooltipLabel: g,
                href: h,
                icon: y,
                isActive: p,
                label: o("PolarisNavigationStrings").PROFILE_TEXT,
                onClick: C,
                productAttribution: i,
                section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_OWN_PROFILE
            })
        })), t[14] = p, t[15] = i, t[16] = f, t[17] = g, t[18] = h, t[19] = y, t[20] = C, t[21] = b) : b = t[21], b
    }
    l.default = c
}), 98)