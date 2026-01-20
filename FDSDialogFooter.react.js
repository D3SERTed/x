__d("FDSDialogFooter.react", ["FDSDialogFooterContainer.react", "FDSDialogFooterSingleButtonItem.react", "FDSDialogMetaTextItem.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.expanding,
            n = e.primary,
            o = e.ref,
            a = e.size,
            i = e.testid,
            l = e.meta,
            u = e.metaPosition,
            c = u === void 0 ? "above" : u,
            d = l != null && c === "above",
            m = l != null && c === "below";
        return s.jsxs(r("FDSDialogFooterContainer.react"), {
            ref: o,
            testid: void 0,
            children: [d && s.jsx(r("FDSDialogMetaTextItem.react"), {
                meta: l,
                metaPosition: c
            }), s.jsx(r("FDSDialogFooterSingleButtonItem.react"), {
                expanding: t,
                primary: n,
                size: a
            }), m && s.jsx(r("FDSDialogMetaTextItem.react"), {
                meta: l,
                metaPosition: c
            })]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)