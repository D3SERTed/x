__d("PolarisBoostObjectiveScreenStrings", ["fbt", "IGBoostSharedStringsSalesObjectiveScreen", "IGDSBox.react", "IGDSTextVariants.react", "PolarisBoostGatingUtils", "PolarisBoostObjectiveUtils", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = r("react"));

    function c(e) {
        switch (e) {
            case o("PolarisBoostObjectiveUtils").LEARN_MORE:
                return J.toString();
            case o("PolarisBoostObjectiveUtils").SHOP_NOW:
                return Z.toString();
            case o("PolarisBoostObjectiveUtils").GET_OFFER:
                return o("IGBoostSharedStringsSalesObjectiveScreen").SALES_OBJECTIVE_OBJECTIVE_SCREEN_CTA_GET_OFFER.toString();
            case o("PolarisBoostObjectiveUtils").WATCH_MORE:
                return ee.toString();
            case o("PolarisBoostObjectiveUtils").CONTACT_US:
                return te.toString();
            case o("PolarisBoostObjectiveUtils").SIGN_UP:
                return ne.toString();
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE:
                return o("PolarisBoostGatingUtils").isEligibleForBoostCTWACTAFixes() ? oe.toString() : re.toString();
            case o("PolarisBoostObjectiveUtils").INSTAGRAM_MESSAGE:
                return re.toString();
            case o("PolarisBoostObjectiveUtils").BOOK_NOW:
                return ae.toString();
            case o("PolarisBoostObjectiveUtils").CHECK_AVAILABILITY:
                return ie.toString();
            case o("PolarisBoostObjectiveUtils").ORDER_NOW:
                return le.toString();
            case o("PolarisBoostObjectiveUtils").VIEW_PRODUCT:
                return se.toString();
            default:
                return ""
        }
    }

    function d(e) {
        switch (e) {
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE:
            case o("PolarisBoostObjectiveUtils").MULTI_DESTINATION_MESSAGE:
                return Q;
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE_PURCHASES:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE_PURCHASES:
                return X;
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE_LEADS:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE_LEADS:
                return Y;
            default:
                return ""
        }
    }

    function m(e) {
        switch (e) {
            case "LEARN_MORE":
                return "website_learn_more";
            case "SHOP_NOW":
                return "website_shop_now";
            case "WATCH_MORE":
                return "website_watch_more";
            case "CONTACT_US":
                return "website_contact_us";
            case "SIGN_UP":
                return "website_sign_up";
            default:
                return "website_contact_us"
        }
    }

    function p(e) {
        switch (e) {
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE:
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE_PURCHASES:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE_PURCHASES:
                return k.toString();
            case "PROFILE_VISITS":
                return g.toString();
            case "WEBSITE_CLICK":
                return b.toString();
            default:
                return ""
        }
    }

    function _(e) {
        switch (e) {
            case o("PolarisBoostObjectiveUtils").PROFILE_VISITS:
                return "destination_profile";
            case o("PolarisBoostObjectiveUtils").WEBSITE_CLICK:
                return "destination_website";
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE:
                return "destination_direct";
            case o("PolarisBoostObjectiveUtils").OUTCOME_SALES:
                return "destination_sales_objective";
            case o("PolarisBoostObjectiveUtils").AUTOMATIC_PROFILE_VISITS_COMBO:
            case o("PolarisBoostObjectiveUtils").AUTOMATIC_DIRECT_MESSAGE_COMBO:
                return "destination_automatic";
            default:
                return "destination_not_supported"
        }
    }

    function f(e) {
        switch (e) {
            case o("PolarisBoostObjectiveUtils").PROFILE_VISITS:
                return o("PolarisBoostObjectiveUtils").PROFILE_VISITS;
            case o("PolarisBoostObjectiveUtils").WEBSITE_CLICK:
                return o("PolarisBoostObjectiveUtils").WEBSITE_CLICK;
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE:
                return o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE;
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE:
                return o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE;
            case o("PolarisBoostObjectiveUtils").OUTCOME_SALES:
                return o("PolarisBoostObjectiveUtils").OUTCOME_SALES;
            default:
                return o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE
        }
    }
    var g = s._( /*BTDS*/ "Visit your profile");

    function h(e) {
        return u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            zeroMargin: !0,
            children: s._( /*BTDS*/ "Profile visits to {=m2}", [s._implicitParam("=m2", u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                color: "secondaryText",
                zeroMargin: !0,
                children: s._( /*BTDS*/ "{=username}", [s._param("=username", e)])
            }))])
        })
    }
    h.displayName = h.name + " [from " + i.id + "]";
    var y = s._( /*BTDS*/ "Best for brand awareness and follows"),
        C = s._( /*BTDS*/ "Select this option if your profile showcases products, services, a portfolio or a brand."),
        b = s._( /*BTDS*/ "Visit your website");

    function v(e) {
        return u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            zeroMargin: !0,
            children: s._( /*BTDS*/ "Website visits to {=m2}", [s._implicitParam("=m2", u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                color: "secondaryText",
                zeroMargin: !0,
                children: s._( /*BTDS*/ "{=website}", [s._param("=website", e)])
            }))])
        })
    }
    v.displayName = v.name + " [from " + i.id + "]";
    var S = s._( /*BTDS*/ "Best for online sales, bookings and helping people learn more about you"),
        R = s._( /*BTDS*/ "Best for bookings and helping people learn more about you"),
        L = s._( /*BTDS*/ "Select this option if you want people to do things like browse an online store, learn more about an event, or sign up for a special offer or mailing list."),
        E = s._( /*BTDS*/ "Message you"),
        k = s._( /*BTDS*/ "More messages"),
        I = s._( /*BTDS*/ "A mix of actions"),
        T = s._( /*BTDS*/ "Best for multiple goals including engagement, follows and more to help drive overall performance"),
        D = s._( /*BTDS*/ "Select this option as your ad goal and let us take care of the rest. We\u2019ll show your ad to people who are most likely to take a variety of actions to help drive overall performance.");

    function x(e, t, n, a, i) {
        a === void 0 && (a = ""), i === void 0 && (i = !1);
        var l;
        switch (t) {
            case o("PolarisBoostObjectiveUtils").MULTI_DESTINATION_MESSAGE:
                l = a + " or " + e;
                break;
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE_PURCHASES:
            case o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE_LEADS:
                l = a;
                break;
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE:
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE_PURCHASES:
            case o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE_LEADS:
                l = e;
                break;
            default:
                l = e
        }
        var m = d(t),
            p = c(n);
        return u.jsxs(r("IGDSBox.react"), {
            children: [u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                zeroMargin: !0,
                children: s._( /*BTDS*/ "More messages | {messagingDestination}", [s._param("messagingDestination", l)])
            }), i && u.jsxs(u.Fragment, {
                children: [u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    zeroMargin: !0,
                    children: s._( /*BTDS*/ "Outcome | {=outcome}", [s._param("=outcome", m)])
                }), u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    zeroMargin: !0,
                    children: s._( /*BTDS*/ "Action button | {actionButton}", [s._param("actionButton", p)])
                })]
            })]
        })
    }
    x.displayName = x.name + " [from " + i.id + "]";
    var $ = s._( /*BTDS*/ "Best for building trust with potential customers"),
        P = s._( /*BTDS*/ "Best for Instagram and WhatsApp chats that can get you leads and sales"),
        N = s._( /*BTDS*/ "Select this option if you provide services and want to encourage potential customers to inquire about requests, appointments or consultations."),
        M = s._( /*BTDS*/ "Edit"),
        w = s._( /*BTDS*/ "Website visits"),
        A = s._( /*BTDS*/ "Add URL and action button"),
        F = s._( /*BTDS*/ "Profile visits"),
        O = s._( /*BTDS*/ "Add a banner to your profile to let people chat with you on Instagram or WhatsApp"),
        B = s._( /*BTDS*/ "Add a profile banner to start conversations on WhatsApp"),
        W = s._( /*BTDS*/ "Add banner to profile"),
        q = s._( /*BTDS*/ "Adding a banner lets people message you when they visit your profile from your ad."),
        U = s._( /*BTDS*/ "Website URL"),
        V = s._( /*BTDS*/ "Different URLs for ads"),
        H = s._( /*BTDS*/ "Same URL for all ads"),
        G = s._( /*BTDS*/ "Website"),
        z = s._( /*BTDS*/ "Action button"),
        j = s._( /*BTDS*/ "Show more products"),
        K = s._( /*BTDS*/ "Outcome"),
        Q = s._( /*BTDS*/ "Conversations"),
        X = s._( /*BTDS*/ "Purchases"),
        Y = s._( /*BTDS*/ "Leads"),
        J = s._( /*BTDS*/ "Learn more"),
        Z = s._( /*BTDS*/ "Shop now"),
        ee = s._( /*BTDS*/ "Watch more"),
        te = s._( /*BTDS*/ "Contact us"),
        ne = s._( /*BTDS*/ "Sign up"),
        re = s._( /*BTDS*/ "Send message"),
        oe = s._( /*BTDS*/ "Chat on WhatsApp"),
        ae = s._( /*BTDS*/ "Book now"),
        ie = s._( /*BTDS*/ "Check availability"),
        le = s._( /*BTDS*/ "Order now"),
        se = s._( /*BTDS*/ "View product"),
        ue = s._( /*BTDS*/ "Website format invalid. Please provide a valid URL."),
        ce = s._( /*BTDS*/ "Add a link to your website so people can visit it."),
        de = s._( /*BTDS*/ "Bring the right people to your website with more audience options and tools like A\/B testing in Ads Manager."),
        me = s._( /*BTDS*/ "Get more from your website visits"),
        pe = s._( /*BTDS*/ "Continue in Ads Manager"),
        _e = s._( /*BTDS*/ "Bring the right people to your profile with more audience options and tools like A\/B testing in Ads Manager."),
        fe = s._( /*BTDS*/ "Get more from your profile visits"),
        ge = s._( /*BTDS*/ "You could get up to 7\u0025 lower cost per action in Ads Manager with tools made to help you get more messages for the best value."),
        he = s._( /*BTDS*/ "Get more from your messages"),
        ye = s._( /*BTDS*/ "Discard ad?"),
        Ce = s._( /*BTDS*/ "If you exit now, the progress you made will be lost."),
        be = s._( /*BTDS*/ "Discard"),
        ve = s._( /*BTDS*/ "Cancel"),
        Se = s._( /*BTDS*/ "Save draft"),
        Re = s._( /*BTDS*/ "Would you like to save your progress and finish this ad later?"),
        Le = s._( /*BTDS*/ "Reach more people on your profile"),
        Ee = s._( /*BTDS*/ "This is a common goal for advertisers who want to increase brand awareness and follows. We consider if this is your first ad and other factors."),
        ke = s._( /*BTDS*/ "Preferences"),
        Ie = s._( /*BTDS*/ "Which goal should be prioritized?"),
        Te = s._( /*BTDS*/ "We'll prioritize your preferred goal if it's likely to improve performance. {first_line_break}{second_line_break} If you select {=m6} we'll show your ad to people who are likely to take a variety of actions.", [s._param("first_line_break", u.jsx("br", {})), s._param("second_line_break", u.jsx("br", {})), s._implicitParam("=m6", u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            color: "secondaryText",
            children: s._( /*BTDS*/ "No preference,")
        }))]),
        De = s._( /*BTDS*/ "Website visits, purchases and WhatsApp messages are not currently available for this option."),
        xe = s._( /*BTDS*/ "Drive performance for a mix of actions"),
        $e = s._( /*BTDS*/ "This option does not currently include website visits or WhatsApp messages."),
        Pe = s._( /*BTDS*/ "You can now select {mix_of_action_emphasized_text} as your ad's goal to help drive overall performance. {first_line_break}{second_line_break}{nux_disclaimer_text}", [s._param("mix_of_action_emphasized_text", u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            children: I
        })), s._param("first_line_break", u.jsx("br", {})), s._param("second_line_break", u.jsx("br", {})), s._param("nux_disclaimer_text", u.jsx(o("IGDSTextVariants.react").IGDSTextFootnote, {
            color: "secondaryText",
            children: $e
        }))]);
    l.getTranslatedCTAString = c, l.getTranslatedOutcomeString = d, l.getCTAComponent = m, l.getTranslatedGoalType = p, l.getGoalComponentForLogging = _, l.getGoalComponentForLoggingMessagingAppRadio = f, l.OBJECTIVE_SCREEN_PROFILE_OPTION = g, l.getObjectiveScreenProfileOptionSummary = h, l.OBJECTIVE_SCREEN_PROFILE_OPTION_DESCRIPTION = y, l.OBJECTIVE_SCREEN_PROFILE_INFO = C, l.OBJECTIVE_SCREEN_WEBSITE_OPTION = b, l.getObjectiveScreenWebsiteOptionSummary = v, l.OBJECTIVE_SCREEN_WEBSITE_OPTION_DESCRIPTION = S, l.OBJECTIVE_SCREEN_WEBSITE_OPTION_DESCRIPTION_WHEN_ELIGIBLE_FOR_SALES_OBJECTIVE = R, l.OBJECTIVE_SCREEN_WEBSITE_INFO = L, l.OBJECTIVE_SCREEN_MESSAGES_OPTION = E, l.OBJECTIVE_SCREEN_AUTOMATIC_OBJECTIVE_OPTION = I, l.OBJECTIVE_SCREEN_AUTOMATIC_OBJECTIVE_OPTION_DESCRIPTION = T, l.OBJECTIVE_SCREEN_AUTOMATIC_OBJECTIVE_INFO = D, l.getObjectiveScreenMessagesOptionSummary = x, l.OBJECTIVE_SCREEN_MESSAGES_OPTION_DESCRIPTION = $, l.OBJECTIVE_SCREEN_MESSAGES_OPTION_DESCRIPTION_ITERATION = P, l.OBJECTIVE_SCREEN_MESSAGES_INFO = N, l.OBJECTIVE_SCREEN_EDIT_LINK = M, l.OBJECTIVE_SCREEN_WEBSITE_HEADER = w, l.OBJECTIVE_SCREEN_WEBSITE_SUBHEADER = A, l.PROFILE_VISIT_MSG_SELECTION_SCREEN_HEADER = F, l.PROFILE_VISIT_MSG_SELECTION_SCREEN_SUBHEADER = O, l.PROFILE_VISIT_MSG_SELECTION_SCREEN_SUBHEADER_WA_ONLY = B, l.PROFILE_VISIT_MSG_SELECTION_TOGGLE_HEADER = W, l.PROFILE_VISIT_MSG_SELECTION_TOGGLE_SUBHEADER = q, l.OBJECTIVE_SCREEN_WEBSITE_LINK_TEXT_INPUT_SECTION_TITLE = U, l.OBJECTIVE_SCREEN_DIFFERENT_URL_DROPDOWN_TEXT = V, l.OBJECTIVE_SCREEN_SAME_URL_DROPDOWN_TEXT = H, l.OBJECTIVE_SCREEN_WEBSITE_LINK_TEXT_INPUT_PLACEHOLDER_AND_PERSISTENT_LABEL = G, l.OBJECTIVE_ACTION_BUTTON = z, l.OBJECTIVE_SHOW_MORE_PRODUCTS = j, l.OBJECTIVE_OUTCOME = K, l.OBJECTIVE_SCREEN_CTA_LEARN_MORE = J, l.OBJECTIVE_SCREEN_CTA_SHOP_NOW = Z, l.OBJECTIVE_SCREEN_CTA_WATCH_MORE = ee, l.OBJECTIVE_SCREEN_CTA_CONTACT_US = te, l.OBJECTIVE_SCREEN_CTA_SIGN_UP = ne, l.OBJECTIVE_SCREEN_CTA_SEND_MESSAGE = re, l.OBJECTIVE_SCREEN_CTA_CHAT_ON_WHATSAPP = oe, l.OBJECTIVE_SCREEN_CTA_BOOK_NOW = ae, l.OBJECTIVE_SCREEN_CTA_CHECK_AVAILABILITY = ie, l.OBJECTIVE_SCREEN_CTA_ORDER_NOW = le, l.OBJECTIVE_SCREEN_CTA_VIEW_PRODUCT = se, l.OBJECTIVE_SCREEN_WEBSITE_ERROR = ue, l.OBJECTIVE_SCREEN_WEBSITE_EMPTY_ERROR = ce, l.OBJECTIVE_SCREEN_IGFA_GRADUATION_RECOMMENDATION_WEBSITE_BODY = de, l.OBJECTIVE_SCREEN_IGFA_GRADUATION_RECOMMENDATION_WEBSITE_HEADER = me, l.OBJECTIVE_SCREEN_IGFA_GRADUATION_RECOMMENDATION_CTA = pe, l.OBJECTIVE_SCREEN_IGFA_GRADUATION_RECOMMENDATION_PROFILE_VISITS_BODY = _e, l.OBJECTIVE_SCREEN_IGFA_GRADUATION_RECOMMENDATION_PROFILE_VISITS_HEADER = fe, l.OBJECTIVE_SCREEN_IGFA_GRADUATION_RECOMMENDATION_MESSAGES_BODY = ge, l.OBJECTIVE_SCREEN_IGFA_GRADUATION_RECOMMENDATION_MESSAGES_HEADER = he, l.EXIT_WARNING_HEADER = ye, l.EXIT_WARNING_SUBTEXT = Ce, l.EXIT_WARNING_ACCEPT = be, l.EXIT_WARNING_CANCEL = ve, l.EXIT_WARNING_DRAFT_HEADER = Se, l.EXIT_WARNING_DRAFT_SUBTEXT = Re, l.PV_RECOMMENDED_OBJECTIVE_BOTTOMSHEET_TITLE_TEXT = Le, l.PV_RECOMMENDED_OBJECTIVE_BOTTOMSHEET_BODY_TEXT = Ee, l.AUTOMATIC_OBJECTIVE_PREFERENCE_SELECTION_PAGE_TITLE = ke, l.AUTOMATIC_OBJECTIVE_PREFERENCE_SELECTION_HEADER = Ie, l.AUTOMATIC_OBJECTIVE_PREFERENCE_SELECTION_SUBTITLE = Te, l.AUTOMATIC_OBJECTIVE_PREFERENCE_SELECTION_FOOTER_TEXT = De, l.AUTOMATIC_OBJETIVE_NUX_HEADER_TEXT = xe, l.AUTOMATIC_OBJECTIVE_NUX_BODY_TEXT = Pe
}), 226)