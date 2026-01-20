__d("MDSPressable.react", ["CometPressable.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["overlayRadius", "ref"],
        s, u = s || (s = o("react")),
        c = {
            hover: {
                backgroundColor: "x1yjz2vk",
                $$css: !0
            }
        };

    function d(e) {
        switch (e) {
            case "normal":
                return 6;
            case "50%":
                return "50%";
            case "compact":
                return 4;
            case "inherit":
            default:
                return
        }
    }

    function m(t) {
        var n = t.overlayRadius,
            o = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("CometPressable.react"), babelHelpers.extends({
            overlayFocusVisibleStyle: c.hover,
            overlayHoveredStyle: c.hover,
            overlayRadius: d(n),
            ref: o
        }, a))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)