__d("FDSDialogPageLoadingState.react", ["FDSDialogHeader.react", "FDSDialogLoadingStateImpl.react", "FDSDialogPage.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.onClose;
        return s.jsx(r("FDSDialogPage.react"), {
            footer: null,
            header: s.jsx(r("FDSDialogHeader.react"), {
                onClose: t
            }),
            children: s.jsx(r("FDSDialogLoadingStateImpl.react"), {})
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)