__d("PolarisMetaBranding.react", ["fbt", "IGDSBox.react", "PolarisIGTheme.react", "bx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.forceDarkMode,
            a = n === void 0 ? !1 : n,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = s._( /*BTDS*/ "from Meta"), t[0] = i) : i = t[0];
        var l = i,
            c = o("PolarisIGTheme.react").useTheme(),
            d;
        t[1] !== c ? (d = c.getTheme(), t[1] = c, t[2] = d) : d = t[2];
        var m = d,
            p;
        return t[3] !== a || t[4] !== m ? (p = u.jsx(r("IGDSBox.react"), {
            "data-testid": void 0,
            height: 26,
            position: "relative",
            width: 52,
            children: m === o("PolarisIGTheme.react").IGTheme.Light && !a ? u.jsx("img", {
                alt: l,
                src: r("bx").getURL(r("bx")("6338"))
            }) : u.jsx("img", {
                alt: l,
                src: r("bx").getURL(r("bx")("6337"))
            })
        }), t[3] = a, t[4] = m, t[5] = p) : p = t[5], p
    }
    l.default = c
}), 226)