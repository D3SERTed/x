__d("PolarisGraphChallengePageUnorderedList", ["cx", "PolarisReact", "PolarisReasonReact", "Polarisbs_array", "Polarisbs_curry", "Polarisbs_js_primitive", "xigRequireInterop"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = (e = r("xigRequireInterop"))(n("Polarisbs_array")),
        c = e(n("Polarisbs_curry")),
        d = e(n("PolarisReasonReact")),
        m = e(n("Polarisbs_js_primitive")),
        p = d.statelessComponent("GraphChallengePageUnorderedList");

    function _(e, t, r) {
        return [p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8], function() {
            return n("PolarisReact").createElement("ul", {
                className: "_aebb"
            }, u.mapi(function(e, r) {
                return n("PolarisReact").createElement("li", {
                    key: String(e),
                    className: "_aebc"
                }, c._2(t, m.null_undefined_to_opt(r.text), m.null_undefined_to_opt(r.html)))
            }, e.unordered_list_entries))
        }, p[10], p[11], p[12], p[13], p[14]]
    }
    l.component = p, l.make = _
}), 34)