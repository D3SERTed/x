__d("useVideoPlayerDefaultLoadingIndicators", ["CometPlaceholder.react", "deferredLoadComponent", "once", "react", "requireDeferred", "requireDeferredForDisplay", "useVideoPlayerDefaultLoadingIndicatorsLogic"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("deferredLoadComponent")(r("requireDeferredForDisplay")("VideoPlayerSpinner.react").__setRef("useVideoPlayerDefaultLoadingIndicators")),
        c = r("deferredLoadComponent")(r("requireDeferred")("VideoPlayerWithLiveVideoInterruptedOverlay.react").__setRef("useVideoPlayerDefaultLoadingIndicators")),
        d = r("once")(function() {
            return s.jsx(r("CometPlaceholder.react"), {
                fallback: null,
                name: i.id,
                children: s.jsx(c, {})
            })
        });

    function m() {
        var e = r("useVideoPlayerDefaultLoadingIndicatorsLogic")(),
            t = e.loadingIndicatorType,
            n = e.spinnerVisible,
            o = s.jsx(u, {
                isVisible: n
            }),
            a = null;
        switch (t) {
            case "spinner":
                a = o;
                break;
            case "live_video_interrupted_overlay":
                a = d();
                break;
            case "none":
            default:
                a = o
        }
        return {
            loadingIndicatorElement: a,
            loadingIndicatorType: t
        }
    }
    l.default = m
}), 98)