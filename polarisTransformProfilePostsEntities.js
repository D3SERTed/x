__d("polarisTransformProfilePostsEntities", ["PolarisCommentModel", "PolarisPostModel", "PolarisUserModel", "polarisTransformEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return Object.keys(e).map(function(t) {
            return e[t]
        })
    }

    function s(t) {
        var n, o, a, i = r("polarisTransformEntities")((n = t.commentDicts) != null ? n : {}, function(e) {
                return r("PolarisCommentModel").fromNativeResponse(e).toReduxStore()
            }),
            l = r("polarisTransformEntities")((o = t.mediaDicts) != null ? o : {}, function(e) {
                return r("PolarisPostModel").fromNativeResponse(e).toReduxStore()
            }),
            s = r("polarisTransformEntities")((a = t.userDicts) != null ? a : {}, function(e) {
                return r("PolarisUserModel").fromNativeResponse(e).toReduxStore()
            });
        return {
            comments: e(i),
            posts: e(l),
            users: e(s)
        }
    }
    l.default = s
}), 98)