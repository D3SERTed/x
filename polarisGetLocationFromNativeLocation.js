__d("polarisGetLocationFromNativeLocation", ["FBLogger", "PolarisUrlHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, a = e.location_info,
            i = a.category,
            l = a.hours,
            s = a.ig_business,
            u = a.lat,
            c = a.lng,
            d = a.location_address,
            m = a.location_city,
            p = a.location_id,
            _ = a.location_zip,
            f = a.media_count,
            g = a.name,
            h = a.phone,
            y = a.price_range;
        return p == null || g == null ? (r("FBLogger")("polaris").mustfix("Got missing data for location %s", p != null ? p : ""), null) : {
            address: d,
            category: i,
            city: m,
            hours: l,
            id: p,
            lat: u,
            lng: c,
            mediaCount: f,
            name: g,
            phone: h,
            priceRange: y,
            profilePictureUrl: s == null || (t = s.profile) == null ? void 0 : t.profile_pic_url,
            slug: o("PolarisUrlHelpers").slugify(g),
            username: s == null || (n = s.profile) == null ? void 0 : n.username,
            zipCode: _
        }
    }
    l.default = e
}), 98)