__d("IGDSActivityTooltipImpl.react", ["BaseContextualLayer.react", "BaseContextualLayerOrientationContext", "CometPressable.react", "IGDSTextVariants.react", "Locale", "react", "react-strict-dom", "useCometDisplayTimingTrackerForInteraction", "useFadeEffect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useLayoutEffect,
        m = u.useRef,
        p = "xa0jybu-B",
        _ = {
            contextualLayer: {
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
            red: {
                backgroundColor: "x14vhib7",
                color: "x9bdzbf",
                $$css: !0
            },
            tooltipContentContainer: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x1rsuxf0",
                borderStartEndRadius: "xcgujcq",
                borderEndEndRadius: "x1igtfuo",
                borderEndStartRadius: "x13up0n2",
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
            }
        },
        f = {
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
        },
        g = 2,
        h = 16,
        y = 6,
        C = {
            outerContainerRoundedEdgeArrowAboveMarginSpacing: {
                marginBottom: "x1e56ztr",
                marginTop: "x1anpbxc",
                $$css: !0
            },
            outerContainerRoundedEdgeArrowBelowMarginSpacing: {
                marginBottom: "xjpr12u",
                marginTop: "x1xmf6yo",
                $$css: !0
            },
            outerContainerRoundedEdgeArrowEndMarginSpacing: {
                marginBottom: "x1u7kmwd",
                marginInlineStart: "xwklpps",
                $$css: !0
            },
            outerContainerRoundedEdgeArrowStartMarginSpacing: {
                marginBottom: "x1u7kmwd",
                marginInlineEnd: "xnnr8r",
                $$css: !0
            }
        },
        b = {
            aboveNonCenterAlign: {
                bottom: "xsugpx9",
                $$css: !0
            },
            arrow: {
                backgroundColor: "xgf5ljw",
                clipPath: "xfp8t6d",
                height: "x1qx5ct2",
                position: "x10l6tqk",
                width: "x1a00udw",
                $$css: !0
            },
            arrowAbove: {
                bottom: "xi2lk0m",
                insetInlineStart: "xtglan8",
                left: null,
                right: null,
                transform: "x1rbgqaq",
                width: "x1a00udw",
                $$css: !0
            },
            arrowBelow: {
                insetInlineStart: "xtglan8",
                left: null,
                right: null,
                top: "x1v4kod4",
                transform: "x1iffjtl",
                $$css: !0
            },
            arrowEnd: {
                insetInlineStart: "xqube13",
                left: null,
                right: null,
                top: "x1nvd71e",
                transform: "x3zfu8k",
                $$css: !0
            },
            arrowStart: {
                insetInlineEnd: "xtijo5x",
                left: null,
                right: null,
                top: "x1nvd71e",
                transform: "xu07pa",
                $$css: !0
            },
            belowNonCenterAlign: {
                top: "xtu2xtp",
                $$css: !0
            },
            invertedArrow: {
                transform: "xu07pa",
                $$css: !0
            }
        };

    function v(e) {
        var t = e.xstyle,
            n = c(r("BaseContextualLayerOrientationContext")),
            a = n.align,
            i = n.position;
        if (i == null) return null;
        var l = o("Locale").isRTL();
        return s.jsx(o("react-strict-dom").html.div, {
            style: [b.arrow, i === "above" && b.arrowAbove, i === "below" && b.arrowBelow, i === "start" && b.arrowStart, i === "start" && !l && b.invertedArrow, i === "end" && b.arrowEnd, i === "end" && l && b.invertedArrow, i === "above" && (a === "start" || a === "end") && b.aboveNonCenterAlign, i === "below" && (a === "start" || a === "end") && b.belowNonCenterAlign, t]
        })
    }
    v.displayName = v.name + " [from " + i.id + "]";

    function S(e) {
        var t = e.animatingElementRef,
            n = e.contextualLayerRef,
            a = e.id,
            i = e.tooltip,
            l = c(r("BaseContextualLayerOrientationContext")),
            u = l.align,
            d = l.position;
        return s.jsx(o("react-strict-dom").html.div, {
            style: [d === "below" && C.outerContainerRoundedEdgeArrowBelowMarginSpacing, d === "above" && C.outerContainerRoundedEdgeArrowAboveMarginSpacing, d === "start" && C.outerContainerRoundedEdgeArrowStartMarginSpacing, d === "end" && C.outerContainerRoundedEdgeArrowEndMarginSpacing],
            children: s.jsxs(o("react-strict-dom").html.div, {
                "data-testid": void 0,
                id: a,
                ref: t,
                role: "tooltip",
                style: [_.tooltipContentContainer, _.red],
                children: [s.jsxs(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "webAlwaysWhite",
                    children: [s.jsx(R, {
                        contextualLayerRef: n
                    }), i]
                }), s.jsx(o("react-strict-dom").html.div, {
                    style: [
                        [f[d + "_" + u]]
                    ],
                    children: s.jsx(v, {
                        xstyle: _.red
                    })
                })]
            })
        })
    }
    S.displayName = S.name + " [from " + i.id + "]";

    function R(e) {
        var t = e.contextualLayerRef;
        return d(function() {
            var e = t.current;
            e && e.reposition({
                autoflip: !0
            })
        }, [t]), null
    }
    R.displayName = R.name + " [from " + i.id + "]";

    function L(e) {
        var t = e.onClick,
            n = e.useFadeTransition,
            a = n === void 0 ? !1 : n,
            i = e.align,
            l = i === void 0 ? "middle" : i,
            u = e.contextRef,
            c = e.disableAutoAlign,
            d = c === void 0 ? !1 : c,
            p = e.disableAutoFlip,
            f = p === void 0 ? !1 : p,
            g = e.id,
            h = e.isVisible,
            y = e.position,
            C = y === void 0 ? "end" : y,
            b = e.tooltip,
            v = m(null),
            R = r("useFadeEffect")(h),
            L = R[0],
            E = R[1],
            k = R[2],
            I = r("useCometDisplayTimingTrackerForInteraction")("ToolTip");
        if (b == null || !a && !h || !L) return null;
        var T = s.jsx(S, {
                animatingElementRef: k,
                contextualLayerRef: v,
                id: g,
                tooltip: b
            }),
            D = t != null ? s.jsx(r("CometPressable.react"), {
                onPress: function(n) {
                    t(n)
                },
                overlayDisabled: !0,
                xstyle: [a && _.transitionRoot, a && E && _.fadeIn, a && !h && _.fadeOut],
                children: T
            }) : s.jsx(o("react-strict-dom").html.div, {
                style: [a && _.transitionRoot, a && E && _.fadeIn, a && !h && _.fadeOut],
                children: T
            });
        return s.jsx(r("BaseContextualLayer.react"), {
            align: l,
            contextRef: u,
            disableAutoAlign: d,
            disableAutoFlip: f,
            imperativeRef: v,
            position: C,
            ref: I,
            xstyle: _.contextualLayer,
            children: D
        })
    }
    L.displayName = L.name + " [from " + i.id + "]", l.default = L
}), 98)