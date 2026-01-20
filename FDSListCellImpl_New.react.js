__d("FDSListCellImpl_New.react", ["BaseDivider.react", "BaseIsDecorativeContext", "BaseListCell.react", "BaseListCellFDSVariants", "CometListCellContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["action", "addOnBottom", "addOnBottomResponsive", "addOnEnd", "addOnEndVerticalAlign", "addOnFooter", "addOnStart", "addOnStartMarginTop", "addOnStartVerticalAlign", "content", "contentId", "disabled", "hasBottomDivider", "level", "nestedSpacing", "ref", "testid"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            paddingLeft: "",
            paddingRight: "",
            $$css: !0
        },
        m = {
            marginInlineStart: "x1svr5r5",
            marginInlineEnd: "x1py1tus",
            marginLeft: "",
            marginRight: "",
            $$css: !0
        },
        p = {
            marginTop: "xm2jpb4",
            marginBottom: "xiehhov",
            minHeight: "x82snj4",
            $$css: !0
        },
        _ = {
            paddingInlineStart: "x1tr5nd9",
            paddingInlineEnd: "x3su7b9",
            paddingLeft: "",
            paddingRight: "",
            $$css: !0
        },
        f = {
            paddingTop: "x12pbpz1",
            paddingBottom: "x1gtkyd9",
            $$css: !0
        },
        g = {
            addOnStartMargin: {
                marginTop: "x1rdy4ex",
                $$css: !0
            },
            rootPaddingBlock: function(t) {
                return [{
                    paddingTop: t != null ? "x12pbpz1" : t,
                    paddingBottom: t != null ? "x1gtkyd9" : t,
                    $$css: !0
                }, {
                    "--x-paddingBlock": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t)
                }]
            },
            rootPaddingInline: function(t) {
                return [d, {
                    paddingInlineStart: t != null ? "x1tr5nd9" : t,
                    paddingInlineEnd: t != null ? "x3su7b9" : t,
                    $$css: !0
                }, {
                    "--x-paddingInline": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t)
                }]
            },
            rootRowGap: function(t) {
                return [{
                    rowGap: t != null ? "x1r8uycs" : t,
                    $$css: !0
                }, {
                    "--x-rowGap": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t)
                }]
            },
            rootSpacingHorizontal: function(t) {
                return [m, {
                    "--x-marginInline": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(-t / 2)
                }]
            },
            rootSpacingVertical: function(t) {
                return [p, {
                    "--x-marginBlock": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(-t / 2),
                    "--x-minHeight": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(44 + t)
                }]
            },
            spacingHorizontal: function(t) {
                return [_, {
                    "--x-paddingInline": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t / 2)
                }]
            },
            spacingVertical: function(t) {
                return [f, {
                    "--x-paddingBlock": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t / 2)
                }]
            }
        };

    function h(t) {
        var n, a, i, l, s, d = t.action,
            m = t.addOnBottom,
            p = t.addOnBottomResponsive,
            _ = p === void 0 ? !1 : p,
            f = t.addOnEnd,
            h = t.addOnEndVerticalAlign,
            y = t.addOnFooter,
            C = t.addOnStart,
            b = t.addOnStartMarginTop,
            v = t.addOnStartVerticalAlign,
            S = t.content,
            R = t.contentId,
            L = t.disabled,
            E = t.hasBottomDivider,
            k = E === void 0 ? !1 : E,
            I = t.level,
            T = I === void 0 ? 3 : I,
            D = t.nestedSpacing,
            x = t.ref,
            $ = t.testid,
            P = babelHelpers.objectWithoutPropertiesLoose(t, e),
            N = P.contentPaddingHorizontal,
            M = P.paddingVertical,
            w = P.spacingHorizontal,
            A = P.spacingVertical,
            F = P.verticalAlign,
            O = F === void 0 ? "center" : F,
            B = c(function() {
                return {
                    disabled: L,
                    level: T
                }
            }, [L, T]),
            W = [w != null && g.spacingHorizontal(w), A != null && g.spacingVertical(A)],
            q = {
                addOnBottomResponsive: _ != null ? _ : o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.addOnBottomResponsive,
                addOnEndVerticalAlign: h != null ? h : o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.addOnEndVerticalAlign,
                addOnStartVerticalAlign: v != null ? v : o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.addOnStartVerticalAlign,
                nestedSpacing: D != null ? D : o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.nestedSpacing,
                verticalAlign: O != null ? O : o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.verticalAlign,
                xstyleConfig: {
                    addOnBottom: [(n = o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.xstyleConfig) == null ? void 0 : n.addOnBottom, W],
                    addOnEnd: [(a = o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.xstyleConfig) == null ? void 0 : a.addOnEnd, W],
                    addOnStart: [(i = o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.xstyleConfig) == null ? void 0 : i.addOnStart, W, b !== 0 && g.addOnStartMargin],
                    content: [(l = o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.xstyleConfig) == null ? void 0 : l.content, W],
                    root: [(s = o("BaseListCellFDSVariants").BaseListCellFDSDefaultVariant.xstyleConfig) == null ? void 0 : s.root, N != null && g.rootPaddingInline(N), M != null && g.rootPaddingBlock(M), M != null && g.rootRowGap(M), w != null && g.rootSpacingHorizontal(w), A != null && g.rootSpacingVertical(A)]
                }
            };
        return u.jsx(r("CometListCellContext").Provider, {
            value: B,
            children: u.jsxs(r("BaseIsDecorativeContext").Provider, {
                value: !0,
                children: [u.jsx(r("BaseListCell.react"), {
                    action: d,
                    addOnBottom: m,
                    addOnEnd: f,
                    addOnFooter: y,
                    addOnStart: C,
                    content: S,
                    contentId: R,
                    ref: x,
                    testid: void 0,
                    variant: q
                }), k && u.jsx(r("BaseDivider.react"), {})]
            })
        })
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)