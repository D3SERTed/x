__d("PolarisChallengeFooterLink.react", ["PolarisChallengeLink.react", "PolarisChallengeStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.onClick,
            a = e.requestInFlight,
            i = e.text,
            l;
        t[0] !== n || t[1] !== a ? (l = function() {
            a || n()
        }, t[0] = n, t[1] = a, t[2] = l) : l = t[2];
        var u = l,
            c;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
            className: "xpvyfi4 x1s85apg xi4dl9 x1q0g3np x1fhwpqd x1lr0zt7 xr1yuqi x11t971q xod5an3 xvc5jky x1miatn0 xeq5yr9"
        }, t[3] = c) : c = t[3];
        var d = i == null ? o("PolarisChallengeStrings").GO_BACK_TEXT : i,
            m;
        return t[4] !== u || t[5] !== d ? (m = s.jsx("div", babelHelpers.extends({}, c, {
            children: s.jsx(r("PolarisChallengeLink.react"), {
                href: "#",
                onClick: u,
                children: d
            })
        })), t[4] = u, t[5] = d, t[6] = m) : m = t[6], m
    }
    l.default = u
}), 98)