__d("subscribeToPolarisRelayFeed", ["PolarisFeedActionBuildPastPostsAction", "PolarisFeedState", "PolarisFeedTimelineFragmentCachedQuery", "PolarisFeedTimelineRootV2Query.graphql", "PolarisUserActionLoadSULV2", "buildSubscriptionForQuery", "polarisFeedReducer", "processPolarisFeedItems"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(t) {
        if (t.ad) return {
            media_or_ad: t.ad
        };
        if (t.media) return {
            media_or_ad: t.media
        };
        if (t.explore_story) {
            var n;
            return {
                explore_story: babelHelpers.extends({}, t.explore_story, {
                    media_or_ad: (n = t.explore_story.media) != null ? n : t.explore_story.ad
                })
            }
        }
        if (t.end_of_feed_demarcator) {
            var r, o, a = (r = t.end_of_feed_demarcator.group_set) == null || (r = r.groups) == null ? void 0 : r.map(function(t) {
                var n, r;
                return babelHelpers.extends({}, t, {
                    feed_items: [].concat((n = (r = t.feed_items) == null ? void 0 : r.map(function(t) {
                        return e(t)
                    })) != null ? n : [])
                })
            });
            return {
                end_of_feed_demarcator: babelHelpers.extends({}, t.end_of_feed_demarcator, {
                    group_set: babelHelpers.extends({}, ((o = t.end_of_feed_demarcator) == null ? void 0 : o.group_set) || {}, {
                        groups: a
                    })
                })
            }
        }
        return t.stories_netego ? {
            stories_netego: t.stories_netego
        } : t.suggested_users ? {
            suggested_users: t.suggested_users
        } : t
    }

    function s(t, n, a) {
        if ((t == null ? void 0 : t.xdt_api__v1__feed__timeline__connection) != null) {
            var i = a().feed,
                l = i.currentFeed,
                s = o("polarisFeedReducer").getFeedContent(i, l),
                u = s.currentState,
                c = s.items,
                d = t.xdt_api__v1__feed__timeline__connection.edges.map(function(t) {
                    return e(t.node)
                }),
                m = u === o("PolarisFeedState").FEED_STATE_INIT,
                p = r("processPolarisFeedItems")({
                    items: d,
                    previousItems: c,
                    skipACPLogging: !0,
                    skipInvalidationLogging: !0
                }),
                _ = o("PolarisFeedActionBuildPastPostsAction").buildPastPostsAction(p);
            _ && n(_);
            var f = t == null ? void 0 : t.xdt_api__v1__feed__timeline__connection,
                g = f.page_info,
                h = g.end_cursor,
                y = g.has_next_page,
                C = f.pagination_source,
                b = {
                    ads: p.ads,
                    comments: p.comments,
                    feedItems: p.feedItems,
                    feedToUpdate: l,
                    groups: p.groups,
                    paginationInfo: {
                        cursor: h,
                        moreAvailable: y,
                        paginationSource: C
                    },
                    posts: p.posts,
                    users: p.users
                };
            m ? (d.length === 0 && n(o("PolarisUserActionLoadSULV2").loadSULV2({
                isDiscoverPage: !1,
                isPaginatedCall: !0
            })), n(babelHelpers.extends({}, b, {
                type: "FEED_PAGE_LOADED_V2"
            }))) : d.length !== 0 && n(babelHelpers.extends({}, b, {
                type: "FEED_NEXT_PAGE_LOADED_V2"
            }))
        }
    }

    function u(e, t, n, a, i) {
        var l = null;
        i.listen(function() {
            var a = i.getCurrentRouterState().routeKey;
            if (l !== a) {
                l = a;
                var u = i.getCurrentRouterState(),
                    c = u.main.route,
                    d = c.params,
                    m = c.tracePolicy;
                if (m === "polaris.feedPage") {
                    var p = d.variant;
                    return o("buildSubscriptionForQuery").buildSubscriptionForFragment(e, t, n, r("PolarisFeedTimelineRootV2Query.graphql"), r("PolarisFeedTimelineFragmentCachedQuery"), s, {
                        variant: p != null ? p : "home"
                    })
                }
            }
        });
        var u = a.params.variant;
        return o("buildSubscriptionForQuery").buildSubscriptionForFragment(e, t, n, r("PolarisFeedTimelineRootV2Query.graphql"), r("PolarisFeedTimelineFragmentCachedQuery"), s, {
            variant: u != null ? u : "home"
        })
    }
    l.getProcessedNode = e, l.onFeedDataChanged = s, l.subscribeToPolarisRelayFeedCached = u
}), 98)