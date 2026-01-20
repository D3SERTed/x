__d("PolarisUnexpectedErrorIcon.react", ["fbt", "getRGBString_NOT_SSR_SAFE_DO_NOT_USE", "react", "react-compiler-runtime", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e = o("react-compiler-runtime").c(22),
            t = r("useCurrentDisplayMode")(),
            n;
        e[0] !== t ? (n = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE")("ig-primary-text", t), e[0] = t, e[1] = n) : n = e[1];
        var a = n,
            i;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = s._( /*BTDS*/ "Error"), e[2] = i) : i = e[2];
        var l;
        e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = u.jsxs("linearGradient", {
            gradientUnits: "userSpaceOnUse",
            id: "a",
            x1: "15.8742",
            x2: "31.8526",
            y1: "40.6539",
            y2: "16.3003",
            children: [u.jsx("stop", {
                offset: ".166667",
                stopColor: "#ffd600"
            }), u.jsx("stop", {
                offset: ".385417",
                stopColor: "#ff7a00"
            }), u.jsx("stop", {
                offset: ".609375",
                stopColor: "#ff0169"
            }), u.jsx("stop", {
                offset: ".838542",
                stopColor: "#d300c5"
            })]
        }), e[3] = l) : l = e[3];
        var c;
        e[4] !== a ? (c = u.jsx("path", {
            d: "m1 9h48",
            stroke: a,
            strokeWidth: "2"
        }), e[4] = a, e[5] = c) : c = e[5];
        var d, m, p;
        e[6] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx("circle", {
            cx: "5",
            cy: "5",
            r: "1"
        }), m = u.jsx("circle", {
            cx: "9",
            cy: "5",
            r: "1"
        }), p = u.jsx("circle", {
            cx: "13",
            cy: "5",
            r: "1"
        }), e[6] = d, e[7] = m, e[8] = p) : (d = e[6], m = e[7], p = e[8]);
        var _, f;
        e[9] !== a ? (_ = u.jsxs("g", {
            fill: a,
            children: [d, m, p]
        }), f = u.jsx("rect", {
            height: "48",
            rx: "3",
            stroke: a,
            strokeWidth: "2",
            width: "48",
            x: "1",
            y: "1"
        }), e[9] = a, e[10] = _, e[11] = f) : (_ = e[10], f = e[11]);
        var g;
        e[12] === Symbol.for("react.memo_cache_sentinel") ? (g = u.jsx("path", {
            clipRule: "evenodd",
            d: "m21.536 20c1.5396-2.6667 5.3886-2.6667 6.9282 0l6.9282 12c1.5396 2.6667-.3849 6-3.4641 6h-13.8564c-3.0792 0-5.0037-3.3333-3.4641-6zm5.1961 1c-.7698-1.3333-2.6943-1.3333-3.4641 0l-6.9282 12c-.7698 1.3333.1925 3 1.7321 3h13.8564c1.5396 0 2.5018-1.6667 1.732-3z",
            fill: "url(#a)",
            fillRule: "evenodd"
        }), e[12] = g) : g = e[12];
        var h, y;
        e[13] !== a ? (h = u.jsx("path", {
            d: "m24.083 24.9965c-.0447-.5364.3787-.9965.917-.9965s.9617.4601.917.9965l-.3755 4.5052c-.0234.2817-.2589.4983-.5415.4983s-.5181-.2166-.5415-.4983z",
            fill: a
        }), y = u.jsx("circle", {
            cx: "25",
            cy: "32",
            fill: a,
            r: "1"
        }), e[13] = a, e[14] = h, e[15] = y) : (h = e[14], y = e[15]);
        var C;
        return e[16] !== h || e[17] !== y || e[18] !== c || e[19] !== _ || e[20] !== f ? (C = u.jsxs("svg", {
            "aria-label": i,
            fill: "none",
            height: "50",
            role: "img",
            viewBox: "0 0 50 50",
            width: "50",
            xmlns: "http://www.w3.org/2000/svg",
            children: [l, c, _, f, g, h, y]
        }), e[16] = h, e[17] = y, e[18] = c, e[19] = _, e[20] = f, e[21] = C) : C = e[21], C
    }
    l.default = c
}), 226)