__d("GlobalVideoPortsRenderers.react", ["CoreVideoPlayer.react", "VideoPlayerContexts", "VideoPlayerPortalingPlaceInfoProvider.react", "emptyFunction", "fb-error", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useState,
        p = r("emptyFunction").thatReturns(null);

    function _(e) {
        var t = e.coreVideoPlayerMetaData,
            n = e.currentPlaceID,
            a = e.currentVideoID,
            i = e.fullscreenController,
            l = e.implementations,
            s = e.isFullscreen,
            c = e.onCoreVideoStatesChanged,
            d = e.previousPlaceMetaData,
            m = e.trackingDataEncrypted,
            _ = e.trackingNodes,
            f = e.viewportMarginsForViewability,
            g = p;
        return u.jsx(o("VideoPlayerPortalingPlaceInfoProvider.react").VideoPlayerPortalingPlaceInfoProvider, {
            currentPlaceID: n,
            currentVideoID: a,
            portalingEnabled: !0,
            previousPlaceMetaData: d,
            thisPlaceID: n,
            children: u.jsx(r("CoreVideoPlayer.react"), {
                coreVideoPlayerMetaData: t,
                fullscreenController: i,
                implementations: l,
                isFullscreen: s,
                onCoreVideoStatesChanged: c,
                renderWithCoreVideoStates: g,
                trackingDataEncrypted: m,
                trackingNodes: _,
                viewportMarginsForViewability: f
            })
        })
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(e) {
        var t = e.currentPlaceID,
            n = e.currentVideoID,
            r = e.previousPlaceMetaData,
            a = e.renderPlaceholder,
            i = e.thisPlaceID,
            l = e.videoPixelsAspectRatio;
        return u.jsx(o("VideoPlayerPortalingPlaceInfoProvider.react").VideoPlayerPortalingPlaceInfoProvider, {
            currentPlaceID: t,
            currentVideoID: n,
            portalingEnabled: !0,
            previousPlaceMetaData: r,
            thisPlaceID: i,
            children: u.jsx((s || (s = o("VideoPlayerContexts"))).VideoPixelsAspectRatioContext.Provider, {
                value: l,
                children: a != null ? a() : null
            })
        })
    }
    f.displayName = f.name + " [from " + i.id + "]";

    function g(e) {
        var t = e.currentPlaceID,
            n = e.currentVideoID,
            a = e.injectCoreVideoStatesRef,
            i = e.previousPlaceMetaData,
            l = e.renderComponents,
            s = e.thisPlaceID,
            c = m(null),
            p = c[0],
            _ = c[1],
            f = m(null),
            g = f[0],
            h = f[1];
        if (d(function() {
                return a.current = function(e, t) {
                        if (e != null) {
                            var n, o, a = r("fb-error").getErrorSafe(e),
                                i = r("fb-error").err.apply(r("fb-error"), [(n = a.messageFormat) != null ? n : a.message].concat(a.messageFormat != null ? (o = a.messageParams) != null ? o : [] : []));
                            i.name = i.errorName = a.name, i.metadata = a.metadata, i.stack = a.stack, i.taalOpcodes = a.taalOpcodes, i.cause = e, h(i)
                        }
                        _(t)
                    },
                    function() {
                        a.current = null
                    }
            }, [a]), s === t) {
            if (g != null) throw g;
            return p != null ? u.jsx(o("VideoPlayerPortalingPlaceInfoProvider.react").VideoPlayerPortalingPlaceInfoProvider, {
                currentPlaceID: t,
                currentVideoID: n,
                portalingEnabled: !0,
                previousPlaceMetaData: i,
                thisPlaceID: s,
                children: l(p)
            }) : null
        } else return null
    }
    g.displayName = g.name + " [from " + i.id + "]", l.GlobalVideoPortsPlayerRenderer = _, l.GlobalVideoPortsPlaceholderRenderer = f, l.GlobalVideoPortsVideoComponentsRenderer = g
}), 98)