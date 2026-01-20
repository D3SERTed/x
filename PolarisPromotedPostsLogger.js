__d("PolarisPromotedPostsLogger", ["$InternalEnum", "IgBoostPlatformApiCallFalcoEvent", "InstagramODS", "IpiCacheEventFalcoEvent", "PolarisUA", "PromotedPostsActionErrorFalcoEvent", "PromotedPostsActionFalcoEvent", "PromotedPostsCancelFalcoEvent", "PromotedPostsEnterErrorFalcoEvent", "PromotedPostsEnterFalcoEvent", "PromotedPostsFetchDataErrorFalcoEvent", "PromotedPostsFetchDataFalcoEvent", "PromotedPostsFinishStepErrorFalcoEvent", "PromotedPostsFinishStepFalcoEvent", "PromotedPostsStartStepErrorFalcoEvent", "PromotedPostsStartStepFalcoEvent", "PromotedPostsSubmitErrorFalcoEvent", "PromotedPostsSubmitFalcoEvent", "PromotedPostsTapComponentFalcoEvent", "PromotedPostsTapEntryPointFalcoEvent", "PromotedPostsViewComponentFalcoEvent", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = function() {
            if (r("gkx")("25340"))
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n]
        },
        s = n("$InternalEnum").Mirrored(["ERROR", "FAILURE", "SUCCESS"]),
        u = o("PolarisUA").isMobile() ? 203 : 202;

    function c(e) {
        switch (e) {
            case "postPage":
            case "profilePage":
            case "profilePageModal":
            case "selfProfilePageModal":
                return "profile";
            case "feed":
            case "feedPage":
            case "feedPageModal":
            case "pastPostsFeedPage":
            case "favoritesFeedPage":
            case "followingFeedPage":
                return "feed_timeline";
            case "StoriesPage":
                return "reel_profile";
            case "afterparty_toast_post":
                return "afterparty_toast_post";
            case "mediaInsights":
                return "post_promotion_cta";
            case "DirectThreadPageModal":
            case "directThreadPageModal":
                return "direct_thread";
            case "locationPageModal":
                return "explore_location";
            case "ClipsAudioPageModal":
            case "clipsAudioPageModal":
                return "explore_audio";
            case "AdTools":
                return "ads_manager";
            case "ads_manager_ab_testing":
                return "ads_manager_ab_testing";
            case "ads_manager_ab_testing_hidden":
                return "ads_manager_ab_testing_hidden";
            case "ads_manager_edit_promote":
                return "ads_manager_edit_promote";
            case "ads_manager_suggested_post":
                return "ads_manager_suggested_post";
            case "ads_manager_media_picker":
                return "ads_manager_media_picker";
            case "ads_manager_empty_state":
                return "ads_manager_empty_state";
            case "ads_manager_ad_creation":
                return "ads_manager_ad_creation";
            case "aymt_ig_aem_churned_advertisers_upsell_v2":
                return "aymt_ig_aem_churned_advertisers_upsell_v2";
            case "aymt_ig_aem_existing_advertisers_upsell_v2":
                return "aymt_ig_aem_existing_advertisers_upsell_v2";
            case "aymt_ig_stored_balance_upsell_tip":
                return "aymt_ig_stored_balance_upsell_tip";
            case "aymt_instagram_churned_advertiser_boost_post_notification_tip":
                return "aymt_instagram_churned_advertiser_boost_post_notification_tip";
            case "boost_on_web_churned_advertisers_megaphone_campaign":
                return "boost_on_web_churned_advertisers_megaphone_campaign";
            case "ig_boost_purchase_objective_a0_upsell":
                return "ig_boost_purchase_objective_a0_upsell";
            case "boost_on_web_iap_pay_without_fees_on_web":
                return "boost_on_web_iap_pay_without_fees_on_web";
            case "boost_on_web_iap_warning_campaign":
                return "boost_on_web_iap_warning_campaign";
            case "boost_on_web_iap_launch_campaign_email":
                return "boost_on_web_iap_launch_campaign_email";
            case "boost_on_web_iap_launch_campaign_megaphone":
                return "boost_on_web_iap_launch_campaign_megaphone";
            case "boost_on_web_iap_row_launch_campaign_megaphone":
                return "boost_on_web_iap_row_launch_campaign_megaphone";
            case "boost_on_web_iap_launch_holdout_campaign":
                return "boost_on_web_iap_launch_holdout_campaign";
            case "boost_on_web_iap_winback_campaign":
                return "boost_on_web_iap_winback_campaign";
            case "boost_on_web_iap_coupon_campaign":
                return "boost_on_web_iap_coupon_campaign";
            case "boost_on_web_iap_upsell_funds_added_success_email":
                return "boost_on_web_iap_upsell_funds_added_success_email";
            case "boost_on_web_iap_row_warning_campaign_v1":
                return "boost_on_web_iap_row_warning_campaign_v1";
            case "boost_on_web_iap_row_launch_email":
                return "boost_on_web_iap_row_launch_email";
            case "boost_on_web_iap_row_proactive_holdout_email":
                return "boost_on_web_iap_row_proactive_holdout_email";
            case "boost_on_web_iap_row_reactive_holdout_email":
                return "boost_on_web_iap_row_reactive_holdout_email";
            case "boost_on_web_iap_retroactive_launch_email":
                return "boost_on_web_iap_retroactive_launch_email";
            case "boost_on_web_iap_ios_aymt_megaphone":
                return "boost_on_web_iap_ios_aymt_megaphone";
            case "ig_boost_on_web_ctd_mamba_upsell":
                return "ig_boost_on_web_ctd_mamba_upsell";
            case "ig_boost_on_web_ctwa_upsell":
                return "ig_boost_on_web_ctwa_upsell";
            case "instagram_business":
                return "instagram_business";
            case "deeplink_ad_creation":
                return "deeplink_ad_creation";
            case "boost_success_dialog":
                return "boost_success_dialog";
            case "boost_exit_button":
                return "boost_exit_button";
            case "main_navigation_ab_testing":
                return "main_navigation_ab_testing";
            case "main_navigation_ad_creation":
                return "main_navigation_ad_creation";
            case "main_navigation_media_picker":
                return "main_navigation_media_picker";
            case "salesforce_marketing_email":
                return "salesforce_marketing_email";
            case "ads_manager_partner_media_picker":
                return "ads_manager_partner_media_picker";
            case "main_navigation_partner_media_picker":
                return "main_navigation_partner_media_picker";
            default:
                return r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.boost.null_entry_point.context." + e), e
        }
    }
    var d = (function() {
        function t(e) {
            var t;
            this.$2 = {
                promote_flow_type: (t = e.promote_flow_type) != null ? t : "original_promote"
            }, this.$1 = {
                entry_point: e.entry_point,
                m_pk: e.m_pk,
                waterfall_id: e.waterfall_id
            }
        }
        var n = t.prototype;
        return n.getEntryPoint = function() {
            return this.$1.entry_point
        }, n.getFlowID = function() {
            return this.$1.waterfall_id
        }, n.setPromoteFlowType = function(t) {
            this.$2.promote_flow_type = t
        }, n.getPromoteFlowType = function() {
            return this.$2.promote_flow_type
        }, n.logActionError = function(n, o, a, i, l) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                configurations: babelHelpers.extends({}, this.$2, l),
                error_identifier: o,
                error_message: a,
                step: i
            });
            e("logActionError", t), r("PromotedPostsActionErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logActionSuccess = function(n, o, a, i) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                bfa_platform: i,
                configurations: babelHelpers.extends({}, this.$2, a),
                step: o
            });
            e("logActionSuccess", t), r("PromotedPostsActionFalcoEvent").log(function() {
                return t
            })
        }, n.logBoostPlatformApiCall = function(n, o, a) {
            var t = {
                api_path: n,
                flow_id: this.$1.waterfall_id,
                latency_ms: o.toString(10),
                result_type: a
            };
            e("logBoostPlatformApiCall", t), r("IgBoostPlatformApiCallFalcoEvent").log(function() {
                return t
            })
        }, n.logCancel = function(n) {
            var t = babelHelpers.extends({}, this.$1, {
                configurations: this.$2,
                step: n
            });
            e("logCancel", t), r("PromotedPostsCancelFalcoEvent").log(function() {
                return t
            })
        }, n.logEnterError = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                configurations: this.$2,
                error_identifier: n,
                error_message: o,
                step: a
            });
            e("logEnterError", t), r("PromotedPostsEnterErrorFalcoEvent").logCritical(function() {
                return t
            })
        }, n.logEnterSuccess = function(n, o) {
            var t = babelHelpers.extends({}, this.$1, {
                configurations: babelHelpers.extends({}, this.$2, o),
                creation_platform_id: u,
                step: n
            });
            e("logEnterSuccess", t), r("PromotedPostsEnterFalcoEvent").logCritical(function() {
                return t
            })
        }, n.logFetchDataError = function(n, o, a, i, l) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                configurations: babelHelpers.extends({}, this.$2, l),
                error_identifier: o,
                error_message: a,
                step: i
            });
            e("logFetchDataError", t), r("PromotedPostsFetchDataErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logFetchDataSuccess = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                action: n,
                configurations: babelHelpers.extends({}, this.$2, a),
                step: o
            });
            e("logFetchDataSuccess", t), r("PromotedPostsFetchDataFalcoEvent").log(function() {
                return t
            })
        }, n.logFinishStepError = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                configurations: babelHelpers.extends({}, this.$2, a),
                error_message: n,
                step: o
            });
            e("logFinishStepError", t), r("PromotedPostsFinishStepErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logFinishStepSuccess = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                configurations: babelHelpers.extends({}, this.$2, o),
                selected_values: a,
                step: n
            });
            e("logFinishStepSuccess", t), r("PromotedPostsFinishStepFalcoEvent").log(function() {
                return t
            })
        }, n.logFinishStepSuccessWithAgeGender = function(t, n, r, o) {
            var e = {};
            n !== void 0 && r !== void 0 && (e = babelHelpers.extends({}, e, {
                age: {
                    max_age: n,
                    min_age: r
                }
            })), t === "FEMALE" || t === "MALE" ? e = babelHelpers.extends({}, e, {
                gender: {
                    0: t
                }
            }) : t === "ALL" && (e = babelHelpers.extends({}, e, {
                gender: {
                    0: "FEMALE",
                    1: "MALE"
                }
            })), this.logFinishStepSuccess(o, void 0, e)
        }, n.logFinishStepSuccessWithDestination = function(t, n, r, o, a) {
            var e = {
                aymt_channel: a,
                destination: t,
                destination_recommendation_reason: n,
                recommended_destination: r
            };
            this.logFinishStepSuccess(o, void 0, e)
        }, n.logFinishStepSuccessWithInterests = function(t, n) {
            var e = {},
                r = n.reduce(function(e, t, n) {
                    var r;
                    return babelHelpers.extends({}, e, (r = {}, r[n.toString(10)] = t.id, r))
                }, e),
                o = {
                    interests: r
                };
            this.logFinishStepSuccess(t, void 0, o)
        }, n.logFinishStepSuccessWithLocations = function(t, n) {
            var e = {
                    city_keys: this.$3(n, "CITY"),
                    countries: this.$3(n, "COUNTRY"),
                    region_keys: this.$3(n, "REGION"),
                    zip_keys: this.$3(n, "ZIP")
                },
                r = {
                    locations: e
                };
            this.logFinishStepSuccess(t, void 0, r)
        }, n.logFinishStepSuccessWithMediaPicker = function(t, n, r, o, a, i, l) {
            var e = {
                dark_post_media_contains_caption: n,
                dark_post_media_contains_edit: r,
                dark_post_media_contains_hashtag: o,
                dark_post_media_contains_location: a,
                media_grid_type: i,
                media_index: String(l)
            };
            this.logFinishStepSuccess(t, e, void 0)
        }, n.logFinishStepSuccessWithMessagingApp = function(t, n) {
            var e = {
                messaging_app: n
            };
            this.logFinishStepSuccess(t, void 0, e)
        }, n.logBillingWizardOnOpen = function(t, n) {
            var e = {
                wizard_name: t
            };
            n === "required_billing_wizard" && (e = babelHelpers.extends({}, e, {
                required_wizard_name: t
            })), this.logStartStepSuccess(n, e)
        }, n.logBillingWizardOnClose = function(t, n, r) {
            var e = {
                wizard_name: t
            };
            n === "required_billing_wizard" && (e = babelHelpers.extends({}, e, {
                required_wizard_name: t
            })), r === "complete" ? this.logFinishStepSuccess(n, e) : this.logFinishStepError("User didn't complete billing wizard", n, e)
        }, n.logStartStepError = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                configurations: babelHelpers.extends({}, this.$2, a),
                error_message: n,
                step: o
            });
            e("logStartStepError", t), r("PromotedPostsStartStepErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logStartStepSuccess = function(n, o) {
            var t = babelHelpers.extends({}, this.$1, {
                configurations: babelHelpers.extends({}, this.$2, o),
                step: n
            });
            e("logStartStepSuccess", t), r("PromotedPostsStartStepFalcoEvent").log(function() {
                return t
            })
        }, n.logStartStepSuccessWithPrefillAudience = function(t, n) {
            var e = {
                prefill_audience: String(t)
            };
            this.logStartStepSuccess(n, e)
        }, n.logStartStepSuccessWithPrefillBudgetDuration = function(t, n, r) {
            var e = {
                default_daily_budget_with_offset: String(t),
                default_duration_in_days: String(n)
            };
            this.logStartStepSuccess(r, e)
        }, n.logStartStepSuccessWithPrefillDestination = function(t, n, r, o, a, i, l) {
            var e = {
                aymt_channel: t,
                destination_recommendation_reason: r,
                prefill_destination: n,
                prefill_website: i,
                prefill_website_cta: l,
                recommended_destination: o
            };
            this.logStartStepSuccess(a, e)
        }, n.logTapComponent = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                component: n,
                configurations: babelHelpers.extends({}, this.$2, a),
                step: o
            });
            e("logTapComponent", t), r("PromotedPostsTapComponentFalcoEvent").log(function() {
                return t
            })
        }, n.logTapComponentWithBudgetPackageOption = function(t, n, r, o, a, i) {
            n === void 0 && (n = 0), r === void 0 && (r = 0);
            var e = {
                budget_package_option: t,
                budget_package_option_selected_index: String(n),
                budget_package_option_selected_value: String(r),
                run_continuously: a
            };
            this.logTapComponent(o, i, e)
        }, n.logTapComponentWebsite = function(n, r, o, a) {
            var t = {
                    website: o,
                    website_cta: a
                },
                i = babelHelpers.extends({
                    config: t
                }, this.$1);
            e("logTapComponentWebsite", i), this.logTapComponent(n, r, t)
        }, n.logTapComponentRegulatedCategory = function(t, n, r) {
            var e = {
                regulated_category_type: n
            };
            this.logTapComponent(t, r, e)
        }, n.logTapComponentMessagingAppRadioButton = function(t, n, r) {
            var e = {
                messaging_app: n
            };
            this.logTapComponent(t, r, e)
        }, n.logSubmitError = function(n, o, a, i, l) {
            var t = babelHelpers.extends({}, this.$1, {
                bfa_platform: i,
                configurations: babelHelpers.extends({}, this.$2, l),
                error_identifier: n,
                error_message: o,
                step: a
            });
            e("logSubmitError", t), r("PromotedPostsSubmitErrorFalcoEvent").log(function() {
                return t
            })
        }, n.logSubmitSuccess = function(n, o, a, i) {
            var t = i.bfaPlatform,
                l = i.configurations,
                s = i.productExtensionsEnabled,
                c = i.selectedBoostPackage,
                d = {
                    destination: n,
                    product_extensions_enabled: s,
                    reach_estimate: {
                        lower_bound: String(o.minReach),
                        upper_bound: String(o.maxReach)
                    }
                },
                m = c != null ? c : {},
                p = m.position;
            p != null && (d.selected_boost_packages = {
                position: String(p)
            });
            var _ = babelHelpers.extends({}, this.$1, {
                bfa_platform: t,
                configurations: babelHelpers.extends({}, this.$2, l),
                creation_platform_id: u,
                selected_values: d,
                step: a
            });
            e("logSubmitSuccess", _), r("PromotedPostsSubmitFalcoEvent").log(function() {
                return _
            })
        }, n.logTapEntryPoint = function() {
            var t = babelHelpers.extends({
                configurations: babelHelpers.extends({}, this.$2)
            }, this.$1);
            e("logTapEntryPoint", t), r("PromotedPostsTapEntryPointFalcoEvent").log(function() {
                return t
            })
        }, n.logViewComponent = function(n, o, a) {
            var t = babelHelpers.extends({}, this.$1, {
                component: n,
                configurations: babelHelpers.extends({}, this.$2, a),
                step: o
            });
            e("logViewComponent", t), r("PromotedPostsViewComponentFalcoEvent").log(function() {
                return t
            })
        }, n.logViewCouponFailureComponent = function(t, n, r) {
            var e = {
                coupon_enroll_failure_reason: r
            };
            this.logViewComponent(t, n, e)
        }, n.logIpiCacheEvent = function(n, o) {
            var t = {
                entry_point: this.$1.entry_point,
                error_identifier: o,
                event: n,
                flow: "professional_identity_cache_client",
                flow_id: this.$1.waterfall_id
            };
            e("logIpiCacheEvent", t), r("IpiCacheEventFalcoEvent").log(function() {
                return t
            })
        }, n.logViewDestinationComponent = function(t, n, r, o) {
            var e = {
                destination_recommendation_reason: r,
                recommended_destination: o
            };
            this.logViewComponent(t, n, e)
        }, n.logViewExistingPaymentComponent = function(t, n, r) {
            var e = {
                payment_method_type: r.toString()
            };
            this.logViewComponent(t, n, e)
        }, n.logViewTaxComponent = function(t, n, r, o, a) {
            var e = {
                tax_budget: r,
                tax_estimate: o,
                tax_total_spend: a
            };
            this.logViewComponent(t, n, e)
        }, n.$3 = function(t, n) {
            var e = {};
            return t.filter(function(e) {
                return e.location_type === n
            }).reduce(function(e, t, n) {
                var r;
                return babelHelpers.extends({}, e, (r = {}, r[n.toString(10)] = t.key, r))
            }, e)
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
                    configurations: babelHelpers.extends({}, this.$2, t),
                    step: n
                });
            e("logHBTBundleExperimentExposureSuccess", l), r("PromotedPostsActionFalcoEvent").log(function() {
                return l
            })
        }, t
    })();
    l.BoostAPIResultType = s, l.getPolarisBoostEntryPointType = c, l.PolarisPromotedPostsLogger = d
}), 98)