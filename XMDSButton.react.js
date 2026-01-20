__d("XMDSButton.react", ["BaseStyledButton.react", "XMDSButtonSpinnerContainer.react", "XMDSSpinner.react", "XMDSText.react", "XMDSTooltip.react", "react", "useCDSButtonSpinner", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["addOnEnd", "addOnStart", "contentXstyle", "disabled", "label", "labelIsHidden", "linkProps", "loading", "onPress", "ref", "resetFocusAfterLoading", "size", "testid", "tooltip", "tooltipPosition", "type", "widthMode", "xstyle"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useMemo,
        m = c.useRef,
        p = c.useState,
        _ = {
            button: {
                borderStartStartRadius: "x21tfra",
                borderStartEndRadius: "x1inkh0v",
                borderEndEndRadius: "xdmlb9z",
                borderEndStartRadius: "x99u3i8",
                $$css: !0
            },
            container: {
                display: "x3nfvp2",
                position: "x1n2onr6",
                $$css: !0
            },
            disabled: {
                opacity: "xti2d7y",
                $$css: !0
            },
            onMedia: {
                backgroundColor: "xrmyhay",
                $$css: !0
            },
            pressed: {
                opacity: "x1ks1olk",
                $$css: !0
            },
            primary: {
                backgroundColor: "xtvsq51",
                $$css: !0
            },
            primaryDestructive: {
                backgroundColor: "x1ejdgk5",
                $$css: !0
            },
            primaryOnMedia: {
                backgroundColor: "xyyilqk",
                $$css: !0
            },
            secondary: {
                backgroundColor: "x1qhmfi1",
                borderTopColor: "x1s9qjmn",
                borderInlineEndColor: "x71vvrb",
                borderBottomColor: "x7gj0x1",
                borderInlineStartColor: "x167l43f",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                $$css: !0
            },
            secondaryDestructive: {
                backgroundColor: "x1a4om8m",
                borderTopColor: "xlyiply",
                borderInlineEndColor: "xmfhr8w",
                borderBottomColor: "x4vss3y",
                borderInlineStartColor: "xbsyyi8",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                $$css: !0
            },
            secondaryEmphasized: {
                backgroundColor: "x1qhmfi1",
                borderTopColor: "x12ezzi8",
                borderInlineEndColor: "xk7q072",
                borderBottomColor: "x7uw254",
                borderInlineStartColor: "x1xjjfxs",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                $$css: !0
            },
            secondaryOnMedia: {
                backgroundColor: "x1f4ngb1",
                $$css: !0
            },
            sizeLarge: {
                borderStartStartRadius: "xqbgfmv",
                borderStartEndRadius: "xbe3n85",
                borderEndEndRadius: "x7a1id4",
                borderEndStartRadius: "x1d9i5bo",
                height: "x1xila8y",
                paddingInlineStart: "x1bumbmr",
                paddingInlineEnd: "xc8cyl1",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sizeLargeWithAddOnEnd: {
                paddingInlineEnd: "xyauj1b",
                $$css: !0
            },
            sizeLargeWithAddOnStart: {
                paddingInlineStart: "xd4mpni",
                $$css: !0
            },
            sizeMedium: {
                borderStartStartRadius: "xj9xf8b",
                borderStartEndRadius: "xku6xm2",
                borderEndEndRadius: "x1ctn6jl",
                borderEndStartRadius: "xf0qvnx",
                height: "xp88ac2",
                paddingInlineStart: "x185berc",
                paddingInlineEnd: "x5ujcfi",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sizeMediumWithAddOnEnd: {
                paddingInlineEnd: "x1drw3yx",
                $$css: !0
            },
            sizeMediumWithAddOnStart: {
                paddingInlineStart: "x31k296",
                $$css: !0
            },
            sizeSmall: {
                borderStartStartRadius: "x5zhcno",
                borderStartEndRadius: "x183u03e",
                borderEndEndRadius: "x1l1h38j",
                borderEndStartRadius: "x1sek5qj",
                height: "xhiysgs",
                paddingInlineStart: "xlff4si",
                paddingInlineEnd: "x1pkuq60",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            sizeSmallWithAddOnEnd: {
                paddingInlineEnd: "x1twhhy7",
                $$css: !0
            },
            sizeSmallWithAddOnStart: {
                paddingInlineStart: "xjc8h4x",
                $$css: !0
            },
            text: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            },
            textWhileLoading: {
                opacity: "xg01cxk",
                $$css: !0
            },
            widthModeConstrained: {
                width: "x14atkfc",
                $$css: !0
            },
            widthModeFlexible: {
                width: "xh8yej3",
                $$css: !0
            }
        },
        f = {
            "on-media": {
                iconColor: "secondary-button",
                spinnerColor: "secondary-button",
                textColor: "secondaryButtonText"
            },
            primary: {
                iconColor: "primary-button",
                spinnerColor: "primary-button",
                textColor: "primaryButtonText"
            },
            primaryDestructive: {
                iconColor: "primary-destructive-button",
                spinnerColor: "primary-button",
                textColor: "primaryButtonText"
            },
            primaryOnMedia: {
                iconColor: "primary-on-media-button",
                spinnerColor: "primary-on-media-button",
                textColor: "primaryOnMediaButtonText"
            },
            secondary: {
                iconColor: "secondary-button",
                spinnerColor: "secondary-button",
                textColor: "secondaryButtonText"
            },
            secondaryDestructive: {
                iconColor: "secondary-destructive-button",
                spinnerColor: "secondary-button",
                textColor: "secondaryDestructiveButtonText"
            },
            secondaryEmphasized: {
                iconColor: "blueLink",
                spinnerColor: "blueLink",
                textColor: "blueLink"
            },
            secondaryOnMedia: {
                iconColor: "secondary-on-media-button",
                spinnerColor: "secondary-on-media-button",
                textColor: "secondaryOnMediaButtonText"
            },
            text: {
                iconColor: "primary",
                spinnerColor: "secondary-button",
                textColor: "primaryText"
            },
            textEmphasized: {
                iconColor: "blueLink",
                spinnerColor: "blueLink",
                textColor: "blueLink"
            }
        },
        g = {
            large: "primaryLabel",
            medium: "secondaryLabel",
            small: "tertiaryLabel"
        };

    function h(t) {
        var n = t.addOnEnd,
            a = t.addOnStart,
            i = t.contentXstyle,
            l = t.disabled,
            s = l === void 0 ? !1 : l,
            c = t.label,
            h = t.labelIsHidden,
            y = h === void 0 ? !1 : h,
            C = t.linkProps,
            b = t.loading,
            v = b === void 0 ? !1 : b,
            S = t.onPress,
            R = t.ref,
            L = t.resetFocusAfterLoading,
            E = L === void 0 ? !1 : L,
            k = t.size,
            I = k === void 0 ? "medium" : k,
            T = t.testid,
            D = t.tooltip,
            x = t.tooltipPosition,
            $ = t.type,
            P = $ === void 0 ? "primary" : $,
            N = t.widthMode,
            M = N === void 0 ? "flexible" : N,
            w = t.xstyle,
            A = babelHelpers.objectWithoutPropertiesLoose(t, e),
            F = f[P],
            O = F.iconColor,
            B = F.spinnerColor,
            W = F.textColor,
            q = {
                color: O,
                size: 16
            },
            U = {
                color: B,
                size: 24
            },
            V = g[I],
            H = p(!1),
            G = H[0],
            z = H[1],
            j = m(null),
            K = r("useMergeRefs")(R, j),
            Q = o("useCDSButtonSpinner").useCDSButtonSpinner(j, v, E),
            X = Q.handleContainerBlur,
            Y = Q.handleContainerFocus,
            J = Q.spinnerRef,
            Z = n != null ? u.jsx("div", babelHelpers.extends({}, {
                0: {},
                1: {
                    className: "xg01cxk"
                }
            } [!!v << 0], {
                children: n({
                    iconProps: q,
                    spinnerProps: U
                })
            })) : null,
            ee = a != null ? u.jsx("div", babelHelpers.extends({}, {
                0: {},
                1: {
                    className: "xg01cxk"
                }
            } [!!v << 0], {
                children: a({
                    iconProps: q
                })
            })) : null,
            te = function() {
                return A["aria-label"] != null ? A["aria-label"] : y ? c : void 0
            },
            ne = d(function() {
                if (ee != null && c != null && !y) {
                    if (I === "small") return _.sizeSmallWithAddOnStart;
                    if (I === "medium") return _.sizeMediumWithAddOnStart;
                    if (I === "large") return _.sizeLargeWithAddOnStart
                }
            }, [ee, c, y, I]),
            re = d(function() {
                if (Z != null) {
                    if (I === "small") return _.sizeSmallWithAddOnEnd;
                    if (I === "medium") return _.sizeMediumWithAddOnEnd;
                    if (I === "large") return _.sizeLargeWithAddOnEnd
                }
            }, [Z, I]),
            oe = u.jsxs("div", babelHelpers.extends({}, {
                0: {
                    className: "x3nfvp2 x1n2onr6"
                },
                2: {
                    className: "x3nfvp2 x1n2onr6 xh8yej3"
                },
                1: {
                    className: "x3nfvp2 x1n2onr6 x14atkfc"
                },
                3: {
                    className: "x3nfvp2 x1n2onr6 x14atkfc"
                }
            } [(M === "flexible") << 1 | (M === "constrained") << 0], {
                onBlur: X,
                onFocus: Y,
                children: [v ? u.jsx(r("XMDSButtonSpinnerContainer.react"), {
                    children: u.jsx(r("XMDSSpinner.react"), {
                        color: B,
                        ref: J,
                        size: I === "large" ? 24 : 16
                    })
                }) : null, u.jsx(r("BaseStyledButton.react"), babelHelpers.extends({}, A, {
                    addOnEnd: Z,
                    addOnStart: ee,
                    "aria-label": te(),
                    content: c && !y ? u.jsx(r("XMDSText.react"), {
                        color: W,
                        maxLines: 1,
                        textStyle: V,
                        xstyle: v && _.textWhileLoading,
                        children: c
                    }) : null,
                    contentXstyle: [_.button, P === "primary" && _.primary, P === "secondary" && _.secondary, P === "primaryDestructive" && _.primaryDestructive, P === "primaryOnMedia" && _.primaryOnMedia, P === "secondaryDestructive" && _.secondaryDestructive, P === "secondaryEmphasized" && _.secondaryEmphasized, P === "secondaryOnMedia" && _.secondaryOnMedia, P === "on-media" && _.onMedia, P === "text" && _.text, P === "textEmphasized" && _.text, I === "small" && _.sizeSmall, I === "medium" && _.sizeMedium, I === "large" && _.sizeLarge, G && _.pressed, s && _.disabled, ne, re, i],
                    disabled: s || v,
                    linkProps: C,
                    onPress: S,
                    onPressIn: function() {
                        return z(!0)
                    },
                    onPressOut: function() {
                        return z(!1)
                    },
                    overlayPressedStyle: _.pressed,
                    padding: "normal",
                    ref: K,
                    role: C != null ? "link" : "button",
                    size: I,
                    testid: void 0,
                    xstyle: w
                }))]
            }));
        return D != null ? u.jsx(r("XMDSTooltip.react"), {
            position: x,
            tooltip: D,
            children: oe
        }) : oe
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)