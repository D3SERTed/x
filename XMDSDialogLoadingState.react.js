__d("XMDSDialogLoadingState.react", ["fbt", "XMDSDialog.react", "XMDSDialogHeader.react", "XMDSDialogLoadingStateImpl.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.inline,
            n = e.withCloseButton,
            o = n === void 0 ? !1 : n,
            a = e.onClose,
            i = a === void 0 ? r("emptyFunction") : a,
            l = e.size;
        return u.jsx(r("XMDSDialog.react"), {
            "aria-label": s._( /*BTDS*/ "Loading..."),
            footer: null,
            header: u.jsx(r("XMDSDialogHeader.react"), {
                onClose: i,
                withCloseButton: o
            }),
            inline: t,
            onClose: i,
            size: l,
            children: u.jsx(r("XMDSDialogLoadingStateImpl.react"), {})
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)