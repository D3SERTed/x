__d("PolarisOpenExternalLinkLogger", ["OpenExternalLinkIgFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, o) {
        t === void 0 && (t = null), n === void 0 && (n = null), o === void 0 && (o = null), r("OpenExternalLinkIgFalcoEvent").log(function() {
            return {
                a_pk: n,
                containermodule: t,
                m_pk_s: o,
                raw_url: e
            }
        })
    }
    l.logOpenExternalLink = e
}), 98)