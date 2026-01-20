__d("polarisGetLocationMediaFromNativeLocation", ["PolarisLocationPostsTypes", "PolarisMediaModel", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.filter(function(e) {
            return e.layout_content.medias != null
        }).map(function(e) {
            return e.layout_content.medias
        }).flat().map(function(e) {
            return new(r("PolarisMediaModel"))(e.media)
        })
    }

    function s(t) {
        var n = t.more_available,
            r = t.next_max_id,
            o = t.next_media_ids,
            a = t.next_page,
            i = t.sections,
            l = e(i),
            s = {
                endCursor: r,
                hasNextPage: n,
                nextMediaIds: o,
                nextPage: a
            },
            u = l.map(function(e) {
                return e.getPostId()
            });
        return [s, u]
    }

    function u(e) {
        var t, n = e[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RANKED] != null ? s(e[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RANKED]) : [null, null],
            a = n[0],
            i = n[1],
            l = e[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RECENT] != null ? s(e[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RECENT]) : [null, null],
            u = l[0],
            c = l[1],
            d = (t = e.nearby) == null || (t = t.pins) == null ? void 0 : t.flatMap(function(e) {
                return e.media_id
            }).filter(Boolean);
        return {
            count: e[o("PolarisLocationPostsTypes").LOCATION_TAB_TYPES.RANKED] != null ? r("nullthrows")(i).length : r("nullthrows")(c).length,
            paginationV2: u,
            pinsIds: d != null ? d : [],
            postIds: c,
            topPostIds: i
        }
    }
    l.getMediaFromLocationSections = e, l.getLocationMediaFromNativeLocation = u
}), 98)