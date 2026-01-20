__d("UOOMFacebookIntroScreen.react", ["fbt", "ix", "Actor", "BaseRow.react", "BaseRowItem.react", "BaseView.react", "CometBackgroundImage.react", "CometColumn.react", "CometColumnItem.react", "CometPlaceholder.react", "CometPressable.react", "CometRelay", "CometVariablesTheme.react", "ConsentInteractionsLogger", "ConsentTemplateActionCallbacksContext", "CrossFilled24.svg.react", "FDSButton.react", "FDSCircleButton.react", "FDSDialogContainer.react", "FDSDialogLoadingState.react", "FDSIcon.react", "FDSText.react", "UOOMConsentTemplateConfig", "UOOMFacebookIntroScreenOnFlowEndMutation.graphql", "UOOMFacebookIntroScreenOnFlowStartMutation.graphql", "UOOMFacebookIntroScreenProductDataQuery.graphql", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c, d, m, p = m || (m = o("react")),
        _ = m,
        f = _.useEffect,
        g = _.useMemo,
        h = _.useRef,
        y = {
            bodyDesktop: {
                display: "x1lliihq x142wc1w",
                $$css: !0
            },
            bodyMobile: {
                display: "x1s85apg x1x77nfp",
                $$css: !0
            },
            closeButtonWrapper: {
                display: "x78zum5",
                $$css: !0
            },
            desktopCloseButton: {
                display: "x78zum5 x142wc1w",
                $$css: !0
            },
            dialogOverride: {
                "--dialog-corner-radius": "xq27zc8",
                alignItems: "x6s0dn4",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                minHeight: "xg6iff7",
                "@media (max-width: 679px)_paddingInlineStart": "x1rpp92y",
                "@media (max-width: 679px)_paddingInlineEnd": "xwjh8uw",
                "@media (max-width: 679px)_paddingLeft": null,
                "@media (max-width: 679px)_paddingRight": null,
                $$css: !0
            },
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
                paddingTop: "xz9dl7a",
                "@media (max-width: 679px)_paddingTop": "x1y0ix2f",
                $$css: !0
            },
            headerTitle: {
                paddingTop: "x1p5oq8j",
                textAlign: "x2b8uid",
                "@media (max-width: 679px)_paddingTop": "x1k902ro",
                "@media (max-width: 679px)_textAlign": "x1j8oh5e",
                $$css: !0
            },
            imageThumbnail: {
                alignSelf: "xamitd3",
                height: "xpyat2d",
                maxHeight: "x569fbc",
                maxWidth: "xazcve0",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                width: "x1exxlbk",
                "@media (max-width: 679px)_marginTop": "xxtkh0h",
                $$css: !0
            },
            mobileCloseButton: {
                display: "x1s85apg xxx7516",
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
                textAlign: "x2b8uid",
                "@media (max-width: 679px)_paddingTop": "x1e8b02o",
                "@media (max-width: 679px)_textAlign": "x1j8oh5e",
                $$css: !0
            }
        },
        C = e !== void 0 ? e : e = n("UOOMFacebookIntroScreenProductDataQuery.graphql"),
        b = c !== void 0 ? c : c = n("UOOMFacebookIntroScreenOnFlowStartMutation.graphql"),
        v = d !== void 0 ? d : d = n("UOOMFacebookIntroScreenOnFlowEndMutation.graphql");

    function S(e) {
        var t = e.onDismiss,
            n = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            a = n.onBacked,
            l = n.onContinued,
            c = t != null ? t : a,
            d = "headlineEmphasized2",
            m = r("useCurrentDisplayMode")(),
            _ = m === "dark",
            S = o("Actor").useActor(),
            R = S[0],
            L = o("CometRelay").useLazyLoadQuery(C, {}),
            E = o("CometRelay").useMutation(b),
            k = E[0],
            I = o("CometRelay").useMutation(v),
            T = I[0],
            D = g(function() {
                if ((L == null ? void 0 : L.gpc_signal_reconciliation_logging_product_data) != null) try {
                    return JSON.parse(L.gpc_signal_reconciliation_logging_product_data)
                } catch (e) {
                    return {}
                }
                return {}
            }, [L == null ? void 0 : L.gpc_signal_reconciliation_logging_product_data]),
            x = g(function() {
                return {
                    config_enum: "gpc_signal_reconciliation_intro_prompt",
                    flow_category: "gpc_signal_reconciliation",
                    flow_name: "gpc_signal_reconciliation",
                    owner: "gpc_signal_reconciliation",
                    product_data: D,
                    user_id: R
                }
            }, [D, R]);
        f(function() {
            var e = window.setTimeout(function() {
                var e;
                (e = document.activeElement) == null || e.blur()
            }, 0);
            return function() {
                return window.clearTimeout(e)
            }
        }, []);
        var $ = h(!1);
        return f(function() {
            $.current || ($.current = !0, o("ConsentInteractionsLogger").logFlowStart(x), o("ConsentInteractionsLogger").logImpression(x), k({
                onCompleted: function() {},
                onError: function() {},
                variables: {}
            }))
        }, []), p.jsx(r("CometVariablesTheme.react"), {
            children: p.jsx(r("CometPlaceholder.react"), {
                fallback: p.jsx(r("FDSDialogLoadingState.react"), {
                    withCloseButton: !1
                }),
                name: i.id,
                children: p.jsxs(r("FDSDialogContainer.react"), {
                    anchorXStyle: y.dialogOverride,
                    disableClosingWithMask: !0,
                    size: "medium",
                    children: [p.jsxs(r("BaseRow.react"), {
                        xstyle: y.navbar,
                        children: [p.jsx(r("BaseRow.react"), {
                            expanding: !0
                        }), p.jsxs(r("BaseView.react"), {
                            xstyle: y.closeButtonWrapper,
                            children: [p.jsx(r("CometPressable.react"), {
                                "aria-label": s._( /*BTDS*/ "Close"),
                                onPress: function() {
                                    o("ConsentInteractionsLogger").logDismissFlow(x), o("ConsentInteractionsLogger").logDismiss(x), T({
                                        onCompleted: function() {},
                                        onError: function() {},
                                        variables: {}
                                    }), c()
                                },
                                xstyle: y.mobileCloseButton,
                                children: p.jsx(r("FDSIcon.react"), {
                                    icon: r("CrossFilled24.svg.react"),
                                    size: 24
                                })
                            }), p.jsx(r("BaseView.react"), {
                                xstyle: y.desktopCloseButton,
                                children: p.jsx(r("FDSCircleButton.react"), {
                                    "aria-label": s._( /*BTDS*/ "Close"),
                                    icon: r("CrossFilled24.svg.react"),
                                    iconRatio: "large",
                                    onPress: function() {
                                        o("ConsentInteractionsLogger").logDismissFlow(x), o("ConsentInteractionsLogger").logDismiss(x), T({
                                            onCompleted: function() {},
                                            onError: function() {},
                                            variables: {}
                                        }), c()
                                    },
                                    size: 32
                                })
                            })]
                        })]
                    }), p.jsxs(r("BaseView.react"), {
                        xstyle: [y.root, y.header],
                        children: [p.jsx(r("CometColumn.react"), {
                            align: "center",
                            children: p.jsx(r("CometColumnItem.react"), {
                                children: p.jsx(r("BaseView.react"), {
                                    xstyle: y.imageThumbnail,
                                    children: p.jsx(r("CometBackgroundImage.react"), {
                                        src: u(_ ? "870432" : "870434")
                                    })
                                })
                            })
                        }), p.jsx(r("BaseView.react"), {
                            xstyle: y.headerTitle,
                            children: p.jsx(r("FDSText.react"), {
                                color: "primary",
                                isPrimaryHeading: !0,
                                type: d,
                                children: s._( /*BTDS*/ "Review your Ad preferences")
                            })
                        })]
                    }), p.jsx(r("BaseView.react"), {
                        xstyle: [y.root, y.section],
                        children: p.jsxs(r("BaseView.react"), {
                            xstyle: y.sectionParagraph,
                            children: [p.jsx(r("BaseView.react"), {
                                xstyle: y.bodyDesktop,
                                children: p.jsx(r("FDSText.react"), {
                                    color: "secondary",
                                    type: "body1",
                                    children: s._( /*BTDS*/ "A universal opt-out control has changed one of your ad settings. You can review and update this ad setting now.")
                                })
                            }), p.jsx(r("BaseView.react"), {
                                xstyle: y.bodyMobile,
                                children: p.jsx(r("FDSText.react"), {
                                    color: "secondary",
                                    type: "body3",
                                    children: s._( /*BTDS*/ "A universal opt-out control has changed one of your ad settings. You can review and update this ad setting now.")
                                })
                            })]
                        })
                    }), p.jsx(r("BaseRow.react"), {
                        expanding: !0
                    }), p.jsx(r("BaseView.react"), {
                        xstyle: [y.root, y.footer],
                        children: p.jsx(r("BaseView.react"), {
                            xstyle: y.footerButtons,
                            children: p.jsx(r("BaseRow.react"), {
                                expanding: !0,
                                children: p.jsx(r("BaseView.react"), {
                                    xstyle: y.footerButtonsContainer,
                                    children: p.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: y.primaryButton,
                                        children: p.jsx(r("FDSButton.react"), {
                                            disabled: !1,
                                            label: s._( /*BTDS*/ "Review now"),
                                            onPress: function() {
                                                o("ConsentInteractionsLogger").logAccept(x), l(o("UOOMConsentTemplateConfig").ConsentTemplatePrompts.UOOM_CONSENT_PROMPT)
                                            },
                                            size: "medium",
                                            type: "primary"
                                        })
                                    })
                                })
                            })
                        })
                    })]
                })
            })
        })
    }
    S.displayName = S.name + " [from " + i.id + "]", l.default = S
}), 226)