__d("PolarisLiveHelpers", ["PolarisLiveConstants"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e != null && (e === o("PolarisLiveConstants").LiveStatus.ACTIVE || e === o("PolarisLiveConstants").LiveStatus.INTERRUPTED)
    }

    function s(e) {
        return e === o("PolarisLiveConstants").LiveStatus.STOPPED || u(e)
    }

    function u(e) {
        return e === o("PolarisLiveConstants").LiveStatus.HARD_STOP
    }
    var c = 70;

    function d(e, t) {
        t === void 0 && (t = o("PolarisLiveConstants").VIDEO_ASPECT_RATIO);
        var n = e - c * 2;
        n = Math.min(n, o("PolarisLiveConstants").VIDEO_MAX_HEIGHT);
        var r = t * n;
        return {
            height: n,
            width: r
        }
    }
    l.isLive = e, l.isLiveStopped = s, l.isLiveHardStopped = u, l.getViewerDimensionsFromHeight = d
}), 98)