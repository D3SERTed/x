__d("polarisTransformMapPinEntities", ["PolarisReelModel", "polarisGetLocationFromLocationDict", "polarisGetPinsFromExploreMapPins", "polarisTransformEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, o;
        return {
            locations: r("polarisTransformEntities")((t = e.locationDicts) != null ? t : {}, r("polarisGetLocationFromLocationDict")),
            pins: r("polarisTransformEntities")((n = e.pinDicts) != null ? n : {}, r("polarisGetPinsFromExploreMapPins")),
            reels: r("polarisTransformEntities")((o = e.reelDicts) != null ? o : {}, function(e) {
                return r("PolarisReelModel").fromNativeResponse(e).toReduxStore()
            })
        }
    }
    l.transformMapPinEntities = e
}), 98)