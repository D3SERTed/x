__d("PolarisLoggedOutCtaDismissLogger", ["FBLogger", "PolarisLogger", "cr:8737", "getInstalledRelatedApps"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        r("getInstalledRelatedApps")().then(function(r) {
            if (n("cr:8737")) {
                var a = t === "postExternalSharingLanding" || t === "postPage" ? n("cr:8737").logCritical : n("cr:8737").log;
                a(function() {
                    return babelHelpers.extends({}, o("PolarisLogger").getAnonymousExtra({
                        cta_type: e,
                        is_dismissible: !0,
                        module: t
                    }), r)
                })
            }
        }).catch(function(e) {
            r("FBLogger")("ig_web").catching(e)
        })
    }
    l.logLoggedOutCtaDismissEvent = e
}), 98)