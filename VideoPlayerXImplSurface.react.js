__d("VideoPlayerXImplSurface.react", ["CoreVideoPlayerAudioClient.react", "CoreVideoPlayerAutoplayClient.react", "VideoPlayerCaptionsAreaDeferred.react", "VideoPlayerHooks", "VideoPlayerIMFMetadataContext", "VideoPlayerInteractionOverlay.react", "VideoPlayerPortalingPlaceInfoProvider.react", "VideoPlayerWebSessionExtender.react", "cr:1222", "cr:1954434", "cr:7266", "gkx", "react", "useVideoPlayerDefaultLoadingIndicators", "useVideoPlayerUnifiedCVCProvider"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = s || (s = o("react")),
        d = s.useImperativeHandle,
        m = (e = n("cr:7266")) == null ? void 0 : e.VideoPlayerWithDebugOverlay;

    function p(e) {
        var t = e.apiRef,
            a = e.children,
            i = e.disableCVCSubscription,
            l = e.disableLoadingIndicator,
            s = l === void 0 ? !1 : l,
            p = e.disableLogging,
            _ = e.instreamVideoAdBreaksPlayer,
            f = e.playerFormat,
            g = e.subOrigin,
            h = e.videoFBID,
            y = e.videoPlayerIMFFromVideoMetadata,
            C = e.videoPlayerSpherical,
            b = (u || (u = o("VideoPlayerHooks"))).useController(),
            v = o("VideoPlayerPortalingPlaceInfoProvider.react").useVideoPlayerPortalingPlaceInfo();
        d(typeof t == "function" ? t : null, function() {
            return {
                controller: b,
                portalingPlaceInfo: v
            }
        }, [b, v]), o("useVideoPlayerUnifiedCVCProvider").useVideoPlayerUnifiedCVCProvider({
            disableSubscription: p === !0 || i === !0,
            playerFormat: f,
            subOrigin: g,
            videoFBID: h
        });
        var S = r("useVideoPlayerDefaultLoadingIndicators")(),
            R = S.loadingIndicatorElement;
        return c.jsxs(o("VideoPlayerIMFMetadataContext").VideoPlayerIMFMetadataContextProvider, {
            value: y != null ? y : null,
            children: [C, s ? null : R, r("gkx")("24328") ? c.jsx(o("VideoPlayerInteractionOverlay.react").VideoPlayerInteractionOverlay, {}) : null, n("cr:1222") != null ? c.jsx(n("cr:1222"), {}) : null, c.jsxs(r("VideoPlayerCaptionsAreaDeferred.react"), {
                children: [a, _]
            }), c.jsx(r("CoreVideoPlayerAutoplayClient.react"), {}), c.jsx(r("CoreVideoPlayerAudioClient.react"), {}), n("cr:1954434") ? c.jsx(n("cr:1954434"), {}) : null, m ? c.jsx(m, {
                subOrigin: g
            }) : null, c.jsx(r("VideoPlayerWebSessionExtender.react"), {})]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)