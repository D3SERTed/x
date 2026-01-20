__d("GlobalVideoPortsPortaler.react", ["CoreVideoPlayerFitParentContainer.react", "GlobalVideoPortsPortalerErrorBoundary.react", "GlobalVideoPortsRenderers.react", "ReactDOM", "equalsSet", "react", "useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useEffect,
        m = c.useRef,
        p = c.useState;

    function _(e, t, n, o, a) {
        var i = m(null);
        d(function() {
            var l, s = i.current,
                u = new Set((l = e.map(function(e) {
                    return e.portablePlaceID
                })) != null ? l : []);
            if (s == null || !r("equalsSet")(s, u)) {
                i.current = u;
                var c = t.current,
                    d = n.current;
                c != null && o(c), d != null && a(d)
            }
        }, void 0)
    }

    function f(t) {
        var n, a, i = t.globalVideoPortsManager,
            l = t.globalVideoPortsState,
            s = t.thisVideoID,
            c = p(function() {
                return o("CoreVideoPlayerFitParentContainer.react").createFitParentContainerDiv({
                    debugRole: null
                })
            }),
            d = c[0],
            f = m(null),
            g = (e || (e = r("useUnsafeRef_DEPRECATED")))(null),
            h = (n = l.videos.get(s)) != null ? n : null,
            y = i.getPlacesBorrowingThisVideo(l.places, s),
            C = y.length <= 0,
            b = C ? null : i.selectCurrentPlaceFromThesePlaces(y, h ? h.preferredPlaceID : null),
            v = C ? null : i.selectCurrentPlaceFromThesePlaces(i.skipUnlinkedPlaces(y), h ? h.preferredPlaceID : null),
            S = function(t) {
                g.current = t, y.forEach(function(e) {
                    var n = e.injectCoreVideoStatesRef.current;
                    n && n(f.current, t)
                })
            },
            R = function() {
                return null
            },
            L = function(t) {
                f.current = t, y.forEach(function(e) {
                    var t = e.injectCoreVideoStatesRef.current;
                    t && t(f.current, g.current)
                })
            };
        return _(y, g, f, S, L), C ? null : u.jsxs(u.Fragment, {
            children: [o("ReactDOM").createPortal(b ? u.jsx(r("GlobalVideoPortsPortalerErrorBoundary.react"), {
                description: "GlobalVideoPortsPortaler",
                fallback: R,
                onError: L,
                children: u.jsx(o("GlobalVideoPortsRenderers.react").GlobalVideoPortsPlayerRenderer, {
                    coreVideoPlayerMetaData: b.coreVideoPlayerMetaData,
                    currentPlaceID: b.portablePlaceID,
                    currentVideoID: s,
                    fullscreenController: b.fullscreenController,
                    implementations: b.implementations,
                    isFullscreen: b.isFullscreen,
                    onCoreVideoStatesChanged: S,
                    previousPlaceMetaData: (a = h == null ? void 0 : h.previousPlaceMetaData) != null ? a : null,
                    trackingDataEncrypted: b.trackingDataEncrypted,
                    trackingNodes: b.trackingNodes,
                    viewportMarginsForViewability: b.viewportMarginsForViewability
                })
            }) : null, d), y.map(function(e) {
                var t, n, r;
                return o("ReactDOM").createPortal(e.portablePlaceID === (v == null ? void 0 : v.portablePlaceID) ? u.jsx(o("CoreVideoPlayerFitParentContainer.react").CoreVideoPlayerFitParentDOMContainer, {
                    debugRole: null,
                    domElement: d
                }) : u.jsx(o("GlobalVideoPortsRenderers.react").GlobalVideoPortsPlaceholderRenderer, {
                    currentPlaceID: (t = v == null ? void 0 : v.portablePlaceID) != null ? t : null,
                    currentVideoID: s,
                    previousPlaceMetaData: (n = h == null ? void 0 : h.previousPlaceMetaData) != null ? n : null,
                    renderPlaceholder: e.renderPlaceholder,
                    thisPlaceID: e.portablePlaceID,
                    videoPixelsAspectRatio: (r = e.coreVideoPlayerMetaData.videoPixelsAspectRatio) != null ? r : null
                }), e.portablePlaceContainer)
            })]
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)