__d("THDialog.react", ["fbt", "BaseDialog.react", "BaseMultiPageView.react", "THDialogConstants", "THDialogStyles", "THHighlightedIconButton.react", "THIcon.react", "ThreadsXOutline24Icon.react", "react", "react-strict-dom", "useTHIsLargeScreen_UNSAFE_FOR_SSR"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            backdrop: {
                bottom: "x1ey2m1c",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                pointerEvents: "x47corl",
                position: "xixxii4",
                top: "x13vifvy",
                $$css: !0
            },
            backdropBlurredVariant: {
                backdropFilter: "xgpcfj4",
                backgroundColor: "xspb4xo",
                $$css: !0
            },
            closeButtonContainer: {
                display: "x78zum5",
                insetInlineStart: "xqpl54q",
                left: null,
                right: null,
                position: "xixxii4",
                top: "x8l1umf",
                zIndex: "x1vjfegm",
                $$css: !0
            },
            closeButtonContainerSmall: {
                insetInlineStart: "x1r4y97",
                left: null,
                right: null,
                top: "xuivejd",
                $$css: !0
            },
            closeButtonContainerSmallTabbed: {
                insetInlineStart: "x1r4y97",
                left: null,
                right: null,
                top: "xfr5jun",
                $$css: !0
            },
            content: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                position: "x1n2onr6",
                zIndex: "x1vjfegm",
                $$css: !0
            },
            dialog: {
                overflowX: "x1plvlek",
                overflowY: "xryxfnj",
                $$css: !0
            }
        };

    function d(e) {
        var t = e.backdropVariant,
            n = t === void 0 ? o("THDialogConstants").THDialogBackdropVariant.DARK : t,
            a = e.children,
            i = e.childrenXStyle,
            l = e.disableClosingWithMask,
            d = e.disableMultiPageViewAnimations,
            m = d === void 0 ? !1 : d,
            p = e.fallback,
            _ = e.hasCloseButton,
            f = _ === void 0 ? !1 : _,
            g = e.onClose,
            h = e.ref,
            y = e.showCardStyles,
            C = y === void 0 ? !1 : y,
            b = e.testid,
            v = e.variant,
            S = v === void 0 ? o("THDialogConstants").THDialogVariant.DEFAULT : v,
            R = r("useTHIsLargeScreen_UNSAFE_FOR_SSR")();
        return u.jsxs(r("BaseDialog.react"), {
            disableClosingWithMask: l,
            onClose: g,
            ref: h,
            testid: void 0,
            xstyle: [c.dialog, n !== o("THDialogConstants").THDialogBackdropVariant.BLURRED && o("THDialogStyles").dialogStyles.contentWithAnimation],
            children: [u.jsx(o("react-strict-dom").html.div, {
                style: [c.backdrop, n === o("THDialogConstants").THDialogBackdropVariant.BLURRED && c.backdropBlurredVariant]
            }), u.jsxs(o("react-strict-dom").html.div, {
                style: [c.content],
                children: [f && u.jsx(o("react-strict-dom").html.div, {
                    style: [c.closeButtonContainer, !R && S === o("THDialogConstants").THDialogVariant.SMALL && c.closeButtonContainerSmall, !R && S === o("THDialogConstants").THDialogVariant.SMALL_TABBED && c.closeButtonContainerSmallTabbed],
                    children: u.jsx(r("THHighlightedIconButton.react"), {
                        onClick: g,
                        size: R ? "large" : "small",
                        children: u.jsx(r("THIcon.react"), {
                            alt: s._( /*BTDS*/ "Close"),
                            color: "secondary-icon",
                            icon: r("ThreadsXOutline24Icon.react"),
                            size: R ? 18 : 12
                        })
                    })
                }), u.jsx(r("BaseMultiPageView.react"), {
                    disableAnimations: m,
                    fallback: p,
                    xstyle: [C && o("THDialogStyles").dialogStyles.card, i],
                    children: a
                })]
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)