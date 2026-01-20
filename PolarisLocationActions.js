__d("PolarisLocationActions", ["PolarisLocationPostsTypes", "PolarisUserModel", "err", "polarisGetLocationMediaFromNativeLocation", "polarisNormalizeMediaDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return function(n) {
            n({
                id: t,
                locationName: e,
                type: "LOCATION_PAGE_NAME_LOADED"
            })
        }
    }

    function s(e) {
        return function(t) {
            var n, a, i, l;
            if (Object.keys(e.location_info).length === 0) throw r("err")("NativeLocation returned empty location_info data");
            var s = (n = (a = e[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RECENT]) == null ? void 0 : a.sections) != null ? n : [],
                u = (i = (l = e[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RANKED]) == null ? void 0 : l.sections) != null ? i : [],
                c = [].concat(u, s),
                d = o("polarisNormalizeMediaDicts").normalizeMediaDicts(o("polarisGetLocationMediaFromNativeLocation").getMediaFromLocationSections(c)).entities,
                m = d.mediaDicts,
                p = d.userDicts,
                _ = Object.keys(p != null ? p : []).map(function(e) {
                    return r("PolarisUserModel").fromNativeResponse(p[e]).toReduxStore()
                });
            t({
                locationData: e,
                media: Object.keys(m != null ? m : []).map(function(e) {
                    return m[e]
                }),
                type: "LOCATION_PAGE_LOADED_V2",
                users: _
            })
        }
    }
    l.loadLocationPageName = e, l.loadLocationPageV2 = s
}), 98)