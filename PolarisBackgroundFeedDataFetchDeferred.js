__d("PolarisBackgroundFeedDataFetchDeferred", ["promiseDone", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("PolarisBackgroundFeedDataFetchEager").__setRef("PolarisBackgroundFeedDataFetchDeferred");

    function s(t) {
        r("promiseDone")(e.load().then(function(e) {
            e.runBackgroundFeedDataFetch(t)
        }))
    }
    l.runBackgroundFeedDataFetch = s
}), 98)