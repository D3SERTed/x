__d("PolarisPageTitle.react", ["polarisGetPageTitle", "polarisSetPageTitle", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect,
        u = "Instagram",
        c = " \u2022 ";

    function d(e, t) {
        return t == null || t === "" ? e : e !== "" ? "" + t.toString() + c + e.toString() : t
    }

    function m(e, t) {
        var n = t.badgeCount,
            r = t.badgeCountLimit,
            o = n > r ? "(" + r + "+)" : n > 0 ? "(" + n + ")" : "",
            a = o !== "" ? " " : "";
        return "" + o + a + e.toString()
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.badgeConfig,
            a = e.skipAppTitleBreadcrumb,
            i = e.title,
            l = a === void 0 ? !1 : a,
            c = l ? "" : u,
            p;
        return t[0] !== n || t[1] !== c || t[2] !== i ? (p = function() {
            var e = r("polarisGetPageTitle")(),
                t = d(c, i),
                o = n == null ? t : m(t, n);
            return r("polarisSetPageTitle")(o), (function() {
                r("polarisSetPageTitle")(e)
            })
        }, t[0] = n, t[1] = c, t[2] = i, t[3] = p) : p = t[3], s(p, void 0), null
    }
    l.default = p
}), 98)