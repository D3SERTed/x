__d("FDSButtonGroup.react", ["CometFocusTableContext", "CometRow.react", "CometRowItem.react", "FDSButton.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "testid"],
        s = ["ref", "testid"],
        u, c = u || (u = o("react")),
        d = u.useContext,
        m = {
            resetFlexBasis: {
                flexBasis: "xdl72j9",
                $$css: !0
            }
        },
        p = "secondary";

    function _(e) {
        var t = d(r("CometFocusTableContext")),
            n = t.FocusCell,
            o = e.children;
        return n != null ? c.jsx(n, {
            children: o
        }) : o
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(t) {
        var n = t.align,
            o = n === void 0 ? "justify" : n,
            a = t.direction,
            i = a === void 0 ? "forward" : a,
            l = t.expanding,
            u = l === void 0 ? !1 : l,
            d = t.paddingHorizontal,
            f = t.paddingTop,
            g = t.paddingVertical,
            h = t.primary,
            y = t.secondary,
            C = t.secondaryIcon,
            b = t.secondaryIconGroup,
            v = t.size,
            S = t.verticalAlign,
            R = t.wrap,
            L = R === void 0 ? "none" : R,
            E = [],
            k = [],
            I = null;
        if (h != null) {
            var T = h.ref,
                D = h.testid,
                x = babelHelpers.objectWithoutPropertiesLoose(h, e);
            I = c.jsx(_, {
                children: c.jsx(r("FDSButton.react"), babelHelpers.extends({}, x, {
                    ref: T,
                    size: v,
                    testid: void 0
                }))
            }), E.push({
                hidden: c.jsx(r("FDSButton.react"), babelHelpers.extends({}, x, {
                    disabled: !0,
                    padding: "normal",
                    size: v
                })),
                visible: I
            })
        }
        if (y != null) {
            var $ = y.ref,
                P = y.testid,
                N = babelHelpers.objectWithoutPropertiesLoose(y, s);
            E.push({
                hidden: c.jsx(r("FDSButton.react"), babelHelpers.extends({}, N, {
                    disabled: !0,
                    padding: "normal",
                    size: v,
                    type: "secondary"
                })),
                visible: c.jsx(_, {
                    children: c.jsx(r("FDSButton.react"), babelHelpers.extends({}, N, {
                        ref: $,
                        size: v,
                        testid: void 0,
                        type: "secondary"
                    }))
                })
            })
        } else if (C != null) {
            var M;
            k.push(c.jsx(r("CometRowItem.react"), {
                children: c.jsx(_, {
                    children: c.jsx(r("FDSButton.react"), babelHelpers.extends({}, C, {
                        labelIsHidden: !0,
                        size: v,
                        type: (M = C.type) != null ? M : p
                    }))
                })
            }, "secondary-icon"))
        } else if (b != null) {
            var w, A, F = b.primaryIcon,
                O = b.secondaryIcon;
            k.push(c.jsx(r("CometRowItem.react"), {
                children: c.jsx(_, {
                    children: c.jsx(r("FDSButton.react"), babelHelpers.extends({}, F, {
                        labelIsHidden: !0,
                        size: v,
                        type: (w = F.type) != null ? w : p
                    }))
                })
            }, "secondary-icon-1"), c.jsx(r("CometRowItem.react"), {
                children: c.jsx(_, {
                    children: c.jsx(r("FDSButton.react"), babelHelpers.extends({}, O, {
                        labelIsHidden: !0,
                        size: v,
                        type: (A = O.type) != null ? A : p
                    }))
                })
            }, "secondary-icon-2"))
        }
        var B = E.map(function(e, t) {
                return c.jsx(r("CometRowItem.react"), {
                    expanding: o === "justify",
                    xstyle: m.resetFlexBasis,
                    children: E.map(function(e, n) {
                        return c.jsx(c.Fragment, {
                            children: t !== n ? c.jsx("div", {
                                "aria-hidden": !0,
                                className: "xqtp20y x6ikm8r x10wlt62 xlshs6z",
                                children: e.hidden
                            }) : e.visible
                        }, n)
                    })
                }, t)
            }),
            W = I != null ? c.jsx(r("CometRowItem.react"), {
                expanding: o === "justify",
                xstyle: m.resetFlexBasis,
                children: I
            }, "primary") : null,
            q = [W].concat(k),
            U = E.length === 2,
            V = U || I == null ? B : q,
            H = i === "forward" ? V : V.reverse();
        return c.jsx(r("CometRow.react"), {
            align: o,
            expanding: u,
            paddingHorizontal: d,
            paddingTop: f,
            paddingVertical: g,
            spacing: 8,
            verticalAlign: S,
            wrap: L,
            children: H
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)