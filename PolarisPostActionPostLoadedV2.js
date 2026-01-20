__d("PolarisPostActionPostLoadedV2", ["PolarisCommentModel", "PolarisPostModel", "PolarisUserModel", "polarisNormalizeMediaDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var a = o("polarisNormalizeMediaDicts").normalizeMediaDicts([].concat(e)),
            i = a.entities.mediaDicts || [],
            l = a.entities.userDicts || [],
            s = a.entities.commentDicts || [],
            u = [].concat(Object.keys(i).map(function(e) {
                return babelHelpers.extends({}, r("PolarisPostModel").fromNativeResponse(i[e]).toReduxStore(), {
                    isSponsored: (n == null ? void 0 : n.has(e)) === !0
                })
            })),
            c = [].concat(Object.keys(l).map(function(e) {
                return r("PolarisUserModel").fromNativeResponse(l[e]).toReduxStore()
            })),
            d = [].concat(Object.keys(s).map(function(e) {
                return r("PolarisCommentModel").fromNativeResponse(s[e]).toReduxStore()
            }));
        return {
            comments: d,
            posts: u,
            shortCode: t,
            type: "POST_LOADED_V2",
            users: c
        }
    }
    l.postLoadedV2 = e
}), 98)