__d("FDSDialogLoadingState.react", ["fbt", "CometDialogLoadingStateContext", "FDSDialog.react", "FDSDialogLoadingStateHeader.react", "FDSDialogLoadingStateImpl.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e["aria-label"],
            n = e.onClose,
            o = e.withCloseButton;
        return u.jsx(r("CometDialogLoadingStateContext").Provider, {
            value: !0,
            children: u.jsx(r("FDSDialog.react"), {
                "aria-label": t != null ? t : s._( /*BTDS*/ "Loading..."),
                footer: null,
                header: u.jsx(r("FDSDialogLoadingStateHeader.react"), {
                    onClose: n,
                    withCloseButton: o
                }),
                onClose: n,
                children: u.jsx(r("FDSDialogLoadingStateImpl.react"), {})
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)