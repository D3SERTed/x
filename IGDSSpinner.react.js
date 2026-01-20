__d("IGDSSpinner.react", ["fbt", "react", "react-compiler-runtime", "stylex", "vc-tracker"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = {
            large: {
                count: 12,
                length: 25,
                offset: 25,
                size: 64,
                thickness: 6
            },
            medium: {
                count: 12,
                length: 25,
                offset: 25,
                size: 32,
                thickness: 6
            },
            small: {
                count: 8,
                length: 28,
                offset: 22,
                size: 18,
                thickness: 10
            }
        },
        m = "x1rp9ifn-B",
        p = "xqng64z-B",
        _ = {
            dark: {
                fill: "x1i210e2",
                $$css: !0
            },
            light: {
                fill: "xwn9dsr",
                $$css: !0
            },
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                justifyContent: "xl56j7k",
                $$css: !0
            },
            rootAbsolute: {
                left: "x1nrll8i",
                insetInlineStart: null,
                insetInlineEnd: null,
                position: "x10l6tqk",
                top: "xwa60dl",
                transform: "x11lhmoz",
                $$css: !0
            },
            spin12: {
                animationDuration: "xemfg65",
                animationIterationCount: "xa4qsjk",
                animationName: "x1ka1v4i",
                animationTimingFunction: "xbv57ra",
                $$css: !0
            },
            spin8: {
                animationDuration: "xemfg65",
                animationIterationCount: "xa4qsjk",
                animationName: "xs51kk",
                animationTimingFunction: "x2a5n4e",
                $$css: !0
            },
            static: {
                animationPlayState: "xorstpt",
                $$css: !0
            },
            suppressFocusRing: {
                ":focus_outline": "x1uvtmcs",
                $$css: !0
            },
            white: {
                fill: "xibdxsh",
                $$css: !0
            }
        },
        f = s._( /*BTDS*/ "Loading...");

    function g(t) {
        var n = o("react-compiler-runtime").c(49),
            a = t.animated,
            i = t.color,
            l = t["data-testid"],
            s = t.position,
            u = t.progress,
            m = t.size,
            p = t.suppressFocusRing,
            g = a === void 0 ? !0 : a,
            h = i === void 0 ? "dark" : i,
            y = s === void 0 ? "static" : s,
            C = u === void 0 ? 1 : u,
            b = m === void 0 ? "medium" : m,
            v = p === void 0 ? !1 : p,
            S = d[b],
            R = S.count,
            L = S.length,
            E = S.offset,
            k = S.size,
            I = S.thickness,
            T, D, x, $, P, N, M, w, A, F;
        if (n[0] !== k || n[1] !== g || n[2] !== h || n[3] !== R || n[4] !== L || n[5] !== E || n[6] !== y || n[7] !== C || n[8] !== v || n[9] !== l || n[10] !== I) {
            var O = Math.round(R * C),
                B = new Array(O).fill();
            x = r("vc-tracker").VisualCompletionAttributes.LOADING_STATE, n[21] !== y || n[22] !== v ? ($ = {
                0: "x78zum5 xdt5ytf xl56j7k",
                2: "x78zum5 xdt5ytf xl56j7k x1uvtmcs",
                1: "x78zum5 xdt5ytf xl56j7k x1nrll8i x10l6tqk xwa60dl x11lhmoz",
                3: "x78zum5 xdt5ytf xl56j7k x1uvtmcs x1nrll8i x10l6tqk xwa60dl x11lhmoz"
            } [!!v << 1 | (y === "absolute") << 0], n[21] = y, n[22] = v, n[23] = $) : $ = n[23], P = l, N = "progressbar", n[24] !== k ? (M = {
                height: k,
                width: k
            }, n[24] = k, n[25] = M) : M = n[25], w = f, n[26] !== g || n[27] !== R ? (A = {
                0: {},
                4: {
                    className: "xemfg65 xa4qsjk xs51kk x2a5n4e"
                },
                2: {
                    className: "xemfg65 xa4qsjk x1ka1v4i xbv57ra"
                },
                6: {
                    className: "xemfg65 xa4qsjk x1ka1v4i xbv57ra"
                },
                1: {
                    className: "xorstpt"
                },
                5: {
                    className: "xemfg65 xa4qsjk xs51kk x2a5n4e xorstpt"
                },
                3: {
                    className: "xemfg65 xa4qsjk x1ka1v4i xbv57ra xorstpt"
                },
                7: {
                    className: "xemfg65 xa4qsjk x1ka1v4i xbv57ra xorstpt"
                }
            } [(R === 8) << 2 | (R === 12) << 1 | (g === !1) << 0], n[26] = g, n[27] = R, n[28] = A) : A = n[28], F = "img", T = "0 0 100 100";
            var W;
            n[29] !== g || n[30] !== h || n[31] !== R || n[32] !== L || n[33] !== E || n[34] !== I ? (W = function(n, o) {
                return c.createElement("rect", babelHelpers.extends({}, (e || (e = r("stylex"))).props(_[h]), {
                    height: I,
                    key: o,
                    opacity: g ? o / R : 1,
                    rx: I / 2,
                    ry: I / 2,
                    transform: "rotate(" + (o - R / 4) * 360 / R + " 50 50)",
                    width: L,
                    x: 50 - I / 2 + E,
                    y: 50 - I / 2
                }))
            }, n[29] = g, n[30] = h, n[31] = R, n[32] = L, n[33] = E, n[34] = I, n[35] = W) : W = n[35], D = B.map(W), n[0] = k, n[1] = g, n[2] = h, n[3] = R, n[4] = L, n[5] = E, n[6] = y, n[7] = C, n[8] = v, n[9] = l, n[10] = I, n[11] = T, n[12] = D, n[13] = x, n[14] = $, n[15] = P, n[16] = N, n[17] = M, n[18] = w, n[19] = A, n[20] = F
        } else T = n[11], D = n[12], x = n[13], $ = n[14], P = n[15], N = n[16], M = n[17], w = n[18], A = n[19], F = n[20];
        var q;
        n[36] !== T || n[37] !== D || n[38] !== w || n[39] !== A || n[40] !== F ? (q = c.jsx("svg", babelHelpers.extends({
            "aria-label": w
        }, A, {
            role: F,
            viewBox: T,
            children: D
        })), n[36] = T, n[37] = D, n[38] = w, n[39] = A, n[40] = F, n[41] = q) : q = n[41];
        var U;
        return n[42] !== x || n[43] !== $ || n[44] !== P || n[45] !== N || n[46] !== M || n[47] !== q ? (U = c.jsx("div", babelHelpers.extends({}, x, {
            className: $,
            "data-testid": void 0,
            role: N,
            style: M,
            children: q
        })), n[42] = x, n[43] = $, n[44] = P, n[45] = N, n[46] = M, n[47] = q, n[48] = U) : U = n[48], U
    }
    l.default = g
}), 226)