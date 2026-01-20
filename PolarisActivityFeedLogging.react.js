__d("PolarisActivityFeedLogging.react", ["InstagramAfFilterEventsV2FalcoEvent", "InstagramODS", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef,
        d = new Map([
            ["ACTIVITY_STORIES", "web.activity_feed.activity_stories_view.show"],
            ["FOLLOW_REQUESTS", "web.activity_feed.follow_requests_view.show"],
            ["MEDIA_LIKERS", "web.activity_feed.media_likers_view.show"]
        ]);

    function m(e) {
        var t = o("react-compiler-runtime").c(3),
            n = c(null),
            a, i;
        t[0] !== e.view ? (a = function() {
            var t = e.view;
            if (t !== n) {
                var o = d.get(t);
                n.current = t, o != null && r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY(o)
            }
        }, i = [e.view, n], t[0] = e.view, t[1] = a, t[2] = i) : (a = t[1], i = t[2]), u(a, i)
    }

    function p(e, t, n) {
        r("InstagramAfFilterEventsV2FalcoEvent").log(function() {
            return {
                clicked_filters: t != null ? t : [],
                current_filters: n != null ? n : [],
                event_name: e,
                filters: ["tags", "comments", "follows", "verified", "following"]
            }
        })
    }
    l.useActivityFeedImpressionLogging = m, l.logActivityFeedFilterEvent = p
}), 98)