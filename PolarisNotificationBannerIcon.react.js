__d("PolarisNotificationBannerIcon.react", ["fbt", "$InternalEnum", "IGDSBox.react", "IGDSText.react", "Locale", "PolarisAssetManagerGlyphMapping", "PolarisIGCoreIcon.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = n("$InternalEnum")({
            COMMENTS: "comments",
            LIKES: "likes",
            RELATIONSHIPS: "relationships",
            USERTAGS: "usertags"
        });

    function d(e) {
        switch (e) {
            case c.COMMENTS:
                return {
                    alt: s._( /*BTDS*/ "Comments"), icon: o("PolarisAssetManagerGlyphMapping").ICONS.COMMENT_FILLED_16_WHITE
                };
            case c.LIKES:
                return {
                    alt: s._( /*BTDS*/ "Like"), icon: o("PolarisAssetManagerGlyphMapping").ICONS.HEART_FILLED_16_WHITE
                };
            case c.RELATIONSHIPS:
                return {
                    alt: s._( /*BTDS*/ "Relationships"), icon: o("PolarisAssetManagerGlyphMapping").ICONS.USER_FILLED_16_WHITE
                };
            case c.USERTAGS:
                return {
                    alt: s._( /*BTDS*/ "Usertags"), icon: o("PolarisAssetManagerGlyphMapping").ICONS.TAG_UP_FILLED_16_WHITE
                }
        }
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.count,
            a = e.countType,
            i;
        t[0] !== a ? (i = d(a), t[0] = a, t[1] = i) : i = t[1];
        var l = i,
            s = l.alt,
            c = l.icon,
            m;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (m = {
            className: "x6s0dn4 x78zum5 x1diwwjn x1n2onr6"
        }, t[2] = m) : m = t[2];
        var p;
        t[3] !== s || t[4] !== c ? (p = u.jsx(r("PolarisIGCoreIcon.react"), {
            alt: s,
            icon: c
        }), t[3] = s, t[4] = c, t[5] = p) : p = t[5];
        var _;
        t[6] !== n ? (_ = u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginStart: 1,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "webAlwaysWhite",
                size: "label",
                zeroMargin: !0,
                children: n
            })
        }), t[6] = n, t[7] = _) : _ = t[7];
        var f;
        return t[8] !== p || t[9] !== _ ? (f = u.jsxs("div", babelHelpers.extends({}, m, {
            dir: o("Locale").isRTL() ? "rtl" : "ltr",
            children: [p, _]
        })), t[8] = p, t[9] = _, t[10] = f) : f = t[10], f
    }
    l.CountBadgeType = c, l.PolarisNotificationBannerIcon = m
}), 226)