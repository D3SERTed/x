__d("CelebBaitExplicitNoticePromptScreenIG.react", ["fbt", "BaseRow.react", "BaseRowItem.react", "BaseView.react", "CelebBaitConsentTemplateConfig", "CometColumn.react", "CometColumnItem.react", "CometImage.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateUserContext", "IGDSBox.react", "IGDSButton.react", "IGDSDialogLegacy.react", "IGDSDialogLoadingState.react", "IGDSIconButton.react", "IGDSText.react", "IGDSXPanoOutlineIcon.react", "PolarisBaseThemeDisplayModeWrapper.react", "PolarisIGTheme.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            dialog: {
                "--dialog-anchor-vertical-padding": "xqtmrrc",
                borderTopColor: "x5ur3kl",
                borderInlineEndColor: "x6usi7g",
                borderBottomColor: "x1bs97v6",
                borderInlineStartColor: "x18dxpii",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                maxHeight: "xedcshv",
                "@media (max-width: 679px)_minHeight": "x1mfppf3",
                $$css: !0
            },
            footer: {
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            footerButtons: {
                flexWrap: "x8hhl5t",
                justifyContent: "x1qughib",
                paddingBottom: "xwxc41k",
                "@media (max-width: 679px)_bottom": "xefnots",
                "@media (max-width: 679px)_insetInlineEnd": "x438uni",
                "@media (max-width: 679px)_insetInlineStart": "xxalm91",
                "@media (max-width: 679px)_left": null,
                "@media (max-width: 679px)_right": null,
                "@media (max-width: 679px)_position": "xv7j57z",
                $$css: !0
            },
            footerButtonsContainer: {
                alignItems: "x1qjc9v5",
                flexBasis: "x1r8uery",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                minWidth: "xeuugli",
                position: "x1n2onr6",
                $$css: !0
            },
            header: {
                paddingInlineStart: "x13jy36j",
                paddingInlineEnd: "x64bnmy",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            headerHero: {
                alignItems: "x6s0dn4",
                $$css: !0
            },
            headerTitle: {
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            navbar: {
                alignItems: "x6s0dn4",
                justifyContent: "x1qughib",
                minHeight: "x1qafhyn",
                paddingInlineStart: "x13jy36j",
                paddingInlineEnd: "x64bnmy",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            primaryButton: {
                paddingBottom: "xwib8y2",
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexShrink: "x2lah0s",
                maxWidth: "x193iq5w",
                $$css: !0
            },
            secondaryButton: {
                paddingBottom: "xwib8y2",
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            section: {
                paddingBottom: "x1a8lsjc",
                paddingInlineStart: "x13jy36j",
                paddingInlineEnd: "x64bnmy",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sectionParagraph: {
                paddingTop: "x1p5oq8j",
                $$css: !0
            }
        };

    function d() {
        var e, t = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            n = t.onContinued,
            a = t.onDismissed,
            l = t.onFlowLaunched,
            d = o("ConsentTemplateUserContext").useConsentTemplateUserShortName();
        return l(), u.jsx(o("PolarisIGTheme.react").IGThemeProvider, {
            children: u.jsx(r("PolarisBaseThemeDisplayModeWrapper.react"), {
                children: u.jsx(r("CometPlaceholder.react"), {
                    fallback: u.jsx(r("IGDSDialogLoadingState.react"), {
                        onClose: r("emptyFunction")
                    }),
                    name: i.id,
                    children: u.jsxs(r("IGDSDialogLegacy.react"), {
                        innerContentXStyle: c.dialog,
                        size: "large",
                        children: [u.jsxs(r("BaseRow.react"), {
                            xstyle: c.navbar,
                            children: [u.jsx("div", {
                                className: "xc9qbxq x14qfxbe"
                            }), u.jsx(r("IGDSIconButton.react"), {
                                onClick: a,
                                padding: 0,
                                children: u.jsx(r("IGDSBox.react"), {
                                    alignItems: "center",
                                    height: 24,
                                    justifyContent: "center",
                                    position: "relative",
                                    width: 24,
                                    children: u.jsx(r("IGDSXPanoOutlineIcon.react"), {
                                        alt: s._( /*BTDS*/ "Close"),
                                        size: 24
                                    })
                                })
                            })]
                        }), u.jsxs(e = r("BaseView.react"), {
                            xstyle: [c.root, c.header],
                            children: [u.jsx(r("CometColumn.react"), {
                                align: "stretch",
                                xstyle: c.headerHero,
                                children: u.jsx(r("CometColumnItem.react"), {
                                    children: u.jsx(r("CometImage.react"), {
                                        height: 96,
                                        src: "/images/assets_DO_NOT_HARDCODE/ig_illustrations/qp-shield-refresh_light-2x.png",
                                        width: 96
                                    })
                                })
                            }), u.jsx(e, {
                                xstyle: c.headerTitle,
                                children: u.jsx(r("IGDSText.react"), {
                                    color: "primaryText",
                                    size: "headline2",
                                    textAlign: "start",
                                    weight: "bold",
                                    children: s._( /*BTDS*/ "{userName}, help protect your image from being misused", [s._param("userName", d)])
                                })
                            })]
                        }), u.jsx(e, {
                            xstyle: [c.root, c.section],
                            children: u.jsx(e, {
                                xstyle: c.sectionParagraph,
                                children: u.jsx(r("IGDSText.react"), {
                                    color: "primaryText",
                                    size: "body",
                                    weight: "normal",
                                    children: s._( /*BTDS*/ "You can use facial recognition technology to help us detect and stop scams that use your image.")
                                })
                            })
                        }), u.jsx(r("BaseRow.react"), {
                            expanding: !0
                        }), u.jsx(e, {
                            xstyle: [c.root, c.footer],
                            children: u.jsx(e, {
                                xstyle: c.footerButtons,
                                children: u.jsx(r("BaseRow.react"), {
                                    expanding: !0,
                                    children: u.jsxs(e, {
                                        xstyle: c.footerButtonsContainer,
                                        children: [u.jsx(r("BaseRowItem.react"), {
                                            expanding: !0,
                                            xstyle: c.primaryButton,
                                            children: u.jsx(r("IGDSButton.react"), {
                                                display: "block",
                                                isDisabled: !1,
                                                label: s._( /*BTDS*/ "Continue"),
                                                onClick: function() {
                                                    n(o("CelebBaitConsentTemplateConfig").ConsentTemplatePrompts.CELEB_BAIT_EXPLICIT_CONSENT)
                                                },
                                                size: "large",
                                                variant: "primary"
                                            })
                                        }), u.jsx(r("BaseRowItem.react"), {
                                            expanding: !0,
                                            xstyle: c.secondaryButton,
                                            children: u.jsx(r("IGDSButton.react"), {
                                                display: "block",
                                                isDisabled: !1,
                                                label: s._( /*BTDS*/ "Not now"),
                                                onClick: a,
                                                size: "large",
                                                variant: "secondary"
                                            })
                                        })]
                                    })
                                })
                            })
                        })]
                    })
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)