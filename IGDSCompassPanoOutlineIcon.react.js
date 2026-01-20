__d("IGDSCompassPanoOutlineIcon.react", ["IGDSSVGIconBase.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(5),
            n, a, i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = s.jsx("polygon", {
            fill: "none",
            points: "13.941 13.953 7.581 16.424 10.06 10.056 16.42 7.585 13.941 13.953",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2"
        }), a = s.jsx("polygon", {
            fillRule: "evenodd",
            points: "10.06 10.056 13.949 13.945 7.581 16.424 10.06 10.056"
        }), i = s.jsx("circle", {
            cx: "12.001",
            cy: "12.005",
            fill: "none",
            r: "10.5",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2"
        }), t[0] = n, t[1] = a, t[2] = i) : (n = t[0], a = t[1], i = t[2]);
        var l;
        return t[3] !== e ? (l = s.jsxs(r("IGDSSVGIconBase.react"), babelHelpers.extends({}, e, {
            viewBox: "0 0 24 24",
            children: [n, a, i]
        })), t[3] = e, t[4] = l) : l = t[4], l
    }
    var c = s.memo(u);
    l.default = c
}), 98)