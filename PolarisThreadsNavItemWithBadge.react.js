__d("PolarisThreadsNavItemWithBadge.react", ["BarcelonaGrowthIntegrationImpressionFalcoEvent", "CometRelay", "HeroInteractionIgnoreWithDiv.react", "IGDSBadge.react", "PolarisBadgeStyles", "PolarisIsLoggedIn", "PolarisSuspenseWithErrorBoundary.react", "PolarisThreadsNavItem.react", "PolarisThreadsNavItemWithBadgeQuery.graphql", "react", "react-compiler-runtime", "useSinglePartialViewImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.hasPadding,
            a = e.isCollapsed,
            i = e.productAttribution,
            l = e.size,
            s = a === void 0 ? !1 : a,
            c;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = o("PolarisIsLoggedIn").isLoggedIn() ? u.jsx(r("HeroInteractionIgnoreWithDiv.react"), {
            children: u.jsx(r("PolarisSuspenseWithErrorBoundary.react"), {
                loadingRenderer: null,
                children: u.jsx(d, {})
            })
        }) : void 0, t[0] = c) : c = t[0];
        var m;
        return t[1] !== n || t[2] !== s || t[3] !== i || t[4] !== l ? (m = u.jsx(r("PolarisThreadsNavItem.react"), {
            badge: c,
            disableLabelTransition: !0,
            hasPadding: n,
            isCollapsed: s,
            productAttribution: i,
            size: l
        }), t[1] = n, t[2] = s, t[3] = i, t[4] = l, t[5] = m) : m = t[5], m
    }

    function d() {
        var t, a, i = o("react-compiler-runtime").c(9),
            l;
        i[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
            onImpressionStart: m
        }, i[0] = l) : l = i[0];
        var s = r("useSinglePartialViewImpression")(l),
            c = o("CometRelay").useLazyLoadQuery(e !== void 0 ? e : e = n("PolarisThreadsNavItemWithBadgeQuery.graphql"), {}, {
                fetchPolicy: "store-or-network"
            }),
            d = (t = (a = c.xdt_text_app_notification_badge_for_ig) == null ? void 0 : a.total_count) != null ? t : 0;
        if (d === 0) return null;
        var p = d < 10 ? String(d) : "9+",
            _;
        i[1] !== p.length ? (_ = {
            0: {
                className: "x4fivb0 xmn1u35 x10l6tqk xn0lweg x1vjfegm"
            },
            2: {
                className: "xmn1u35 x10l6tqk xn0lweg x1vjfegm x1bwh5ca"
            },
            1: {
                className: "xmn1u35 x10l6tqk xn0lweg x1vjfegm x1djklsm"
            },
            3: {
                className: "xmn1u35 x10l6tqk xn0lweg x1vjfegm x1djklsm"
            }
        } [(p.length === 2) << 1 | (p.length === 3) << 0], i[1] = p.length, i[2] = _) : _ = i[2];
        var f;
        i[3] !== p ? (f = u.jsx(r("IGDSBadge.react"), {
            xstyle: r("PolarisBadgeStyles").badgeBorder,
            children: p
        }), i[3] = p, i[4] = f) : f = i[4];
        var g;
        return i[5] !== s || i[6] !== _ || i[7] !== f ? (g = u.jsx("div", babelHelpers.extends({}, _, {
            ref: s,
            children: f
        })), i[5] = s, i[6] = _, i[7] = f, i[8] = g) : g = i[8], g
    }

    function m() {
        r("BarcelonaGrowthIntegrationImpressionFalcoEvent").log(p)
    }

    function p() {
        return {
            impression_source: "ig_web_threads_badge",
            module: "www"
        }
    }
    l.default = c
}), 98)