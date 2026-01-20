__d("BarcelonaThemeProvider.react", ["BarcelonaStyleXDarkTheme", "BarcelonaStyleXDefaultTheme", "BaseThemeProvider.react", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            dark: r("BarcelonaStyleXDarkTheme"),
            light: r("BarcelonaStyleXDefaultTheme"),
            type: "VARIABLES"
        };

    function d(t) {
        var n = o("react-compiler-runtime").c(6),
            a = t.children,
            i = t.displayMode,
            l = t.xstyle,
            s;
        n[0] !== a || n[1] !== l ? (s = function(n, o) {
            return u.jsx("div", {
                className: (e || (e = r("stylex")))(n, l),
                style: o,
                children: a
            })
        }, n[0] = a, n[1] = l, n[2] = s) : s = n[2];
        var d;
        return n[3] !== i || n[4] !== s ? (d = u.jsx(r("BaseThemeProvider.react"), {
            config: c,
            displayMode: i,
            children: s
        }), n[3] = i, n[4] = s, n[5] = d) : d = n[5], d
    }
    l.default = d
}), 98)