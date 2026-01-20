__d("PolarisLiveLogger", ["IgLiveCommentImpressionFalcoEvent", "IgLiveReactionFalcoEvent", "IgLiveViewerEndScreenImpressionFalcoEvent", "ReelPlaybackEntryFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.cobroadcasters.length > 0 ? "live_with" : "live"
    }

    function s(e) {
        var t = e.broadcastId,
            n = e.broadcastOwnerId,
            o = e.entrypoint,
            a = e.mediaId;
        r("IgLiveReactionFalcoEvent").log(function() {
            return {
                a_pk: n,
                broadcast_id: t,
                container_module: o,
                m_pk: a + "_" + n,
                reaction_type: "comment"
            }
        })
    }

    function u(e) {
        var t = e.broadcastId,
            n = e.broadcastOwnerId,
            o = e.commenterId,
            a = e.commentId,
            i = e.mediaId;
        r("IgLiveCommentImpressionFalcoEvent").log(function() {
            return {
                a_pk: n,
                broadcast_id: t,
                c_pk: a,
                ca_pk: o,
                m_pk: i + "_" + n
            }
        })
    }

    function c(e) {
        var t = e.broadcastOwnerId,
            n = e.entrypoint,
            o = e.mediaId,
            a = e.trayPosition,
            i = e.traySessionId,
            l = e.viewedReelCount,
            s = e.viewerSessionId;
        r("ReelPlaybackEntryFalcoEvent").log(function() {
            return {
                a_pk: t,
                has_my_reel: "0",
                is_audience_close_friend: !1,
                m_pk: o + "_" + t,
                module_name: n,
                new_reel_count: "-1",
                reel_type: "live",
                tray_position: String(a),
                tray_session_id: i,
                viewed_reel_count: String(l),
                viewer_session_id: s
            }
        })
    }

    function d(e) {
        var t = e.broadcastOwnerId,
            n = e.entrypoint,
            o = e.mediaId,
            a = e.viewerSessionId;
        r("IgLiveViewerEndScreenImpressionFalcoEvent").log(function() {
            return {
                a_pk: t,
                container_module: n,
                m_pk: o + "_" + t,
                viewer_session_id: a
            }
        })
    }
    l.getReelTypeForLogging = e, l.logLiveComment = s, l.logCommentImpression = u, l.logReelPlaybackEntry = c, l.logVideoEndScreenImpression = d
}), 98)