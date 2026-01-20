__d("PolarisAdToolsUtils", ["fbt", "CometRelay", "IGDSMiddleDot.react", "IGDSTextVariants.react", "PolarisAdToolsEventLoggingUtils", "PolarisAdToolsGating.entrypoint", "PolarisAdToolsNavigationUtils", "PolarisAdToolsUtilsFetchAsyncJobStatusQuery.graphql", "PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery.graphql", "PolarisBoostBudgetAndDurationUtils", "PolarisBoostGatingUtils", "PolarisBoostedStatusEnum", "PolarisConfig", "PolarisInsightsUtils", "RelayFBConnectionHandler", "gkx", "polarisFormatDate", "qex", "react", "react-compiler-runtime", "usePolarisMediaInsightsIsEligibleForMultipleAdInsights"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d = c || (c = o("react")),
        m = e !== void 0 ? e : e = n("PolarisAdToolsUtilsFetchAsyncJobStatusQuery.graphql"),
        p = u !== void 0 ? u : u = n("PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery.graphql"),
        _ = [7, 14, 30, 60, 90],
        f = -1,
        g = 4,
        h = 147,
        y = "PRODUCT_VIEWS_COUNT",
        C = "https://business.facebook.com/business/help/204798856225114?id=649869995454285",
        b = "https://www.facebook.com/business/help/2741254916111768?id=725943027795860",
        v = "https://business.facebook.com/business/help/1037425549606837?id=629338044106215";

    function S(e) {
        return s._( /*BTDS*/ "{Date ad is scheduled for} at {Time ad is scheduled for}", [s._param("Date ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getDateString(e)), s._param("Time ad is scheduled for", o("PolarisBoostBudgetAndDurationUtils").getTimeString(e))])
    }

    function R(e, t, n, r, a) {
        if (o("PolarisBoostGatingUtils").isEligibleForAdToolsProhibitionMutation()) var i = o("CometRelay").fetchQuery(e, m, {
            async_job_instance_id: t,
            boost_id: a
        }).subscribe({
            next: function(o) {
                var t, l, s = (t = o.xfb_edit_boosted_component_async_job_status_v2) == null ? void 0 : t.status,
                    u = (l = o.xfb_edit_boosted_component_async_job_status_v2) == null ? void 0 : l.boost_ad;
                s === "DONE" ? (a != null && u === null && e.commitUpdate(function(e) {
                    L(e, a)
                }), n(), i.unsubscribe()) : s === "FAILED" && (r(), i.unsubscribe())
            }
        });
        else var l = o("CometRelay").fetchQuery(e, p, {
            async_job_instance_id: t
        }).subscribe({
            next: function(t) {
                var e = t.xfb_get_edit_boosted_component_async_job_status;
                e === "DONE" ? (n(), l.unsubscribe()) : e === "FAILED" && (r(), l.unsubscribe())
            }
        })
    }

    function L(e, t) {
        var n, r, a = (n = o("PolarisConfig").getViewerFbid()) != null ? n : "",
            i = e.get("XFBInstagramUserV2:" + a);
        if (i != null) {
            var l = "PolarisAdToolsAllBoostAdsQuery_connection_all_boost_ads",
                s = (r = o("RelayFBConnectionHandler").getAllConnectionsWithKey(e, i, l)) != null ? r : [],
                u = function() {
                    var e, n = d.getLinkedRecords("edges");
                    if (!n) return 0;
                    var r = n.find(function(e) {
                        var n = e == null ? void 0 : e.getLinkedRecord("node"),
                            r = n == null ? void 0 : n.getLinkedRecord("ad");
                        return (r == null ? void 0 : r.getValue("boosted_id")) === t
                    });
                    if (!r) return 0;
                    var o = (r == null || (e = r.getLinkedRecord("node")) == null || (e = e.getLinkedRecord("ad")) == null || (e = e.getLinkedRecords("split_test_partner_promotions")) == null || (e = e.map(function(e) {
                            return e == null ? void 0 : e.getValue("boosted_id")
                        })) == null ? void 0 : e.filter(Boolean)) || [],
                        a = n.filter(function(e) {
                            var n = e == null ? void 0 : e.getLinkedRecord("node"),
                                r = n == null ? void 0 : n.getLinkedRecord("ad"),
                                a = r == null ? void 0 : r.getValue("boosted_id");
                            return !(a === t || o.includes(a))
                        });
                    a.length !== n.length && d.setLinkedRecords(a, "edges")
                },
                c;
            for (var d of s) c = u()
        }
    }

    function E(e, t, n) {
        var r = e,
            o = t;
        return n.forEach(function(n) {
            var a = n.split_test_partner_promotions;
            if (a != null) {
                var i, l = n.ads_media_igid,
                    s = (i = a[0]) == null ? void 0 : i.ads_media_igid;
                !e.has(l) && !t.has(l) && (r.add(l), o.add(s))
            }
        }), [r, o]
    }

    function k(e) {
        var t = e.currentItems,
            n = e.otherItems,
            a = e.promotions,
            i = e.setHasMoreItems,
            l = e.setIsLoading,
            s = e.setPastCursor,
            u = e.splitTestBs,
            c = e.timeframe,
            d = new Set(t.map(function(e) {
                return e.boosted_id
            })),
            m = a.filter(function(e) {
                return !d.has(e.boosted_id) && !u.has(e.ads_media_igid)
            });
        if (n != null) {
            var p = new Set(n.map(function(e) {
                return e.boosted_id
            }));
            m = m.filter(function(e) {
                return !p.has(e.boosted_id)
            })
        }
        var _ = [r("PolarisBoostedStatusEnum").CREATING, r("PolarisBoostedStatusEnum").PENDING, r("PolarisBoostedStatusEnum").SCHEDULED];
        return c !== null && c !== -1 && (m = m.filter(function(e) {
            if (_.includes(e.boosting_status)) return !0;
            var t = o("PolarisInsightsUtils").isPromotionWithinSelectedTimeframe(e.start_time, void 0, void 0);
            return t || (i && i(!1), s && s(""), l && l(!1)), t
        })), [].concat(t, m)
    }

    function I(e) {
        return r("usePolarisMediaInsightsIsEligibleForMultipleAdInsights") ? 4 : e
    }

    function T(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.isCompletedAd,
            a = e.promotion,
            i = n === void 0 ? !1 : n,
            l = a.boosting_status,
            s = a.start_time,
            u = a.stop_time,
            c = null;
        if (l === "SCHEDULED" && s != null) {
            var m;
            t[0] !== s ? (m = S(s), t[0] = s, t[1] = m) : m = t[1], c = m
        } else if (i && u != null) {
            var p;
            t[2] !== u ? (p = r("polarisFormatDate")(u, "M j, Y"), t[2] = u, t[3] = p) : p = t[3], c = p
        }
        if (c != null) {
            var _;
            t[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = d.jsx(r("IGDSMiddleDot.react"), {
                color: "secondaryText"
            }), t[4] = _) : _ = t[4];
            var f;
            return t[5] !== c ? (f = d.jsxs(d.Fragment, {
                children: [_, d.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                    color: "secondaryText",
                    textAlign: "center",
                    zeroMargin: !0,
                    children: c
                })]
            }), t[5] = c, t[6] = f) : f = t[6], f
        }
        return null
    }
    var D = function() {
        return r("gkx")("16633")
    };

    function x() {
        return r("qex")._("988") === !0
    }

    function $() {
        return r("qex")._("3687") === !0
    }

    function P() {
        return r("qex")._("3198") === !0 && !o("PolarisAdToolsGating.entrypoint").enableAdTools11n()
    }
    l.logAdsManagerEntrypointImpressionEvent = o("PolarisAdToolsEventLoggingUtils").logAdsManagerEntrypointImpressionEvent, l.logAdsManagerEntrypointTapEvent = o("PolarisAdToolsEventLoggingUtils").logAdsManagerEntrypointTapEvent, l.logPaymentSettingsClick = o("PolarisAdToolsEventLoggingUtils").logPaymentSettingsClick, l.handleAdToolsPageFullReload = o("PolarisAdToolsNavigationUtils").handleAdToolsPageFullReload, l.navigateToAdTools = o("PolarisAdToolsNavigationUtils").navigateToAdTools, l.AD_TOOLS_VALID_TIMEFRAMES = _, l.HIDE_AD_TOOLS_AD_METRIC_VALUE_NUM = f, l.AD_TOOLS_DEFAULT_PAGE_SIZE = g, l.AD_TOOLS_IMAGE_SIZE_SIMPLIFY_CTAS = h, l.PRODUCT_VIEWS_COUNT_METRIC_NAME = y, l.LEARN_MORE_URL = C, l.TAGGED_PRODUCT_REJECTED_URL = b, l.META_BUSINESS_HELP_CENTER_SCHEDULED_ADS_URL = v, l.waitForAsyncJobCompletion = R, l.getABTestingSetsFromPromotions = E, l.getCurrentItemsFromPromotions = k, l.getDefaultPaginationCountForMultiInsights = I, l.PolarisAdToolsItemDateTimeText = T, l.isIGFATeam = D, l.isEligibleForAdToolsCreateHeader = x, l.isEligibleForAEMH22025ProductQualityWeekQE = $, l.isEligibleForAdToolsSimplifiedCTAsV2 = P
}), 226)