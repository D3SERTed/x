__d("polarisTransformReelEntities", ["PolarisReelModel", "PolarisUserModel", "polarisGetPostFromMediaDict", "polarisGetRelationshipFromUserDict", "polarisTransformEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, a, i;
        return {
            posts: r("polarisTransformEntities")((t = e.mediaDicts) != null ? t : {}, o("polarisGetPostFromMediaDict").getPostFromMediaDict),
            reels: r("polarisTransformEntities")((n = e.reelDicts) != null ? n : {}, function(e) {
                return r("PolarisReelModel").fromNativeResponse(e).toReduxStore()
            }),
            relationships: r("polarisTransformEntities")((a = e.userDicts) != null ? a : {}, r("polarisGetRelationshipFromUserDict")),
            users: r("polarisTransformEntities")((i = e.userDicts) != null ? i : {}, function(e) {
                return r("PolarisUserModel").fromNativeResponse(e).toReduxStore()
            })
        }
    }

    function s(t) {
        var n, r = e(t),
            o = Object.keys(r.reels)[0],
            a = r.reels[o],
            i = o.split(":").slice(0, 2).join(":");
        return a.id = i, r.reels = (n = {}, n[i] = a, n), r
    }
    l.transformReelEntities = e, l.transformHashtagOrLocationReelEntities = s
}), 98)