__d("IGDInboxErrorState.react", ["IGDUncaughtErrorState.react", "cr:9977", "react", "react-compiler-runtime", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t = o("react-compiler-runtime").c(10),
            a = e.error,
            i = a,
            l = r("useCurrentDisplayMode")(),
            u;
        t[0] !== a || t[1] !== l ? (u = n("cr:9977") == null ? void 0 : n("cr:9977")(a, l), t[0] = a, t[1] = l, t[2] = u) : u = t[2];
        var c = u;
        if (c != null) {
            var d, m = (d = c.action) == null ? void 0 : d.onPress,
                p;
            return t[3] !== c.body || t[4] !== c.headline || t[5] !== i || t[6] !== m ? (p = s.jsx(r("IGDUncaughtErrorState.react"), {
                description: c.body,
                error: i,
                header: c.headline,
                onPress: m
            }), t[3] = c.body, t[4] = c.headline, t[5] = i, t[6] = m, t[7] = p) : p = t[7], p
        } else {
            var _;
            return t[8] !== a ? (_ = s.jsx(r("IGDUncaughtErrorState.react"), {
                error: a
            }), t[8] = a, t[9] = _) : _ = t[9], _
        }
    }
    l.default = c
}), 98)