__d("MDSDialogHeader.react", ["fbt", "BaseDialogLabelIDProvider", "BaseHeading.react", "Box.react", "Locale", "MDSCircleButton.react", "MDSGlimmer.react", "MDSRow.react", "MDSRowItem.react", "MDSText.react", "MessengerArrowLeftIcon", "MessengerArrowRightIcon", "MessengerCrossFilled.svg.react", "SVGIcon", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            backButton: {
                insetInlineStart: "xzwoauc",
                left: null,
                right: null,
                position: "x10l6tqk",
                top: "xomnu4r",
                zIndex: "x1vjfegm",
                $$css: !0
            },
            closeButton: {
                insetInlineEnd: "xdg88n9",
                left: null,
                right: null,
                position: "x10l6tqk",
                top: "xomnu4r",
                zIndex: "x1vjfegm",
                $$css: !0
            },
            header: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexDirection: "x1q0g3np",
                height: "x1peatla",
                paddingBottom: "x1l90r2v",
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "xyamay9",
                $$css: !0
            },
            headerGlimmer: {
                borderStartStartRadius: "x1i5p2am",
                borderStartEndRadius: "x1whfx0g",
                borderEndEndRadius: "xr2y4jy",
                borderEndStartRadius: "x1ihp6rs",
                height: "xlup9mm",
                width: "xq1dxzn",
                $$css: !0
            },
            headerWithPadding: {
                paddingInlineEnd: "xh7rcd0",
                paddingInlineStart: "x17smslp",
                $$css: !0
            }
        },
        d = {
            center: {
                justifyContent: "xl56j7k",
                $$css: !0
            },
            start: {
                justifyContent: "x1nhvcw1",
                $$css: !0
            }
        };

    function m(e) {
        var t = e.backButtonType,
            n = e.closeButtonTestId,
            a = n === void 0 ? "close-button" : n,
            i = e.closeButtonType,
            l = e.id,
            m = e.isLoading,
            p = m === void 0 ? !1 : m,
            _ = e.onBack,
            f = e.onClose,
            g = e.title,
            h = e.titleHorizontalAlignment,
            y = h === void 0 ? "center" : h,
            C = e.titleImageAddOn,
            b = e.titleLayout,
            v = b === void 0 ? "auto" : b,
            S = e.withBackButton,
            R = S === void 0 ? !1 : S,
            L = e.withCloseButton,
            E = L === void 0 ? !1 : L,
            k = o("BaseDialogLabelIDProvider").useDialogHeaderID();
        return u.jsxs(u.Fragment, {
            children: [g != null || p === !0 || v === "block" ? u.jsx(r("Box.react"), {
                id: l,
                xstyle: [c.header, (E || R) && y === "center" && c.headerWithPadding, d[y]],
                children: p === !0 ? u.jsx(r("MDSGlimmer.react"), {
                    index: 0,
                    xstyle: c.headerGlimmer
                }) : C != null || g != null ? u.jsx(r("BaseHeading.react"), {
                    id: k,
                    children: u.jsxs(r("MDSRow.react"), {
                        align: "center",
                        paddingHorizontal: 0,
                        paddingVertical: 0,
                        spacing: 4,
                        verticalAlign: "center",
                        children: [C != null && u.jsx(r("MDSRowItem.react"), {
                            children: C
                        }), u.jsx(r("MDSRowItem.react"), {
                            children: u.jsx(r("MDSText.react"), {
                                align: "center",
                                type: "headlineEmphasized3",
                                children: g
                            })
                        })]
                    })
                }) : null
            }) : null, E ? u.jsx(r("Box.react"), {
                xstyle: c.closeButton,
                children: u.jsx(r("MDSCircleButton.react"), {
                    color: "primary",
                    icon: o("SVGIcon").svgIcon(r("MessengerCrossFilled.svg.react")),
                    label: s._( /*BTDS*/ "Close"),
                    onPress: f,
                    size: 32,
                    testid: void 0,
                    type: i
                })
            }) : null, R ? u.jsx(r("Box.react"), {
                xstyle: c.backButton,
                children: u.jsx(r("MDSCircleButton.react"), {
                    color: "primary",
                    icon: o("Locale").isRTL() ? r("MessengerArrowRightIcon") : r("MessengerArrowLeftIcon"),
                    label: s._( /*BTDS*/ "Back"),
                    onPress: _,
                    size: 32,
                    testid: void 0,
                    type: t
                })
            }) : null]
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 226)