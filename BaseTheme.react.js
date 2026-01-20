__d("BaseTheme.react", ["BaseThemeProvider.react", "BaseView.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["config", "displayMode", "ref", "style", "xstyle"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.config,
            o = t.displayMode,
            a = t.ref,
            i = t.style,
            l = t.xstyle,
            s = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseThemeProvider.react"), {
            config: n,
            displayMode: o,
            children: function(t, n) {
                return u.jsx(r("BaseView.react"), babelHelpers.extends({}, s, {
                    ref: a,
                    style: babelHelpers.extends({}, n, i),
                    xstyle: [t, l]
                }))
            }
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)