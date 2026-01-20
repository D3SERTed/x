__d("MDSDialogPage.react", ["BaseHeadingContextWrapper.react", "BaseScrollableArea.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useRef,
        c = {
            content: {
                flexGrow: "x1iyjqo2",
                paddingBottom: "xwib8y2",
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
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
            },
            textOnlyContent: {
                textAlign: "x2b8uid",
                $$css: !0
            }
        };

    function d(e) {
        var t = e.children,
            n = e.disablePageScroll,
            a = n === void 0 ? !1 : n,
            i = e.footer,
            l = e.hasTextOnlyContent,
            d = l === void 0 ? !1 : l,
            m = e.header,
            p = e.isFullHeightByDefault,
            _ = p === void 0 ? !1 : p,
            f = e.mobileFullHeight,
            g = f === void 0 ? !0 : f,
            h = e.scrollAreaFocusProps,
            y = e.scrollAreaRef,
            C = u(null),
            b = s.jsx(o("react-strict-dom").html.div, {
                ref: C,
                style: [c.content, d === !0 && c.textOnlyContent],
                children: t
            });
        return s.jsxs(o("react-strict-dom").html.div, {
            style: [c.root, [_ && c.rootFullHeight],
                [g && t != null && c.rootMinHeight],
                [_ && g && t != null && c.rootFullAndMinHeight]
            ],
            children: [m, t != null && s.jsx(r("BaseHeadingContextWrapper.react"), {
                children: a ? b : s.jsx(r("BaseScrollableArea.react"), babelHelpers.extends({}, h, {
                    contentRef: C,
                    horizontal: !1,
                    ref: y,
                    vertical: !0,
                    xstyle: c.scrollableArea,
                    children: b
                }))
            }), i]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)