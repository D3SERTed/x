__d("polarisGetRelationshipFromUserDict", ["PolarisRelationshipState", "PolarisRelationshipTypes", "polarisRelationshipReducer"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.friendship_status;
        return t == null ? {} : {
            blockedByViewer: o("PolarisRelationshipState").stable(null),
            closeFriendOfViewer: o("PolarisRelationshipState").stable(t.is_bestie == null ? null : t.is_bestie ? o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_BESTIE : o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_NOT_BESTIE),
            favoritedByViewer: o("PolarisRelationshipState").stable(t.is_feed_favorite == null ? null : t.is_feed_favorite ? o("PolarisRelationshipTypes").FAVORITE_STATUS_FAVORITED : o("PolarisRelationshipTypes").FAVORITE_STATUS_NOT_FAVORITED),
            followedByViewer: o("polarisRelationshipReducer").getFollowStatus(t.following, t.outgoing_request),
            followsViewer: o("polarisRelationshipReducer").getFollowStatus(t.followed_by, t.incoming_request),
            hasBlockedViewer: o("PolarisRelationshipState").stable(t.blocking == null ? null : t.blocking ? o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED : o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            mutedPostsByViewer: o("PolarisRelationshipState").stable(t.muting == null ? null : t.muting ? o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_NOT_MUTED),
            mutedStoryByViewer: o("PolarisRelationshipState").stable(t.is_muting_reel == null ? null : t.is_muting_reel ? o("PolarisRelationshipTypes").MUTE_STORY_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_STORY_STATUS_NOT_MUTED),
            restrictedByViewer: o("PolarisRelationshipState").stable(t.is_restricted == null ? null : t.is_restricted ? o("PolarisRelationshipTypes").RESTRICT_STATUS_RESTRICTED : o("PolarisRelationshipTypes").RESTRICT_STATUS_UNRESTRICTED)
        }
    }
    l.default = e
}), 98)