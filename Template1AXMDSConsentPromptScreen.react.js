__d("Template1AXMDSConsentPromptScreen.react", ["fbt", "BaseView.react", "CometBackgroundImage.react", "CometColumnItem.react", "CometPlaceholder.react", "ConsentTemplateActionCallbacksContext", "XMDSDialog.react", "XMDSDialogFooter.react", "XMDSDialogHeader.react", "XMDSDialogLoadingState.react", "XMDSList.react", "XMDSListCell.react", "XMDSText.react", "XMDSTextPairing.react", "react"], (function(t, n, r, o, a, i, l, s) {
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
                paddingTop: "x1cnzs8",
                $$css: !0
            },
            headerImage: {
                borderStartStartRadius: "x6nl9eh",
                borderStartEndRadius: "x1a5l9x9",
                borderEndEndRadius: "x7vuprf",
                borderEndStartRadius: "x1mg3h75",
                marginTop: "xhsvlbd",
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
                paddingTop: "x1p5oq8j",
                $$css: !0
            },
            sectionSubHeadline: {
                paddingBottom: "x10b6aqq",
                paddingTop: "xm77wn2",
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
                children: [u.jsxs(e = r("BaseView.react"), {
                    xstyle: c.header,
                    children: [u.jsx(r("CometColumnItem.react"), {
                        xstyle: c.headerImage,
                        children: u.jsx(r("CometBackgroundImage.react"), {
                            alt: s._( /*BTDS*/ "[Placeholder] Image for a screen that asks the user to give permission for their data to be used for a specific purpose."),
                            src: "/images/assets_DO_NOT_HARDCODE/fb_company_illo/XMDS-Image-16-7-Placeholder_light-4x.png"
                        })
                    }), u.jsx(r("CometColumnItem.react"), {
                        xstyle: c.headerHeadline,
                        children: u.jsx(r("XMDSText.react"), {
                            color: "primaryText",
                            isPrimaryHeading: !0,
                            textAlign: "start",
                            textStyle: "headline1",
                            children: s._( /*BTDS*/ "Allow [Processor] to use [Data types] for [Purposes]?")
                        })
                    })]
                }), u.jsxs(e, {
                    xstyle: c.section,
                    children: [u.jsx(e, {
                        xstyle: c.sectionSubHeadline,
                        children: u.jsx(r("XMDSTextPairing.react"), {
                            contentText: s._( /*BTDS*/ "More information about the [Processor], [Data types], [Purposes], [Outcome] or [Management]."),
                            headlineText: s._( /*BTDS*/ "Description subheadline"),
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
                            children: [u.jsx(r("XMDSListCell.react"), {
                                hasBottomDivider: !0,
                                title: s._( /*BTDS*/ "More detail about this experience.")
                            }), u.jsx(r("XMDSListCell.react"), {
                                hasBottomDivider: !0,
                                title: s._( /*BTDS*/ "More detail about this experience.")
                            }), u.jsx(r("XMDSListCell.react"), {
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