__d("handlePolarisProfilePostsAPIResponse", ["PolarisProfilePostsModel", "polarisNormalizeMediaDicts", "polarisTransformProfilePostsEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        return n === void 0 && (n = null),
            function(a, i) {
                if (t != null) {
                    var l = r("PolarisProfilePostsModel").fromNativeResponse(e).toReduxStore(),
                        s = o("polarisNormalizeMediaDicts").normalizeMediaDicts(e.items).entities,
                        u = r("polarisTransformProfilePostsEntities")(s),
                        c = u.posts,
                        d = u.comments,
                        m = u.users;
                    return n != null && (c = c.filter(function(e) {
                        return e.id !== n
                    })), a({
                        comments: d,
                        data: l,
                        posts: c,
                        type: "PROFILE_POSTS_UPDATED_V2",
                        userId: t,
                        users: m
                    })
                }
            }
    }
    l.default = e
}), 98)