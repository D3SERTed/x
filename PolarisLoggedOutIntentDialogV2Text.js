__d("PolarisLoggedOutIntentDialogV2Text", ["PolarisLoggedOutIntentDialogStrings.react", "PolarisLoggedOutLoginStrings", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n = e.customData,
            a = e.fbConnectedUser,
            i = e.intentSource,
            l = e.loggedInFBUser,
            s = e.oneTapLoginUser,
            u = e.pageOwner,
            c = e.variantShownV2,
            d = o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC,
            m = o("PolarisLoggedOutLoginStrings").TEXT_INTENT_GENERIC,
            p = (t = l == null ? void 0 : l.profile_name) != null ? t : a == null ? void 0 : a.username,
            _ = s == null ? void 0 : s.username,
            f = u == null ? void 0 : u.username;
        switch (i) {
            case "followed_by_list": {
                if (_ != null) {
                    var g;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWED_BY_LIST, m = o("PolarisLoggedOutIntentDialogStrings.react").getFollowedByListIGLoginBodyText(_ != null ? _ : "", (g = u == null ? void 0 : u.username) != null ? g : "")
                } else if (p != null) {
                    var h, y;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWED_BY_LIST, m = o("PolarisLoggedOutIntentDialogStrings.react").getFollowedByListFBLoginBodyText((h = p == null ? void 0 : p.split(" ")[0]) != null ? h : "", (y = u == null ? void 0 : u.username) != null ? y : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_FOLLOWED_BY_LIST, m = o("PolarisLoggedOutIntentDialogStrings.react").getFollowedByListDefaultBodyText(f != null ? f : "");
                break
            }
            case "follows_list": {
                if (_ != null) {
                    var C;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWS_LIST, m = o("PolarisLoggedOutIntentDialogStrings.react").getFollowListIGLoginBodyText(_ != null ? _ : "", (C = u == null ? void 0 : u.username) != null ? C : "")
                } else if (p != null) {
                    var b, v;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_FOLLOWS_LIST, m = o("PolarisLoggedOutIntentDialogStrings.react").getFollowListFBLoginBodyText((b = p == null ? void 0 : p.split(" ")[0]) != null ? b : "", (v = u == null ? void 0 : u.username) != null ? v : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_FOLLOWS_LIST, m = o("PolarisLoggedOutIntentDialogStrings.react").getFollowListDefaultBodyText(f != null ? f : "");
                break
            }
            case "profile_post":
            case "profile_post_count": {
                if (_ != null || c === "non_rebound_login_dialog") {
                    var S;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_POSTS, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfilePostsIGLoginBodyText(_ != null ? _ : "", (S = u == null ? void 0 : u.username) != null ? S : "")
                } else if (p != null) {
                    var R, L;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_POSTS, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfilePostsFBLoginBodyText((R = p == null ? void 0 : p.split(" ")[0]) != null ? R : "", (L = u == null ? void 0 : u.username) != null ? L : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_PROFILE_POSTS, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfilePostsDefaultBodyText(f != null ? f : "");
                break
            }
            case "view_profile_story": {
                if (_ != null) {
                    var E;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_STORY, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileStoryIGLoginBodyText(_ != null ? _ : "", (E = u == null ? void 0 : u.username) != null ? E : "")
                } else if (p != null) {
                    var k, I;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_STORY, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileStoryFBLoginBodyText((k = p == null ? void 0 : p.split(" ")[0]) != null ? k : "", (I = u == null ? void 0 : u.username) != null ? I : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_PROFILE_STORY, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileStoryDefaultBodyText(f != null ? f : "");
                break
            }
            case "direct": {
                if (_ != null) {
                    var T;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_DIRECT_MESSAGE, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileDirectMessageIGLoginBodyText(_ != null ? _ : "", (T = u == null ? void 0 : u.username) != null ? T : "")
                } else if (p != null) {
                    var D, x;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_DIRECT_MESSAGE, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileDirectMessageFBLoginBodyText((D = p == null ? void 0 : p.split(" ")[0]) != null ? D : "", (x = u == null ? void 0 : u.username) != null ? x : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_PROFILE_DIRECT_MESSAGE, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileDirectMessageDefaultBodyText(f != null ? f : "");
                break
            }
            case "profile_feed_tab":
            case "profile_reels_tab":
            case "profile_reels_impression_limit":
            case "profile_reel":
            case "profile_tagged_tab": {
                if (_ != null) {
                    var $;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_NAVIGATION, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileNavigationIGLoginBodyText(_ != null ? _ : "", ($ = u == null ? void 0 : u.username) != null ? $ : "")
                } else if (p != null) {
                    var P, N;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_PROFILE_NAVIGATION, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileNavigationFBLoginBodyText((P = p == null ? void 0 : p.split(" ")[0]) != null ? P : "", (N = u == null ? void 0 : u.username) != null ? N : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_PROFILE_NAVIGATION, m = o("PolarisLoggedOutIntentDialogStrings.react").getProfileNavigationDefaultBodyText(f != null ? f : "");
                break
            }
            case "post_feedback_like": {
                if (_ != null) {
                    var M;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_LIKE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackLikeIGLoginBodyText(_ != null ? _ : "", (M = u == null ? void 0 : u.username) != null ? M : "")
                } else if (p != null) {
                    var w, A;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_LIKE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackLikeFBLoginBodyText((w = p == null ? void 0 : p.split(" ")[0]) != null ? w : "", (A = u == null ? void 0 : u.username) != null ? A : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_POST_FEEDBACK_LIKE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackLikeDefaultBodyText(f != null ? f : "");
                break
            }
            case "follow": {
                if (_ != null) {
                    var F;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FOLLOW, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFollowIGLoginBodyText(_ != null ? _ : "", (F = u == null ? void 0 : u.username) != null ? F : "")
                } else if (p != null) {
                    var O, B;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FOLLOW, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFollowFBLoginBodyText((O = p == null ? void 0 : p.split(" ")[0]) != null ? O : "", (B = u == null ? void 0 : u.username) != null ? B : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_FOLLOW, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFollowDefaultBodyText(f != null ? f : "");
                break
            }
            case "post_feedback_comment": {
                if (_ != null) {
                    var W;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_COMMENT, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackCommentIGLoginBodyText(_ != null ? _ : "", (W = u == null ? void 0 : u.username) != null ? W : "")
                } else if (p != null) {
                    var q, U;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_COMMENT, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackCommentFBLoginBodyText((q = p == null ? void 0 : p.split(" ")[0]) != null ? q : "", (U = u == null ? void 0 : u.username) != null ? U : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_POST_FEEDBACK_COMMENT, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackCommentDefaultBodyText(f != null ? f : "");
                break
            }
            case "post_feedback_save": {
                if (_ != null) {
                    var V;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_SAVE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackSaveIGLoginBodyText(_ != null ? _ : "", (V = u == null ? void 0 : u.username) != null ? V : "")
                } else if (p != null) {
                    var H, G;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_FEEDBACK_SAVE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackSaveFBLoginBodyText((H = p == null ? void 0 : p.split(" ")[0]) != null ? H : "", (G = u == null ? void 0 : u.username) != null ? G : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_POST_FEEDBACK_SAVE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostFeedbackSaveDefaultBodyText(f != null ? f : "");
                break
            }
            case "post_comment_view_all": {
                if (r("vulture")("cOQf0PZ1HzsQsH5z5FxiLsrjWxw="), _ != null) {
                    var z;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_VIEW_ALL, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostCommentViewAllIGLoginBodyText(_ != null ? _ : "", (z = u == null ? void 0 : u.username) != null ? z : "")
                } else if (p != null) {
                    var j, K;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_VIEW_ALL, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostCommentViewAllFBLoginBodyText((j = p == null ? void 0 : p.split(" ")[0]) != null ? j : "", (K = u == null ? void 0 : u.username) != null ? K : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_POST_COMMENT_VIEW_ALL, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostCommentViewAllDefaultBodyText(f != null ? f : "");
                break
            }
            case "post_likers": {
                if (r("vulture")("lUg2Bx0vOc54dZiEhI7nxkPfOr0="), _ != null) {
                    var Q;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_LIKERS, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostLikersAllIGLoginBodyText(_ != null ? _ : "", (Q = u == null ? void 0 : u.username) != null ? Q : "")
                } else if (p != null) {
                    var X, Y;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_COMMENT_LIKERS, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostLikersViewAllFBLoginBodyText((X = p == null ? void 0 : p.split(" ")[0]) != null ? X : "", (Y = u == null ? void 0 : u.username) != null ? Y : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_POST_LIKERS, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostLikersViewAllDefaultBodyText(f != null ? f : "");
                break
            }
            case "post_username_click": {
                if (r("vulture")("VU8FXx9HVkLWdDCq5CmabFhd5vU="), _ != null) {
                    var J;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_USERNAME_CLICK, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostUsernameClickIGLoginBodyText(_ != null ? _ : "", (J = u == null ? void 0 : u.username) != null ? J : "")
                } else if (p != null) {
                    var Z, ee;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_USERNAME_CLICK, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostUsernameClickFBLoginBodyText((Z = p == null ? void 0 : p.split(" ")[0]) != null ? Z : "", (ee = u == null ? void 0 : u.username) != null ? ee : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_POST_USERNAME_CLICK, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostUsernameClickDefaultBodyText(f != null ? f : "");
                break
            }
            case "post_share": {
                if (r("vulture")("djuZvkoO8ZibEFocyGz5Bu8aOog="), _ != null) {
                    var te;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_POST_SHARE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostShareIGLoginBodyText(_ != null ? _ : "", (te = u == null ? void 0 : u.username) != null ? te : "")
                } else if (p != null) {
                    var ne, re;
                    d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_LOGIN_HEADER_POST_POST_SHARE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostShareFBLoginBodyText((ne = p == null ? void 0 : p.split(" ")[0]) != null ? ne : "", (re = u == null ? void 0 : u.username) != null ? re : "")
                } else d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_DEFAULT_HEADER_POST_SHARE, m = o("PolarisLoggedOutIntentDialogStrings.react").getPostShareDefaultBodyText(f != null ? f : "");
                break
            }
            case "starter_pack_page": {
                d = o("PolarisLoggedOutIntentDialogStrings.react").TEXT_INTENT_CONTINUE_IN_APP, n != null && n.starterPackName != null && (m = o("PolarisLoggedOutIntentDialogStrings.react").getStarterPackBodyText(n.starterPackName));
                break
            }
        }
        return {
            bodyText: m,
            headerText: d
        }
    }
    l.getIntentDialogText = e
}), 98)