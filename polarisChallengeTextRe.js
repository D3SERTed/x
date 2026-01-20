__d("polarisChallengeTextRe", ["PolarisChallengeText.react", "PolarisReasonReact", "Polarisbs_js_null_undefined", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("PolarisReasonReact")),
        s = r("xigRequireInterop")(n("PolarisChallengeText.react")),
        u = r("xigRequireInterop")(n("Polarisbs_js_null_undefined"));

    function c(e) {
        if (e) switch (e[0]) {
            case 0:
                return ["bodyCopy"];
            case 1:
                return ["footer"];
            case 2:
                return ["leftBodyCopy"];
            case 3:
                return ["leftSectionHeading"];
            case 4:
                return ["sectionHeading"];
            case 5:
                return ["subheading"]
        } else return 0
    }

    function d(t, n) {
        return e.wrapJsForReason(s.default, {
            variant: u.fromOption(c(t))
        }, n)
    }
    l.variantFromOpt = c, l.make = d
}), 34)