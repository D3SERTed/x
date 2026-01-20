__d("PolarisSearchResultKeywordItem.react", ["fbt", "IGDSIconButton.react", "IGDSListItem.react", "IGDSSearchFilledIcon.react", "IGDSText.react", "IGDSXPanoFilledIcon.react", "PolarisDynamicExploreActions", "PolarisGenericStrings", "PolarisLinkBuilder", "PolarisReactRedux.react", "PolarisSearchActions", "PolarisSvgIconWithCircularBackground.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Keyword");

    function d(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.onClick,
            a = e.onDismiss,
            i = e.paddingX,
            l = e.result,
            s = o("PolarisReactRedux.react").useDispatch(),
            d;
        t[0] !== s || t[1] !== n || t[2] !== l.id || t[3] !== l.name ? (d = function(t) {
            s(o("PolarisDynamicExploreActions").trackKeywordId(l.id, l.name)), s(o("PolarisSearchActions").navigateToSuggestedOrRecentSearch(l.name)), n && n(t)
        }, t[0] = s, t[1] = n, t[2] = l.id, t[3] = l.name, t[4] = d) : d = t[4];
        var m = d,
            p;
        t[5] !== a ? (p = a && u.jsx(r("IGDSIconButton.react"), {
            onClick: a,
            children: u.jsx(r("IGDSXPanoFilledIcon.react"), {
                alt: o("PolarisGenericStrings").CLOSE_TEXT,
                color: "ig-secondary-text",
                size: 16
            })
        }), t[5] = a, t[6] = p) : p = t[6];
        var _;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = u.jsx(r("PolarisSvgIconWithCircularBackground.react"), {
            backgroundColor: "ig-highlight-background",
            icon: u.jsx(r("IGDSSearchFilledIcon.react"), {
                alt: c,
                size: 16
            })
        }), t[7] = _) : _ = t[7];
        var f;
        t[8] !== l.name ? (f = o("PolarisLinkBuilder").getKeywordSearchResultLink(l.name), t[8] = l.name, t[9] = f) : f = t[9];
        var g;
        t[10] !== f ? (g = {
            url: f
        }, t[10] = f, t[11] = g) : g = t[11];
        var h;
        t[12] !== l.name ? (h = u.jsx(r("IGDSText.react"), {
            maxLines: 1,
            zeroMargin: !0,
            children: l.name
        }), t[12] = l.name, t[13] = h) : h = t[13];
        var y;
        return t[14] !== m || t[15] !== i || t[16] !== p || t[17] !== g || t[18] !== h ? (y = u.jsx(r("IGDSListItem.react"), {
            addOnEnd: p,
            addOnStart: _,
            linkProps: g,
            onPress: m,
            paddingX: i,
            title: h
        }), t[14] = m, t[15] = i, t[16] = p, t[17] = g, t[18] = h, t[19] = y) : y = t[19], y
    }
    l.default = d
}), 226)