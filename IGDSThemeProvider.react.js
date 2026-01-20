__d("IGDSThemeProvider.react", ["BaseTheme.react", "IGDSThemeConfig", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            root: {
                zIndex: "x1swf91x",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.children,
            a = e.displayMode,
            i = e.xstyle,
            l;
        t[0] !== i ? (l = [u.root, i], t[0] = i, t[1] = l) : l = t[1];
        var c;
        return t[2] !== n || t[3] !== a || t[4] !== l ? (c = s.jsx(r("BaseTheme.react"), {
            config: r("IGDSThemeConfig"),
            displayMode: a,
            xstyle: l,
            children: n
        }), t[2] = n, t[3] = a, t[4] = l, t[5] = c) : c = t[5], c
    }
    l.default = c
}), 98)