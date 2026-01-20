__d("polarisMapWithTooltipRe", ["PolarisMapWithTooltip.react", "PolarisReasonReact", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("PolarisReasonReact")),
        s = r("xigRequireInterop")(n("PolarisMapWithTooltip.react"));

    function u(t, n, r) {
        return e.wrapJsForReason(s.default, {
            location: {
                lat: t.latitude,
                lng: t.longitude
            },
            tooltip: n
        }, r)
    }
    l.make = u
}), 34)