__d("FDSCardedDialogLoadingStateLegacy.react", ["CometCardedDialogLoadingStateGlimmer.react", "FDSCardedDialogLegacy.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "x1nea2ps-B",
        c = {
            root: {
                animationDuration: "x14x6f43",
                animationName: "xmqsq3q",
                animationTimingFunction: "x1r46taz",
                $$css: !0
            }
        };

    function d(e) {
        return s.jsx(o("react-strict-dom").html.div, {
            "aria-busy": !0,
            style: c.root,
            children: s.jsx(r("FDSCardedDialogLegacy.react"), babelHelpers.extends({}, e, {
                children: s.jsx(r("CometCardedDialogLoadingStateGlimmer.react"), {
                    withHeader: e.title == null
                })
            }))
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)