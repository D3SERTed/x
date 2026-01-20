__d("polarisGetUserFromUserDict", ["filterObject", "polarisGetRelationshipInfoFromRelationshipInfoDict"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, o, a, i, l, s, u, c, d = babelHelpers.extends({
                aiAgentOwnerUsername: (t = e.ai_agent_owner_username) != null ? t : void 0,
                bio: e.biography,
                fullName: e.full_name,
                id: String(e.pk),
                interopMessagingUserFbid: e.interop_messaging_user_fbid != null && e.interop_messaging_user_fbid !== "" ? String(e.interop_messaging_user_fbid) : void 0,
                isEmbedsDisabled: (n = e.is_embeds_disabled) != null ? n : !1,
                isPrivate: e.is_private,
                isRegulatedC18: e.is_regulated_c18,
                isUnpublished: (o = e.is_unpublished) != null ? o : !1,
                isUserInCanada: e.is_in_canada,
                isVerified: e.is_verified,
                latestReelMedia: e.latest_reel_media,
                profilePictureUrl: e.profile_pic_url,
                showAccountTransparencyDetails: e.show_account_transparency_details,
                suggestionDescription: e.social_context != null ? e.social_context : void 0,
                transparencyLabel: (a = e.transparency_label) != null ? a : void 0,
                transparencyProduct: (i = e.transparency_product) != null ? i : void 0,
                transparencyProductEnabled: (l = e.transparency_product_enabled) != null ? l : !1,
                username: e.username,
                warningLabelEligibility: (s = e.warning_label_eligibility) != null ? s : void 0,
                website: e.external_url,
                websiteLinkshimmed: e.external_lynx_url
            }, r("polarisGetRelationshipInfoFromRelationshipInfoDict")((u = e.friendship_status) != null ? u : {})),
            m = (c = e.mutual_followers_count) != null ? c : 0;
        if (m > 0) {
            var p, _, f = {
                additional_count: 0,
                usernames: []
            };
            f.usernames = (p = (_ = e.profile_context_links_with_user_ids) == null ? void 0 : _.map(function(e) {
                return e.username
            })) != null ? p : [], f.additional_count = m - f.usernames.length, d.mutualFollowers = f
        }
        return e.follower_count != null && (d.counts = babelHelpers.extends({}, d.counts, {
            followedBy: e.follower_count
        })), e.following_count != null && (d.counts = babelHelpers.extends({}, d.counts, {
            follows: e.following_count
        })), e.media_count != null && (d.counts = babelHelpers.extends({}, d.counts, {
            media: e.media_count
        })), r("filterObject")(d, function(e) {
            return e !== void 0
        })
    }
    l.default = e
}), 98)