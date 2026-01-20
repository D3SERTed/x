__d("polarisGetSearchResultsFromSearchResultsData", ["FBLogger", "PolarisSearchConstants", "gkx", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        if (t === o("PolarisSearchConstants").SEARCH_CONTEXT.LOCATION) return e.venues.map(function(e) {
            return {
                address: e.address,
                external_id: e.external_id,
                external_id_source: e.external_id_source,
                lat: e.lat,
                lng: e.lng,
                name: e.name,
                type: o("PolarisSearchConstants").LOCATION_RESULT
            }
        });
        var n = e.hashtags,
            a = e.inform_module,
            i = e.places,
            l = e.users;
        l = (l != null ? l : []).map(function(e) {
            var t = e.user;
            return {
                fullName: t.full_name,
                isMentionable: t.is_mentionable,
                isTaggable: t.is_taggable,
                isVerified: t.is_verified,
                liveBroadcastId: t.live_broadcast_id,
                pk: t.pk,
                position: e.position,
                profilePictureUrl: t.profile_pic_url,
                reel: {
                    __typename: "GraphReel",
                    id: t.pk,
                    latest_reel_media: t.latest_reel_media,
                    owner: {
                        __typename: "GraphUser",
                        id: t.pk,
                        username: t.username
                    },
                    seen: t.seen
                },
                searchSocialContext: t.search_social_context,
                searchSocialContextSnippetType: t.search_social_context_snippet_type,
                type: o("PolarisSearchConstants").USER_RESULT,
                unseenPostsCount: t.unseen_count,
                username: t.username
            }
        }), n = n.map(function(e) {
            var t = e.hashtag;
            return {
                fbid: t.id,
                mediaCount: t.media_count,
                name: t.name,
                position: e.position,
                type: o("PolarisSearchConstants").HASHTAG_RESULT
            }
        }), i = i.map(function(e) {
            var t = e.place;
            return {
                locationId: t.location.pk,
                name: t.location.name,
                position: e.position,
                slug: t.slug,
                subtitle: t.subtitle,
                type: o("PolarisSearchConstants").PLACE_RESULT
            }
        });
        var s = [];
        if (e.see_more && r("gkx")("25323") === !0) {
            var u = e.see_more.list;
            s = u.map(function(e) {
                var t = e.keyword;
                return {
                    id: t.id,
                    name: t.name,
                    position: e.position,
                    style: t.style,
                    type: o("PolarisSearchConstants").KEYWORD_RESULT
                }
            })
        }
        return a != null && (a = {
            action_link: a.action_link,
            action_text: a.action_text,
            body_text: a.body_text,
            category_id: a.category_id,
            category_name: a.category_name,
            inform_module_behavior: a.inform_module_behavior,
            position: 0,
            see_results_button_text: a.see_results_button_text,
            title_text: a.title_text,
            type: o("PolarisSearchConstants").INFORM_MODULE_RESULT
        }, l = l.concat(a)), l.concat(n).concat(i).concat(s).sort(function(e, t) {
            return e.position - t.position
        })
    }

    function s(e) {
        if (e.see_more) {
            var t = e.see_more.preview_number;
            return t
        }
        return null
    }

    function u(e) {
        var t = e.some(function(e) {
            return e.type === "LOCATION_RESULT"
        });
        if (t) {
            var n = e.every(function(e) {
                return e.type === "LOCATION_RESULT"
            });
            n ? r("FBLogger")("ig_web").mustfix("All search results are locations") : r("FBLogger")("ig_web").mustfix("Some search results are locations")
        }
        return e
    }

    function c(e) {
        return e.map(function(e, t) {
            var n = r("nullthrows")(e.node.user),
                a = n.profile_pic_url;
            return a == null && (r("FBLogger")("ig_web").mustfix("profile_pic_url is optional"), a = ""), {
                fullName: n.full_name,
                isVerified: r("nullthrows")(n.is_verified),
                liveBroadcastId: null,
                pk: r("nullthrows")(n.pk),
                position: t,
                profilePictureUrl: a,
                type: o("PolarisSearchConstants").USER_RESULT,
                username: r("nullthrows")(n.username)
            }
        })
    }

    function d(e) {
        var t, n = [],
            r = ((t = e.users) != null ? t : []).map(function(e, t) {
                var n, r, a, i = (n = e.pk) != null ? n : "",
                    l = {
                        didInvalidate: !1,
                        expiringAt: null,
                        id: i,
                        isCloseFriends: !1,
                        isFanClubStory: !1,
                        isLoading: !1,
                        itemIds: null,
                        latestReelMedia: e.latest_reel_media,
                        muted: null,
                        ownerType: "GraphUser",
                        prefetchCount: 0,
                        rankedPosition: null,
                        seen: 0,
                        seenRankedPosition: null,
                        userId: i
                    },
                    s = {
                        followerCount: e.follower_count,
                        fullName: e.full_name,
                        isVerified: (r = e.is_verified) != null ? r : !1,
                        liveBroadcastId: e.live_broadcast_id,
                        pk: i,
                        position: t,
                        profilePictureUrl: (a = e.profile_pic_url) != null ? a : "",
                        reelItem: l,
                        searchSocialContext: e.search_social_context,
                        type: o("PolarisSearchConstants").USER_RESULT,
                        unseenPostsCount: e.unseen_count,
                        username: e.username !== void 0 ? e.username : ""
                    };
                return s
            });
        n = n.concat(r);
        var a = e.inform_module;
        if (a != null) {
            var i, l, s, u, c, d, m, p = {
                action_link: (i = a.action_link) != null ? i : "",
                action_text: (l = a.action_text) != null ? l : "",
                body_text: a.body_text,
                category_id: (s = a.category_id) != null ? s : "",
                category_name: (u = a.category_name) != null ? u : "",
                inform_module_behavior: (c = a.inform_module_behavior) != null ? c : 0,
                position: 0,
                see_results_button_text: (d = a.see_results_button_text) != null ? d : "",
                title_text: (m = a.title_text) != null ? m : "",
                type: o("PolarisSearchConstants").INFORM_MODULE_RESULT
            };
            n = n.concat(p)
        }
        return n
    }

    function m(e) {
        return (e != null ? e : []).reduce(function(e, t) {
            var n = t.hashtag,
                a = t.keyword,
                i = t.place,
                l = t.position,
                s = t.user;
            return n ? e.concat({
                fbid: String(n.id),
                mediaCount: n.media_count,
                name: n.name,
                position: l,
                type: o("PolarisSearchConstants").HASHTAG_RESULT
            }) : i ? e.concat({
                locationId: String(i.location.pk),
                name: i.location.name,
                position: l,
                slug: i.location.name,
                subtitle: i.subtitle,
                type: o("PolarisSearchConstants").PLACE_RESULT
            }) : s ? e.concat({
                fullName: s.full_name,
                isVerified: s.is_verified,
                latestReelMedia: s.latest_reel_media,
                liveBroadcastId: s.live_broadcast_id,
                pk: String(s.pk),
                position: l,
                profilePictureUrl: s.profile_pic_url,
                searchSocialContext: s.search_social_context,
                searchSocialContextSnippetType: s.search_social_context_snippet_type,
                seen: s.seen,
                type: o("PolarisSearchConstants").USER_RESULT,
                unseenPostsCount: s.unseen_count,
                username: s.username
            }) : a && r("gkx")("25323") === !0 ? e.concat({
                id: a.id,
                name: a.name,
                position: l,
                style: a.style,
                type: o("PolarisSearchConstants").KEYWORD_RESULT
            }) : (a || r("FBLogger")("ig_web").mustfix("Recent search does not have hashtag, place, keyword, or user"), e)
        }, [])
    }

    function p(e) {
        switch (e.type) {
            case o("PolarisSearchConstants").USER_RESULT:
                return e.pk;
            case o("PolarisSearchConstants").HASHTAG_RESULT:
                return e.fbid;
            case o("PolarisSearchConstants").PLACE_RESULT:
                return e.locationId;
            case o("PolarisSearchConstants").LOCATION_RESULT:
                return e.external_id;
            case o("PolarisSearchConstants").KEYWORD_RESULT:
                return e.id;
            case o("PolarisSearchConstants").INFORM_MODULE_RESULT:
                return e.category_id;
            default:
                return r("FBLogger")("ig_web").mustfix("Invalid result type: " + e.type), ""
        }
    }

    function _(e) {
        switch (e.type) {
            case o("PolarisSearchConstants").USER_RESULT:
                return {
                    entityId: e.pk, entityType: o("PolarisSearchConstants").RECENT_SEARCH_TYPES.USER
                };
            case o("PolarisSearchConstants").HASHTAG_RESULT:
                return {
                    entityId: e.fbid, entityType: o("PolarisSearchConstants").RECENT_SEARCH_TYPES.HASHTAG
                };
            case o("PolarisSearchConstants").PLACE_RESULT:
                return {
                    entityId: e.locationId, entityType: o("PolarisSearchConstants").RECENT_SEARCH_TYPES.LOCATION
                };
            case o("PolarisSearchConstants").KEYWORD_RESULT:
                return {
                    entityId: e.id, entityType: o("PolarisSearchConstants").RECENT_SEARCH_TYPES.KEYWORD
                };
            default:
                return r("FBLogger")("ig_web").mustfix("Unhandled search result type %s", e.type), null
        }
    }
    l.getSearchResultsFromSearchResultsData = e, l.getKeywordPreviewNumberFromSearchResultsData = s, l.warnOnLocationResults = u, l.getSuggestedSearchesFromNullStateData = c, l.getNonProfiledSearchResultsFromSearchResultsData = d, l.getRecentSearchesFromRecentSearchesData = m, l.getKeyFromSearchResult = p, l.getIdAndTypeFromRecentResult = _
}), 98)