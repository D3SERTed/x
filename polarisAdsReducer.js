__d("polarisAdsReducer", ["PolarisReportConstants", "immutable-4.0.0-rc.9", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        adActivity: {
            feed: {
                items: (e = o("immutable-4.0.0-rc.9")).List(),
                lastItemTimestamp: null,
                loaded: !1,
                moreAvailable: !1,
                nextMaxId: null
            },
            story: {
                items: e.List(),
                lastItemTimestamp: null,
                loaded: !1,
                moreAvailable: !1,
                nextMaxId: null
            }
        },
        areStoryAdsLoading: !1,
        feed: e.Map(),
        hiddenAdIds: e.Set(),
        overallStoryAdSessionData: {
            overallAvailableStoryAdIds: e.Set(),
            overallInjectedStoryAdIds: e.Set(),
            overallSeenStoryAdIds: e.Set()
        },
        removedAdIdsFromAdActivity: e.Set(),
        story: e.Map(),
        storyAdAPIRequestsCount: 0,
        storyAdAPITotalRequestsCount: 0,
        storyAdInjectionData: {
            adRequestIndex: 0,
            availableStoryAdIds: [],
            earliestRequestPosition: null,
            entryPointIndex: 0,
            injectedStoryAdIds: [],
            minStoryAdRequestThreshold: 0,
            prevAdInjectedIndex: 0,
            seenStoryAdIds: []
        }
    };

    function u(e, t) {
        return e.withMutations(function(e) {
            var n = Object.keys(t);
            n.forEach(function(n) {
                var r = e.has(n),
                    o = t[n];
                r && o.tracking_token == null || e.set(n, o)
            })
        })
    }

    function c(e, t) {
        return e.withMutations(function(e) {
            Object.keys(t).forEach(function(n) {
                e.set(n, t[n])
            })
        })
    }

    function d(e, t) {
        return e.withMutations(function(e) {
            t.forEach(function(t) {
                e.add(t)
            })
        })
    }

    function m(e) {
        var t = e.isAfterConfirmationScreen,
            n = e.reportedObjectType;
        return n === o("PolarisReportConstants").FRXObjectType.AD && t
    }

    function p(e, t) {
        var n;
        switch (e === void 0 && (e = s), t.type) {
            case "ADS_FEED_HISTORY_LOADED":
                return t.ads != null ? babelHelpers.extends({}, e, {
                    feed: u(e.feed, t.ads),
                    adActivity: babelHelpers.extends({}, e.adActivity, {
                        feed: {
                            items: e.adActivity.feed.items.concat(t.adActivityData.items),
                            lastItemTimestamp: t.adActivityData.last_item_timestamp,
                            loaded: !0,
                            moreAvailable: t.adActivityData.more_available,
                            nextMaxId: t.adActivityData.next_max_id
                        }
                    })
                }) : e;
            case "FEED_PAGE_LOADED_V2":
            case "AD_MEDIA_INFO_LOADED":
            case "FEED_NEXT_PAGE_LOADED_V2":
                return t.ads != null ? babelHelpers.extends({}, e, {
                    feed: u(e.feed, t.ads)
                }) : e;
            case "STORY_AD_ACTIVITY_LOADED":
                return t.ads != null ? babelHelpers.extends({}, e, {
                    adActivity: babelHelpers.extends({}, e.adActivity, {
                        story: {
                            items: e.adActivity.story.items.merge(o("immutable-4.0.0-rc.9").List(Object.keys(t.reels))),
                            lastItemTimestamp: t.adActivityData.last_item_timestamp,
                            loaded: !0,
                            moreAvailable: t.adActivityData.more_available,
                            nextMaxId: t.adActivityData.next_max_id
                        }
                    }),
                    story: c(e.story, t.ads)
                }) : e;
            case "STORY_SET_TRAY":
                return babelHelpers.extends({}, e, {
                    storyAdInjectionData: babelHelpers.extends({}, e.storyAdInjectionData, {
                        entryPointIndex: (n = t.entryPointIndex) != null ? n : e.storyAdInjectionData.entryPointIndex
                    })
                });
            case "UPDATE_STORY_ADS_INJECTION_DATA": {
                var a = [].concat(e.storyAdInjectionData.injectedStoryAdIds, t.availableStoryAdIdsUpdated);
                return babelHelpers.extends({}, e, {
                    overallStoryAdSessionData: {
                        overallAvailableStoryAdIds: d(e.overallStoryAdSessionData.overallAvailableStoryAdIds, a),
                        overallInjectedStoryAdIds: d(e.overallStoryAdSessionData.overallInjectedStoryAdIds, e.storyAdInjectionData.injectedStoryAdIds),
                        overallSeenStoryAdIds: d(e.overallStoryAdSessionData.overallSeenStoryAdIds, e.storyAdInjectionData.seenStoryAdIds)
                    },
                    story: e.story.withMutations(function(e) {
                        var n = t.seenStoryAdMediaIds;
                        e.deleteAll(n)
                    }),
                    storyAdAPIRequestsCount: 0,
                    storyAdInjectionData: {
                        adRequestIndex: 0,
                        availableStoryAdIds: a,
                        earliestRequestPosition: null,
                        entryPointIndex: 0,
                        injectedStoryAdIds: [],
                        minStoryAdRequestThreshold: 0,
                        prevAdInjectedIndex: 0,
                        seenStoryAdIds: []
                    }
                })
            }
            case "STORY_REELS_SET_CURRENT": {
                var i = babelHelpers.extends({}, e.storyAdInjectionData),
                    l = i.availableStoryAdIds,
                    p = i.injectedStoryAdIds,
                    _ = i.seenStoryAdIds;
                if (!p.includes(t.reelId) || _.includes(t.reelId)) return e;
                var f = [].concat(_, [t.reelId]);
                return babelHelpers.extends({}, e, {
                    overallStoryAdSessionData: {
                        overallAvailableStoryAdIds: d(e.overallStoryAdSessionData.overallAvailableStoryAdIds, l),
                        overallInjectedStoryAdIds: d(e.overallStoryAdSessionData.overallInjectedStoryAdIds, p),
                        overallSeenStoryAdIds: d(e.overallStoryAdSessionData.overallSeenStoryAdIds, f)
                    },
                    storyAdInjectionData: babelHelpers.extends({}, e.storyAdInjectionData, {
                        injectedStoryAdIds: [].concat(p).filter(function(e) {
                            return e !== t.reelId
                        }),
                        seenStoryAdIds: f
                    })
                })
            }
            case "HIDE_IN_FEED_AD":
                return r("vulture")("s5bMZobNJhgpTmxweqsw46YDKcA="), babelHelpers.extends({}, e, {
                    hiddenAdIds: e.hiddenAdIds.add(t.adId)
                });
            case "REMOVE_AD_FROM_AD_ACTIVITY":
                return r("vulture")("ejV3RgizVpMaVoN4d502VDS3ZXs="), babelHelpers.extends({}, e, {
                    removedAdIdsFromAdActivity: e.removedAdIdsFromAdActivity.add(t.adId)
                });
            case "FRX_WEB_REPORT_REPORTING_MODAL_CLOSED":
                return m(t) ? babelHelpers.extends({}, e, {
                    hiddenAdIds: e.hiddenAdIds.add(t.reportedObjectID.toString()),
                    story: e.story.withMutations(function(n) {
                        var r = e.story.filter(function(e) {
                            var n = e.ad_id;
                            return n === t.reportedObjectID
                        }).keys();
                        n.deleteAll(r)
                    })
                }) : e;
            default:
                return e
        }
    }
    l.INITIAL_STATE = s, l.shouldHideAd = m, l.adsReducer = p
}), 98)