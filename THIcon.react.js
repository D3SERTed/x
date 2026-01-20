__d("THIcon.react", ["BaseSVGIcon.react", "colorStyles", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["color"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.color,
            o = n === void 0 ? "primary-icon" : n,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = r("useCurrentDisplayMode")();
        return u.jsx(r("BaseSVGIcon.react"), babelHelpers.extends({
            color: r("colorStyles")[o][i]
        }, a))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)