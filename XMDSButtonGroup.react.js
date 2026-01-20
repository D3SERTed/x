__d("XMDSButtonGroup.react", ["BaseRow.react", "BaseRowItem.react", "XMDSButton.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["testid"],
        u = ["ref"],
        c = ["testid", "type"],
        d, m = d || (d = o("react")),
        p = {
            containerNegativeMargin: {
                marginTop: "xifccgj",
                marginInlineEnd: "x1ws5yxj",
                marginBottom: "x4cne27",
                marginInlineStart: "xw01apr",
                $$css: !0
            },
            itemSpacing: {
                paddingTop: "x1yrsyyn",
                paddingInlineEnd: "x1icxu4v",
                paddingBottom: "x10b6aqq",
                paddingInlineStart: "x25sj25",
                $$css: !0
            },
            resetFlexBasis: {
                flexBasis: "xdl72j9",
                $$css: !0
            },
            stacked: {
                minWidth: "xgqtt45",
                $$css: !0
            }
        };

    function _(t) {
        var n = t.align,
            o = n === void 0 ? "justify" : n,
            a = t.direction,
            i = a === void 0 ? "forward" : a,
            l = t.expanding,
            d = l === void 0 ? !1 : l,
            _ = t.showSecondaryLabelButtonOnly,
            f = _ === void 0 ? !1 : _,
            g = t.size,
            h = t.stacking,
            y = h === void 0 ? "auto" : h,
            C = t.verticalAlign,
            b = t.widthMode,
            v = b === void 0 ? "flexible" : b,
            S = t.wrap,
            R = S === void 0 ? "none" : S,
            L = t.xstyle,
            E = t.primary,
            k = t.secondary,
            I = t.secondaryIcon,
            T = t.secondaryIconGroup,
            D = [],
            x = [],
            $ = y === "always",
            P = $ ? "forward" : y === "never" ? "none" : R,
            N = [p.itemSpacing, $ && p.stacked],
            M = null;
        if (E != null) {
            var w = E.ref,
                A = babelHelpers.objectWithoutPropertiesLoose(E, e),
                F = A.testid,
                O = babelHelpers.objectWithoutPropertiesLoose(A, s);
            M = m.jsx(r("XMDSButton.react"), babelHelpers.extends({}, A, {
                ref: w,
                size: g,
                widthMode: v
            })), D.push({
                hidden: m.jsx(r("XMDSButton.react"), babelHelpers.extends({}, O, {
                    disabled: !0,
                    size: g,
                    widthMode: v
                })),
                visible: M
            })
        }
        if (k != null) {
            var B = k.ref,
                W = babelHelpers.objectWithoutPropertiesLoose(k, u),
                q = W.testid,
                U = W.type,
                V = babelHelpers.objectWithoutPropertiesLoose(W, c),
                H = {
                    hidden: m.jsx(r("XMDSButton.react"), babelHelpers.extends({}, V, {
                        disabled: !0,
                        size: g,
                        type: U != null ? U : "secondary",
                        widthMode: v
                    })),
                    visible: m.jsx(r("XMDSButton.react"), babelHelpers.extends({}, W, {
                        ref: B,
                        size: g,
                        type: U != null ? U : "secondary",
                        widthMode: v
                    }))
                };
            i === "forward" && R === "backward" && !$ ? D.unshift(H) : D.push(H)
        } else if (I != null) x.push(m.jsx(r("BaseRowItem.react"), {
            xstyle: N,
            children: m.jsx(r("XMDSButton.react"), babelHelpers.extends({}, I, {
                labelIsHidden: !0,
                size: g,
                type: "secondary",
                widthMode: v
            }))
        }, "secondary-icon"));
        else if (T != null) {
            var G = T.primaryIcon,
                z = T.secondaryIcon;
            G != null && x.push(m.jsx(r("BaseRowItem.react"), {
                xstyle: N,
                children: m.jsx(r("XMDSButton.react"), babelHelpers.extends({}, G, {
                    labelIsHidden: !0,
                    size: g,
                    type: "secondary",
                    widthMode: v
                }))
            }, "secondary-icon-1")), z != null && x.push(m.jsx(r("BaseRowItem.react"), {
                xstyle: N,
                children: m.jsx(r("XMDSButton.react"), babelHelpers.extends({}, z, {
                    labelIsHidden: !0,
                    size: g,
                    type: "secondary",
                    widthMode: v
                }))
            }, "secondary-icon-2"))
        }
        var j = D.map(function(e, t) {
                return m.jsx(r("BaseRowItem.react"), {
                    expanding: o === "justify" && v !== "constrained",
                    xstyle: [p.resetFlexBasis, N],
                    children: D.map(function(e, n) {
                        return m.jsx(m.Fragment, {
                            children: t !== n ? v === "constrained" ? null : m.jsx("div", {
                                "aria-hidden": !0,
                                className: "xqtp20y xlshs6z",
                                children: e.hidden
                            }) : e.visible
                        }, n)
                    })
                }, t)
            }),
            K = M != null ? m.jsx(r("BaseRowItem.react"), {
                expanding: o === "justify",
                xstyle: [p.resetFlexBasis, N],
                children: M
            }, "primary") : null,
            Q = [K].concat(x),
            X = D.length === 2 || f;
        return m.jsx(r("BaseRow.react"), {
            align: o,
            direction: i,
            expanding: d,
            verticalAlign: C,
            wrap: P,
            xstyle: [L, p.containerNegativeMargin],
            children: X ? j : Q
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)