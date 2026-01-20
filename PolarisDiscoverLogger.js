__d("PolarisDiscoverLogger", ["InstagramODS", "InstagramWebDiscoverPostLoadFailureFalcoEvent", "PolarisFalcoErrorEventUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        r("InstagramODS").incr("web.discover.posts_loaded.failure"), r("InstagramWebDiscoverPostLoadFailureFalcoEvent").log(function() {
            return babelHelpers.extends({}, o("PolarisFalcoErrorEventUtils").getErrorLoggerData(e))
        })
    }
    l.logDiscoverPostLoadFailure = e
}), 98)