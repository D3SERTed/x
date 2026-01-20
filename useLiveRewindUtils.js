__d("useLiveRewindUtils", ["VideoPlayerHooks", "VideoPlayerLiveRewindControlContext", "react", "useVideoPlayerControllerSubscription"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.useCallback,
        d = u.useContext,
        m = 10,
        p = 10;

    function _() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function() {
            var n, r = e.getCurrentState().seekableRanges,
                o = r != null && (n = r.end(r.length() - 1)) != null ? n : 0,
                a = Math.min(e.getPlayheadPosition() + m, o);
            a === o ? (e.setIsLiveRewindActive(!1), e.seek(o)) : e.seek(a), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function f() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function() {
            var n, r = e.getCurrentState().seekableRanges,
                o = (n = r == null ? void 0 : r.start(0)) != null ? n : 0,
                a = Math.max(e.getPlayheadPosition() - p, o);
            e.seek(a), e.setIsLiveRewindActive(!0), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function g() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function() {
            var n, r = e.getCurrentState().seekableRanges,
                o = r != null && (n = r.end(r.length() - 1)) != null ? n : 0;
            e.seek(o), e.play("user_initiated"), e.setIsLiveRewindActive(!1), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function h() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function() {
            var n, r = e.getCurrentState().seekableRanges,
                o = (n = r == null ? void 0 : r.start(0)) != null ? n : 0;
            e.seek(o), e.setIsLiveRewindActive(!0), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function y() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function() {
            e.play("user_initiated"), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function C() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function() {
            e.pause("user_initiated"), e.setIsLiveRewindActive(!0), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function b() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function() {
            var n, r = e.getCurrentState().seekableRanges,
                o = (n = r == null ? void 0 : r.start(0)) != null ? n : 0;
            e.seek(o), e.setIsLiveRewindActive(!0), e.play("user_initiated"), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function v() {
        var e = (s || (s = o("VideoPlayerHooks"))).useController(),
            t = d(r("VideoPlayerLiveRewindControlContext"));
        return c(function(n) {
            var r, o, a = e.getCurrentState().seekableRanges,
                i = (r = a == null ? void 0 : a.start(0)) != null ? r : 0,
                l = a != null && (o = a.end(a.length() - 1)) != null ? o : 0,
                s = Math.min(i + n, l);
            e.scrubEnd(s), s === l ? e.setIsLiveRewindActive(!1) : e.setIsLiveRewindActive(!0), t.onLiveRewindControlEvent()
        }, [t, e])
    }

    function S() {
        return r("useVideoPlayerControllerSubscription")(function(e) {
            var t, n;
            return (t = (n = e.getCurrentState().seekableRanges) == null ? void 0 : n.start(0)) != null ? t : 0
        })
    }
    l.useLiveRewindForward = _, l.useLiveRewindBack = f, l.useLiveRewindLive = g, l.useLiveRewindStart = h, l.useLiveRewindPlay = y, l.useLiveRewindPause = C, l.useLiveRewindReplay = b, l.useLiveRewindScrub = v, l.useLiveRewindSeekableStartTime = S
}), 98)