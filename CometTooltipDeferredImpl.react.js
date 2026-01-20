__d("CometTooltipDeferredImpl.react", ["BaseTooltipImpl.react", "FDSProgressRingIndeterminate.react", "FDSTextPairing.react", "react", "useCometTheme"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["tooltipTheme", "headline", "tooltip"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.tooltipTheme,
            o = t.headline,
            a = t.tooltip,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = r("useCometTheme")(n != null ? n : "invert"),
            s = l[0],
            c = l[1];
        return u.jsx(s, {
            children: u.jsx(r("BaseTooltipImpl.react"), babelHelpers.extends({}, i, {
                loadingState: u.jsx(r("FDSProgressRingIndeterminate.react"), {
                    color: "dark",
                    size: 20
                }),
                tooltip: a != null ? u.jsx(r("FDSTextPairing.react"), {
                    body: a,
                    bodyColor: "primary",
                    headline: o,
                    headlineColor: "primary",
                    level: 4
                }) : null,
                xstyle: c
            }))
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)