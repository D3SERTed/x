__d("PolarisNotificationsNavBadge.react", ["PolarisActivityStorySelectors", "PolarisNotificationsNavItemBadge.react", "PolarisReactRedux.react", "cr:10762", "cr:10763", "react", "react-compiler-runtime", "usePolarisNotificationsNavItemQuery"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t, a, i = o("react-compiler-runtime").c(10),
            l = e.onBadgeStateChange,
            c = r("usePolarisNotificationsNavItemQuery")(),
            d = c == null || (t = c.xdt_notification_badge) == null ? void 0 : t.badge_count,
            m = (a = d == null ? void 0 : d.total_count) != null ? a : 0,
            p = n("cr:10763")(),
            _ = o("PolarisReactRedux.react").useSelector(o("PolarisActivityStorySelectors").showBanner),
            f = m + p > 0,
            g, h;
        i[0] !== f || i[1] !== l || i[2] !== _ ? (g = function() {
            return l(f || _)
        }, h = [l, f, _], i[0] = f, i[1] = l, i[2] = _, i[3] = g, i[4] = h) : (g = i[3], h = i[4]), u(g, h);
        var y;
        i[5] !== f ? (y = f ? s.jsx(r("PolarisNotificationsNavItemBadge.react"), {}) : null, i[5] = f, i[6] = y) : y = i[6];
        var C;
        i[7] === Symbol.for("react.memo_cache_sentinel") ? (C = n("cr:10762") && s.jsx(n("cr:10762"), {}), i[7] = C) : C = i[7];
        var b;
        return i[8] !== y ? (b = s.jsxs(s.Fragment, {
            children: [y, C]
        }), i[8] = y, i[9] = b) : b = i[9], b
    }
    l.default = c
}), 98)