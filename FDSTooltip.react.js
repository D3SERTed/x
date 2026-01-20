__d("FDSTooltip.react", ["BaseTooltip.react", "BaseTooltipMultilineContent.react", "FDSTooltipImpl.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["delayMs", "tooltip"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.delayMs,
            o = t.tooltip,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseTooltip.react"), babelHelpers.extends({}, a, {
            delayTooltipMs: n,
            tooltip: u.jsx(r("BaseTooltipMultilineContent.react"), {
                children: o
            }),
            tooltipImpl: r("FDSTooltipImpl.react")
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)