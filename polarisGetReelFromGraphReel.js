__d("polarisGetReelFromGraphReel", ["nullthrows", "polarisGetReelIdFromReelType"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n = e.owner;
        switch ((t = e.owner) == null ? void 0 : t.__typename) {
            case "GraphUser":
                return e.__typename === "GraphHighlightReel" ? o("polarisGetReelIdFromReelType").getReelIdForHighlight(e.id) : r("nullthrows")(n == null ? void 0 : n.id);
            default:
                return e.id
        }
    }

    function s(e) {
        return e.items != null ? e.items.sort(function(e, t) {
            var n = r("nullthrows")(e.taken_at_timestamp),
                o = r("nullthrows")(t.taken_at_timestamp);
            return n - o
        }) : []
    }

    function u(t) {
        var n, o, a, i, l, u, c, d = (n = t.owner) == null ? void 0 : n.__typename,
            m = s(t);
        return {
            canReply: t.can_reply !== void 0 ? t.can_reply : void 0,
            canReshare: t.can_reshare !== void 0 ? t.can_reshare : void 0,
            didInvalidate: !1,
            expiringAt: t.expiring_at !== void 0 ? t.expiring_at : void 0,
            hasPrideMedia: !1,
            highlightReelId: t.__typename === "GraphHighlightReel" ? t.id : void 0,
            id: e(t),
            isCloseFriends: t.__typename === "GraphReel" ? !!t.has_besties_media : !1,
            isFanClubStory: !1,
            isLoading: !1,
            itemIds: t.items && m.map(function(e) {
                return r("nullthrows")(e.id)
            }),
            latestReelMedia: m.length > 0 ? m[m.length - 1].taken_at_timestamp : t.latest_reel_media,
            locationId: ((o = t.owner) == null ? void 0 : o.__typename) === "GraphLocation" ? r("nullthrows")((a = t.owner) == null ? void 0 : a.id) : void 0,
            muted: t.muted !== void 0 ? t.muted : void 0,
            originalThumbnailUrl: t.__typename === "GraphHighlightReel" && t.cover_media ? t.cover_media.thumbnail_src : void 0,
            ownerType: d,
            prefetchCount: void 0,
            rankedPosition: void 0,
            seen: t.seen !== void 0 ? t.seen : void 0,
            seenRankedPosition: void 0,
            tagName: ((i = t.owner) == null ? void 0 : i.__typename) === "GraphHashTag" ? r("nullthrows")((l = t.owner) == null ? void 0 : l.name) : void 0,
            thumbnailUrl: t.__typename === "GraphHighlightReel" && t.cover_media_cropped_thumbnail ? t.cover_media_cropped_thumbnail.url : void 0,
            title: t.__typename === "GraphHighlightReel" ? t.title : void 0,
            type: t.__typename,
            userId: ((u = t.owner) == null ? void 0 : u.__typename) === "GraphUser" ? r("nullthrows")((c = t.owner) == null ? void 0 : c.id) : void 0
        }
    }
    l.default = u
}), 98)