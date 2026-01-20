__d("PolarisNotificationsNavBannerWrapper.react", ["PolarisIGCoreConstants", "PolarisNavigationHelpers", "PolarisNotificationsBannerV2.react", "react", "react-compiler-runtime", "useMatchMedia", "usePolarisNotificationsNavItemQuery"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t, n = o("react-compiler-runtime").c(6),
            a = e.children,
            i = e.onClick,
            l = e.onTooltipHide,
            u = r("usePolarisNotificationsNavItemQuery")(),
            c = u == null || (t = u.xdt_notification_badge) == null ? void 0 : t.badge_count,
            d = r("useMatchMedia")("(max-width: " + o("PolarisNavigationHelpers").BOTTOM_STYLING_MAX_WIDTH + "px)"),
            m;
        return n[0] !== c || n[1] !== a || n[2] !== d || n[3] !== i || n[4] !== l ? (m = c == null ? null : s.jsx(r("PolarisNotificationsBannerV2.react"), {
            align: d ? "end" : "middle",
            autoHideAfter: r("PolarisIGCoreConstants").TOOLTIP.AUTO_HIDE_MS,
            badgeCount: c,
            onClick: i,
            onTooltipHide: l,
            position: d ? "below" : "end",
            children: a
        }), n[0] = c, n[1] = a, n[2] = d, n[3] = i, n[4] = l, n[5] = m) : m = n[5], m
    }
    l.default = u
}), 98)