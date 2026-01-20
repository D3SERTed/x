__d("PolarisFeedQueryConstants", ["PolarisConfig", "PolarisFeedState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["GraphStoriesInFeedItem", "GraphSuggestedUserFeedUnit", o("PolarisFeedState").END_OF_FEED_DEMARCATOR_TYPE]),
        s = {
            device_id: o("PolarisConfig").getDeviceId(),
            is_async_ads_double_request: "0",
            is_async_ads_in_headload_enabled: "0",
            is_async_ads_rti: "0",
            rti_delivery_backend: "0"
        };
    l.NON_ORGANIC_FEED_ITEMS = e, l.FEED_TIMELINE_REQUEST_BODY = s
}), 98)