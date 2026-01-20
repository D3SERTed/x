__d("PolarisLiveActions", ["PolarisLinkBuilder", "PolarisLiveAPI", "PolarisLiveConstants", "PolarisLiveHelpers", "PolarisLiveLogger", "PolarisMediaConstants", "PolarisNavigationActions", "PolarisStoryActions", "browserHistory_DO_NOT_USE", "polarisGetRelationshipFromUserDict", "polarisLiveSelectors", "polarisNormalizeLiveBroadcasts", "polarisStorySelectors", "polarisTransformEntities", "polarisUserSelectors", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return {
            broadcast: e,
            type: "LIVE_INITIALIZE_PLAYER",
            user: t
        }
    }

    function s(e, t, n) {
        return function(r, a) {
            var i, l, s, u = a().users,
                c = u.viewerId,
                d = c != null ? u.users.get(c) : null;
            return r({
                broadcast: {
                    broadcast_owner: c != null ? c : "",
                    broadcast_owner_username: (i = d == null ? void 0 : d.username) != null ? i : "",
                    broadcast_status: o("PolarisLiveConstants").LiveStatus.ACTIVE,
                    broadcasting_message: n,
                    cobroadcasters: [],
                    dash_abr_playback_url: (l = e.abr_playback_url) != null ? l : "",
                    dash_playback_url: (s = e.cbr_playback_url) != null ? s : "",
                    hide_from_feed_unit: !1,
                    id: e.broadcast_id,
                    internal_only: t === o("PolarisLiveConstants").LiveAudience.internal,
                    is_affiliate: !1,
                    media_id: "",
                    muted: !1,
                    organic_tracking_token: "",
                    published_time: 0,
                    source_type: 203,
                    sponsor_tags: [],
                    viewer_count: 0,
                    visibility: t === o("PolarisLiveConstants").LiveAudience.practice ? o("PolarisMediaConstants").MediaVisibility.REHEARSAL : t === o("PolarisLiveConstants").LiveAudience.subscribers ? o("PolarisMediaConstants").MediaVisibility.FAN_CLUB : o("PolarisMediaConstants").MediaVisibility.DEFAULT
                },
                type: "LIVE_INITIALIZE_PLAYER"
            })
        }
    }

    function u(e, t) {
        return {
            broadcastId: e,
            mediaId: t,
            type: "LIVE_MEDIA_LOADED"
        }
    }

    function c(e, t, n, r, o) {
        return {
            broadcastId: e,
            charityDonationInfo: o,
            cobroadcasters: t,
            status: n,
            type: "LIVE_BROADCAST_HEARTBEAT_LOADED",
            viewerCount: r
        }
    }

    function d(e) {
        var t = r("polarisTransformEntities")(e, r("polarisGetRelationshipFromUserDict"));
        return {
            relationships: t,
            type: "LIVE_USERS_LOADED",
            users: Object.keys(e).map(function(t) {
                return f(e[t])
            })
        }
    }

    function m() {
        return function(e) {
            r("promiseDone")(o("PolarisLiveAPI").getBroadcasts().then(function(t) {
                var n;
                e(p((n = t.broadcasts) != null ? n : []))
            }))
        }
    }

    function p(e) {
        return function(t) {
            var n, o = r("polarisNormalizeLiveBroadcasts")(e),
                a = o.entities.users;
            return a != null && t(d(a)), t({
                broadcasts: (n = o.entities.broadcasts) != null ? n : {},
                type: "LIVE_BROADCASTS_LOADED",
                users: a != null ? a : {}
            })
        }
    }

    function _(e) {
        return function(t, n) {
            o("PolarisLiveAPI").getBroadcastInfo(e).then(function(e) {
                var n = r("polarisNormalizeLiveBroadcasts")([e]),
                    o = n.entities.users;
                return o != null && t(d(o)), t({
                    type: "LIVE_BROADCASTS_UPDATED",
                    users: o != null ? o : {}
                })
            })
        }
    }

    function f(e) {
        return {
            fullName: e.full_name,
            id: e.id,
            isPrivate: e.is_private,
            isVerified: e.is_verified,
            profilePictureUrl: e.profile_pic_url,
            username: e.username
        }
    }

    function g(e, t, n, r, o) {
        return {
            broadcastId: e,
            comments: t || [],
            muted: n,
            pinnedComment: r,
            type: "LIVE_COMMENTS_LOADED",
            viewerUsername: o
        }
    }

    function h(e) {
        return {
            broadcastId: e,
            type: "LIVE_COMMENTS_MUTED"
        }
    }

    function y(e) {
        return {
            broadcastId: e,
            type: "LIVE_COMMENTS_UNMUTED"
        }
    }

    function C(e, t, n) {
        return function(r, a) {
            var i = t.trim(),
                l = i.length;
            if (!(l === 0 || l > o("PolarisLiveConstants").COMMENT_MAX_STRING_LENGTH)) {
                var s = a(),
                    u = o("polarisLiveSelectors").getBroadcast(s, e);
                if (!(u == null || o("PolarisLiveHelpers").isLiveStopped(u.broadcast_status) || u.comments_muted === !0)) return o("PolarisLiveAPI").postComment(e, i).then(function(t) {
                    var l;
                    o("PolarisLiveLogger").logLiveComment({
                        broadcastId: e,
                        broadcastOwnerId: u.broadcast_owner,
                        entrypoint: o("polarisLiveSelectors").getLiveContainerModule(a()),
                        mediaId: u.media_id
                    });
                    var s = {
                        commentType: o("PolarisLiveConstants").LIVE_COMMENT_TYPES.OWN,
                        pk: (l = t.comment.pk) != null ? l : Date.now().toString(),
                        text: i,
                        user: {
                            is_verified: !1,
                            pk: n.id,
                            profile_pic_url: n.profilePictureUrl,
                            username: n.username
                        }
                    };
                    return r({
                        broadcastId: e,
                        comment: s,
                        type: "LIVE_POST_COMMENT"
                    })
                })
            }
        }
    }

    function b(e) {
        return {
            pinnedComment: e,
            type: "LIVE_PIN_COMMENT"
        }
    }

    function v() {
        return {
            type: "LIVE_UNPIN_COMMENT"
        }
    }

    function S(e, t, n) {
        return function(r, a) {
            var i = o("polarisLiveSelectors").getLiveUserById(a(), e.broadcast_owner);
            r(R(i.username, t, null, e.media_id, n))
        }
    }

    function R(e, t, n, r, a) {
        return n === void 0 && (n = null), r === void 0 && (r = ""), a === void 0 && (a = -1),
            function(i, l) {
                i(o("PolarisNavigationActions").trackEntrypoint()), i(o("PolarisStoryActions").setStoryTrayEntrypoint(t)), o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").buildUserLiveLink(e, n));
                var s = l();
                o("PolarisLiveLogger").logReelPlaybackEntry({
                    broadcastOwnerId: o("polarisUserSelectors").getUserByUsername(s, e).id,
                    entrypoint: t,
                    mediaId: r,
                    trayPosition: a,
                    traySessionId: o("polarisStorySelectors").getStoriesContent(s).traySession,
                    viewedReelCount: o("polarisStorySelectors").getSeenCountInStoryTray(s),
                    viewerSessionId: s.stories.viewerSession
                })
            }
    }
    l.initLivePlayerForBroadcast = e, l.initLivePlayerForCreation = s, l.mediaLoaded = u, l.heartbeatLoaded = c, l.liveUsersLoaded = d, l.getBroadcasts = m, l.loadBroadcasts = p, l.updateBroadcastUsers = _, l.commentsLoaded = g, l.commentsMuted = h, l.commentsUnmuted = y, l.submitComment = C, l.pinComment = b, l.unpinComment = v, l.openLivePlayerFromStoryTray = S, l.openLivePlayer = R
}), 98)