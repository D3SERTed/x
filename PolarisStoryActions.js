__d("PolarisStoryActions", ["invariant", "CometRelay", "FBLogger", "JSResourceForInteraction", "PolarisAPIForceStorySeen", "PolarisAPIReelSeen", "PolarisAdsActions", "PolarisAdsGatingHelpers", "PolarisAdsSessionDataLogger", "PolarisGenericStrings", "PolarisInstajax", "PolarisIsLoggedIn", "PolarisLinkBuilder", "PolarisLoggedOutLoginConstants", "PolarisLoggerUtils", "PolarisNavigationActions", "PolarisNavigationUtils", "PolarisReelTypes", "PolarisRelayEnvironment", "PolarisStoriesLoggingUtils", "PolarisStoryAPIActions", "PolarisStoryFullscreenManager", "PolarisStoryState", "PolarisToastActions", "PolarisUA", "Promise", "ReelComposeMessageFalcoEvent", "ReelMediaPauseFalcoEvent", "ReelPlaybackExitFalcoEvent", "ReelPlaybackNavigationFalcoEvent", "ReelSessionSummaryFalcoEvent", "ReelTrayRefreshFalcoEvent", "ReelViewerAppAttributionClickFalcoEvent", "XPolarisArchivePageControllerRouteBuilder", "asyncToGeneratorRuntime", "browserHistory_DO_NOT_USE", "err", "immutable-4.0.0-rc.9", "nullthrows", "polarisGetReelIdFromReelType", "polarisGetXDTMaterialTray", "polarisLogAction", "polarisLogReelPlaybackEntry", "polarisRelationshipSelectors.react", "polarisStorySelectors", "polarisUserSelectors", "replaceURL", "uuidv4", "vulture", "xigRequireInterop"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = 50,
        c = -2,
        d = 2,
        m = "reel_feed_timeline";

    function p(e) {
        return {
            deliveredCount: e.overallAvailableStoryAdIds.size,
            injectedCount: e.overallInjectedStoryAdIds.size,
            seenCount: e.overallSeenStoryAdIds.size
        }
    }

    function _(e, t) {
        return {
            reelId: e,
            reelMediaIndex: t,
            type: "STORY_REELS_SET_CURRENT"
        }
    }

    function f(e) {
        return function(t, n) {
            var a, i, l, s, u = n(),
                c = (a = (i = u.stories.archiveReelsInfo) == null ? void 0 : i.has_next_page) != null ? a : !0,
                d = c === !0 ? (l = u.stories.archiveReelsInfo) == null ? void 0 : l.end_cursor : null,
                m = (s = u.stories.archivesIndexLoaded) != null ? s : 0;
            return t({
                type: "STORY_ARCHIVES_LOADING"
            }), o("PolarisStoryAPIActions").getArchivedStories(d).then(function(e) {
                c === !0 && t(e)
            }).then(function() {
                var a = n();
                if (m != null && e != null) {
                    var i, l, s, u, c = (i = (l = a.stories.archiveReelsInfo) == null || (l = l.reels) == null ? void 0 : l.toArray()) != null ? i : null;
                    if (c == null || m >= c.length) return t({
                        type: "STORY_ARCHIVES_DONE_LOADING"
                    });
                    var d = (s = c == null || (u = c.slice(m, m + e)) == null ? void 0 : u.map(function(e) {
                        return e.id
                    })) != null ? s : [];
                    return o("PolarisStoryAPIActions").fetchReelsMedia(d).then(function(n) {
                        t(n), t({
                            index: m + e,
                            posts: n.posts,
                            type: "STORY_ARCHIVES_INDEX_LOADED"
                        })
                    }).catch(function(e) {
                        r("FBLogger")("ig_web", "add_new_highlight").catching(e).warn(e.toString())
                    })
                }
            }).catch(function(e) {
                r("FBLogger")("ig_web", "add_new_highlight").catching(e).warn(e.toString()), t({
                    type: "STORY_ARCHIVES_DONE_LOADING"
                })
            })
        }
    }

    function g(e, t, n, a, i) {
        return function(l) {
            return o("PolarisStoryAPIActions").editStoryInHighlight(e, t, n, a, i).then(function(e) {
                l(e)
            }).catch(function(e) {
                r("FBLogger")("ig_web", "add_new_highlight").catching(e).warn(e.toString()), l(o("PolarisToastActions").showToast({
                    text: o("PolarisGenericStrings").GENERIC_ERROR_MESSAGE
                }))
            })
        }
    }

    function h(e, t, n, a, i, l, s) {
        return function(u) {
            return r("polarisLogAction")("editHighlightAttempt"), o("PolarisStoryAPIActions").editHighlight(e, t, n, a, i, l).then(function(e) {
                u(e), r("polarisLogAction")("editHighlightSuccess"), s == null || s()
            }).catch(function(e) {
                r("FBLogger")("ig_web", "add_new_highlight").catching(e).warn(e.toString()), r("polarisLogAction")("editHighlightFailed"), u(o("PolarisToastActions").showToast({
                    text: o("PolarisGenericStrings").GENERIC_ERROR_MESSAGE
                }))
            })
        }
    }

    function y(e, t, n, a, i) {
        return function(l) {
            return r("polarisLogAction")("addHighlightAttempt"), o("PolarisStoryAPIActions").postNewHighlight(e, t, n, a).then(function(e) {
                l(e), i == null || i(), r("polarisLogAction")("addHighlightSuccess")
            }).catch(function(e) {
                r("FBLogger")("ig_web", "add_new_highlight").catching(e).warn(e.toString()), r("polarisLogAction")("addHighlightFailed"), l(o("PolarisToastActions").showToast({
                    text: o("PolarisGenericStrings").GENERIC_ERROR_MESSAGE
                }))
            })
        }
    }

    function C(e) {
        var t = e.itemId,
            n = e.sliderId;
        return function(e) {
            return o("PolarisStoryAPIActions").fetchStorySliderVoters(t, n).then(function(t) {
                e(t)
            }).catch(function(e) {
                r("FBLogger")("ig_web", "story_slider_voters").catching(e).warn(e.toString())
            })
        }
    }

    function b(e) {
        var t = e.itemId;
        return function(e, n) {
            return e({
                type: "STORY_VIEWERS_REQUESTED"
            }), o("PolarisStoryAPIActions").fetchReelsViewers(t, n()).then(function(t) {
                t.forEach(function(t) {
                    return e(t)
                })
            }).catch(function() {
                r("polarisLogAction")("storyViewerQueryFail"), e({
                    type: "STORY_VIEWERS_FAILED"
                })
            })
        }
    }

    function v(e) {
        return function(t, n) {
            return t({
                postId: e,
                type: "STORY_LIKE_ATTEMPTED"
            }), o("PolarisStoryAPIActions").sendStoryLike(e).catch(function(n) {
                t({
                    postId: e,
                    type: "STORY_LIKE_FAILED"
                }), r("FBLogger")("ig_web").catching(n)
            })
        }
    }

    function S(e) {
        return function(t, n) {
            return t({
                postId: e,
                type: "STORY_UNLIKE_ATTEMPTED"
            }), o("PolarisStoryAPIActions").unsendStoryLike(e).catch(function(n) {
                t({
                    postId: e,
                    type: "STORY_UNLIKE_FAILED"
                }), r("FBLogger")("ig_web").catching(n)
            })
        }
    }

    function R(t, a) {
        return function(i, l) {
            var s = l(),
                u = r("nullthrows")(s.stories.reels.get(t));
            if (!o("PolarisIsLoggedIn").isLoggedIn()) return (e || (e = n("Promise"))).resolve({});
            var c = Date.now() / 1e3,
                d = o("PolarisAPIForceStorySeen").forceStorySeen(u);
            return i({
                reelId: t,
                reelMediaLastSeen: c,
                type: "STORY_REELS_ITEM_SEEN"
            }), a && a.addSeenStory(t, c), d
        }
    }

    function L(t, a, i) {
        return function(l, s) {
            var u = s(),
                c = r("nullthrows")(u.posts.byId.get(a)),
                d = r("nullthrows")(u.stories.reels.get(t));
            if (!o("PolarisIsLoggedIn").isLoggedIn()) return (e || (e = n("Promise"))).resolve({});
            var m = o("PolarisAPIReelSeen").reelSeen(c, d);
            if (d.seen != null && c.postedAt != null && c.postedAt < d.seen) return m;
            var p = r("nullthrows")(c.postedAt);
            return l({
                reelId: t,
                reelMediaLastSeen: p,
                type: "STORY_REELS_ITEM_SEEN"
            }), i && i.addSeenStory(t, p), m
        }
    }

    function E(e, t) {
        return e === void 0 && (e = !0),
            function(n, r) {
                var a = r(),
                    i = o("polarisStorySelectors").getCurrentStoryPosition(a),
                    l = o("polarisStorySelectors").getAdjacentStoryPosition(a, i, e);
                n(x(l, t))
            }
    }

    function k(e, t) {
        var n, a = e.stories,
            i = a.currentReelId,
            l = a.currentReelItemIndex,
            s = a.reels,
            u = (n = r("nullthrows"))(s.get(n(i))),
            m = e.users.viewerId,
            p = o("PolarisStoriesLoggingUtils").StoriesLoggingSession.getData(),
            _ = e.posts.byId.get(n(u.itemIds)[l]),
            f = n(_ == null ? void 0 : _.owner).id,
            g = o("polarisRelationshipSelectors.react").getRelationship(e.relationships, f),
            h = null;
        if (o("PolarisAdsGatingHelpers").hasPreviewImpressionLogging() && (t === T[c] || t === T[d])) {
            var y;
            h = (y = o("polarisStorySelectors").getAdjacentStoryReelPosition(e, o("polarisStorySelectors").getCurrentStoryPosition(e), t === T[2])) == null ? void 0 : y.reelId
        }
        var C = null,
            b = null;
        o("PolarisAdsGatingHelpers").hasPreviewImpressionLogging() && (C = i, b = (u == null ? void 0 : u.isSponsored) === !0 ? "ad" : "organic");
        var v = {
            action: t,
            delivery_class: b,
            first_view: p.mediaFirstView,
            follow_status: o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(g),
            m_pk: r("nullthrows")(_).id + "_" + f,
            m_t: o("PolarisStoriesLoggingUtils").getMediaTypeFromPost(r("nullthrows")(_)),
            media_source: "organic",
            media_viewers: u.userId === m ? String(r("nullthrows")(_).storyViewCount) : "",
            module_name: p.containermodule || "",
            pause_duration: Number(o("PolarisLoggerUtils").msToLogSeconds(p.mediaPauseTime)),
            reel_id: C,
            reel_position: String(l),
            reel_size: String(r("nullthrows")(u.itemIds).length),
            reel_type: o("PolarisStoriesLoggingUtils").getTypeForLogging(u == null ? void 0 : u.type),
            session_reel_counter: String(s.size),
            skipped_reel_id_on_web: h,
            source: o("polarisStorySelectors").getStoriesSource(e),
            time_elapsed: Number(o("PolarisLoggerUtils").msToLogSeconds(p.mediaTotalTime - p.mediaPauseTime)),
            time_remaining: Number(o("PolarisLoggerUtils").msToLogSeconds(Math.max(p.mediaDuration - p.mediaTotalTime, 0))),
            tray_position: p.containermodule === "reel_feed_timeline" ? String(e.stories.currentTrayOrder.indexOf(u.id)) : "",
            tray_session_id: o("polarisStorySelectors").getStoriesContent(e).traySession,
            viewer_session_id: e.stories.viewerSession
        };
        r("ReelPlaybackNavigationFalcoEvent").log(function() {
            return v
        })
    }

    function I(e, t) {
        return e === void 0 && (e = !0),
            function(n, r) {
                var a = r(),
                    i = o("polarisStorySelectors").getCurrentStoryPosition(a),
                    l = o("polarisStorySelectors").getAdjacentStoryReelPosition(a, i, e);
                n(x(l, t))
            }
    }
    var T = {
        "-2": "click_preview_back_2",
        "-1": "click_preview_back_1",
        1: "click_preview_forward_1",
        2: "click_preview_forward_2"
    };

    function D(e) {
        return function(t, n) {
            var r = n(),
                a = {
                    itemIndex: o("polarisStorySelectors").getInitialReelIndex(r, e),
                    reelId: e
                },
                i = r.stories.currentTrayOrder.indexOf(r.stories.currentReelId),
                l = r.stories.currentTrayOrder.indexOf(e),
                s;
            if (l !== -1) {
                var u = l - i;
                s = T[u]
            }
            t(x(a, s))
        }
    }

    function x(e, t) {
        return function(n, a) {
            var i, l = a(),
                u = o("polarisStorySelectors").getCurrentStoryPosition(l);
            if (u == null || e == null) {
                n(F(t || "tap_exit"));
                return
            }
            if (!(u.reelId === e.reelId && u.itemIndex === e.itemIndex)) {
                t != null && k(l, t);
                var c = r("nullthrows")((i = l.stories.reels.get(e.reelId)) == null ? void 0 : i.itemIds),
                    d = c[e.itemIndex],
                    f = l.posts.byId.get(d),
                    g = r("nullthrows")(f == null ? void 0 : f.owner).id,
                    h = l.users.users.get(g);
                if (e.reelId !== u.reelId) {
                    var y;
                    $(l, t), (y = h == null ? void 0 : h.username) != null && y || s(0, 51621), r("replaceURL")(r("nullthrows")(o("polarisStorySelectors").getUrlForReelId(l, e.reelId, d))), n(W(e.reelId))
                } else r("replaceURL")(r("nullthrows")(o("polarisStorySelectors").getUrlForReelId(l, u.reelId, d)));
                if (n(_(e.reelId, e.itemIndex)), l.stories.trayEntrypoint === m) {
                    if (u.reelId === e.reelId) return;
                    o("PolarisAdsSessionDataLogger").logOverallAdSessionData(p(l.ads.overallStoryAdSessionData), m, o("polarisStorySelectors").getStoriesContent(l).traySession, l.stories.viewerSession)
                }
            }
        }
    }

    function $(e, t) {
        if (e.stories.currentReelId != null) {
            var n = r("nullthrows")(o("polarisStorySelectors").getReel(e, r("nullthrows")(e.stories.currentReelId)));
            if (n.itemIds != null) {
                var a = e.posts.byId.get(r("nullthrows")(n.itemIds)[e.stories.currentReelItemIndex]),
                    i = r("nullthrows")(a == null ? void 0 : a.owner).id,
                    l = o("polarisRelationshipSelectors.react").getRelationship(e.relationships, i),
                    s = o("PolarisStoriesLoggingUtils").StoriesLoggingSession.getData();
                r("ReelSessionSummaryFalcoEvent").log(function() {
                    return {
                        a_pk: i,
                        action: t,
                        ad_delivered_count: "0",
                        ad_photos_consumed: "0",
                        ad_videos_consumed: "0",
                        follow_status: o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(l),
                        live_videos_consumed: "0",
                        module_name: s.containermodule || "",
                        pause_duration: Number(o("PolarisLoggerUtils").msToLogSeconds(s.reelPauseTime)),
                        photos_consumed: String(s.photoCounter),
                        reel_size: n.itemIds ? String(n.itemIds.length) : "0",
                        reel_type: o("PolarisStoriesLoggingUtils").getTypeForLogging(n == null ? void 0 : n.type),
                        replay_videos_consumed: "0",
                        session_reel_counter: String(s.reelCounter),
                        time_elapsed: Number(o("PolarisLoggerUtils").msToLogSeconds(s.reelTotalTime - s.reelPauseTime)),
                        tray_position: s.containermodule === "reel_feed_timeline" ? String(s.reelPositionInTray) : "-1",
                        tray_session_id: o("polarisStorySelectors").getStoriesContent(e).traySession,
                        videos_consumed: String(s.videoCounter),
                        viewer_session_ad_media_consumed: "0",
                        viewer_session_ad_reels_consumed: "0",
                        viewer_session_id: e.stories.viewerSession,
                        viewer_session_media_consumed: String(s.mediaCounter),
                        viewer_session_reels_consumed: String(s.reelCounter)
                    }
                })
            }
        }
    }

    function P(e, t) {
        if (e.stories.currentReelId != null) {
            var n = o("PolarisStoriesLoggingUtils").StoriesLoggingSession.getData(),
                a = r("nullthrows")(o("polarisStorySelectors").getReel(e, r("nullthrows")(e.stories.currentReelId))),
                i = a.itemIds,
                l = o("polarisStorySelectors").getCurrentPost(e);
            if (l != null) {
                var s = r("nullthrows")(l.owner).id,
                    u = o("polarisRelationshipSelectors.react").getRelationship(e.relationships, s),
                    c = e.users.viewerId;
                r("ReelPlaybackExitFalcoEvent").log(function() {
                    var r;
                    return {
                        action: t,
                        first_view: n.mediaFirstView,
                        follow_status: o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(u),
                        m_pk: l.id + "_" + s,
                        m_t: o("PolarisStoriesLoggingUtils").getMediaTypeFromPost(l),
                        media_source: "organic",
                        media_viewers: a.userId === c ? (r = l.storyViewCount) == null ? void 0 : r.toString() : null,
                        module_name: "reel_playback",
                        pause_duration: Number(o("PolarisLoggerUtils").msToLogSeconds(n.mediaPauseTime)),
                        reel_position: String(e.stories.currentReelItemIndex),
                        reel_size: Array.isArray(i) ? String(i.length) : "0",
                        reel_type: o("PolarisStoriesLoggingUtils").getTypeForLogging(a == null ? void 0 : a.type),
                        session_reel_counter: String(n.reelCounter),
                        source: o("polarisStorySelectors").getStoriesSource(e),
                        time_elapsed: Number(o("PolarisLoggerUtils").msToLogSeconds(n.mediaTotalTime - n.mediaPauseTime)),
                        time_remaining: Number(o("PolarisLoggerUtils").msToLogSeconds(Math.max(n.mediaDuration - n.mediaTotalTime, 0))),
                        tray_position: n.containermodule === "reel_feed_timeline" ? String(e.stories.currentTrayOrder.indexOf(a.id)) : null,
                        tray_session_id: o("polarisStorySelectors").getStoriesContent(e).traySession,
                        viewer_session_id: e.stories.viewerSession
                    }
                })
            }
        }
    }

    function N(e) {
        return E(!1, e)
    }

    function M(e) {
        return E(!0, e)
    }

    function w(e) {
        return I(!1, e)
    }

    function A(e) {
        return I(!0, e)
    }

    function F(e) {
        return function(t, n) {
            var a = n();
            if (P(a, e), $(a, e), a.navigation.entrypoint.length > 0) t(o("PolarisNavigationActions").returnToEntrypoint());
            else {
                var i = "/",
                    l = a.stories.currentReelId;
                if (l != null) {
                    var s = a.stories.reels.get(l);
                    if ((s == null ? void 0 : s.userId) != null) {
                        var u = o("polarisUserSelectors").getUserByIdOrThrows(a, s == null ? void 0 : s.userId).username;
                        (s == null ? void 0 : s.type) === o("PolarisReelTypes").ARCHIVE_REEL_TYPE && a.stories.trayEntrypoint !== "activity_feed" ? i = r("XPolarisArchivePageControllerRouteBuilder").buildURL({}) : (s == null ? void 0 : s.type) === "GraphHighlightReel" && u != null && (i = o("PolarisLinkBuilder").buildUserLink(u))
                    }
                }
                o("browserHistory_DO_NOT_USE").browserHistory.push(i)
            }
            var c = a.ads.storyAdInjectionData.seenStoryAdIds,
                d = c.reduce(function(e, t) {
                    var n = e[0],
                        r = e[1],
                        o = a.stories.reels.get(t);
                    return o ? (o.itemIds && n.push.apply(n, o.itemIds), o.userId != null && r.push(o.userId), [n, r]) : [n, r]
                }, [
                    [],
                    []
                ]),
                _ = d[0],
                f = d[1];
            t({
                availableStoryAdIdsUpdated: o("PolarisAdsActions").getValidStoryAdIds(a.ads.storyAdInjectionData, a.stories.reels),
                seenStoryAdIds: c,
                seenStoryAdMediaIds: _,
                seenStoryAdUserIds: f,
                type: "UPDATE_STORY_ADS_INJECTION_DATA"
            }), o("PolarisAdsSessionDataLogger").logOverallAdSessionData(p(a.ads.overallStoryAdSessionData), m, o("polarisStorySelectors").getStoriesContent(a).traySession, a.stories.viewerSession), t({
                type: "STORY_REELS_CLEAR"
            })
        }
    }
    var O = 15,
        B = 3;

    function W(e, t) {
        var n = t === void 0 ? {} : t,
            r = n.batchSize,
            o = r === void 0 ? B : r,
            a = n.entrypoint,
            i = n.fetchDistance,
            l = i === void 0 ? O : i;
        return function(t, n) {
            var r = n().stories.currentTrayOrder;
            return t(U(e, r, {
                batchSize: o,
                entrypoint: a,
                fetchDistance: l
            }))
        }
    }

    function q(t, a) {
        return function(i, l) {
            var s = l(),
                u = a.indexOf(t),
                c = 4,
                d = Math.max(0, u - c),
                m = Math.min(a.length, u + 1 + c),
                p = Math.min(a.length, m + 3),
                _ = a.slice(d, m),
                f = a.slice(m, p),
                g = function(t) {
                    return o("polarisStorySelectors").reelIdNeedsFetch(s, t)
                },
                h = _.filter(g);
            return h.length < 2 && (h = h.concat(f.filter(g))), h.length === 0 ? (e || (e = n("Promise"))).resolve({
                isPrefetched: !0
            }) : (i({
                reelIds: h,
                type: "STORY_REELS_MEDIA_LOADING"
            }), o("PolarisStoryAPIActions").fetchReelsMedia(h).then(function(t) {
                i(t);
                var r = t.reels;
                return h.forEach(function(e) {
                    Object.prototype.hasOwnProperty.call(r, e) || i(R(e))
                }), (e || (e = n("Promise"))).resolve({
                    isPrefetched: !1
                })
            }, function(e) {
                i({
                    reelIds: h,
                    toast: {
                        text: o("PolarisGenericStrings").FAILED_TO_LOAD_TEXT
                    },
                    type: "STORY_REELS_MEDIA_LOAD_FAILED"
                }), e instanceof o("PolarisInstajax").AjaxError || r("FBLogger")("ig_web").catching(e).mustfix("unexpected")
            }))
        }
    }

    function U(t, a, i) {
        var l = i === void 0 ? {} : i,
            s = l.batchSize,
            u = s === void 0 ? B : s,
            c = l.entrypoint,
            d = l.fetchDistance,
            m = d === void 0 ? O : d;
        return function(i, l) {
            var s = l(),
                d = a.indexOf(t),
                p = Math.max(d - 1, 0),
                _ = a.slice(p),
                f = o("PolarisIsLoggedIn").isLoggedIn() ? _.findIndex(function(e) {
                    return o("polarisStorySelectors").reelIdNeedsFetch(s, e)
                }) : 0,
                g = f >= 0 && f < m;
            if (!g) return (e || (e = n("Promise"))).resolve({
                isPrefetched: !0
            });
            for (var h = [], y = {
                    highlightReelIds: [],
                    locationIds: [],
                    tagNames: [],
                    userIds: []
                }, C = f; C < _.length; C++) {
                var b = _[C];
                if (o("polarisStorySelectors").reelIdNeedsFetch(s, b)) {
                    var v = r("nullthrows")(s.stories.reels.get(b));
                    if (v.ownerType === "GraphUser" && (v.type === "GraphHighlightReel" ? y.highlightReelIds.push(r("nullthrows")(v.highlightReelId)) : y.userIds.push(r("nullthrows")(v.userId))), h.push(b), h.length >= u) break
                }
            }!h.includes(t) && !o("PolarisIsLoggedIn").isLoggedIn() && h.push(t), i({
                reelIds: h,
                type: "STORY_REELS_MEDIA_LOADING"
            });
            var S;
            switch (c) {
                case "reel_hashtag":
                    r("vulture")("09eN9aAFmq9C4WcufxznS1cJvwM="), S = o("PolarisStoryAPIActions").fetchHashtagReelsMedia.bind(null, h[0]);
                    break;
                case "reel_location":
                    r("vulture")("b_UuF0NwFGkOP3D18zuYsSYUixA="), S = o("PolarisStoryAPIActions").fetchLocationReelsMedia.bind(null, h[0]);
                    break;
                default:
                    S = o("PolarisStoryAPIActions").fetchReelsMedia.bind(null, h)
            }
            var R = S().then(function(r) {
                return i(r), (e || (e = n("Promise"))).resolve(babelHelpers.extends({
                    isPrefetched: !1
                }, !o("PolarisIsLoggedIn").isLoggedIn() && !Object.prototype.hasOwnProperty.call(r.reels, t) && {
                    navigateToLogin: !0
                }))
            }, function(e) {
                i({
                    reelIds: h,
                    toast: {
                        text: o("PolarisGenericStrings").FAILED_TO_LOAD_TEXT
                    },
                    type: "STORY_REELS_MEDIA_LOAD_FAILED"
                }), e instanceof o("PolarisInstajax").AjaxError || r("FBLogger")("ig_web").catching(e).mustfix("unexpected")
            });
            return f > 1 ? (e || (e = n("Promise"))).resolve({
                isPrefetched: !0
            }) : R
        }
    }

    function V() {
        return function(e, t) {
            e({
                type: "STORY_EXIT_FULLSCREEN"
            }), e(F("tap_exit"))
        }
    }

    function H(t, a, i, l, s, u, c) {
        return (function() {
            var d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(d, f) {
                var g = f(),
                    h = i != null ? i : t.first().id,
                    y = r("nullthrows")(o("polarisStorySelectors").getReel(g, h));
                if (o("polarisStorySelectors").isExpired(y.expiringAt)) return d({
                    date: Date.now(),
                    type: "STORY_TRAY_PURGE"
                }), (e || (e = n("Promise"))).resolve();
                var C = u !== !0 && !o("polarisStorySelectors").isReelSeen(y),
                    b = y.muted,
                    v = b === !0 ? [h] : t.filter(function(e) {
                        return C ? !o("polarisStorySelectors").isReelSeen(e) : !0
                    }).map(function(e) {
                        return e.id
                    }).toArray(),
                    S = a === m ? v.indexOf(h) : null;
                return d({
                    entryPointIndex: S,
                    sourceElementId: l,
                    trayLoadingId: o("polarisStorySelectors").reelIdNeedsFetch(g, h) ? h : null,
                    trayOrder: v,
                    type: "STORY_SET_TRAY"
                }), a === m && (g = f(), o("PolarisAdsSessionDataLogger").logOverallAdSessionData(p(g.ads.overallStoryAdSessionData), m, o("polarisStorySelectors").getStoriesContent(g).traySession, g.stories.viewerSession)), (e || (e = n("Promise"))).all([o("PolarisUA").isMobile() ? r("JSResourceForInteraction")("PolarisMobileStoriesPage.react").__setRef("PolarisStoryActions").load().then(function(e) {
                    return r("xigRequireInterop")(e)
                }) : r("JSResourceForInteraction")("PolarisDesktopStoriesPage.react").__setRef("PolarisStoryActions").load().then(function(e) {
                    return r("xigRequireInterop")(e)
                }), o("PolarisUA").isMobile() ? d(W(h, {
                    entrypoint: a
                })) : d(q(h, v))]).then(function(e) {
                    if (c != null && e[1] != null && e[1].navigateToLogin === !0) {
                        c();
                        return
                    }
                    o("PolarisStoryFullscreenManager").onStoryWillOpen(function() {
                        return d({
                            type: "STORY_REQUEST_FULLSCREEN"
                        })
                    }, function() {
                        return d(V())
                    }), g = f();
                    var t = s != null ? o("polarisStorySelectors").getPostIndexInReel(g, h, s) : o("polarisStorySelectors").getInitialReelIndex(g, h);
                    if (t == null) throw r("err")("Reel index doesn't exist for initial story");
                    t = a === "story_ad_activity" ? 0 : t, d(_(h, t));
                    var n = r("nullthrows")(g.stories.reels.get(h));
                    if (!o("polarisStorySelectors").validateStoryItems(n)) {
                        d(o("PolarisNavigationActions").trackEntrypoint(!0)), d(I(!0, "automatic_forward"));
                        return
                    }
                    var i = r("nullthrows")(n.itemIds)[t],
                        l = r("nullthrows")(g.posts.byId.get(i)),
                        u = r("nullthrows")(l.owner).id,
                        m = r("nullthrows")(o("polarisStorySelectors").getUrlForReelId(g, n.id, i));
                    d(o("PolarisNavigationActions").trackEntrypoint(!0)), d(oe(a)), o("browserHistory_DO_NOT_USE").browserHistory.push(m), g = f();
                    var p = g.stories.currentTrayOrder.indexOf(h);
                    r("polarisLogReelPlaybackEntry")(g, u, p)
                }, function(e) {})
            });
            return function(e, t) {
                return d.apply(this, arguments)
            }
        })()
    }

    function G() {
        return function(e, t) {
            e({
                type: "STORY_REELS_REFRESH_REQUESTED"
            });
            var n = t(),
                a = o("polarisStorySelectors").getStoriesContent(n),
                i = a.feedTray,
                l = a.traySession,
                s = r("nullthrows")(o("polarisUserSelectors").getViewer__DEPRECATED(n)),
                u = Date.now();
            return o("PolarisStoryAPIActions").loadStoryTray().then(function(t) {
                t != null && e(t), o("CometRelay").commitLocalUpdate(r("PolarisRelayEnvironment"), function(e) {
                    var t, a = r("polarisGetXDTMaterialTray")(e, n.stories.currentFeed === o("PolarisStoryState").PolarisStoryTrayVariants.FOLLOWING);
                    a == null || (t = a.setValue(r("uuidv4")(), "tray_session_id")) == null || (t = t.setValue(Date.now(), "refresh_key")) == null || t.setValue(Date.now() - u, "refresh_latency")
                });
                var a = o("polarisStorySelectors").getSeenCountInStoryTray(n),
                    c = r("nullthrows")(i).count() - a,
                    d = o("polarisStorySelectors").currentFeedIsHome(n) && r("nullthrows")(o("polarisStorySelectors").userHasReel(n, s.id));
                r("ReelTrayRefreshFalcoEvent").log(function() {
                    return {
                        has_my_reel: d ? "1" : "0",
                        new_reel_count: String(c),
                        tray_refresh_time: Number(o("PolarisLoggerUtils").msToLogSeconds(Date.now() - u)),
                        tray_refresh_type: "network",
                        tray_session_id: l,
                        viewed_reel_count: String(a),
                        was_successful: !0
                    }
                })
            }, function(t) {
                e({
                    type: "STORY_REELS_REFRESH_FAILED"
                }), t instanceof o("PolarisInstajax").AjaxError || r("FBLogger")("ig_web").catching(t).mustfix("unexpected")
            })
        }
    }

    function z(e) {
        return {
            reelId: e,
            type: "STORY_REEL_INVALIDATE"
        }
    }

    function j() {
        return function(e) {
            o("PolarisStoryFullscreenManager").onStoryWillOpen(function() {
                return e({
                    type: "STORY_REQUEST_FULLSCREEN"
                })
            }, function() {
                return e(V())
            }), e({
                type: "STORY_RESUME_SESSION"
            })
        }
    }

    function K() {
        return function(e) {
            o("PolarisStoryFullscreenManager").onStoryDidExit(), e({
                type: "STORY_EXIT_FULLSCREEN"
            })
        }
    }

    function Q(e) {
        return function(t, n) {
            var a = n(),
                i = r("nullthrows")(o("polarisStorySelectors").getCurrentPostId(a)),
                l = r("nullthrows")(a.posts.byId.get(i)),
                s = r("nullthrows")(l.owner).id;
            o("PolarisNavigationUtils").openExternalURL(e, "_blank", "StoriesPage", s != null ? s : "0", l.id), t(K())
        }
    }

    function X(e, t, n) {
        return function(a, i) {
            var l = r("nullthrows")(i().stories.reels.get(e));
            a(H(o("immutable-4.0.0-rc.9").List.of(l), n, e, t))
        }
    }

    function Y(e) {
        return {
            next: e,
            type: "STORY_PAGE_SET_AUTH"
        }
    }

    function J(t) {
        return function(a, i) {
            var l, s, u = t.archiveReelId,
                c = t.highlightReelId,
                d = t.impressionLimit,
                m = d === void 0 ? -1 : d,
                p = t.initialMediaId,
                f = t.owner,
                g = t.singleItemReelId,
                h = i(),
                y = o("polarisUserSelectors").getViewer__DEPRECATED(h);
            a({
                initialMediaId: p,
                type: "STORY_PAGE_LOADED",
                users: [f]
            });
            var C = "reel_url";
            c != null ? C = "reel_highlight_profile" : u != null && p != null ? C = "reel_activity_feed" : u != null && (C = "reel_archive");
            var b = C === "reel_highlight_profile" && (f == null || (l = f.edge_followed_by) == null ? void 0 : l.count) != null && (f == null || (s = f.edge_followed_by) == null ? void 0 : s.count) > o("PolarisLoggedOutLoginConstants").MIN_FOLLOWERS_LOGGED_OUT_HIGHLIGHTS && h.stories.viewedLoggedOutHighlights.size <= m;
            if (y || b) {
                var v;
                b && r("polarisLogAction")("loggedOutHighlightsInitiated"), a(oe(C));
                var S = function(t) {
                        var e = t.stories;
                        if (e.initialMediaId != null) {
                            var n = o("polarisStorySelectors").getReelIndexByMediaId(t, e.initialMediaId);
                            n > 0 && e.currentReelId != null && a(_(e.currentReelId, n))
                        }
                    },
                    R = (v = f == null ? void 0 : f.id) != null ? v : "";
                return u != null && (R = o("polarisGetReelIdFromReelType").getReelIdForArchive(u)), c != null && (R = o("polarisGetReelIdFromReelType").getReelIdForHighlight(c)), o("PolarisStoryAPIActions").fetchReelsMedia([R], p).then(function(e) {
                    var t = Object.keys(e.reels).length > 0;
                    if (g != null) {
                        var n = g.split("_"),
                            o = n[0],
                            l = n[1],
                            s = babelHelpers.extends({}, e.reels[l]);
                        s.itemIds = [o], s.id = g, e.reels[g] = s
                    }
                    if (u != null && p != null && (e.reels["archiveDay:" + u].itemIds = [p]), a(babelHelpers.extends({}, e, {
                            currentReelId: g != null ? g : Object.keys(e.reels)[0],
                            type: "STORY_PAGE_REEL_LOADED_V2"
                        })), t) {
                        var c = i();
                        S(c), r("polarisLogReelPlaybackEntry")(c, f.id)
                    }
                }, function(e) {
                    e instanceof o("PolarisInstajax").AjaxError || r("FBLogger")("ig_web").catching(e).mustfix("unexpected")
                })
            }
            return (e || (e = n("Promise"))).resolve({})
        }
    }

    function Z(e) {
        return function(t, n) {
            var a = n();
            r("ReelViewerAppAttributionClickFalcoEvent").log(function() {
                return {
                    app_name: e.name,
                    attribution_id: e.id,
                    module_name: o("polarisStorySelectors").getContainerModuleFromEntrypoint(a.navigation.entrypoint[0]) || "unknown"
                }
            }), t({
                type: "STORY_OPEN_APP_ATTRIBUTION"
            })
        }
    }

    function ee() {
        return function(e, t) {
            var n, a = t(),
                i = (n = r("nullthrows"))(a.stories.currentReelId),
                l = a.stories.reels.get(i),
                s = n(o("polarisStorySelectors").getCurrentPost(a)),
                u = n(s.owner).id,
                c = o("polarisRelationshipSelectors.react").getRelationship(a.relationships, u),
                d = n(l),
                m = d.itemIds,
                p = o("PolarisStoriesLoggingUtils").StoriesLoggingSession.getData();
            r("ReelComposeMessageFalcoEvent").log(function() {
                return {
                    first_view: p.mediaFirstView,
                    follow_status: o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(c),
                    m_pk: s.id + "_" + u,
                    m_t: o("PolarisStoriesLoggingUtils").getMediaTypeFromPost(s),
                    module_name: "reel_playback",
                    reel_position: String(a.stories.currentReelItemIndex),
                    reel_size: Array.isArray(m) ? String(m.length) : "0",
                    reel_type: o("PolarisStoriesLoggingUtils").getTypeForLogging(l == null ? void 0 : l.type),
                    session_reel_counter: String(p.reelCounter),
                    time_elapsed: Number(o("PolarisLoggerUtils").msToLogSeconds(p.mediaTotalTime - p.mediaPauseTime)),
                    time_remaining: Number(o("PolarisLoggerUtils").msToLogSeconds(Math.max(p.mediaDuration - p.mediaTotalTime, 0))),
                    tray_position: String(p.reelPositionInTray),
                    tray_session_id: o("polarisStorySelectors").getStoriesContent(a).traySession,
                    viewer_session_id: a.stories.viewerSession
                }
            })
        }
    }

    function te() {
        return function(e, t) {
            var n, a = t(),
                i = (n = r("nullthrows"))(a.stories.currentReelId),
                l = a.stories.reels.get(i),
                s = n(o("polarisStorySelectors").getCurrentPost(a)),
                u = n(s.owner).id,
                c = o("polarisRelationshipSelectors.react").getRelationship(a.relationships, u),
                d = n(l),
                m = d.itemIds,
                p = o("PolarisStoriesLoggingUtils").StoriesLoggingSession.getData();
            r("ReelComposeMessageFalcoEvent").log(function() {
                return {
                    first_view: p.mediaFirstView,
                    follow_status: o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(c),
                    m_pk: s.id + "_" + u,
                    m_t: o("PolarisStoriesLoggingUtils").getMediaTypeFromPost(s),
                    module_name: "reel_playback",
                    reel_id: i,
                    reel_position: String(a.stories.currentReelItemIndex),
                    reel_size: Array.isArray(m) ? String(m.length) : "0",
                    reel_type: o("PolarisStoriesLoggingUtils").getTypeForLogging(l == null ? void 0 : l.type),
                    session_reel_counter: String(p.reelCounter),
                    time_elapsed: Number(o("PolarisLoggerUtils").msToLogSeconds(p.mediaTotalTime - p.mediaPauseTime)),
                    time_remaining: Number(o("PolarisLoggerUtils").msToLogSeconds(Math.max(p.mediaDuration - p.mediaTotalTime, 0))),
                    tray_position: String(p.reelPositionInTray),
                    tray_session_id: o("polarisStorySelectors").getStoriesContent(a).traySession,
                    viewer_session_id: a.stories.viewerSession
                }
            })
        }
    }

    function ne() {
        return function(e, t) {
            var n, a = t(),
                i = (n = r("nullthrows"))(a.stories.currentReelId),
                l = a.stories.reels.get(i),
                s = n(o("polarisStorySelectors").getCurrentPost(a)),
                u = n(s.owner).id,
                c = o("polarisRelationshipSelectors.react").getRelationship(a.relationships, u),
                d = n(l),
                m = d.itemIds,
                p = o("PolarisStoriesLoggingUtils").StoriesLoggingSession.getData();
            r("ReelComposeMessageFalcoEvent").log(function() {
                return {
                    first_view: p.mediaFirstView,
                    follow_status: o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(c),
                    m_pk: s.id + "_" + u,
                    m_t: o("PolarisStoriesLoggingUtils").getMediaTypeFromPost(s),
                    module_name: "reel_playback",
                    reel_id: i,
                    reel_position: String(a.stories.currentReelItemIndex),
                    reel_size: Array.isArray(m) ? String(m.length) : "0",
                    reel_type: o("PolarisStoriesLoggingUtils").getTypeForLogging(l == null ? void 0 : l.type),
                    session_reel_counter: String(p.reelCounter),
                    time_elapsed: Number(o("PolarisLoggerUtils").msToLogSeconds(p.mediaTotalTime - p.mediaPauseTime)),
                    time_remaining: Number(o("PolarisLoggerUtils").msToLogSeconds(Math.max(p.mediaDuration - p.mediaTotalTime, 0))),
                    tray_position: String(p.reelPositionInTray),
                    tray_session_id: o("polarisStorySelectors").getStoriesContent(a).traySession,
                    viewer_session_id: a.stories.viewerSession
                }
            })
        }
    }

    function re(e) {
        return function(t, n) {
            var a = o("PolarisStoriesLoggingUtils").StoriesLoggingSession.getData();
            if (e > 0) {
                var i, l = n(),
                    s = (i = r("nullthrows"))(l.stories.currentReelId),
                    u = l.stories.reels.get(s),
                    c = i(o("polarisStorySelectors").getCurrentPost(l)),
                    d = i(c.owner).id,
                    m = o("polarisRelationshipSelectors.react").getRelationship(l.relationships, d),
                    p = i(u),
                    _ = p.itemIds;
                r("ReelMediaPauseFalcoEvent").log(function() {
                    return {
                        first_view: a.mediaFirstView,
                        follow_status: o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(m),
                        m_pk: c.id + "_" + d,
                        m_t: o("PolarisStoriesLoggingUtils").getMediaTypeFromPost(c),
                        media_source: "organic",
                        module_name: a.containermodule || "",
                        pause_duration: Number(o("PolarisLoggerUtils").msToLogSeconds(e)),
                        reel_id: s,
                        reel_position: String(l.stories.currentReelItemIndex),
                        reel_size: Array.isArray(_) ? "itemIds.length" : "0",
                        session_reel_counter: String(a.reelCounter),
                        time_elapsed: Number(o("PolarisLoggerUtils").msToLogSeconds(a.mediaTotalTime - a.mediaPauseTime)),
                        time_remaining: Number(o("PolarisLoggerUtils").msToLogSeconds(Math.max(a.mediaDuration - a.mediaTotalTime, 0))),
                        tray_position: String(a.reelPositionInTray),
                        tray_session_id: o("polarisStorySelectors").getStoriesContent(l).traySession,
                        viewer_session_id: l.stories.viewerSession
                    }
                })
            }
            o("PolarisStoriesLoggingUtils").StoriesLoggingSession.stopTapPauseTimer()
        }
    }

    function oe(e) {
        return {
            trayEntrypoint: e,
            type: "STORY_SET_TRAY_ENTRYPOINT"
        }
    }
    l.STORY_VIEWERS_FETCH_COUNT_DEFAULT = u, l.requestArchivedStories = f, l.editStoryInHighlightAction = g, l.editHighlightAction = h, l.addNewHighlight = y, l.loadStorySliderVoters = C, l.loadStoryViewers = b, l.sendStoryLikeAction = v, l.unsendStoryLikeAction = S, l.updateStorySeenForced = R, l.updateReelSeen = L, l.navigateReel = I, l.navigateToClickedGalleryReel = D, l.prevReelItem = N, l.nextReelItem = M, l.prevReel = w, l.nextReel = A, l.closeReels = F, l.loadReelsMedia = W, l.loadReelsMediaForDesktopGallery = q, l.loadReelsMediaForTray = U, l.openReelsMedia = H, l.refreshStoryReels = G, l.invalidateStoryReel = z, l.resumeStorySession = j, l.navigateFromStory = K, l.openCtaUrl = Q, l.openReel = X, l.initStoryAuth = Y, l.initStoryPage = J, l.openAppAttribution = Z, l.logOpenStoriesComposer = ee, l.logStoriesSendReaction = te, l.logStoriesSendDismissMessage = ne, l.logStoriesMediaPause = re, l.setStoryTrayEntrypoint = oe
}), 98)