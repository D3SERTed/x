__d("VideoPlayerViewabilityProvider.react", ["VideoPlayerViewabilityContexts", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.isDesktopPictureInPicture,
            r = e.isFullscreen,
            a = e.videoPlayerPassiveViewabilityInfo;
        return s.jsx(o("VideoPlayerViewabilityContexts").VideoPlayerPassiveViewabilityInfoContext.Provider, {
            value: a,
            children: s.jsx(o("VideoPlayerViewabilityContexts").VideoPlayerDesktopPictureInPictureContext.Provider, {
                value: n,
                children: s.jsx(o("VideoPlayerViewabilityContexts").VideoPlayerFullscreenContext.Provider, {
                    value: r,
                    children: t
                })
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)