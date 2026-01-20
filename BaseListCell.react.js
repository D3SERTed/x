__d("BaseListCell.react", ["BaseRow.react", "BaseRowItem.react", "CometCompositeStructureContext", "Locale", "XPlatReactEnvironment", "getItemRoleFromCompositeRole", "react", "react-strict-dom", "reactStrictDOMRoleFromAriaRole"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = o("react")),
        c = s.useContext,
        d = {
            bottomAddOn: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                $$css: !0
            },
            bottomAddOnResponsive: {
                flexGrow: "x1iyjqo2",
                $$css: !0
            },
            marginInlineEnd: function(t) {
                return [{
                    marginInlineEnd: t != null ? "x1c9tiao" : t,
                    $$css: !0
                }, {
                    "--x-marginInlineEnd": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t)
                }]
            },
            marginInlineStart: function(t) {
                return [{
                    marginInlineStart: t != null ? "x4lel18" : t,
                    $$css: !0
                }, {
                    "--x-marginInlineStart": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t)
                }]
            },
            textContent: {
                flexGrow: "x1iyjqo2",
                $$css: !0
            },
            textContentContainer: {
                flexBasis: "xdl72j9",
                $$css: !0
            }
        },
        m = o("XPlatReactEnvironment").isWeb() ? {
            item: {
                display: "x78zum5",
                $$css: !0
            },
            root: {
                alignItems: "x1qjc9v5",
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                justifyContent: "xl56j7k",
                minWidth: "xeuugli",
                $$css: !0
            },
            textWithResponsiveAddOnBottom: {
                flexBasis: "x4pfjvb",
                maxWidth: "x193iq5w",
                minWidth: "x1mkiy5m",
                $$css: !0
            }
        } : {
            item: {
                display: "x78zum5",
                $$css: !0
            },
            root: {
                alignItems: "x1qjc9v5",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                justifyContent: "xl56j7k",
                minWidth: "xeuugli",
                $$css: !0
            },
            textWithResponsiveAddOnBottom: {
                flexBasis: "x4pfjvb",
                maxWidth: "xthy2uy",
                minWidth: "x1mkiy5m",
                $$css: !0
            }
        },
        p = {
            center: {
                $$css: !0
            },
            top: {
                alignSelf: "xqcrz7y",
                $$css: !0
            }
        };

    function _(t) {
        var n, a, i, l, s, _, f, g, h, y = t.ref,
            C = babelHelpers.objectWithoutPropertiesLoose(t, e),
            b = C.action,
            v = C.addOnBottom,
            S = C.addOnBottomResponsive,
            R = S === void 0 ? !1 : S,
            L = C.addOnEnd,
            E = C.addOnEndVerticalAlign,
            k = C.addOnEndXStyle,
            I = C.addOnFooter,
            T = C.addOnStart,
            D = C.addOnStartVerticalAlign,
            x = C.addOnStartXStyle,
            $ = C["aria-hidden"],
            P = $ === void 0 ? !1 : $,
            N = C["aria-label"],
            M = C["aria-labelledby"],
            w = C.content,
            A = C.contentId,
            F = C.contentVerticalAlign,
            O = F === void 0 ? "center" : F,
            B = C.contentXStyle,
            W = C.nestedSpacing,
            q = C.role,
            U = C.tabIndex,
            V = C.testid,
            H = C.variant,
            G = C.verticalAlign,
            z = G === void 0 ? "center" : G,
            j = C.xstyle,
            K = o("Locale").isRTL(),
            Q = (H == null ? void 0 : H.nestedSpacing) != null ? K ? d.marginInlineEnd(H == null ? void 0 : H.nestedSpacing) : d.marginInlineStart(H == null ? void 0 : H.nestedSpacing) : W != null ? K ? d.marginInlineEnd(W) : d.marginInlineStart(W) : void 0,
            X = r("reactStrictDOMRoleFromAriaRole")(q),
            Y = c(r("CometCompositeStructureContext")),
            J = Y.role,
            Z = r("getItemRoleFromCompositeRole")(J);
        return u.jsxs(o("react-strict-dom").html.div, {
            "aria-hidden": P ? !0 : void 0,
            "aria-label": N != null ? N : void 0,
            "aria-labelledby": N != null ? void 0 : M,
            "aria-selected": Z === "option" ? !1 : void 0,
            "data-testid": void 0,
            ref: y,
            role: X != null ? X : Z,
            style: [m.root, j, H == null || (n = H.xstyleConfig) == null ? void 0 : n.root],
            tabIndex: U,
            children: [u.jsxs(r("BaseRow.react"), {
                verticalAlign: (a = H == null ? void 0 : H.verticalAlign) != null ? a : z,
                children: [Q != null && u.jsx(r("BaseRowItem.react"), {
                    children: u.jsx(o("react-strict-dom").html.div, {
                        style: Q
                    })
                }), b != null && u.jsx(r("BaseRowItem.react"), {
                    verticalAlign: "center",
                    xstyle: m.item,
                    children: b
                }), T != null && u.jsx(r("BaseRowItem.react"), {
                    verticalAlign: (i = H == null ? void 0 : H.addOnStartVerticalAlign) != null ? i : D,
                    xstyle: [m.item, x, H == null || (l = H.xstyleConfig) == null ? void 0 : l.addOnStart],
                    children: T
                }), u.jsxs(r("BaseRow.react"), {
                    expanding: !0,
                    verticalAlign: "center",
                    wrap: "forward",
                    xstyle: [d.textContentContainer, p[O], (H == null ? void 0 : H.contentVerticalAlign) && p[H.contentVerticalAlign], B, H == null || (s = H.xstyleConfig) == null ? void 0 : s.contentContainer],
                    children: [w != null && u.jsx(r("BaseRowItem.react"), {
                        xstyle: [d.textContent, R && m.textWithResponsiveAddOnBottom, (H == null ? void 0 : H.addOnBottomResponsive) === !0 && m.textWithResponsiveAddOnBottom, H == null || (_ = H.xstyleConfig) == null ? void 0 : _.content],
                        children: A != null ? u.jsx(o("react-strict-dom").html.div, {
                            "aria-hidden": !0,
                            children: u.jsx(o("react-strict-dom").html.div, {
                                id: A,
                                children: w
                            })
                        }) : w
                    }), v != null && u.jsx(r("BaseRowItem.react"), {
                        expanding: !o("XPlatReactEnvironment").isWeb(),
                        xstyle: [d.bottomAddOn, R && d.bottomAddOnResponsive, (H == null ? void 0 : H.addOnBottomResponsive) === !0 && d.bottomAddOnResponsive, H == null || (f = H.xstyleConfig) == null ? void 0 : f.addOnBottom],
                        children: v
                    })]
                }), L != null && u.jsx(r("BaseRowItem.react"), {
                    verticalAlign: (g = H == null ? void 0 : H.addOnEndVerticalAlign) != null ? g : E,
                    xstyle: [m.item, k, H == null || (h = H.xstyleConfig) == null ? void 0 : h.addOnEnd],
                    children: L
                })]
            }), I != null && I]
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)