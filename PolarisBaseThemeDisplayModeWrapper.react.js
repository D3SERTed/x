__d("PolarisBaseThemeDisplayModeWrapper.react", ["BaseThemeDisplayModeContext", "PolarisIGTheme.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.children,
            a = o("PolarisIGTheme.react").useTheme(),
            i, l;
        if (t[0] !== a) {
            var u = a.getTheme();
            i = r("BaseThemeDisplayModeContext").Provider, l = c(u), t[0] = a, t[1] = i, t[2] = l
        } else i = t[1], l = t[2];
        var d;
        return t[3] !== i || t[4] !== n || t[5] !== l ? (d = s.jsx(i, {
            value: l,
            children: n
        }), t[3] = i, t[4] = n, t[5] = l, t[6] = d) : d = t[6], d
    }

    function c(e) {
        switch (e) {
            case o("PolarisIGTheme.react").IGTheme.Light:
                return "light";
            case o("PolarisIGTheme.react").IGTheme.Dark:
                return "dark"
        }
    }
    l.default = u
}), 98)