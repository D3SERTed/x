__d("useVideoPlayerUnifiedCVCProvider", ["CvcV3HttpEventFalcoEvent", "UnifiedVideoCVCSubscription", "VideoPlayerHooks", "createVideoStateHook", "getPlayerFormatForLogData", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (e || (e = o("react"))).useEffect,
        c = o("createVideoStateHook").createVideoStateHook(null),
        d = c.setterHook,
        m = o("createVideoStateHook").createVideoStateHook(null),
        p = m.setterHook,
        _ = m.valueHook;

    function f(e) {
        var t = e.disableSubscription,
            n = e.playerFormat,
            a = e.subOrigin,
            i = e.videoFBID,
            l = (s || (s = o("VideoPlayerHooks"))).useIsLive(),
            c = s.useIsFullscreen(),
            m = s.useIsDesktopPictureInPicture(),
            _ = s.useController(),
            f = d(),
            g = p();
        u(function() {
            if (t === !0) {
                r("CvcV3HttpEventFalcoEvent").log(function() {
                    return {
                        countable_id: i,
                        name: "disable_subscription"
                    }
                });
                return
            }
            var e = new(r("UnifiedVideoCVCSubscription"))(i, r("getPlayerFormatForLogData")({
                isDesktopPictureInPicture: m,
                isFullscreen: c
            }, n), a, _, l, function(e) {
                g(e)
            });
            return f(e),
                function() {
                    e.destroy()
                }
        }, [m, c, l, t, n, g, f, a, _, i])
    }
    var g = _;
    l.useVideoPlayerUnifiedCVCProvider = f, l.useVideoPlayerUnifiedCVCData = g
}), 98)