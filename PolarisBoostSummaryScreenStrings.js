__d("PolarisBoostSummaryScreenStrings", ["fbt", "PolarisBoostBudgetAndDurationUtils", "PolarisBoostBudgetFormatUtils"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e) {
        return s._( /*BTDS*/ "{day of week ad is scheduled for}, {date ad is scheduled for} at {time ad is scheduled for}", [s._param("day of week ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getDayOfWeekString(e)), s._param("date ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getDateString(e)), s._param("time ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getTimeString(e))])
    }

    function u(e) {
        return s._( /*BTDS*/ "{date ad is scheduled for} at {time ad is scheduled for}", [s._param("date ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getDateString(e)), s._param("time ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getTimeString(e))])
    }
    var c = s._( /*BTDS*/ "Review"),
        d = s._( /*BTDS*/ "Everything look good?"),
        m = s._( /*BTDS*/ "Preview ad"),
        p = s._( /*BTDS*/ "Preview ads"),
        _ = s._( /*BTDS*/ "Beneficiary and payer"),
        f = s._( /*BTDS*/ "Goal"),
        g = s._( /*BTDS*/ "Audience"),
        h = s._( /*BTDS*/ "Budget & Duration"),
        y = s._( /*BTDS*/ "Budget & duration"),
        C = s._( /*BTDS*/ "Scheduled"),
        b = s._( /*BTDS*/ "Payment method"),
        v = s._( /*BTDS*/ "Payment summary"),
        S = s._( /*BTDS*/ "Ad budget"),
        R = s._( /*BTDS*/ "Estimated tax"),
        L = s._( /*BTDS*/ "Total"),
        E = s._( /*BTDS*/ "You won\u2019t be charged until your ad is approved and starts running."),
        k = s._( /*BTDS*/ "Ads are reviewed within 24 hours, although in some cases it may take longer. Once they're running, you can pause spending at any time."),
        I = s._( /*BTDS*/ "All ads are listed in the public Ad Library."),
        T = s._( /*BTDS*/ "All ads are listed in the Meta Ad Library"),
        D = s._( /*BTDS*/ "Learn more"),
        x = s._( /*BTDS*/ "Your ad will run until you pause it."),
        $ = s._( /*BTDS*/ "Daily budget"),
        P = s._( /*BTDS*/ "Estimated daily amount"),
        N = s._( /*BTDS*/ "Discard draft"),
        M = s._( /*BTDS*/ "Unable to save draft. Please try again later.");

    function w(e) {
        return s._( /*BTDS*/ "{budget} daily until paused", [s._param("budget", e)])
    }

    function A(e, t) {
        return s._( /*BTDS*/ {
            "*": "{budget} over {duration} days",
            "_1": "{budget} over {duration} day"
        }, [s._plural(t), s._param("budget", e), s._param("duration", t)])
    }

    function F(e) {
        return s._( /*BTDS*/ "By clicking \"Pay and boost\", {payment method} will be charged.", [s._param("payment method", e)])
    }

    function O(e, t, n) {
        var r = e.multiply(1 / (n === 0 ? 1 : n));
        return s._( /*BTDS*/ {
            "*": "{total budget} over {duration} days ({budget per ad} per ad)",
            "_1": "{total budget} over {duration} day ({budget per ad} per ad)"
        }, [s._plural(t), s._param("total budget", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(e)), s._param("duration", t), s._param("budget per ad", o("PolarisBoostBudgetFormatUtils").formatBudgetNoDecimals(r))])
    }

    function B(e) {
        return s._( /*BTDS*/ "Beneficiary: {name}", [s._param("name", e)])
    }

    function W(e) {
        return s._( /*BTDS*/ "Payer: {name}", [s._param("name", e)])
    }
    var q = s._( /*BTDS*/ "Non-discrimination policy"),
        U = s._( /*BTDS*/ "About our non-discrimination policy"),
        V = s._( /*BTDS*/ "When you started advertising on Instagram, you agreed to our non-discrimination policy. The policy hasn't changed, but we're sharing some examples to make it more clear."),
        H = s._( /*BTDS*/ "Ads are discriminatory when they deny opportunities to people or groups based on certain attributes like race, ethnicity, national origin, religion, age, sex, sexual orientation, gender identity, family\/marital status, disability or medical or genetic condition."),
        G = s._( /*BTDS*/ "Acceptable ad targeting"),
        z = s._( /*BTDS*/ "Targeting an ad for a job at a clothing store to all individuals of eligible working age, regardless of gender."),
        j = s._( /*BTDS*/ "Ad discrimination"),
        K = s._( /*BTDS*/ "Targeting an ad for a job at a clothing store in a way to exclude women and discourage them from applying."),
        Q = s._( /*BTDS*/ "Housing employment and credit advertisers considerations"),
        X = s._( /*BTDS*/ "Housing employment and financial products and services advertisers considerations"),
        Y = s._( /*BTDS*/ "Full Non-Discrimination Policy"),
        J = s._( /*BTDS*/ "Full non-discrimination policy"),
        Z = s._( /*BTDS*/ "Facebook's non-discrimination policy is global. But, different regions may have additional regulations. Be sure to follow any applicable laws or policies in both your location and the location you're targeting."),
        ee = s._( /*BTDS*/ "Meta's non-discrimination policy is global, but different regions may have additional regulations. Be sure to follow any applicable laws or policies in both your location and the location you're targeting."),
        te = s._( /*BTDS*/ "When you tap I accept, this means you:"),
        ne = s._( /*BTDS*/ "By tapping I accept, you agree to:"),
        re = s._( /*BTDS*/ "will follow our advertising policies and any other applicable laws"),
        oe = s._( /*BTDS*/ "Follow our advertising policies and any other applicable laws."),
        ae = s._( /*BTDS*/ "won't make discriminatory ads"),
        ie = s._( /*BTDS*/ "Not make any discriminatory ads."),
        le = s._( /*BTDS*/ "I accept"),
        se = s._( /*BTDS*/ "Housing employment and credit advertisers considerations"),
        ue = s._( /*BTDS*/ "Housing employment and financial products and services advertisers considerations"),
        ce = s._( /*BTDS*/ "Special considerations"),
        de = s._( /*BTDS*/ "While we are asking all advertisers to review and accept our non-discrimination policy, it's especially important for advertisers running housing, employment or credit ads."),
        me = s._( /*BTDS*/ "While we are asking all advertisers to review and accept our non-discrimination policy, it's especially important for advertisers running housing, employment or financial products and services ads."),
        pe = s._( /*BTDS*/ "Opportunities presented in these types of ads must be inclusive and extended to all groups of people, regardless of certain personal attributes. Many locations have laws that specifically prohibit discrimination in these categories."),
        _e = s._( /*BTDS*/ "Acceptable ad targeting"),
        fe = s._( /*BTDS*/ "Housing targeting"),
        ge = s._( /*BTDS*/ "Targeting an ad for an apartment rental to people who live in or around the general location of the listing."),
        he = s._( /*BTDS*/ "Employment targeting"),
        ye = s._( /*BTDS*/ "Targeting an ad for a job as a salesperson to people interested in sales and marketing."),
        Ce = s._( /*BTDS*/ "Credit targeting"),
        be = s._( /*BTDS*/ "Financial products and services targeting"),
        ve = s._( /*BTDS*/ "Targeting an ad for a credit card to all individuals of eligible age."),
        Se = s._( /*BTDS*/ "Ad discrimination"),
        Re = s._( /*BTDS*/ "Housing discrimination"),
        Le = s._( /*BTDS*/ "Targeting an ad for an apartment rental that excludes certain ZIP codes with the intent to deny it to people of a certain race."),
        Ee = s._( /*BTDS*/ "Employment discrimination"),
        ke = s._( /*BTDS*/ "Targeting an ad for a job as a salesperson in a way intended to exclude women."),
        Ie = s._( /*BTDS*/ "Credit discrimination"),
        Te = s._( /*BTDS*/ "Financial products and services discrimination"),
        De = s._( /*BTDS*/ "Targeting an ad for a credit card that attempts to exclude individuals of a specific national origin."),
        xe = s._( /*BTDS*/ "Non-discrimination"),
        $e = s._( /*BTDS*/ "Ads must not discriminate or encourage discrimination against people based on personal attributes such as race ethnicity, color, national origin, religion, age, sex, sexual orientation gender identity, family status, disability, medical or genetic condition."),
        Pe = s._( /*BTDS*/ "Instagram prohibits advertisers from using our ads products to discriminate against people. This means that advertisers may not (1) use our audience selection tools to (a) wrongfully target specific groups of people for advertising (see Advertising Policy 7.1 on Targeting), or (b) wrongfully exclude specific groups of people from seeing their ads; or (2) include discriminatory content in their ads. Advertisers are also required to comply with applicable laws that prohibit discrimination (see Advertising Policy 4.2 on Illegal Products or Services). These include laws that prohibit discriminating against groups of people in connection with, for example, offers of housing, employment, and credit."),
        Ne = s._( /*BTDS*/ "Instagram prohibits advertisers from using our ads products to discriminate against people. This means that advertisers may not (1) use our audience selection tools to (a) wrongfully target specific groups of people for advertising (see Advertising Policy 7.1 on Targeting), or (b) wrongfully exclude specific groups of people from seeing their ads; or (2) include discriminatory content in their ads. Advertisers are also required to comply with applicable laws that prohibit discrimination (see Advertising Policy 4.2 on Illegal Products or Services). These include laws that prohibit discriminating against groups of people in connection with, for example, offers of housing, employment, and financial products and services."),
        Me = s._( /*BTDS*/ "Discrimination guides"),
        we = s._( /*BTDS*/ "U.S. Department of Housing and Urban Development"),
        Ae = s._( /*BTDS*/ "U.S. Equal Employment Opportunity Commission"),
        Fe = s._( /*BTDS*/ "Consumer Financial Protection Bureau"),
        Oe = s._( /*BTDS*/ "American Civil Liberties Union"),
        Be = s._( /*BTDS*/ "Leadership Conferences on Civil and Human Rights"),
        We = s._( /*BTDS*/ "Department of Justice \u2013 Civil Rights Division"),
        qe = s._( /*BTDS*/ "National Fair Housing Alliance"),
        Ue = s._( /*BTDS*/ "Facebook Advertising Policies"),
        Ve = s._( /*BTDS*/ "Disclaimer: This guide is not a substitute for legal advice. Consult a legal professional for specific advice about your situation.");
    l.getAdScheduledSubtext = e, l.getL3CreationTimeSubtext = u, l.SUMMARY_SCREEN_TITLE = c, l.SUMMARY_SCREEN_HEADER = d, l.SUMMARY_SCREEN_PREVIEW = m, l.PREVIEW_MULTIPLE_ADS_HEADER = p, l.SUMMARY_SCREEN_BENEFICIARY_AND_PAYER = _, l.SUMMARY_SCREEN_GOAL = f, l.SUMMARY_SCREEN_AUDIENCE = g, l.SUMMARY_SCREEN_BUDGET_DURATION_DEPRECATED = h, l.SUMMARY_SCREEN_BUDGET_DURATION = y, l.SUMMARY_SCREEN_SCHEDULED = C, l.SUMMARY_SCREEN_PAYMENT = b, l.SUMMARY_SCREEN_COST_SUMMARY = v, l.SUMMARY_SCREEN_AD_BUDGET = S, l.SUMMARY_SCREEN_EST_TAX = R, l.SUMMARY_SCREEN_TOTAL_COST = L, l.SUMMARY_SCREEN_DISCLAIMER = E, l.SUMMARY_SCREEN_FOOTER = k, l.SUMMARY_SCREEN_BTN_FOOTER_AD_LIBRARY = I, l.SUMMARY_SCREEN_BTN_FOOTER_AD_LIBRARY_H1_25_UPDATE = T, l.SUMMARY_SCREEN_BTN_FOOTER_LEARN_MORE = D, l.SUMMARY_SCREEN_INDEFINITE_PAYMENT_SUMMARY = x, l.SUMMARY_SCREEN_INDEFINITE_BUDGET_SUBTEXT = $, l.SUMMARY_SCREEN_INDEFINITE_EST_DAILY = P, l.SUMMARY_SCREEN_DISCARD_DRAFT_TEXT = N, l.SUMMARY_SCREEN_DRAFT_ERROR_TEXT = M, l.getBudgetIndefiniteSubtext = w, l.getBudgetSubtext = A, l.getOneClickSummaryScreenFooterText = F, l.getABTestBudgetSubtext = O, l.getBeneficiarySubtitle = B, l.getPayerSubtitle = W, l.NDP_TITLE = q, l.NDP_HEADER = U, l.NDP_SUBTEXT_1 = V, l.NDP_SUBTEXT_2 = H, l.NDP_SUBHEADER_1 = G, l.NDP_SUBHEADER_1_TEXT = z, l.NDP_SUBHEADER_2 = j, l.NDP_SUBHEADER_2_TEXT = K, l.NDP_CONSIDERATIONS = Q, l.NDP_CONSIDERATIONS_UPDATED = X, l.NDP_FULL_POLICY = Y, l.NDP_FULL_POLICY_SENTENCE_CASE = J, l.NDP_BOTTOM_TEXT = Z, l.NDP_BOTTOM_TEXT_UPDATE_META = ee, l.NDP_ACCEPT_HEADER = te, l.NDP_ACCEPT_HEADER_CRAFT_REBRAND = ne, l.NDP_CHECKBOX_1 = re, l.NDP_CHECKBOX_1_CRAFT_REBRAND = oe, l.NDP_CHECKBOX_2 = ae, l.NDP_CHECKBOX_2_CRAFT_REBRAND = ie, l.NDP_ACCEPT = le, l.HEC_HEADER = se, l.HEC_HEADER_UPDATED = ue, l.HEC_SPECIAL_CONSIDERATIONS_TITLE = ce, l.HEC_SPECIAL_CONSIDERATIONS_CONTENT_1 = de, l.HEC_SPECIAL_CONSIDERATIONS_CONTENT_1_UPDATED = me, l.HEC_SPECIAL_CONSIDERATIONS_CONTENT_2 = pe, l.HEC_ACCEPTABLE_TARGETING_TITLE = _e, l.HEC_HOUSING_TARGETING_TITLE = fe, l.HEC_HOUSING_TARGETING_SUBTITLE = ge, l.HEC_EMPLOYMENT_TARGETING_TITLE = he, l.HEC_EMPLOYMENT_TARGETING_SUBTITLE = ye, l.HEC_CREDIT_TARGETING_TITLE = Ce, l.HEC_CREDIT_TARGETING_TITLE_UPDATED = be, l.HEC_CREDIT_TARGETING_SUBTITLE = ve, l.HEC_AD_DISCRIMINATION_TITLE = Se, l.HEC_HOUSING_DISCRIMINATION_TITLE = Re, l.HEC_HOUSING_DISCRIMINATION_SUBTITLE = Le, l.HEC_EMPLOYMENT_DISCRIMINATION_TITLE = Ee, l.HEC_EMPLOYMENT_DISCRIMINATION_SUBTITLE = ke, l.HEC_CREDIT_DISCRIMINATION_TITLE = Ie, l.HEC_CREDIT_DISCRIMINATION_TITLE_UPDATED = Te, l.HEC_CREDIT_DISCRIMINATION_SUBTITLE = De, l.FULL_ND_HEADER = xe, l.FULL_ND_BODY_1 = $e, l.FULL_ND_BODY_2 = Pe, l.FULL_ND_BODY_2_UPDATED = Ne, l.FULL_ND_DISCRIMINATION_GUIDE_HEADER = Me, l.FULL_ND_DEPT_OF_HOUSING_LINK_TITLE = we, l.FULL_ND_EQUAL_EMPLOYMENT_LINK_TITLE = Ae, l.FULL_ND_FINANCIAL_PROECTION_LINK_TITLE = Fe, l.FULL_ND_AMERICAN_CIVIL_LIBERTIES_LINK_TITLE = Oe, l.FULL_ND_LEADERSHIP_CONFERENCES_LINK_TITLE = Be, l.FULL_ND_DEPT_OF_JUSTICE_LINK_TITLE = We, l.FULL_ND_FAIR_HOUSING_LINK_TITLE = qe, l.FULL_ND_FB_AD_POLICIES_LINK_TITLE = Ue, l.FULL_ND_FOOTER_MESSAGE = Ve
}), 226)