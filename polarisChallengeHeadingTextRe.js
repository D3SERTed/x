__d("polarisChallengeHeadingTextRe", ["PolarisChallengeHeadingText.react", "PolarisReasonReact", "Polarisbs_js_null_undefined", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("PolarisReasonReact")),
        s = r("xigRequireInterop")(n("Polarisbs_js_null_undefined")),
        u = r("xigRequireInterop")(n("PolarisChallengeHeadingText.react"));

    function c(e) {
        return e ? e[0] ? ["noSubheading"] : ["minimalHeading"] : 0
    }

    function d(t, n) {
        return e.wrapJsForReason(u.default, {
            variant: s.fromOption(c(t))
        }, n)
    }
    l.variantFromOpt = c, l.make = d
}), 34)