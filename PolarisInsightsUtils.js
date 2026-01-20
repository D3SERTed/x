__d("PolarisInsightsUtils", ["PolarisBoostedStatusEnum", "PolarisLinkBuilder", "gkx", "polarisGetPostFromGraphMediaInterface", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e !== r("PolarisBoostedStatusEnum").NOT_BOOSTED && e !== r("PolarisBoostedStatusEnum").UNAVAILABLE
    }

    function s(t) {
        return t != null ? {
            bloksAppId: e(t) ? "com.instagram.insights.media_refresh.clips.ad_bottom_sheet.action" : "com.instagram.insights.media_refresh.clips.bottom_sheet.action",
            hasViewInsights: t !== "CREATING"
        } : {
            bloksAppId: "",
            hasViewInsights: !1
        }
    }

    function u(t) {
        return t != null ? {
            bloksAppId: e(t) ? "com.instagram.insights.media_refresh.videos.ad_bottom_sheet.action" : "com.instagram.insights.media_refresh.videos.bottom_sheet.action",
            hasViewInsights: t !== "CREATING"
        } : {
            bloksAppId: "com.instagram.insights.media.videos.bottom_sheet.action",
            hasViewInsights: !1
        }
    }

    function c(t) {
        return t != null ? {
            bloksAppId: e(t) ? "com.instagram.insights.media_refresh.posts.ad_bottom_sheet.action" : "com.instagram.insights.media_refresh.posts.bottom_sheet.action",
            hasViewInsights: t !== "CREATING"
        } : {
            bloksAppId: "com.instagram.insights.media.posts.bottom_sheet.action",
            hasViewInsights: !0
        }
    }

    function d(t) {
        return t != null ? {
            bloksAppId: e(t) ? "com.instagram.insights.media_refresh.stories.ad_bottom_sheet.action" : "com.instagram.insights.media_refresh.stories.bottom_sheet.action",
            hasViewInsights: t !== "CREATING"
        } : {
            bloksAppId: "com.instagram.insights.media.stories.bottom_sheet.action",
            hasViewInsights: !0
        }
    }

    function m(e, t, n, r, o) {
        return e == null || t == null || n == null ? {
            bloksAppId: "",
            hasViewInsights: !1
        } : e.id === t && o || r ? p(n.productType, n.boostedStatus) : {
            bloksAppId: "",
            hasViewInsights: !1
        }
    }

    function p(e, t, n) {
        return n === void 0 && (n = !1), t === "PENDING_PA_PERMISSION" || n && t === "PENDING" ? {
            bloksAppId: "",
            hasViewInsights: !1
        } : o("polarisGetPostFromGraphMediaInterface").isClipsProductType(e) ? s(t) : e === o("polarisGetPostFromGraphMediaInterface").PRODUCT_TYPE_IGTV ? u(t) : e === o("polarisGetPostFromGraphMediaInterface").PRODUCT_TYPE_STORY ? d(t) : c(t)
    }

    function _(e, t, n) {
        return e == null || t == null || n == null ? !0 : e > t && e < n
    }
    var f = function(t, n, a, i, l, s, u, c) {
        var e;
        a == null || a.logActionSuccess("view_insights", i, n);
        var d = (e = r("qex")._("1542")) != null ? e : !1;
        if (d) {
            var m = g();
            l == null || l.go(o("PolarisLinkBuilder").buildImmersiveMediaInsightsLink(String(n), String(t)), {
                passthroughProps: {
                    fallbackUrl: s == null ? void 0 : s.main.route.url,
                    shouldDefaultToAdTab: m
                },
                target: "self"
            })
        } else u && u(!c)
    };

    function g() {
        var e;
        return r("gkx")("15009") === !0 ? !0 : (e = r("qex")._("2070")) != null ? e : !1
    }
    l.showAdInsightsForMedia = e, l.getViewInsightsForClip = s, l.getViewInsightsForIGTV = u, l.getViewInsightsForPost = c, l.getViewInsightsForStory = d, l.getViewInsightsInfo = m, l.getViewInsightsInfoForMedia = p, l.isPromotionWithinSelectedTimeframe = _, l.onClickAdToolsViewInsights = f, l.isEligibleForDefaultToAdTabFromAdTools = g
}), 98)