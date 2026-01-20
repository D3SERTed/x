__d("PolarisChallengeBulletList.react", ["IGDSBox.react", "IGDSTextVariants.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.items,
            r;
        t[0] !== n ? (r = n.map(c), t[0] = n, t[1] = r) : r = t[1];
        var a = r,
            i;
        return t[2] !== a ? (i = s.jsx(s.Fragment, {
            children: a
        }), t[2] = a, t[3] = i) : i = t[3], i
    }

    function c(e, t) {
        return s.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginStart: e.startsWith("\u2022") ? 3 : 0,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                zeroMargin: !0,
                children: e
            })
        }, t)
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = u
}), 98)