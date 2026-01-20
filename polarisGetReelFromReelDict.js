__d("polarisGetReelFromReelDict", ["ReelType", "polarisGetHasUnseenBesties", "polarisGetMappedOwnerTypeFromReelDict", "polarisGetMappedReelTypeFromReelDict"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, o, a, i = r("ReelType").cast(e.reel_type),
            l = r("polarisGetHasUnseenBesties")(e.latest_besties_reel_media, e.seen);
        return {
            canReply: (t = e.can_reply) != null ? t : !1,
            canReshare: (n = e.can_reshare) != null ? n : !1,
            didInvalidate: !1,
            expiringAt: e.expiring_at,
            hasPrideMedia: e.has_pride_media,
            highlightReelId: e.id.split(":")[1],
            id: e.id,
            interactionTimestamp: e.interaction_timestamp,
            isCloseFriends: l,
            isFanClubStory: (o = e.has_fan_club_media) != null ? o : !1,
            isFitGreen: e.is_fit_green,
            isLoading: !1,
            itemIds: e.items,
            latestReelMedia: e.latest_reel_media,
            locationId: void 0,
            muted: e.muted,
            originalThumbnailUrl: i === "highlight_reel" ? (a = e.cover_media) == null || (a = a.full_image_version) == null ? void 0 : a.url : void 0,
            ownerType: r("polarisGetMappedOwnerTypeFromReelDict")(e),
            prefetchCount: e.prefetch_count,
            rankedPosition: e.ranked_position,
            seen: e.seen,
            seenRankedPosition: e.seen_ranked_position,
            tagName: void 0,
            thumbnailUrl: i === "highlight_reel" && e.cover_media ? e.cover_media.cropped_image_version.url : void 0,
            title: e.title,
            type: r("polarisGetMappedReelTypeFromReelDict")(e),
            userId: e.user
        }
    }
    l.default = e
}), 98)