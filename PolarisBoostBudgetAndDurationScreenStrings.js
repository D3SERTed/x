__d("PolarisBoostBudgetAndDurationScreenStrings", ["fbt", "IGBoostSharedStringsBudgetDurationScreen", "IGDSLink.react", "IGDSTextVariants.react", "PECurrency", "PolarisBoostBudgetAndDurationUtils", "PolarisBoostBudgetFormatUtils", "PolarisBoostGatingUtils", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = r("react")),
        c = s._( /*BTDS*/ "Budget & duration"),
        d = s._( /*BTDS*/ "What's your ad budget?"),
        m = s._( /*BTDS*/ "Choose an option below based on what businesses like yours typically spend and the results they get. Reach is estimated."),
        p = s._( /*BTDS*/ "Choose your own"),
        _ = s._( /*BTDS*/ "Choose a recommended budget"),
        f = s._( /*BTDS*/ "Ad budget");

    function g(e, t) {
        return s._( /*BTDS*/ {
            "*": "{Daily ad campaign budget} spent in the past {duration of the ad (e.g. 5 days)} days",
            "_1": "{Daily ad campaign budget} spent in the past 1 day"
        }, [s._plural(t, "duration of the ad (e.g. 5 days)"), s._param("Daily ad campaign budget", o("PolarisBoostBudgetFormatUtils").formatBudgetWithDecimals(e))])
    }

    function h(e, t) {
        return s._( /*BTDS*/ {
            "*": "{remaining daily ad campaign budget} remaining spend over the next {duration of the ad (e.g. 5 days)} days",
            "_1": "{remaining daily ad campaign budget} remaining spend over the next 1 day"
        }, [s._plural(t, "duration of the ad (e.g. 5 days)"), s._param("remaining daily ad campaign budget", o("PolarisBoostBudgetFormatUtils").formatBudgetWithDecimals(e))])
    }
    var y = s._( /*BTDS*/ "Excludes applicable taxes"),
        C = s._( /*BTDS*/ "Estimated reach"),
        b = s._( /*BTDS*/ "Daily budget"),
        v = s._( /*BTDS*/ "Budget"),
        S = s._( /*BTDS*/ "Duration"),
        R = s._( /*BTDS*/ "Distribution"),
        L = s._( /*BTDS*/ "Budget per day"),
        E = s._( /*BTDS*/ "Daily budget"),
        k = s._( /*BTDS*/ "Number of days"),
        I = s._( /*BTDS*/ "Duration"),
        T = s._( /*BTDS*/ "Schedule Ad"),
        D = s._( /*BTDS*/ "Choose the date and time. Time zone is based on your device's settings."),
        x = s._( /*BTDS*/ "Start date"),
        $ = s._( /*BTDS*/ "Start time"),
        P = s._( /*BTDS*/ "Low budget: You may not get results"),
        N = s._( /*BTDS*/ "Run this ad until I pause it"),
        M = s._( /*BTDS*/ "Let your ad run for as long as you'd like. You can pause any time in ad tools."),
        w = s._( /*BTDS*/ "For best results we recommend running ads until you pause them in ad tools"),
        A = s._( /*BTDS*/ "Set duration"),
        F = s._( /*BTDS*/ "Runs until paused"),
        O = s._( /*BTDS*/ "Estimated daily reach"),
        B = s._( /*BTDS*/ "Estimated impressions"),
        W = s._( /*BTDS*/ "Estimated impressions"),
        q = s._( /*BTDS*/ "The number of times we estimate your ad will be on screen. This metric is {Estimated metrics meaning text} and is based on performance from the last 28 days. Results are not guaranteed.", [s._param("Estimated metrics meaning text", u.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: "link",
            children: u.jsx(r("IGDSLink.react"), {
                "aria-label": s._( /*BTDS*/ "Learn more about what estimated means"),
                href: "https://www.facebook.com/business/help/metrics-labeling",
                children: s._( /*BTDS*/ "estimated")
            })
        }))]),
        U = s._( /*BTDS*/ "About impressions"),
        V = "https://www.facebook.com/business/help/675615482516035",
        H = s._( /*BTDS*/ "Now you can see estimated impressions. Impressions is different than reach and views."),
        G = s._( /*BTDS*/ "Estimated daily impressions"),
        z = s._( /*BTDS*/ "You're over the spending limit set in your payment settings. Please adjust your limit so this ad can be delivered."),
        j = s._( /*BTDS*/ "View payment settings"),
        K = s._( /*BTDS*/ "Increase spending limit"),
        Q = s._( /*BTDS*/ "Estimated profile visits is low"),
        X = s._( /*BTDS*/ "Estimated profile visits is low."),
        Y = s._( /*BTDS*/ "Estimated website visits is low"),
        J = s._( /*BTDS*/ "Estimated website visits is low."),
        Z = s._( /*BTDS*/ "Estimated messages is low"),
        ee = s._( /*BTDS*/ "Estimated messages is low."),
        te = s._( /*BTDS*/ "Estimated reach is low"),
        ne = s._( /*BTDS*/ "Estimated reach is low.");

    function re(e) {
        switch (e) {
            case "DIRECT_MESSAGE":
            case "MULTI_DESTINATION_MESSAGE":
            case "WHATSAPP_MESSAGE":
                return Z;
            case "PROFILE_VISITS":
                return Q;
            case "WEBSITE_CLICK":
            case "WEBSITE_CONVERSION":
                return Y;
            default:
                return te
        }
    }

    function oe(e) {
        switch (e) {
            case "DIRECT_MESSAGE":
            case "MULTI_DESTINATION_MESSAGE":
            case "WHATSAPP_MESSAGE":
                return ee;
            case "PROFILE_VISITS":
                return X;
            case "WEBSITE_CLICK":
            case "WEBSITE_CONVERSION":
                return J;
            default:
                return ne
        }
    }

    function ae(e) {
        return s._( /*BTDS*/ "Try increasing your budget to {amount suggested to increase budget to} for improved results.", [s._param("amount suggested to increase budget to", e.format({
            showCurrencyCode: !1,
            showDecimals: !1,
            showSymbol: !0,
            stripZeros: !0,
            thousandSeparator: !0
        }))])
    }
    var ie = s._( /*BTDS*/ "Recommendation"),
        le = s._( /*BTDS*/ "You might get low or no sales");

    function se(e) {
        return s._( /*BTDS*/ "Businesses like yours spend {amount spent by similar advertisers} per day.", [s._param("amount spent by similar advertisers", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))])
    }

    function ue(e, t) {
        return s._( /*BTDS*/ {
            "*": "Businesses like yours spend {amount spent by similar advertisers} per day over {ad campaign duration in days} days.",
            "_1": "Businesses like yours spend {amount spent by similar advertisers} per day over 1 day."
        }, [s._plural(t, "ad campaign duration in days"), s._param("amount spent by similar advertisers", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))])
    }

    function ce(e) {
        return s._( /*BTDS*/ "Try a daily budget of at least {minimal amount recommended for spending } for better results.", [s._param("minimal amount recommended for spending ", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))])
    }

    function de(e, t) {
        var n = t === "limited_result" ? s._( /*BTDS*/ "Your selections might limit your messages") : s._( /*BTDS*/ "You might get low messages"),
            r = t === "limited_result" ? s._( /*BTDS*/ "Your selections might limit your profile visits") : s._( /*BTDS*/ "You might get low profile visits"),
            a = t === "limited_result" ? s._( /*BTDS*/ "Your selections might limit your website visits") : s._( /*BTDS*/ "You might get low website visits"),
            i = t === "limited_result" ? s._( /*BTDS*/ "Your selections might limit your sales") : s._( /*BTDS*/ "You might get low or no sales"),
            l = t === "limited_result" ? s._( /*BTDS*/ "Your selections might limit the actions taken on your ad") : s._( /*BTDS*/ "You might get low actions taken on your ad"),
            u = t === "limited_result" ? o("IGBoostSharedStringsBudgetDurationScreen").BUDGET_DURATION_SCREEN_AUTOMATIC_OBJECTIVE_SABR_WARNING : o("IGBoostSharedStringsBudgetDurationScreen").BUDGET_DURATION_SCREEN_AUTOMATIC_OBJECTIVE_ZOLO_WARNING;
        return e === "DIRECT_MESSAGE" || e === "DIRECT_MESSAGE_LEADS" || e === "DIRECT_MESSAGE_PURCHASES" || e === "WHATSAPP_MESSAGE" || e === "WHATSAPP_MESSAGE_PURCHASES" || e === "WHATSAPP_MESSAGE_LEADS" || e === "MULTI_DESTINATION_MESSAGE" ? n : e === "OUTCOME_SALES" ? i : e === "PROFILE_VISITS" ? r : e === "WEBSITE_CLICK" ? a : o("PolarisBoostGatingUtils").isEligibleForAutomaticObjectiveBudgetWarning(e) ? u : l
    }

    function me(e, t, n, r) {
        return s._( /*BTDS*/ {
            "*": "Similar businesses typically spend {amount spent by similar advertisers} per day. Over {ad campaign duration in days} days they're able to get {number of achieved conversions for chosen goal} {type of conversions}.",
            "_1": "Similar businesses typically spend {amount spent by similar advertisers} per day. Over 1 day they're able to get {number of achieved conversions for chosen goal} {type of conversions}."
        }, [s._plural(n, "ad campaign duration in days"), s._param("amount spent by similar advertisers", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e)), s._param("number of achieved conversions for chosen goal", t), s._param("type of conversions", r)])
    }

    function pe(e, t, n) {
        var r = s._( /*BTDS*/ {
                "*": "Businesses like yours typically spend {amount spent by similar advertisers} per day for {ad campaign duration in days} days to get their preferred results, but may need to spend more if their average order value is higher.",
                "_1": "Businesses like yours typically spend {amount spent by similar advertisers} per day for 1 day to get their preferred results, but may need to spend more if their average order value is higher."
            }, [s._plural(t, "ad campaign duration in days"), s._param("amount spent by similar advertisers", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))]),
            a = s._( /*BTDS*/ {
                "*": "Businesses like yours typically spend {amount spent by similar advertisers} per day for {ad campaign duration in days} days.",
                "_1": "Businesses like yours typically spend {amount spent by similar advertisers} per day for 1 day."
            }, [s._plural(t, "ad campaign duration in days"), s._param("amount spent by similar advertisers", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))]);
        return n ? r : a
    }

    function _e(e) {
        switch (e) {
            case "DIRECT_MESSAGE":
            case "MULTI_DESTINATION_MESSAGE":
            case "WHATSAPP_MESSAGE":
                return "messages";
            case "PROFILE_VISITS":
                return "profile visits";
            case "WEBSITE_CLICK":
            case "OUTCOME_SALES":
                return "website visits";
            default:
                return "reach"
        }
    }
    var fe = s._( /*BTDS*/ "The suggested budget is calculated based on results from ads with similar ad settings."),
        ge = s._( /*BTDS*/ "Learn more"),
        he = s._( /*BTDS*/ "Suggested budget"),
        ye = s._( /*BTDS*/ "Similar businesses:"),
        Ce = s._( /*BTDS*/ "We find similar businesses based on your ad spend, ad goals, industry, region and more."),
        be = s._( /*BTDS*/ "Ad spend and results of similar businesses:"),
        ve = s._( /*BTDS*/ "The typical amount similar businesses spend and the typical results they receive for ads with similar goals, duration and more. The numbers are provided to give you an idea of performance for your budget, but are only estimates and don't guarantee results. The estimates are based on factors like past campaign data, market data, targeting criteria and ad placements."),
        Se = s._( /*BTDS*/ "Learn more"),
        Re = s._( /*BTDS*/ "Similar businesses"),
        Le = s._( /*BTDS*/ "About similar businesses"),
        Ee = s._( /*BTDS*/ "About suggested budgets");

    function ke(e) {
        return s._( /*BTDS*/ "This ad budget exceeds your {Current account spend limit in local currency} account spending limit. Increase your spending limit to run this ad without pausing.", [s._param("Current account spend limit in local currency", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))])
    }

    function Ie(e) {
        return s._( /*BTDS*/ "Ad scheduled for today at {time ad is scheduled for}.", [s._param("time ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getTimeString(e))])
    }

    function Te(e) {
        return s._( /*BTDS*/ "Ad scheduled for tomorrow at {time ad is scheduled for}.", [s._param("time ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getTimeString(e))])
    }

    function De(e) {
        return s._( /*BTDS*/ "Ad scheduled for {day of week ad is scheduled for}, {date ad is scheduled for} at {time ad is scheduled for}.", [s._param("day of week ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getDayOfWeekString(e)), s._param("date ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getDateString(e)), s._param("time ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getTimeString(e))])
    }

    function xe(e) {
        return s._( /*BTDS*/ "{Daily ad campaign budget} daily", [s._param("Daily ad campaign budget", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))])
    }

    function $e(e, t) {
        var n = e.multiply(1 / (t === 0 ? 1 : t));
        return s._( /*BTDS*/ "Ad budget ({Amount being spent per ad per day in an AB test} per ad)", [s._param("Amount being spent per ad per day in an AB test", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(n))])
    }
    var Pe = s._( /*BTDS*/ "Your budget affects how many people see your ad. As you spend more, you grow the pool of people you can reach."),
        Ne = s._( /*BTDS*/ "Duration determines when your ad ends and how it\u2019s delivered. The minimum duration depends on your ad goal."),
        Me = s._( /*BTDS*/ "Your ad will appear in Feed, Stories and Explore on Instagram. We\u2019ll automatically adjust your post so it\u2019s correctly formatted.");

    function we(e, t) {
        return s._( /*BTDS*/ {
            "*": {
                "*": "{adCampaignMinimumReach} - {adCampaignMaximumReach}"
            }
        }, [s._param("adCampaignMinimumReach", r("PECurrency").formatAmountWithoutOffset("", e, !1, !1, !0, !0), [0, e]), s._param("adCampaignMaximumReach", r("PECurrency").formatAmountWithoutOffset("", t, !1, !1, !0, !0), [0, t])])
    }

    function Ae(e, t) {
        return s._( /*BTDS*/ {
            "*": {
                "*": "{adCampaignMinimumImpressions} - {adCampaignMaximumImpressions}"
            }
        }, [s._param("adCampaignMinimumImpressions", r("PECurrency").formatAmountWithoutOffset("", e, !1, !1, !0, !0), [0, e]), s._param("adCampaignMaximumImpressions", r("PECurrency").formatAmountWithoutOffset("", t, !1, !1, !0, !0), [0, t])])
    }

    function Fe(e, t) {
        return s._( /*BTDS*/ {
            "*": "{ad campaign total spend} over {ad campaign duration in days} days",
            "_1": "{ad campaign total spend} over 1 day"
        }, [s._plural(t, "ad campaign duration in days"), s._param("ad campaign total spend", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e))])
    }
    var Oe = s._( /*BTDS*/ "Try running your ad longer for better results");

    function Be(e) {
        return s._( /*BTDS*/ {
            "*": "It typically takes {number} days to find the best audience for your ad. Choosing this duration can help you drive more messages.",
            "_1": "It typically takes 1 day to find the best audience for your ad. Choosing this duration can help you drive more messages."
        }, [s._plural(e, "number")])
    }
    var We = s._( /*BTDS*/ "Increase duration"),
        qe = s._( /*BTDS*/ "Not now"),
        Ue = s._( /*BTDS*/ "Continue boosting"),
        Ve = s._( /*BTDS*/ "Increase your budget and duration for better results");

    function He(e, t) {
        return s._( /*BTDS*/ {
            "*": "Try increasing your budget to {amount suggested to increase budget to} over {amount suggested to increase duration to} days days to find the best audience for your ad and drive more messages.",
            "_1": "Try increasing your budget to {amount suggested to increase budget to} over 1 day days to find the best audience for your ad and drive more messages."
        }, [s._plural(t, "amount suggested to increase duration to"), s._param("amount suggested to increase budget to", e.format({
            showCurrencyCode: !1,
            showDecimals: !1,
            showSymbol: !0,
            stripZeros: !0,
            thousandSeparator: !0
        }))])
    }
    var Ge = s._( /*BTDS*/ "Increase budget and duration"),
        ze = function(t, n) {
            return s._( /*BTDS*/ "Your total budget will be updated from {Previous budget} to {New budget}", [s._param("Previous budget", t), s._param("New budget", n)])
        },
        je = function(t, n) {
            return s._( /*BTDS*/ "Your daily budget will be updated from {Previous budget} to {New budget}", [s._param("Previous budget", t), s._param("New budget", n)])
        };
    l.BUDGET_AND_DURATION_SCREEN_TITLE_MSITE = c, l.BUDGET_AND_DURATION_SCREEN_HEADER = d, l.BOOST_PACKAGES_SUBTITLE_WEBSITE = m, l.BOOST_PACKAGES_CUSTOM_BUDGET_OPTION = p, l.BOOST_PACKAGES_RECOMMENDED_BUDGET_OPTION = _, l.AD_BUDGET_TITLE = f, l.getCurrentSpendingText = g, l.getRemainingSpendingText = h, l.APPLICABLE_TAXES_LABEL = y, l.REACH_ESTIMATION_LABEL = C, l.BUDGET_SECTION_TITLE = b, l.BUDGET_INFO_TITLE = v, l.DURATION_IN_DAYS_SECTION_TITLE = S, l.DISTRIBUTION_SECTION_TITLE = R, l.BUDGET_SECTION_LABEL = L, l.BUDGET_SECTION_ON_ADS_SLIDER_LABEL = E, l.DURATION_IN_DAYS_SECTION_LABEL = k, l.DURATION_IN_DAYS_SECTION_ON_ADS_SLIDER_LABEL = I, l.SCHEDULE_AD_TITLE = T, l.SCHEDULE_AD_INFO = D, l.SCHEDULE_AD_START_DATE_LABEL = x, l.SCHEDULE_AD_START_TIME_LABEL = $, l.LOW_BUDGET_WARNING = P, l.RUN_AD_INDEFINITELY_RADIO_BTN = N, l.RUN_AD_INDEFINITELY_AND_PAUSE_AD_SUBTITLE = M, l.RUN_AD_INDEFINITELY_TOOLTIP = w, l.SET_DURATION_RADIO_BTN = A, l.TOTAL_SPEND_INDEFINITE_TITLE = F, l.REACH_ESTIMATION_INDEFINITE_LABEL = O, l.IMPRESSIONS_ESTIMATION_LABEL = B, l.IMPRESSIONS_ESTIMATION_TOOLTIP_HEADER = W, l.IMPRESSIONS_ESTIMATION_TOOLTIP = q, l.ABOUT_IMPRESSIONS_LINK_TEXT = U, l.ABOUT_IMPRESSIONS_LINK_URL = V, l.IMPRESSIONS_PROMO_BANNER_BODY = H, l.IMPRESSIONS_ESTIMATION_INDEFINITE_LABEL = G, l.ACCOUNT_SPEND_LIMIT_WARNING = z, l.VIEW_PAYMENT_SETTINGS = j, l.INCREASE_SPENDING_LIMIT = K, l.getZeroOutcomeWarning = re, l.getZeroOutcomeWarningTopLayer = oe, l.getZeroOutcomeWarningSuggestion = ae, l.RECOMMENDATION_HEADER = ie, l.PURCHASE_OBJECTIVE_WARNING_HEADER = le, l.getDynamicSABRMessageForContinuousAdsConsolidatedWarning = se, l.getDynamicSABRMessageForConsolidatedWarning = ue, l.getZOLOMessageForConsolidatedWarning = ce, l.getConsolidateBudgetSABRWarningTitle = de, l.getDynamicSABRMessage = me, l.getDynamicSABRMessagePurchaseObjective = pe, l.getObjectiveText = _e, l.ZERO_OUTCOME_LEARN_MORE_CONTENT = fe, l.ZERO_OUTCOME_LEARN_MORE = ge, l.ZERO_OUTCOME_LEARN_MORE_HEADER = he, l.SABR_SIMILAR_BUSINESSES_HEADER = ye, l.SABR_SIMILAR_BUSINESSES_DESC = Ce, l.SABR_AD_SPEND_RESULTS_HEADER = be, l.SABR_AD_SPEND_RESULTS_DESC = ve, l.SABR_LEARN_MORE = Se, l.SABR_LEARN_MORE_HEADER = Re, l.SABR_CONSOLIDATED_WARNING_LEARN_MORE = Le, l.CONSOLIDATED_WARNING_ZOLO_CTA_TEXT = Ee, l.getAccountSpendLimitErrorText = ke, l.getAdScheduledDateTimeTodayText = Ie, l.getAdScheduledDateTimeTomorrowText = Te, l.getAdScheduledDateTimeText = De, l.getDailyBudgetSubtext = xe, l.getABTestBudgetPerAd = $e, l.BUDGET_ADDITIONAL_INFO_TEXT_WITHOUT_RECOMMENDATION = Pe, l.DURATION_ADDITIONAL_INFO_TEXT_WITHOUT_RECOMMENDATION = Ne, l.DISTRIBUTION_ADDITIONAL_INFO_TEXT_WITHOUT_RECOMMENDATION = Me, l.getReachRangeText = we, l.getImpressionsRangeText = Ae, l.getTotalSpendDurationInDaysText = Fe, l.LOW_DURATION_WARNING_TITLE = Oe, l.getLowDurationWarningBody = Be, l.LOW_DURATION_WARNING_INCREASE_DURATION_TEXT = We, l.LOW_DURATION_MODAL_NOT_NOW_TEXT = qe, l.LOW_DURATION_MODAL_DESKTOP_CONTINUE_BOOSTING_TEXT = Ue, l.LOW_DURATION_AND_LOW_BUDGET_WARNING_TITLE = Ve, l.getLowDurationAndLowBudgetWarningBodyText = He, l.LOW_DURATION_AND_BUDGET_WARNING_INCREASE_TEXT = Ge, l.getTotalBudgetUpdateDialogText = ze, l.getDailyBudgetUpdateDialogText = je
}), 226)