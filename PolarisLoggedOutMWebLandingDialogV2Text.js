__d("PolarisLoggedOutMWebLandingDialogV2Text", ["PolarisAppInstallGuideStrings", "PolarisLoggedOutLandingDialogStrings.react", "PolarisSenderNameHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, r, a, i, l, s = e.currentPage,
            u = e.currentPostId,
            c = e.fbConnectedUser,
            d = e.isSeoClxEnabled,
            m = e.locationName,
            p = e.loggedInFBUser,
            _ = e.oneTapLoginUser,
            f = e.pageOwner,
            g = e.route,
            h = e.seoPostPageLandingDialogContentVariant,
            y = e.sharerInformation,
            C = e.variantShownV2,
            b = o("PolarisLoggedOutLandingDialogStrings.react").GET_FULL_EXPERIENCE,
            v = o("PolarisAppInstallGuideStrings").GUIDE_BODY_TEXT_V2,
            S = "get_full_experience";
        if (_ != null && _.username != null) b = o("PolarisLoggedOutLandingDialogStrings.react").continueAsUsername(_.username), v = o("PolarisLoggedOutLandingDialogStrings.react").loggedInBeforeAsText(_.username), S = "one_tap_login";
        else if (c != null && c.username != null) b = o("PolarisLoggedOutLandingDialogStrings.react").continueAsUsername(c.username), v = o("PolarisLoggedOutLandingDialogStrings.react").loggedInBeforeAsText(c.username), S = "fb_connect";
        else if (y != null && o("PolarisSenderNameHelpers").isCurrentPageEligibleForSenderName(y, s, u, f)) {
            var R, L;
            b = o("PolarisLoggedOutLandingDialogStrings.react").joinSharerOnInstagramText((R = y.fullName) != null ? R : ""), v = o("PolarisLoggedOutLandingDialogStrings.react").keepUpWithNewText((L = y.fullName) != null ? L : ""), S = "join_sharer"
        } else if (p != null && p.profile_name != null) b = o("PolarisLoggedOutLandingDialogStrings.react").continueWithYourFacebookAccount(p.profile_name), v = o("PolarisLoggedOutLandingDialogStrings.react").USE_YOUR_FACEBOOK_ACCOUNT_TO_CONTINUE, S = "continue_with_fb";
        else switch (s) {
            case "profilePage":
                if (b = d === !0 ? o("PolarisLoggedOutLandingDialogStrings.react").CONTINUE_YOUR_SEARCH : C === "non_rebound_login_dialog" ? o("PolarisLoggedOutLandingDialogStrings.react").getLoginToSeeMoreAboutUserTitle((t = f == null ? void 0 : f.username) != null ? t : "") : o("PolarisLoggedOutLandingDialogStrings.react").SEE_FULL_PROFILE_IN_APP, S = b === o("PolarisLoggedOutLandingDialogStrings.react").CONTINUE_YOUR_SEARCH ? "continue_your_search" : "see_full_profile_in_app", f == null) break;
                v = d === !0 ? o("PolarisLoggedOutLandingDialogStrings.react").getUseAppToSeeMoreProfilesLikeText((n = f.username) != null ? n : "") : C === "non_rebound_login_dialog" ? o("PolarisLoggedOutLandingDialogStrings.react").getLoginToSeeMoreAboutUserText((r = f.username) != null ? r : "") : o("PolarisLoggedOutLandingDialogStrings.react").getUseAppToSeeMoreAboutUserText((a = f.username) != null ? a : "");
                break;
            case "reelsTab":
                b = o("PolarisLoggedOutLandingDialogStrings.react").WATCH_REEL_IN_APP, v = o("PolarisLoggedOutLandingDialogStrings.react").USE_APP_TO_VIEW_AND_DISCOVER_REELS, S = "watch_reel_in_app";
                break;
            case "postPage":
                switch (h) {
                    case 1:
                        b = o("PolarisLoggedOutLandingDialogStrings.react").seeUserPostInApp((i = f == null ? void 0 : f.username) != null ? i : ""), S = "see_user_post_in_app";
                        break;
                    case 2:
                        b = o("PolarisLoggedOutLandingDialogStrings.react").CONTINUE_ON_APP, S = "continue_on_app";
                        break;
                    case 3:
                        b = o("PolarisLoggedOutLandingDialogStrings.react").FIND_RELATED_SEARCHES_IN_APP, S = "related_searches_in_app";
                        break;
                    default:
                        b = o("PolarisLoggedOutLandingDialogStrings.react").SEE_POST_IN_APP, v = o("PolarisLoggedOutLandingDialogStrings.react").USE_APP_TO_VIEW_AND_DISCOVER_POSTS, S = "see_post_in_app";
                        break
                }
                break;
            case "locationPage":
                if (m == null) break;
                v = o("PolarisLoggedOutLandingDialogStrings.react").getUseAppToSeeMoreAboutLocationText(m);
                break;
            case "exploreLandingPage":
                b = o("PolarisLoggedOutLandingDialogStrings.react").DISCOVER_MORE_IN_APP, v = o("PolarisLoggedOutLandingDialogStrings.react").EXPLORE_INTERESTS;
                break;
            case "exploreTopicPage":
                if (b = o("PolarisLoggedOutLandingDialogStrings.react").SEE_MORE_IN_APP, (g == null || (l = g.rootView.props) == null ? void 0 : l.topic_name) != null) {
                    var E;
                    v = o("PolarisLoggedOutLandingDialogStrings.react").getFindWhatInspiresAboutTopicText(g == null || (E = g.rootView.props) == null ? void 0 : E.topic_name)
                }
                break
        }
        return {
            bodyText: v,
            headerText: b,
            trigger: S
        }
    }
    l.getMWebLandingDialogText = e
}), 98)