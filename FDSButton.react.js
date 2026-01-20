__d("FDSButton.react", ["BaseStyledButton.react", "CometGHLRenderingContext", "FDSIcon.react", "FDSText.react", "FDSTooltip.react", "asyncToGeneratorRuntime", "react", "react-strict-dom", "useCometTheme", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["addOnPrimary", "addOnSecondary", "disabled", "icon", "id", "label", "labelIsHidden", "linkProps", "onFocusIn", "onFocusOut", "onHoverIn", "onHoverOut", "onPress", "onPressIn", "onPressOut", "padding", "pressAction", "reduceEmphasis", "ref", "showDynamicHover", "size", "suppressHydrationWarning", "testid", "testOnly_pressed", "tooltip", "tooltipPosition", "type"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useContext,
        p = c.useOptimistic,
        _ = c.useRef,
        f = "x1u38n1b-B",
        g = "x1u38n1b-B",
        h = {
            contentDisabled: {
                opacity: "xuzhngd",
                $$css: !0
            },
            darkOverlay: {
                backgroundColor: "x18l40ae",
                color: "x14ctfv",
                $$css: !0
            },
            darkOverlayPressed: {
                backgroundColor: "x1lxk4cn",
                $$css: !0
            },
            disabled: {
                backgroundColor: "xwcfey6",
                $$css: !0
            },
            fadeOut: {
                opacity: "x17kgks6",
                transitionDelay: "x5w5eug",
                transitionDuration: "x1ebt8du",
                transitionProperty: "x19991ni",
                transitionTimingFunction: "x1dhq9h",
                $$css: !0
            },
            fdsOverrideBlack: {
                backgroundColor: "xal61yo",
                $$css: !0
            },
            fdsOverrideCollaborativePostCTA: {
                backgroundColor: "x14hiurz",
                mixBlendMode: "x1nor908",
                $$css: !0
            },
            fdsOverrideNegative: {
                backgroundColor: "x1ciooss",
                $$css: !0
            },
            fdsOverridePositive: {
                backgroundColor: "xv9rvxn",
                $$css: !0
            },
            overlay: {
                backgroundColor: "x14hiurz",
                $$css: !0
            },
            overlayDeemphasized: {
                backgroundColor: "x1f2gare",
                $$css: !0
            },
            overlayDeemphasizedOverlayPressed: {
                backgroundColor: "x1f2gare",
                $$css: !0
            },
            overlayDisabled: {
                backgroundColor: "x1ahlmzr",
                $$css: !0
            },
            overlayOverlayPressed: {
                backgroundColor: "xiwuv7k",
                $$css: !0
            },
            paddingIconOnly: {
                paddingInlineEnd: "x7at6mh",
                paddingInlineStart: "xkde5i4",
                $$css: !0
            },
            pendingContainer: {
                position: "x1n2onr6",
                $$css: !0
            },
            primary: {
                backgroundColor: "xtvsq51",
                $$css: !0
            },
            primaryDeemphasized: {
                backgroundColor: "x1hr4nm9",
                $$css: !0
            },
            primaryDeemphasizedOverlayPressed: {
                backgroundColor: "x18z898i",
                $$css: !0
            },
            primaryOverlayPressed: {
                backgroundColor: "x1iutvsz",
                $$css: !0
            },
            secondary: {
                backgroundColor: "x1qhmfi1",
                $$css: !0
            },
            secondaryDeemphasized: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            },
            secondaryDeemphasizedOverlayPressed: {
                backgroundColor: "x18z898i",
                $$css: !0
            },
            secondaryOverlayPressed: {
                backgroundColor: "x1iutvsz",
                $$css: !0
            },
            shimmerOverlay: {
                animationDuration: "x1m9vv7p",
                animationIterationCount: "xa4qsjk",
                animationName: "x106wr5q x16y9qdo",
                animationTimingFunction: "x1esw782",
                backgroundImage: "xxdcsk3 x189605d",
                backgroundRepeat: "xiy17q3",
                backgroundSize: "xakli9p",
                bottom: "x1ey2m1c",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                pointerEvents: "x47corl",
                position: "x10l6tqk",
                top: "x13vifvy",
                zIndex: "x1vjfegm",
                $$css: !0
            },
            sizeLarge: {
                height: "x1fq8qgq",
                $$css: !0
            },
            sizeMedium: {
                height: "x1r1pt67",
                $$css: !0
            }
        },
        y = {
            "dark-overlay": {
                deemphasized: "white",
                default: "white",
                disabled: "disabled"
            },
            overlay: {
                deemphasized: "white",
                default: "primary",
                disabled: "disabled"
            },
            primary: {
                deemphasized: "highlight",
                default: "white",
                disabled: "disabled"
            },
            secondary: {
                deemphasized: "highlight",
                default: "secondary",
                disabled: "disabled"
            }
        },
        C = {
            "dark-overlay": {
                deemphasized: "white",
                default: "white",
                disabled: "disabled"
            },
            overlay: {
                deemphasized: "white",
                default: "primary",
                disabled: "disabled"
            },
            primary: {
                deemphasized: "highlight",
                default: "white",
                disabled: "disabled"
            },
            secondary: {
                deemphasized: "highlight",
                default: "primary",
                disabled: "disabled"
            }
        };

    function b(t) {
        var a, i = t.addOnPrimary,
            l = t.addOnSecondary,
            s = t.disabled,
            c = s === void 0 ? !1 : s,
            f = t.icon,
            g = t.id,
            b = t.label,
            v = t.labelIsHidden,
            S = v === void 0 ? !1 : v,
            R = t.linkProps,
            L = t.onFocusIn,
            E = t.onFocusOut,
            k = t.onHoverIn,
            I = t.onHoverOut,
            T = t.onPress,
            D = t.onPressIn,
            x = t.onPressOut,
            $ = t.padding,
            P = $ === void 0 ? "normal" : $,
            N = t.pressAction,
            M = t.reduceEmphasis,
            w = M === void 0 ? !1 : M,
            A = t.ref,
            F = t.showDynamicHover,
            O = t.size,
            B = O === void 0 ? "medium" : O,
            W = t.suppressHydrationWarning,
            q = W === void 0 ? !1 : W,
            U = t.testid,
            V = t.testOnly_pressed,
            H = V === void 0 ? !1 : V,
            G = t.tooltip,
            z = t.tooltipPosition,
            j = z === void 0 ? "above" : z,
            K = t.type,
            Q = K === void 0 ? "primary" : K,
            X = babelHelpers.objectWithoutPropertiesLoose(t, e),
            Y = Q === "fdsOverride_collaborativePostCTA" ? "secondary" : Q in y ? Q : "primary",
            J = c ? "disabled" : w ? "deemphasized" : "default",
            Z = y[Y][J],
            ee = C[Y][J],
            te = _(null),
            ne = r("useCometTheme")("light"),
            re = ne[0],
            oe = ne[1],
            ae = p(!1),
            ie = ae[0],
            le = ae[1],
            se = c || ie,
            ue = ie,
            ce = d(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                N != null && (le(!0), yield N())
            }), [N, le]),
            de = m(r("CometGHLRenderingContext")),
            me = R != null && de,
            pe = (a = X["aria-label"]) != null ? a : b,
            _e = me ? void 0 : pe,
            fe = r("useMergeRefs")(te, A),
            ge = u.jsx(r("BaseStyledButton.react"), babelHelpers.extends({}, X, {
                addOnEnd: l,
                addOnStart: i,
                "aria-label": _e,
                content: S ? null : u.jsx(r("FDSText.react"), {
                    color: Z,
                    numberOfLines: 1,
                    type: B === "large" ? "button1" : "button2",
                    children: b
                }),
                contentXstyle: [Q === "overlay" && c && h.contentDisabled, Q === "overlay" && oe, B === "medium" && h.sizeMedium, B === "large" && h.sizeLarge, f != null && S && h.paddingIconOnly],
                disabled: se,
                icon: f && u.jsx(r("FDSIcon.react"), {
                    color: ee,
                    icon: f,
                    isDecorative: !0,
                    size: 16
                }),
                id: g,
                linkProps: R,
                onFocusIn: L,
                onFocusOut: E,
                onHoverIn: k,
                onHoverOut: I,
                onPress: T,
                onPressAction: ce,
                onPressIn: D,
                onPressOut: x,
                overlayDisabled: ue,
                overlayPressedStyle: [h.primaryOverlayPressed, w && h.primaryDeemphasizedOverlayPressed, Y === "secondary" && h.secondaryOverlayPressed, Y === "secondary" && w && h.secondaryDeemphasizedOverlayPressed, Y === "overlay" && h.overlayOverlayPressed, Y === "overlay" && w && h.overlayDeemphasizedOverlayPressed, Y === "dark-overlay" && h.darkOverlayPressed, Y === "dark-overlay" && w && h.overlayDeemphasizedOverlayPressed, h.fadeOut],
                padding: P,
                ref: fe,
                suppressHydrationWarning: q,
                testOnly_pressed: H,
                testid: void 0,
                xstyle: [Q === "primary" && h.primary, Q === "primary" && w && h.primaryDeemphasized, Q === "secondary" && h.secondary, Q === "secondary" && w && h.secondaryDeemphasized, Q === "fdsOverride_black" && h.fdsOverrideBlack, Q === "fdsOverride_negative" && h.fdsOverrideNegative, Q === "fdsOverride_positive" && h.fdsOverridePositive, Q === "fdsOverride_collaborativePostCTA" && h.fdsOverrideCollaborativePostCTA, Q === "overlay" && h.overlay, Q === "overlay" && w && h.overlayDeemphasized, c && h.disabled, Q === "overlay" && c && h.overlayDisabled, Q === "dark-overlay" && h.darkOverlay]
            })),
            he = N != null ? u.jsxs(o("react-strict-dom").html.div, {
                style: ie ? h.pendingContainer : void 0,
                children: [ge, ie && u.jsx(o("react-strict-dom").html.div, {
                    style: h.shimmerOverlay
                })]
            }) : ge,
            ye = Q === "overlay" ? u.jsx(re, {
                children: he
            }) : he;
        return G != null ? u.jsx(r("FDSTooltip.react"), {
            position: j,
            tooltip: G,
            children: ye
        }) : ye
    }
    b.displayName = b.name + " [from " + i.id + "]", l.default = b
}), 98)