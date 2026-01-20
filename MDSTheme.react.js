__d("MDSTheme.react", ["BaseTheme.react", "MDSThemeConfig", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["displayMode"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            root: {
                boxSizing: "x1afcbsf",
                position: "x1uhb9sk",
                zIndex: "x1swf91x",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.displayMode,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = r("useCurrentDisplayMode")(),
            i = c(function() {
                return n === "invert" ? a === "dark" ? "light" : "dark" : n != null ? n : a
            }, [n, a]);
        return u.jsx(r("BaseTheme.react"), babelHelpers.extends({
            config: r("MDSThemeConfig"),
            displayMode: i,
            xstyle: d.root
        }, o))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)