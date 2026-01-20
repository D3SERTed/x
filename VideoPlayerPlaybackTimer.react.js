__d("VideoPlayerPlaybackTimer.react", ["VideoPlayerHooks", "VideoPlayerPlaybackTimerBase.react", "react", "useLiveRewindUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = _,
        d = function(t, n) {
            return t - n.duration
        };

    function m() {
        var e = o("useLiveRewindUtils").useLiveRewindSeekableStartTime(),
            t = (s || (s = o("VideoPlayerHooks"))).useCurrentTimeThrottled(200),
            n = s.useCurrentTimeThrottled(1e3, d),
            a = s.useIsLiveRewindActive(),
            i = a ? n : t - e;
        return u.jsx(r("VideoPlayerPlaybackTimerBase.react"), {
            currentTime: i,
            duration: null
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p() {
        var e = (s || (s = o("VideoPlayerHooks"))).useDuration(),
            t = s.useCurrentTimeThrottled(200);
        return u.jsx(r("VideoPlayerPlaybackTimerBase.react"), {
            currentTime: t,
            duration: e
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _() {
        var e = (s || (s = o("VideoPlayerHooks"))).useIsLive();
        return e ? u.jsx(m, {}) : u.jsx(p, {})
    }
    _.displayName = _.name + " [from " + i.id + "]";
    var f = c;
    l.default = f
}), 98)