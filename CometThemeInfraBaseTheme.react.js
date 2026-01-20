__d("CometThemeInfraBaseTheme.react", ["BaseView.react", "CometThemeInfraBaseThemeContext.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["displayMode", "ref", "themes", "children", "xstyle"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.displayMode,
            o = t.ref,
            a = t.themes,
            i = t.children,
            l = t.xstyle,
            s = babelHelpers.objectWithoutPropertiesLoose(t, e),
            c = a[n != null ? n : "auto"];
        return u.jsx(r("CometThemeInfraBaseThemeContext.react").Provider, {
            value: a,
            children: u.jsx(r("BaseView.react"), babelHelpers.extends({
                xstyle: [c, l]
            }, s, {
                ref: o,
                children: i
            }))
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)