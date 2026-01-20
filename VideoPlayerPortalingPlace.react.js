__d("VideoPlayerPortalingPlace.react", ["BaseViewportMarginsContext", "CometTrackingCodeContext", "CometTrackingNodesContext", "CoreVideoPlayer.react", "CoreVideoPlayerFitParentContainer.react", "FBLogger", "GlobalVideoPortsID", "GlobalVideoPortsRenderers.react", "VideoPlayerFullscreenController", "VideoPlayerPortalingPlaceInfoProvider.react", "VideoPlayerPortalingPlaceState", "VideoPlayerPortalingPlaceWithPortaling.react", "react", "useStable", "useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useContext,
        m = c.useEffect,
        p = c.useState,
        _ = {
            bottom: 0,
            left: 0,
            right: 0,
            top: 0
        };

    function f(e) {
        var t = e.ref,
            n = e.children,
            r = e.debugRole,
            a = e.testid;
        return u.jsx(o("CoreVideoPlayerFitParentContainer.react").CoreVideoPlayerFitParentContainer, {
            debugRole: r,
            ref: t,
            testid: void 0,
            children: n
        })
    }
    f.displayName = f.name + " [from " + i.id + "]";

    function g(t) {
        var n, a = t.coreVideoPlayerMetaData,
            i = t.implementations,
            l = t.portalingEnabled,
            s = t.portalingFromVideoID,
            c = t.portalingPlaceMetaData,
            g = t.renderComponents,
            h = t.renderPlaceholder;
        m(function() {
            return function() {}
        }, []);
        var y = s != null ? o("GlobalVideoPortsID").ensureVideoID(s) : null;
        s != null && y == null && r("FBLogger")("comet_video_player").mustfix("The provided portalingFromVideoID (%s) does not look like such an ID. The video player will not use portaling until a valid ID is provided", String(s));
        var C = o("VideoPlayerPortalingPlaceState").useVideoPlayerPortalingPlaceState({
                portalingEnabled: l,
                portalingFromVideoID: y
            }),
            b = C.canBecomePortableLater,
            v = C.currentVideoID,
            S = C.globalVideoPortsManager,
            R = C.globalVideoPortsState,
            L = C.thisPlaceID,
            E = d(r("BaseViewportMarginsContext")),
            k = (e || (e = r("useUnsafeRef_DEPRECATED")))(null),
            I = r("useStable")(function() {
                return o("VideoPlayerFullscreenController").createFullscreenController(k)
            }),
            T = p(I.getIsFullscreen()),
            D = T[0],
            x = T[1];
        m(function() {
            var e = I.subscribe(function() {
                var e = I.getIsFullscreen();
                x(e)
            });
            return x(I.getIsFullscreen()),
                function() {
                    e.remove()
                }
        }, [I, x]);
        var $ = d(r("CometTrackingNodesContext")),
            P = $.join(""),
            N = d(r("CometTrackingCodeContext")),
            M = (n = N.encrypted_tracking[0]) != null ? n : "",
            w = D ? _ : E,
            A = "comet-video-player-place" + (a.videoFBID != null ? "-vid-" + a.videoFBID : "");
        if (!b) return u.jsx(f, {
            debugRole: null,
            ref: k,
            testid: void 0,
            children: u.jsx(o("VideoPlayerPortalingPlaceInfoProvider.react").VideoPlayerPortalingPlaceInfoProvider, {
                currentPlaceID: L,
                currentVideoID: v,
                portalingEnabled: !1,
                previousPlaceMetaData: null,
                thisPlaceID: L,
                children: u.jsx(r("CoreVideoPlayer.react"), {
                    coreVideoPlayerMetaData: a,
                    fullscreenController: I,
                    implementations: i,
                    isFullscreen: D,
                    renderWithCoreVideoStates: g,
                    trackingDataEncrypted: M,
                    trackingNodes: P,
                    viewportMarginsForViewability: w
                })
            })
        });
        if (S && R) {
            var F, O, B, W;
            return u.jsx(f, {
                debugRole: null,
                ref: k,
                testid: void 0,
                children: u.jsx(r("VideoPlayerPortalingPlaceWithPortaling.react"), {
                    coreVideoPlayerMetaData: a,
                    currentPlaceID: (F = (O = S.getCurrentPlaceStateForVideo(R, v)) == null ? void 0 : O.portablePlaceID) != null ? F : null,
                    currentVideoID: v,
                    fullscreenController: I,
                    globalVideoPortsManager: S,
                    globalVideoPortsState_DEPRECATED: null,
                    implementations: i,
                    isFullscreen: D,
                    portablePlaceMetaData: c,
                    previousPlaceMetaData: (B = (W = S.getPortableVideoState(R, v)) == null ? void 0 : W.previousPlaceMetaData) != null ? B : null,
                    renderComponents: g,
                    renderPlaceholder: h,
                    thisPlaceID: L,
                    trackingDataEncrypted: M,
                    trackingNodes: P,
                    viewportMarginsForViewability: w
                })
            })
        } else {
            var q;
            return u.jsx(f, {
                debugRole: null,
                ref: k,
                testid: void 0,
                children: u.jsx(o("GlobalVideoPortsRenderers.react").GlobalVideoPortsPlaceholderRenderer, {
                    currentPlaceID: null,
                    currentVideoID: v,
                    previousPlaceMetaData: null,
                    renderPlaceholder: h,
                    thisPlaceID: L,
                    videoPixelsAspectRatio: (q = a.videoPixelsAspectRatio) != null ? q : null
                })
            })
        }
    }
    g.displayName = g.name + " [from " + i.id + "]", l.default = g
}), 98)