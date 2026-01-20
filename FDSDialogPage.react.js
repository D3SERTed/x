__d("FDSDialogPage.react", ["BaseHeadingContextWrapper.react", "BaseScrollableArea.react", "FDSGradientBorderContainer.react", "FocusInertRegion.react", "focusScopeQueries", "react", "react-strict-dom", "useFDSDialogPageHeightStyle"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            container: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                minHeight: "x7ywyr2",
                $$css: !0
            },
            inert: {
                pointerEvents: "x47corl",
                userSelect: "x87ps6o",
                $$css: !0
            },
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                maxHeight: "x1yr2tfi x1jxyteu",
                position: "x1n2onr6",
                $$css: !0
            },
            rootFullAndMinHeight: {
                minHeight: "xw36ugu x1mfppf3",
                $$css: !0
            },
            rootFullHeight: {
                minHeight: "xw36ugu",
                $$css: !0
            },
            rootMinHeight: {
                minHeight: "x1mfppf3",
                $$css: !0
            },
            scrollableArea: {
                flexGrow: "x1iyjqo2",
                overscrollBehaviorY: "xy5w88m",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.children,
            n = e.disablePageScroll,
            a = n === void 0 ? !1 : n,
            i = e.footer,
            l = e.header,
            c = e.isContentInert,
            d = c === void 0 ? !1 : c,
            m = e.isFullHeightByDefault,
            p = m === void 0 ? !1 : m,
            _ = e.mobileFullHeight,
            f = _ === void 0 ? !0 : _,
            g = e.pageXStyle,
            h = e.scrollAreaRef,
            y = r("useFDSDialogPageHeightStyle")(),
            C = s.jsx(r("FocusInertRegion.react"), {
                disabled: !d,
                focusQuery: o("focusScopeQueries").tabbableScopeQuery,
                children: s.jsx(o("react-strict-dom").html.div, {
                    style: [u.container, d && u.inert],
                    children: t
                })
            });
        return s.jsx(r("FDSGradientBorderContainer.react"), {
            children: s.jsxs(o("react-strict-dom").html.div, {
                style: [u.root, [p && u.rootFullHeight],
                    [f && t != null && u.rootMinHeight],
                    [p && f && t != null && u.rootFullAndMinHeight], y, g
                ],
                children: [l, t != null && s.jsx(r("BaseHeadingContextWrapper.react"), {
                    children: a ? C : s.jsx(r("BaseScrollableArea.react"), {
                        horizontal: !1,
                        ref: h,
                        vertical: !0,
                        withBottomShadow: !0,
                        withTopShadow: !0,
                        xstyle: u.scrollableArea,
                        children: C
                    })
                }), i]
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)