__d("CelebBaitExplicitConsentPromptScreen.react", ["fbt", "BaseRow.react", "BaseRowItem.react", "BaseView.react", "CometColumnItem.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateSurfaceContext", "MetaBrandCaretLeftOutline24.svg.react", "MetaBrandCheckmarkShieldOutline24.svg.react", "MetaBrandGearOutline24.svg.react", "MetaBrandSmileyStardustOutline24.svg.react", "MetaLockupPrimary.react", "XMDSButton.react", "XMDSDialogContainer.react", "XMDSDialogLoadingState.react", "XMDSIcon.react", "XMDSIconButton.react", "XMDSInlinePressableText.react", "XMDSText.react", "react"], (function(t, n, r, o, a, i, l, s) {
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
        var e, t, n, a, l, d = o("ConsentTemplateSurfaceContext").useConsentTemplateSurface(),
            m = "";
        switch (d) {
            case "facebook_comet":
            case "facebook_weblite":
                m = "https://www.facebook.com/privacy/policy/";
                break;
            default:
                m = "https://privacycenter.instagram.com/policy/"
        }
        var p = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            _ = p.onApproved,
            f = p.onBacked,
            g = p.onDenied;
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
                    children: [u.jsx(r("XMDSIconButton.react"), {
                        "aria-label": s._( /*BTDS*/ "Back"),
                        onPress: f,
                        children: u.jsx(t = r("XMDSIcon.react"), {
                            color: "primary",
                            icon: r("MetaBrandCaretLeftOutline24.svg.react"),
                            size: 24
                        })
                    }), u.jsx(r("MetaLockupPrimary.react"), {
                        size: 12
                    }), u.jsx("div", {
                        className: "xc9qbxq x14qfxbe"
                    })]
                }), u.jsx(n = r("BaseView.react"), {
                    xstyle: [c.root, c.header],
                    children: u.jsx(a = r("XMDSText.react"), {
                        color: "primaryText",
                        isPrimaryHeading: !0,
                        textAlign: "start",
                        textStyle: "headline1",
                        children: s._( /*BTDS*/ "Allow Meta to use facial recognition technology on your image to help protect it from misuse")
                    })
                }), u.jsxs(r("CometColumnItem.react"), {
                    expanding: !0,
                    children: [u.jsxs(n, {
                        xstyle: [c.root, c.section],
                        children: [u.jsx(n, {
                            xstyle: c.sectionParagraph,
                            children: u.jsx(a, {
                                color: "primaryText",
                                textAlign: "start",
                                textStyle: "body",
                                children: s._( /*BTDS*/ "To help us quickly and more accurately detect and stop scams that use your image, we would like to use facial recognition technology. {=m1}", [s._implicitParam("=m1", u.jsx(r("XMDSInlinePressableText.react"), {
                                    linkProps: {
                                        target: "_blank",
                                        url: "https://www.meta.com/help/1265316287987507/"
                                    },
                                    children: s._( /*BTDS*/ "Learn how we use this technology.")
                                }))])
                            })
                        }), u.jsxs(n, {
                            xstyle: c.sectionIconTextList,
                            children: [u.jsxs(e, {
                                align: "start",
                                role: "listitem",
                                xstyle: c.sectionIconTextListItem,
                                children: [u.jsx(l = r("BaseRowItem.react"), {
                                    xstyle: c.sectionIconTextListItemIcon,
                                    children: u.jsx(t, {
                                        icon: r("MetaBrandSmileyStardustOutline24.svg.react"),
                                        size: 24
                                    })
                                }), u.jsxs(l, {
                                    expanding: !0,
                                    xstyle: c.sectionIconTextListItemContent,
                                    children: [u.jsx(e, {
                                        align: "start",
                                        children: u.jsx(a, {
                                            color: "primaryText",
                                            textAlign: "start",
                                            textStyle: "primaryLabel",
                                            children: s._( /*BTDS*/ "How we use your data")
                                        })
                                    }), u.jsx(e, {
                                        align: "start",
                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                    }), u.jsx(e, {
                                        children: u.jsx(a, {
                                            color: "secondaryText",
                                            textAlign: "start",
                                            textStyle: "body",
                                            children: s._( /*BTDS*/ "If we believe your image is being misused, such as in scam ads, we will use facial recognition technology to compare that image to photos you uploaded on your Facebook and Instagram profiles, including any previous profile photos on Facebook.")
                                        })
                                    })]
                                })]
                            }), u.jsxs(e, {
                                align: "start",
                                role: "listitem",
                                xstyle: c.sectionIconTextListItem,
                                children: [u.jsx(l, {
                                    xstyle: c.sectionIconTextListItemIcon,
                                    children: u.jsx(t, {
                                        icon: r("MetaBrandCheckmarkShieldOutline24.svg.react"),
                                        size: 24
                                    })
                                }), u.jsxs(l, {
                                    expanding: !0,
                                    xstyle: c.sectionIconTextListItemContent,
                                    children: [u.jsx(e, {
                                        align: "start",
                                        children: u.jsx(a, {
                                            color: "primaryText",
                                            textAlign: "start",
                                            textStyle: "primaryLabel",
                                            children: s._( /*BTDS*/ "What happens next")
                                        })
                                    }), u.jsx(e, {
                                        align: "start",
                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                    }), u.jsx(e, {
                                        children: u.jsx(a, {
                                            color: "secondaryText",
                                            textAlign: "start",
                                            textStyle: "body",
                                            children: s._( /*BTDS*/ "If we confirm that your image is being misused, we will take action.")
                                        })
                                    })]
                                })]
                            }), u.jsxs(e, {
                                align: "start",
                                role: "listitem",
                                xstyle: c.sectionIconTextListItem,
                                children: [u.jsx(l, {
                                    xstyle: c.sectionIconTextListItemIcon,
                                    children: u.jsx(t, {
                                        icon: r("MetaBrandGearOutline24.svg.react"),
                                        size: 24
                                    })
                                }), u.jsxs(l, {
                                    expanding: !0,
                                    xstyle: c.sectionIconTextListItemContent,
                                    children: [u.jsx(e, {
                                        align: "start",
                                        children: u.jsx(a, {
                                            color: "primaryText",
                                            textAlign: "start",
                                            textStyle: "primaryLabel",
                                            children: s._( /*BTDS*/ "You can change your choice anytime")
                                        })
                                    }), u.jsx(e, {
                                        align: "start",
                                        xstyle: c.sectionIconTextListItemContentSpaceBetween
                                    }), u.jsx(e, {
                                        children: u.jsx(a, {
                                            color: "secondaryText",
                                            textAlign: "start",
                                            textStyle: "body",
                                            children: s._( /*BTDS*/ "You can manage this permission at any time in Accounts Center. Changes you make will apply to all the Facebook and Instagram accounts in the same Accounts Center.")
                                        })
                                    })]
                                })]
                            })]
                        })]
                    }), u.jsx(e, {
                        expanding: !0
                    }), u.jsxs(r("CometColumnItem.react"), {
                        xstyle: [c.root, c.footer],
                        children: [u.jsx(n, {
                            xstyle: c.footerDisclosure,
                            children: u.jsx(a, {
                                color: "secondaryText",
                                textAlign: "center",
                                textStyle: "body",
                                children: s._( /*BTDS*/ "By choosing Agree, you consent to Meta using facial recognition technology on your data as described above and in the {=m1}", [s._implicitParam("=m1", u.jsx(r("XMDSInlinePressableText.react"), {
                                    linkProps: {
                                        target: "_blank",
                                        url: m
                                    },
                                    children: s._( /*BTDS*/ "Privacy Policy.")
                                }))])
                            })
                        }), u.jsx(n, {
                            xstyle: c.footerButtons,
                            children: u.jsx(e, {
                                expanding: !0,
                                children: u.jsxs(n, {
                                    xstyle: c.footerButtonsContainer,
                                    children: [u.jsx(l, {
                                        expanding: !0,
                                        xstyle: c.primaryButton,
                                        children: u.jsx(r("XMDSButton.react"), {
                                            disabled: !1,
                                            label: s._( /*BTDS*/ "Agree"),
                                            onPress: function() {
                                                _()
                                            },
                                            size: "medium",
                                            type: "primary"
                                        })
                                    }), u.jsx(l, {
                                        expanding: !0,
                                        xstyle: c.secondaryButton,
                                        children: u.jsx(r("XMDSButton.react"), {
                                            disabled: !1,
                                            label: s._( /*BTDS*/ "Don't agree"),
                                            onPress: function() {
                                                g()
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