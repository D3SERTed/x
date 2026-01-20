__d("FDSCometExceptionDialog.react", ["fbt", "CometColumn.react", "CometColumnItem.react", "FDSDialog.react", "FDSDialogConfirmationFooter.react", "FDSDialogFooter.react", "FDSDialogHeader.react", "FDSText.react", "react", "useToggle"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.closeButtonText,
            n = e.debugInfo,
            o = e.errorDescription,
            a = e.errorSummary,
            i = e.onClose,
            l = e.testid,
            c = e.withCloseButton,
            d = r("useToggle")(!1),
            m = d[0],
            p = d[1],
            _ = {
                label: t != null ? t : s._( /*BTDS*/ "OK"),
                onPress: i,
                testid: "comet-exception-dialog-ok-button"
            },
            f = {
                label: "[META ONLY] " + (m ? "Hide" : "Show") + " error details",
                onPress: function() {
                    return p()
                },
                reduceEmphasis: !1
            },
            g = n != null ? u.jsx(r("FDSDialogConfirmationFooter.react"), {
                primary: _,
                secondary: f
            }) : u.jsx(r("FDSDialogFooter.react"), {
                expanding: !1,
                primary: babelHelpers.extends({}, _, {
                    padding: "wide"
                })
            });
        return u.jsx(r("FDSDialog.react"), {
            footer: g,
            header: u.jsx(r("FDSDialogHeader.react"), {
                onClose: i,
                showTruncationTooltip: !0,
                text: a,
                withCloseButton: c
            }),
            onClose: i,
            testid: void 0,
            children: u.jsx(r("CometColumn.react"), {
                paddingHorizontal: 16,
                paddingTop: 20,
                paddingVertical: 8,
                spacing: 8,
                children: u.jsx(r("CometColumnItem.react"), {
                    children: u.jsxs(r("FDSText.react"), {
                        color: "secondary",
                        type: "body3",
                        children: [o, n != null && u.jsx("div", {
                            children: m && u.jsx("pre", {
                                className: "x443n21 x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x1a1m0xk x1yrsyyn x2vl965 x10b6aqq xe2zdcy xeaf4i8",
                                children: n
                            })
                        })]
                    })
                })
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)