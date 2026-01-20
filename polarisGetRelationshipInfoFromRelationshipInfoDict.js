__d("polarisGetRelationshipInfoFromRelationshipInfoDict", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t = {
            blockedByViewer: e.blocking,
            favoritedByViewer: e.is_feed_favorite,
            followedByViewer: e.following,
            followsViewer: e.followed_by,
            hasRequestedViewer: e.incoming_request,
            mutedPostsByViewer: e.muting,
            mutedStoryByViewer: e.is_muting_reel,
            requestedByViewer: e.outgoing_request,
            restrictedByViewer: e.is_restricted
        };
        return t
    }
    i.default = e
}), 66)