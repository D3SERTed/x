__d("VideoPlayerPortalingPlaceInfoProvider.react", ["FBLogger", "react", "useEmptyFunction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useEffect,
        p = u.useMemo,
        _ = c(null);

    function f(e) {
        var t = e.children,
            n = e.currentPlaceID,
            r = e.currentVideoID,
            o = e.portalingEnabled,
            a = e.previousPlaceMetaData,
            i = e.thisPlaceID,
            l = p(function() {
                return {
                    currentPlaceID: n,
                    currentVideoID: r,
                    portalingEnabled: o,
                    previousPlaceMetaData: a,
                    thisPlaceID: i
                }
            }, [n, r, o, a, i]);
        return s.jsx(_.Provider, {
            value: l,
            children: t
        })
    }
    f.displayName = f.name + " [from " + i.id + "]";
    var g = r("useEmptyFunction");

    function h() {
        var e = d(_);
        return g(e), e == null ? {
            currentPlaceID: null,
            currentVideoID: null,
            portalingEnabled: !1,
            previousPlaceMetaData: null,
            thisPlaceID: null
        } : e
    }
    l.VideoPlayerPortalingPlaceInfoProvider = f, l.useVideoPlayerPortalingPlaceInfo = h
}), 98)