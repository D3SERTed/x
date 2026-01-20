__d("ExamplePromptScreenTH.react", ["fbt", "BarcelonaDarkModeStateProvider.react", "BarcelonaHeaderLogoIcon.react", "BarcelonaThemeProvider.react", "BaseRow.react", "BaseRowItem.react", "BaseScrollableArea.react", "BaseView.react", "CometColumn.react", "CometColumnItem.react", "CometPlaceholder.react", "CometRow.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateUserContext", "MetaBrandDashedArcPointerOutline24Icon.react", "MetaBrandEyeOutline24Icon.react", "MetaBrandHeartOpenHandOutline24Icon.react", "MetaBrandPersonStarsOutline24Icon.react", "THButton.react", "THDialog.react", "THDialogLoadingState.react", "THText.react", "THTextLink.react", "XMDSIcon.react", "emptyFunction", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            dialog: {
                maxWidth: "x1xu72j8",
                $$css: !0
            },
            footer: {
                backgroundColor: "xukmnpi",
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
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
                paddingBottom: "xx6bls6",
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
                paddingBottom: "xr1496l",
                paddingTop: "xqy66fx",
                $$css: !0
            },
            header: {
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1iorvi4",
                $$css: !0
            },
            layout: {
                maxHeight: "x1yr2tfi",
                position: "x1n2onr6",
                $$css: !0
            },
            navbar: {
                alignItems: "x6s0dn4",
                justifyContent: "x1qughib",
                minHeight: "x8nclml",
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            navboarLogo: {
                height: "xt7dq6l",
                width: "xgd8bvy",
                $$css: !0
            },
            primaryButton: {
                paddingBottom: "x10b6aqq",
                paddingTop: "x1yrsyyn",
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
                paddingBottom: "x10b6aqq",
                paddingTop: "x1yrsyyn",
                $$css: !0
            },
            section: {
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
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
            f = o("ConsentTemplateUserContext").useConsentTemplateUserShortName(),
            g = r("useCurrentDisplayMode")();
        return u.jsx(r("BarcelonaThemeProvider.react"), {
            displayMode: g,
            children: u.jsx(o("BarcelonaDarkModeStateProvider.react").BarcelonaDarkModeStateProvider, {
                children: u.jsx(r("CometPlaceholder.react"), {
                    fallback: u.jsx(r("THDialogLoadingState.react"), {
                        onClose: r("emptyFunction")
                    }),
                    name: i.id,
                    children: u.jsx("div", {
                        className: "x6s0dn4 x78zum5 x1q0g3np xl56j7k xg6iff7",
                        children: u.jsx(r("THDialog.react"), {
                            childrenXStyle: c.dialog,
                            hasCloseButton: !1,
                            onClose: r("emptyFunction"),
                            showCardStyles: !0,
                            children: u.jsxs(r("CometColumn.react"), {
                                expanding: !0,
                                paddingTop: 0,
                                paddingVertical: 0,
                                xstyle: c.layout,
                                children: [u.jsxs(r("CometRow.react"), {
                                    xstyle: c.navbar,
                                    children: [u.jsx(e = r("CometColumnItem.react"), {
                                        children: u.jsx("div", {
                                            className: "xc9qbxq x14qfxbe"
                                        })
                                    }), u.jsx(e, {
                                        children: u.jsx(r("BarcelonaHeaderLogoIcon.react"), {
                                            xstyle: c.navboarLogo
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
                                        children: [u.jsx(t = r("BaseView.react"), {
                                            xstyle: [c.root, c.header],
                                            children: u.jsx(n = r("THText.react"), {
                                                color: "primary",
                                                textAlign: "start",
                                                type: "heading1",
                                                children: s._( /*BTDS*/ "Allow Meta to improve your app experience?")
                                            })
                                        }), u.jsxs(t, {
                                            xstyle: [c.root, c.section],
                                            children: [u.jsx(t, {
                                                xstyle: c.sectionParagraph,
                                                children: u.jsx(n, {
                                                    color: "primary",
                                                    textAlign: "start",
                                                    type: "body1",
                                                    children: s._( /*BTDS*/ "{userName}, at Meta, we value your trust and want to be transparent about how we use your data. By consenting to this agreement, you allow us to collect and process your data to improve your app experience. {=m2}", [s._param("userName", f), s._implicitParam("=m2", u.jsx(r("THTextLink.react"), {
                                                        color: "blue",
                                                        href: "https://www.meta.com/help/1265316287987507/",
                                                        children: s._( /*BTDS*/ "Learn how your data will be processed.")
                                                    }))])
                                                })
                                            }), u.jsxs(t, {
                                                xstyle: c.sectionIconTextList,
                                                children: [u.jsxs(a = r("BaseRow.react"), {
                                                    align: "start",
                                                    role: "listitem",
                                                    xstyle: c.sectionIconTextListItem,
                                                    children: [u.jsx(l = r("BaseRowItem.react"), {
                                                        xstyle: c.sectionIconTextListItemIcon,
                                                        children: u.jsx(d = r("XMDSIcon.react"), {
                                                            icon: r("MetaBrandPersonStarsOutline24Icon.react"),
                                                            size: 24
                                                        })
                                                    }), u.jsxs(l, {
                                                        expanding: !0,
                                                        xstyle: c.sectionIconTextListItemContent,
                                                        children: [u.jsx(a, {
                                                            align: "start",
                                                            children: u.jsx(n, {
                                                                color: "primary",
                                                                textAlign: "start",
                                                                type: "label",
                                                                children: s._( /*BTDS*/ "Personalized Recommendations")
                                                            })
                                                        }), u.jsx(a, {
                                                            align: "start",
                                                            xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                        }), u.jsx(a, {
                                                            children: u.jsx(n, {
                                                                color: "secondary",
                                                                textAlign: "start",
                                                                type: "body1",
                                                                children: s._( /*BTDS*/ "We can provide you with tailored content and suggestions based on your interests and preferences.")
                                                            })
                                                        })]
                                                    })]
                                                }), u.jsxs(a, {
                                                    align: "start",
                                                    role: "listitem",
                                                    xstyle: c.sectionIconTextListItem,
                                                    children: [u.jsx(l, {
                                                        xstyle: c.sectionIconTextListItemIcon,
                                                        children: u.jsx(d, {
                                                            icon: r("MetaBrandDashedArcPointerOutline24Icon.react"),
                                                            size: 24
                                                        })
                                                    }), u.jsxs(l, {
                                                        expanding: !0,
                                                        xstyle: c.sectionIconTextListItemContent,
                                                        children: [u.jsx(a, {
                                                            align: "start",
                                                            children: u.jsx(n, {
                                                                color: "primary",
                                                                textAlign: "start",
                                                                type: "label",
                                                                children: s._( /*BTDS*/ "Enhanced App Performance")
                                                            })
                                                        }), u.jsx(a, {
                                                            align: "start",
                                                            xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                        }), u.jsx(a, {
                                                            children: u.jsx(n, {
                                                                color: "secondary",
                                                                textAlign: "start",
                                                                type: "body1",
                                                                children: s._( /*BTDS*/ "Your data helps us identify areas for improvement, ensuring a smoother and more efficient app experience.")
                                                            })
                                                        })]
                                                    })]
                                                }), u.jsxs(a, {
                                                    align: "start",
                                                    role: "listitem",
                                                    xstyle: c.sectionIconTextListItem,
                                                    children: [u.jsx(l, {
                                                        xstyle: c.sectionIconTextListItemIcon,
                                                        children: u.jsx(d, {
                                                            icon: r("MetaBrandHeartOpenHandOutline24Icon.react"),
                                                            size: 24
                                                        })
                                                    }), u.jsxs(l, {
                                                        expanding: !0,
                                                        xstyle: c.sectionIconTextListItemContent,
                                                        children: [u.jsx(a, {
                                                            align: "start",
                                                            children: u.jsx(n, {
                                                                color: "primary",
                                                                textAlign: "start",
                                                                type: "label",
                                                                children: s._( /*BTDS*/ "New Features and Services")
                                                            })
                                                        }), u.jsx(a, {
                                                            align: "start",
                                                            xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                        }), u.jsx(a, {
                                                            children: u.jsx(n, {
                                                                color: "secondary",
                                                                textAlign: "start",
                                                                type: "body1",
                                                                children: s._( /*BTDS*/ "By analyzing user behavior, we can develop new features and services that cater to your needs and interests.")
                                                            })
                                                        })]
                                                    })]
                                                }), u.jsxs(a, {
                                                    align: "start",
                                                    role: "listitem",
                                                    xstyle: c.sectionIconTextListItem,
                                                    children: [u.jsx(l, {
                                                        xstyle: c.sectionIconTextListItemIcon,
                                                        children: u.jsx(d, {
                                                            icon: r("MetaBrandEyeOutline24Icon.react"),
                                                            size: 24
                                                        })
                                                    }), u.jsxs(l, {
                                                        expanding: !0,
                                                        xstyle: c.sectionIconTextListItemContent,
                                                        children: [u.jsx(a, {
                                                            align: "start",
                                                            children: u.jsx(n, {
                                                                color: "primary",
                                                                textAlign: "start",
                                                                type: "label",
                                                                children: s._( /*BTDS*/ "Improved Security")
                                                            })
                                                        }), u.jsx(a, {
                                                            align: "start",
                                                            xstyle: c.sectionIconTextListItemContentSpaceBetween
                                                        }), u.jsx(a, {
                                                            children: u.jsx(n, {
                                                                color: "secondary",
                                                                textAlign: "start",
                                                                type: "body1",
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
                                    children: [u.jsx(t, {
                                        xstyle: c.footerDisclosure,
                                        children: u.jsx(n, {
                                            color: "secondary",
                                            textAlign: "center",
                                            type: "body1",
                                            children: s._( /*BTDS*/ "By agreeing to this consent, you acknowledge that you have read and understood how we will use your data to improve your app experience. You also acknowledge that you are at least 18 years old (or the age of majority in your jurisdiction) and have the authority to agree to this consent.")
                                        })
                                    }), u.jsx(t, {
                                        xstyle: c.footerButtons,
                                        children: u.jsx(a, {
                                            expanding: !0,
                                            children: u.jsxs(t, {
                                                xstyle: c.footerButtonsContainer,
                                                children: [u.jsx(l, {
                                                    expanding: !0,
                                                    xstyle: c.primaryButton,
                                                    children: u.jsx(r("THButton.react"), {
                                                        isDisabled: !1,
                                                        label: s._( /*BTDS*/ "Agree"),
                                                        onClick: function() {
                                                            p()
                                                        },
                                                        size: "medium",
                                                        variant: "primary"
                                                    })
                                                }), u.jsx(l, {
                                                    expanding: !0,
                                                    xstyle: c.secondaryButton,
                                                    children: u.jsx(r("THButton.react"), {
                                                        isDisabled: !1,
                                                        label: s._( /*BTDS*/ "Don't agree"),
                                                        onClick: function() {
                                                            _()
                                                        },
                                                        size: "medium",
                                                        variant: "secondary"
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
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)