__d("useCometTheme", ["BaseThemeDisplayModeContext", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = {
            dark: "__fb-dark-mode ",
            light: "__fb-light-mode "
        };

    function d(e) {
        var t = r("useCurrentDisplayMode")(),
            n;
        e === "invert" ? n = t === "light" ? "dark" : "light" : n = e;
        var o = u(function() {
                return (function(e) {
                    var t = e.children;
                    return s.jsx(r("BaseThemeDisplayModeContext").Provider, {
                        value: n,
                        children: t
                    })
                })
            }, [n]),
            a = {
                $$css: !0,
                theme: c[n]
            };
        return [o, a]
    }
    l.default = d
}), 98)