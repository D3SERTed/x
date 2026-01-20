__d("VideoPlayerCaptions.react", ["VideoPlayerCaptionsDisplay.react", "VideoPlayerHooks", "react", "useVideoPlayerCaptionsDisplayAdjustments"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react"));

    function c() {
        var e = (s || (s = o("VideoPlayerHooks"))).useActiveCaptions(),
            t = r("useVideoPlayerCaptionsDisplayAdjustments")(),
            n = s.useCaptionDisplayStyle();
        return u.jsx(r("VideoPlayerCaptionsDisplay.react"), {
            activeCaptions: e,
            adjustments: t,
            captionDisplayStyle: n
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)