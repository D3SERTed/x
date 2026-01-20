__d("PolarisBoostDefaultValues", ["BillingCurrencyAmount", "PolarisBoostAudienceDetailStrings", "PolarisBoostDefaultValuesForEntrypoints.entrypointutils", "PolarisBoostDurationType", "PolarisBoostObjectiveUtils", "PolarisBoostSummaryScreenStrings"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = o("PolarisBoostAudienceDetailStrings").SUGGESTED_AUDIENCE_DETAILS.toString(),
        u = "USD",
        c = 100,
        d = [(e = o("BillingCurrencyAmount")).getFromUserInput("1", u), e.getFromUserInput("1000", u)],
        m = e.getFromUserInput("1", u),
        p = Array.from({
            length: 30
        }, function(e, t) {
            return t + 1
        }),
        _ = 1,
        f = 7,
        g = "NO_BUTTON",
        h = "LEARN_MORE",
        y = "DIRECT_MESSAGE",
        C = "WHATSAPP_MESSAGE",
        b = e.createZero(u),
        v = "default_context_flow_id",
        S = "default_context_entrypoint",
        R = [{
            amount: b,
            taxName: o("PolarisBoostSummaryScreenStrings").SUMMARY_SCREEN_EST_TAX.toString(),
            taxRate: null
        }];

    function L(e) {
        return e == null || e === "" ? R : [{
            amount: o("BillingCurrencyAmount").createZero(e),
            taxName: o("PolarisBoostSummaryScreenStrings").SUMMARY_SCREEN_EST_TAX.toString(),
            taxRate: null
        }]
    }
    var E = "",
        k = "OFF",
        I = 18,
        T = 25,
        D = {
            advantage_audience_status: k,
            min_age_constraint: I
        },
        x = 18,
        $ = 65,
        P = "8",
        N = {
            advantageAudience: D,
            audienceCode: "IG_PROMOTED_POST_AUTO",
            audienceComplianceData: null,
            audienceID: P,
            audienceType: "AUTOMATIC_AUDIENCE",
            displayName: "Automatic",
            geoLocations: null,
            interests: null,
            maxAge: $,
            minAge: x,
            targetGenders: "ALL",
            targetingSpecCountryCodes: [],
            targetRelaxOption: "NONE",
            targetSpec: null
        },
        M = 5,
        w = {
            country_code: null,
            display_name: "",
            key: "",
            latitude: 0,
            location_type: "CUSTOM_LOCATION",
            longitude: 0,
            primary_city_key: null,
            radius: M,
            region_key: null
        },
        A = {
            is_eligible: !1,
            should_log_exposure: !1
        },
        F = {
            ctd_lo_qe_universe_to_log_exposure: null,
            ctd_po_qe_universe_to_log_exposure: null,
            ctwa_lo_qe_universe_to_log_exposure: null,
            ctwa_messaging_default_outcome: o("PolarisBoostObjectiveUtils").WHATSAPP_MESSAGE,
            ig_messaging_default_outcome: o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE,
            is_ig_lead_optimization_eligible: !1,
            is_ig_purchase_optimization_eligible: !1,
            is_wa_lead_optimization_eligible: !0,
            is_wa_purchase_optimization_eligible: !1,
            should_log_exposure_ig_lead_optimization: !1,
            should_log_exposure_ig_purchase_optimization: !1,
            should_log_exposure_wa_lead_optimization: !1,
            should_log_exposure_wa_purchase_optimization: !1
        },
        O = 3,
        B = {
            numRenderedVariations: 0,
            textVariations: []
        },
        W = {
            error: null,
            primaryText: B
        },
        q = {
            businessName: null,
            hasActivePixel: !1,
            isA0FlowEligible: !1,
            isA1FlowEligible: !1,
            isActivePixelEligible: !1,
            isNewPixelEligible: !1,
            isPersonalAdAccount: !1,
            minTotalBudget: null,
            sabrMinBudget: null,
            sabrMinDuration: null,
            selections: null,
            shouldShowBudgetWarningPopup: !1,
            shouldShowSABRLowBudgetWarningPopup: !1,
            shouldShowSalesObjective: !1,
            stores: [],
            tempSelections: null
        };
    l.DEFAULT_AUDIENCE_DETAILS = s, l.DEFAULT_CURRENCY = u, l.DEFAULT_CURRENCY_OFFSET = c, l.DEFAULT_DAILY_BUDGET_OPTIONS = d, l.DEFAULT_DAILY_BUDGET = m, l.DEFAULT_DURATION_IN_DAYS_OPTIONS = p, l.DEFAULT_DURATION_IN_DAYS = _, l.DEFAULT_DURATION_IN_DAYS_IGFA_GRADUATION = f, l.DEFAULT_CTA = o("PolarisBoostDefaultValuesForEntrypoints.entrypointutils").DEFAULT_CTA, l.DEFAULT_PROFILE_VISIT_SECONDARY_CTA = g, l.DEFAULT_WEBSITE_CTA = h, l.DEFAULT_GOAL = o("PolarisBoostDefaultValuesForEntrypoints.entrypointutils").DEFAULT_GOAL, l.BIO_GOAL = y, l.DEFAULT_DURATION_TYPE = r("PolarisBoostDurationType").SET_DURATION, l.WHATSAPP_MESSAGE_PV = C, l.ZERO_CURRENCY = b, l.DEFAULT_CONTEXT_FLOW_ID = v, l.DEFAULT_CONTEXT_ENTRYPOINT = S, l.DEFAULT_TAXES = R, l.getDefaultTaxes = L, l.DEFAULT_USERNAME = E, l.DEFAULT_ADVANTAGE_AUDIENCE_STATUS = k, l.DEFAULT_ADVANTAGE_AUDIENCE_MIN_MIN_AGE_CONSTRAINT = I, l.DEFAULT_ADVANTAGE_AUDIENCE_MAX_MIN_AGE_CONSTRAINT = T, l.DEFAULT_ADVANTAGE_AUDIENCE = D, l.DEFAULT_MIN_AGE = x, l.DEFAULT_MAX_AGE = $, l.AUTOMATIC_AUDIENCE_ID = P, l.DEFAULT_AUDIENCE = N, l.DEFAULT_CUSTOM_LOCATION_RADIUS = M, l.DEFAULT_CUSTOM_LOCATION = w, l.DEFAULT_GRADUATION_CREATION_PACKAGE_INFO = A, l.DEFAULT_MESSAGING_GOAL_OPTIMIZATION_ELIGIBILITY_INFO = F, l.DEFAULT_PRIMARY_TEXT_NUM_RENDERED_VARIATIONS = O, l.DEFAULT_BOOST_TEXT_SPEC = B, l.DEFAULT_BOOST_TEXT_VARIATIONS = W, l.DEFAULT_SALES_OBJECTIVE_DATA = q
}), 98)