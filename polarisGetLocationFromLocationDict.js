__d("polarisGetLocationFromLocationDict", ["FBLogger", "PolarisUrlHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.lat,
            n = e.lng,
            a = e.name,
            i = e.pk,
            l = e.profile_pic_url;
        return i == null || a == null ? (r("FBLogger")("polaris").mustfix("Got missing data for location %s", i != null ? i : ""), null) : {
            hasPublicPage: !0,
            id: i,
            lat: t,
            lng: n,
            name: a,
            profilePictureUrl: l,
            slug: o("PolarisUrlHelpers").slugify(a)
        }
    }
    l.default = e
}), 98)