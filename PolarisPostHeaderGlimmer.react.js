__d("PolarisPostHeaderGlimmer.react", ["IGDSGlimmer.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            avatar: {
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                height: "x10w6t97",
                marginInlineEnd: "xbmvrgn",
                width: "x1td3qas",
                $$css: !0
            },
            headerInfoText: {
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                height: "x1kpxq89",
                marginBottom: "xahult9",
                marginTop: "x7r5mf7",
                $$css: !0
            },
            location: {
                width: "x1exxlbk",
                $$css: !0
            },
            username: {
                width: "xifkd7f",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(16),
            n = e.index,
            a = n === void 0 ? 0 : n,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
            className: "x6s0dn4 x78zum5 x1q0g3np"
        }, t[0] = i) : i = t[0];
        var l;
        t[1] !== a ? (l = s.jsx(r("IGDSGlimmer.react"), {
            index: a,
            xstyle: u.avatar
        }), t[1] = a, t[2] = l) : l = t[2];
        var c;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
            className: "x78zum5 xdt5ytf"
        }, t[3] = c) : c = t[3];
        var d;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (d = [u.headerInfoText, u.username], t[4] = d) : d = t[4];
        var m;
        t[5] !== a ? (m = s.jsx(r("IGDSGlimmer.react"), {
            index: a,
            xstyle: d
        }), t[5] = a, t[6] = m) : m = t[6];
        var p = a + 1,
            _;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = [u.headerInfoText, u.location], t[7] = _) : _ = t[7];
        var f;
        t[8] !== p ? (f = s.jsx(r("IGDSGlimmer.react"), {
            index: p,
            xstyle: _
        }), t[8] = p, t[9] = f) : f = t[9];
        var g;
        t[10] !== m || t[11] !== f ? (g = s.jsxs("div", babelHelpers.extends({}, c, {
            children: [m, f]
        })), t[10] = m, t[11] = f, t[12] = g) : g = t[12];
        var h;
        return t[13] !== g || t[14] !== l ? (h = s.jsxs("div", babelHelpers.extends({}, i, {
            children: [l, g]
        })), t[13] = g, t[14] = l, t[15] = h) : h = t[15], h
    }
    l.default = c
}), 98)