__d("WebBloksIGVideoV2", ["CometAudioManager.react", "CometPlaceholder.react", "PolarisPostGlimmer.react", "PolarisVideo.react", "VideoAutoplayManagerX.react", "VideoPlayerControlsContainerOverlay.react", "VideoPlayerControlsGroups.react", "VideoPlayerPlaybackControl.react", "VideoPlayerPlaybackTimer.react", "VideoPlayerSurface.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = r("react"));

    function u(e) {
        var t, n = e.node,
            a = (t = n.get("player_identifier")) == null ? void 0 : t.get("media_id");
        if (a == null) return null;
        var l = n.get("video_versions");
        if (l == null || !l.length) return null;
        var u = l[0],
            c = u == null ? void 0 : u.get("url");
        if (c == null) return null;
        var d = u == null ? void 0 : u.get("width"),
            m = u == null ? void 0 : u.get("height");
        return s.jsx(r("CometPlaceholder.react"), {
            fallback: s.jsx(r("PolarisPostGlimmer.react"), {}),
            name: i.id,
            children: s.jsx(r("VideoAutoplayManagerX.react"), {
                children: s.jsx(r("CometAudioManager.react"), {
                    children: s.jsx(r("PolarisVideo.react"), {
                        autoplay: !0,
                        hdSrc: c,
                        mediaId: a,
                        originalHeight: m != null ? m : 0,
                        originalWidth: d != null ? d : 0,
                        sdSrc: c,
                        children: s.jsx(r("VideoPlayerSurface.react"), {
                            children: s.jsx(r("VideoPlayerControlsContainerOverlay.react"), {
                                children: s.jsxs(o("VideoPlayerControlsGroups.react").Contracted, {
                                    isVisible: !0,
                                    children: [s.jsx(r("VideoPlayerPlaybackControl.react"), {}), s.jsx(r("VideoPlayerPlaybackTimer.react"), {})]
                                })
                            })
                        })
                    })
                })
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)