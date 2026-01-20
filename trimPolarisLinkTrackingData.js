__d("trimPolarisLinkTrackingData", ["PolarisTrackingConstants", "URI"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        var n = new(e || (e = r("URI")))(t);
        return n.removeQueryData([o("PolarisTrackingConstants").TRACKING_CODE_PARAM, o("PolarisTrackingConstants").TRACKING_NODE_PARAM, o("PolarisTrackingConstants").EVENT_TRACE_ID]).toString()
    }
    l.default = s
}), 98)