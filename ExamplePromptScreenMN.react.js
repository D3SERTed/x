__d("ExamplePromptScreenMN.react", ["fbt", "BaseRow.react", "BaseRowItem.react", "BaseScrollableArea.react", "BaseView.react", "CometColumn.react", "CometColumnItem.react", "CometPlaceholder.react", "CometRow.react", "CometTransientDialogProvider.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateUserContext", "MDSButton.react", "MDSDialogContainer.react", "MDSDialogLoadingState.react", "MDSIcon.react", "MDSLink.react", "MDSText.react", "MDSTheme.react", "MessengerAppMessengerFilled.svg.react", "MetaBrandDashedArcPointerOutline24Icon.react", "MetaBrandEyeOutline24Icon.react", "MetaBrandHeartOpenHandOutline24Icon.react", "MetaBrandPersonStarsOutline24Icon.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            dialog: {
                "@media (max-width: 679px)_maxHeight": "x1jxyteu",
                "@media (max-width: 679px)_minHeight": "x1mfppf3",
                "@media (max-width: 679px)_paddingTop": "x1y0ix2f",
                "@media (max-width: 679px)_paddingBottom": "x1eevrrt",
                "@media (max-width: 679px)_paddingInlineStart": "x1vnzckh",
                "@media (max-width: 679px)_paddingInlineEnd": "xgof6fa",
                "@media (max-width: 679px)_paddingLeft": null,
                "@media (max-width: 679px)_paddingRight": null,
                $$css: !0
            },
            footer: {
                backgroundColor: "x2bj2ny",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                "@media (max-width: 679px)_bottom": "xefnots",
                "@media (max-width: 679px)_insetInlineEnd": "x438uni",
                "@media (max-width: 679px)_insetInlineStart": "xxalm91",
                "@media (max-width: 679px)_left": null,
                "@media (max-width: 679px)_right": null,
                "@media (max-width: 679px)_position": "xv7j57z",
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
            footerDisclosure: {
                paddingBottom: "xsag5q8",
                paddingTop: "xyamay9",
                $$css: !0
            },
            header: {
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "xyamay9",
                $$css: !0
            },
            layout: {
                maxHeight: "x1yr2tfi",
                position: "x1n2onr6",
                "@media (max-width: 679px)_maxHeight": "x1jxyteu",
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
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sectionIconTextList: {
                paddingBottom: "x10b6aqq",
                paddingTop: "xyamay9",
                $$css: !0
            },
            sectionIconTextListItem: {
                paddingTop: "x889kno",
                $$css: !0
            },
            sectionIconTextListItemContent: {
                paddingBottom: "x1a8lsjc",
                paddingTop: "x1yrsyyn",
                $$css: !0
            },
            sectionIconTextListItemContentSpaceBetween: {
                paddingTop: "x889kno",
                $$css: !0
            },
            sectionIconTextListItemIcon: {
                paddingInlineEnd: "xpdmqnj",
                $$css: !0
            },
            sectionParagraph: {
                paddingTop: "x7sb2j6",
                $$css: !0
            }
        };

    function d() {
        var e, t, n, a, l, d, m = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            p = m.onApproved,
            _ = m.onDenied,
            f = o("ConsentTemplateUserContext").useConsentTemplateUserShortName();
        return u.jsx(r("MDSTheme.react"), {
            children: u.jsx(r("CometPlaceholder.react"), {
                fallback: u.jsx(r("MDSDialogLoadingState.react"), {}),
                name: i.id,
                children: u.jsx(r("CometTransientDialogProvider.react"), {
                    children: u.jsx(r("MDSDialogContainer.react"), {
                        anchorXStyle: c.dialog,
                        disableClosingWithMask: !0,
                        size: "medium",
                        children: u.jsxs(r("CometColumn.react"), {
                            expanding: !0,
                            paddingTop: 0,
                            paddingVertical: 0,
                            xstyle: c.layout,
                            children: [u.jsxs(r("CometRow.react"), {
                                xstyle: c.navbar,
                                children: [u.jsx(e = r("CometColumnItem.react"), {
                                    children: u.jsx(t = r("MDSIcon.react"), {
                                        icon: r("MessengerAppMessengerFilled.svg.react"),
                                        isDecorative: !0,
                                        size: 40
                                    })
                                }), u.jsx(e, {
                                    children: u.jsx("div", {
                                        className: "xc9qbxq x14qfxbe"
                                    })
                                })]
                            }), u.jsx(e, {
                                expanding: !0,
                                children: u.jsxs(r("BaseScrollableArea.react"), {
                                    expanding: !0,
                                    hideScrollbar: !1,
                                    horizontal: !1,
                                    vertical: !0,
                                    children: [u.jsx(n = r("BaseView.react"), {
                                        xstyle: [c.root, c.header],
                                        children: u.jsx(a = r("MDSText.react"), {
                                            align: "start",
                                            color: "primary",
                                            isPrimaryHeading: !0,
                                            type: "headlineEmphasized1",
                                            children: s._( /*BTDS*/ "Allow Meta to improve your app experience?")
                                        })
                                    }), u.jsxs(n, {
                                        xstyle: [c.root, c.section],
                                        children: [u.jsx(n, {
                                            xstyle: c.sectionParagraph,
                                            children: u.jsx(a, {
                                                align: "start",
                                                color: "primary",
                                                type: "body3",
                                                children: s._( /*BTDS*/ "{userName}, at Meta, we value your trust and want to be transparent about how we use your data. By consenting to this agreement, you allow us to collect and process your data to improve your app experience. {=m2}", [s._param("userName", f), s._implicitParam("=m2", u.jsx(r("MDSLink.react"), {
                                                    href: "https://www.meta.com/help/1265316287987507/",
                                                    children: s._( /*BTDS*/ "Learn how your data will be processed.")
                                                }))])
                                            })
                                        }), u.jsxs(n, {
                                            xstyle: c.sectionIconTextList,
                                            children: [u.jsxs(l = r("BaseRow.react"), {
                                                align: "start",
                                                role: "listitem",
                                                xstyle: c.sectionIconTextListItem,
                                                children: [u.jsx(d = r("BaseRowItem.react"), {
                                                    xstyle: c.sectionIconTextListItemIcon,
                                                    children: u.jsx(t, {
                                                        icon: r("MetaBrandPersonStarsOutline24Icon.react"),
                                                        size: 24
                                                    })
                                                }), u.jsxs(d, {
                                                    expanding: !0,
                                                    xstyle: c.sectionIconTextListItemContent,
                                                    children: [u.jsx(l, {
                                                        align: "start",
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "primary",
                                                            type: "headlineEmphasized3",
                                                            children: s._( /*BTDS*/ "Personalized Recommendations")
                                                        })
                                                    }), u.jsx(l, {
                                                        align: "start",
                                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                    }), u.jsx(l, {
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "secondary",
                                                            type: "body3",
                                                            children: s._( /*BTDS*/ "We can provide you with tailored content and suggestions based on your interests and preferences.")
                                                        })
                                                    })]
                                                })]
                                            }), u.jsxs(l, {
                                                align: "start",
                                                role: "listitem",
                                                xstyle: c.sectionIconTextListItem,
                                                children: [u.jsx(d, {
                                                    xstyle: c.sectionIconTextListItemIcon,
                                                    children: u.jsx(t, {
                                                        icon: r("MetaBrandDashedArcPointerOutline24Icon.react"),
                                                        size: 24
                                                    })
                                                }), u.jsxs(d, {
                                                    expanding: !0,
                                                    xstyle: c.sectionIconTextListItemContent,
                                                    children: [u.jsx(l, {
                                                        align: "start",
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "primary",
                                                            type: "headlineEmphasized3",
                                                            children: s._( /*BTDS*/ "Enhanced App Performance")
                                                        })
                                                    }), u.jsx(l, {
                                                        align: "start",
                                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                    }), u.jsx(l, {
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "secondary",
                                                            type: "body3",
                                                            children: s._( /*BTDS*/ "Your data helps us identify areas for improvement, ensuring a smoother and more efficient app experience.")
                                                        })
                                                    })]
                                                })]
                                            }), u.jsxs(l, {
                                                align: "start",
                                                role: "listitem",
                                                xstyle: c.sectionIconTextListItem,
                                                children: [u.jsx(d, {
                                                    xstyle: c.sectionIconTextListItemIcon,
                                                    children: u.jsx(t, {
                                                        icon: r("MetaBrandHeartOpenHandOutline24Icon.react"),
                                                        size: 24
                                                    })
                                                }), u.jsxs(d, {
                                                    expanding: !0,
                                                    xstyle: c.sectionIconTextListItemContent,
                                                    children: [u.jsx(l, {
                                                        align: "start",
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "primary",
                                                            type: "headlineEmphasized3",
                                                            children: s._( /*BTDS*/ "New Features and Services")
                                                        })
                                                    }), u.jsx(l, {
                                                        align: "start",
                                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                    }), u.jsx(l, {
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "secondary",
                                                            type: "body3",
                                                            children: s._( /*BTDS*/ "By analyzing user behavior, we can develop new features and services that cater to your needs and interests.")
                                                        })
                                                    })]
                                                })]
                                            }), u.jsxs(l, {
                                                align: "start",
                                                role: "listitem",
                                                xstyle: c.sectionIconTextListItem,
                                                children: [u.jsx(d, {
                                                    xstyle: c.sectionIconTextListItemIcon,
                                                    children: u.jsx(t, {
                                                        icon: r("MetaBrandEyeOutline24Icon.react"),
                                                        size: 24
                                                    })
                                                }), u.jsxs(d, {
                                                    expanding: !0,
                                                    xstyle: c.sectionIconTextListItemContent,
                                                    children: [u.jsx(l, {
                                                        align: "start",
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "primary",
                                                            type: "headlineEmphasized3",
                                                            children: s._( /*BTDS*/ "Improved Security")
                                                        })
                                                    }), u.jsx(l, {
                                                        align: "start",
                                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                    }), u.jsx(l, {
                                                        children: u.jsx(a, {
                                                            align: "start",
                                                            color: "secondary",
                                                            type: "body3",
                                                            children: s._( /*BTDS*/ "Your data helps us detect and prevent potential security threats, keeping your account and personal information safe.")
                                                        })
                                                    })]
                                                })]
                                            })]
                                        })]
                                    })]
                                })
                            }), u.jsxs(e, {
                                xstyle: [c.root, c.footer],
                                children: [u.jsx(n, {
                                    xstyle: c.footerDisclosure,
                                    children: u.jsx(a, {
                                        align: "center",
                                        color: "secondary",
                                        type: "body3",
                                        children: s._( /*BTDS*/ "By agreeing to this consent, you acknowledge that you have read and understood how we will use your data to improve your app experience. You also acknowledge that you are at least 18 years old (or the age of majority in your jurisdiction) and have the authority to agree to this consent.")
                                    })
                                }), u.jsx(n, {
                                    xstyle: c.footerButtons,
                                    children: u.jsx(l, {
                                        expanding: !0,
                                        children: u.jsxs(n, {
                                            xstyle: c.footerButtonsContainer,
                                            children: [u.jsx(d, {
                                                expanding: !0,
                                                xstyle: c.primaryButton,
                                                children: u.jsx(r("MDSButton.react"), {
                                                    disabled: !1,
                                                    label: s._( /*BTDS*/ "Agree"),
                                                    onPress: function() {
                                                        p()
                                                    },
                                                    size: 32,
                                                    type: "primary"
                                                })
                                            }), u.jsx(d, {
                                                expanding: !0,
                                                xstyle: c.secondaryButton,
                                                children: u.jsx(r("MDSButton.react"), {
                                                    disabled: !1,
                                                    label: s._( /*BTDS*/ "Don't agree"),
                                                    onPress: function() {
                                                        _()
                                                    },
                                                    size: 32,
                                                    type: "secondary"
                                                })
                                            })]
                                        })
                                    })
                                })]
                            })]
                        })
                    })
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)