__d("usePolarisOzVideoPlayerConfig", ["react-compiler-runtime", "shouldUseOzOnPolaris", "usePolarisLOXDashPrefetch", "usePolarisOzGetMediaSourceForDevice", "usePolarisVideoPlayerShakaConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.dashInfo,
            a = e.isAd,
            i = e.isLive,
            l = r("usePolarisOzGetMediaSourceForDevice")(),
            s;
        t[0] !== a || t[1] !== i || t[2] !== l ? (s = {
            isAd: a,
            isLive: i,
            mediaSourceAPI: l
        }, t[0] = a, t[1] = i, t[2] = l, t[3] = s) : s = t[3];
        var u = r("usePolarisVideoPlayerShakaConfig")(s),
            c = n == null ? void 0 : n.videoDashManifest,
            d;
        t[4] !== l || t[5] !== c ? (d = r("shouldUseOzOnPolaris")(c, l), t[4] = l, t[5] = c, t[6] = d) : d = t[6];
        var m = d,
            p = o("usePolarisLOXDashPrefetch").usePolarisLOXDashPrefetch(),
            _;
        return t[7] !== m || t[8] !== l || t[9] !== p || t[10] !== u ? (_ = {
            isOzSupported: m,
            mediaSourceAPI: l,
            polarisLoxDashPrefetch: p,
            videoPlayerConfig: u
        }, t[7] = m, t[8] = l, t[9] = p, t[10] = u, t[11] = _) : _ = t[11], _
    }
    l.default = e
}), 98)