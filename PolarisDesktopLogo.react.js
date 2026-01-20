__d("PolarisDesktopLogo.react", ["fbt", "IGDSBox.react", "IGDSInstagramWordmarkIcon.react", "PolarisFastLink.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.onClick,
            a = e.productAttribution,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
            className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf xln7xf2 xk390pu x1xmf6yo x1n2onr6 x1y2wqyl x11njtxf"
        }, t[0] = i) : i = t[0];
        var l;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = u.jsx("div", babelHelpers.extends({}, i, {
            "data-testid": void 0,
            children: u.jsx(r("IGDSInstagramWordmarkIcon.react"), {
                alt: s._( /*BTDS*/ "Instagram"),
                color: "ig-primary-text",
                size: 103
            })
        })), t[1] = l) : l = t[1];
        var c = l,
            d;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            position: "relative",
            children: c
        }), t[2] = d) : d = t[2];
        var m;
        return t[3] !== n || t[4] !== a ? (m = u.jsx(r("PolarisFastLink.react"), {
            "data-testid": void 0,
            href: "/",
            onClick: n,
            productAttribution: a,
            children: d
        }), t[3] = n, t[4] = a, t[5] = m) : m = t[5], m
    }
    l.default = c
}), 226)