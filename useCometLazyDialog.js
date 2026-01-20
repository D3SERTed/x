__d("useCometLazyDialog", ["FDSDialogLoadingState.react", "react", "tracePolicyFromResource", "useBaseLazyDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = function(t) {
            return s.jsx(r("FDSDialogLoadingState.react"), {
                onClose: t
            })
        };

    function c(e, t) {
        var n = r("tracePolicyFromResource")("comet.dialog", e);
        return r("useBaseLazyDialog")(e, t != null ? t : u, n)
    }
    l.default = c
}), 98)