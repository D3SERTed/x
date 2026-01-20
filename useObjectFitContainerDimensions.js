__d("useObjectFitContainerDimensions", ["CometObjectFitContainer.react", "react", "useCometSize_DO_NOT_USE"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 584;

    function c(e) {
        return e === "video_home_inline" || e === "inline" ? {
            height: u,
            width: u
        } : {
            height: 1080,
            width: 1920
        }
    }

    function d(e, t, n) {
        var o = r("useCometSize_DO_NOT_USE")(t != null ? t : !1, n != null ? n : !1),
            a = o[0],
            i = o[1],
            l = i != null ? i : c(e);
        return [l, function(e) {
            return s.jsx(r("CometObjectFitContainer.react"), {
                debugRole: null,
                objectFitMode: "CONTAINER_SIZE",
                ref: a,
                children: e
            })
        }]
    }
    l.default = d
}), 98)