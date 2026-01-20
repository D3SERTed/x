__d("useVideoPlayerDefaultLoadingIndicatorsLogic", ["VideoPlayerHooks"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        var t = (e || (e = o("VideoPlayerHooks"))).useStalling(),
            n = e.useStreamInterrupted(),
            r = e.useIsLiveRewindActive(),
            a = n && !r,
            i = t,
            l = a ? "live_video_interrupted_overlay" : i ? "spinner" : "none";
        return {
            liveVideoInterruptedOverlayVisible: a,
            loadingIndicatorType: l,
            spinnerVisible: i
        }
    }
    l.default = s
}), 98)