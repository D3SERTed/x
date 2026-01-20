__d("PolarisCommentPermalinkUtils", ["nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n = (e == null || (t = e.edge_media_to_hoisted_comment) == null ? void 0 : t.edges) || [];
        return n.length > 0 ? r("nullthrows")(r("nullthrows")(n[0]).node) : null
    }
    l.getFirstHoistedCommentFromGraphMedia = e
}), 98)