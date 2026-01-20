__d("Template1BConsentPromptScreenFB.react", ["ix", "BaseRowItem.react", "BaseScrollableArea.react", "BaseView.react", "CometColumn.react", "CometColumnItem.react", "CometPlaceholder.react", "CometVariablesTheme.react", "ConsentTemplateActionCallbacksContext", "FDSButton.react", "FDSDialogContainer.react", "FDSDialogHeader.react", "FDSDialogLoadingState.react", "FDSIcon.react", "FDSList.react", "FDSListCell.react", "FDSText.react", "FDSTextPairing.react", "Template1BConsentString", "fbicon", "react"], (function(t, n, r, o, a, i, l, s) {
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
                columnGap: "xfex06f",
                display: "x78zum5",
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
                paddingTop: "x1y1aw1k",
                $$css: !0
            }
        };

    function d() {
        var e, t, n, a = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            l = a.onApproved,
            d = a.onDenied,
            m = a.onDismissed;
        return u.jsx(r("CometVariablesTheme.react"), {
            children: u.jsx(r("CometPlaceholder.react"), {
                fallback: u.jsx(r("FDSDialogLoadingState.react"), {
                    withCloseButton: !1
                }),
                name: i.id,
                children: u.jsxs(r("FDSDialogContainer.react"), {
                    anchorXStyle: c.dialog,
                    disableClosingWithMask: !0,
                    size: "small",
                    children: [u.jsx(r("FDSDialogHeader.react"), {
                        onClose: m,
                        text: "",
                        withoutDivider: !0
                    }), u.jsxs(r("CometColumn.react"), {
                        expanding: !0,
                        paddingTop: 0,
                        paddingVertical: 0,
                        xstyle: c.layout,
                        children: [u.jsx(r("CometColumnItem.react"), {
                            expanding: !0,
                            children: u.jsxs(r("BaseScrollableArea.react"), {
                                expanding: !0,
                                hideScrollbar: !1,
                                horizontal: !1,
                                vertical: !0,
                                children: [u.jsx(t = r("BaseView.react"), {
                                    xstyle: c.header,
                                    children: u.jsx(n = r("FDSText.react"), {
                                        align: "start",
                                        color: "primary",
                                        isPrimaryHeading: !0,
                                        type: "headlineEmphasized2",
                                        children: (e = o("Template1BConsentString")).TITLE
                                    })
                                }), u.jsxs(t, {
                                    xstyle: c.section,
                                    children: [u.jsx(t, {
                                        xstyle: c.sectionSubHeadline,
                                        children: u.jsx(n, {
                                            color: "primary",
                                            type: "body2",
                                            children: e.SUBTITLE
                                        })
                                    }), u.jsx(t, {
                                        xstyle: c.sectionListSubHeadline,
                                        children: u.jsx(n, {
                                            align: "start",
                                            color: "primary",
                                            isSemanticHeading: !0,
                                            type: "headlineEmphasized3",
                                            children: e.LIST_SUBHEADLINE
                                        })
                                    }), u.jsx(t, {
                                        xstyle: c.sectionList,
                                        children: u.jsxs(r("FDSList.react"), {
                                            "aria-label": e.LIST_ITEM_CONTENT,
                                            children: [u.jsx(r("FDSListCell.react"), {
                                                addOnStart: u.jsx(r("FDSIcon.react"), {
                                                    color: "black",
                                                    icon: o("fbicon")._(s("834100"), 24)
                                                }),
                                                content: u.jsx(r("FDSTextPairing.react"), {
                                                    headline: e.LIST_ITEM_CONTENT,
                                                    level: 4,
                                                    reduceEmphasis: !0
                                                }),
                                                spacingVertical: 0
                                            }), u.jsx(r("FDSListCell.react"), {
                                                addOnStart: u.jsx(r("FDSIcon.react"), {
                                                    color: "black",
                                                    icon: o("fbicon")._(s("834100"), 24)
                                                }),
                                                content: u.jsx(r("FDSTextPairing.react"), {
                                                    headline: e.LIST_ITEM_CONTENT,
                                                    level: 4,
                                                    reduceEmphasis: !0
                                                }),
                                                spacingVertical: 0
                                            }), u.jsx(r("FDSListCell.react"), {
                                                addOnStart: u.jsx(r("FDSIcon.react"), {
                                                    color: "black",
                                                    icon: o("fbicon")._(s("834100"), 24)
                                                }),
                                                content: u.jsx(r("FDSTextPairing.react"), {
                                                    headline: e.LIST_ITEM_CONTENT,
                                                    level: 4,
                                                    reduceEmphasis: !0
                                                }),
                                                spacingVertical: 0
                                            })]
                                        })
                                    })]
                                })]
                            })
                        }), u.jsxs(r("CometColumnItem.react"), {
                            xstyle: c.footer,
                            children: [u.jsx(t, {
                                xstyle: c.footerDisclaimer,
                                children: u.jsx(n, {
                                    align: "center",
                                    color: "secondary",
                                    type: "meta3",
                                    children: e.DISCLAIMER_TEXT
                                })
                            }), u.jsx(t, {
                                xstyle: c.footerButtons,
                                children: u.jsxs(t, {
                                    xstyle: c.footerButtonsContainer,
                                    children: [u.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: c.primaryButton,
                                        children: u.jsx(r("FDSButton.react"), {
                                            disabled: !1,
                                            label: e.ALLOW_BUTTON_LABEL,
                                            onPress: function() {
                                                l()
                                            },
                                            size: "medium",
                                            type: "primary"
                                        })
                                    }), u.jsx(r("BaseRowItem.react"), {
                                        expanding: !0,
                                        xstyle: c.secondaryButton,
                                        children: u.jsx(r("FDSButton.react"), {
                                            disabled: !1,
                                            label: e.DISALLOW_BUTTON_LABEL,
                                            onPress: function() {
                                                d()
                                            },
                                            size: "medium",
                                            type: "secondary"
                                        })
                                    })]
                                })
                            })]
                        })]
                    })]
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)