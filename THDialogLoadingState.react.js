__d("THDialogLoadingState.react", ["BaseDialog.react", "THSpinner.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            container: {
                alignItems: "x6s0dn4",
                bottom: "x1ey2m1c",
                display: "x78zum5",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                justifyContent: "xl56j7k",
                position: "xixxii4",
                top: "x13vifvy",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.onClose;
        return s.jsx(r("BaseDialog.react"), {
            onClose: t,
            children: s.jsx(o("react-strict-dom").html.div, {
                style: [u.container],
                children: s.jsx(r("THSpinner.react"), {
                    size: "medium"
                })
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)