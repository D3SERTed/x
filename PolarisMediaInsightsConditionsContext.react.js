__d("PolarisMediaInsightsConditionsContext.react", ["err", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = s.createContext({
            boostDestination: null,
            boostedID: null,
            boostedMetadata: null,
            boostingStatus: null,
            hasAdMedia: !1,
            hideAccountsEngaged: !1,
            includeReelsReplays: !1,
            isAdvertiserViewingInsights: !1,
            isAdViewsEnabled: !1,
            isCombinedAdGoal: !1,
            isContinuousAd: !1,
            isCreatorViewingInsights: !1,
            isFeedFeedbackAggregated: !1,
            isPreConversionMedia: !1,
            isViewsEnabled: !1,
            mediaID: "",
            mediaProductType: 0,
            newPVComputationEnabled: !1,
            reelIsFeedbackAggregated: !1,
            reelIsSharedToFB: !1,
            shouldHideOldMediaInsights: !1,
            shouldSuppressMessagingMetrics: !0,
            showReelsLifetimePlayMitigation: !1,
            storyIsSharedToFB: !1
        });

    function p(e) {
        var t = o("react-compiler-runtime").c(28),
            n = e.boostDestination,
            r = e.boostedID,
            a = e.boostedMetadata,
            i = e.boostingStatus,
            l = e.children,
            u = e.hasAdMedia,
            c = e.hideAccountsEngaged,
            d = e.includeReelsReplays,
            p = e.isAdvertiserViewingInsights,
            _ = e.isAdViewsEnabled,
            f = e.isCombinedAdGoal,
            g = e.isContinuousAd,
            h = e.isCreatorViewingInsights,
            y = e.isFeedFeedbackAggregated,
            C = e.isPreConversionMedia,
            b = e.isViewsEnabled,
            v = e.mediaID,
            S = e.mediaProductType,
            R = e.newPVComputationEnabled,
            L = e.reelIsFeedbackAggregated,
            E = e.reelIsSharedToFB,
            k = e.shouldHideOldMediaInsights,
            I = e.shouldSuppressMessagingMetrics,
            T = e.showReelsLifetimePlayMitigation,
            D = e.storyIsSharedToFB,
            x;
        t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i || t[4] !== u || t[5] !== c || t[6] !== d || t[7] !== _ || t[8] !== p || t[9] !== f || t[10] !== g || t[11] !== h || t[12] !== y || t[13] !== C || t[14] !== b || t[15] !== v || t[16] !== S || t[17] !== R || t[18] !== L || t[19] !== E || t[20] !== k || t[21] !== I || t[22] !== T || t[23] !== D ? (x = {
            boostDestination: n,
            boostedID: r,
            boostedMetadata: a,
            boostingStatus: i,
            hasAdMedia: u,
            hideAccountsEngaged: c,
            includeReelsReplays: d,
            isAdvertiserViewingInsights: p,
            isAdViewsEnabled: _,
            isCombinedAdGoal: f,
            isContinuousAd: g,
            isCreatorViewingInsights: h,
            isFeedFeedbackAggregated: y,
            isPreConversionMedia: C,
            isViewsEnabled: b,
            mediaID: v,
            mediaProductType: S,
            newPVComputationEnabled: R,
            reelIsFeedbackAggregated: L,
            reelIsSharedToFB: E,
            shouldHideOldMediaInsights: k,
            shouldSuppressMessagingMetrics: I,
            showReelsLifetimePlayMitigation: T,
            storyIsSharedToFB: D
        }, t[0] = n, t[1] = r, t[2] = a, t[3] = i, t[4] = u, t[5] = c, t[6] = d, t[7] = _, t[8] = p, t[9] = f, t[10] = g, t[11] = h, t[12] = y, t[13] = C, t[14] = b, t[15] = v, t[16] = S, t[17] = R, t[18] = L, t[19] = E, t[20] = k, t[21] = I, t[22] = T, t[23] = D, t[24] = x) : x = t[24];
        var $ = x,
            P;
        return t[25] !== l || t[26] !== $ ? (P = s.jsx(m.Provider, {
            value: $,
            children: l
        }), t[25] = l, t[26] = $, t[27] = P) : P = t[27], P
    }

    function _() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsAdViewsEnabled: must use context in a media insights conditions context provider");
        return e.isAdViewsEnabled
    }

    function f() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsCreatorViewingInsights: must use context in a media insights conditions context provider");
        return e.isCreatorViewingInsights
    }

    function g() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsAdvertiserInsights: must use context in a media insights conditions context provider");
        return e.isAdvertiserViewingInsights
    }

    function h() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsCreatorViewingInsights: must use context in a media insights conditions context provider");
        return e.shouldSuppressMessagingMetrics
    }

    function y() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionShouldHideOldMediaInsights: must use context in a media insights conditions context provider");
        return e.shouldHideOldMediaInsights
    }

    function C() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsCreatorViewingInsights: must use context in a media insights conditions context provider");
        return e.isPreConversionMedia
    }

    function b() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsViewsEnabled: must use context in a media insights conditions context provider");
        return e.isViewsEnabled
    }

    function v() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionBoostDestination: must use context in a media insights conditions context provider");
        return e.boostDestination
    }

    function S() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionMediaID: must use context in a media insights conditions context provider");
        return e.mediaID
    }

    function R() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionMediaProductType: must use context in a media insights conditions context provider");
        return e.mediaProductType
    }

    function L() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionBoostedID: must use context in a media insights conditions context provider");
        return e.boostedID
    }

    function E() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisNewPVAdComputationEnabled: must use context in a media insights conditions context provider");
        return e.newPVComputationEnabled
    }

    function k() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionBoostedMetadata: must use context in a media insights conditions context provider");
        return e.boostedMetadata
    }

    function I() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIncludeReelsReplays: must use context in a media insights conditions context provider");
        return e.includeReelsReplays
    }

    function T() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionReelIsSharedToFB: must use context in a media insights conditions context provider");
        return e.reelIsSharedToFB
    }

    function D() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionStoryIsSharedToFB: must use context in a media insights conditions context provider");
        return e.storyIsSharedToFB
    }

    function x() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsFeedFeedbackAggregated: must use context in a media insights conditions context provider");
        return e.isFeedFeedbackAggregated
    }

    function $() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionReelIsFeedbackAggregated: must use context in a media insights conditions context provider");
        return e.reelIsFeedbackAggregated
    }

    function P() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionHasAdMedia: must use context in a media insights conditions context provider");
        return e.hasAdMedia
    }

    function N() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionShowReelsLifetimePlayMitigation: must use context in a media insights conditions context provider");
        return e.showReelsLifetimePlayMitigation
    }

    function M() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsCombinedAdGoal: must use context in a media insights conditions context provider");
        return e.isCombinedAdGoal
    }

    function w() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionIsContinuousAd: must use context in a media insights conditions context provider");
        return e.isContinuousAd
    }

    function A() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionBoostingStatus: must use context in a media insights conditions context provider");
        return e.boostingStatus
    }

    function F() {
        var e = c(m);
        if (e == null) throw r("err")("usePolarisMediaInsightsConditionHideAccountsEngaged: must use context in a media insights conditions context provider");
        return e.hideAccountsEngaged
    }

    function O() {
        return null
    }
    l.PolarisMediaInsightsConditionsContextProvider = p, l.usePolarisMediaInsightsConditionBoostingStatus = A, l.usePolarisMediaInsightsConditionIsAdViewsEnabled = _, l.usePolarisMediaInsightsConditionIsCreatorViewingInsights = f, l.usePolarisMediaInsightsConditionIsAdvertiserViewingInsights = g, l.usePolarisMediaInsightsConditionShouldSuppressMessagingMetrics = h, l.usePolarisMediaInsightsConditionIsPreConversionMedia = C, l.usePolarisMediaInsightsConditionIsViewsEnabled = b, l.usePolarisMediaInsightsConditionBoostDestination = v, l.usePolarisMediaInsightsConditionBoostedID = L, l.usePolarisMediaInsightsConditionBoostedMetadata = k, l.usePolarisMediaInsightsConditionMediaID = S, l.usePolarisMediaInsightsConditionMediaProductType = R, l.usePolarisMediaInsightsConditionIncludeReelsReplays = I, l.usePolarisMediaInsightsConditionReelIsSharedToFB = T, l.usePolarisMediaInsightsConditionReelIsFeedbackAggregated = $, l.usePolarisMediaInsightsConditionHasAdMedia = P, l.usePolarisMediaInsightsConditionShowReelsLifetimePlayMitigation = N, l.usePolarisMediaInsightsConditionIsCombinedAdGoal = M, l.usePolarisMediaInsightsConditionIsContinuousAd = w, l.usePolarisMediaInsightsComponentAdHistoryDropdown = O, l.usePolarisNewPVAdComputationEnabled = E, l.usePolarisMediaInsightsConditionShouldHideOldMediaInsights = y, l.usePolarisMediaInsightsConditionHideAccountsEngaged = F, l.usePolarisMediaInsightsConditionStoryIsSharedToFB = D, l.usePolarisMediaInsightsConditionIsFeedFeedbackAggregated = x
}), 98)