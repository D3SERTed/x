__d("MDSLinkNewImpl.react", ["BaseTheme.react", "E2EEMessagingLinkContext.react", "FDSLink.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "xstyleInThread"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.ref,
            a = t.xstyleInThread,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = o("E2EEMessagingLinkContext.react").useE2EEMessagingLink(),
            s = l.inThread,
            c = [s && a];
        return u.jsx(r("BaseTheme.react"), {
            style: {
                display: "inline"
            },
            children: u.jsx(r("FDSLink.react"), babelHelpers.extends({}, i, {
                color_DEPRECATED: "blueLink",
                ref: n,
                weight_DEPRECATED: "bold",
                xstyle_DEPRECATED: c
            }))
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)