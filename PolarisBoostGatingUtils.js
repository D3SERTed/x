__d("PolarisBoostGatingUtils", ["PolarisBoostDefaultValues", "PolarisBoostObjectiveUtils", "PolarisPromotedPostsLogger", "PolarisUA", "QE2Logger", "gkx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e === o("PolarisBoostObjectiveUtils").AUTOMATIC_PROFILE_VISITS_COMBO || e === o("PolarisBoostObjectiveUtils").AUTOMATIC_DIRECT_MESSAGE_COMBO;
        return t ? o("PolarisUA").isMobile() ? r("qex")._("2017") === !0 : r("qex")._("2196") === !0 : !1
    }
    var s = function() {
            return r("gkx")("19154")
        },
        u = function() {
            return r("qex")._("3050") === !0
        },
        c = function() {
            return s() && r("qex")._("4930") === !0
        };

    function d() {
        return L()
    }

    function m(e, t, n) {
        if (r("gkx")("15009") === !0) return !0;
        var a = e != null ? e : new(o("PolarisPromotedPostsLogger")).PolarisPromotedPostsLogger({
                entry_point: o("PolarisBoostDefaultValues").DEFAULT_CONTEXT_ENTRYPOINT,
                m_pk: null,
                waterfall_id: ""
            }),
            i = r("qex")._("4599") === !0,
            l = i && r("qex")._("4600") === !0;
        return a == null || a.logHBTBundleExperimentExposure(t, "h1_25_ig_boost_web_bundle", l ? "test" : "control", n), l
    }

    function p(e) {
        if (r("gkx")("15009") === !0) return !0;
        o("QE2Logger").logExposureForIGUserImmediately("h2_25_igfa_aymt_upper_funnel_med");
        var t = r("qex")._("780") === !0,
            n = t && r("qex")._("827") === !0;
        return e == null || e.logHBTBundleExperimentExposure("success", "h2_25_igfa_aymt_upper_funnel_med", n ? "test" : "control", "ig_aem_interstitial_nux_v2"), n
    }

    function _() {
        return r("gkx")("19743") === !0
    }

    function f() {
        return !1
    }

    function g() {
        return r("qex")._("672") === !0
    }

    function h(e) {
        if (r("gkx")("15009") === !0) return !0;
        var t = r("qex")._("3961") === !0;
        return e == null || e.logHBTBundleExperimentExposure("ad_tools_item", "h2_25_wave3_hbt_ad_tools_x_platform", t ? "test" : "control", "ig_aem_ad_tools_end_ad_capability_qe"), t
    }

    function y() {
        return o("PolarisUA").isDesktop() ? r("qex")._("3132") === !0 : o("PolarisUA").isMobile() ? r("qex")._("3133") === !0 : !1
    }

    function C(e) {
        return e === void 0 && (e = !0), e ? r("gkx")("6451") : r("gkx")("7171")
    }

    function b(e) {
        return e === void 0 && (e = !0), e ? r("gkx")("8640") : r("gkx")("8667")
    }

    function v() {
        return o("PolarisUA").isDesktop() ? r("qex")._("3084") === !0 : !1
    }

    function S(e) {
        if (o("PolarisUA").isDesktop()) {
            if (r("gkx")("14351") === !0) return !0;
            if (r("gkx")("6508") === !0) {
                var t = r("qex")._("3962") === !0;
                return e == null || e.logHBTBundleExperimentExposure("ad_tools_item", "h2_25_ig_boost_combined_objective_web_bundle", t ? "test" : "control", "combined_objective_ad_tool_metrics_desktop_web"), t
            }
            var n = r("qex")._("1272");
            return n == null || n === !0
        }
        return !!(o("PolarisUA").isMobile() && r("gkx")("14351") === !0)
    }
    var R = function() {
        var e;
        return (e = r("qex"))._("1010"), e._("1220"), e._("1222"), e._("1224"), e._("1270"), e._("1301"), e._("1478"), e._("1481"), e._("1603"), e._("1614"), !0
    };

    function L() {
        return r("gkx")("15009") === !0 ? !0 : r("qex")._("3087") === !0
    }

    function E() {
        return r("gkx")("18860") === !0
    }

    function k(e) {
        if (r("gkx")("15009") === !0) return !0;
        o("QE2Logger").logExposureForIGUserImmediately("h2_2025_wave3_desktop_web_lower_funnel");
        var t = r("qex")._("3964") === !0;
        return e == null || e.logHBTBundleExperimentExposure("success", "h2_2025_wave3_desktop_web_lower_funnel", t ? "test" : "control", "ig_aem_web_guided_account_spending_limit_update_v1"), t
    }

    function I() {
        return r("qex")._("4311") === !0
    }
    l.isEligibleForAutomaticObjectiveBudgetWarning = e, l.enableProductExtensionsToggle = s, l.isWVProductExtensionsToggleEnabled = u, l.enableProductExtensionsDropdown = c, l.isEligibleForBoostCTWACTAFixes = d, l.isEligibleFor2025H1BoostWebBundleOrIsInPretestUniverse = m, l.isEligibleForH22025IGFAAYMTUpperFunnelBundleOrIsInPretestUniverse = p, l.isEligibleForIGBoostLPVOptimization = _, l.isEligibleForContinuousAdsSubtitleCraftFix = f, l.isEligibleForAdToolsProhibitionMutation = g, l.isEligibleForEndAd = h, l.isEligibleFor3x4AspectRatioBoostEnter = y, l.isEligibleForPartnershipAdsBoostExperiment = C, l.isEligibleForPartnershipAdsSponsorBoostExperiment = b, l.shouldShowCustomBudgetInput = v, l.isEligibleForCombinedObjectiveAdToolMetrics = S, l.shouldExposeAdsManagerLowerFunnelAATest = R, l.isEligibleFor2025H2BoostWebBundleTwoOrIsInPretestUniverse = L, l.isCTXAdvertiser = E, l.isEligibleForWebGuidedAccountSpendingLimitUpdateOrIsInH22025DesktopWebLowerFunnelHbt = k, l.isEligibleForSimplifiedAdCreationFlow = I
}), 98)