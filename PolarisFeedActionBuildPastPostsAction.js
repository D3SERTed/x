__d("PolarisFeedActionBuildPastPostsAction", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t, n = (t = e.groups) == null ? void 0 : t.past_posts;
        return n != null ? {
            ads: e.ads,
            comments: e.comments,
            feedItems: e.pastPostsFeedItems,
            feedToUpdate: "past_posts",
            paginationInfo: {
                cursor: n.nextMaxID,
                moreAvailable: n.nextMaxID != null,
                paginationSource: n.paginationSource
            },
            posts: e.posts,
            type: "FEED_PAGE_LOADED_V2",
            users: e.users
        } : null
    }
    i.buildPastPostsAction = e
}), 66)