__d("FDSDialogMetaTextItem.react", ["CometColumnItem.react", "FDSText.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.meta,
            n = e.metaPosition,
            o = n === void 0 ? "above" : n,
            a = t != null && o === "above",
            i = t != null && o === "below";
        return s.jsx(r("CometColumnItem.react"), {
            align: a ? "start" : "center",
            paddingTop: i ? 0 : 12,
            paddingVertical: i ? 16 : 0,
            children: s.jsx(r("FDSText.react"), {
                align: a ? "start" : "center",
                color: "secondary",
                type: "body3",
                children: t
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)