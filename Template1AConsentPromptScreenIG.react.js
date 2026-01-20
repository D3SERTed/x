__d("Template1AConsentPromptScreenIG.react", ["fbt", "BaseRow.react", "BaseRowItem.react", "BaseScrollableArea.react", "BaseView.react", "CometColumn.react", "CometColumnItem.react", "CometImage.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateListItemMarker.react", "IGDSButton.react", "IGDSDialogContainer.react", "IGDSDialogHeader.react", "IGDSDialogLoadingState.react", "IGDSList.react", "IGDSListCell.react", "IGDSText.react", "IGDSTextPairing.react", "PolarisIGTheme.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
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
                paddingTop: "x1miatn0",
                $$css: !0
            },
            headerImage: {
                alignItems: "x6s0dn4",
                paddingBottom: "x84yb8i",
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
            sectionDescription: {
                paddingBottom: "xsag5q8",
                paddingTop: "xyamay9",
                $$css: !0
            },
            sectionListItem: {
                minHeight: "x1gg8mnh",
                paddingTop: "xz9dl7a",
                paddingBottom: "xsag5q8",
                $$css: !0
            },
            sectionListItemGap: {
                paddingInlineEnd: "xpdmqnj",
                $$css: !0
            },
            sectionListItemMarker: {
                paddingBottom: "xwib8y2",
                paddingInlineStart: "x7coems",
                paddingInlineEnd: "xrw5ot4",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            sectionListSubHeadline: {
                paddingBottom: "x1a8lsjc",
                paddingTop: "x7sb2j6",
                $$css: !0
            }
        };

    function d() {
        var e, t, n, a, l = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            d = l.onApproved,
            m = l.onDenied,
            p = l.onDismissed,
            _ = o("PolarisIGTheme.react").useTheme().getTheme();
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
                    children: [u.jsx(e = r("CometColumnItem.react"), {
                        children: u.jsx(r("IGDSDialogHeader.react"), {
                            borderBottom: "none",
                            onClose: p,
                            size: "default",
                            children: null
                        })
                    }), u.jsx(e, {
                        expanding: !0,
                        children: u.jsxs(r("BaseScrollableArea.react"), {
                            expanding: !0,
                            hideScrollbar: !1,
                            horizontal: !1,
                            vertical: !0,
                            children: [u.jsxs(t = r("BaseView.react"), {
                                xstyle: c.header,
                                children: [u.jsx(e, {
                                    xstyle: c.headerImage,
                                    children: u.jsx(r("CometImage.react"), {
                                        alt: s._( /*BTDS*/ "[Placeholder] Image for a screen that asks the user to give permission for their data to be used for a specific purpose."),
                                        height: "100%",
                                        src: "/images/assets_DO_NOT_HARDCODE/ig_illustrations/illo-ig-fb-connection-refresh_" + _ + "-4x.png",
                                        width: 144
                                    })
                                }), u.jsx(t, {
                                    children: u.jsx(r("IGDSTextPairing.react"), {
                                        headline: u.jsx(n = r("IGDSText.react"), {
                                            color: "primaryText",
                                            size: "headline2",
                                            textAlign: "start",
                                            weight: "bold",
                                            children: s._( /*BTDS*/ "Allow [Processor] to use [Data types] for [Purposes]?")
                                        }),
                                        isPrimaryHeading: !0,
                                        level: "operational"
                                    })
                                })]
                            }), u.jsxs(t, {
                                xstyle: c.section,
                                children: [u.jsxs(t, {
                                    xstyle: c.sectionDescription,
                                    children: [u.jsx(r("IGDSTextPairing.react"), {
                                        headline: u.jsx(n, {
                                            color: "primaryText",
                                            size: "label",
                                            textAlign: "start",
                                            weight: "bold",
                                            children: s._( /*BTDS*/ "Description subheadline")
                                        }),
                                        isSemanticHeading: !0,
                                        level: "operational"
                                    }), u.jsx(r("IGDSTextPairing.react"), {
                                        body: u.jsx(n, {
                                            color: "primaryText",
                                            size: "body",
                                            textAlign: "start",
                                            children: s._( /*BTDS*/ "More information about the [Processor], [Data types], [Purposes], [Outcome] or [Management].")
                                        }),
                                        level: "operational"
                                    })]
                                }), u.jsx(t, {
                                    xstyle: c.sectionListSubHeadline,
                                    children: u.jsx(n, {
                                        color: "primaryText",
                                        size: "label",
                                        textAlign: "start",
                                        weight: "bold",
                                        children: s._( /*BTDS*/ "List subheadline")
                                    })
                                }), u.jsx(t, {
                                    children: u.jsxs(r("IGDSList.react"), {
                                        "aria-label": s._( /*BTDS*/ "[Placeholder] List with more information."),
                                        role: "list",
                                        children: [u.jsx(r("IGDSListCell.react"), {
                                            addOnStart: u.jsx(a = r("BaseRow.react"), {
                                                xstyle: c.sectionListItemMarker,
                                                children: u.jsx(r("ConsentTemplateListItemMarker.react"), {})
                                            }),
                                            addOnStartVerticalAlign: "top",
                                            addOnStartXStyle: c.sectionListItemGap,
                                            content: u.jsx(n, {
                                                color: "primaryText",
                                                size: "body",
                                                textAlign: "start",
                                                children: s._( /*BTDS*/ "More detail about this experience.")
                                            }),
                                            horizontalSpacing: 0,
                                            verticalSpacing: 12,
                                            xstyle: c.sectionListItem
                                        }), u.jsx(r("IGDSListCell.react"), {
                                            addOnStart: u.jsx(a, {
                                                xstyle: c.sectionListItemMarker,
                                                children: u.jsx(r("ConsentTemplateListItemMarker.react"), {})
                                            }),
                                            addOnStartVerticalAlign: "top",
                                            addOnStartXStyle: c.sectionListItemGap,
                                            content: u.jsx(n, {
                                                color: "primaryText",
                                                size: "body",
                                                textAlign: "start",
                                                children: s._( /*BTDS*/ "More detail about this experience.")
                                            }),
                                            horizontalSpacing: 0,
                                            verticalSpacing: 12,
                                            xstyle: c.sectionListItem
                                        }), u.jsx(r("IGDSListCell.react"), {
                                            addOnStart: u.jsx(a, {
                                                xstyle: c.sectionListItemMarker,
                                                children: u.jsx(r("ConsentTemplateListItemMarker.react"), {})
                                            }),
                                            addOnStartVerticalAlign: "top",
                                            addOnStartXStyle: c.sectionListItemGap,
                                            content: u.jsx(n, {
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
                    }), u.jsx(e, {
                        xstyle: c.footer,
                        children: u.jsx(a, {
                            expanding: !0,
                            children: u.jsxs(t, {
                                xstyle: c.footerButtons,
                                children: [u.jsx(r("BaseRowItem.react"), {
                                    expanding: !0,
                                    xstyle: c.footerButtonsPrimary,
                                    children: u.jsx(r("IGDSButton.react"), {
                                        display: "block",
                                        isDisabled: !1,
                                        label: s._( /*BTDS*/ "Allow"),
                                        onClick: function() {
                                            d()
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
                                            m()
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