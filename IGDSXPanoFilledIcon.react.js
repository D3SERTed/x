__d("IGDSXPanoFilledIcon.react", ["IGDSSVGIconBase.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n, a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = s.jsx("polyline", {
            fill: "none",
            points: "20.643 3.357 12 12 3.353 20.647",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "3"
        }), a = s.jsx("line", {
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "3",
            x1: "20.649",
            x2: "3.354",
            y1: "20.649",
            y2: "3.354"
        }), t[0] = n, t[1] = a) : (n = t[0], a = t[1]);
        var i;
        return t[2] !== e ? (i = s.jsxs(r("IGDSSVGIconBase.react"), babelHelpers.extends({}, e, {
            viewBox: "0 0 24 24",
            children: [n, a]
        })), t[2] = e, t[3] = i) : i = t[3], i
    }
    var c = s.memo(u);
    l.default = c
}), 98)