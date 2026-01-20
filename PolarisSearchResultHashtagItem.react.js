__d("PolarisSearchResultHashtagItem.react", ["fbt", "IGDSHashtagPanoOutlineIcon.react", "IGDSIconButton.react", "IGDSListItem.react", "IGDSXPanoFilledIcon.react", "PolarisGenericStrings", "PolarisLinkBuilder", "PolarisPostsStatistic.react", "PolarisSocialProofStatisticVariant", "PolarisSvgIconWithCircularBackground.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Hashtag");

    function d(e) {
        var t = o("react-compiler-runtime").c(16),
            n = e.onClick,
            a = e.onDismiss,
            i = e.paddingX,
            l = e.result,
            s;
        t[0] !== a ? (s = a && u.jsx(r("IGDSIconButton.react"), {
            onClick: a,
            children: u.jsx(r("IGDSXPanoFilledIcon.react"), {
                alt: o("PolarisGenericStrings").CLOSE_TEXT,
                color: "ig-secondary-text",
                size: 16
            })
        }), t[0] = a, t[1] = s) : s = t[1];
        var d;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx(r("PolarisSvgIconWithCircularBackground.react"), {
            borderColor: "ig-elevated-separator",
            icon: u.jsx(r("IGDSHashtagPanoOutlineIcon.react"), {
                alt: c,
                size: 16
            })
        }), t[2] = d) : d = t[2];
        var m;
        t[3] !== l.name ? (m = o("PolarisLinkBuilder").buildTagLink(l.name), t[3] = l.name, t[4] = m) : m = t[4];
        var p;
        t[5] !== m ? (p = {
            url: m
        }, t[5] = m, t[6] = p) : p = t[6];
        var _;
        t[7] !== l.mediaCount ? (_ = l.mediaCount != null && u.jsx(r("PolarisPostsStatistic.react"), {
            value: l.mediaCount,
            variant: o("PolarisSocialProofStatisticVariant").SOCIAL_PROOF_STATS_VARIANTS.unstyled
        }), t[7] = l.mediaCount, t[8] = _) : _ = t[8];
        var f = "#" + l.name,
            g;
        return t[9] !== n || t[10] !== i || t[11] !== s || t[12] !== p || t[13] !== _ || t[14] !== f ? (g = u.jsx(r("IGDSListItem.react"), {
            addOnEnd: s,
            addOnStart: d,
            linkProps: p,
            onPress: n,
            paddingX: i,
            subtitle: _,
            title: f
        }), t[9] = n, t[10] = i, t[11] = s, t[12] = p, t[13] = _, t[14] = f, t[15] = g) : g = t[15], g
    }
    l.default = d
}), 226)