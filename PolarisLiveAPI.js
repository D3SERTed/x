__d("PolarisLiveAPI", ["PolarisInstapi", "PolarisLiveConstants", "PolarisMediaConstants", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = t > 0 ? {
            last_comment_ts: t
        } : {};
        return o("PolarisInstapi").apiGet("/api/v1/live/{broadcast_id}/get_comment/", {
            path: {
                broadcast_id: e
            },
            query: n
        }).then(function(e) {
            return e.data
        })
    }

    function s(e) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/heartbeat_and_get_viewer_count/", {
            path: {
                broadcast_id: e
            }
        }).then(function(e) {
            return e.data
        })
    }

    function u(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/comment/", {
            body: {
                comment_text: t
            },
            path: {
                broadcast_id: e
            }
        }).then(function(e) {
            return e.data
        })
    }

    function c(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/pin_comment/", {
            body: {
                comment_id: t
            },
            path: {
                broadcast_id: e
            }
        })
    }

    function d(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/unpin_comment/", {
            body: {
                comment_id: t
            },
            path: {
                broadcast_id: e
            }
        })
    }

    function m(e) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/mute_comment/", {
            path: {
                broadcast_id: e
            }
        })
    }

    function p(e) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/unmute_comment/", {
            path: {
                broadcast_id: e
            }
        })
    }

    function _() {
        return o("PolarisInstapi").apiGet("/api/v1/live/reels_tray_broadcasts/").then(function(e) {
            return e.data
        })
    }

    function f(e, t) {
        return o("PolarisInstapi").apiGet("/api/v1/live/web_info/", {
            query: {
                broadcast_id: t,
                target_user_id: e
            }
        })
    }

    function g(e) {
        return o("PolarisInstapi").apiGet("/api/v1/live/{broadcast_id}/info/", {
            path: {
                broadcast_id: e
            }
        }).then(function(e) {
            return e.data
        })
    }

    function h(e) {
        return o("PolarisInstapi").apiGet("/api/v1/live/{broadcast_id}/questions/", {
            path: {
                broadcast_id: e
            },
            query: {
                sources: "live_viewer"
            }
        })
    }

    function y(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/questions/", {
            body: {
                text: t
            },
            path: {
                broadcast_id: e
            }
        })
    }

    function C(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/live/like_question/", {
            body: {
                broadcast_id: e,
                question_id: t
            }
        })
    }

    function b(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/live/unlike_question/", {
            body: {
                broadcast_id: e,
                question_id: t
            }
        })
    }

    function v(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/live/delete_question/", {
            body: {
                broadcast_id: e,
                question_id: t
            }
        })
    }

    function S(e, t) {
        return r("gkx")("2388") ? o("PolarisInstapi").apiPost("/api/v1/live/create/", {
            body: {
                broadcast_message: t,
                internal_only: e === o("PolarisLiveConstants").LiveAudience.internal,
                preview_height: 600,
                preview_width: 337,
                source_type: 203,
                visibility: e === o("PolarisLiveConstants").LiveAudience.practice ? o("PolarisMediaConstants").MediaVisibility.REHEARSAL : e === o("PolarisLiveConstants").LiveAudience.subscribers ? o("PolarisMediaConstants").MediaVisibility.FAN_CLUB : e === o("PolarisLiveConstants").LiveAudience.close_friends ? o("PolarisMediaConstants").MediaVisibility.CLOSE_FRIENDS : o("PolarisMediaConstants").MediaVisibility.DEFAULT
            }
        }) : o("PolarisInstapi").apiPost("/api/v1/live/create/", {
            body: {
                broadcast_message: t,
                internal_only: e === o("PolarisLiveConstants").LiveAudience.internal,
                source_type: 203,
                visibility: e === o("PolarisLiveConstants").LiveAudience.practice ? o("PolarisMediaConstants").MediaVisibility.REHEARSAL : e === o("PolarisLiveConstants").LiveAudience.subscribers ? o("PolarisMediaConstants").MediaVisibility.FAN_CLUB : e === o("PolarisLiveConstants").LiveAudience.close_friends ? o("PolarisMediaConstants").MediaVisibility.CLOSE_FRIENDS : o("PolarisMediaConstants").MediaVisibility.DEFAULT
            }
        })
    }

    function R(e) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/start/", {
            path: {
                broadcast_id: e
            }
        })
    }

    function L(e) {
        return o("PolarisInstapi").apiPost("/api/v1/live/{broadcast_id}/end_broadcast/", {
            path: {
                broadcast_id: e
            }
        })
    }

    function E() {
        return o("PolarisInstapi").apiGet("/api/v1/live/pre_live_tools/")
    }
    l.getComments = e, l.getHeartbeatAndViewerCount = s, l.postComment = u, l.pinComment = c, l.unpinComment = d, l.muteComments = m, l.unmuteComments = p, l.getBroadcasts = _, l.getBroadcast = f, l.getBroadcastInfo = g, l.getQuestions = h, l.postQuestion = y, l.likeQuestion = C, l.unlikeQuestion = b, l.deleteQuestion = v, l.createBroadcast = S, l.startBroadcast = R, l.endBroadcast = L, l.getPreLiveTools = E
}), 98)