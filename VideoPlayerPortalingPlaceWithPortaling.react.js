__d("VideoPlayerPortalingPlaceWithPortaling.react", ["BaseContextualLayerAnchorRootContext", "CoreVideoPlayerFitParentContainer.react", "GlobalVideoPortsRenderers.react", "deepEquals", "getOwnObjectValues", "gkx", "react", "shallowEqual"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useEffect,
        m = u.useRef,
        p = u.useState;

    function _(e) {
        var t = e.coreVideoPlayerMetaData,
            n = e.currentVideoID,
            o = e.fullscreenController,
            a = e.globalVideoPortsManager,
            i = e.implementations,
            l = e.injectCoreVideoStatesRef,
            s = e.isFullscreen,
            u = e.portablePlaceContainer,
            c = e.portablePlaceMetaData,
            m = e.renderComponents,
            p = e.renderPlaceholder,
            _ = e.thisPlaceID,
            f = e.trackingDataEncrypted,
            g = e.trackingNodes,
            h = e.viewportMarginsForViewability;
        d(function() {
            a.addOrUpdatePlace({
                coreVideoPlayerMetaData: t,
                fullscreenController: o,
                implementations: i,
                injectCoreVideoStatesRef: l,
                isFullscreen: s,
                portablePlaceContainer: u,
                portablePlaceID: _,
                portablePlaceMetaData: c,
                portableVideoID: n,
                renderComponents: m,
                renderPlaceholder: p,
                trackingDataEncrypted: f,
                trackingNodes: g,
                viewportMarginsForViewability: h
            })
        }, [].concat(r("getOwnObjectValues")(t), [n, o, s, a, u], r("getOwnObjectValues")(c || {}), [m, p, _, f, g, h])), d(function() {
            return function() {
                a.removePlace({
                    portablePlaceID: _
                })
            }
        }, [a, _])
    }

    function f(e) {
        var t = e.coreVideoPlayerMetaData,
            n = e.currentVideoID,
            o = e.fullscreenController,
            a = e.globalVideoPortsManager,
            i = e.implementations,
            l = e.injectCoreVideoStatesRef,
            s = e.isFullscreen,
            u = e.portablePlaceContainer,
            c = e.portablePlaceMetaData,
            p = e.renderComponents,
            _ = e.renderPlaceholder,
            f = e.thisPlaceID,
            g = e.trackingDataEncrypted,
            h = e.trackingNodes,
            y = e.viewportMarginsForViewability,
            C = m(null),
            b = m(null);
        d(function() {
            var e = {
                    coreVideoPlayerMetaData: t,
                    implementations: i,
                    isFullscreen: s,
                    portablePlaceID: f,
                    portablePlaceMetaData: c,
                    portableVideoID: n,
                    trackingDataEncrypted: g,
                    trackingNodes: h,
                    viewportMarginsForViewability: y
                },
                d = {
                    fullscreenController: o,
                    injectCoreVideoStatesRef: l,
                    portablePlaceContainer: u,
                    renderComponents: p,
                    renderPlaceholder: _
                };
            r("deepEquals")(e, C.current) && r("shallowEqual")(d, b.current) || (C.current = e, b.current = d, a.addOrUpdatePlace(babelHelpers.extends({}, e, d)))
        }), d(function() {
            return function() {
                C.current = null, b.current = null, a.removePlace({
                    portablePlaceID: f
                })
            }
        }, [a, f])
    }
    var g = r("gkx")("17097") ? f : _;

    function h(e) {
        var t, n, a, i, l = e.currentPlaceID,
            u = e.currentVideoID,
            d = e.globalVideoPortsManager,
            _ = e.globalVideoPortsState_DEPRECATED,
            f = e.isFullscreen,
            h = e.previousPlaceMetaData,
            y = e.renderComponents,
            C = e.thisPlaceID,
            b = p(function() {
                return o("CoreVideoPlayerFitParentContainer.react").createFitParentContainerDiv({
                    debugRole: null
                })
            }),
            v = b[0],
            S = m(null);
        g(babelHelpers.extends({}, e, {
            injectCoreVideoStatesRef: S,
            portablePlaceContainer: v
        }));
        var R = c(r("BaseContextualLayerAnchorRootContext")),
            L = m(null);
        return s.jsxs(r("BaseContextualLayerAnchorRootContext").Provider, {
            value: f ? L : R,
            children: [s.jsx(o("CoreVideoPlayerFitParentContainer.react").CoreVideoPlayerFitParentDOMContainer, {
                debugRole: null,
                domElement: v
            }, C), s.jsx(o("GlobalVideoPortsRenderers.react").GlobalVideoPortsVideoComponentsRenderer, {
                currentPlaceID: _ != null ? (t = (n = d.getCurrentPlaceStateForVideo(_, u)) == null ? void 0 : n.portablePlaceID) != null ? t : null : l,
                currentVideoID: u,
                injectCoreVideoStatesRef: S,
                previousPlaceMetaData: _ != null ? (a = (i = d.getPortableVideoState(_, u)) == null ? void 0 : i.previousPlaceMetaData) != null ? a : null : h,
                renderComponents: y,
                thisPlaceID: C
            }), s.jsx("div", {
                ref: L
            })]
        })
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)