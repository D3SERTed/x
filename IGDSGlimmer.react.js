__d("IGDSGlimmer.react", ["BaseGlimmer.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["xstyle"],
        s, u = s || (s = o("react")),
        c = {
            root: {
                backgroundColor: "xd44b0x",
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                $$css: !0
            }
        };

    function d(t) {
        var n = t.xstyle,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseGlimmer.react"), babelHelpers.extends({}, o, {
            xstyle: [c.root, n]
        }))
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)