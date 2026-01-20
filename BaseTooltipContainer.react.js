__d("BaseTooltipContainer.react", ["BaseAnchorPositioningUtils", "BaseContextualLayerContextSizeContext", "BaseTooltipCarat.react", "FocusRegion.react", "focusScopeQueries", "react", "react-strict-dom", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "align", "alignOffsetXstyle", "anchorRef", "anchorTargetRef", "anchorTargetXstyle", "children", "closeButton", "id", "position", "role", "shouldFadeIn", "shouldShowCarat", "withCloseButton", "xstyle"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useLayoutEffect,
        _ = d.useState,
        f = 10.5,
        g = {
            anchorPositionContainer: {
                width: "xezivpi",
                $$css: !0
            },
            container: {
                backgroundColor: "xj5tmjb",
                borderStartStartRadius: "xyjepno",
                borderStartEndRadius: "x15s83fx",
                borderEndEndRadius: "xdgutz0",
                borderEndStartRadius: "x1wjlvx0",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                boxShadow: "xms15q0",
                display: "x78zum5",
                filter: "xo8ld3r",
                maxWidth: "x86nfjv",
                paddingTop: "xz9dl7a",
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x1g0dm76",
                paddingInlineEnd: "xpdmqnj",
                $$css: !0
            },
            fillXStyle: {
                fill: "x1fj6ok0",
                fillOpacity: "xlyfr8p",
                $$css: !0
            },
            transitionIn: {
                opacity: "x1hc1fzr",
                transitionDuration: "xhb22t3",
                transitionTimingFunction: "xls3em1",
                $$css: !0
            },
            transitionOut: {
                opacity: "xg01cxk",
                transitionDuration: "x1ebt8du",
                transitionProperty: "x19991ni",
                transitionTimingFunction: "x1dhq9h",
                $$css: !0
            }
        },
        h = {
            above: {
                flexDirection: "xdt5ytf",
                $$css: !0
            },
            base: {
                display: "x78zum5",
                marginBottom: "xjpr12u",
                marginTop: "xr9ek0c",
                $$css: !0
            },
            below: {
                flexDirection: "x3ieub6",
                $$css: !0
            },
            end: {
                flexDirection: "x15zctf7",
                $$css: !0
            },
            start: {
                flexDirection: "x1q0g3np",
                $$css: !0
            }
        },
        y = {
            marginInlineEnd: "x1c9tiao",
            $$css: !0
        },
        C = {
            marginInlineStart: "x4lel18",
            $$css: !0
        },
        b = {
            alignEnd: function(t) {
                return [y, {
                    "--x-marginInlineEnd": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })("calc(" + (t != null ? t : 0) + "px / 2 - " + f + "px)")
                }]
            },
            alignStart: function(t) {
                return [C, {
                    "--x-marginInlineStart": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })("calc(" + (t != null ? t : 0) + "px / 2 - " + f + "px)")
                }]
            },
            end: {
                alignItems: "xuk3077",
                $$css: !0
            },
            middle: {
                alignItems: "x6s0dn4",
                $$css: !0
            },
            start: {
                alignItems: "x1cy8zhl",
                $$css: !0
            },
            stretch: {
                alignItems: "x6s0dn4",
                $$css: !0
            }
        };

    function v(t) {
        var n = t.ref,
            a = t.align,
            i = a === void 0 ? "middle" : a,
            l = t.alignOffsetXstyle,
            u = t.anchorRef,
            d = t.anchorTargetRef,
            f = t.anchorTargetXstyle,
            y = t.children,
            C = t.closeButton,
            v = t.id,
            S = t.position,
            R = S === void 0 ? "below" : S,
            L = t.role,
            E = L === void 0 ? "tooltip" : L,
            k = t.shouldFadeIn,
            I = k === void 0 ? !1 : k,
            T = t.shouldShowCarat,
            D = T === void 0 ? !1 : T,
            x = t.withCloseButton,
            $ = x === void 0 ? !0 : x,
            P = t.xstyle,
            N = babelHelpers.objectWithoutPropertiesLoose(t, e),
            M = _(null),
            w = M[0],
            A = M[1],
            F = m(r("BaseContextualLayerContextSizeContext"));
        p(function() {
            var e;
            if (!(u != null && u.current == null)) {
                var t = u == null || (e = u.current) == null ? void 0 : e.getBoundingClientRect();
                if (t != null) {
                    var n = {
                        height: t.height,
                        width: t.width
                    };
                    A(n)
                }
            }
        }, [u]);
        var O = o("BaseAnchorPositioningUtils").passesAnchorPositionExperiment(),
            B = O ? w : F,
            W = babelHelpers.extends({}, (s || (s = r("stylex"))).props(g.container, O && g.anchorPositionContainer, g.transitionOut, P, I && g.transitionIn)),
            q = c.jsx("div", babelHelpers.extends({}, N, W, {
                "data-testid": void 0,
                id: v,
                ref: n,
                role: E,
                children: E === "dialog" ? c.jsx(o("FocusRegion.react").FocusRegion, {
                    autoFocusQuery: o("focusScopeQueries").focusableScopeQuery,
                    children: c.jsxs(c.Fragment, {
                        children: [y, $ === !0 && c.jsx("div", {
                            children: C
                        })]
                    })
                }) : c.jsx(c.Fragment, {
                    children: y
                })
            })),
            U = R === "auto" ? "below" : R;
        return c.jsx(o("react-strict-dom").html.div, {
            ref: d,
            style: f,
            children: c.jsxs(o("react-strict-dom").html.div, {
                style: [h.base, h[U], b[i]],
                children: [q, c.jsx(o("react-strict-dom").html.div, {
                    style: [l === void 0 && i === "end" && b.alignEnd(B == null ? void 0 : B.width), l === void 0 && i === "start" && b.alignStart(B == null ? void 0 : B.width), l],
                    children: D && c.jsx(r("BaseTooltipCarat.react"), {
                        fillXStyle: g.fillXStyle,
                        position: R,
                        shouldFadeIn: I,
                        transitionInXStyle: g.transitionIn,
                        transitionOutXStyle: g.transitionOut
                    })
                })]
            })
        })
    }
    v.displayName = v.name + " [from " + i.id + "]", l.default = v
}), 98)