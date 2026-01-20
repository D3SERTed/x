__d("FBAppEvents", ["ApiClient", "FBPixelEndpoint"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e(e, t, n, o, a) {
        var i = {};
        o != null && (i.vts = o.toString()), a != null && (i.at = a), r("FBPixelEndpoint").sendEvent(e.toString(), t, n, i)
    }

    function t(e, t, r, o) {
        t = "/" + t + "/user_properties", e = {
            data: [{
                user_unique_id: e,
                custom_data: r
            }]
        }, n("ApiClient").graph(t, "post", e, o)
    }
    i.logEvent = e, i.updateUserProperties = t
}, 98)