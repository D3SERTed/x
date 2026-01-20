__d("XMDSTooltip.react", ["BaseTooltip.react", "XMDSTooltipImpl.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["delay"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.delay,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseTooltip.react"), babelHelpers.extends({}, o, {
            delayTooltipMs: n,
            tooltipImpl: r("XMDSTooltipImpl.react")
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)