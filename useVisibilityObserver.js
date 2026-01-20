__d("useVisibilityObserver", ["useViewportDuration"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 0,
        s = [0, .25, .5, .75, 1],
        u = [0, .05, .1, .15, .2, .25, .3, .35, .4, .45, .5, .55, .6, .65, .7, .75, .8, .85, .9, .95, 1],
        c = {
            EXPENSIVE: u,
            LITE: e,
            MODERATE: s
        };

    function d(e) {
        var t, n = e.onHidden,
            o = e.onIntersection,
            a = e.onVisibilityDurationUpdated,
            i = e.onVisible,
            l = e.options;
        return r("useViewportDuration")({
            onHidden: n,
            onIntersection: o,
            onVisibilityDurationUpdated: a,
            onVisible: i,
            options: l,
            threshold: c[(t = l == null ? void 0 : l.thresholdOverride) != null ? t : "LITE"]
        })
    }
    l.default = d
}), 98)