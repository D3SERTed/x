__d("FDSTooltipDeferredImpl.react", ["BaseTooltipImpl.react", "CometThemeInfraBaseThemeContext.react", "CometThemeInfraUtils", "FDSProgressRingIndeterminate.react", "FDSText.react", "react", "useCometTheme"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["headline", "tooltip"],
        s, u = s || (s = o("react")),
        c = s.useContext;

    function d(t) {
        var n = t.headline,
            a = t.tooltip,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = r("useCometTheme")("invert"),
            s = l[0],
            d = l[1],
            m = c(r("CometThemeInfraBaseThemeContext.react")),
            p = o("CometThemeInfraUtils").enableCometThemeInfraThemeInXMDSComponents() && m ? m.dark : d;
        return u.jsx(s, {
            children: u.jsx(r("BaseTooltipImpl.react"), babelHelpers.extends({}, i, {
                loadingState: u.jsx(r("FDSProgressRingIndeterminate.react"), {
                    color: "dark",
                    size: 20
                }),
                tooltip: a != null ? u.jsx(r("FDSText.react"), {
                    color: "tooltip",
                    type: "body4",
                    children: a
                }) : null,
                xstyle: p
            }))
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)