__d("PolarisLoggedOutDesktopLandingDialogV2Text", ["PolarisGenericStrings", "PolarisLoggedOutLandingDialogStrings.react", "PolarisSenderNameHelpers", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, a, i, l, s, u = e.currentPage,
            c = e.currentPostId,
            d = e.fbConnectedUser,
            m = e.locationName,
            p = e.loggedInFBUser,
            _ = e.oneTapLoginUser,
            f = e.pageOwner,
            g = e.route,
            h = e.sharerInformation,
            y = null,
            C = null;
        if (_ != null && _.username != null) y = o("PolarisLoggedOutLandingDialogStrings.react").continueAsUsername(_.username), C = o("PolarisLoggedOutLandingDialogStrings.react").loggedInBeforeAsText(_.username);
        else if (d != null && d.username != null) y = o("PolarisLoggedOutLandingDialogStrings.react").continueAsUsername(d.username), C = o("PolarisLoggedOutLandingDialogStrings.react").loggedInBeforeAsText(d.username);
        else if (h != null && o("PolarisSenderNameHelpers").isCurrentPageEligibleForSenderName(h, u, c, f)) {
            var b, v;
            y = o("PolarisLoggedOutLandingDialogStrings.react").joinSharerOnInstagramText((b = h.fullName) != null ? b : ""), C = o("PolarisLoggedOutLandingDialogStrings.react").keepUpWithNewText((v = h.fullName) != null ? v : "")
        } else if (p != null && p.profile_name != null) y = o("PolarisLoggedOutLandingDialogStrings.react").continueWithYourFacebookAccount(p.profile_name), C = o("PolarisLoggedOutLandingDialogStrings.react").USE_YOUR_FACEBOOK_ACCOUNT_TO_CONTINUE;
        else switch (u) {
            case "profilePage":
                if (f == null) break;
                y = o("PolarisLoggedOutLandingDialogStrings.react").seePhotosVideoAndMoreFromAuthorText((t = f.username) != null ? t : ""), C = o("PolarisLoggedOutLandingDialogStrings.react").signUpAndNeverMissAPostFromAuthorText((n = f.username) != null ? n : "");
                break;
            case "postPage":
                if (f == null) break;
                y = o("PolarisLoggedOutLandingDialogStrings.react").neverMissAPostFromAuthorText((a = f == null ? void 0 : f.username) != null ? a : ""), C = o("PolarisLoggedOutLandingDialogStrings.react").SIGNUP_FOR_INSTAGRAM_TO_STAY_IN_LOOP;
                break;
            case "reelsTab":
                if (f == null) break;
                y = o("PolarisLoggedOutLandingDialogStrings.react").neverMissAReelFromAuthorText((i = f.username) != null ? i : ""), C = o("PolarisLoggedOutLandingDialogStrings.react").SIGNUP_FOR_INSTAGRAM_TO_STAY_IN_LOOP;
                break;
            case "locationPage":
                if (C = o("PolarisLoggedOutLandingDialogStrings.react").SEE_PHOTOS_VIDEOS_HERE_NEARBY, m == null) {
                    y = o("PolarisLoggedOutLandingDialogStrings.react").SIGNUP_TO_SEE_MORE_FROM_HERE;
                    break
                }
                y = o("PolarisLoggedOutLandingDialogStrings.react").seeMoreFromThisLocText(m);
                break;
            case "popularSearchPage":
                r("vulture")("BLrA5YmtZhpuuWdv-vYOZPgE-vg="), y = o("PolarisLoggedOutLandingDialogStrings.react").getSeePopularSearchKeywordAndMoreText((l = g == null || (s = g.rootView.props) == null ? void 0 : s.title) != null ? l : ""), C = o("PolarisGenericStrings").EMPTY_STRING;
                break
        }
        return {
            bodyText: C,
            headerText: y
        }
    }
    l.getDesktopLandingDialogText = e
}), 98)