__d("polarisAutoplayReducer", ["PolarisAutoplayActions", "PolarisAutoplayHelpers", "immutable-4.0.0-rc.9"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        currentlyPlaying: null,
        forcePausedVideos: new(o("immutable-4.0.0-rc.9")).Set,
        forcePlayUsed: !1,
        visibleVideos: new(o("immutable-4.0.0-rc.9")).Map
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case o("PolarisAutoplayActions").AUTOPLAY_VIDEO_ENTERED: {
                var r = t.visibleVideos.set(n.id, n.snapshot);
                return babelHelpers.extends({}, t, {
                    currentlyPlaying: o("PolarisAutoplayHelpers").selectCurrentlyPlayingVideo(r, t.forcePausedVideos),
                    visibleVideos: r
                })
            }
            case o("PolarisAutoplayActions").AUTOPLAY_VIDEO_EXITED: {
                var a = t.visibleVideos.delete(n.id);
                return babelHelpers.extends({}, t, {
                    currentlyPlaying: o("PolarisAutoplayHelpers").selectCurrentlyPlayingVideo(a, t.forcePausedVideos),
                    visibleVideos: a
                })
            }
            case o("PolarisAutoplayActions").AUTOPLAY_VIDEO_UPDATED: {
                if (!t.visibleVideos.has(n.id)) return t;
                var i = t.visibleVideos.set(n.id, n.snapshot);
                return babelHelpers.extends({}, t, {
                    currentlyPlaying: o("PolarisAutoplayHelpers").selectCurrentlyPlayingVideo(i, t.forcePausedVideos),
                    visibleVideos: t.visibleVideos.set(n.id, n.snapshot)
                })
            }
            case o("PolarisAutoplayActions").AUTOPLAY_VIDEO_FORCE_PLAY:
                return babelHelpers.extends({}, t, {
                    currentlyPlaying: n.id,
                    forcePausedVideos: t.forcePausedVideos.delete(n.id),
                    forcePlayUsed: !0
                });
            case o("PolarisAutoplayActions").AUTOPLAY_VIDEO_FORCE_PAUSE: {
                var l = t.forcePausedVideos.add(n.id);
                return babelHelpers.extends({}, t, {
                    currentlyPlaying: o("PolarisAutoplayHelpers").selectCurrentlyPlayingVideo(t.visibleVideos, l),
                    forcePausedVideos: l
                })
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.autoplayReducer = s
}), 98)