__d("MDSDialogLoadingState.react", ["fbt", "CometDialogLoadingStateContext", "MDSDialog.react", "MDSDialogHeader.react", "MDSDialogLoadingStateImpl.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.onClose,
            n = t != null;
        return u.jsx(r("CometDialogLoadingStateContext").Provider, {
            value: !0,
            children: u.jsx(r("MDSDialog.react"), {
                footer: null,
                header: u.jsx(r("MDSDialogHeader.react"), {
                    isLoading: !0,
                    onClose: t,
                    title: s._( /*BTDS*/ "Loading..."),
                    withBackButton: !1,
                    withCloseButton: n
                }),
                children: u.jsx(r("MDSDialogLoadingStateImpl.react"), {})
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)