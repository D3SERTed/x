__d("PolarisLoggedOutLoginConstants", ["PolarisLinkBuilder", "PolarisLoggedOutLoginStrings", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e4,
        s = 48;

    function u(e, t) {
        switch (e) {
            case "profile":
                return o("PolarisLinkBuilder").buildUserLink(t);
            case "location":
                return o("PolarisLinkBuilder").buildLocationLink({
                    id: t,
                    slug: ""
                });
            case "post":
            default:
                return o("PolarisLinkBuilder").buildMediaLink(t)
        }
    }

    function c(e, t) {
        switch (e) {
            case "follow":
                return t != null && t.length > 0 ? o("PolarisLoggedOutLoginStrings").modernIntentFollowHeader(t) : o("PolarisLoggedOutLoginStrings").TEXT_INTENT_FOLLOW;
            case "post_caption_see_more":
                return o("PolarisLoggedOutLoginStrings").LOGIN_TEXT_DEFAULT;
            case "post_comment_view_all":
                return o("PolarisLoggedOutLoginStrings").LOGIN_TEXT_FROM_COMMENTS;
            case "post_comment_input":
            case "post_feedback_comment":
                return o("PolarisLoggedOutLoginStrings").MODERN_INTENT_COMMENT_HEADER;
            case "post_feedback_like":
            case "story_feedback_like":
                return o("PolarisLoggedOutLoginStrings").MODERN_INTENT_LIKE_HEADER;
            case "clips_save_audio":
            case "post_feedback_save":
                return o("PolarisLoggedOutLoginStrings").MODERN_INTENT_SAVE_HEADER;
            case "profile_post":
            case "profile_post_count":
                return t != null && t.length > 0 ? o("PolarisLoggedOutLoginStrings").textIntentUsernameProfilePost(t) : o("PolarisLoggedOutLoginStrings").TEXT_INTENT_VIEW_POSTS;
            case "view_highlight":
                return o("PolarisLoggedOutLoginStrings").LOGIN_TEXT_DEFAULT_MODERN;
            case "view_profile_story":
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_STORIES;
            case "post_username_click":
                return t != null && t.length > 0 ? o("PolarisLoggedOutLoginStrings").textIntentUsernamePostPage(t) : o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC;
            case "post_likers":
                return o("PolarisLoggedOutLoginStrings").LOGIN_TEXT_FROM_LIKES;
            case "profile_tagged_tab":
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_PROFILE_TABS;
            case "page_impression_limit":
            case "profile_posts_impression_limit":
            case "post_chaining_impression_limit":
            case "logged_out_end_of_feed":
                return o("PolarisLoggedOutLoginStrings").LOGIN_TEXT_DEFAULT_MODERN;
            case "expired_story":
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_FROM_STORIES;
            case "direct":
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_DIRECT_SEND_MESSAGE;
            case "profile_feed_tab":
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_PROFILE_TABS;
            case "starter_pack_page":
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_CONTINUE_IN_APP;
            default:
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC
        }
    }

    function d(e, t, n) {
        switch (e) {
            case "follow":
                return t != null && t.length > 0 ? o("PolarisLoggedOutLoginStrings").modernIntentFollowSubtext(t) : o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC;
            case "post_feedback_comment":
                return o("PolarisLoggedOutLoginStrings").MODERN_INTENT_COMMENT_SUBTEXT;
            case "profile_tagged_tab":
                return r("isStringNullOrEmpty")(t) ? o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC : o("PolarisLoggedOutLoginStrings").profileTaggedTabSubtext(t);
            case "post_feedback_like":
                return t != null && t.length > 0 ? o("PolarisLoggedOutLoginStrings").modernIntentLikeSubtext(t) : o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC;
            case "post_feedback_save":
                return o("PolarisLoggedOutLoginStrings").MODERN_INTENT_SAVE_SUBTEXT;
            case "clips_save_audio":
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_SAVE_AUDIO_SUBTEXT;
            case "story_feedback_like":
                return t != null && t.length > 0 ? o("PolarisLoggedOutLoginStrings").modernIntentLikeHighlightSubtext(t) : o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC;
            case "direct":
                return r("isStringNullOrEmpty")(t) ? o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC : o("PolarisLoggedOutLoginStrings").directIntentSubtext(t);
            case "profile_feed_tab":
                return r("isStringNullOrEmpty")(t) ? o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC : o("PolarisLoggedOutLoginStrings").profileFeedTabSubtext(t);
            case "starter_pack_page":
                return n != null && n.starterPackName != null ? o("PolarisLoggedOutLoginStrings").starterPackTabSubtext(n.starterPackName) : o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC;
            default:
                return o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC
        }
    }

    function m(e, t) {
        return c(e, t)
    }
    l.MIN_FOLLOWERS_LOGGED_OUT_HIGHLIGHTS = e, l.HOURS_HIGHLIGHT_STORIES_ACTIVE = s, l.buildLinkByPageType = u, l.getContentTextFromIntentSource = c, l.getContentSubtextFromIntentSource = d, l.getContextualLoginText = m
}), 98)