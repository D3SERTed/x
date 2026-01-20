__d("MDSCircleButton.react", ["MDSBaseCircleButton.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("MDSBaseCircleButton.react"), babelHelpers.extends({
            iconRatio: "large"
        }, o, {
            ref: n
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = c;
    l.default = d
}), 98)