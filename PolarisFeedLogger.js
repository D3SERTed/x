__d("PolarisFeedLogger", ["InstagramODS", "InstagramWebFeedPageExtrasLoadFailureFalcoEvent", "InstagramWebReelTrayRefreshFailureFalcoEvent", "InstagramWebStoriesLoadFailureFalcoEvent", "PolarisFalcoErrorEventUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        r("InstagramODS").incr("web.stories.fetch_data.failure"), r("InstagramWebStoriesLoadFailureFalcoEvent").log(function() {
            return babelHelpers.extends({}, o("PolarisFalcoErrorEventUtils").getErrorLoggerData(e))
        })
    }

    function s(e) {
        r("InstagramODS").incr("web.reel_tray.refresh.failure"), r("InstagramWebReelTrayRefreshFailureFalcoEvent").log(function() {
            return babelHelpers.extends({}, o("PolarisFalcoErrorEventUtils").getErrorLoggerData(e))
        })
    }

    function u(e) {
        r("InstagramODS").incr("web.feed.load_page_extras.failure"), r("InstagramWebFeedPageExtrasLoadFailureFalcoEvent").log(function() {
            return babelHelpers.extends({}, o("PolarisFalcoErrorEventUtils").getErrorLoggerData(e))
        })
    }
    l.logStoriesLoadFailure = e, l.logReelTrayRefreshFailure = s, l.logFeedPageExtrasLoadFailure = u
}), 98)