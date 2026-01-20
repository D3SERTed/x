__d("useCometOnBeforeUnloadDialog", ["FDSCardedDialogLoadingStateLegacy.react", "react", "requireDeferred", "useCometDeferredDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useRef,
        m = r("requireDeferred")("CometOnBeforeUnloadDialog.react").__setRef("useCometOnBeforeUnloadDialog");

    function p() {
        var e = c(function() {
                return s.jsx(r("FDSCardedDialogLoadingStateLegacy.react"), {})
            }, []),
            t = d(null),
            n = r("useCometDeferredDialog")(m, e);
        return [n, t]
    }
    l.default = p
}), 98)