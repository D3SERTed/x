__d("LSE2EEMetadataSyncGroupUtils", ["gkx", "isArmadillo", "isInstamadillo", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("isArmadillo")() || r("gkx")("23910") === !0 && !r("isInstamadillo")(),
        s = r("qex")._("923") === !0 && !r("isInstamadillo")();

    function u() {
        return e
    }

    function c() {
        return e ? {
            groupId: 95
        } : null
    }

    function d() {
        return s ? {
            groupId: 95
        } : null
    }
    l.shouldAlwaysResetE2EEMetadata = u, l.getE2EEMetadataSyncGroup = c, l.getE2EEMetadataSyncGroupForIGDSyncGroup = d
}), 98)