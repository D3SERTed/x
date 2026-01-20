__d("PolarisActivityStoryReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        clientTimestampInMS: 0,
        counts: {},
        countsRequested: !1,
        error: null,
        followRequests: {},
        loading: !1,
        maxId: null,
        newStories: {},
        oldStories: {},
        partition: {
            headers: [],
            indices: []
        },
        relationships: {
            failed: 0,
            loaded: 0,
            requested: 0
        },
        showBanner: !0,
        suggestedUsers: {},
        timestamp: 0
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "ACTIVITY_FEED_REQUESTED":
                return babelHelpers.extends({}, t, {
                    error: null,
                    loading: !0,
                    relationships: {
                        failed: 0,
                        loaded: 0,
                        requested: 0
                    }
                });
            case "ACTIVITY_FEED_LOADED":
                return babelHelpers.extends({}, t, {
                    clientTimestampInMS: n.payload.clientTimestampInMS,
                    error: null,
                    newStories: n.payload.new_stories,
                    oldStories: n.payload.old_stories,
                    partition: n.payload.partition,
                    suggestedUsers: n.payload.suggested_users,
                    timestamp: n.payload.timestamp
                });
            case "ACTIVITY_FEED_FAILED":
                return babelHelpers.extends({}, t, {
                    error: n.error,
                    loading: !1
                });
            case "ACTIVITY_FEED_CHECKED":
                return babelHelpers.extends({}, t, {
                    counts: {
                        comment_likes: 0,
                        comments: 0,
                        likes: 0,
                        relationships: 0,
                        usertags: 0
                    },
                    showBanner: !1
                });
            case "ACTIVITY_FEED_DELETE_STORY": {
                var r = babelHelpers.extends({}, t.newStories);
                delete r[n.pk];
                var o = babelHelpers.extends({}, t.oldStories);
                return delete o[n.pk], babelHelpers.extends({}, t, {
                    newStories: r,
                    oldStories: o
                })
            }
            case "ACTIVITY_FEED_HIDE_LOADER":
                return babelHelpers.extends({}, t, {
                    loading: !1
                });
            case "FOLLOW_REQUESTS_LOADED":
                return babelHelpers.extends({}, t, {
                    followRequests: n.payload.follow_requests
                });
            case "ACTIVITY_BANNER_DISMISSED":
                return babelHelpers.extends({}, t, {
                    showBanner: !1
                });
            case "NEXT_MAX_ID_RECEIVED":
                return babelHelpers.extends({}, t, {
                    maxId: n.maxId
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.activityStoryReducer = l
}), 66)