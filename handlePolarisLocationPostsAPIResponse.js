__d("handlePolarisLocationPostsAPIResponse", ["polarisNormalizeMediaDicts", "polarisTransformProfilePostsEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return function(t, n) {
            var a = o("polarisNormalizeMediaDicts").normalizeMediaDicts(e).entities,
                i = r("polarisTransformProfilePostsEntities")(a),
                l = i.posts,
                s = i.users;
            return t({
                posts: l,
                type: "LOCATION_POSTS_RELAY_SYNC",
                users: s
            })
        }
    }
    l.default = e
}), 98)