__d("polarisGetLocationFromGraphLocation", ["FBLogger", "PolarisUrlHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.has_public_page,
            n = e.id,
            a = e.lat,
            i = e.lng,
            l = e.name,
            s = e.profile_pic_url;
        return n == null || l == null ? (r("FBLogger")("polaris").mustfix("Got missing data for location %s", n != null ? n : ""), null) : {
            hasPublicPage: t,
            id: n,
            lat: a,
            lng: i,
            name: l,
            profilePictureUrl: s,
            slug: o("PolarisUrlHelpers").slugify(l)
        }
    }
    l.default = e
}), 98)