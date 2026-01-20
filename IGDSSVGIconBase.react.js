__d("IGDSSVGIconBase.react", ["react", "react-compiler-runtime", "stylex", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = "drop-shadow(0 0 0.75px rgba(0, 0, 0, 0.42))",
        d = "drop-shadow(0 1px 0.5px rgba(0, 0, 0, 0.18))",
        m = "drop-shadow(0 2px 3px rgba(0, 0, 0, 0.2))",
        p = {
            root: {
                display: "x1lliihq",
                position: "x1n2onr6",
                $$css: !0
            },
            shadow: {
                filter: "x1hfr7tm",
                $$css: !0
            }
        },
        _ = {
            "challenge-link": {
                color: "x147svu5",
                $$css: !0
            },
            "gradient-orange": {
                color: "x1q64x2m",
                $$css: !0
            },
            "ig-badge": {
                color: "xxk16z8",
                $$css: !0
            },
            "ig-banner-background": {
                color: "x7dbv58",
                $$css: !0
            },
            "ig-close-friends-refreshed": {
                color: "xgicycq",
                $$css: !0
            },
            "ig-colors-button-primary-link-text": {
                color: "xl0gqc1",
                $$css: !0
            },
            "ig-elevated-background": {
                color: "x1qrl4i3",
                $$css: !0
            },
            "ig-elevated-separator": {
                color: "xt78tet",
                $$css: !0
            },
            "ig-error-or-destructive": {
                color: "xkmlbd1",
                $$css: !0
            },
            "ig-facebook-blue": {
                color: "x2ltsn7",
                $$css: !0
            },
            "ig-focus-stroke": {
                color: "x1uarppy",
                $$css: !0
            },
            "ig-highlight-background": {
                color: "x1g921b2",
                $$css: !0
            },
            "ig-link": {
                color: "x7l2uk3",
                $$css: !0
            },
            "ig-live-badge": {
                color: "xapd5gi",
                $$css: !0
            },
            "ig-primary-background": {
                color: "xqqdhr3",
                $$css: !0
            },
            "ig-primary-button": {
                color: "x173jzuc",
                $$css: !0
            },
            "ig-primary-icon": {
                color: "xyb1xck",
                $$css: !0
            },
            "ig-primary-text": {
                color: "x5n08af",
                $$css: !0
            },
            "ig-secondary-background": {
                color: "xnys4xv",
                $$css: !0
            },
            "ig-secondary-button": {
                color: "xqnirrm",
                $$css: !0
            },
            "ig-secondary-icon": {
                color: "x1cp0k07",
                $$css: !0
            },
            "ig-secondary-text": {
                color: "x1roi4f4",
                $$css: !0
            },
            "ig-separator": {
                color: "xmjyxvj",
                $$css: !0
            },
            "ig-stroke": {
                color: "xwvvxsp",
                $$css: !0
            },
            "ig-stroke-on-media": {
                color: "xq3z1fi",
                $$css: !0
            },
            "ig-stroke-prism": {
                color: "x1ttxmnt",
                $$css: !0
            },
            "ig-success": {
                color: "x127hrn9",
                $$css: !0
            },
            "ig-temporary-highlight": {
                color: "x1xlt76t",
                $$css: !0
            },
            "ig-tertiary-button-hover": {
                color: "x2bpzcn",
                $$css: !0
            },
            "ig-tertiary-icon": {
                color: "x10xgr34",
                $$css: !0
            },
            "ig-tertiary-text": {
                color: "xb88cxz",
                $$css: !0
            },
            "ig-text-on-color": {
                color: "xwmz7sl",
                $$css: !0
            },
            "ig-text-on-media": {
                color: "x1g9anri",
                $$css: !0
            },
            "post-separator": {
                color: "x1xik6o7",
                $$css: !0
            },
            "tos-box-shadow": {
                color: "x1arsvhq",
                $$css: !0
            },
            "web-always-black": {
                color: "x175jnsf",
                $$css: !0
            },
            "web-always-white": {
                color: "x9bdzbf",
                $$css: !0
            },
            "web-secondary-action": {
                color: "x1f1bo2u",
                $$css: !0
            }
        };

    function f(t) {
        var n = o("react-compiler-runtime").c(16),
            a = t.aspectRatio,
            i = t.children,
            l = t.viewBox,
            s = t.alt,
            c = t["aria-labelledby"],
            d = t.color,
            m = t["data-testid"],
            f = t.shadow,
            g = t.size,
            h = a === void 0 ? 1 : a,
            y = d === void 0 ? "ig-primary-text" : d,
            C = f === void 0 ? !1 : f,
            b = g === void 0 ? 24 : g,
            v = r("useCurrentDisplayMode")(),
            S;
        n[0] !== y || n[1] !== C ? (S = (e || (e = r("stylex"))).props(p.root, C && p.shadow, typeof y == "string" && _[y]), n[0] = y, n[1] = C, n[2] = S) : S = n[2];
        var R = typeof y == "string" ? "currentColor" : y[v],
            L = Math.ceil(b / h),
            E;
        n[3] !== s ? (E = u.jsx("title", {
            children: s
        }), n[3] = s, n[4] = E) : E = n[4];
        var k;
        return n[5] !== s || n[6] !== c || n[7] !== i || n[8] !== m || n[9] !== b || n[10] !== S || n[11] !== R || n[12] !== L || n[13] !== E || n[14] !== l ? (k = u.jsxs("svg", babelHelpers.extends({
            "aria-label": s,
            "aria-labelledby": c
        }, S, {
            "data-testid": void 0,
            fill: R,
            height: L,
            role: "img",
            viewBox: l,
            width: b,
            children: [E, i]
        })), n[5] = s, n[6] = c, n[7] = i, n[8] = m, n[9] = b, n[10] = S, n[11] = R, n[12] = L, n[13] = E, n[14] = l, n[15] = k) : k = n[15], k
    }
    l.default = f
}), 98)