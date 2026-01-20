__d("polarisGetUserFromUserInfo", ["normalizr"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("userInfo", {}, {
        idAttribute: function(t) {
            return String(t.pk)
        },
        processStrategy: function(t) {
            var e, n, r, o = (e = t.mutual_followers_count) != null ? e : 0,
                a = {
                    additional_count: 0,
                    usernames: []
                };
            if (o > 0) {
                var i, l;
                a.usernames = (i = (l = t.profile_context_links_with_user_ids) == null ? void 0 : l.map(function(e) {
                    return e.username
                }).filter(Boolean)) != null ? i : [], a.additional_count = o - a.usernames.length
            }
            return {
                aiAgentOwnerUsername: t.ai_agent_owner_username,
                aiAgentType: t.ai_agent_type,
                bio: t.biography,
                counts: {
                    followedBy: t.follower_count,
                    follows: t.following_count,
                    media: t.media_count
                },
                fullName: t.full_name,
                id: String(t.pk),
                interopMessagingUserFbid: t.interop_messaging_user_fbid != null && t.interop_messaging_user_fbid !== "" ? String(t.interop_messaging_user_fbid) : void 0,
                isPrivate: t.is_private,
                isUnpublished: t.is_unpublished,
                isUserInCanada: t.is_in_canada,
                isVerified: t.is_verified,
                mutualFollowers: a,
                profilePictureUrl: t.profile_pic_url,
                shouldRemoveMessageButtonRiskyInteraction: t.remove_message_entrypoint,
                showAccountTransparencyDetails: t.show_account_transparency_details,
                transparencyLabel: (n = t.transparency_label) != null ? n : void 0,
                transparencyProduct: (r = t.transparency_product) != null ? r : void 0,
                username: t.username,
                website: t.external_url,
                websiteLinkshimmed: t.external_lynx_url
            }
        }
    });

    function s(t) {
        return o("normalizr").normalize(t, e).entities.userInfo
    }
    l.default = s
}), 98)