__d("polarisExploreMapReducer", ["polarisNormalizeMapPins", "polarisTransformMapPinEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        locations: {},
        pins: {},
        reels: {}
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "LOCATION_PAGE_LOADED_V2": {
                var r = n.locationData.nearby;
                if (r == null || r.pins == null) return t;
                var a = o("polarisTransformMapPinEntities").transformMapPinEntities(o("polarisNormalizeMapPins").normalizeMapPins(r.pins.filter(function(e) {
                    return e.media_id != null
                })).entities);
                return babelHelpers.extends({}, t, a)
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.exploreMapReducer = s
}), 98)