__d("polarisChallengeTypesRe", ["Polarisbs_js_primitive", "polarisUtilsRe", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("polarisUtilsRe")),
        s = r("xigRequireInterop")(n("Polarisbs_js_primitive")),
        u = [];

    function c(e) {
        return e == null ? "" : e.label
    }

    function d(t) {
        return t == null ? "" : e.$pipe$unknown(s.null_undefined_to_opt(t.placeholder), "")
    }
    var m = [c, d],
        p = [],
        _ = [],
        f = [],
        g = [],
        h = [f, g],
        y = [m, p, _, h],
        C = [],
        b = [],
        v = [];

    function S(e) {
        return e ? "0" : "1"
    }
    var R = [S];

    function L(e) {
        switch (e) {
            case 0:
                return "0";
            case 1:
                return "1";
            case 2:
                return "3";
            case 3:
                return "2"
        }
    }
    var E = [L];
    l.ChallengeNavigation = u, l.ChallengePageNode = y, l.ChallengeWithChallengeNode = C, l.CompassionNode = b, l.Challenge = v, l.AcceptOfferedHelpChoice = R, l.SelectHelpMethodChoice = E
}), 34)