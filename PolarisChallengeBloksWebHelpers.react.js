__d("PolarisChallengeBloksWebHelpers.react", ["IGWebBloksApp", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.bloksData,
            r;
        if (t[0] !== n.units) {
            var a = n.units.map(d);
            r = a.map(c), t[0] = n.units, t[1] = r
        } else r = t[1];
        var i;
        return t[2] !== r ? (i = s.jsx(s.Fragment, {
            children: r
        }), t[2] = r, t[3] = i) : i = t[3], i
    }

    function c(e, t) {
        return e !== null ? s.jsx(r("IGWebBloksApp"), {
            payload: e
        }, t) : null
    }

    function d(e) {
        var t;
        return (t = e == null ? void 0 : e.bloks_data) != null ? t : null
    }
    l.ChallengeBloksRenderer = u
}), 98)