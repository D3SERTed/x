__d("polarisTransformActivityFeedUserEntities", ["polarisGetUserFromUserDict", "polarisTransformEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return {
            users: r("polarisTransformEntities")(e != null ? e : {}, r("polarisGetUserFromUserDict"))
        }
    }
    l.default = e
}), 98)