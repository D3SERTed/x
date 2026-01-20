__d("PolarisLoggedInCtaFalcoEvent", ["InstagramWebLoggedInCtaFalcoEvent", "PolarisLogger", "PolarisLoggerUtils", "PolarisPigeonLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return babelHelpers.extends({}, o("PolarisLogger").getExtra(e), {
            objid: o("PolarisLoggerUtils").trimAndSanitizeUrl(window.location.href)
        })
    }
    var s = {
            log: function(n) {
                var t = babelHelpers.extends({}, e(n())),
                    a = o("PolarisPigeonLogger").getState();
                r("InstagramWebLoggedInCtaFalcoEvent").log(function() {
                    return babelHelpers.extends({}, t, {
                        pigeon_session_id: a.session.sessionID
                    })
                })
            }
        },
        u = s;
    l.default = u
}), 98)