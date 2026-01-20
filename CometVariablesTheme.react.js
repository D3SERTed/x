__d("CometVariablesTheme.react", ["BaseTheme.react", "CometStyleXDarkTheme", "CometStyleXDefaultTheme", "DspFDSWebLegacyThemeUsage", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["theme", "xstyle"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            root: {
                boxSizing: "x1afcbsf",
                position: "x1uhb9sk",
                zIndex: "x1swf91x",
                $$css: !0
            }
        },
        m = babelHelpers.extends({}, r("CometStyleXDefaultTheme")),
        p = babelHelpers.extends({}, r("CometStyleXDarkTheme"));
    Object.assign(m, r("DspFDSWebLegacyThemeUsage").light), Object.assign(p, r("DspFDSWebLegacyThemeUsage").dark);
    var _ = {
        dark: p,
        light: m,
        type: "VARIABLES"
    };

    function f(t) {
        var n = t.theme,
            o = t.xstyle,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = r("useCurrentDisplayMode")(),
            l = c(function() {
                return n === "invert" ? i === "dark" ? "light" : "dark" : n != null ? n : i
            }, [i, n]);
        return u.jsx(r("BaseTheme.react"), babelHelpers.extends({
            config: _,
            displayMode: l,
            xstyle: [d.root, o]
        }, a))
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)