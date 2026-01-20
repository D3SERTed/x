__d("IGDSPopover.react", ["BaseContextualLayerOrientationContext", "BasePopover.react", "IGDSPrivateArrow.react", "IGDSPrivateArrowOuterContainerStyles", "react", "stylex", "useCometDisplayTimingTrackerForInteraction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["align", "arrowContainerXStyle", "backgroundXStyle", "popoverContent", "popoverName", "popoverXStyle", "position", "ref", "role", "testid", "withArrow"],
        s, u, c = u || (u = o("react")),
        d = u.useContext,
        m = {
            arrowEnd: {
                insetInlineStart: "xrotz4w",
                left: null,
                right: null,
                $$css: !0
            },
            outerContainer: {
                display: "x78zum5",
                $$css: !0
            },
            popoverContentContainer: {
                backgroundColor: "xgf5ljw",
                borderStartStartRadius: "x1i5p2am",
                borderStartEndRadius: "x1whfx0g",
                borderEndEndRadius: "xr2y4jy",
                borderEndStartRadius: "x1ihp6rs",
                boxShadow: "x1wp8tw6",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                height: "x5yr21d",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                width: "xh8yej3",
                $$css: !0
            }
        },
        p = {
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

    function _(e) {
        var t = e.arrowContainerXStyle,
            n = e.backgroundXStyle,
            o = e.displayTrackerRef,
            a = e.popoverContent,
            i = e.popoverXStyle,
            l = e.withArrow,
            u = d(r("BaseContextualLayerOrientationContext")),
            _ = u.align,
            f = u.position,
            g = c.jsx("div", babelHelpers.extends({}, (s || (s = r("stylex"))).props([p[f + "_" + _], t]), {
                children: c.jsx(r("IGDSPrivateArrow.react"), {
                    xstyle: [f === "end" && m.arrowEnd, n]
                })
            }));
        return c.jsxs("div", babelHelpers.extends({}, s.props(m.outerContainer, l && f === "below" && r("IGDSPrivateArrowOuterContainerStyles").outerContainerArrowBelowMarginSpacing, l && f === "above" && r("IGDSPrivateArrowOuterContainerStyles").outerContainerArrowAboveMarginSpacing, l && f === "end" && r("IGDSPrivateArrowOuterContainerStyles").outerContainerArrowEndMarginSpacing), {
            children: [c.jsx("div", babelHelpers.extends({}, s.props(m.popoverContentContainer, i, n), {
                ref: o,
                children: a
            })), l && g]
        }))
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(t) {
        var n = t.align,
            o = t.arrowContainerXStyle,
            a = t.backgroundXStyle,
            i = t.popoverContent,
            l = t.popoverName,
            s = t.popoverXStyle,
            u = t.position,
            d = t.ref,
            m = t.role,
            p = t.testid,
            f = t.withArrow,
            g = f === void 0 ? !1 : f,
            h = babelHelpers.objectWithoutPropertiesLoose(t, e),
            y = r("useCometDisplayTimingTrackerForInteraction")(l);
        return c.jsx(r("BasePopover.react"), babelHelpers.extends({}, h, {
            ref: d,
            role: m,
            testid: void 0,
            children: c.jsx(_, {
                arrowContainerXStyle: o,
                backgroundXStyle: a,
                displayTrackerRef: y,
                popoverContent: i,
                popoverXStyle: s,
                withArrow: g
            })
        }))
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)