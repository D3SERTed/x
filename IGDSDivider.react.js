__d("IGDSDivider.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.style,
            r = e.variant,
            a = n === void 0 ? "default" : n,
            i = r === void 0 ? "horizontal" : r,
            l;
        t[0] !== a || t[1] !== i ? (l = {
            0: "x11mr3az x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak xjm9jq1 xh8yej3",
            2: "x11mr3az x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak x5yr21d x1i1rx1s",
            1: "x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak xjm9jq1 xh8yej3 x1e9ncm4",
            3: "x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak x5yr21d x1i1rx1s x1e9ncm4"
        } [(i === "vertical") << 1 | (a === "elevated") << 0], t[0] = a, t[1] = i, t[2] = l) : l = t[2];
        var u = l,
            c;
        return t[3] !== u || t[4] !== i ? (c = i === "horizontal" ? s.jsx("hr", {
            className: u
        }) : s.jsx("div", {
            className: u
        }), t[3] = u, t[4] = i, t[5] = c) : c = t[5], c
    }
    l.default = u
}), 98)