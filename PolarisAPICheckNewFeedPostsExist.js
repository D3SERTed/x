__d("PolarisAPICheckNewFeedPostsExist", ["CometRelay", "PolarisAPICheckNewFeedPostsExistQuery.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        return o("CometRelay").fetchQuery(t, e !== void 0 ? e : e = n("PolarisAPICheckNewFeedPostsExistQuery.graphql"), {}).toPromise().then(function(e) {
            return {
                new_feed_posts_exist: (e == null ? void 0 : e.xdt_api__v1__new_feed_posts_exist.new_feed_posts_exist) === !0
            }
        })
    }
    l.checkNewFeedPostsExist = s
}), 98)