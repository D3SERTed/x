__d("IGDSIcon.react", ["BaseSVGIcon.react", "colorMap", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["color"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.color,
            a = n === void 0 ? "primary" : n,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = o("colorMap").useThemeColor(a);
        return u.jsx(r("BaseSVGIcon.react"), babelHelpers.extends({
            color: l
        }, i))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)