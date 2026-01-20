__d("FDSCardedDialogLegacy.react", ["fbt", "ix", "BaseDialog.react", "BaseHeadingContextWrapper.react", "CometTrackingNodeProvider.react", "FDSCircleButton.react", "FDSText.react", "FDSTextPairing.react", "Locale", "emptyFunction", "fbicon", "react", "stylex", "useIsCometOnMobile"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c, d = c || (c = o("react")),
        m = c.useId,
        p = o("fbicon")._(u("512647"), 20),
        _ = o("fbicon")._(u("514454"), 20),
        f = {
            anchor: {
                paddingTop: "x1x97wu9",
                paddingBottom: "xbr3nou",
                paddingInlineStart: "xmzvs34",
                paddingInlineEnd: "xf159sx",
                paddingLeft: null,
                paddingRight: null,
                "@media (max-width: 564px)_paddingInlineStart": "x1mmp8wh",
                "@media (max-width: 564px)_paddingInlineEnd": "x1r9mfr6",
                "@media (max-width: 564px)_paddingLeft": null,
                "@media (max-width: 564px)_paddingRight": null,
                $$css: !0
            },
            anchorInMobileEnvironment: {
                paddingTop: "xexx8yu",
                paddingBottom: "x18d9i69",
                $$css: !0
            },
            card: {
                backgroundColor: "x1jx94hy",
                borderStartStartRadius: "xw5cjc7",
                borderStartEndRadius: "x1dmpuos",
                borderEndEndRadius: "x1vsv7so",
                borderEndStartRadius: "xau1kf4",
                boxShadow: "x104qc98",
                "@media (max-width: 564px)_borderStartStartRadius": "x15o3w11",
                "@media (max-width: 564px)_borderStartEndRadius": "xogydr4",
                "@media (max-width: 564px)_borderEndEndRadius": "x1vmz7ll",
                "@media (max-width: 564px)_borderEndStartRadius": "x1yyrj1m",
                $$css: !0
            },
            rootInMobileEnvironment: {
                justifyContent: "x1nhvcw1",
                $$css: !0
            },
            titleWrapper: {
                alignItems: "x6s0dn4",
                boxSizing: "x9f619",
                display: "x78zum5",
                height: "x5yr21d",
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            }
        },
        g = {
            content: {
                maxWidth: "x193iq5w",
                $$css: !0
            },
            "content-mobile-safe": {
                width: "xh8yej3",
                $$css: !0
            },
            medium: {
                maxWidth: "xrgej4m",
                width: "xh8yej3",
                $$css: !0
            },
            small: {
                maxWidth: "x1n7qst7",
                width: "xh8yej3",
                $$css: !0
            }
        },
        h = {
            center: {
                justifyContent: "xl56j7k",
                $$css: !0
            },
            start: {
                justifyContent: "x1nhvcw1",
                $$css: !0
            }
        };

    function y(t) {
        var n, a = t.anchorXStyle,
            i = t.ariaLabel,
            l = t.backButtonType,
            c = t.children,
            y = t.closeButtonTestId,
            C = y === void 0 ? "close_button" : y,
            b = t.closeButtonType,
            v = t.disableClosingWithMask,
            S = v === void 0 ? !1 : v,
            R = t.disableHeaderDivider,
            L = R === void 0 ? !1 : R,
            E = t.header,
            k = t.labelledBy,
            I = t.onBack,
            T = I === void 0 ? r("emptyFunction") : I,
            D = t.onClose,
            x = D === void 0 ? r("emptyFunction") : D,
            $ = t.ref,
            P = t.rootXStyle,
            N = t.size,
            M = N === void 0 ? "small" : N,
            w = t.subtitle,
            A = t.testid,
            F = t.title,
            O = t.titleHorizontalAlignment,
            B = O === void 0 ? "center" : O,
            W = t.titleWithEntities,
            q = t.withBackButton,
            U = q === void 0 ? !1 : q,
            V = t.withCloseButton,
            H = V === void 0 ? !1 : V,
            G = t.withDeprecatedStyles,
            z = G === void 0 ? !0 : G,
            j = r("useIsCometOnMobile")(),
            K = M === "content-mobile-safe" && !j ? "content" : M,
            Q = F != null ? F : W,
            X = m(),
            Y = F == null && (E != null ? E : W) != null ? X : void 0,
            J = o("Locale").isRTL();
        return d.jsxs(r("BaseDialog.react"), {
            anchorXStyle: [f.anchor, j && f.anchorInMobileEnvironment, a],
            "aria-label": k != null ? void 0 : (n = i != null ? i : F) != null ? n : void 0,
            "aria-labelledby": k != null ? k : Y,
            disableClosingWithMask: S,
            onClose: x,
            ref: $,
            rootXStyle: [j && f.rootInMobileEnvironment, P],
            testid: void 0,
            withDeprecatedStyles: z,
            xstyle: [f.card, g[K]],
            children: [E != null && d.jsx("div", babelHelpers.extends({}, {
                0: {
                    className: "x9f619 xng8ra"
                },
                8: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l"
                },
                4: {
                    className: "x9f619 xng8ra xh7rcd0"
                },
                12: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0"
                },
                2: {
                    className: "x9f619 xng8ra x17smslp"
                },
                10: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l x17smslp"
                },
                6: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                14: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                1: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                9: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                5: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                13: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                3: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                11: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                7: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                15: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                }
            } [!L << 3 | !!H << 2 | !!U << 1 | !!((H || U) && B === "center") << 0], {
                id: Y,
                children: E
            })), Q != null && E == null && d.jsx("div", babelHelpers.extends({}, {
                0: {
                    className: "x9f619 xng8ra"
                },
                8: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l"
                },
                4: {
                    className: "x9f619 xng8ra xh7rcd0"
                },
                12: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0"
                },
                2: {
                    className: "x9f619 xng8ra x17smslp"
                },
                10: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l x17smslp"
                },
                6: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                14: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                1: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                9: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                5: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                13: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                3: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                11: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                },
                7: {
                    className: "x9f619 xng8ra xh7rcd0 x17smslp"
                },
                15: {
                    className: "x9f619 xng8ra x1nb4dca x1q0q8m5 xso031l xh7rcd0 x17smslp"
                }
            } [!L << 3 | !!H << 2 | !!U << 1 | !!((H || U) && B === "center") << 0], {
                id: Y,
                children: d.jsx("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(f.titleWrapper, h[B]), {
                    children: w != null ? d.jsx(r("FDSTextPairing.react"), {
                        body: w,
                        bodyLineLimit: 2,
                        headline: Q,
                        headlineLineLimit: 1,
                        isSemanticHeading: !0,
                        level: j ? 3 : 2,
                        textAlign: "center"
                    }) : d.jsx(r("FDSText.react"), {
                        isSemanticHeading: !0,
                        numberOfLines: 1,
                        type: j ? "headlineEmphasized3" : "headlineEmphasized2",
                        children: Q
                    })
                }))
            })), H ? d.jsx(r("CometTrackingNodeProvider.react"), {
                trackingNode: 141,
                children: d.jsx("div", {
                    className: "xdg88n9 x10l6tqk x1tk7jg1 x1vjfegm",
                    "data-testid": void 0,
                    children: d.jsx(r("FDSCircleButton.react"), {
                        "aria-label": s._( /*BTDS*/ "Close"),
                        color_DEPRECATED: "secondary",
                        icon: o("fbicon")._(u("478233"), 20),
                        onPress: x,
                        size: 36,
                        type_DEPRECATED: b
                    })
                })
            }) : null, U ? d.jsx("div", {
                className: "xzwoauc x10l6tqk x1tk7jg1 x1vjfegm",
                "data-testid": void 0,
                children: d.jsx(r("FDSCircleButton.react"), {
                    "aria-label": s._( /*BTDS*/ "Back"),
                    color_DEPRECATED: "secondary",
                    icon: J ? _ : p,
                    onPress: T,
                    size: 36,
                    type_DEPRECATED: l
                })
            }) : null, d.jsx(r("BaseHeadingContextWrapper.react"), {
                children: c
            })]
        })
    }
    y.displayName = y.name + " [from " + i.id + "]", l.default = y
}), 226)