__d("CelebBaitExplicitNoticePromptScreenFB.react", ["fbt", "BaseRow.react", "BaseRowItem.react", "BaseView.react", "CelebBaitConsentTemplateConfig", "CometBackgroundImage.react", "CometColumn.react", "CometColumnItem.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateUserContext", "CrossFilled24.svg.react", "FDSButton.react", "FDSCircleButton.react", "FDSDialogContainer.react", "FDSDialogLoadingState.react", "FDSText.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            footer: {
                paddingInlineStart: "x1g0dm76",
                paddingInlineEnd: "xpdmqnj",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "xyamay9",
                $$css: !0
            },
            footerButtons: {
                flexWrap: "x8hhl5t",
                justifyContent: "x1qughib",
                paddingBottom: "xsag5q8",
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
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            headerTitle: {
                paddingTop: "xyamay9",
                $$css: !0
            },
            navbar: {
                alignItems: "x6s0dn4",
                justifyContent: "x1qughib",
                minHeight: "x879a55",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            primaryButton: {
                paddingBottom: "xjkvuk6",
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1iorvi4",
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
                paddingBottom: "xjkvuk6",
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1iorvi4",
                $$css: !0
            },
            section: {
                paddingBottom: "x10b6aqq",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sectionParagraph: {
                paddingTop: "xyamay9",
                $$css: !0
            }
        };

    function d() {
        var e, t = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            n = t.onContinued,
            a = t.onDismissed,
            l = t.onFlowLaunched,
            d = o("ConsentTemplateUserContext").useConsentTemplateUserShortName();
        return l(), u.jsx(r("CometPlaceholder.react"), {
            fallback: u.jsx(r("FDSDialogLoadingState.react"), {
                withCloseButton: !1
            }),
            name: i.id,
            children: u.jsxs(r("FDSDialogContainer.react"), {
                disableClosingWithMask: !0,
                size: "medium",
                children: [u.jsxs(r("BaseRow.react"), {
                    xstyle: c.navbar,
                    children: [u.jsx("div", {
                        className: "xc9qbxq x14qfxbe"
                    }), u.jsx(r("FDSCircleButton.react"), {
                        "aria-label": s._( /*BTDS*/ "Close"),
                        icon: r("CrossFilled24.svg.react"),
                        iconRatio: "large",
                        onPress: a,
                        size: 32
                    })]
                }), u.jsxs(e = r("BaseView.react"), {
                    xstyle: [c.root, c.header],
                    children: [u.jsx(r("CometColumn.react"), {
                        align: "stretch",
                        children: u.jsx(r("CometColumnItem.react"), {
                            children: u.jsx(r("CometBackgroundImage.react"), {
                                src: "/images/assets_DO_NOT_HARDCODE/privacy_checkup_privatetopublic/Communities-Privacy-Checkup-PrivateToPublic-BottomSheet-Header-iOS_light-2x.png"
                            })
                        })
                    }), u.jsx(e, {
                        xstyle: c.headerTitle,
                        children: u.jsx(r("FDSText.react"), {
                            align: "start",
                            color: "primary",
                            isPrimaryHeading: !0,
                            type: "headlineEmphasized1",
                            children: s._( /*BTDS*/ "{userName}, help protect your image from being misused", [s._param("userName", d)])
                        })
                    })]
                }), u.jsx(e, {
                    xstyle: [c.root, c.section],
                    children: u.jsx(e, {
                        xstyle: c.sectionParagraph,
                        children: u.jsx(r("FDSText.react"), {
                            align: "start",
                            color: "primary",
                            type: "body3",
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
                                    children: u.jsx(r("FDSButton.react"), {
                                        disabled: !1,
                                        label: s._( /*BTDS*/ "Continue"),
                                        onPress: function() {
                                            n(o("CelebBaitConsentTemplateConfig").ConsentTemplatePrompts.CELEB_BAIT_EXPLICIT_CONSENT)
                                        },
                                        size: "medium",
                                        type: "primary"
                                    })
                                }), u.jsx(r("BaseRowItem.react"), {
                                    expanding: !0,
                                    xstyle: c.secondaryButton,
                                    children: u.jsx(r("FDSButton.react"), {
                                        disabled: !1,
                                        label: s._( /*BTDS*/ "Not now"),
                                        onPress: a,
                                        size: "medium",
                                        type: "secondary"
                                    })
                                })]
                            })
                        })
                    })
                })]
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)