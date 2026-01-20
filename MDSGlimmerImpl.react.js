__d("MDSGlimmerImpl.react", ["BaseGlimmer.react", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["xstyle"],
        s, u = s || (s = o("react")),
        c = {
            dark: {
                backgroundColor: "xhzw6zf",
                $$css: !0
            },
            light: {
                backgroundColor: "x1vtvx1t",
                $$css: !0
            }
        };

    function d(t) {
        var n = t.xstyle,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = r("useCurrentDisplayMode")();
        return u.jsx(r("BaseGlimmer.react"), babelHelpers.extends({
            xstyle: [a === "dark" ? c.dark : c.light, n]
        }, o))
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)