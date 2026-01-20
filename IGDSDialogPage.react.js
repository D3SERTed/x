__d("IGDSDialogPage.react", ["BaseHeadingContextWrapper.react", "BaseScrollableArea.react", "FocusInertRegion.react", "focusScopeQueries", "react", "react-compiler-runtime", "shouldUseIGDSPrismDialog", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            content: {
                paddingBottom: "x84yb8i",
                paddingInlineStart: "x7vhb2i",
                paddingInlineEnd: "xli2wwf",
                paddingLeft: null,
                paddingRight: null,
                "@media (max-width: 679px)_paddingInlineStart": "x1t4wfpm",
                "@media (max-width: 679px)_paddingInlineEnd": "xnfz16y",
                "@media (max-width: 679px)_paddingLeft": null,
                "@media (max-width: 679px)_paddingRight": null,
                $$css: !0
            },
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                maxHeight: "x1yr2tfi",
                position: "x1n2onr6",
                $$css: !0
            },
            rootFullAndMinHeight: {
                minHeight: "xw36ugu",
                $$css: !0
            },
            rootFullHeight: {
                minHeight: "xw36ugu",
                $$css: !0
            },
            scrollableArea: {
                flexGrow: "x1iyjqo2",
                overscrollBehaviorY: "xy5w88m",
                $$css: !0
            }
        };

    function d(t) {
        var n = o("react-compiler-runtime").c(29),
            a = t.children,
            i = t.disablePageScroll,
            l = t.footer,
            s = t.header,
            d = t.isContentInert,
            m = t.isFullHeightByDefault,
            p = t.mobileFullHeight,
            _ = t.pageXStyle,
            f = t.scrollAreaRef,
            g = i === void 0 ? !1 : i,
            h = d === void 0 ? !1 : d,
            y = m === void 0 ? !1 : m,
            C = p === void 0 ? !0 : p,
            b, v, S;
        if (n[0] !== a || n[1] !== g || n[2] !== l || n[3] !== s || n[4] !== h || n[5] !== y || n[6] !== C || n[7] !== _ || n[8] !== f) {
            var R = r("shouldUseIGDSPrismDialog")(),
                L = !h,
                E;
            n[12] !== h ? (E = {
                0: {
                    className: "x78zum5 xdt5ytf x1iyjqo2 x7ywyr2"
                },
                1: {
                    className: "x78zum5 xdt5ytf x1iyjqo2 x7ywyr2 x47corl x87ps6o"
                }
            } [!!h << 0], n[12] = h, n[13] = E) : E = n[13];
            var k;
            n[14] !== a || n[15] !== E ? (k = u.jsx("div", babelHelpers.extends({}, E, {
                children: a
            })), n[14] = a, n[15] = E, n[16] = k) : k = n[16];
            var I;
            n[17] !== k || n[18] !== L ? (I = u.jsx(r("FocusInertRegion.react"), {
                disabled: L,
                focusQuery: o("focusScopeQueries").tabbableScopeQuery,
                children: k
            }), n[17] = k, n[18] = L, n[19] = I) : I = n[19];
            var T = I;
            n[20] !== a || n[21] !== y || n[22] !== C || n[23] !== _ ? (b = (e || (e = r("stylex"))).props(c.root, y && c.rootFullHeight, y && C && a != null && c.rootFullAndMinHeight, _), n[20] = a, n[21] = y, n[22] = C, n[23] = _, n[24] = b) : b = n[24], v = s, S = (a != null || l != null) && u.jsxs(u.Fragment, {
                children: [a != null && u.jsx(r("BaseHeadingContextWrapper.react"), {
                    children: g ? u.jsx("div", babelHelpers.extends({}, {
                        0: {},
                        1: {
                            className: "x84yb8i x7vhb2i xli2wwf x1t4wfpm xnfz16y"
                        }
                    } [!!R << 0], {
                        children: T
                    })) : u.jsx(r("BaseScrollableArea.react"), {
                        horizontal: !1,
                        ref: f,
                        vertical: !0,
                        xstyle: [c.scrollableArea, R && c.content],
                        children: T
                    })
                }), l && u.jsx("div", babelHelpers.extends({}, {
                    0: {},
                    1: {
                        className: "x84yb8i x7vhb2i xli2wwf x1t4wfpm xnfz16y"
                    }
                } [!!R << 0], {
                    children: l
                }))]
            }), n[0] = a, n[1] = g, n[2] = l, n[3] = s, n[4] = h, n[5] = y, n[6] = C, n[7] = _, n[8] = f, n[9] = b, n[10] = v, n[11] = S
        } else b = n[9], v = n[10], S = n[11];
        var D;
        return n[25] !== b || n[26] !== v || n[27] !== S ? (D = u.jsxs("div", babelHelpers.extends({}, b, {
            children: [v, S]
        })), n[25] = b, n[26] = v, n[27] = S, n[28] = D) : D = n[28], D
    }
    l.default = d
}), 98)