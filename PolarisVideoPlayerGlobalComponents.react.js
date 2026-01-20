__d("PolarisVideoPlayerGlobalComponents.react", ["PolarisFeedAutoplayProvider.react", "PolarisVolumeControlsManager.react", "VideoAutoplayManagerX.react", "VideoPlayerGlobalComponents.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.children,
            a;
        return t[0] !== n ? (a = s.jsx(r("VideoPlayerGlobalComponents.react"), {
            children: s.jsx(r("VideoAutoplayManagerX.react"), {
                children: s.jsx(r("PolarisFeedAutoplayProvider.react"), {
                    children: s.jsx(o("PolarisVolumeControlsManager.react").VolumeControlsProvider, {
                        enabled: !0,
                        children: n
                    })
                })
            })
        }), t[0] = n, t[1] = a) : a = t[1], a
    }
    l.default = u
}), 98)