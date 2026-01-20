__d("polarisLogReelPlaybackEntry", ["PolarisStoriesLoggingUtils", "ReelPlaybackEntryFalcoEvent", "browserHistory_DO_NOT_USE", "nullthrows", "polarisStorySelectors"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        n === void 0 && (n = 0);
        var a = r("nullthrows")(o("polarisStorySelectors").getContainerModuleFromEntrypoint(o("browserHistory_DO_NOT_USE").browserHistory.location.pathname)),
            i = o("polarisStorySelectors").getCurrentPost(e),
            l = o("polarisStorySelectors").getCurrentReel(e),
            s = o("polarisStorySelectors").getStoriesContent(e),
            u = s.feedTray,
            c = s.traySession,
            d = o("polarisStorySelectors").getSeenCountInStoryTray(e),
            m = -1;
        d >= 0 && (m = r("nullthrows")(u).count() - d);
        var p = i != null ? i.id : "";
        r("ReelPlaybackEntryFalcoEvent").log(function() {
            return {
                a_pk: t,
                has_my_reel: o("polarisStorySelectors").currentFeedIsHome(e) && e.users.viewerId != null && o("polarisStorySelectors").userHasReel(e, e.users.viewerId) ? "1" : "0",
                is_audience_close_friend: (i == null ? void 0 : i.audience) === "MediaAudience.BESTIES",
                m_pk: p + "_" + (t != null ? t : ""),
                module_name: a,
                new_reel_count: String(m),
                reel_id: l == null ? void 0 : l.id,
                reel_type: o("PolarisStoriesLoggingUtils").getTypeForLogging(l == null ? void 0 : l.type),
                tray_position: String(n),
                tray_session_id: c,
                viewed_reel_count: String(d),
                viewer_session_id: e.stories.viewerSession
            }
        })
    }
    l.default = e
}), 98)