__d("IGDSChevronIcon.react", ["IGDSChevronUpOutlineIcon.react", "Locale", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["direction"],
        s, u = s || (s = o("react")),
        c = {
            back: 270,
            down: 180,
            next: 90,
            up: 0
        };

    function d(t) {
        var n = o("react-compiler-runtime").c(10),
            a, i;
        n[0] !== t ? (a = t.direction, i = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i) : (a = n[1], i = n[2]);
        var l = c[a];
        (a === "next" || a === "back") && (l = l * (o("Locale").isRTL() ? -1 : 1));
        var s = "rotate(" + l + "deg)",
            d;
        n[3] !== s ? (d = {
            display: "inline-block",
            transform: s
        }, n[3] = s, n[4] = d) : d = n[4];
        var m;
        n[5] !== i ? (m = u.jsx(r("IGDSChevronUpOutlineIcon.react"), babelHelpers.extends({}, i)), n[5] = i, n[6] = m) : m = n[6];
        var p;
        return n[7] !== d || n[8] !== m ? (p = u.jsx("span", {
            style: d,
            children: m
        }), n[7] = d, n[8] = m, n[9] = p) : p = n[9], p
    }
    l.default = d
}), 98)