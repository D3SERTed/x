__d("PolarisStoriesLoggingUtils", ["PolarisEventLoop", "PolarisRelationshipTypes", "PolarisStoriesV3MediaType"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e == null) return "story";
        switch (e) {
            case "GraphReel":
            case "GraphMASReel":
                return "story";
            case "GraphHighlightReel":
                return "highlight";
            default:
                return "story"
        }
    }

    function s(e) {
        switch (e.followedByViewer.state) {
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING:
                return "following";
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED:
                return "follow_requested";
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING:
                return "not_following"
        }
        return "unknown"
    }
    var u = {
            initialReelIndex: 0,
            initialTrayPosition: null,
            mediaCounter: 0,
            mediaDuration: 0,
            mediaFirstView: !1,
            mediaPauseTime: 0,
            mediaTotalTime: 0,
            photoCounter: 0,
            reelCounter: 0,
            reelPauseTime: 0,
            reelPositionInTray: 0,
            reelTotalTime: 0,
            tapPauseTime: 0,
            videoCounter: 0
        },
        c = u,
        d, m, p, _;

    function f(e) {
        var t = Date.now();
        return r("PolarisEventLoop").setInterval(function() {
            var n = Date.now(),
                r = n - t;
            for (var o of e) c[o] += r;
            t = n
        }, 100)
    }

    function g(e) {
        return e.isVideo === !0 ? "2" : "1"
    }
    var h = {
        _clearMediaTimes: function() {
            r("PolarisEventLoop").clearInterval(d), h.stopPauseTimer(), c.mediaTotalTime = 0, c.mediaPauseTime = 0
        },
        _clearReelTimes: function() {
            r("PolarisEventLoop").clearInterval(p), h.stopPauseTimer(), h.stopTapPauseTimer(), c.reelTotalTime = 0, c.reelPauseTime = 0, c.tapPauseTime = 0
        },
        _startMediaTimer: function() {
            r("PolarisEventLoop").clearInterval(d), d = f(["mediaTotalTime"])
        },
        _startReelTimer: function() {
            r("PolarisEventLoop").clearInterval(p), p = f(["reelTotalTime"])
        },
        clear: function() {
            h._clearMediaTimes(), h._clearReelTimes(), c = u
        },
        getData: function() {
            return c
        },
        increasePhotoCounter: function() {
            c.mediaCounter += 1, c.photoCounter += 1
        },
        increaseReelCounter: function() {
            c.reelCounter += 1
        },
        increaseVideoCounter: function() {
            c.mediaCounter += 1, c.videoCounter += 1
        },
        start: function(t, n) {
            c = babelHelpers.extends({}, u, {
                containermodule: t,
                initialTrayPosition: n
            })
        },
        startNewMedia: function(t, n, r) {
            c.mediaFirstView = !n, c.mediaDuration = r * 1e3, t ? h.increaseVideoCounter() : h.increasePhotoCounter(), h._clearMediaTimes(), h._startMediaTimer()
        },
        startNewReel: function(t, n) {
            c.reelPositionInTray = t, c.initialReelIndex = n, h.increaseReelCounter(), h._clearReelTimes(), h._startReelTimer()
        },
        startPauseTimer: function() {
            h.stopPauseTimer(), m = f(["mediaPauseTime", "reelPauseTime"])
        },
        startTapPauseTimer: function() {
            r("PolarisEventLoop").clearInterval(_), _ = f(["tapPauseTime"])
        },
        stopPauseTimer: function() {
            r("PolarisEventLoop").clearInterval(m)
        },
        stopTapPauseTimer: function() {
            r("PolarisEventLoop").clearInterval(_), c.tapPauseTime = 0
        }
    };

    function y(e) {
        switch (e) {
            case r("PolarisStoriesV3MediaType").Video:
                return "2";
            default:
                return "1"
        }
    }
    l.getTypeForLogging = e, l.getLoggingFollowStatus = s, l.getMediaTypeFromPost = g, l.StoriesLoggingSession = h, l.mediaTypeEnumToMediaType = y
}), 98)