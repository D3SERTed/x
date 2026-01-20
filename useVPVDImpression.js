__d("useVPVDImpression", ["CometVPVDUserActivityMonitor", "cr:921407", "isIntersectionObserverEntryVPVDVisible", "isIntersectionObserverEntryVPVDVisiblePct", "react", "useVisibilityObserver", "vpvdConstants"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = e.activityMonitorOverride,
            a = e.isLite,
            i = e.minVisiblePct,
            l = e.minVisiblePx,
            u = l === void 0 ? o("vpvdConstants").DEFAULT_MIN_VISIBLE_PX : l,
            c = e.minVisibleTimeMs,
            d = c === void 0 ? o("vpvdConstants").DEFAULT_MIN_VISIBLE_TIME_MS : c,
            m = e.onVPVDEnd,
            p = e.onVPVDStart,
            _ = n("cr:921407")(),
            f = _[0],
            g = _[1],
            h = s(function(e) {
                e.visibleDuration < d || m(e)
            }, [d, m]),
            y = a === !0 ? 1 : u,
            C = s(function(e) {
                return i != null ? r("isIntersectionObserverEntryVPVDVisiblePct")(e, i) : r("isIntersectionObserverEntryVPVDVisible")(e, y)
            }, [y, i]),
            b = a === !0 ? null : {
                thresholdOverride: "EXPENSIVE"
            },
            v = babelHelpers.extends({
                activityMonitorOverride: t != null ? t : r("CometVPVDUserActivityMonitor"),
                isEntryInViewport: C
            }, b),
            S = r("useVisibilityObserver")({
                onHidden: h,
                onVisibilityDurationUpdated: g,
                onVisible: p,
                options: v
            });
        return [S, f]
    }
    l.default = u
}), 98)