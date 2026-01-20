__d("PolarisBoostMessagingAppsSelectionStrings", ["fbt", "IGDSTextVariants.react", "PolarisBoostObjectiveUtils", "PolarisFastLink.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Messages"),
        d = s._( /*BTDS*/ "Messaging apps"),
        m = s._( /*BTDS*/ "Instagram"),
        p = s._( /*BTDS*/ "Both messaging apps"),
        _ = s._( /*BTDS*/ "We\u2019ll send people who tap on your ad to the app where they\u2019re most likely to chat with you."),
        f = s._( /*BTDS*/ "WhatsApp"),
        g = s._( /*BTDS*/ "Add WhatsApp Business"),
        h = s._( /*BTDS*/ "Get messages on WhatsApp"),
        y = s._( /*BTDS*/ "About WhatsApp Business"),
        C = s._( /*BTDS*/ "To help you get the best results, people without WhatsApp will be sent to a suitable alternative."),
        b = s._( /*BTDS*/ "In some cases, the ad might show to someone who doesn\u2019t have WhatsApp. If so, we\u2019ll send them to Instagram or an app store instead."),
        v = s._( /*BTDS*/ "Learn more"),
        S = s._( /*BTDS*/ "Learn more"),
        R = s._( /*BTDS*/ "WhatsApp information, including names and phone numbers, is subject to the data use restrictions in {Meta Advertising Policies}. Your business and advertising must also comply with the {WhatsApp Commerce Policies}.", [s._param("Meta Advertising Policies", u.jsx(r("PolarisFastLink.react"), {
            href: "https://www.facebook.com/policies/ads/",
            target: "_blank",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "link",
                children: s._( /*BTDS*/ "Meta Advertising Policies")
            })
        })), s._param("WhatsApp Commerce Policies", u.jsx(r("PolarisFastLink.react"), {
            href: "https://www.whatsapp.com/legal/commerce-policy/",
            target: "_blank",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "link",
                children: s._( /*BTDS*/ "WhatsApp Commerce Policies")
            })
        }))]),
        L = s._( /*BTDS*/ "Purchases"),
        E = s._( /*BTDS*/ "Show your ad to people most likely to make a purchase through messaging."),
        k = s._( /*BTDS*/ "Conversations"),
        I = s._( /*BTDS*/ "Show your ad to people most likely to have a conversation with you through messaging."),
        T = s._( /*BTDS*/ "Leads"),
        D = s._( /*BTDS*/ "Show your ad to people most likely to share their contact information with you.");

    function x(e) {
        switch (e) {
            case o("PolarisBoostObjectiveUtils").MessagingPerformanceGoal.CONVERSATIONS:
                return k;
            case o("PolarisBoostObjectiveUtils").MessagingPerformanceGoal.PURCHASES:
                return L;
            case o("PolarisBoostObjectiveUtils").MessagingPerformanceGoal.LEADS:
                return T
        }
    }
    l.MESSAGING_APP_SELECTION_SCREEN_HEADER = c, l.MESSAGING_APP_SELECTION_SCREEN_MESSAGING_APP_SECTION_TITLE = d, l.MESSAGING_APP_SCREEN_INSTAGRAM_OPTION = m, l.MESSAGING_APP_SCREEN_INSTAGRAM_WHATSAPP_BUSINESS = p, l.MESSAGING_APP_SCREEN_INSTAGRAM_WHATSAPP_BUSINESS_OPTION_BODY = _, l.MESSAGING_APP_SCREEN_WHATSAPP_OPTION = f, l.MESSAGING_APP_SCREEN_ADD_WHATSAPP_BUSINESS_NUMBER_TITLE = g, l.MESSAGING_APP_SCREEN_ADD_WHATSAPP_BUSINESS_NUMBER_BODY = h, l.MESSAGING_APP_SCREEN_ADD_WHATSAPP_BUSINESS_NUMBER_LEARN_MORE_LINK = y, l.MESSAGING_APP_SCREEN_WHATSAPP_SOFT_MATCHING_INFO = C, l.MESSAGING_APP_SCREEN_WHATSAPP_SOFT_MATCHING_LEARN_MORE_INFO = b, l.MESSAGING_APP_SCREEN_WHATSAPP_SOFT_MATCHING_LEARN_MORE_LINK = v, l.MESSAGING_APP_SCREEN_WHATSAPP_BUSINESS_NUMBER_LEARN_MORE = S, l.MESSAGING_APP_SCREEN_WHATSAPP_INFO = R, l.MESSAGING_APP_INSTAGRAM_PURCHASE_PERFORMANCE_OPTION = L, l.MESSAGING_APP_INSTAGRAM_PURCHASE_PERFORMANCE_OPTION_DESCRIPTION = E, l.MESSAGING_APP_INSTAGRAM_CONVERSATIONS_PERFORMANCE_OPTION = k, l.MESSAGING_APP_INSTAGRAM_CONVERSATIONS_PERFORMANCE_OPTION_DESCRIPTION = I, l.MESSAGING_APP_INSTAGRAM_LEADS_PERFORMANCE_OPTION = T, l.MESSAGING_APP_INSTAGRAM_LEADS_PERFORMANCE_OPTION_DESCRIPTION = D, l.getPerformanceGoalFbt = x
}), 226)