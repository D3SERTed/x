__d("PolarisLocationReducer", ["filterObject", "polarisGetLocationFromNativeLocation"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        currentLocationID: null
    };

    function s(t, n) {
        t === void 0 && (t = e);
        var o = n;
        switch (o.type) {
            case "LOCATION_PAGE_LOADED_V2": {
                var a, i = r("polarisGetLocationFromNativeLocation")(o.locationData);
                return i ? babelHelpers.extends({}, t, (a = {
                    currentLocationID: i.id
                }, a[i.id] = babelHelpers.extends({}, t[i.id], r("filterObject")(i, Boolean)), a)) : t
            }
            case "LOCATION_PAGE_NAME_LOADED": {
                var l;
                return babelHelpers.extends({}, t, (l = {
                    currentLocationID: o.id
                }, l[o.id] = babelHelpers.extends({}, t[o.id], {
                    name: o.locationName
                }), l))
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.locationReducer = s
}), 98)