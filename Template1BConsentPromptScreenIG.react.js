__d("Template1BConsentPromptScreenIG.react", ["fbt", "BaseRow.react", "BaseRowItem.react", "BaseScrollableArea.react", "BaseView.react", "CometColumn.react", "CometColumnItem.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "IGDSButton.react", "IGDSDialogContainer.react", "IGDSDialogHeader.react", "IGDSDialogLoadingState.react", "IGDSIcon.react", "IGDSList.react", "IGDSListCell.react", "IGDSShieldStarPanoOutline24Icon.svg.react", "IGDSText.react", "IGDSTextPairing.react", "PolarisIGTheme.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            disclaimerText: {
                paddingBottom: "xsag5q8",
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            footer: {
                backgroundColor: "x2bj2ny",
                paddingBottom: "x1t4gjm",
                paddingInlineStart: "x7vhb2i",
                paddingInlineEnd: "xli2wwf",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x889kno",
                $$css: !0
            },
            footerButtons: {
                alignItems: "x1qjc9v5",
                flexBasis: "x1r8uery",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                minWidth: "xeuugli",
                position: "x1n2onr6",
                $$css: !0
            },
            footerButtonsPrimary: {
                paddingBottom: "x10b6aqq",
                paddingTop: "x1yrsyyn",
                $$css: !0
            },
            footerButtonsSecondary: {
                paddingBottom: "x10b6aqq",
                paddingTop: "x1yrsyyn",
                $$css: !0
            },
            header: {
                paddingBottom: "xwib8y2",
                paddingInlineStart: "x7vhb2i",
                paddingInlineEnd: "xli2wwf",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1p5oq8j",
                $$css: !0
            },
            layout: {
                maxHeight: "xz59zxb",
                position: "x1n2onr6",
                $$css: !0
            },
            section: {
                paddingBottom: "x1l90r2v",
                paddingInlineStart: "x7vhb2i",
                paddingInlineEnd: "xli2wwf",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sectionListItem: {
                minHeight: "x1gg8mnh",
                $$css: !0
            },
            sectionListItemGap: {
                paddingInlineEnd: "xpdmqnj",
                $$css: !0
            },
            sectionListItemMarker: {
                paddingBottom: "xwib8y2",
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            sectionListSubHeadline: {
                paddingBottom: "x1a8lsjc",
                paddingTop: "x1p5oq8j",
                $$css: !0
            }
        };

    function d() {
        var e, t, n, a = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            l = a.onApproved,
            d = a.onDenied,
            m = a.onDismissed;
        return u.jsx(r("CometPlaceholder.react"), {
            fallback: u.jsx(r("IGDSDialogLoadingState.react"), {
                onClose: r("emptyFunction")
            }),
            name: i.id,
            children: u.jsx(r("IGDSDialogContainer.react"), {
                size: "large",
                children: u.jsxs(r("CometColumn.react"), {
                    expanding: !0,
                    paddingTop: 0,
                    paddingVertical: 0,
                    xstyle: c.layout,
                    children: [u.jsx(r("CometColumnItem.react"), {
                        children: u.jsx(r("IGDSDialogHeader.react"), {
                            borderBottom: "none",
                            onClose: m,
                            size: "default",
                            children: null
                        })
                    }), u.jsx(r("CometColumnItem.react"), {
                        expanding: !0,
                        children: u.jsxs(r("BaseScrollableArea.react"), {
                            expanding: !0,
                            hideScrollbar: !1,
                            horizontal: !1,
                            vertical: !0,
                            children: [u.jsx(e = r("BaseView.react"), {
                                xstyle: c.header,
                                children: u.jsx(e, {
                                    children: u.jsx(r("IGDSTextPairing.react"), {
                                        body: u.jsx(t = r("IGDSText.react"), {
                                            color: "primaryText",
                                            size: "body",
                                            textAlign: "start",
                                            children: s._( /*BTDS*/ "More information about the [Processor], [Data types], [Purposes], [Outcome] or [Management].")
                                        }),
                                        headline: u.jsx(t, {
                                            color: "primaryText",
                                            size: "headline2",
                                            textAlign: "start",
                                            weight: "bold",
                                            children: s._( /*BTDS*/ "Allow [Processor] to use [Data types] for [Purposes]?")
                                        }),
                                        isPrimaryHeading: !0,
                                        level: "operational"
                                    })
                                })
                            }), u.jsxs(e, {
                                xstyle: c.section,
                                children: [u.jsx(e, {
                                    xstyle: c.sectionListSubHeadline,
                                    children: u.jsx(t, {
                                        color: "primaryText",
                                        size: "label",
                                        textAlign: "start",
                                        weight: "bold",
                                        children: s._( /*BTDS*/ "List subheadline")
                                    })
                                }), u.jsx(e, {
                                    children: u.jsxs(r("IGDSList.react"), {
                                        "aria-label": s._( /*BTDS*/ "[Placeholder] List with more information."),
                                        role: "list",
                                        children: [u.jsx(r("IGDSListCell.react"), {
                                            addOnStart: u.jsx(n = r("BaseRow.react"), {
                                                xstyle: c.sectionListItemMarker,
                                                children: u.jsx(r("IGDSIcon.react"), {
                                                    icon: r("IGDSShieldStarPanoOutline24Icon.svg.react"),
                                                    size: 24
                                                })
                                            }),
                                            addOnStartVerticalAlign: "top",
                                            addOnStartXStyle: c.sectionListItemGap,
                                            content: u.jsx(t, {
                                                color: "primaryText",
                                                size: "body",
                                                textAlign: "start",
                                                children: s._( /*BTDS*/ "More detail about this experience.")
                                            }),
                                            horizontalSpacing: 0,
                                            verticalSpacing: 12,
                                            xstyle: c.sectionListItem
                                        }), u.jsx(r("IGDSListCell.react"), {
                                            addOnStart: u.jsx(n, {
                                                xstyle: c.sectionListItemMarker,
                                                children: u.jsx(r("IGDSIcon.react"), {
                                                    icon: r("IGDSShieldStarPanoOutline24Icon.svg.react"),
                                                    size: 24
                                                })
                                            }),
                                            addOnStartVerticalAlign: "top",
                                            addOnStartXStyle: c.sectionListItemGap,
                                            content: u.jsx(t, {
                                                color: "primaryText",
                                                size: "body",
                                                textAlign: "start",
                                                children: s._( /*BTDS*/ "More detail about this experience.")
                                            }),
                                            horizontalSpacing: 0,
                                            verticalSpacing: 12,
                                            xstyle: c.sectionListItem
                                        }), u.jsx(r("IGDSListCell.react"), {
                                            addOnStart: u.jsx(n, {
                                                xstyle: c.sectionListItemMarker,
                                                children: u.jsx(r("IGDSIcon.react"), {
                                                    icon: r("IGDSShieldStarPanoOutline24Icon.svg.react"),
                                                    size: 24
                                                })
                                            }),
                                            addOnStartVerticalAlign: "top",
                                            addOnStartXStyle: c.sectionListItemGap,
                                            content: u.jsx(t, {
                                                color: "primaryText",
                                                size: "body",
                                                textAlign: "start",
                                                children: s._( /*BTDS*/ "More detail about this experience.")
                                            }),
                                            horizontalSpacing: 0,
                                            verticalSpacing: 12,
                                            xstyle: c.sectionListItem
                                        })]
                                    })
                                })]
                            })]
                        })
                    }), u.jsx(r("CometColumnItem.react"), {
                        xstyle: c.footer,
                        children: u.jsx(n, {
                            expanding: !0,
                            children: u.jsxs(e, {
                                xstyle: c.footerButtons,
                                children: [u.jsx(r("BaseRowItem.react"), {
                                    xstyle: c.disclaimerText,
                                    children: u.jsx(t, {
                                        color: "secondaryText",
                                        size: "footnote",
                                        textAlign: "center",
                                        children: s._( /*BTDS*/ "Disclaimer text")
                                    })
                                }), u.jsx(r("BaseRowItem.react"), {
                                    expanding: !0,
                                    xstyle: c.footerButtonsPrimary,
                                    children: u.jsx(r("IGDSButton.react"), {
                                        display: "block",
                                        isDisabled: !1,
                                        label: s._( /*BTDS*/ "Allow"),
                                        onClick: function() {
                                            l()
                                        },
                                        size: "large",
                                        variant: "primary"
                                    })
                                }), u.jsx(r("BaseRowItem.react"), {
                                    expanding: !0,
                                    xstyle: c.footerButtonsSecondary,
                                    children: u.jsx(r("IGDSButton.react"), {
                                        display: "block",
                                        isDisabled: !1,
                                        label: s._( /*BTDS*/ "Don't allow"),
                                        onClick: function() {
                                            d()
                                        },
                                        size: "large",
                                        variant: "secondary"
                                    })
                                })]
                            })
                        })
                    })]
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m() {
        return u.jsx(o("PolarisIGTheme.react").IGThemeProvider, {
            children: u.jsx(d, {})
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 226)