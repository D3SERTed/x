__d("BaseProgressRingIndeterminate.react", ["fbt", "ariaGlimmerProps", "react", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = 24,
        m = 2,
        p = "x1m1m39n-B",
        _ = "x1k35ma4-B",
        f = "x2un0yo-B",
        g = "xz9a51c-B",
        h = "x1bt8ye9-B",
        y = "xaeq8qu-B",
        C = "x1941mlr-B",
        b = "xjo493o-B",
        v = "xyllbq6-B",
        S = {
            animationFillModeAndTimingFn: {
                animationFillMode: "x1u6ievf",
                animationTimingFunction: "x1wnkzza",
                $$css: !0
            },
            foregroundCircle: {
                animationDuration: "x1c74tu6",
                animationFillMode: "x1u6ievf",
                animationIterationCount: "xa4qsjk",
                animationTimingFunction: "xuxiujg",
                transformOrigin: "x1bndym7",
                $$css: !0
            },
            foregroundCircle12: {
                animationName: "x1iqdq0d",
                $$css: !0
            },
            foregroundCircle16: {
                animationName: "x1koaglw",
                $$css: !0
            },
            foregroundCircle20: {
                animationName: "x16tkgvi",
                $$css: !0
            },
            foregroundCircle24: {
                animationName: "xiepp7r",
                $$css: !0
            },
            foregroundCircle32: {
                animationName: "x1pb3rhs",
                $$css: !0
            },
            foregroundCircle48: {
                animationName: "x1w90wak",
                $$css: !0
            },
            foregroundCircle60: {
                animationName: "x1jrcm85",
                $$css: !0
            },
            foregroundCircle72: {
                animationName: "xnw30k",
                $$css: !0
            },
            rotationCircle: {
                animationDuration: "x1c74tu6",
                animationIterationCount: "xa4qsjk",
                animationName: "x1kfoseq",
                animationTimingFunction: "x193epu2",
                outline: "x1a2a7pz",
                transformOrigin: "x1bndym7",
                $$css: !0
            },
            stroke: {
                stroke: "x137613r",
                $$css: !0
            }
        },
        R = {
            12: S.foregroundCircle12,
            16: S.foregroundCircle16,
            20: S.foregroundCircle20,
            24: S.foregroundCircle24,
            32: S.foregroundCircle32,
            48: S.foregroundCircle48,
            60: S.foregroundCircle60,
            72: S.foregroundCircle72
        };

    function L(t) {
        var n, o, a, i = t.focusable,
            l = i === void 0 ? !0 : i,
            u = t.isDecorative,
            p = u === void 0 ? !1 : u,
            _ = t.ref,
            f = t.size,
            g = f === void 0 ? d : f,
            h = t.sizeVariant,
            y = t.strokeWidth,
            C = y === void 0 ? m : y,
            b = t.typeVariant,
            v = t.xstyle,
            L = t["aria-label"],
            E = t["aria-labelledby"],
            k = b ? babelHelpers.extends({
                focusable: !0,
                isDecorative: !1,
                strokeWidth: m
            }, b) : {
                focusable: l,
                isDecorative: p,
                strokeWidth: C,
                xstyleConfig: {
                    svg: v
                }
            },
            I = h ? babelHelpers.extends({
                size: d
            }, h) : {
                size: g,
                xstyleConfig: {
                    circle: R[g]
                }
            },
            T = (I.size - k.strokeWidth) * Math.PI;
        return c.jsx("svg", babelHelpers.extends({
            "aria-hidden": (n = k.isDecorative) != null ? n : void 0,
            "aria-label": E == null ? L != null ? L : s._( /*BTDS*/ "Loading...") : void 0,
            "aria-labelledby": E
        }, (e || (e = r("stylex"))).props(S.rotationCircle, S.animationFillModeAndTimingFn, S.stroke, (o = k.xstyleConfig) == null ? void 0 : o.svg), {
            height: I.size,
            ref: _,
            role: "status",
            tabIndex: k.focusable && !k.isDecorative ? r("ariaGlimmerProps").tabIndex : void 0,
            viewBox: "0 0 " + I.size + " " + I.size,
            width: I.size,
            children: c.jsx("circle", babelHelpers.extends({}, e.props([S.foregroundCircle, (a = I.xstyleConfig) == null ? void 0 : a.circle]), {
                cx: I.size / 2,
                cy: I.size / 2,
                fill: "none",
                r: (I.size - k.strokeWidth) / 2,
                strokeDasharray: T,
                strokeWidth: k.strokeWidth
            }))
        }))
    }
    L.displayName = L.name + " [from " + i.id + "]", l.default = L
}), 226)