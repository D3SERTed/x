__d("CometOnBeforeUnloadDialog.react", ["fbt", "CometTrackingNodeProvider.react", "FDSButtonGroup.react", "FDSCardedDialogLegacy.react", "FDSText.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.body,
            n = e.cancel,
            o = e.confirm,
            a = e.disabled,
            i = a === void 0 ? !1 : a,
            l = e.onClose,
            c = e.onCloseButtonPress,
            d = e.primaryAction,
            m = e.secondaryAction,
            p = e.title,
            _ = function() {
                d(), l()
            },
            f = function() {
                m(), l()
            };
        return u.jsx(r("CometTrackingNodeProvider.react"), {
            trackingNode: 163,
            children: u.jsxs(r("FDSCardedDialogLegacy.react"), {
                onClose: function() {
                    c(), l()
                },
                testid: void 0,
                title: p,
                titleHorizontalAlignment: "start",
                withCloseButton: !0,
                children: [u.jsx("div", {
                    className: "xz9dl7a xsag5q8 xf7dkkf xv54qhq x1n2onr6",
                    children: u.jsx(r("FDSText.react"), {
                        type: "body3",
                        children: t
                    })
                }), u.jsx("div", {
                    className: "x78zum5 x1q0g3np x13a6bvl x1l90r2v xyri2b x1c1uobl xexx8yu",
                    children: u.jsx(r("FDSButtonGroup.react"), {
                        direction: "backward",
                        paddingHorizontal: 16,
                        primary: {
                            disabled: i,
                            label: o != null ? o : s._( /*BTDS*/ "Confirm"),
                            onPress: _,
                            testid: "CometOnBeforeUnloadDialogConfirmButton"
                        },
                        secondary: {
                            disabled: i,
                            label: n != null ? n : s._( /*BTDS*/ "Cancel"),
                            onPress: f,
                            reduceEmphasis: !0,
                            testid: "CometOnBeforeUnloadDialogCancelButton"
                        }
                    })
                })]
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)