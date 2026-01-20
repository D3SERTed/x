__d("PolarisProfileLogger", ["InstagramODS", "InstagramWebProfileChainedLoadFailureFalcoEvent", "PolarisFalcoErrorEventUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        r("InstagramODS").incr("web.profile.chaining_query.failure"), r("InstagramWebProfileChainedLoadFailureFalcoEvent").log(function() {
            return babelHelpers.extends({}, o("PolarisFalcoErrorEventUtils").getErrorLoggerData(e))
        })
    }
    l.logProfileChainedLoadFailure = e
}), 98)