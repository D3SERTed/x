__d("PolarisStoryAPIActions", ["CometRelay", "DateConsts", "PolarisInstapi", "PolarisIsLoggedIn", "PolarisPostActionPostLoadedV2", "PolarisReelTypes", "PolarisRelayEnvironment", "PolarisStoriesV3TrayContainerQuery.graphql", "PolarisUserModel", "XPolarisIGXAPIStoriesDayShellControllerRouteBuilder", "asyncToGeneratorRuntime", "cometAsyncFetch", "gkx", "polarisGetRelationshipFromUserDict", "polarisNormalizeReels", "polarisTransformReelEntities", "relay-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            var t = {
                    data: {
                        is_following_feed: e === "following"
                    }
                },
                n = o("relay-runtime").getRequest(r("PolarisStoriesV3TrayContainerQuery.graphql")),
                a = r("PolarisRelayEnvironment"),
                i = o("relay-runtime").createOperationDescriptor(n, t),
                l = a.retain(i);
            yield o("CometRelay").fetchQuery(a, r("PolarisStoriesV3TrayContainerQuery.graphql"), t).toPromise()
        }), s.apply(this, arguments)
    }

    function u(e, t, n, r, o) {
        return c.apply(this, arguments)
    }

    function c() {
        return c = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r, a) {
            var i, l = e ? t + "_" + r : void 0,
                s = e ? void 0 : t + "_" + r,
                u = yield o("PolarisInstapi").apiPost("/api/v1/highlights/{highlight_reel_id_str}/edit_reel/", {
                    body: {
                        added_media_ids: JSON.stringify([l]),
                        removed_media_ids: JSON.stringify([s]),
                        source: "story_viewer_profile",
                        title: a
                    },
                    path: {
                        highlight_reel_id_str: n
                    }
                }), c = o("polarisTransformReelEntities").transformReelEntities(o("polarisNormalizeReels").normalizeReels(u.data).entities);
            return {
                hasNewReels: e,
                highlightReels: c.reels,
                posts: c.posts,
                relationships: (i = c.relationships) != null ? i : {},
                removedPostsFromReel: s != null ? [t] : [],
                type: "STORY_HIGHLIGHT_EDITED",
                userId: r,
                users: c.users
            }
        }), c.apply(this, arguments)
    }

    function d(e, t, n, r, o, a) {
        return m.apply(this, arguments)
    }

    function m() {
        return m = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r, a, i) {
            var l, s = e.filter(function(e) {
                    return !t.includes(e)
                }).map(function(e) {
                    return e + "_" + r
                }),
                u = t.filter(function(t) {
                    return !e.includes(t)
                }).map(function(e) {
                    return e + "_" + r
                }),
                c = yield o("PolarisInstapi").apiPost("/api/v1/highlights/{highlight_reel_id_str}/edit_reel/", {
                    body: {
                        added_media_ids: JSON.stringify(s),
                        cover: i != null ? JSON.stringify({
                            media_id: i
                        }) : void 0,
                        removed_media_ids: JSON.stringify(u),
                        source: "story_viewer_profile",
                        title: a
                    },
                    path: {
                        highlight_reel_id_str: n
                    }
                }), d = o("polarisTransformReelEntities").transformReelEntities(o("polarisNormalizeReels").normalizeReels(c.data).entities);
            return {
                hasNewReels: s.length > 0,
                highlightReels: d.reels,
                posts: d.posts,
                relationships: (l = d.relationships) != null ? l : {},
                removedPostsFromReel: t.filter(function(t) {
                    return !e.includes(t)
                }),
                type: "STORY_HIGHLIGHT_EDITED",
                userId: r,
                users: d.users
            }
        }), m.apply(this, arguments)
    }

    function p(e, t, n, r) {
        return _.apply(this, arguments)
    }

    function _() {
        return _ = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r) {
            var a, i = e.map(function(e) {
                    return e + "_" + t
                }),
                l = yield o("PolarisInstapi").apiPost("/api/v1/highlights/create_reel/", {
                    body: {
                        cover: JSON.stringify({
                            media_id: r
                        }),
                        media_ids: JSON.stringify(i),
                        source: "self_profile",
                        title: n
                    }
                }), s = o("polarisTransformReelEntities").transformReelEntities(o("polarisNormalizeReels").normalizeReels(l.data).entities);
            return {
                highlightReels: s.reels,
                posts: s.posts,
                relationships: (a = s.relationships) != null ? a : {},
                type: "STORY_NEW_HIGHLIGHT_ADDED",
                userId: t,
                users: s.users
            }
        }), _.apply(this, arguments)
    }

    function f(e) {
        return g.apply(this, arguments)
    }

    function g() {
        return g = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            var t, n = o("PolarisIsLoggedIn").isLoggedIn() ? r("gkx")("10986") : !1,
                a = {
                    max_id: e,
                    timezone_offset: new Date().getTimezoneOffset() * -o("DateConsts").SEC_PER_MIN
                },
                i;
            if (n) {
                var l, s, u, c = yield r("cometAsyncFetch")(r("XPolarisIGXAPIStoriesDayShellControllerRouteBuilder").buildURL(a), {
                    data: {},
                    method: "GET"
                });
                i = {
                    items: (l = c == null ? void 0 : c.items) != null ? l : [],
                    max_id: (s = c == null ? void 0 : c.max_id) != null ? s : "",
                    more_available: (u = c == null ? void 0 : c.more_available) != null ? u : !1
                }
            } else {
                var d = yield o("PolarisInstapi").apiGet("/api/v1/archive/reel/day_shells/", {
                    query: a
                });
                i = d.data
            }
            var m = o("polarisTransformReelEntities").transformReelEntities(o("polarisNormalizeReels").normalizeReels(i.items).entities);
            return {
                maxId: i.max_id,
                moreAvailable: i.more_available,
                reels: (t = m.reels) != null ? t : {},
                type: "STORY_ARCHIVES_LOADED"
            }
        }), g.apply(this, arguments)
    }

    function h(e, t) {
        return y.apply(this, arguments)
    }

    function y() {
        return y = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            return o("PolarisInstapi").apiGet("/api/v1/feed/reels_media/", {
                query: {
                    media_id: t,
                    reel_ids: e.toString()
                }
            }).then(function(e) {
                return e.data
            })
        }), y.apply(this, arguments)
    }

    function C(e, t) {
        return b.apply(this, arguments)
    }

    function b() {
        return b = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n, r, a, i, l = yield h(e, t), s = l.reels, u = [];
            s && (u = Object.keys(s).map(function(e) {
                return s[e]
            }));
            var c = o("polarisTransformReelEntities").transformReelEntities(o("polarisNormalizeReels").normalizeReels(u != null ? u : []).entities);
            return Object.keys(c.reels).forEach(function(e) {
                var t = c.reels[e];
                if (t.type === o("PolarisReelTypes").ARCHIVE_REEL_TYPE) {
                    var n;
                    (n = t.itemIds) == null || n.forEach(function(e) {
                        c.posts[e].archiveReelId = t.id
                    })
                }
            }), {
                posts: (n = c.posts) != null ? n : {},
                reels: (r = c.reels) != null ? r : {},
                relationships: (a = c.relationships) != null ? a : {},
                type: "STORY_REELS_MEDIA_LOADED_V2",
                users: (i = c.users) != null ? i : {}
            }
        }), b.apply(this, arguments)
    }

    function v(e) {
        return S.apply(this, arguments)
    }

    function S() {
        return S = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            var t = yield o("PolarisInstapi").apiGet("/api/v1/tags/{tag_name}/story/", {
                path: {
                    tag_name: e.split(":")[1]
                },
                query: {}
            }), n = o("polarisTransformReelEntities").transformHashtagOrLocationReelEntities(o("polarisNormalizeReels").normalizeReels(t.data.story == null ? [] : [t.data.story]).entities);
            return {
                posts: n.posts,
                reels: n.reels,
                relationships: n.relationships,
                type: "STORY_REELS_MEDIA_LOADED_V2",
                users: n.users
            }
        }), S.apply(this, arguments)
    }

    function R(e) {
        return L.apply(this, arguments)
    }

    function L() {
        return L = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            return o("PolarisInstapi").apiGet("/api/v1/locations/{location_id}/story/", {
                path: {
                    location_id: e
                }
            }).then(function(e) {
                return e.data
            })
        }), L.apply(this, arguments)
    }

    function E(e) {
        return k.apply(this, arguments)
    }

    function k() {
        return k = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            var t, n, r, a, i = yield R(e.split(":")[1]), l = i.story, s = o("polarisTransformReelEntities").transformHashtagOrLocationReelEntities(o("polarisNormalizeReels").normalizeReels([l]).entities);
            return {
                posts: (t = s.posts) != null ? t : {},
                reels: (n = s.reels) != null ? n : {},
                relationships: (r = s.relationships) != null ? r : {},
                type: "STORY_REELS_MEDIA_LOADED_V2",
                users: (a = s.users) != null ? a : {}
            }
        }), k.apply(this, arguments)
    }

    function I(e, t) {
        return T.apply(this, arguments)
    }

    function T() {
        return T = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = yield o("PolarisInstapi").apiGet("/api/v1/media/{media_id_str}/{slider_id_str}/story_slider_voters/", {
                path: {
                    media_id_str: e,
                    slider_id_str: t
                }
            });
            return {
                itemId: e,
                type: "STORY_SLIDER_VOTERS_LOADED",
                users: n.data.voter_info.voters.map(function(e) {
                    return r("PolarisUserModel").fromNativeResponse(e.user).toReduxStore()
                }),
                voter_info: n.data.voter_info
            }
        }), T.apply(this, arguments)
    }

    function D(e, t) {
        var n = {
            include_blacklist_sample: !0
        };
        return t != null && (n.max_id = t), o("PolarisInstapi").apiPost("/api/v1/media/{media_id}/list_reel_media_viewer/", {
            body: n,
            path: {
                media_id: e
            }
        }).then(function(e) {
            return e.data
        })
    }

    function x(e, t) {
        return $.apply(this, arguments)
    }

    function $() {
        return $ = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n, a = (n = t.stories.viewersPageInfo.get(e)) == null ? void 0 : n.end_cursor,
                i = yield D(e, a), l = i.next_max_id, s = i.updated_media, u = i.viewers, c = u.reduce(function(e, t) {
                    var n = t.user;
                    return n.pk == null || (e[n.pk] = r("polarisGetRelationshipFromUserDict")(n)), e
                }, {}), d = {
                    itemId: e,
                    pageInfo: {
                        end_cursor: l,
                        has_next_page: l !== null
                    },
                    relationships: c,
                    type: "STORY_VIEWERS_LOADED_V2",
                    users: u.map(function(e) {
                        return r("PolarisUserModel").fromNativeResponse(e.user).toReduxStore()
                    }),
                    viewers: u.map(function(e) {
                        return {
                            hasLiked: e.has_liked,
                            user: r("PolarisUserModel").fromNativeResponse(e.user).toReduxStore()
                        }
                    })
                }, m = [], p = t.posts.byId.has(e);
            if (!p && s != null) {
                var _;
                m.push(o("PolarisPostActionPostLoadedV2").postLoadedV2([s]));
                var f = (_ = s.story_slider_voter_infos) == null ? void 0 : _[0];
                if (f != null) {
                    var g;
                    m.push({
                        itemId: e,
                        type: "STORY_SLIDER_VOTERS_LOADED",
                        users: ((g = f.voters) != null ? g : []).map(function(e) {
                            return e.user
                        }).filter(Boolean).map(function(e) {
                            return r("PolarisUserModel").fromNativeResponse(e).toReduxStore()
                        }),
                        voter_info: f
                    })
                }
            }
            return m.push(d), m
        }), $.apply(this, arguments)
    }

    function P(e) {
        return N.apply(this, arguments)
    }

    function N() {
        return N = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            return o("PolarisInstapi").apiPost("/api/v1/story_interactions/send_story_like", {
                body: {
                    media_id: e
                }
            })
        }), N.apply(this, arguments)
    }

    function M(e) {
        return w.apply(this, arguments)
    }

    function w() {
        return w = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            return o("PolarisInstapi").apiPost("/api/v1/story_interactions/unsend_story_like", {
                body: {
                    media_id: e
                }
            })
        }), w.apply(this, arguments)
    }
    l.loadStoryTray = e, l.editStoryInHighlight = u, l.editHighlight = d, l.postNewHighlight = p, l.getArchivedStories = f, l.fetchReelsMedia = C, l.fetchHashtagReelsMedia = v, l.fetchLocationReelsMedia = E, l.fetchStorySliderVoters = I, l.fetchReelsViewers = x, l.sendStoryLike = P, l.unsendStoryLike = M
}), 98)