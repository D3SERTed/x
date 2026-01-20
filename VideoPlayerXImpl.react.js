__d("VideoPlayerXImpl.react", ["CoreVideoPlayerMetaData", "CoreVideoPlayerWithComponents.react", "VideoPlayerXImplSurface.react", "react", "usePlayerOriginRouteTracePolicy", "useRouteProductAttribution"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["apiRef", "children", "disableLoadingIndicator", "implementations", "instreamVideoAdBreaksPlayer", "portalingEnabled", "portalingFromVideoID", "portalingPlaceMetaData", "portalingRenderPlaceholder", "videoPlayerIMFFromVideoMetadata", "videoPlayerSpherical"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.apiRef,
            a = t.children,
            i = t.disableLoadingIndicator,
            l = t.implementations,
            s = t.instreamVideoAdBreaksPlayer,
            c = t.portalingEnabled,
            d = t.portalingFromVideoID,
            m = t.portalingPlaceMetaData,
            p = t.portalingRenderPlaceholder,
            _ = t.videoPlayerIMFFromVideoMetadata,
            f = t.videoPlayerSpherical,
            g = babelHelpers.objectWithoutPropertiesLoose(t, e),
            h = r("usePlayerOriginRouteTracePolicy")(),
            y = r("useRouteProductAttribution")();
        y || (y = g.productAttribution);
        var C = o("CoreVideoPlayerMetaData").applyDefaultsToCoreVideoPlayerMetaData(babelHelpers.extends({}, g, {
            productAttribution: y,
            routeTracePolicy: h
        }));
        return u.jsx(r("CoreVideoPlayerWithComponents.react"), {
            coreVideoPlayerMetaData: C,
            implementations: l,
            portalingEnabled: c,
            portalingFromVideoID: d,
            portalingPlaceMetaData: m,
            portalingRenderPlaceholder: p,
            children: u.jsx(r("VideoPlayerXImplSurface.react"), {
                apiRef: n,
                children: a,
                disableCVCSubscription: C.loggingConfig.disableCVCSubscription,
                disableLoadingIndicator: i,
                disableLogging: C.loggingConfig.disableLogging,
                instreamVideoAdBreaksPlayer: s,
                playerFormat: C.playerFormat,
                subOrigin: C.subOrigin,
                videoFBID: C.videoFBID,
                videoPlayerIMFFromVideoMetadata: _,
                videoPlayerSpherical: f
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)