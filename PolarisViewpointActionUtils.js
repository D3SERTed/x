__d("PolarisViewpointActionUtils", ["PolarisLoggerUtils", "PolarisRelationshipTypes", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        CAROUSEL: "carousel",
        CLIP: "clip",
        POST: "post",
        THUMBNAIL: "thumbnail"
    };

    function s(e) {
        var t, n = e.id,
            r = (t = e.owner) == null ? void 0 : t.id;
        return n == null || r == null ? null : o("PolarisLoggerUtils").getFormattedMediaID(n, r)
    }

    function u(e) {
        return e.id == null || e.ownerId == null ? null : o("PolarisLoggerUtils").getFormattedMediaID(e.id, e.ownerId)
    }

    function c(e, t) {
        return e == null || t == null ? null : o("PolarisLoggerUtils").getFormattedMediaID(e, t)
    }

    function d(e, t) {
        var n = t;
        return n == null ? null : o("PolarisLoggerUtils").getFormattedMediaID(e, n)
    }

    function m(e, t) {
        var n, a = (n = e.itemIds) == null ? void 0 : n[t],
            i = e.id;
        if (a == null || i == null) return null;
        var l = e.userId;
        return e.type === "GraphHighlightReel" && l != null && r("qex")._("714") ? o("PolarisLoggerUtils").getFormattedMediaID(a, l) : o("PolarisLoggerUtils").getFormattedMediaID(a, i)
    }

    function p(e) {
        return e.followedByViewer.state === o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING ? "following" : "not_following"
    }
    l.IMPRESSION_KIND = e, l.getMPKForFeedMedia = s, l.getMPKForClipsMedia = u, l.getMPKForFeedMediaDict = c, l.getMPKForStoryMedia = d, l.getMPKForReel = m, l.getFollowStatus = p
}), 98)