__d("FDSListCellImpl_Old.react", ["BaseDivider.react", "BaseIsDecorativeContext", "BaseListCell.react", "CometListCellContext", "CometRowContext", "CometRowItem.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["action", "addOnBottom", "addOnBottomResponsive", "addOnEnd", "addOnEndVerticalAlign", "addOnFooter", "addOnStart", "addOnStartMarginTop", "addOnStartVerticalAlign", "content", "contentId", "disabled", "hasBottomDivider", "level", "nestedSpacing", "ref", "testid"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            addOnStartMargin: {
                marginTop: "x1rdy4ex",
                $$css: !0
            }
        },
        m = {
            0: {
                $$css: !0
            },
            4: {
                paddingInlineEnd: "x11lfxj5",
                paddingInlineStart: "x135b78x",
                $$css: !0
            },
            8: {
                paddingInlineEnd: "xf159sx",
                paddingInlineStart: "xmzvs34",
                $$css: !0
            },
            12: {
                paddingInlineEnd: "xpdmqnj",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            16: {
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            }
        },
        p = {
            0: {
                $$css: !0
            },
            4: {
                paddingBottom: "xjkvuk6",
                paddingTop: "x1iorvi4",
                rowGap: "x1r0jzty",
                $$css: !0
            },
            8: {
                paddingBottom: "xwib8y2",
                paddingTop: "x1y1aw1k",
                rowGap: "x3pnbk8",
                $$css: !0
            },
            12: {
                paddingBottom: "xsag5q8",
                paddingTop: "xz9dl7a",
                rowGap: "xp1r0qw",
                $$css: !0
            },
            16: {
                paddingBottom: "x1l90r2v",
                paddingTop: "xyamay9",
                rowGap: "xgpatz3",
                $$css: !0
            }
        },
        _ = {
            0: {
                $$css: !0
            },
            4: {
                marginInlineEnd: "x11lt19s",
                marginInlineStart: "xe9ewy2",
                $$css: !0
            },
            8: {
                marginInlineEnd: "x1lxpwgx",
                marginInlineStart: "x165d6jo",
                $$css: !0
            },
            12: {
                marginInlineEnd: "x1ws5yxj",
                marginInlineStart: "xw01apr",
                $$css: !0
            },
            16: {
                marginInlineEnd: "x1w5wx5t",
                marginInlineStart: "x1qfufaz",
                $$css: !0
            },
            24: {
                marginInlineEnd: "xbcz3fp",
                marginInlineStart: "x18xomjl",
                $$css: !0
            },
            32: {
                marginInlineEnd: "xd9ej83",
                marginInlineStart: "x162z183",
                $$css: !0
            }
        },
        f = {
            0: {
                $$css: !0
            },
            4: {
                marginBottom: "xmgb6t1",
                marginTop: "x1kgmq87",
                minHeight: "x1wxaq2x",
                $$css: !0
            },
            8: {
                marginBottom: "x4vbgl9",
                marginTop: "x1rdy4ex",
                minHeight: "x1wiwyrm",
                $$css: !0
            },
            12: {
                marginBottom: "x4cne27",
                marginTop: "xifccgj",
                minHeight: "xbktkl8",
                $$css: !0
            },
            16: {
                marginBottom: "x1wsgfga",
                marginTop: "x9otpla",
                minHeight: "x879a55",
                $$css: !0
            },
            24: {
                marginInlineEnd: "xbcz3fp",
                marginInlineStart: "x18xomjl",
                $$css: !0
            },
            32: {
                marginInlineEnd: "xd9ej83",
                marginInlineStart: "x162z183",
                $$css: !0
            }
        };

    function g(t) {
        var n = t.action,
            o = t.addOnBottom,
            a = t.addOnBottomResponsive,
            i = a === void 0 ? !1 : a,
            l = t.addOnEnd,
            s = t.addOnEndVerticalAlign,
            g = t.addOnFooter,
            h = t.addOnStart,
            y = t.addOnStartMarginTop,
            C = t.addOnStartVerticalAlign,
            b = t.content,
            v = t.contentId,
            S = t.disabled,
            R = t.hasBottomDivider,
            L = R === void 0 ? !1 : R,
            E = t.level,
            k = E === void 0 ? 3 : E,
            I = t.nestedSpacing,
            T = t.ref,
            D = t.testid,
            x = babelHelpers.objectWithoutPropertiesLoose(t, e),
            $ = x.contentPaddingHorizontal,
            P = $ === void 0 ? 0 : $,
            N = x.paddingVertical,
            M = N === void 0 ? 12 : N,
            w = x.spacingHorizontal,
            A = w === void 0 ? 12 : w,
            F = x.spacingVertical,
            O = F === void 0 ? 12 : F,
            B = x.verticalAlign,
            W = B === void 0 ? "center" : B,
            q = c(function() {
                return {
                    disabled: S,
                    level: k
                }
            }, [S, k]),
            U = c(function() {
                return {
                    spacingHorizontal: A,
                    spacingVertical: O
                }
            }, [A, O]);
        return u.jsx(r("CometListCellContext").Provider, {
            value: q,
            children: u.jsx(r("CometRowContext").Provider, {
                value: U,
                children: u.jsxs(r("BaseIsDecorativeContext").Provider, {
                    value: !0,
                    children: [u.jsx(r("BaseListCell.react"), {
                        action: n,
                        addOnBottom: o != null ? u.jsx(r("CometRowItem.react"), {
                            children: o
                        }) : void 0,
                        addOnBottomResponsive: i,
                        addOnEnd: l != null ? u.jsx(r("CometRowItem.react"), {
                            verticalAlign: s,
                            children: l
                        }) : void 0,
                        addOnEndVerticalAlign: s,
                        addOnFooter: g,
                        addOnStart: h != null ? u.jsx(r("CometRowItem.react"), {
                            verticalAlign: C,
                            xstyle: y !== 0 && d.addOnStartMargin,
                            children: h
                        }) : void 0,
                        addOnStartVerticalAlign: C,
                        content: u.jsx(r("CometRowItem.react"), {
                            children: b
                        }),
                        contentId: v,
                        nestedSpacing: I,
                        ref: T,
                        testid: void 0,
                        verticalAlign: W,
                        xstyle: [m[P], p[M], _[A], f[O]]
                    }), L && u.jsx(r("BaseDivider.react"), {})]
                })
            })
        })
    }
    g.displayName = g.name + " [from " + i.id + "]", l.default = g
}), 98)