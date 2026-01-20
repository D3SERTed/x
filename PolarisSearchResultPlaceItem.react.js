__d("PolarisSearchResultPlaceItem.react", ["fbt", "IGDSIconButton.react", "IGDSListItem.react", "IGDSLocationPanoOutlineIcon.react", "IGDSXPanoFilledIcon.react", "PolarisGenericStrings", "PolarisLinkBuilder", "PolarisSvgIconWithCircularBackground.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Location");

    function d(e) {
        var t = o("react-compiler-runtime").c(15),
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
            icon: u.jsx(r("IGDSLocationPanoOutlineIcon.react"), {
                alt: c,
                size: 16
            })
        }), t[2] = d) : d = t[2];
        var m = String(l.locationId),
            p;
        t[3] !== l.slug || t[4] !== m ? (p = o("PolarisLinkBuilder").buildLocationLink({
            id: m,
            slug: l.slug
        }), t[3] = l.slug, t[4] = m, t[5] = p) : p = t[5];
        var _;
        t[6] !== p ? (_ = {
            url: p
        }, t[6] = p, t[7] = _) : _ = t[7];
        var f;
        return t[8] !== n || t[9] !== i || t[10] !== l.name || t[11] !== l.subtitle || t[12] !== s || t[13] !== _ ? (f = u.jsx(r("IGDSListItem.react"), {
            addOnEnd: s,
            addOnStart: d,
            linkProps: _,
            onPress: n,
            paddingX: i,
            subtitle: l.subtitle,
            title: l.name
        }), t[8] = n, t[9] = i, t[10] = l.name, t[11] = l.subtitle, t[12] = s, t[13] = _, t[14] = f) : f = t[14], f
    }
    l.default = d
}), 226)