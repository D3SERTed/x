__d("XMDSTooltipDeferredImpl.react", ["BaseTooltipImpl.react", "CDSTooltipStyles", "XMDSShadow.react", "XMDSSpinner.react", "XMDSTextPairing.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["headline", "tooltip"],
        s, u = s || (s = o("react")),
        c = {
            shadow: {
                borderStartStartRadius: "xyjepno",
                borderStartEndRadius: "x15s83fx",
                borderEndEndRadius: "xdgutz0",
                borderEndStartRadius: "x1wjlvx0",
                $$css: !0
            }
        };

    function d(t) {
        var n = t.headline,
            a = t.tooltip,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = u.jsx(r("XMDSSpinner.react"), {
                color: "primary-button",
                size: 24
            }),
            s = a != null ? u.jsxs(u.Fragment, {
                children: [u.jsx(r("XMDSShadow.react"), {
                    xstyle: c.shadow
                }), u.jsx(r("XMDSTextPairing.react"), {
                    contentColor: "secondaryTextOnMedia",
                    contentText: a,
                    headlineColor: "secondaryTextOnMedia",
                    headlineText: n,
                    textPairingStyle: "headline3Meta"
                })]
            }) : null;
        return u.jsx(r("BaseTooltipImpl.react"), babelHelpers.extends({}, i, {
            loadingState: l,
            tooltip: s,
            xstyle: o("CDSTooltipStyles").CDSTooltipStyles.container
        }))
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)