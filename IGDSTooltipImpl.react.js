__d("IGDSTooltipImpl.react", ["BaseContextualLayer.react", "BaseContextualLayerOrientationContext", "CometPressable.react", "IGDSPrivateArrow.react", "IGDSPrivateArrowOuterContainerStyles", "IGDSTextVariants.react", "react", "stylex", "useCometDisplayTimingTrackerForInteraction", "useFadeEffect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useLayoutEffect,
        p = c.useRef,
        _ = "xa0jybu-B",
        f = {
            black: {
                backgroundColor: "xyzq4qe",
                color: "x9bdzbf",
                $$css: !0
            },
            contextualLayer: {
                pointerEvents: "x67bb7w",
                $$css: !0
            },
            contextualLayerWithPointerEvents: {
                pointerEvents: "x67bb7w",
                $$css: !0
            },
            fadeIn: {
                opacity: "x1hc1fzr",
                transform: "x3oybdh",
                $$css: !0
            },
            fadeOut: {
                animationDuration: "xs4xyr0",
                animationName: "x1su3xpt",
                animationTimingFunction: "x4hg4is",
                opacity: "xg01cxk",
                $$css: !0
            },
            primary: {
                backgroundColor: "xgf5ljw",
                color: "x5n08af",
                $$css: !0
            },
            red: {
                backgroundColor: "x14vhib7",
                color: "x9bdzbf",
                $$css: !0
            },
            tooltipContentContainer: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x1obq294",
                borderStartEndRadius: "x5a5i1n",
                borderEndEndRadius: "xde0f50",
                borderEndStartRadius: "x15x8krk",
                boxShadow: "xyu97ju",
                display: "x78zum5",
                filter: "x1k5kh5c",
                flexDirection: "x1q0g3np",
                maxWidth: "x1drpf9g",
                paddingTop: "xz9dl7a",
                paddingInlineEnd: "xpdmqnj",
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x1g0dm76",
                position: "x1n2onr6",
                textAlign: "x2b8uid",
                $$css: !0
            },
            transitionRoot: {
                opacity: "xg01cxk",
                transform: "x1a33avv",
                transitionDuration: "x1rvut6x",
                transitionProperty: "x6o7n8i",
                transitionTimingFunction: "xz4gly6",
                $$css: !0
            },
            white: {
                backgroundColor: "xz3rzyy",
                color: "x175jnsf",
                $$css: !0
            }
        },
        g = {
            above_end: {
                bottom: "x1ey2m1c",
                insetInlineEnd: "x2ss2xj",
                left: null,
                right: null,
                position: "x10l6tqk",
                $$css: !0
            },
            above_start: {
                bottom: "x1ey2m1c",
                insetInlineStart: "x1n8ud3w",
                left: null,
                right: null,
                position: "x10l6tqk",
                $$css: !0
            },
            below_end: {
                insetInlineEnd: "x2ss2xj",
                left: null,
                right: null,
                position: "x10l6tqk",
                top: "x13vifvy",
                $$css: !0
            },
            below_start: {
                insetInlineStart: "x1n8ud3w",
                left: null,
                right: null,
                position: "x10l6tqk",
                top: "x13vifvy",
                $$css: !0
            },
            end_end: {
                bottom: "x191j7n5",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "x10l6tqk",
                $$css: !0
            },
            end_start: {
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                position: "x10l6tqk",
                top: "xomnu4r",
                $$css: !0
            },
            start_end: {
                bottom: "x191j7n5",
                insetInlineEnd: "xtijo5x",
                left: null,
                right: null,
                position: "x10l6tqk",
                $$css: !0
            },
            start_start: {
                insetInlineEnd: "xtijo5x",
                left: null,
                right: null,
                position: "x10l6tqk",
                top: "xomnu4r",
                $$css: !0
            }
        };

    function h(t) {
        var n = t.animatingElementRef,
            a = t.color,
            i = t.contextualLayerRef,
            l = t.id,
            s = t.tooltip,
            c = d(r("BaseContextualLayerOrientationContext")),
            m = c.align,
            p = c.position,
            _;
        switch (a) {
            case "white":
                _ = "webAlwaysBlack";
                break;
            case "primary":
                _ = "primaryText";
                break;
            case "red":
            case "black":
                _ = "webAlwaysWhite";
                break
        }
        return u.jsx("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(p === "below" && r("IGDSPrivateArrowOuterContainerStyles").outerContainerArrowBelowMarginSpacing, p === "above" && r("IGDSPrivateArrowOuterContainerStyles").outerContainerArrowAboveMarginSpacing, p === "start" && r("IGDSPrivateArrowOuterContainerStyles").outerContainerArrowStartMarginSpacing, p === "end" && r("IGDSPrivateArrowOuterContainerStyles").outerContainerArrowEndMarginSpacing), {
            children: u.jsxs("div", babelHelpers.extends({}, e.props(f.tooltipContentContainer, a != null && f[a]), {
                "data-testid": void 0,
                id: l,
                ref: n,
                role: "tooltip",
                children: [u.jsxs(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: _,
                    children: [u.jsx(y, {
                        contextualLayerRef: i
                    }), s]
                }), u.jsx("div", babelHelpers.extends({}, e.props([g[p + "_" + m]]), {
                    children: u.jsx(r("IGDSPrivateArrow.react"), {
                        xstyle: a != null && f[a]
                    })
                }))]
            }))
        }))
    }
    h.displayName = h.name + " [from " + i.id + "]";

    function y(e) {
        var t = e.contextualLayerRef;
        return m(function() {
            var e = t.current;
            e && e.reposition({
                autoflip: !0
            })
        }, [t]), null
    }
    y.displayName = y.name + " [from " + i.id + "]";

    function C(e) {
        var t = e.color,
            n = t === void 0 ? "primary" : t,
            o = e.onClick,
            a = e.useFadeTransition,
            i = a === void 0 ? !1 : a,
            l = e.align,
            s = l === void 0 ? "middle" : l,
            c = e.contextRef,
            d = e.disableAutoAlign,
            m = d === void 0 ? !1 : d,
            _ = e.disableAutoFlip,
            g = _ === void 0 ? !1 : _,
            y = e.id,
            C = e.isVisible,
            b = e.position,
            v = b === void 0 ? "end" : b,
            S = e.tooltip,
            R = p(null),
            L = r("useFadeEffect")(C),
            E = L[0],
            k = L[1],
            I = L[2],
            T = r("useCometDisplayTimingTrackerForInteraction")("ToolTip");
        if (S == null || !i && !C || !E) return null;
        var D = u.jsx(h, {
                animatingElementRef: I,
                color: n,
                contextualLayerRef: R,
                id: y,
                tooltip: S
            }),
            x = o != null ? u.jsx(r("CometPressable.react"), {
                onPress: function(t) {
                    o(t)
                },
                overlayDisabled: !0,
                xstyle: [i && f.transitionRoot, i && k && f.fadeIn, i && !C && f.fadeOut],
                children: D
            }) : u.jsx("div", babelHelpers.extends({}, {
                0: {},
                4: {
                    className: "xg01cxk x1a33avv x1rvut6x x6o7n8i xz4gly6"
                },
                2: {
                    className: "x1hc1fzr x3oybdh"
                },
                6: {
                    className: "x1rvut6x x6o7n8i xz4gly6 x1hc1fzr x3oybdh"
                },
                1: {
                    className: "xs4xyr0 x1su3xpt x4hg4is xg01cxk"
                },
                5: {
                    className: "x1a33avv x1rvut6x x6o7n8i xz4gly6 xs4xyr0 x1su3xpt x4hg4is xg01cxk"
                },
                3: {
                    className: "x3oybdh xs4xyr0 x1su3xpt x4hg4is xg01cxk"
                },
                7: {
                    className: "x1rvut6x x6o7n8i xz4gly6 x3oybdh xs4xyr0 x1su3xpt x4hg4is xg01cxk"
                }
            } [!!i << 2 | !!(i && k) << 1 | !!(i && !C) << 0], {
                children: D
            }));
        return u.jsx(r("BaseContextualLayer.react"), {
            align: s,
            contextRef: c,
            disableAutoAlign: m,
            disableAutoFlip: g,
            imperativeRef: R,
            position: v,
            ref: T,
            xstyle: f.contextualLayer,
            children: x
        })
    }
    C.displayName = C.name + " [from " + i.id + "]", l.default = C
}), 98)