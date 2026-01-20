__d("FDSDialogHeader.react", ["fbt", "BaseDialogLabelIDProvider", "CometTrackingNodeProvider.react", "FBNucleusArrowLeftFilled24Icon.react", "FBNucleusArrowRightFilled24Icon.react", "FBNucleusCrossFilled24Icon.react", "FDSCircleButton.react", "FDSDialogHeaderContainer.react", "FDSText.react", "FDSTextWithIcon.react", "Locale", "emptyFunction", "react", "react-strict-dom", "useMatchViewport"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            headerItem: {
                marginInlineStart: "xyqm7xq",
                marginInlineEnd: "x1ys307a",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            headerPlaceholder: {
                height: "xc9qbxq",
                width: "x14qfxbe",
                $$css: !0
            },
            headerTextItem: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                minWidth: "xeuugli",
                $$css: !0
            }
        },
        d = o("Locale").isRTL();

    function m(e) {
        var t = e.backTestID,
            n = t === void 0 ? "back-button" : t,
            a = e.closeTestID,
            i = a === void 0 ? "close-button" : a,
            l = e.disabled,
            m = l === void 0 ? !1 : l,
            p = e.onBack,
            _ = p === void 0 ? r("emptyFunction") : p,
            f = e.onClose,
            g = f === void 0 ? r("emptyFunction") : f,
            h = e.showTruncationTooltip,
            y = h === void 0 ? !1 : h,
            C = e.text,
            b = e.titleImageAddOn,
            v = e.withBackButton,
            S = v === void 0 ? !1 : v,
            R = e.withCloseButton,
            L = R === void 0 ? !0 : R,
            E = e.withoutDivider,
            k = E === void 0 ? !1 : E,
            I = o("BaseDialogLabelIDProvider").useDialogHeaderID(),
            T = r("useMatchViewport")("max", "width", 375),
            D = C != null && u.jsx(r("FDSText.react"), {
                align: "center",
                id: I,
                isSemanticHeading: !0,
                truncationTooltip: y ? C : void 0,
                type: T ? "headlineEmphasized3" : "headlineEmphasized2",
                children: C
            });
        return u.jsxs(r("FDSDialogHeaderContainer.react"), {
            withDivider: !k,
            children: [S ? u.jsx(o("react-strict-dom").html.div, {
                style: c.headerItem,
                children: u.jsx(r("FDSCircleButton.react"), {
                    "aria-label": s._( /*BTDS*/ "Back"),
                    disabled: m,
                    dynamicHoverTiltAngle: 15,
                    dynamicHoverTranslationPercent: .15,
                    icon: r(d ? "FBNucleusArrowRightFilled24Icon.react" : "FBNucleusArrowLeftFilled24Icon.react"),
                    onPress: _,
                    showDynamicHover: !0,
                    size: 36,
                    testid: void 0
                })
            }) : u.jsx(o("react-strict-dom").html.div, {
                style: [c.headerItem, c.headerPlaceholder]
            }), D != null ? u.jsx(o("react-strict-dom").html.div, {
                style: c.headerTextItem,
                children: b != null ? u.jsx(r("FDSTextWithIcon.react"), {
                    iconBefore: b,
                    children: D
                }) : D
            }) : null, L ? u.jsx(o("react-strict-dom").html.div, {
                style: c.headerItem,
                children: u.jsx(r("CometTrackingNodeProvider.react"), {
                    trackingNode: 29,
                    children: u.jsx(r("FDSCircleButton.react"), {
                        "aria-label": s._( /*BTDS*/ "Close"),
                        disabled: m,
                        dynamicHoverTiltAngle: 15,
                        dynamicHoverTranslationPercent: .15,
                        icon: r("FBNucleusCrossFilled24Icon.react"),
                        onPress: g,
                        showDynamicHover: !0,
                        size: 36,
                        testid: void 0
                    })
                })
            }) : u.jsx(o("react-strict-dom").html.div, {
                style: [c.headerPlaceholder, c.headerItem]
            })]
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 226)