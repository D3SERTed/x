__d("PolarisGraphChallengePageLabeledList", ["cx", "PolarisReact", "PolarisReasonReact", "Polarisbs_array", "xigRequireInterop"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = r("xigRequireInterop")(n("Polarisbs_array")),
        u = r("xigRequireInterop")(n("PolarisReasonReact")),
        c = u.statelessComponent("GraphChallengePageLabeledList");

    function d(e, t) {
        return [c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7], c[8], function() {
            return n("PolarisReact").createElement("div", {
                className: "_ae2g"
            }, n("PolarisReact").createElement("div", {
                className: "_ae2h"
            }, e.list_item_label), n("PolarisReact").createElement("div", {
                className: "_ae2i"
            }, e.list_item_text))
        }, c[10], c[11], c[12], c[13], c[14]]
    }
    var m = [c, d],
        p = u.statelessComponent("GraphChallengePageLabeledList");

    function _(t, r) {
        return [p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8], function() {
            return n("PolarisReact").createElement("div", {
                className: "_ae2j"
            }, e.mapi(function(e, t) {
                return u.element([String(e)], 0, d(t, []))
            }, t.labeled_list_entries))
        }, p[10], p[11], p[12], p[13], p[14]]
    }
    l.LabeledListItem = m, l.component = p, l.make = _
}), 34)