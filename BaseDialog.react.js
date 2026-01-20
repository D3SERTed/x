__d("BaseDialog.react", ["BaseThemeProvider.react", "BaseView.react", "CometHideLayerOnEscape.react", "CometThemeInfraBaseTheme.react", "UserAgent", "pointerEventDistance", "react", "stylex", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["anchorXStyle", "aria-label", "children", "cometThemeInfraConfig", "cometThemeInfraDisplayMode", "disableBottomSheetClosingWithDrag", "disableClosingWithEscape", "disableClosingWithMask", "enableBottomSheetBehavior", "onAnimationEnd", "onClose", "ref", "rootXStyle", "testid", "themeConfig", "withDeprecatedStyles", "xstyle"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useEffect,
        p = d.useRef,
        _ = {
            anchor: {
                alignItems: "x1cy8zhl",
                boxSizing: "x9f619",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                minHeight: "x2lwn1j",
                minWidth: "xeuugli",
                pointerEvents: "x47corl",
                $$css: !0
            },
            anchorBottomSheet: {
                overscrollBehaviorY: "x1e4zzel",
                $$css: !0
            },
            dialog: {
                boxSizing: "x1afcbsf",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                outline: "x1a2a7pz",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                pointerEvents: "x71s49j",
                $$css: !0
            },
            dialogBottomSheet: {
                touchAction: "x5ve5x3",
                $$css: !0
            },
            root: {
                alignItems: "x1qjc9v5",
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                justifyContent: "xl56j7k",
                $$css: !0
            },
            rootWithDeprecatedStyles: {
                flexGrow: "x1c4vz4f",
                minHeight: "xg6iff7",
                $$css: !0
            }
        };

    function f(t) {
        var n = t.anchorXStyle,
            a = t["aria-label"],
            i = t.children,
            l = t.cometThemeInfraConfig,
            u = t.cometThemeInfraDisplayMode,
            d = t.disableBottomSheetClosingWithDrag,
            f = d === void 0 ? !1 : d,
            g = t.disableClosingWithEscape,
            h = g === void 0 ? !1 : g,
            y = t.disableClosingWithMask,
            C = y === void 0 ? !1 : y,
            b = t.enableBottomSheetBehavior,
            v = b === void 0 ? !1 : b,
            S = t.onAnimationEnd,
            R = t.onClose,
            L = t.ref,
            E = t.rootXStyle,
            k = t.testid,
            I = t.themeConfig,
            T = t.withDeprecatedStyles,
            D = T === void 0 ? !1 : T,
            x = t.xstyle,
            $ = babelHelpers.objectWithoutPropertiesLoose(t, e),
            P = p(null),
            N = p(null),
            M = p(null),
            w = p(!1),
            A = p(R);
        m(function() {
            A.current = R
        }, [R]), m(function() {
            var e = P.current,
                t = N.current;
            if (e == null || t == null || C) return;

            function n(n) {
                var r;
                return (r = n instanceof Node && !(t != null && t.contains(n)) && (e == null ? void 0 : e.contains(n))) != null ? r : !1
            }
            var a = "PointerEvent" in window,
                i = window.navigator.userAgent.includes("Oculus");
            if (!a || i) {
                var l = function(t) {
                    n(t.target) && R()
                };
                return e.addEventListener("click", l),
                    function() {
                        e.removeEventListener("click", l)
                    }
            }

            function s(e) {
                if (e.isPrimary) {
                    var t = n(e.target);
                    w.current = t, M.current = e
                }
            }

            function u(e) {
                var t = n(e.target);
                if (w.current && t && M.current != null && e.isPrimary) {
                    var r = o("pointerEventDistance").isWithinThreshold(M.current, e);
                    r && R()
                }
                w.current = !1, M.current = null
            }
            e.addEventListener("pointerup", u), e.addEventListener("pointerdown", s);
            var c = function(t) {
                (r("UserAgent").isBrowser("Mobile Safari") || r("UserAgent").isBrowser("Chrome for iOS")) && n(t.target) && t.preventDefault()
            };
            return e.addEventListener("touchend", c),
                function() {
                    e.removeEventListener("pointerup", u), e.removeEventListener("pointerdown", s), e.removeEventListener("touchend", c)
                }
        }, [C, R]);
        var F = function(t) {
                var e = N.current;
                if (e !== null) {
                    var n, r = !0,
                        o = (n = t.touches) == null ? void 0 : n[0].pageY,
                        a = parseInt(e.style.height !== "" ? e.style.height : e.clientHeight, 10),
                        i = 0,
                        l = {
                            transform: e.style.transform,
                            transitionDuration: e.style.transitionDuration,
                            transitionTimingFunction: e.style.transitionTimingFunction
                        },
                        s = function(n) {
                            if (r) {
                                var t, a = o - ((t = n.touches) == null ? void 0 : t[0].pageY);
                                a < 0 && (i = a, e != null && (e.style.transform = "translateY(" + -1 * a + "px)"))
                            }
                            n.stopPropagation()
                        },
                        u = function(n) {
                            if (r = !1, e != null)
                                if (e.style.transitionTimingFunction = "ease-out", e.style.transitionDuration = "0.2s", a + i < a / 2) {
                                    var t = function() {
                                        e.removeEventListener("transitionend", t), e.style.display = "none", A.current()
                                    };
                                    e.addEventListener("transitionend", t), e.style.transform = "translateY(100%)"
                                } else {
                                    var o = function() {
                                        e.removeEventListener("transitionend", o), e.style.transform = l.transform, e.style.transitionDuration = l.transitionDuration, e.style.transitionTimingFunction = l.transitionTimingFunction
                                    };
                                    e.addEventListener("transitionend", o), e.style.transform = "translateY(0%)"
                                } n.stopPropagation()
                        };
                    e.addEventListener("touchmove", s), e.addEventListener("touchend", u)
                }
            },
            O = r("useMergeRefs")(N, L),
            B = c.jsx("div", babelHelpers.extends({}, (s || (s = r("stylex"))).props(_.anchor, v && _.anchorBottomSheet, n), {
                onTouchStart: v && !f ? F : void 0,
                children: c.jsx(r("BaseView.react"), babelHelpers.extends({}, $, {
                    "aria-label": a != null ? a : void 0,
                    ref: O,
                    role: "dialog",
                    testid: void 0,
                    xstyle: [_.dialog, v && _.dialogBottomSheet, x],
                    children: i
                }))
            })),
            W = l != null ? c.jsx(r("CometThemeInfraBaseTheme.react"), {
                displayMode: u,
                ref: P,
                themes: l,
                xstyle: [_.root, D && _.rootWithDeprecatedStyles, E],
                children: B
            }) : c.jsx(r("BaseThemeProvider.react"), {
                config: I,
                children: function(t, n) {
                    return c.jsx("div", {
                        className: (s || (s = r("stylex")))([t, _.root, D && _.rootWithDeprecatedStyles, E]),
                        onAnimationEnd: S,
                        ref: P,
                        style: n,
                        children: B
                    })
                }
            });
        return h ? W : c.jsx(r("CometHideLayerOnEscape.react"), {
            onHide: R,
            children: W
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)