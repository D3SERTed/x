__d("UOOMInstagramIntroScreen.react", ["fbt", "Actor", "BaseRow.react", "BaseRowItem.react", "BaseView.react", "CometColumn.react", "CometColumnItem.react", "CometImage.react", "CometPlaceholder.react", "CometRelay", "ConsentInteractionsLogger", "ConsentTemplateActionCallbacksContext", "IGDSBox.react", "IGDSButton.react", "IGDSDialogContainer.react", "IGDSDialogLoadingState.react", "IGDSIconButton.react", "IGDSText.react", "IGDSXPanoOutlineIcon.react", "PolarisBaseThemeDisplayModeWrapper.react", "PolarisIGTheme.react", "UOOMConsentTemplateConfig", "UOOMInstagramIntroScreenOnFlowEndMutation.graphql", "UOOMInstagramIntroScreenOnFlowStartMutation.graphql", "UOOMInstagramIntroScreenProductDataQuery.graphql", "emptyFunction", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m = d || (d = o("react")),
        p = d,
        _ = p.useEffect,
        f = p.useMemo,
        g = p.useRef,
        h = {
            desktop: {
                footer: 64,
                header: 64,
                navbar: 16,
                section: 64
            },
            mobile: 32
        },
        y = {
            footer: {
                paddingBottom: "x84yb8i xqhem2w",
                paddingInlineStart: "x7vhb2i x1t4wfpm",
                paddingLeft: null,
                paddingRight: null,
                paddingInlineEnd: "xli2wwf xnfz16y",
                paddingTop: "x1ow4hk9 x1y8xl2v",
                $$css: !0
            },
            footerButtons: {
                flexWrap: "x8hhl5t",
                justifyContent: "x1qughib",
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
                marginTop: "xabbe9j",
                paddingInlineStart: "x7vhb2i x1t4wfpm",
                paddingLeft: null,
                paddingRight: null,
                paddingInlineEnd: "xli2wwf xnfz16y",
                paddingTop: "x1p5oq8j x1y0ix2f",
                $$css: !0
            },
            headerHero: {
                alignItems: "x6s0dn4",
                $$css: !0
            },
            headerTitle: {
                paddingTop: "x1cnzs8 x1gplw2q",
                $$css: !0
            },
            navbar: {
                alignItems: "x6s0dn4",
                justifyContent: "x1nhvcw1",
                minHeight: "x1qafhyn x1ujafp0",
                paddingInlineStart: "xf7dkkf x1t4wfpm",
                paddingLeft: null,
                paddingRight: null,
                paddingInlineEnd: "xv54qhq xnfz16y",
                paddingTop: "x1mvjyk6",
                $$css: !0
            },
            primaryButton: {
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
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
                paddingBottom: "x1gan7if x12360ty",
                paddingInlineStart: "x7vhb2i x1t4wfpm",
                paddingLeft: null,
                paddingRight: null,
                paddingInlineEnd: "xli2wwf xnfz16y",
                $$css: !0
            },
            sectionParagraph: {
                paddingTop: "xyamay9 x1dj7lud",
                $$css: !0
            }
        },
        C = e !== void 0 ? e : e = n("UOOMInstagramIntroScreenProductDataQuery.graphql"),
        b = u !== void 0 ? u : u = n("UOOMInstagramIntroScreenOnFlowStartMutation.graphql"),
        v = c !== void 0 ? c : c = n("UOOMInstagramIntroScreenOnFlowEndMutation.graphql");

    function S(e) {
        var t = e.onDismiss,
            n = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            a = n.onBacked,
            l = n.onContinued,
            u = t != null ? t : a,
            c = r("useCurrentDisplayMode")(),
            d = c === "dark",
            p = o("Actor").useActor(),
            h = p[0],
            S = o("CometRelay").useLazyLoadQuery(C, {}),
            R = o("CometRelay").useMutation(b),
            L = R[0],
            E = o("CometRelay").useMutation(v),
            k = E[0],
            I = f(function() {
                if ((S == null ? void 0 : S.gpc_signal_reconciliation_logging_product_data) != null) try {
                    return JSON.parse(S.gpc_signal_reconciliation_logging_product_data)
                } catch (e) {
                    return {}
                }
                return {}
            }, [S == null ? void 0 : S.gpc_signal_reconciliation_logging_product_data]),
            T = f(function() {
                return {
                    config_enum: "gpc_signal_reconciliation_intro_prompt",
                    flow_category: "gpc_signal_reconciliation",
                    flow_name: "gpc_signal_reconciliation",
                    owner: "gpc_signal_reconciliation",
                    product_data: I,
                    user_id: h
                }
            }, [I, h]);
        _(function() {
            var e = window.setTimeout(function() {
                var e;
                (e = document.activeElement) == null || e.blur()
            }, 0);
            return function() {
                return window.clearTimeout(e)
            }
        }, []);
        var D = g(!1);
        return _(function() {
            D.current || (D.current = !0, o("ConsentInteractionsLogger").logFlowStart(T), o("ConsentInteractionsLogger").logImpression(T), L({
                onCompleted: function() {},
                onError: function() {},
                variables: {}
            }))
        }, []), m.jsx(o("PolarisIGTheme.react").IGThemeProvider, {
            children: m.jsx(r("PolarisBaseThemeDisplayModeWrapper.react"), {
                children: m.jsx(r("CometPlaceholder.react"), {
                    fallback: m.jsx(r("IGDSDialogLoadingState.react"), {
                        onClose: r("emptyFunction")
                    }),
                    name: i.id,
                    children: m.jsxs(r("IGDSDialogContainer.react"), {
                        disableClosingWithMask: !0,
                        onClose: u,
                        size: "large",
                        children: [m.jsx(r("BaseRow.react"), {
                            xstyle: y.navbar,
                            children: m.jsx(r("IGDSIconButton.react"), {
                                onClick: function() {
                                    o("ConsentInteractionsLogger").logDismissFlow(T), o("ConsentInteractionsLogger").logDismiss(T), k({
                                        onCompleted: function() {},
                                        onError: function() {},
                                        variables: {}
                                    }), u()
                                },
                                padding: 0,
                                children: m.jsx(r("IGDSBox.react"), {
                                    alignItems: "center",
                                    height: 20,
                                    justifyContent: "center",
                                    position: "relative",
                                    width: 20,
                                    children: m.jsx(r("IGDSXPanoOutlineIcon.react"), {
                                        alt: s._( /*BTDS*/ "Close"),
                                        size: 20
                                    })
                                })
                            })
                        }), m.jsxs(r("BaseView.react"), {
                            xstyle: [y.root, y.header],
                            children: [m.jsx(r("CometColumn.react"), {
                                align: "stretch",
                                xstyle: y.headerHero,
                                children: m.jsxs(r("CometColumnItem.react"), {
                                    children: [m.jsx("div", {
                                        className: "x1lliihq x142wc1w",
                                        children: m.jsx(r("CometImage.react"), {
                                            alt: "",
                                            height: 96,
                                            src: d ? "/images/assets_DO_NOT_HARDCODE/oba_winback/OBAwinback-DM-IG_dark-4x.png" : "/images/assets_DO_NOT_HARDCODE/oba_winback/OBAwinback-LM-IG_light-4x.png",
                                            width: 96
                                        })
                                    }), m.jsx("div", {
                                        className: "x1s85apg x1x77nfp",
                                        children: m.jsx(r("CometImage.react"), {
                                            alt: "",
                                            height: 64,
                                            src: d ? "/images/assets_DO_NOT_HARDCODE/oba_winback/OBAwinback-DM-IG_dark-4x.png" : "/images/assets_DO_NOT_HARDCODE/oba_winback/OBAwinback-LM-IG_light-4x.png",
                                            width: 64
                                        })
                                    })]
                                })
                            }), m.jsxs(r("BaseView.react"), {
                                xstyle: y.headerTitle,
                                children: [m.jsx("div", {
                                    className: "x1lliihq x142wc1w",
                                    children: m.jsx(r("IGDSText.react"), {
                                        color: "primaryText",
                                        size: "headline2",
                                        textAlign: "start",
                                        weight: "bold",
                                        children: s._( /*BTDS*/ "Review your Ad preferences")
                                    })
                                }), m.jsx("div", {
                                    className: "x1s85apg x1x77nfp",
                                    children: m.jsx(r("IGDSText.react"), {
                                        color: "primaryText",
                                        size: "headline3",
                                        textAlign: "start",
                                        weight: "bold",
                                        children: s._( /*BTDS*/ "Review your Ad preferences")
                                    })
                                })]
                            })]
                        }), m.jsx(r("BaseView.react"), {
                            xstyle: [y.root, y.section],
                            children: m.jsx(r("BaseView.react"), {
                                xstyle: y.sectionParagraph,
                                children: m.jsx("div", {
                                    className: "x1yc453h x10jh483",
                                    children: m.jsx(r("IGDSText.react"), {
                                        color: "primaryText",
                                        size: "body",
                                        textAlign: "start",
                                        weight: "normal",
                                        children: s._( /*BTDS*/ "A universal opt-out control has changed one of your ad settings. You can review and update this ad setting now.")
                                    })
                                })
                            })
                        }), m.jsx(r("BaseRow.react"), {
                            expanding: !0
                        }), m.jsx(r("BaseView.react"), {
                            xstyle: [y.root, y.footer],
                            children: m.jsx(r("BaseView.react"), {
                                xstyle: y.footerButtons,
                                children: m.jsx(r("BaseRow.react"), {
                                    expanding: !0,
                                    children: m.jsx(r("BaseView.react"), {
                                        xstyle: y.footerButtonsContainer,
                                        children: m.jsx(r("BaseRowItem.react"), {
                                            expanding: !0,
                                            xstyle: y.primaryButton,
                                            children: m.jsx(r("IGDSButton.react"), {
                                                display: "block",
                                                label: s._( /*BTDS*/ "Review now"),
                                                onClick: function() {
                                                    o("ConsentInteractionsLogger").logAccept(T), l(o("UOOMConsentTemplateConfig").ConsentTemplatePrompts.UOOM_CONSENT_PROMPT)
                                                },
                                                size: "large",
                                                variant: "primary"
                                            })
                                        })
                                    })
                                })
                            })
                        })]
                    })
                })
            })
        })
    }
    S.displayName = S.name + " [from " + i.id + "]", l.default = S
}), 226)