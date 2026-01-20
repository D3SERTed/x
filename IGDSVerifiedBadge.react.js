__d("IGDSVerifiedBadge.react", ["fbt", "IGDSVerifiedIcon.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            dark: "rgb(0, 149, 246)",
            light: "rgb(0, 149, 246)"
        },
        d = s._( /*BTDS*/ "Verified");

    function m(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.isOverMedia,
            a = e.size,
            i = n === void 0 ? !1 : n,
            l = a === void 0 ? "small" : a,
            s = l === "small" ? 12 : 18,
            m = i ? "ig-text-on-media" : c,
            p;
        return t[0] !== s || t[1] !== m ? (p = u.jsx(r("IGDSVerifiedIcon.react"), {
            alt: d,
            color: m,
            size: s
        }), t[0] = s, t[1] = m, t[2] = p) : p = t[2], p
    }
    l.default = m
}), 226)