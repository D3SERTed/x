__d("PolarisBoostAudienceSelectionScreenStrings", ["fbt", "PolarisBoostObjectiveUtils"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "Audience"),
        u = s._( /*BTDS*/ "Who should see your ad?"),
        c = s._( /*BTDS*/ "Who should see your ads?"),
        d = s._( /*BTDS*/ "The same audience will be applied to both ads but the same person will not see both."),
        m = s._( /*BTDS*/ "Special requirements"),
        p = s._( /*BTDS*/ "Review these if your ad is about credit, employment, housing, social issues, elections or politics."),
        _ = s._( /*BTDS*/ "Review if your ads are about credit, employment, housing, social issues, elections or politics."),
        f = s._( /*BTDS*/ "Review if your ads are about financial products and services, employment, housing, social issues, elections or politics."),
        g = s._( /*BTDS*/ "Financial services declaration"),
        h = s._( /*BTDS*/ "This ad is about financial products and services."),
        y = s._( /*BTDS*/ "Suggested audience"),
        C = s._( /*BTDS*/ "People similar to your followers"),
        b = s._( /*BTDS*/ "Targets this ad to people similar to your followers"),
        v = s._( /*BTDS*/ "Targets these ads to people similar to your followers"),
        S = s._( /*BTDS*/ "Includes Accounts Center accounts who visited this profile or took an action on this post or ad in the last year."),
        R = s._( /*BTDS*/ "Everyone who engaged with this account"),
        L = s._( /*BTDS*/ "Includes everyone who interacted with this content or visited your profile in the last year"),
        E = s._( /*BTDS*/ "People who have shown interest in your account"),
        k = s._( /*BTDS*/ "Create your own"),
        I = s._( /*BTDS*/ "Manually enter your targeting options"),
        T = s._( /*BTDS*/ "You can improve your ads performance by using Advantage+ audience"),
        D = s._( /*BTDS*/ "Financial products and services"),
        x = s._( /*BTDS*/ "Employment"),
        $ = s._( /*BTDS*/ "Housing"),
        P = s._( /*BTDS*/ "Social issues, elections or politics"),
        N = s._( /*BTDS*/ "Our advertising policies include special audience requirements for housing, employment or credit ads. To run ads about social issues, elections or policies, you must be authorized."),
        M = s._( /*BTDS*/ "Our advertising policies include special audience requirements for housing, employment or financial products and services ads. To run ads about social issues, elections or politics, you must be authorized."),
        w = s._( /*BTDS*/ "Special requirements"),
        A = s._( /*BTDS*/ "Estimated reach is low and this ad may see a higher cost per click due to your audience size. Try a different audience."),
        F = s._( /*BTDS*/ "Estimated reach is too low and this ad may see a higher cost per clicks due to your audience size. Please select a different audience.");

    function O(e) {
        switch (e) {
            case "CREDIT":
            case "FINANCIAL_PRODUCTS_SERVICES":
                return D;
            case "EMPLOYMENT":
                return x;
            case "HOUSING":
                return $;
            case "ISSUES_ELECTIONS_POLITICS":
                return P;
            default:
                return null
        }
    }

    function B(e) {
        switch (e) {
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE_PURCHASES:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE:
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE:
            case o("PolarisBoostObjectiveUtils").MULTI_DESTINATION_MESSAGE:
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE_PURCHASES:
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE_LEADS:
                return s._( /*BTDS*/ "Uses Advantage+ audience to reach people most likely to message you");
            case o("PolarisBoostObjectiveUtils").PROFILE_VISITS:
                return s._( /*BTDS*/ "Uses Advantage+ audience to reach people most likely to visit your profile");
            case o("PolarisBoostObjectiveUtils").WEBSITE_CLICK:
                return s._( /*BTDS*/ "Uses Advantage+ audience to reach people most likely to visit your website");
            case o("PolarisBoostObjectiveUtils").OUTCOME_SALES:
                return s._( /*BTDS*/ "Uses Advantage+ audience to reach people most likely to make a purchase");
            case o("PolarisBoostObjectiveUtils").AUTOMATIC_PROFILE_VISITS_COMBO:
            case o("PolarisBoostObjectiveUtils").AUTOMATIC_DIRECT_MESSAGE_COMBO:
                return s._( /*BTDS*/ "Uses Advantage+ audience to reach people most likely to take a variety of actions");
            default:
                return s._( /*BTDS*/ "Uses Advantage+ audience to reach people most likely to engage")
        }
    }
    l.AUDIENCE_SELECTION_SCREEN_TITLE_MSITE = e, l.AUDIENCE_SELECTION_SCREEN_HEADER = u, l.AUDIENCE_SELECTION_SCREEN_HEADER_AB_TEST = c, l.AUDIENCE_SELECTION_SUBTITLE_AB_TEST = d, l.AUDIENCE_SELECTION_SCREEN_SPECIAL_CATEGORY = m, l.AUDIENCE_SELECTION_SCREEN_SPECIAL_CATEGORY_INFO_SUBTEXT = p, l.AUDIENCE_SELECTION_SCREEN_SPECIAL_CATEGORY_INFO_SUBTEXT_AB_TEST = _, l.AUDIENCE_SELECTION_SCREEN_SPECIAL_CATEGORY_INFO_SUBTEXT_AB_TEST_UPDATED = f, l.AUDIENCE_SELECTION_SCREEN_FINANCIAL_SERVICES_DECLARATION_TEXT = g, l.AUDIENCE_SELECTION_SCREEN_FINANCIAL_SERVICE_DECLARATION_SUBTEXT = h, l.AUDIENCE_SELECTION_SCREEN_SUGGESTED = y, l.AUDIENCE_SELECTION_SCREEN_ACA_TITLE = C, l.AUDIENCE_SELECTION_SCREEN_AUTOMATIC_SUBTEXT = b, l.AUDIENCE_SELECTION_SCREEN_AUTOMATIC_SUBTEXT_AB_TEST = v, l.AUDIENCE_SELECTION_SCREEN_ENGAGEMENT_AUDIENCE_SUBTEXT = S, l.AUDIENCE_SELECTION_SCREEN_ENGAGEMENT_AUDIENCE_TITLE = R, l.AUDIENCE_SELECTION_SCREEN_ECA_SUBTEXT = L, l.AUDIENCE_SELECTION_SCREEN_ECA_TITLE = E, l.AUDIENCE_SELECTION_SCREEN_CUSTOM = k, l.AUDIENCE_SELECTION_SCREEN_CUSTOM_SUBTEXT = I, l.AUDIENCE_SELECTION_SCREEN_ADVANTAGE_AUD_TOOLTIP_CONTENT = T, l.SPECIAL_AD_CATEGORY_SELECTION_FPS_TITLE = D, l.SPECIAL_AD_CATEGORY_SELECTION_EMPLOYMENT_TITLE = x, l.SPECIAL_AD_CATEGORY_SELECTION_HOUSING_TITLE = $, l.SPECIAL_AD_CATEGORY_SELECTION_POLITICS_TITLE = P, l.SPECIAL_REQUIREMENTS_ADDITIONAL_INFO = N, l.SPECIAL_REQUIREMENTS_ADDITIONAL_INFO_UPDATED = M, l.SPECIAL_REQUIREMENTS_TITLE = w, l.ENGAGEMENT_AUDIENCE_ESTIMATED_REACH_TOO_LOW_WARNING = A, l.ENGAGEMENT_AUDIENCE_ESTIMATED_REACH_TOO_LOW_ERROR = F, l.getSpecialCategoryName = O, l.getDefaultAdvantagePlusAudienceSubtextGoal = B
}), 226)