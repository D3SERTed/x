__d("BaseToast.react", ["BaseInlinePressable.react", "BaseToastContentWrapper.react", "BaseView.react", "XPlatReactFocusRegion.react", "basePushToast", "focusScopeQueries", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useId,
        d = u.useMemo,
        m = {
            item: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                paddingBottom: "x19yoh24",
                paddingInlineStart: "xa6w9w1",
                paddingInlineEnd: "x7jv1k3",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x6enp1t",
                $$css: !0
            },
            itemText: {
                flexGrow: "x1iyjqo2",
                $$css: !0
            },
            link: {
                wordBreak: "xdnwjd9",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                backgroundColor: "x1wkzo03",
                borderTopColor: "xlnzwam",
                borderInlineEndColor: "xuc4ihs",
                borderBottomColor: "xm9qwu6",
                borderInlineStartColor: "x38i1re",
                borderStartStartRadius: "x1ghonvh",
                borderStartEndRadius: "x1c2sbsd",
                borderEndEndRadius: "x8tb1rc",
                borderEndStartRadius: "x609f4j",
                borderTopStyle: "xhf2mca",
                borderInlineEndStyle: "xaau5u0",
                borderBottomStyle: "x13y0ya8",
                borderInlineStartStyle: "xv6865q",
                borderTopWidth: "xmqxc35",
                borderInlineEndWidth: "x1a32di2",
                borderBottomWidth: "x21fg80",
                borderInlineStartWidth: "xyi7q43",
                boxShadow: "xi1c1fh",
                display: "x78zum5",
                flexShrink: "x2lah0s",
                maxWidth: "x1cs6qxi",
                minWidth: "x1hqenl9",
                paddingTop: "x192rfv7",
                paddingBottom: "x13jxccy",
                paddingInlineStart: "x1rcnc7e",
                paddingInlineEnd: "x1e7pf15",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            rootDense: {
                minWidth: "xktpd3l",
                $$css: !0
            },
            rootFullWidth: {
                width: "xh8yej3",
                $$css: !0
            },
            toastContentDefaultLayout: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexDirection: "x1q0g3np",
                flexGrow: "x1iyjqo2",
                $$css: !0
            },
            toastContentVerticalLayout: {
                alignItems: "x1cy8zhl",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                $$css: !0
            }
        };

    function p(e) {
        var t, n, a, i, l, u = e.action,
            p = e.addOnStart,
            _ = e.closeButton,
            f = e.density,
            g = e.linkWrapper,
            h = e.message,
            y = e.offsetStyles,
            C = e.onDismiss,
            b = e.size,
            v = b === void 0 ? "full-width" : b,
            S = e.testid,
            R = e.themeConfigOverride,
            L = e.toastRef,
            E = e.useInvertedDisplayMode,
            k = E === void 0 ? !0 : E,
            I = e.useVerticalLayout,
            T = I === void 0 ? !1 : I,
            D = e.variant,
            x = c(),
            $ = d(function() {
                return u != null ? {} : {
                    "aria-atomic": !0,
                    role: "alert"
                }
            }, [u]),
            P = u != null ? s.jsx(r("BaseView.react"), {
                xstyle: [m.item, D == null || (t = D.xstyleConfig) == null ? void 0 : t.item],
                children: u.element != null ? u.element : u.labelRenderer && s.jsx(r("BaseInlinePressable.react"), {
                    onPress: function(t) {
                        C(), u.onPress(t)
                    },
                    testid: void 0,
                    xstyle: m.link,
                    children: u.labelRenderer(u.label)
                })
            }) : null,
            N = s.jsxs(s.Fragment, {
                children: [p != null && s.jsx(r("BaseView.react"), {
                    xstyle: [m.item, D == null || (n = D.xstyleConfig) == null ? void 0 : n.item],
                    children: p
                }), s.jsxs(r("BaseView.react"), {
                    xstyle: [v === "full-width" && m.rootFullWidth, f === "dense" && m.rootDense, T ? m.toastContentVerticalLayout : m.toastContentDefaultLayout],
                    children: [s.jsx(r("BaseView.react"), babelHelpers.extends({
                        xstyle: [m.item, m.itemText, D == null || (a = D.xstyleConfig) == null ? void 0 : a.item]
                    }, $, {
                        children: h({
                            toastMessageId: x
                        })
                    })), P != null && (o("basePushToast").passesNewToastAPIGK() ? P : s.jsx(r("XPlatReactFocusRegion.react"), {
                        autoFocusQuery: o("focusScopeQueries").tabbableScopeQuery,
                        children: P
                    }))]
                }), !!_ && s.jsx(r("BaseView.react"), {
                    xstyle: [m.item, D == null || (i = D.xstyleConfig) == null ? void 0 : i.item],
                    children: _
                })]
            });
        return N = g != null ? g(N) : N, s.jsx(r("BaseToastContentWrapper.react"), {
            ariaLabelledBy: u != null && o("basePushToast").passesNewToastAPIGK ? x : void 0,
            ref: L,
            role: o("basePushToast").passesNewToastAPIGK() && (u != null || _) ? "dialog" : void 0,
            testid: void 0,
            themeConfig: R,
            useInvertedDisplayMode: k,
            xstyle: [m.root, v === "full-width" && m.rootFullWidth, f === "dense" && m.rootDense, y, D == null || (l = D.xstyleConfig) == null ? void 0 : l.container],
            children: N
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)