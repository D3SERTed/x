__d("ExamplePromptScreenMeta.react", ["fbt", "BaseRow.react", "BaseRowItem.react", "BaseView.react", "CometColumnItem.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateUserContext", "MetaBrandDashedArcPointerOutline24Icon.react", "MetaBrandEyeOutline24Icon.react", "MetaBrandHeartOpenHandOutline24Icon.react", "MetaBrandPersonStarsOutline24Icon.react", "MetaLockupPrimary.react", "XMDSButton.react", "XMDSDialogContainer.react", "XMDSDialogLoadingState.react", "XMDSIcon.react", "XMDSInlinePressableText.react", "XMDSText.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            footer: {
                backgroundColor: "x2bj2ny",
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
        var e, t, n, a, l, d = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            m = d.onApproved,
            p = d.onDenied,
            _ = o("ConsentTemplateUserContext").useConsentTemplateUserShortName();
        return u.jsx(r("CometPlaceholder.react"), {
            fallback: u.jsx(r("XMDSDialogLoadingState.react"), {
                withCloseButton: !1
            }),
            name: i.id,
            children: u.jsxs(r("XMDSDialogContainer.react"), {
                disableClosingWithMask: !0,
                size: "medium",
                children: [u.jsxs(e = r("BaseRow.react"), {
                    xstyle: c.navbar,
                    children: [u.jsx("div", {
                        className: "xc9qbxq x14qfxbe"
                    }), u.jsx(r("MetaLockupPrimary.react"), {
                        size: 12
                    }), u.jsx("div", {
                        className: "xc9qbxq x14qfxbe"
                    })]
                }), u.jsx(t = r("BaseView.react"), {
                    xstyle: [c.root, c.header],
                    children: u.jsx(n = r("XMDSText.react"), {
                        color: "primaryText",
                        isPrimaryHeading: !0,
                        textAlign: "start",
                        textStyle: "headline1",
                        children: s._( /*BTDS*/ "Allow Meta to improve your app experience?")
                    })
                }), u.jsxs(r("CometColumnItem.react"), {
                    expanding: !0,
                    children: [u.jsxs(t, {
                        xstyle: [c.root, c.section],
                        children: [u.jsx(t, {
                            xstyle: c.sectionParagraph,
                            children: u.jsx(n, {
                                color: "primaryText",
                                textAlign: "start",
                                textStyle: "body",
                                children: s._( /*BTDS*/ "{userName}, at Meta, we value your trust and want to be transparent about how we use your data. By consenting to this agreement, you allow us to collect and process your data to improve your app experience. {=m2}", [s._param("userName", _), s._implicitParam("=m2", u.jsx(r("XMDSInlinePressableText.react"), {
                                    linkProps: {
                                        target: "_blank",
                                        url: "https://www.meta.com/help/1265316287987507/"
                                    },
                                    children: s._( /*BTDS*/ "Learn how your data will be processed.")
                                }))])
                            })
                        }), u.jsxs(t, {
                            xstyle: c.sectionIconTextList,
                            children: [u.jsxs(e, {
                                align: "start",
                                role: "listitem",
                                xstyle: c.sectionIconTextListItem,
                                children: [u.jsx(a = r("BaseRowItem.react"), {
                                    xstyle: c.sectionIconTextListItemIcon,
                                    children: u.jsx(l = r("XMDSIcon.react"), {
                                        icon: r("MetaBrandPersonStarsOutline24Icon.react"),
                                        size: 24
                                    })
                                }), u.jsxs(a, {
                                    expanding: !0,
                                    xstyle: c.sectionIconTextListItemContent,
                                    children: [u.jsx(e, {
                                        align: "start",
                                        children: u.jsx(n, {
                                            color: "primaryText",
                                            textAlign: "start",
                                            textStyle: "primaryLabel",
                                            children: s._( /*BTDS*/ "Personalized Recommendations")
                                        })
                                    }), u.jsx(e, {
                                        align: "start",
                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                    }), u.jsx(e, {
                                        children: u.jsx(n, {
                                            color: "secondaryText",
                                            textAlign: "start",
                                            textStyle: "body",
                                            children: s._( /*BTDS*/ "We can provide you with tailored content and suggestions based on your interests and preferences.")
                                        })
                                    })]
                                })]
                            }), u.jsxs(e, {
                                align: "start",
                                role: "listitem",
                                xstyle: c.sectionIconTextListItem,
                                children: [u.jsx(a, {
                                    xstyle: c.sectionIconTextListItemIcon,
                                    children: u.jsx(l, {
                                        icon: r("MetaBrandDashedArcPointerOutline24Icon.react"),
                                        size: 24
                                    })
                                }), u.jsxs(a, {
                                    expanding: !0,
                                    xstyle: c.sectionIconTextListItemContent,
                                    children: [u.jsx(e, {
                                        align: "start",
                                        children: u.jsx(n, {
                                            color: "primaryText",
                                            textAlign: "start",
                                            textStyle: "primaryLabel",
                                            children: s._( /*BTDS*/ "Enhanced App Performance")
                                        })
                                    }), u.jsx(e, {
                                        align: "start",
                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                    }), u.jsx(e, {
                                        children: u.jsx(n, {
                                            color: "secondaryText",
                                            textAlign: "start",
                                            textStyle: "body",
                                            children: s._( /*BTDS*/ "Your data helps us identify areas for improvement, ensuring a smoother and more efficient app experience.")
                                        })
                                    })]
                                })]
                            }), u.jsxs(e, {
                                align: "start",
                                role: "listitem",
                                xstyle: c.sectionIconTextListItem,
                                children: [u.jsx(a, {
                                    xstyle: c.sectionIconTextListItemIcon,
                                    children: u.jsx(l, {
                                        icon: r("MetaBrandHeartOpenHandOutline24Icon.react"),
                                        size: 24
                                    })
                                }), u.jsxs(a, {
                                    expanding: !0,
                                    xstyle: c.sectionIconTextListItemContent,
                                    children: [u.jsx(e, {
                                        align: "start",
                                        children: u.jsx(n, {
                                            color: "primaryText",
                                            textAlign: "start",
                                            textStyle: "primaryLabel",
                                            children: s._( /*BTDS*/ "New Features and Services")
                                        })
                                    }), u.jsx(e, {
                                        align: "start",
                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                    }), u.jsx(e, {
                                        children: u.jsx(n, {
                                            color: "secondaryText",
                                            textAlign: "start",
                                            textStyle: "body",
                                            children: s._( /*BTDS*/ "By analyzing user behavior, we can develop new features and services that cater to your needs and interests.")
                                        })
                                    })]
                                })]
                            }), u.jsxs(e, {
                                align: "start",
                                role: "listitem",
                                xstyle: c.sectionIconTextListItem,
                                children: [u.jsx(a, {
                                    xstyle: c.sectionIconTextListItemIcon,
                                    children: u.jsx(l, {
                                        icon: r("MetaBrandEyeOutline24Icon.react"),
                                        size: 24
                                    })
                                }), u.jsxs(a, {
                                    expanding: !0,
                                    xstyle: c.sectionIconTextListItemContent,
                                    children: [u.jsx(e, {
                                        align: "start",
                                        children: u.jsx(n, {
                                            color: "primaryText",
                                            textAlign: "start",
                                            textStyle: "primaryLabel",
                                            children: s._( /*BTDS*/ "Improved Security")
                                        })
                                    }), u.jsx(e, {
                                        align: "start",
                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                    }), u.jsx(e, {
                                        children: u.jsx(n, {
                                            color: "secondaryText",
                                            textAlign: "start",
                                            textStyle: "body",
                                            children: s._( /*BTDS*/ "Your data helps us detect and prevent potential security threats, keeping your account and personal information safe.")
                                        })
                                    })]
                                })]
                            })]
                        })]
                    }), u.jsx(e, {
                        expanding: !0
                    }), u.jsxs(r("CometColumnItem.react"), {
                        xstyle: [c.root, c.footer],
                        children: [u.jsx(t, {
                            xstyle: c.footerDisclosure,
                            children: u.jsx(n, {
                                color: "secondaryText",
                                textAlign: "center",
                                textStyle: "body",
                                children: s._( /*BTDS*/ "By agreeing to this consent, you acknowledge that you have read and understood how we will use your data to improve your app experience. You also acknowledge that you are at least 18 years old (or the age of majority in your jurisdiction) and have the authority to agree to this consent.")
                            })
                        }), u.jsx(t, {
                            xstyle: c.footerButtons,
                            children: u.jsx(e, {
                                expanding: !0,
                                children: u.jsxs(t, {
                                    xstyle: c.footerButtonsContainer,
                                    children: [u.jsx(a, {
                                        expanding: !0,
                                        xstyle: c.primaryButton,
                                        children: u.jsx(r("XMDSButton.react"), {
                                            disabled: !1,
                                            label: s._( /*BTDS*/ "Agree"),
                                            onPress: function() {
                                                m()
                                            },
                                            size: "medium",
                                            type: "primary"
                                        })
                                    }), u.jsx(a, {
                                        expanding: !0,
                                        xstyle: c.secondaryButton,
                                        children: u.jsx(r("XMDSButton.react"), {
                                            disabled: !1,
                                            label: s._( /*BTDS*/ "Don't agree"),
                                            onPress: function() {
                                                p()
                                            },
                                            size: "medium",
                                            type: "secondary"
                                        })
                                    })]
                                })
                            })
                        })]
                    })]
                })]
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)