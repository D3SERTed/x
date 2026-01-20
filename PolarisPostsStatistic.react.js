__d("PolarisPostsStatistic.react", ["fbt", "PolarisSocialProofStatistic.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        return s._( /*BTDS*/ "{count} post", [s._param("count", e)])
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        return s._( /*BTDS*/ "{count} posts", [s._param("count", e)])
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.href,
            a = e.onClick,
            i = e.onMouseEnter,
            l = e.useSemiboldText,
            s = e.value,
            m = e.variant,
            p = l === void 0 ? !1 : l,
            _;
        return t[0] !== n || t[1] !== a || t[2] !== i || t[3] !== p || t[4] !== s || t[5] !== m ? (_ = u.jsx(r("PolarisSocialProofStatistic.react"), {
            href: n,
            onClick: a,
            onMouseEnter: i,
            pluralLabel: d,
            shortenNumber: !1,
            singularLabel: c,
            testid: void 0,
            useSemiboldText: p,
            value: s,
            variant: m
        }), t[0] = n, t[1] = a, t[2] = i, t[3] = p, t[4] = s, t[5] = m, t[6] = _) : _ = t[6], _
    }
    l.default = m
}), 226)