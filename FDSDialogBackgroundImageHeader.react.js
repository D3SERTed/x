__d("FDSDialogBackgroundImageHeader.react", ["fbt", "BaseDialogLabelIDProvider", "ChevronLeftOutline24.svg.react", "ChevronRightOutline24.svg.react", "CometImage.react", "CrossFilled24.svg.react", "FDSCircleButton.react", "FDSDialogHeaderContainer.react", "Locale", "emptyFunction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            maxHeight: "x1jols5v",
            $$css: !0
        },
        d = {
            container: function(t) {
                return [c, {
                    "--x-maxHeight": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })("calc(100% - " + t + "px)")
                }]
            },
            content: {
                position: "x10l6tqk",
                width: "xh8yej3",
                $$css: !0
            },
            image: {
                height: "x5yr21d",
                objectFit: "xl1xv1r",
                verticalAlign: "xxymvpz",
                width: "xh8yej3",
                $$css: !0
            }
        },
        m = o("Locale").isRTL();

    function p(e) {
        var t = e.backgroundImageProps,
            n = e.backTestID,
            a = n === void 0 ? "back-button" : n,
            i = e.closeTestID,
            l = i === void 0 ? "close-button" : i,
            c = e.disabled,
            p = c === void 0 ? !1 : c,
            _ = e.imageCutoffHeight,
            f = _ === void 0 ? 120 : _,
            g = e.onBack,
            h = g === void 0 ? r("emptyFunction") : g,
            y = e.onClose,
            C = y === void 0 ? r("emptyFunction") : y,
            b = e.withBackButton,
            v = b === void 0 ? !1 : b,
            S = e.withCloseButton,
            R = S === void 0 ? !0 : S,
            L = e.withoutDivider,
            E = o("BaseDialogLabelIDProvider").useDialogHeaderID();
        return u.jsxs(r("FDSDialogHeaderContainer.react"), {
            addOnBottom: u.jsx(r("CometImage.react"), babelHelpers.extends({}, t, {
                draggable: !1,
                xstyle: d.image
            })),
            containerXstyle: d.container(f),
            contentXstyle: d.content,
            id: E,
            children: [v ? u.jsx("div", {
                className: "xyqm7xq x1ys307a",
                children: u.jsx(r("FDSCircleButton.react"), {
                    "aria-label": s._( /*BTDS*/ "Back"),
                    disabled: p,
                    icon: r(m ? "ChevronRightOutline24.svg.react" : "ChevronLeftOutline24.svg.react"),
                    onPress: h,
                    size: 36,
                    testid: void 0
                })
            }) : u.jsx("div", {
                className: "xyqm7xq x1ys307a xc9qbxq x14qfxbe"
            }), R ? u.jsx("div", {
                className: "xyqm7xq x1ys307a",
                children: u.jsx(r("FDSCircleButton.react"), {
                    "aria-label": s._( /*BTDS*/ "Close"),
                    disabled: p,
                    icon: r("CrossFilled24.svg.react"),
                    onPress: C,
                    size: 36,
                    testid: void 0
                })
            }) : u.jsx("div", {
                className: "xc9qbxq x14qfxbe xyqm7xq x1ys307a"
            })]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 226)