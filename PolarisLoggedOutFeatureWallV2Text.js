__d("PolarisLoggedOutFeatureWallV2Text", ["PolarisLoggedOutFeatureWallStrings.react", "PolarisLoggedOutIntentDialogStrings.react", "PolarisLoggedOutLandingDialogStrings.react", "PolarisLoggedOutUpsellStrings"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, r, a = e.fbConnectedUser,
            i = e.intentSource,
            l = e.loggedInFBUser,
            s = e.oneTapLoginUser,
            u = e.pageOwner,
            c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_GENERIC_HEADER_TEXT,
            d = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_GENERIC_BODY_TEXT,
            m = (t = l == null ? void 0 : l.profile_name) != null ? t : a == null ? void 0 : a.username,
            p = s == null ? void 0 : s.username,
            _ = u == null ? void 0 : u.username;
        switch (i) {
            case "followed_by_list": {
                if (p != null) {
                    var f;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWED_BY_LIST, d = o("PolarisLoggedOutIntentDialogStrings.react").getFollowedByListIGLoginBodyText(p != null ? p : "", (f = u == null ? void 0 : u.username) != null ? f : "")
                } else if (m != null) {
                    var g, h;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWED_BY_LIST, d = o("PolarisLoggedOutIntentDialogStrings.react").getFollowedByListFBLoginBodyText((g = m == null ? void 0 : m.split(" ")[0]) != null ? g : "", (h = u == null ? void 0 : u.username) != null ? h : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_FOLLOWED_BY_LIST, d = o("PolarisLoggedOutIntentDialogStrings.react").getFollowedByListDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "follows_list": {
                if (p != null) {
                    var y;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWS_LIST, d = o("PolarisLoggedOutIntentDialogStrings.react").getFollowListIGLoginBodyText(p != null ? p : "", (y = u == null ? void 0 : u.username) != null ? y : "")
                } else if (m != null) {
                    var C, b;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWS_LIST, d = o("PolarisLoggedOutIntentDialogStrings.react").getFollowListFBLoginBodyText((C = m == null ? void 0 : m.split(" ")[0]) != null ? C : "", (b = u == null ? void 0 : u.username) != null ? b : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_FOLLOWS_LIST, d = o("PolarisLoggedOutIntentDialogStrings.react").getFollowListDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "profile_post": {
                if (p != null) {
                    var v;
                    c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_LOGIN_HEADER_PROFILE_POST, d = o("PolarisLoggedOutFeatureWallStrings.react").getProfilePostIGLoginBodyText(p != null ? p : "", (v = u == null ? void 0 : u.username) != null ? v : "")
                } else if (m != null) {
                    var S, R;
                    c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_LOGIN_HEADER_PROFILE_POST, d = o("PolarisLoggedOutFeatureWallStrings.react").getProfilePostFBLoginBodyText((S = m == null ? void 0 : m.split(" ")[0]) != null ? S : "", (R = u == null ? void 0 : u.username) != null ? R : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_PROFILE_POST, d = o("PolarisLoggedOutFeatureWallStrings.react").getProfilePostDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "profile_post_count": {
                if (p != null) {
                    var L;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_POSTS, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfilePostsIGLoginBodyText(p != null ? p : "", (L = u == null ? void 0 : u.username) != null ? L : "")
                } else if (m != null) {
                    var E, k;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_POSTS, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfilePostsFBLoginBodyText((E = m == null ? void 0 : m.split(" ")[0]) != null ? E : "", (k = u == null ? void 0 : u.username) != null ? k : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_PROFILE_POSTS, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfilePostsDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "view_profile_story": {
                if (p != null) {
                    var I;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_STORY, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileStoryIGLoginBodyText(p != null ? p : "", (I = u == null ? void 0 : u.username) != null ? I : "")
                } else if (m != null) {
                    var T, D;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_STORY, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileStoryFBLoginBodyText((T = m == null ? void 0 : m.split(" ")[0]) != null ? T : "", (D = u == null ? void 0 : u.username) != null ? D : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_PROFILE_STORY, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileStoryDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "direct": {
                if (p != null) {
                    var x;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_DIRECT_MESSAGE, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileDirectMessageIGLoginBodyText(p != null ? p : "", (x = u == null ? void 0 : u.username) != null ? x : "")
                } else if (m != null) {
                    var $, P;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_DIRECT_MESSAGE, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileDirectMessageFBLoginBodyText(($ = m == null ? void 0 : m.split(" ")[0]) != null ? $ : "", (P = u == null ? void 0 : u.username) != null ? P : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_PROFILE_DIRECT_MESSAGE, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileDirectMessageDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "profile_feed_tab":
            case "profile_reel":
            case "profile_reels_impression_limit":
            case "profile_reels_tab":
            case "profile_tagged_tab": {
                if (p != null) {
                    var N;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_NAVIGATION, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileNavigationIGLoginBodyText(p != null ? p : "", (N = u == null ? void 0 : u.username) != null ? N : "")
                } else if (m != null) {
                    var M, w;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_NAVIGATION, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileNavigationFBLoginBodyText((M = m == null ? void 0 : m.split(" ")[0]) != null ? M : "", (w = u == null ? void 0 : u.username) != null ? w : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_PROFILE_NAVIGATION, d = o("PolarisLoggedOutIntentDialogStrings.react").getProfileNavigationDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "post_feedback_like": {
                if (p != null) {
                    var A;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_LIKE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackLikeIGLoginBodyText(p != null ? p : "", (A = u == null ? void 0 : u.username) != null ? A : "")
                } else if (m != null) {
                    var F, O;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_LIKE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackLikeFBLoginBodyText((F = m == null ? void 0 : m.split(" ")[0]) != null ? F : "", (O = u == null ? void 0 : u.username) != null ? O : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_POST_FEEDBACK_LIKE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackLikeDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "follow": {
                if (p != null) {
                    var B;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FOLLOW, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFollowIGLoginBodyText(p != null ? p : "", (B = u == null ? void 0 : u.username) != null ? B : "")
                } else if (m != null) {
                    var W, q;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FOLLOW, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFollowFBLoginBodyText((W = m == null ? void 0 : m.split(" ")[0]) != null ? W : "", (q = u == null ? void 0 : u.username) != null ? q : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_FOLLOW, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFollowDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "post_comment_reply":
            case "post_feedback_comment": {
                if (p != null) {
                    var U;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_COMMENT, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackCommentIGLoginBodyText(p != null ? p : "", (U = u == null ? void 0 : u.username) != null ? U : "")
                } else if (m != null) {
                    var V, H;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_COMMENT, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackCommentFBLoginBodyText((V = m == null ? void 0 : m.split(" ")[0]) != null ? V : "", (H = u == null ? void 0 : u.username) != null ? H : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_POST_FEEDBACK_COMMENT, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackCommentDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "post_feedback_save": {
                if (p != null) {
                    var G;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_SAVE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackSaveIGLoginBodyText(p != null ? p : "", (G = u == null ? void 0 : u.username) != null ? G : "")
                } else if (m != null) {
                    var z, j;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_SAVE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackSaveFBLoginBodyText((z = m == null ? void 0 : m.split(" ")[0]) != null ? z : "", (j = u == null ? void 0 : u.username) != null ? j : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_POST_FEEDBACK_SAVE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackSaveDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "post_comment_view_all": {
                if (p != null) {
                    var K;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_VIEW_ALL, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostCommentViewAllIGLoginBodyText(p != null ? p : "", (K = u == null ? void 0 : u.username) != null ? K : "")
                } else if (m != null) {
                    var Q, X;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_VIEW_ALL, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostCommentViewAllFBLoginBodyText((Q = m == null ? void 0 : m.split(" ")[0]) != null ? Q : "", (X = u == null ? void 0 : u.username) != null ? X : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_POST_COMMENT_VIEW_ALL, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostCommentViewAllDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "post_likers": {
                if (p != null) {
                    var Y;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_LIKERS, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostLikersAllIGLoginBodyText(p != null ? p : "", (Y = u == null ? void 0 : u.username) != null ? Y : "")
                } else if (m != null) {
                    var J, Z;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_LIKERS, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostLikersViewAllFBLoginBodyText((J = m == null ? void 0 : m.split(" ")[0]) != null ? J : "", (Z = u == null ? void 0 : u.username) != null ? Z : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_POST_LIKERS, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostLikersViewAllDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "post_username_click": {
                if (p != null) {
                    var ee;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_USERNAME_CLICK, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostUsernameClickIGLoginBodyText(p != null ? p : "", (ee = u == null ? void 0 : u.username) != null ? ee : "")
                } else if (m != null) {
                    var te, ne;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_USERNAME_CLICK, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostUsernameClickFBLoginBodyText((te = m == null ? void 0 : m.split(" ")[0]) != null ? te : "", (ne = u == null ? void 0 : u.username) != null ? ne : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_POST_USERNAME_CLICK, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostUsernameClickDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "post_share": {
                if (p != null) {
                    var re;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_POST_SHARE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostShareIGLoginBodyText(p != null ? p : "", (re = u == null ? void 0 : u.username) != null ? re : "")
                } else if (m != null) {
                    var oe, ae;
                    c = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_POST_SHARE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostShareFBLoginBodyText((oe = m == null ? void 0 : m.split(" ")[0]) != null ? oe : "", (ae = u == null ? void 0 : u.username) != null ? ae : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_HEADER_POST_SHARE, d = o("PolarisLoggedOutIntentDialogStrings.react").getPostShareDefaultBodyText(_ != null ? _ : "");
                break
            }
            case "profile_posts_impression_limit":
                if (p != null) {
                    var ie;
                    c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_LOGIN_PROFILE_POST_IMPRESSION_LIMIT, d = o("PolarisLoggedOutFeatureWallStrings.react").getProfilePostImpressionLimitIGLoginBodyText(p != null ? p : "", (ie = u == null ? void 0 : u.username) != null ? ie : "")
                } else if (m != null) {
                    var le, se;
                    c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_LOGIN_PROFILE_POST_IMPRESSION_LIMIT, d = o("PolarisLoggedOutFeatureWallStrings.react").getProfilePostImpressionLimitFBLoginBodyText((le = m == null ? void 0 : m.split(" ")[0]) != null ? le : "", (se = u == null ? void 0 : u.username) != null ? se : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_PROFILE_POST_IMPRESSION_LIMIT, d = o("PolarisLoggedOutFeatureWallStrings.react").getProfilePostImpressionLimitDefaultBodyText(_ != null ? _ : "");
                break;
            case "location_posts_impression_limit":
            case "page_impression_limit":
            case "post_chaining_impression_limit":
            case "private_post_chaining_impression_limit":
                if (p != null) c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_LOGIN_IMPRESSION_LIMIT, d = o("PolarisLoggedOutFeatureWallStrings.react").getImpressionLimitIGLoginBodyText(p != null ? p : "");
                else if (m != null) {
                    var ue;
                    c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_LOGIN_IMPRESSION_LIMIT, d = o("PolarisLoggedOutFeatureWallStrings.react").getImpressionLimitFBLoginBodyText((ue = m == null ? void 0 : m.split(" ")[0]) != null ? ue : "")
                } else c = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_IMPRESSION_LIMIT, d = o("PolarisLoggedOutFeatureWallStrings.react").TEXT_FEATURE_WALL_DEFAULT_IMPRESSION_LIMIT_BODY_TEXT;
                break;
            case "profile_options_modal_lox_block_or_restrict":
                d = o("PolarisLoggedOutLandingDialogStrings.react").SIGN_UP_OR_LOGIN_TO_BLOCK_OR_RESTRICT;
                break;
            case "more_lox_profile_header_bio":
                d = o("PolarisLoggedOutLandingDialogStrings.react").signUpAndNeverMissAPostFromAuthorText((n = u == null ? void 0 : u.username) != null ? n : ""), c = o("PolarisLoggedOutUpsellStrings").seePhotosFromFullNameBodyText((r = u == null ? void 0 : u.username) != null ? r : "")
        }
        return {
            bodyText: d,
            headerText: c
        }
    }
    l.getFeatureWallDialogText = e
}), 98)