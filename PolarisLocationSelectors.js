__d("PolarisLocationSelectors", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return function(t) {
            var n;
            return (n = t.locations[e]) != null ? n : null
        }
    }

    function l(e) {
        var t;
        return e.locations.currentLocationID == null ? null : (t = e.locations[e.locations.currentLocationID]) == null ? void 0 : t.name
    }
    i.getLocation = e, i.getCurrentLocationName = l
}), 66)