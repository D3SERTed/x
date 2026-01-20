__d("PolarisLoadingBar.react", ["Locale", "PolarisUA", "react", "react-compiler-runtime", "stylex", "vc-tracker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = "x1pudf4l-B",
        d = "xfa266b-B",
        m = "x18re5ia-B",
        p = {
            hidden: {
                display: "x1s85apg",
                $$css: !0
            },
            noAnimation: {
                animationName: "x1a5igra",
                $$css: !0
            },
            noDelay: {
                animationDelay: "x1uzojwf",
                $$css: !0
            },
            opacityContainer: {
                animationDuration: "x4afe7t",
                animationIterationCount: "x1v7wizp",
                animationName: "xqcmdr3",
                animationTimingFunction: "x1htlvfj",
                $$css: !0
            },
            rtl: {
                transform: "xpk2tj9",
                $$css: !0
            },
            slideInContainer: {
                animationDelay: "x1x1c4bx",
                animationDuration: "x1c74tu6",
                animationIterationCount: "x1v7wizp",
                animationName: "x1w55rbo",
                animationTimingFunction: "xa3vuyk",
                height: "xuoj239",
                transformOrigin: "xee5nap",
                width: "xh8yej3",
                willChange: "x1so62im",
                $$css: !0
            }
        };

    function _(t) {
        var n = o("react-compiler-runtime").c(18),
            a = t.hidden,
            i = t.xstyle,
            l;
        n[0] !== a ? (l = a === !0 ? {} : r("vc-tracker").VisualCompletionAttributes.LOADING_STATE, n[0] = a, n[1] = l) : l = n[1];
        var s = l,
            c;
        n[2] !== a || n[3] !== i ? (c = (e || (e = r("stylex")))(p.opacityContainer, o("PolarisUA").isDesktop() ? p.noAnimation : null, i, a === !0 && p.hidden, o("Locale").isRTL() ? p.rtl : null), n[2] = a, n[3] = i, n[4] = c) : c = n[4];
        var d;
        n[5] !== i ? (d = (e || (e = r("stylex")))(p.slideInContainer, o("PolarisUA").isDesktop() ? p.noDelay : null, i), n[5] = i, n[6] = d) : d = n[6];
        var m;
        n[7] === Symbol.for("react.memo_cache_sentinel") ? (m = {
            0: "x1x1c4bx x1c74tu6 xa4qsjk x1eg1fw9 x1esw782 x12zrl2 xuoj239 xee5nap xh8yej3 x1so62im",
            1: "x1c74tu6 xa4qsjk x1eg1fw9 x1esw782 x12zrl2 xuoj239 xee5nap xh8yej3 x1so62im x1uzojwf"
        } [!!o("PolarisUA").isDesktop() << 0], n[7] = m) : m = n[7];
        var _;
        n[8] !== s ? (_ = u.jsx("div", babelHelpers.extends({}, s, {
            className: m
        })), n[8] = s, n[9] = _) : _ = n[9];
        var f;
        n[10] !== d || n[11] !== _ || n[12] !== s ? (f = u.jsx("div", babelHelpers.extends({}, s, {
            className: d,
            children: _
        })), n[10] = d, n[11] = _, n[12] = s, n[13] = f) : f = n[13];
        var g;
        return n[14] !== c || n[15] !== f || n[16] !== s ? (g = u.jsx("div", babelHelpers.extends({}, s, {
            className: c,
            children: f
        })), n[14] = c, n[15] = f, n[16] = s, n[17] = g) : g = n[17], g
    }
    l.default = _
}), 98)