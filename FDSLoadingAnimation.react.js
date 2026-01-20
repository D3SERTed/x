__d("FDSLoadingAnimation.react", ["react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = 38,
        d = 62,
        m = 42,
        p = 2,
        _ = 3,
        f = 4,
        g = c / 2,
        h = d / 2,
        y = m / 2,
        C = g - 2,
        b = h - 2,
        v = y - 2,
        S = "x1k1ooqk-B",
        R = "xh7ukb3-B",
        L = "x1acst8a-B",
        E = "x1uh2x5g-B",
        k = {
            animationPaused: {
                animationPlayState: "xorstpt",
                $$css: !0
            },
            animationUploadingCircle: {
                animationDirection: "xeo85xg",
                animationDuration: "x7s8090",
                animationIterationCount: "xa4qsjk",
                animationTimingFunction: "x1esw782",
                transformOrigin: "x1bndym7",
                $$css: !0
            },
            animationUploadingCircleSize36: {
                animationDirection: "xeo85xg",
                animationDuration: "xeaay5l",
                animationIterationCount: "xa4qsjk",
                animationName: "xq0anyh",
                animationTimingFunction: "x1esw782",
                strokeWidth: "xvlca1e",
                $$css: !0
            },
            animationUploadingCircleSize40: {
                animationDirection: "xeo85xg",
                animationDuration: "xeaay5l",
                animationIterationCount: "xa4qsjk",
                animationName: "x62hu5v",
                animationTimingFunction: "x1esw782",
                strokeWidth: "xqjr0vm",
                $$css: !0
            },
            animationUploadingCircleSize60: {
                animationDirection: "xeo85xg",
                animationDuration: "xeaay5l",
                animationIterationCount: "xa4qsjk",
                animationName: "xm4p48w",
                animationTimingFunction: "x1esw782",
                strokeWidth: "x17ld789",
                $$css: !0
            },
            circleStrokeDefault: {
                stroke: "x1559cp3",
                $$css: !0
            },
            circleStrokeMedia: {
                stroke: "x1cy1n3u",
                $$css: !0
            }
        };

    function I(t) {
        var n = t.animationPaused,
            o = n === void 0 ? !1 : n,
            a = t.color,
            i = a === void 0 ? "default" : a,
            l = t.size,
            s, S, R;
        switch (l) {
            case 36:
                s = c, S = g, R = C;
                break;
            case 40:
                s = m, S = y, R = v;
                break;
            case 60:
            default:
                s = d, S = h, R = b;
                break
        }
        return u.jsx("svg", babelHelpers.extends({}, {
            0: {
                className: "x10l6tqk"
            },
            4: {
                className: "x10l6tqk x1xf60ip x1e0gzzx"
            },
            2: {
                className: "x10l6tqk x1xf60ip x1e0gzzx"
            },
            6: {
                className: "x10l6tqk x1xf60ip x1e0gzzx"
            },
            1: {
                className: "x10l6tqk x1xf60ip x1e0gzzx"
            },
            5: {
                className: "x10l6tqk x1xf60ip x1e0gzzx"
            },
            3: {
                className: "x10l6tqk x1xf60ip x1e0gzzx"
            },
            7: {
                className: "x10l6tqk x1xf60ip x1e0gzzx"
            }
        } [(l === 36) << 2 | (l === 60) << 1 | (l === 40) << 0], {
            "aria-hidden": !0,
            height: s,
            width: s,
            children: u.jsx("g", babelHelpers.extends({}, {
                0: {
                    className: "xeaay5l xa4qsjk xnjvcao x1esw782 x1bndym7"
                },
                1: {
                    className: "xeaay5l xa4qsjk xnjvcao x1esw782 x1bndym7 xorstpt"
                }
            } [!!o << 0], {
                children: u.jsx("circle", babelHelpers.extends({}, (e || (e = r("stylex"))).props(k.animationUploadingCircle, i === "default" ? k.circleStrokeDefault : k.circleStrokeMedia, l === 36 && k.animationUploadingCircleSize36, l === 40 && k.animationUploadingCircleSize40, l === 60 && k.animationUploadingCircleSize60, o && k.animationPaused), {
                    cx: S,
                    cy: S,
                    fill: "none",
                    r: R,
                    strokeWidth: l === 36 ? p : l === 40 ? _ : f
                }))
            }))
        }))
    }
    I.displayName = I.name + " [from " + i.id + "]", l.default = I
}), 98)