__d("XMDSDialogPageLoadingState.react", ["fbt", "XMDSDialogHeader.react", "XMDSDialogLoadingStateImpl.react", "XMDSDialogPage.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.onClose;
        return u.jsx(r("XMDSDialogPage.react"), {
            footer: null,
            header: u.jsx(r("XMDSDialogHeader.react"), {
                onClose: t,
                title: s._( /*BTDS*/ "Loading..."),
                titleHidden: !0
            }),
            children: u.jsx(r("XMDSDialogLoadingStateImpl.react"), {})
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)