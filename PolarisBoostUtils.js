__d("PolarisBoostUtils", ["fbt", "$InternalEnum", "PolarisAdToolsLogger", "PolarisAdToolsUtils", "PolarisBoostPaymentAnomalyStrings", "PolarisBoostedStatusEnum", "PolarisNavigationUtils", "XPolarisAdToolsControllerRouteBuilder", "browserHistory_DO_NOT_USE", "usePolarisViewer", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e, t, n) {
        n === void 0 && (n = null);
        var a = n != null && o("PolarisAdToolsUtils").AD_TOOLS_VALID_TIMEFRAMES.includes(n) ? n : void 0,
            i = o("PolarisAdToolsLogger").getPolarisAdToolsEntryPointType(t),
            l = new(o("PolarisAdToolsLogger")).PolarisAdToolsLogger(i, e);
        l.logTapEntryPoint();
        var s = r("XPolarisAdToolsControllerRouteBuilder").buildURL({
            context: t,
            flow_id: e,
            timeframe: a
        });
        o("PolarisNavigationUtils").openURL(s)
    }
    var u = {
            IAP_LAUNCH_CAMPAIGN_EMAIL: "iap_launch_campaign_email",
            IAP_WARNING_CAMPAIGN: "iap_warning_campaign",
            IAP_WINBACK_CAMPAIGN: "iap_winback_campaign"
        },
        c = s._( /*BTDS*/ "Boost unavailable"),
        d = s._( /*BTDS*/ "Boost story"),
        m = s._( /*BTDS*/ "Boost reel"),
        p = s._( /*BTDS*/ "Boost post"),
        _ = s._( /*BTDS*/ "Run again"),
        f = s._( /*BTDS*/ "Boost again"),
        g = s._( /*BTDS*/ "Pending approval"),
        h = s._( /*BTDS*/ "Pending partner approval"),
        y = s._( /*BTDS*/ "Currently boosted"),
        C = s._( /*BTDS*/ "Ad scheduled"),
        b = s._( /*BTDS*/ "Not approved"),
        v = s._( /*BTDS*/ "Finish boosting"),
        S = n("$InternalEnum")({
            REMOVE_MUSIC: "remove_music",
            SWAP_MUSIC_DESKTOP: "swap_music_desktop",
            SWAP_MUSIC_MSITE: "swap_music_msite"
        });

    function R(e) {
        switch (e) {
            case "boost_on_web_iap_launch_campaign_email":
            case "boost_on_web_iap_row_launch_email":
            case "boost_on_web_iap_row_proactive_holdout_email":
            case "boost_on_web_iap_row_reactive_holdout_email":
                return u.IAP_LAUNCH_CAMPAIGN_EMAIL;
            case "boost_on_web_iap_winback_campaign":
                return u.IAP_WINBACK_CAMPAIGN;
            default:
                return null
        }
    }

    function L(e) {
        switch (e) {
            case "story":
                return d;
            case "clips":
                return m;
            case "post":
            default:
                return p
        }
    }

    function E(e, t, n) {
        switch (e) {
            case r("PolarisBoostedStatusEnum").PAUSED:
            case r("PolarisBoostedStatusEnum").NOT_DELIVERING:
                return o("PolarisBoostPaymentAnomalyStrings").RESUME_AD_BUTTON_TEXT;
            case r("PolarisBoostedStatusEnum").FINISHED:
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE:
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE_PAUSED:
            case r("PolarisBoostedStatusEnum").EXTENDABLE:
                return t ? _ : f;
            case r("PolarisBoostedStatusEnum").PENDING:
                return g;
            case r("PolarisBoostedStatusEnum").PENDING_PA_PERMISSION:
                return h;
            case r("PolarisBoostedStatusEnum").BOOSTED:
                return y;
            case r("PolarisBoostedStatusEnum").SCHEDULED:
                return C;
            case r("PolarisBoostedStatusEnum").NOT_APPROVED:
                return b;
            case r("PolarisBoostedStatusEnum").DRAFT:
                return v;
            case r("PolarisBoostedStatusEnum").NOT_BOOSTED:
            case r("PolarisBoostedStatusEnum").UNAVAILABLE:
            default:
                return L(n)
        }
    }

    function k(e) {
        switch (e) {
            case r("PolarisBoostedStatusEnum").PENDING:
            case r("PolarisBoostedStatusEnum").BOOSTED:
            case r("PolarisBoostedStatusEnum").PENDING_PA_PERMISSION:
                return !0;
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE:
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE_PAUSED:
            case r("PolarisBoostedStatusEnum").PAUSED:
            case r("PolarisBoostedStatusEnum").FINISHED:
            case r("PolarisBoostedStatusEnum").NOT_BOOSTED:
            case r("PolarisBoostedStatusEnum").NOT_APPROVED:
            case r("PolarisBoostedStatusEnum").DRAFT:
            case r("PolarisBoostedStatusEnum").UNAVAILABLE:
            case r("PolarisBoostedStatusEnum").SCHEDULED:
            default:
                return !1
        }
    }

    function I(e, t, n) {
        switch (e) {
            case r("PolarisBoostedStatusEnum").PENDING:
            case r("PolarisBoostedStatusEnum").PENDING_PA_PERMISSION:
            case r("PolarisBoostedStatusEnum").BOOSTED:
            case r("PolarisBoostedStatusEnum").SCHEDULED:
                return n ? "tertiary" : t ? "secondary_link" : "secondary";
            case r("PolarisBoostedStatusEnum").PAUSED:
            case r("PolarisBoostedStatusEnum").FINISHED:
            case r("PolarisBoostedStatusEnum").NOT_BOOSTED:
            case r("PolarisBoostedStatusEnum").NOT_APPROVED:
            case r("PolarisBoostedStatusEnum").DRAFT:
            case r("PolarisBoostedStatusEnum").UNAVAILABLE:
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE:
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE_PAUSED:
            default:
                return t ? "primary_link" : "primary"
        }
    }

    function T(e) {
        var t, n = ((t = r("usePolarisViewer")()) == null ? void 0 : t.isProfessionalAccount) === !0;
        return e && n
    }

    function D(e) {
        switch (e) {
            case r("PolarisBoostedStatusEnum").EXTENDABLE:
            case r("PolarisBoostedStatusEnum").FINISHED:
                return "streamlined_promote";
            case r("PolarisBoostedStatusEnum").DRAFT:
                return "draft_promote";
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE:
            case r("PolarisBoostedStatusEnum").BOOSTED_ELIGIBLE_PAUSED:
                return "multi_boost";
            default:
                return "original_promote"
        }
    }

    function x(e) {
        switch (e) {
            case "draft_promote":
                return "DRAFT_PROMOTE";
            case "streamlined_promote":
                return "STREAMLINED_PROMOTE";
            default:
                return "ORIGINAL_PROMOTE"
        }
    }

    function $(e, t) {
        if (e != null) o("browserHistory_DO_NOT_USE").browserHistory.go(-1);
        else {
            var n = r("XPolarisAdToolsControllerRouteBuilder").buildURL({
                context: t != null ? t : "boost_exit_button",
                flow_id: r("uuidv4")()
            });
            o("PolarisNavigationUtils").openURL(n)
        }
    }

    function P(e) {
        if (e != null) o("PolarisNavigationUtils").openURL(e);
        else {
            var t = r("XPolarisAdToolsControllerRouteBuilder").buildURL({
                context: "boost_success_dialog",
                flow_id: r("uuidv4")()
            });
            o("PolarisNavigationUtils").openURL(t)
        }
    }
    l.handleAdToolsButtonClickWithLogging = e, l.PolarisBoostInterstitialEnum = u, l.BOOST_UNAVAILABLE_TEXT = c, l.BOOST_STORY_CTA_LABEL = d, l.BOOST_REEL_CTA_LABEL = m, l.BOOST_POST_CTA_LABEL = p, l.BOOST_RUN_AGAIN_CTA_LABEL = _, l.BOOST_AGAIN_CTA_LABEL = f, l.BOOST_PENDING_APPROVAL_CTA_LABEL = g, l.BOOST_CURRENTLY_BOOSTED_CTA_LABEL = y, l.BOOST_AD_SCHEDULED_CTA_LABEL = C, l.BOOST_NOT_APPROVED_CTA_LABEL = b, l.BOOST_FINISH_BOOSTING_CTA_LABEL = v, l.BoostMusicErrorFlow = S, l.getBoostInterstitialFromContext = R, l.getBoostButtonCTALabelFromProductType = L, l.getBoostButtonCTAFromBoostedStatus = E, l.getIsBoostButtonDisabledFromBoostedStatus = k, l.getBoostButtonVariantFromBoostedStatus = I, l.useIsEligibleForBoost = T, l.getIGBoostFlowTypeFromBoostedStatus = D, l.convertIGBoostFlowTypeForGraphQL = x, l.exitFlow = $, l.navigateToReturnPath = P
}), 226)