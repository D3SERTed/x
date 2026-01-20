__d("PolarisAdToolsLogger", ["AdsManagerActionErrorFalcoEvent", "AdsManagerActionFalcoEvent", "AdsManagerEnterErrorFalcoEvent", "AdsManagerEnterFalcoEvent", "AdsManagerFetchDataErrorFalcoEvent", "AdsManagerFetchDataFalcoEvent", "AdsManagerFinishStepFalcoEvent", "AdsManagerTapComponentFalcoEvent", "AdsManagerTapEntryPointFalcoEvent", "AdsManagerViewComponentFalcoEvent", "InstagramODS", "PromotedPostsActionFalcoEvent", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = function() {
        if (r("gkx")("25340"))
            for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n]
    };

    function s(e) {
        switch (e) {
            case "profile_ad_tools":
                return "profile_ad_tools";
            case "boost_success_dialog":
                return "boost_success_dialog";
            case "boost_exit_button":
                return "boost_exit_button";
            case "aymt_ig_boost_existing_advertisers_upsell":
                return "aymt_ig_boost_existing_advertisers_upsell";
            case "billing_unsettlement_email":
                return "billing_unsettlement_email";
            case "billing_iap":
                return "billing_iap";
            case "main_navigation":
                return "main_navigation";
            case "account_insights":
                return "account_insights";
            case "media_grid_insights":
                return "media_grid_insights";
            default:
                return r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.boost_ad_tools.null_entry_point.context." + e), e
        }
    }
    var u = (function() {
        function t(e, t) {
            this.$1 = {
                entry_point: e,
                waterfall_id: t
            }
        }
        var n = t.prototype;
        return n.logActionError = function(n, o, a, i, l) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                error_identifier: o,
                error_message: a,
                m_pk: i,
                step: String(l)
            });
            e("logActionError", t), r("AdsManagerActionErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logActionSuccess = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                m_pk: a,
                step: String(o)
            });
            e("logActionSuccess", t), r("AdsManagerActionFalcoEvent").log(function() {
                return t
            })
        }, n.logEnterError = function(n, o, a, i) {
            var t = babelHelpers.extends({}, this.$1, {
                error_identifier: n,
                error_message: o,
                m_pk: i,
                step: String(a)
            });
            e("logEnterError", t), r("AdsManagerEnterErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logEnterSuccess = function(n, o) {
            var t = babelHelpers.extends({}, this.$1, {
                m_pk: o,
                step: String(n)
            });
            e("logEnterSuccess", t), r("AdsManagerEnterFalcoEvent").log(function() {
                return t
            })
        }, n.logFetchDataSuccess = function(n, o, a, i) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                component: a,
                configurations: i,
                step: String(o)
            });
            e("logFetchDataSuccess", t), r("AdsManagerFetchDataFalcoEvent").log(function() {
                return t
            })
        }, n.logFetchDataError = function(n, o, a, i, l) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                component: l,
                error_identifier: o,
                error_message: a,
                step: i
            });
            e("logFetchDataError", t), r("AdsManagerFetchDataErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logTapComponent = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                component: n,
                configurations: a,
                step: String(o)
            });
            e("logTapComponent", t), r("AdsManagerTapComponentFalcoEvent").log(function() {
                return t
            })
        }, n.logTapEntryPoint = function(n, o) {
            var t = babelHelpers.extends({}, this.$1, {
                m_pk: n,
                step: String(o)
            });
            e("logTapEntryPoint", t), r("AdsManagerTapEntryPointFalcoEvent").log(function() {
                return t
            })
        }, n.logFinish = function(n, o) {
            var t = babelHelpers.extends({}, this.$1, {
                m_pk: o,
                step: String(n)
            });
            e("logFinish", t), r("AdsManagerFinishStepFalcoEvent").log(function() {
                return t
            })
        }, n.logViewComponent = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                component: n,
                selected_values: a,
                step: String(o)
            });
            e("logViewComponent", t), r("AdsManagerViewComponentFalcoEvent").log(function() {
                return t
            })
        }, n.logHBTBundleExperimentExposure = function(n, o, a, i) {
            var t = {
                    experiment_exposure_info: {
                        experiment_group: a,
                        feature_name: i,
                        qe_universe_or_gk: o
                    }
                },
                l = babelHelpers.extends({}, this.$1, {
                    action: "experiment_exposure",
                    configurations: t,
                    step: n
                });
            e("logHBTBundleExperimentExposureSuccess", l), r("PromotedPostsActionFalcoEvent").log(function() {
                return l
            })
        }, t
    })();
    l.getPolarisAdToolsEntryPointType = s, l.PolarisAdToolsLogger = u
}), 98)