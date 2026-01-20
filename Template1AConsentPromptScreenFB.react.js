__d("Template1AConsentPromptScreenFB.react", ["fbt", "BaseRowItem.react", "BaseScrollableArea.react", "BaseView.react", "CometColumn.react", "CometColumnItem.react", "CometPlaceholder.react", "CometVariablesTheme.react", "ConsentTemplateActionCallbacksContext", "FDSButton.react", "FDSDialogBackgroundImageHeader.react", "FDSDialogContainer.react", "FDSDialogLoadingState.react", "FDSList.react", "FDSListCell.react", "FDSText.react", "FDSTextPairing.react", "react"], (function(t, n, r, o, a, i, l, s) {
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
                paddingTop: "xyamay9",
                "@media (max-width: 679px)_bottom": "xefnots",
                "@media (max-width: 679px)_position": "xv7j57z",
                $$css: !0
            },
            footerButtons: {
                flexWrap: "x8hhl5t",
                justifyContent: "x1qughib",
                paddingBottom: "xsag5q8",
                paddingTop: "x1y1aw1k",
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
            footerDisclaimer: {
                $$css: !0
            },
            header: {
                paddingBottom: "xjkvuk6",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1cnzs8",
                $$css: !0
            },
            layout: {
                maxHeight: "x1yr2tfi",
                position: "x1n2onr6",
                "@media (max-width: 679px)_maxHeight": "x1jxyteu",
                $$css: !0
            },
            primaryButton: {
                paddingBottom: "xjkvuk6",
                paddingTop: "x1iorvi4",
                $$css: !0
            },
            secondaryButton: {
                paddingBottom: "xjkvuk6",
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
            sectionList: {
                paddingBottom: "xwib8y2",
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            sectionListSubHeadline: {
                paddingBottom: "xjkvuk6",
                paddingTop: "x1cnzs8",
                $$css: !0
            },
            sectionSubHeadline: {
                paddingBottom: "xjkvuk6",
                paddingTop: "x1cnzs8",
                $$css: !0
            }
        };

    function d() {
        var e, t, n = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            a = n.onApproved,
            l = n.onDenied,
            d = n.onDismissed;
        return u.jsx(r("CometVariablesTheme.react"), {
            children: u.jsx(r("CometPlaceholder.react"), {
                fallback: u.jsx(r("FDSDialogLoadingState.react"), {
                    withCloseButton: !1
                }),
                name: i.id,
                children: u.jsx(r("FDSDialogContainer.react"), {
                    anchorXStyle: c.dialog,
                    disableClosingWithMask: !0,
                    size: "small",
                    children: u.jsxs(r("CometColumn.react"), {
                        expanding: !0,
                        paddingTop: 0,
                        paddingVertical: 0,
                        xstyle: c.layout,
                        children: [u.jsxs(r("CometColumnItem.react"), {
                            expanding: !0,
                            children: [u.jsx(r("FDSDialogBackgroundImageHeader.react"), {
                                backgroundImageProps: {
                                    src: "/images/assets_DO_NOT_HARDCODE/foundation_privacy_sev_template_illustrations/Privacy-SEV-template-QP-mobile-4x.png"
                                },
                                onClose: d,
                                withBackButton: !1
                            }), u.jsxs(r("BaseScrollableArea.react"), {
                                expanding: !0,
                                hideScrollbar: !1,
                                horizontal: !1,
                                vertical: !0,
                                children: [u.jsx(e = r("BaseView.react"), {
                                    xstyle: c.header,
                                    children: u.jsx(r("FDSText.react"), {
                                        align: "start",
                                        color: "primary",
                                        isPrimaryHeading: !0,
                                        type: "headlineEmphasized2",
                                        children: s._( /*BTDS*/ "Allow [Processor] to use [Data types] for [Purposes]?")
                                    })
                                }), u.jsxs(e, {
                                    xstyle: c.section,
                                    children: [u.jsx(e, {
                                        xstyle: c.sectionSubHeadline,
                                        children: u.jsx(t = r("FDSTextPairing.react"), {
                                            body: s._( /*BTDS*/ "More information about the [Processor], [Data types], [Purposes], [Outcome] or [Management]."),
                                            bodyColor: "secondary",
                                            headline: s._( /*BTDS*/ "Description subheadline"),
                                            isSemanticHeading: !0,
                                            level: 3
                                        })
                                    }), u.jsx(e, {
                                        xstyle: c.sectionListSubHeadline,
                                        children: u.jsx(r("FDSText.react"), {
                                            align: "start",
                                            color: "primary",
                                            isSemanticHeading: !0,
                                            type: "headlineEmphasized3",
                                            children: s._( /*BTDS*/ "List subheadline")
                                        })
                                    }), u.jsx(e, {
                                        xstyle: c.sectionList,
                                        children: u.jsxs(r("FDSList.react"), {
                                            "aria-label": s._( /*BTDS*/ "List showing additional information about the consent"),
                                            children: [u.jsx(r("FDSListCell.react"), {
                                                content: u.jsx(t, {
                                                    headline: s._( /*BTDS*/ "More detail about this experience."),
                                                    level: 4,
                                                    reduceEmphasis: !0
                                                }),
                                                spacingVertical: 0
                                            }), u.jsx(r("FDSListCell.react"), {
                                                content: u.jsx(t, {
                                                    headline: s._( /*BTDS*/ "More detail about this experience."),
                                                    level: 4,
                                                    reduceEmphasis: !0
                                                }),
                                                spacingVertical: 0
                                            }), u.jsx(r("FDSListCell.react"), {
                                                content: u.jsx(t, {
                                                    headline: s._( /*BTDS*/ "More detail about this experience."),
                                                    level: 4,
                                                    reduceEmphasis: !0
                                                }),
                                                spacingVertical: 0
                                            })]
                                        })
                                    })]
                                })]
                            })]
                        }), u.jsxs(r("CometColumnItem.react"), {
                            xstyle: c.footer,
                            children: [u.jsx(e, {
                                xstyle: c.footerDisclaimer,
                                children: u.jsx(r("FDSText.react"), {
                                    align: "center",
                                    color: "secondary",
                                    type: "meta3",
                                    children: s._( /*BTDS*/ "Disclaimer text")
                                })
                            }), u.jsx(e, {
                                xstyle: c.footerButtons,
                                children: u.jsxs(e, {
                                    xstyle: c.footerButtonsContainer,
                                    children: [u.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: c.primaryButton,
                                        children: u.jsx(r("FDSButton.react"), {
                                            disabled: !1,
                                            label: s._( /*BTDS*/ "Allow"),
                                            onPress: function() {
                                                a()
                                            },
                                            size: "medium",
                                            type: "primary"
                                        })
                                    }), u.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: c.secondaryButton,
                                        children: u.jsx(r("FDSButton.react"), {
                                            disabled: !1,
                                            label: s._( /*BTDS*/ "Don't allow"),
                                            onPress: function() {
                                                l()
                                            },
                                            size: "medium",
                                            type: "secondary"
                                        })
                                    })]
                                })
                            })]
                        })]
                    })
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)