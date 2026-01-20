__d("Template1BXMDSConsentPromptScreen.react", ["fbt", "BaseView.react", "CometColumnItem.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "MetaBrandSquareOverlappingCircleOutline24Icon.react", "XMDSDialog.react", "XMDSDialogFooter.react", "XMDSDialogHeader.react", "XMDSDialogLoadingState.react", "XMDSIcon.react", "XMDSList.react", "XMDSListCell.react", "XMDSText.react", "XMDSTextPairing.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            header: {
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            headerHeadline: {
                paddingTop: "xexx8yu",
                $$css: !0
            },
            section: {
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sectionListSubHeadline: {
                paddingBottom: "xx6bls6",
                paddingTop: "xljfnv1",
                $$css: !0
            },
            sectionSubHeadline: {
                paddingBottom: "x10b6aqq",
                paddingTop: "x1nn3v0j",
                $$css: !0
            }
        };

    function d() {
        var e, t = o("ConsentTemplateActionCallbacksContext").useConsentTemplateActionCallbacks(),
            n = t.onApproved,
            a = t.onDenied,
            l = t.onDismissed;
        return u.jsx(r("CometPlaceholder.react"), {
            fallback: u.jsx(r("XMDSDialogLoadingState.react"), {
                withCloseButton: !1
            }),
            name: i.id,
            children: u.jsxs(r("XMDSDialog.react"), {
                footer: u.jsx(r("XMDSDialogFooter.react"), {
                    meta: s._( /*BTDS*/ "Disclaimer text"),
                    metaAlign: "center",
                    metaPosition: "above",
                    primary: {
                        label: s._( /*BTDS*/ "Allow"),
                        onPress: function() {
                            n()
                        }
                    },
                    secondary: {
                        label: s._( /*BTDS*/ "Don't allow"),
                        onPress: function() {
                            a()
                        }
                    },
                    sticky: !0
                }),
                header: u.jsx(r("XMDSDialogHeader.react"), {
                    onClose: l
                }),
                inline: !0,
                size: "small",
                children: [u.jsx(e = r("BaseView.react"), {
                    xstyle: c.header,
                    children: u.jsx(r("CometColumnItem.react"), {
                        xstyle: c.headerHeadline,
                        children: u.jsx(r("XMDSText.react"), {
                            color: "primaryText",
                            isPrimaryHeading: !0,
                            textAlign: "start",
                            textStyle: "headline1",
                            children: s._( /*BTDS*/ "Allow [Processor] to use [Data types] for [Purposes]?")
                        })
                    })
                }), u.jsxs(e, {
                    xstyle: c.section,
                    children: [u.jsx(e, {
                        xstyle: c.sectionSubHeadline,
                        children: u.jsx(r("XMDSTextPairing.react"), {
                            contentText: s._( /*BTDS*/ "More information about the [Processor], [Data types], [Purposes], [Outcome] or [Management]."),
                            headlineText: s._( /*BTDS*/ ""),
                            isSemanticHeading: !0,
                            textPairingStyle: "headline3Body"
                        })
                    }), u.jsx(e, {
                        xstyle: c.sectionListSubHeadline,
                        children: u.jsx(r("XMDSText.react"), {
                            color: "primaryText",
                            isSemanticHeading: !0,
                            textAlign: "start",
                            textStyle: "headline3",
                            children: s._( /*BTDS*/ "List subheadline")
                        })
                    }), u.jsx(e, {
                        children: u.jsxs(r("XMDSList.react"), {
                            "aria-label": s._( /*BTDS*/ "[Placeholder] List with more information."),
                            withoutCard: !0,
                            children: [u.jsx(r("XMDSListCell.react"), {
                                addOnStart: u.jsx(r("XMDSIcon.react"), {
                                    icon: r("MetaBrandSquareOverlappingCircleOutline24Icon.react"),
                                    size: 24
                                }),
                                hasBottomDivider: !1,
                                title: s._( /*BTDS*/ "More detail about this experience.")
                            }), u.jsx(r("XMDSListCell.react"), {
                                addOnStart: u.jsx(r("XMDSIcon.react"), {
                                    icon: r("MetaBrandSquareOverlappingCircleOutline24Icon.react"),
                                    size: 24
                                }),
                                hasBottomDivider: !1,
                                title: s._( /*BTDS*/ "More detail about this experience.")
                            }), u.jsx(r("XMDSListCell.react"), {
                                addOnStart: u.jsx(r("XMDSIcon.react"), {
                                    icon: r("MetaBrandSquareOverlappingCircleOutline24Icon.react"),
                                    size: 24
                                }),
                                title: s._( /*BTDS*/ "More detail about this experience.")
                            })]
                        })
                    })]
                })]
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)