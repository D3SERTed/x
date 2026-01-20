__d("UOOMConsentPromptScreen.react", ["fbt", "Actor", "BaseRow.react", "BaseRowItem.react", "BaseView.react", "CometColumnItem.react", "CometImage.react", "CometPlaceholder.react", "CometPressable.react", "CometRelay", "ConsentInteractionsLogger", "ConsentTemplateActionCallbacksContext", "ConsentTemplateSurfaceContext", "FXAccountsCenterAdPreferencesPageRouteBuilder", "MetaBrandExclamationCircleOutline24.svg.react", "MetaBrandGearOutline24.svg.react", "MetaBrandLinesRectangleCheckmarkOutline24.svg.react", "MetaBrandPadlockClosedOutline24.svg.react", "MetaBrandSquareLinesStamperOutline24.svg.react", "MetaBrandXOutline24.svg.react", "MetaLockupPrimary.react", "UOOMConsentPromptScreenFacePileQuery.graphql", "UOOMConsentPromptScreenOnFlowEndMutation.graphql", "UOOMConsentPromptScreenProductDataQuery.graphql", "XMDSButton.react", "XMDSDialogContainer.react", "XMDSDialogLoadingState.react", "XMDSIcon.react", "XMDSInlinePressableText.react", "XMDSText.react", "asyncToGeneratorRuntime", "cdsPushToast", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m = d || (d = o("react")),
        p = m.useEffect,
        _ = m.useMemo,
        f = m.useRef,
        g = m.useState,
        h = {
            audienceDialogSection: {
                paddingBottom: "x1t1ogtf",
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            facePileSection: {
                paddingBottom: "xjkvuk6",
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1cnzs8",
                $$css: !0
            },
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
            overlayBackdrop: {
                backgroundColor: "x18l40ae",
                bottom: "x1ey2m1c",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "xixxii4",
                top: "x13vifvy",
                zIndex: "x1vjfegm",
                $$css: !0
            },
            overlayContainer: {
                alignItems: "x6s0dn4",
                bottom: "x1ey2m1c",
                display: "x78zum5",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                justifyContent: "xl56j7k",
                position: "xixxii4",
                top: "x13vifvy",
                zIndex: "x1vjfegm",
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
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            sectionIconTextList: {
                paddingBottom: "x84yb8i",
                paddingTop: "x1xy6bms",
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
            sectionIconTextListItemIcon: {
                paddingInlineEnd: "xpdmqnj",
                $$css: !0
            },
            sectionParagraph: {
                paddingTop: "x1cnzs8",
                $$css: !0
            }
        },
        y = e !== void 0 ? e : e = n("UOOMConsentPromptScreenFacePileQuery.graphql"),
        C = u !== void 0 ? u : u = n("UOOMConsentPromptScreenProductDataQuery.graphql"),
        b = c !== void 0 ? c : c = n("UOOMConsentPromptScreenOnFlowEndMutation.graphql");

    function v() {
        var e, t = o("CometRelay").useLazyLoadQuery(y, {});
        return _(function() {
            var e;
            if (!(t != null && (e = t.fx_accounts_management) != null && e.accounts)) return {
                accounts: [],
                accountsCount: 0,
                hasLinkedAccounts: !1
            };
            var n = t.fx_accounts_management.accounts.filter(function(e) {
                    var t, n;
                    return e && e.is_active === !0 && (((t = e.platform_info) == null ? void 0 : t.type) === "FACEBOOK" || ((n = e.platform_info) == null ? void 0 : n.type) === "INSTAGRAM")
                }).map(function(e) {
                    var t, n, r;
                    return {
                        account_type: ((t = e.platform_info) == null ? void 0 : t.type) === "FACEBOOK" ? "facebook" : "instagram",
                        id: e.id || "",
                        platform_info: {
                            type: ((n = e.platform_info) == null ? void 0 : n.type) || ""
                        },
                        profile_picture_url: ((r = e.profile_picture_info) == null ? void 0 : r.url) || ""
                    }
                }),
                r = n.sort(function(e, t) {
                    return e.account_type === "instagram" && t.account_type === "facebook" ? -1 : e.account_type === "facebook" && t.account_type === "instagram" ? 1 : 0
                });
            return {
                accounts: r,
                accountsCount: r.length,
                hasLinkedAccounts: r.length > 0
            }
        }, [t == null || (e = t.fx_accounts_management) == null ? void 0 : e.accounts])
    }
    var S = {
        badgeContainer: {
            backgroundColor: "x2bj2ny",
            borderTopColor: "x1aoij9j",
            borderInlineEndColor: "x5eh17s",
            borderBottomColor: "x2e7n7m",
            borderInlineStartColor: "xk1cdbz",
            borderStartStartRadius: "x1c9tyrk",
            borderStartEndRadius: "xeusxvb",
            borderEndEndRadius: "x1pahc9y",
            borderEndStartRadius: "x1ertn4p",
            borderTopStyle: "x13fuv20",
            borderInlineEndStyle: "x18b5jzi",
            borderBottomStyle: "x1q0q8m5",
            borderInlineStartStyle: "x1t7ytsu",
            borderTopWidth: "xamhcws",
            borderInlineEndWidth: "x1alpsbp",
            borderBottomWidth: "xlxy82",
            borderInlineStartWidth: "xyumdvf",
            bottom: "x1c7jfne",
            insetInlineEnd: "xz03a8w",
            left: null,
            right: null,
            paddingTop: "x1nn3v0j",
            paddingInlineEnd: "x14vy60q",
            paddingBottom: "x1120s5i",
            paddingInlineStart: "xyiysdx",
            position: "x10l6tqk",
            $$css: !0
        },
        facePileContainer: {
            alignItems: "x6s0dn4",
            display: "x78zum5",
            justifyContent: "xl56j7k",
            paddingInlineStart: "x106a9eq",
            paddingInlineEnd: "x1xnnf8n",
            paddingLeft: null,
            paddingRight: null,
            $$css: !0
        },
        overlappingPhoto: {
            marginInlineStart: "x162z183",
            $$css: !0
        },
        photosContainer: {
            alignItems: "x6s0dn4",
            display: "x78zum5",
            flexDirection: "x1q0g3np",
            justifyContent: "xl56j7k",
            $$css: !0
        },
        photoWrapper: {
            position: "x1n2onr6",
            $$css: !0
        },
        profileContainer: {
            alignItems: "x6s0dn4",
            display: "x78zum5",
            justifyContent: "xl56j7k",
            position: "x1n2onr6",
            $$css: !0
        },
        profilePhoto: {
            backgroundColor: "x2bj2ny",
            borderTopColor: "x1aoij9j",
            borderInlineEndColor: "x5eh17s",
            borderBottomColor: "x2e7n7m",
            borderInlineStartColor: "xk1cdbz",
            borderStartStartRadius: "x1c9tyrk",
            borderStartEndRadius: "xeusxvb",
            borderEndEndRadius: "x1pahc9y",
            borderEndStartRadius: "x1ertn4p",
            borderTopStyle: "x13fuv20",
            borderInlineEndStyle: "x18b5jzi",
            borderBottomStyle: "x1q0q8m5",
            borderInlineStartStyle: "x1t7ytsu",
            borderTopWidth: "xmn4e3e",
            borderInlineEndWidth: "x1if355w",
            borderBottomWidth: "x2x41l1",
            borderInlineStartWidth: "xct1zlm",
            $$css: !0
        },
        zIndex1: {
            zIndex: "x1vjfegm",
            $$css: !0
        },
        zIndex2: {
            zIndex: "xhtitgo",
            $$css: !0
        }
    };

    function R(e) {
        var t = e.accountType,
            n = e.profileImageUrl,
            o = e.showBadge,
            a = o === void 0 ? !0 : o,
            i = e.size,
            l = i === void 0 ? 75 : i,
            s = _(function() {
                if (!a) return null;
                var e = t === "facebook" ? "/images/facebook_logo/fb_icon_32x32.png" : "/images/instagram-business/instagram-favicon-2016.png";
                return m.jsx(r("BaseView.react"), {
                    xstyle: S.badgeContainer,
                    children: m.jsx(r("CometImage.react"), {
                        alt: t + " app badge",
                        height: 14.5,
                        src: e,
                        width: 14.5
                    })
                })
            }, [t, a]);
        return m.jsxs(r("BaseView.react"), {
            xstyle: S.profileContainer,
            children: [m.jsx(r("CometImage.react"), {
                alt: t + " profile photo",
                cornerRadius: "large",
                onError: function() {},
                src: n,
                xstyle: [S.profilePhoto, {
                    height: l,
                    width: l
                }]
            }), s]
        })
    }
    R.displayName = R.name + " [from " + i.id + "]";

    function L(e) {
        var t = e.accounts,
            n = e.maxPhotos,
            o = e.photoSize,
            a = o === void 0 ? 60 : o,
            i = _(function() {
                if (!t || t.length === 0) return [];
                var e = n != null ? [].concat(t).slice(0, n) : [].concat(t);
                return e.sort(function(e, t) {
                    return e.accountType === "instagram" && t.accountType === "facebook" ? -1 : e.accountType === "facebook" && t.accountType === "instagram" ? 1 : 0
                })
            }, [t, n]);
        return i.length === 0 ? null : m.jsx(r("BaseView.react"), {
            xstyle: S.facePileContainer,
            children: m.jsx(r("BaseView.react"), {
                xstyle: S.photosContainer,
                children: i.map(function(e, t) {
                    var n = t > 0,
                        o = t === 0 ? S.zIndex2 : S.zIndex1;
                    return m.jsx(r("BaseView.react"), {
                        xstyle: [S.photoWrapper, n && S.overlappingPhoto, o],
                        children: m.jsx(R, {
                            accountType: e.accountType,
                            profileImageUrl: e.profileImageUrl,
                            showBadge: !0,
                            size: a
                        })
                    }, e.accountType + "-" + t)
                })
            })
        })
    }
    L.displayName = L.name + " [from " + i.id + "]";

    function E(e) {
        var t, n, a = e.audienceBasedAdvertisingLink,
            i = e.loggingParams,
            l = e.onClose;
        return m.jsxs(r("XMDSDialogContainer.react"), {
            disableClosingWithMask: !1,
            fitToSize: !0,
            onClose: l,
            size: "small",
            children: [m.jsxs(r("BaseRow.react"), {
                xstyle: h.navbar,
                children: [m.jsx(r("BaseRow.react"), {
                    expanding: !0
                }), m.jsx(r("CometPressable.react"), {
                    "aria-label": s._( /*BTDS*/ "Close"),
                    onPress: l,
                    children: m.jsx(r("XMDSIcon.react"), {
                        color: "primary",
                        icon: r("MetaBrandXOutline24.svg.react"),
                        size: 24
                    })
                })]
            }), m.jsxs(t = r("BaseView.react"), {
                xstyle: [h.root, h.header],
                children: [m.jsx(n = r("XMDSText.react"), {
                    color: "primaryText",
                    isPrimaryHeading: !0,
                    textAlign: "start",
                    textStyle: "headline2",
                    children: s._( /*BTDS*/ "Other information that affects your ads")
                }), m.jsxs(t, {
                    xstyle: [h.root, h.audienceDialogSection],
                    children: [m.jsx(t, {
                        xstyle: h.sectionParagraph,
                        children: m.jsx(n, {
                            color: "primaryText",
                            textAlign: "start",
                            textStyle: "body",
                            children: s._( /*BTDS*/ "This isn't the only kind of information from ad partners that can be used to show you ads.")
                        })
                    }), m.jsx(t, {
                        xstyle: h.sectionParagraph,
                        children: m.jsx(n, {
                            color: "primaryText",
                            textAlign: "start",
                            textStyle: "body",
                            children: s._( /*BTDS*/ "For example, you may have signed up to receive emails from a business that partners with us. That business may then send us a list of customers who signed up, which can be used to show you ads.")
                        })
                    }), m.jsx(t, {
                        xstyle: h.sectionParagraph,
                        children: m.jsx(n, {
                            color: "primaryText",
                            textAlign: "start",
                            textStyle: "body",
                            children: s._( /*BTDS*/ "Make sure to also review your {=m1} to make the right decisions about how your information is used.", [s._implicitParam("=m1", m.jsx(r("XMDSInlinePressableText.react"), {
                                linkProps: {
                                    target: "_blank",
                                    url: a
                                },
                                onPress: function() {
                                    o("ConsentInteractionsLogger").logLinkOpen(i, a)
                                },
                                children: s._( /*BTDS*/ "audience-based advertising setting")
                            }))])
                        })
                    })]
                })]
            })]
        })
    }
    E.displayName = E.name + " [from " + i.id + "]";

    function k() {
        var e, t, a = g(!1),
            l = a[0],
            u = a[1],
            c = o("Actor").useActor(),
            d = c[0],
            y = o("CometRelay").useLazyLoadQuery(C, {}),
            S = _(function() {
                if ((y == null ? void 0 : y.gpc_signal_reconciliation_logging_product_data) != null) try {
                    return JSON.parse(y.gpc_signal_reconciliation_logging_product_data)
                } catch (e) {
                    return {}
                }
                return {}
            }, [y == null ? void 0 : y.gpc_signal_reconciliation_logging_product_data]),
            R = _(function() {
                return {
                    config_enum: "gpc_signal_reconciliation_choice_prompt",
                    flow_category: "gpc_signal_reconciliation",
                    flow_name: "gpc_signal_reconciliation",
                    owner: "gpc_signal_reconciliation",
                    product_data: S,
                    user_id: d
                }
            }, [S, d]);
        p(function() {
            var e = window.setTimeout(function() {
                var e;
                (e = document.activeElement) == null || e.blur()
            }, 0);
            return function() {
                return window.clearTimeout(e)
            }
        }, []);
        var k = o("ConsentTemplateSurfaceContext").useConsentTemplateSurface(),
            I = "",
            T = "",
            D = "";
        switch (k) {
            case "facebook_comet":
            case "facebook_weblite":
                I = "https://www.facebook.com/privacy/policy/?section_id=19-WhyAndHowWe", T = "https://www.facebook.com/help/652751476243277", D = "https://accountscenter.facebook.com/ad_preferences/ad_settings/audience_based_advertising/";
                break;
            default:
                I = "https://privacycenter.instagram.com/policy/?section_id=19-WhyAndHowWe", T = "https://help.instagram.com/544284327840525", D = "https://accountscenter.instagram.com/ad_preferences/ad_settings/audience_based_advertising/"
        }
        var x = (e = (t = r("FXAccountsCenterAdPreferencesPageRouteBuilder").buildUri({}).getQualifiedUri()) == null || (t = t.setSubDomain("accountscenter")) == null ? void 0 : t.toString()) != null ? e : "#",
            $ = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            P = $.onApproved,
            N = $.onDenied,
            M = $.onDismissed,
            w = o("CometRelay").useMutation(b),
            A = w[0],
            F = v(),
            O = F.accounts,
            B = F.hasLinkedAccounts,
            W = _(function() {
                return O.map(function(e) {
                    return {
                        accountType: e.account_type,
                        profileImageUrl: e.profile_picture_url
                    }
                })
            }, [O]),
            q = f(!1);
        return p(function() {
            q.current || (q.current = !0, o("ConsentInteractionsLogger").logImpression(R))
        }, []), m.jsxs(m.Fragment, {
            children: [m.jsx(r("CometPlaceholder.react"), {
                fallback: m.jsx(r("XMDSDialogLoadingState.react"), {
                    withCloseButton: !1
                }),
                name: i.id,
                children: m.jsxs(r("XMDSDialogContainer.react"), {
                    disableClosingWithMask: !0,
                    size: "medium",
                    children: [m.jsxs(r("BaseRow.react"), {
                        xstyle: h.navbar,
                        children: [m.jsx(r("MetaLockupPrimary.react"), {
                            size: 12
                        }), m.jsx(r("BaseRow.react"), {
                            expanding: !0
                        }), m.jsx(r("CometPressable.react"), {
                            "aria-label": s._( /*BTDS*/ "Close"),
                            onPress: function() {
                                o("ConsentInteractionsLogger").logDismissFlow(R), o("ConsentInteractionsLogger").logDismiss(R), M(), A({
                                    onCompleted: function() {},
                                    onError: function() {},
                                    variables: {}
                                })
                            },
                            children: m.jsx(r("XMDSIcon.react"), {
                                color: "primary",
                                icon: r("MetaBrandXOutline24.svg.react"),
                                size: 24
                            })
                        })]
                    }), m.jsx(r("BaseView.react"), {
                        xstyle: [h.root, h.header],
                        children: m.jsx(r("XMDSText.react"), {
                            color: "primaryText",
                            isPrimaryHeading: !0,
                            textAlign: "start",
                            textStyle: "headline1",
                            children: s._( /*BTDS*/ "Do you want us to show you ads that are more relevant by using your activity information from ad partners?")
                        })
                    }), m.jsx(r("BaseView.react"), {
                        xstyle: h.facePileSection,
                        children: m.jsx(L, {
                            accounts: W,
                            maxPhotos: 4
                        })
                    }), m.jsxs(r("CometColumnItem.react"), {
                        expanding: !0,
                        children: [m.jsxs(r("BaseView.react"), {
                            xstyle: [h.root, h.section],
                            children: [m.jsx(r("BaseView.react"), {
                                xstyle: h.sectionParagraph,
                                children: m.jsx(r("XMDSText.react"), {
                                    color: "primaryText",
                                    textAlign: "start",
                                    textStyle: "body",
                                    children: s._( /*BTDS*/ "A universal opt-out control has changed an ad setting that allows Meta to use your activity information from {=m1} to show you ads. You can choose to turn this ad setting back on for all accounts in this Accounts Center.", [s._implicitParam("=m1", m.jsx(r("XMDSInlinePressableText.react"), {
                                        linkProps: {
                                            target: "_blank",
                                            url: T
                                        },
                                        children: s._( /*BTDS*/ "ad partners")
                                    }))])
                                })
                            }), m.jsxs(r("BaseView.react"), {
                                xstyle: h.sectionIconTextList,
                                children: [m.jsxs(r("BaseRow.react"), {
                                    align: "start",
                                    role: "listitem",
                                    xstyle: h.sectionIconTextListItem,
                                    children: [m.jsx(r("BaseRowItem.react"), {
                                        xstyle: h.sectionIconTextListItemIcon,
                                        children: m.jsx(r("XMDSIcon.react"), {
                                            icon: r("MetaBrandGearOutline24.svg.react"),
                                            size: 24
                                        })
                                    }), m.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: h.sectionIconTextListItemContent,
                                        children: m.jsx(r("BaseRow.react"), {
                                            children: m.jsx(r("XMDSText.react"), {
                                                color: "primaryText",
                                                textAlign: "start",
                                                textStyle: "body",
                                                children: s._( /*BTDS*/ "This choice will continue to apply even if you change any universal opt-out controls. You can change this choice in {=m1} at any time", [s._implicitParam("=m1", m.jsx(r("XMDSInlinePressableText.react"), {
                                                    linkProps: {
                                                        target: "_blank",
                                                        url: x
                                                    },
                                                    children: s._( /*BTDS*/ "Ad preferences")
                                                }))])
                                            })
                                        })
                                    })]
                                }), m.jsxs(r("BaseRow.react"), {
                                    align: "start",
                                    role: "listitem",
                                    xstyle: h.sectionIconTextListItem,
                                    children: [m.jsx(r("BaseRowItem.react"), {
                                        xstyle: h.sectionIconTextListItemIcon,
                                        children: m.jsx(r("XMDSIcon.react"), {
                                            icon: r("MetaBrandPadlockClosedOutline24.svg.react"),
                                            size: 24
                                        })
                                    }), m.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: h.sectionIconTextListItemContent,
                                        children: m.jsx(r("BaseRow.react"), {
                                            children: m.jsx(r("XMDSText.react"), {
                                                color: "primaryText",
                                                textAlign: "start",
                                                textStyle: "body",
                                                children: s._( /*BTDS*/ "We always use strict security standards to keep your information safe")
                                            })
                                        })
                                    })]
                                }), m.jsxs(r("BaseRow.react"), {
                                    align: "start",
                                    role: "listitem",
                                    xstyle: h.sectionIconTextListItem,
                                    children: [m.jsx(r("BaseRowItem.react"), {
                                        xstyle: h.sectionIconTextListItemIcon,
                                        children: m.jsx(r("XMDSIcon.react"), {
                                            icon: r("MetaBrandSquareLinesStamperOutline24.svg.react"),
                                            size: 24
                                        })
                                    }), m.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: h.sectionIconTextListItemContent,
                                        children: m.jsx(r("BaseRow.react"), {
                                            children: m.jsx(r("XMDSText.react"), {
                                                color: "primaryText",
                                                textAlign: "start",
                                                textStyle: "body",
                                                children: s._( /*BTDS*/ "Some information may be anonymized and used to improve our products as described in our {=m1}, regardless of your choice", [s._implicitParam("=m1", m.jsx(r("XMDSInlinePressableText.react"), {
                                                    linkProps: {
                                                        target: "_blank",
                                                        url: I
                                                    },
                                                    children: s._( /*BTDS*/ "Privacy Policy")
                                                }))])
                                            })
                                        })
                                    })]
                                }), m.jsxs(r("BaseRow.react"), {
                                    align: "start",
                                    role: "listitem",
                                    xstyle: h.sectionIconTextListItem,
                                    children: [m.jsx(r("BaseRowItem.react"), {
                                        xstyle: h.sectionIconTextListItemIcon,
                                        children: m.jsx(r("XMDSIcon.react"), {
                                            icon: r("MetaBrandLinesRectangleCheckmarkOutline24.svg.react"),
                                            size: 24
                                        })
                                    }), m.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: h.sectionIconTextListItemContent,
                                        children: m.jsx(r("BaseRow.react"), {
                                            children: m.jsx(r("XMDSText.react"), {
                                                color: "primaryText",
                                                textAlign: "start",
                                                textStyle: "body",
                                                children: s._( /*BTDS*/ "This isn't the only kind of information from ad partners that can affect your ads. See details about {=m1}", [s._implicitParam("=m1", m.jsx(r("XMDSInlinePressableText.react"), {
                                                    onPress: function() {
                                                        u(!0)
                                                    },
                                                    children: s._( /*BTDS*/ "audience-based advertising")
                                                }))])
                                            })
                                        })
                                    })]
                                }), m.jsxs(r("BaseRow.react"), {
                                    align: "start",
                                    role: "listitem",
                                    xstyle: h.sectionIconTextListItem,
                                    children: [m.jsx(r("BaseRowItem.react"), {
                                        xstyle: h.sectionIconTextListItemIcon,
                                        children: m.jsx(r("XMDSIcon.react"), {
                                            icon: r("MetaBrandExclamationCircleOutline24.svg.react"),
                                            size: 24
                                        })
                                    }), m.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: h.sectionIconTextListItemContent,
                                        children: m.jsx(r("BaseRow.react"), {
                                            children: m.jsx(r("XMDSText.react"), {
                                                color: "primaryText",
                                                textAlign: "start",
                                                textStyle: "body",
                                                children: s._( /*BTDS*/ "Learn more about {=m1}", [s._implicitParam("=m1", m.jsx(r("XMDSInlinePressableText.react"), {
                                                    linkProps: {
                                                        target: "_blank",
                                                        url: T
                                                    },
                                                    children: s._( /*BTDS*/ "ad partners")
                                                }))])
                                            })
                                        })
                                    })]
                                })]
                            })]
                        }), m.jsx(r("BaseRow.react"), {
                            expanding: !0
                        }), m.jsx(r("CometColumnItem.react"), {
                            xstyle: [h.root, h.footer],
                            children: m.jsx(r("BaseView.react"), {
                                xstyle: h.footerButtons,
                                children: m.jsx(r("BaseRow.react"), {
                                    expanding: !0,
                                    children: m.jsxs(r("BaseView.react"), {
                                        xstyle: h.footerButtonsContainer,
                                        children: [m.jsx(r("BaseRowItem.react"), {
                                            expanding: !0,
                                            xstyle: h.primaryButton,
                                            children: m.jsx(r("XMDSButton.react"), {
                                                disabled: !1,
                                                label: s._( /*BTDS*/ "Use this information"),
                                                onPress: function() {
                                                    o("ConsentInteractionsLogger").logAcceptFlow(R), o("ConsentInteractionsLogger").logAccept(R), o("cdsPushToast").pushToast({
                                                        message: s._( /*BTDS*/ "All set. Your activity information will be used to show you ads."),
                                                        withoutCloseButton: !0
                                                    }, void 0, "LONG"), window.setTimeout(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                                                        yield P()
                                                    }), 200)
                                                },
                                                size: "large",
                                                type: "primary"
                                            })
                                        }), m.jsx(r("BaseRowItem.react"), {
                                            expanding: !0,
                                            xstyle: h.secondaryButton,
                                            children: m.jsx(r("XMDSButton.react"), {
                                                disabled: !1,
                                                label: s._( /*BTDS*/ "Don't use this information"),
                                                onPress: function() {
                                                    o("ConsentInteractionsLogger").logDenyFlow(R), o("ConsentInteractionsLogger").logDeny(R), N()
                                                },
                                                size: "large",
                                                type: "secondary"
                                            })
                                        })]
                                    })
                                })
                            })
                        })]
                    })]
                })
            }), l && m.jsxs(m.Fragment, {
                children: [m.jsx(r("BaseView.react"), {
                    xstyle: h.overlayBackdrop
                }), m.jsx(r("BaseView.react"), {
                    xstyle: h.overlayContainer,
                    children: m.jsx(E, {
                        audienceBasedAdvertisingLink: D,
                        loggingParams: R,
                        onClose: function() {
                            u(!1)
                        }
                    })
                })]
            })]
        })
    }
    k.displayName = k.name + " [from " + i.id + "]", l.default = k
}), 226)