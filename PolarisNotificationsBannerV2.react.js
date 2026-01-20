__d("PolarisNotificationsBannerV2.react", ["CometRelay", "PolarisDisappearingTooltip.react", "PolarisNotificationBannerIcon.react", "PolarisNotificationsBannerV2_badgeCount.graphql", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useMemo;

    function d(t) {
        var a, i = o("react-compiler-runtime").c(23),
            l = t.align,
            s = t.autoHideAfter,
            c = t.badgeCount,
            d = t.children,
            m = t.onClick,
            p = t.onTooltipHide,
            _ = t.position,
            f = o("CometRelay").useFragment(e !== void 0 ? e : e = n("PolarisNotificationsBannerV2_badgeCount.graphql"), c),
            g = f == null ? void 0 : f.activity_badge_counts,
            h = (a = f == null ? void 0 : f.total_count) != null ? a : 0,
            y;
        e: {
            var C, b = (C = Object.keys(g).reduce(function(e, t) {
                var n;
                return e + ((n = g[t]) != null ? n : 0)
            }, 0)) != null ? C : 0;
            if (b === 0) {
                y = null;
                break e
            }
            var v;i[0] === Symbol.for("react.memo_cache_sentinel") ? (v = {
                className: "xuk3077 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 x1q0g3np x2lah0s xln7xf2 xk390pu xdj266r x14z9mp xat24cr x18xomjl xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf"
            }, i[0] = v) : v = i[0];
            var S;i[1] !== g ? (S = (g == null ? void 0 : g.comments) != null && g.comments !== 0 && u.jsx(o("PolarisNotificationBannerIcon.react").PolarisNotificationBannerIcon, {
                count: g.comments,
                countType: o("PolarisNotificationBannerIcon.react").CountBadgeType.COMMENTS
            }), i[1] = g, i[2] = S) : S = i[2];
            var R;i[3] !== g ? (R = (g == null ? void 0 : g.likes) != null && g.likes !== 0 && u.jsx(o("PolarisNotificationBannerIcon.react").PolarisNotificationBannerIcon, {
                count: g.likes,
                countType: o("PolarisNotificationBannerIcon.react").CountBadgeType.LIKES
            }), i[3] = g, i[4] = R) : R = i[4];
            var L;i[5] !== g ? (L = (g == null ? void 0 : g.relationships) != null && g.relationships !== 0 && u.jsx(o("PolarisNotificationBannerIcon.react").PolarisNotificationBannerIcon, {
                count: g.relationships,
                countType: o("PolarisNotificationBannerIcon.react").CountBadgeType.RELATIONSHIPS
            }), i[5] = g, i[6] = L) : L = i[6];
            var E;i[7] !== g ? (E = (g == null ? void 0 : g.usertags) != null && g.usertags !== 0 && u.jsx(o("PolarisNotificationBannerIcon.react").PolarisNotificationBannerIcon, {
                count: g.usertags,
                countType: o("PolarisNotificationBannerIcon.react").CountBadgeType.USERTAGS
            }), i[7] = g, i[8] = E) : E = i[8];
            var k;i[9] !== S || i[10] !== R || i[11] !== L || i[12] !== E ? (k = u.jsxs("div", babelHelpers.extends({}, v, {
                children: [S, R, L, E]
            })), i[9] = S, i[10] = R, i[11] = L, i[12] = E, i[13] = k) : k = i[13],
            y = k
        }
        var I = y,
            T;
        return i[14] !== l || i[15] !== s || i[16] !== d || i[17] !== I || i[18] !== m || i[19] !== p || i[20] !== _ || i[21] !== h ? (T = h > 0 && I != null ? u.jsx(r("PolarisDisappearingTooltip.react"), {
            align: l,
            autoHideAfter: s,
            color: "red",
            disableTooltipHideOnDismount: !1,
            isActivity: !0,
            onClick: m,
            onTooltipHide: p,
            position: _,
            tooltip: I,
            children: d
        }) : u.jsx(u.Fragment, {
            children: d
        }), i[14] = l, i[15] = s, i[16] = d, i[17] = I, i[18] = m, i[19] = p, i[20] = _, i[21] = h, i[22] = T) : T = i[22], T
    }
    l.default = d
}), 98)