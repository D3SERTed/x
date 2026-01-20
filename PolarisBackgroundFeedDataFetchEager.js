__d("PolarisBackgroundFeedDataFetchEager", ["CometRelay", "CurrentUser", "PolarisFeedActionLoadFeedPageExtras", "PolarisFeedQueryConstants", "PolarisFeedTimelineRootV2Query.graphql", "PolarisRelayEnvironmentFactory", "getPolarisFeedInitialPageSize.entrypointutils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = r("PolarisRelayEnvironmentFactory").getForActorID(r("CurrentUser").getPossiblyNonFacebookUserID()),
            n = o("PolarisFeedQueryConstants").FEED_TIMELINE_REQUEST_BODY;
        o("CometRelay").fetchQuery(t, r("PolarisFeedTimelineRootV2Query.graphql"), {
            data: n,
            first: o("getPolarisFeedInitialPageSize.entrypointutils").getPolarisFeedInitialPageSize(),
            variant: "home"
        }).subscribe({}), e.dispatch(o("PolarisFeedActionLoadFeedPageExtras").loadFeedPageExtras())
    }
    l.runBackgroundFeedDataFetch = e
}), 98)