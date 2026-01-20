__d("PolarisDirectNavItemBadge.react", ["IGDSBadge.react", "PolarisBadgeStyles", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.badgeText;
        if (n == null) return null;
        var a = n.length,
            i;
        t[0] !== a ? (i = {
            0: {
                className: "x4fivb0 xmn1u35 x10l6tqk xn0lweg x1vjfegm"
            },
            2: {
                className: "xmn1u35 x10l6tqk xn0lweg x1vjfegm x1bwh5ca"
            },
            1: {
                className: "xmn1u35 x10l6tqk xn0lweg x1vjfegm x1djklsm"
            },
            3: {
                className: "xmn1u35 x10l6tqk xn0lweg x1vjfegm x1djklsm"
            }
        } [(a === 2) << 1 | (a === 3) << 0], t[0] = a, t[1] = i) : i = t[1];
        var l;
        t[2] !== n ? (l = s.jsx(r("IGDSBadge.react"), {
            xstyle: r("PolarisBadgeStyles").badgeBorder,
            children: n
        }), t[2] = n, t[3] = l) : l = t[3];
        var u;
        return t[4] !== i || t[5] !== l ? (u = s.jsx("div", babelHelpers.extends({}, i, {
            children: l
        })), t[4] = i, t[5] = l, t[6] = u) : u = t[6], u
    }
    l.default = u
}), 98)